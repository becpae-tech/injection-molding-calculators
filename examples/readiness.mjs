import {readFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import {VERSION,specs} from '../src/index.js'

const read=name=>JSON.parse(readFileSync(new URL('../'+name,import.meta.url),'utf8'))
const text=v=>typeof v==='string'&&v.trim().length>0
const isoDate=v=>text(v)&&/^\d{4}-\d\d-\d\d$/.test(v)&&Number.isFinite(Date.parse(v))&&
 new Date(v).toISOString().slice(0,10)===v&&Date.parse(v)<=Date.now()
const source=v=>{try{return new URL(v).protocol==='https:'}catch{return false}}

// This checks evidence fields and recorded decisions. People must verify the underlying work.
export function readiness(records=read('docs/review.json'),questions=read('docs/open-questions.json')){
 const ids=Object.keys(specs)
 if(records.length!==16||ids.length!==16||!ids.every(id=>records.filter(r=>r.id===id).length===1))
  throw Error('Expected one record per calculator')
 if(!Array.isArray(questions)||!['C02','C12'].every(id=>questions.some(q=>q.id===id))||
    questions.some(q=>!ids.includes(q.id)||!text(q.question)||!['open','resolved'].includes(q.status)))
  throw Error('Check the discrepancy register')
 const tools=records.map(r=>{
  const issues=[]
  if(r.formula!==VERSION||r.slug!==specs[r.id][0])issues.push('revision')
  if(r.status!=='reviewed'||r.decision!=='accepted')issues.push('decision')
  for(const key of ['scope','reviewer','deviations','acceptanceCriteria','limits','verifiedBy'])
   if(!text(r[key]))issues.push(key)
  const identity=value=>text(value)?value.normalize('NFKC').trim().replace(/\s+/g,' ').toLowerCase():''
  if(r.independenceVerified!==true||identity(r.reviewer)===identity(r.verifiedBy))issues.push('independence')
  if(!isoDate(r.date))issues.push('date')
  if(!source(r.reference))issues.push('reference')
  const unresolved=questions.filter(q=>q.id===r.id&&(q.status!=='resolved'||!source(q.reference)||!text(q.resolution)))
  if(unresolved.length)issues.push('discrepancy')
  return {id:r.id,formula:r.formula,status:r.status==='reviewed'&&issues.length?'pending':r.status,issues,unresolved:unresolved.map(q=>q.question)}
 })
 const accepted=tools.filter(t=>!t.issues.length).length
 return {version:read('package.json').version,total:tools.length,accepted,ready:accepted===tools.length,tools}
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 const report=readiness()
 console.log(JSON.stringify(report,null,2))
 if(!report.ready&&(process.argv.includes('--strict')||!report.version.startsWith('0.')))process.exitCode=1
}
