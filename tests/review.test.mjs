import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {specs,VERSION,codes,codeFor} from '../src/index.js'
const records=JSON.parse(readFileSync('docs/review.json','utf8'))

test('one review record per model, including all legacy models',()=>{
 assert.deepEqual(records.map(r=>r.id),codes.map(codeFor))
 for(const r of records){
  assert.equal(r.formula,VERSION)
  assert.equal(r.slug,specs[r.id][0])
  assert.ok(r.scope&&r.method&&r.limits&&r.requestedEvidence)
  assert.ok(['pending','reviewed','rework'].includes(r.status))
  if(r.status==='reviewed'){
   for(const key of ['reviewer','date','reference','deviations','acceptanceCriteria','decision']){
    assert.ok(typeof r[key]==='string'&&r[key].trim(),r.id+' '+key)
   }
   assert.match(r.date,/^\d{4}-\d\d-\d\d$/)
  }
 }
})
test('engineering copy covers every language, including safety notes',()=>{
 const ui=JSON.parse(readFileSync('examples/ui.json','utf8'))
 const lex=JSON.parse(readFileSync('examples/engineering.json','utf8'))
 for(const model of records.slice(8)){
  for(const key of [specs[model.id][1],'limit'+model.id]){
   assert.equal(lex[key].length,Object.keys(ui).length)
   assert.ok(lex[key].every(t=>t.trim().length>0))
  }
 }
})

test('offline review labels, register status and citations agree',()=>{
 const langs=Object.keys(JSON.parse(readFileSync('examples/ui.json','utf8')))
 const labels=JSON.parse(readFileSync('examples/review-ui.json','utf8'))
 assert.deepEqual(Object.keys(labels),langs)
 for(const lang of langs){
  assert.deepEqual(Object.keys(labels[lang]),Object.keys(labels.en))
  for(const value of Object.values(labels[lang]))assert.ok(value.trim(),lang)
 }
 const page=readFileSync('demo.html','utf8')
 const published=JSON.parse(page.split('const reviews = ')[1].split('\n')[0])
 for(const r of records){
  const sources=r.methodSources||[]
  assert.deepEqual(published[r.id],{status:r.status,formula:r.formula,methodSources:sources})
  if(['C03','C06','C09'].includes(r.id))assert.ok(sources.length>=2)
  for(const item of sources){
   assert.equal(new URL(item.url).protocol,'https:')
   assert.ok(item.label.trim())
   assert.ok(readFileSync('docs/methods.md','utf8').includes(item.url))
  }
 }
})
