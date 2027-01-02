import {wordpress} from './build-wordpress.mjs'
import {buildSandbox} from './build-sandbox.mjs'
import {readFile, writeFile, mkdir} from 'node:fs/promises'
const file = name => new URL(name, import.meta.url)
const [engineering,core, html, ui, app, pkg] = await Promise.all(['../src/engineering.js','../src/tool-core.js','demo.template.html','ui.json','app.js','../package.json'].map(name => readFile(file(name),'utf8')))
if (/<\/script/i.test(engineering + core + app)) throw new Error('Unexpected end tag')
const lexicon=JSON.parse(await readFile(file('engineering.json'),'utf8'))
const languages=JSON.parse(ui)
for(const [key,row] of Object.entries(lexicon)){
 if(row.length!==Object.keys(languages).length||row.some(v=>!v.trim()))throw Error(key)
 Object.values(languages).forEach((t,i)=>{t['eng.'+key]=row[i]})
}
const words=JSON.parse(await readFile(file('review-ui.json'),'utf8'))
const records=JSON.parse(await readFile(file('../docs/review.json'),'utf8'))
const reviews=Object.fromEntries(records.map(({id,status,formula,methodSources=[]})=>
 [id,{status,formula,methodSources}]))
for(const [lang,labels] of Object.entries(languages)){
 if(!words[lang] || records.some(r=>!words[lang][r.status]))throw Error('Review labels: '+lang)
 labels.review=words[lang]
}
const widget=await readFile(file('../src/widget.js'),'utf8')
const wordsForBuilder=JSON.parse(await readFile(file('widget-labels.json'),'utf8'))
for(const [key,row] of Object.entries(wordsForBuilder)){
 if(row.length!==Object.keys(languages).length||row.some(v=>!v.trim()))throw Error(key)
 Object.values(languages).forEach((t,i)=>{t[key]=row[i]})
}
if (/<\/script/i.test(widget))throw Error('Unexpected end tag')
const diagrams=await readFile(file('diagrams.js'),'utf8')
if (/<\/script/i.test(diagrams)) throw new Error('Unexpected end tag')
await buildSandbox(languages,JSON.parse(pkg).version)
const bundle = html.replace('<!--VERSION-->',JSON.parse(pkg).version)
  .replace('/* ENGINE */', () => (engineering+'\n'+core.replace(/^import .*$/gm,'')).replace(/^export /gm, ''))
  .replace('/* LANGUAGES */', () => JSON.stringify(languages).replaceAll('<','\\u003c'))
  .replace('/* REVIEWS */',()=>JSON.stringify(reviews).replaceAll('<','\\u003c'))
  .replace('/* APP */', () => diagrams+"\n"+widget.replace(/^export /gm,'')+"\n"+app)
await mkdir(file('../public/'),{recursive:true})
await writeFile(file('../public/widget.js'),widget+'\ndefineCalculator()\n')
for(const name of ['../demo.html','../public/index.html']) await writeFile(file(name),bundle)
await wordpress(bundle,widget,JSON.parse(pkg).version)
console.log('Built offline demo and public/index.html')
