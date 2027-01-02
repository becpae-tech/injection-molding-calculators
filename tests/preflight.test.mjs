import test from 'node:test'
import assert from 'node:assert/strict'
import {mkdtempSync,readFileSync,readdirSync,rmSync,writeFileSync} from 'node:fs'
import {join} from 'node:path'
import {tmpdir} from 'node:os'
import {makeKit} from '../examples/review-kit.mjs'
import {massAudit,outputAudit} from '../examples/reconcile.mjs'
import {catalog} from '../service/catalog.mjs'
import {run} from '../service/run.mjs'
import {readiness} from '../examples/readiness.mjs'

test('PP audit keeps complete batches, the single, pair and shot hypotheses',()=>{
 const audit=massAudit()
 assert.deepEqual([audit.rows,audit.labelledG,audit.batchMeans.n],[1000,691,689])
 assert.equal(audit.weights.n,audit.batchMeans.n*5)
 assert.equal(audit.densityGcm3,0.905)
 assert.deepEqual(audit.comparisons.map(c=>Number(c.predictedG.toFixed(9))),audit.massG)
 assert.ok(audit.comparisons[1].predictedG<audit.weights.minG)
 assert.equal(audit.batchMeans.aboveShot,662)
 assert.equal(audit.weights.aboveShot,3314)
 assert.equal(audit.comparisons[2].differenceG.toFixed(6),'-0.529982')
})

test('A retrospective identity and a second quality factor explain different figures',()=>{
 const a=outputAudit(),p=a.reported
 assert.equal(a.good,17457)
 assert.equal(a.plannedH,147.75)
 assert.equal(a.asPrinted.output,17387.22)
 assert.equal(a.oeeRoundingOnlyParts,1.182)
 assert.ok(Math.abs(a.asPrinted.difference)>a.oeeRoundingOnlyParts)
 assert.ok(Math.abs(a.totalInPerformance.output-a.good)<1e-6)
 assert.equal(a.totalInPerformance.performancePct.toFixed(2),'85.13')
 for(const k of ['availabilityPct','qualityPct'])assert.equal(+a[k].toFixed(2),p[k])
 for(const k of ['performancePct','oeePct'])assert.equal(+a.goodInPerformance[k].toFixed(2),p[k])
 assert.ok(Math.abs(a.goodInPerformance.output-a.good*a.good/p.parts)<1e-6)
})

test('C04 projected area is per cavity unless the entire shot is specified',()=>{
 const {schema}=catalog.find(t=>t.id==='C04')
 assert.match(schema.properties.a.description,/per cavity by default/)
 const a=run('C04',{a:8000,n:2,r:500,p:40,k:1.1})
 const b=run('C04',{mode:'total',a:16500,p:40,k:1.1})
 assert.equal(a.results.kn,726)
 assert.equal(a.results.kn,b.results.kn)
})

test('Independent forms separate evidence and answers and cannot overwrite private work',t=>{
 const root=mkdtempSync(join(tmpdir(),'sj-review-'))
 t.after(()=>rmSync(root,{recursive:true,force:true}))
 const dir=join(root,'kit')
 const read=name=>readFileSync(join(dir,name),'utf8')
 makeKit(dir)
 const cases=JSON.parse(readFileSync('examples/benchmarks.json','utf8'))
 assert.equal(readdirSync(join(dir,'reviewer')).length,catalog.length+1)
 for(const c of cases){
  const form=read('reviewer/'+c.tool+'.md')
  assert.ok(form.includes('('+c.field+', '+c.unit+')'))
  assert.doesNotMatch(form,/undefined|NaN|Software outputs/)
  assert.ok(!form.includes(c.conditions))
  for(const [k,v] of Object.entries(c.input))assert.ok(form.includes('| '+k+' |')&&form.includes('| '+JSON.stringify(v)+' |'))
  assert.ok(read('maintainer/comparison.md').includes(c.field+' = '+run(c.tool,c.input).results[c.field]+' '+c.unit))
 }
 assert.match(read('reviewer/C04.md'),/Part projection per cavity/)
 assert.match(read('reviewer/C03.md'),/Cavity dimension/)
 assert.deepEqual(JSON.parse(read('maintainer/status.json')),readiness())
 assert.deepEqual(JSON.parse(read('maintainer/discrepancies.json')),{C02:massAudit(),C12:outputAudit()})
 writeFileSync(join(dir,'reviewer/C02.md'),'private edits')
 assert.throws(()=>makeKit(dir),{code:'EEXIST'})
 assert.equal(read('reviewer/C02.md'),'private edits')
})
