import {referenceChecks,reports} from './reference-checks.mjs'
import {worksheets} from './review-kit.mjs'
import {run} from '../service/run.mjs'
import {readiness} from './readiness.mjs'
import {readFile,writeFile,mkdir} from 'node:fs/promises'
const file=p=>new URL(p,import.meta.url)
const read=p=>readFile(file(p),'utf8')
const encode=x=>JSON.stringify(x).replaceAll('<','\\u003c')

// Emit a self-contained, dependency-free document from the same source modules as the REST server.
export async function engine(version){
 let code=''
 for(const [source,names] of [
  ['src/engineering.js','models,engineeringSpecs,solveEngineering'],
  ['src/tool-core.js','calculate,specs,VERSION,fields'],
  ['service/catalog.mjs','object,catalog,release,planSchema,planExample,conversionSchema,conversions'],
  ['service/run.mjs','run,plan,batch,batchSchema,convertUnits,invalid,notice,validate'],
  ['service/materials.mjs','materialRoutes,lists'],
  ['service/routes.mjs','spec,endpoints,simulate']
 ]){
  let js=(await read('../'+source)).replace(/^(?:import .*|export (?=const |function ))/gm,'')
  if(source==='service/catalog.mjs'){
   const review=JSON.parse(await read('../docs/review.json'))
   js=js.replace(/const json=path=>.*\s+const release=.*\s+const register=.*/,()=> 'const release='+encode(version)+'\nconst register='+encode(review))
  }
  if(source==='service/materials.mjs'){
   const data=JSON.parse(await read('../service/materials.json'))
   js=js.replace(/const \{resins,steels\}=.*/,()=> 'const {resins,steels}='+encode(data))
  }
  if(/readFileSync|import\.meta|^export |^import /m.test(js))throw Error('Unsupported browser module '+source)
  code+='const {'+names+'}=(()=>{\n'+js+'\nreturn {'+names+'}})()\n'
 }
 return code
}

export async function buildSandbox(languages,version){
 const ui=JSON.parse(await read('sandbox/labels.json'))
 const developer=JSON.parse(await read('developers/labels.json'))
 const cases=JSON.parse(await read('industry.json')).map(c=>({...c,hour:run('C06',c.input).results.hour}))
 const references=referenceChecks()
 const labels={}
 const locales=Object.keys(languages)
 const titles=['cost','weight','shrink','force','mold','cycle','resin','quotes',
  'Plastic cooling time','Draft angle','Steel blank cost','Output and lead time','Slider and angle pin','Lifter travel','Gate size','Cooling circuit sizing']
 const translations={}
 for(const [i,key] of locales.entries()){
  const lang=languages[key]
  const t=translations[key]={}
  for(const [label,values] of Object.entries(ui)){
   if(values.length!==locales.length||!values[i]?.trim())throw Error('Missing '+key+' '+label)
   t[label]=values[i]
  }
  for(const [label,values] of Object.entries(developer)){
   if(values.length!==locales.length||!values[i]?.trim())throw Error('Missing '+key+' '+label)
   t[label]=values[i]
  }
  lang.dev=t.dev
  lang.sandbox=t.title
  for(const label of ['reset','copied','language','weight','cavity','warning','tools','volume','density','target','method','total','cycle','shot','rate'])t[label]=lang[label]
  titles.forEach((title,k)=>{
   const translated=lang[k<8?title:'eng.'+title]
   if(!translated)throw Error('Unknown title '+title)
   t['C'+String(k+1).padStart(2,'0')]=translated
  })
  labels[key]={...t,review:lang.review,embed:lang.embed,count:lang.count,sandbox:t.title}
  t.sources=lang.review.sources
 }
 const script="'use strict'\n"+await engine(version)+'\nconst industryCases='+encode([...cases,...references])+'\nconst translations='+encode(translations)+'\n'+await read('sandbox/app.js')
 if(/<\/script/i.test(script))throw Error('Unexpected end tag')
 const css=await read('sandbox/app.css')
 const html=(await read('sandbox/index.html')).replace('/* STYLE */',()=>css).replace('/* SCRIPT */',()=>script).replaceAll('<!--VERSION-->',version)
 await mkdir(file('../public/sandbox/'),{recursive:true})
 await writeFile(file('../public/sandbox/index.html'),html)
 const report=readiness()
 const tools=JSON.parse(await read('../docs/review.json')).map(({id,slug,formula})=>({id,slug,status:report.tools.find(r=>r.id===id).status,formula}))
 const {forms,exercises}=worksheets()
 const bundle=encode({version,labels,cases,tools,reports,references,exercises,forms:Object.fromEntries(forms),accepted:report.accepted})
 const page=(await read('developers/index.html')).replace('/* DATA */',()=>bundle).replace('<!--VERSION-->',version)
 const app=await read('developers/app.js')
 if(/<\/script/i.test(app))throw Error('Unexpected end tag')
 await mkdir(file('../public/developers/'),{recursive:true})
 await writeFile(file('../public/developers/index.html'),page.replace('/* APP */',()=>app))
}
