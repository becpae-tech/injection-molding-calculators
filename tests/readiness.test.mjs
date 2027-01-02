import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {spawnSync} from 'node:child_process'
import {readiness} from '../examples/readiness.mjs'
import {run} from '../service/run.mjs'

const json=file=>JSON.parse(readFileSync(file,'utf8'))
const records=json('docs/review.json'),questions=json('docs/open-questions.json')
test('Strict status exits nonzero when evidence is missing',()=>{
 const result=spawnSync(process.execPath,['examples/readiness.mjs','--strict'],{encoding:'utf8'})
 const report=JSON.parse(result.stdout)
 assert.deepEqual(report,readiness())
 assert.equal(result.status,report.ready?0:1)
 assert.throws(()=>readiness(records.slice(1),questions))
 assert.throws(()=>readiness([...records.slice(1),records[1]],questions))
 assert.throws(()=>readiness(records,[]))
})
test('A decision cannot bypass independent verification, traceability or open issues',()=>{
 // Synthetic test fixtures only. Never write these to the register.
 const mock=records.map(r=>({...r,status:'reviewed',decision:'accepted',reviewer:'fixture A',verifiedBy:'fixture B',
  acceptanceCriteria:'fixture',deviations:'fixture',date:'2020-01-01',independenceVerified:true,reference:'https://example.org/test'}))
 const closed=questions.map(q=>({...q,status:'resolved',resolution:'fixture',reference:'https://example.org/test'}))
 assert.equal(readiness(mock,closed).ready,true)
 const conflict=readiness([{...mock[0],verifiedBy:'  Ｆixture   A '},...mock.slice(1)],closed)
 assert.equal(conflict.accepted,15)
 assert.equal(conflict.tools[0].status,'pending')
 assert.equal(readiness(mock,questions).tools.find(t=>t.id==='C02').status,'pending')
 assert.equal(readiness(mock,closed.map(q=>({...q,status:'open'}))).ready,false)
 for(const change of [{date:'2023-02-29'},{date:'2999-01-01'},{status:'rework'},{decision:'rejected'},{verifiedBy:'fixture A'},
  {independenceVerified:false},{formula:'stale'},{reference:'file:///test'},{acceptanceCriteria:' '}])
  assert.equal(readiness([{...mock[0],...change},...mock.slice(1)],closed).ready,false)
})
test('Developer center shares case inputs, register, translations and language links',()=>{
 const html=readFileSync('public/developers/index.html','utf8')
 const data=JSON.parse(html.split('const data=')[1].split('\n')[0])
 assert.equal(data.version,json('package.json').version)
 assert.equal(data.accepted,readiness().accepted)
 assert.deepEqual(data.tools,records.map(({id,formula,slug})=>({id,status:readiness().tools.find(t=>t.id===id).status,formula,slug})))
 assert.equal(data.cases.length,6)
 assert.deepEqual(data.cases.map(c=>c.hour),[43200,14400/3.95,1600,19200,57600,7200/51])
 assert.deepEqual(data.cases,json('examples/industry.json').map(c=>({...c,hour:run('C06',c.input).results.hour})))
 assert.equal(new Set(data.cases.map(c=>c.key)).size,6)
 assert.deepEqual(Object.keys(data.exercises),records.map(r=>r.id))
 for(const {tool,input,field,unit} of json('examples/benchmarks.json')){
  const ex=data.exercises[tool]
  assert.equal(ex.value,run(tool,input).results[field])
  assert.equal(ex.unit,unit)
  assert.equal(ex.field,field)
  assert.deepEqual(Object.fromEntries(ex.inputs.map(v=>[v.key,v.value])),input)
  assert.ok(ex.inputs.every(v=>v.label?.trim()))
  assert.ok(data.forms[tool].includes(ex.target))
 }
 assert.deepEqual(Object.keys(data.forms),records.map(r=>r.id))
 for(const tool of records){
  assert.ok(data.forms[tool.id].includes(tool.requestedEvidence))
  assert.ok(!data.forms[tool.id].includes(tool.method))
 }
 for(const item of data.cases)assert.ok(readFileSync('docs/evidence.md','utf8').includes(item.url))
 const ui=json('examples/ui.json')
 assert.deepEqual(Object.keys(data.labels),Object.keys(ui))
 for(const [lang,t] of Object.entries(data.labels)){
  const file=({en:'README.md','zh-cn':'README.zh-CN.md'})[lang]||'docs/languages/'+lang+'.md'
  assert.ok(readFileSync(file,'utf8').includes('/developers/?lang='+lang))
  for(const id of ['C03','C04','C06'])
   assert.ok(readFileSync(file,'utf8').includes('/developers/?lang='+lang+'#review-'+id))
  for(const item of data.cases)assert.ok(t[item.key]?.trim())
  for(const report of data.reports)for(const metric of report.metrics)assert.ok(t[metric.label]?.trim())
  assert.equal(t.checklist.split(' | ').length,5)
  assert.equal(t.C06,ui[lang].cycle)
  for(const [,field] of readFileSync('examples/developers/app.js','utf8').matchAll(/\bt\.([a-zA-Z0-9_]+)/g))
   assert.ok(Object.hasOwn(t,field),lang+' '+field)
  for(const tool of data.tools){
   assert.ok(t[tool.id])
   assert.equal(t.review[tool.status],json('examples/review-ui.json')[lang][tool.status])
  }
 }
})
