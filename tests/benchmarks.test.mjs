import test from 'node:test'
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {catalog} from '../service/catalog.mjs'
import {run} from '../service/run.mjs'
import {readFileSync} from 'node:fs'

const examples=JSON.parse(readFileSync('examples/benchmarks.json','utf8'))
function compare(rows){
 return spawnSync(process.execPath,['examples/deviations.mjs'],{encoding:'utf8',input:JSON.stringify(rows),timeout:15000})
}
test('all models have a reproducible benchmark in the declared units',()=>{
 assert.deepEqual(examples.map(x=>x.tool),catalog.map(x=>x.id))
 const child=compare(examples)
 assert.equal(child.status,0,child.stderr)
 for(const r of JSON.parse(child.stdout).results)assert.ok(r.withinTolerance,JSON.stringify(r))
})
test('measured data needs a reference, correct units and uncertainty without changing tolerance',()=>{
 const record={...examples[1],kind:'measured',uncertainty:4,reference:'private fixture',observed:54,tolerance:1}
 for(const row of [{unit:'kg'},{reference:''},{uncertainty:-1},{field:'oz'},{input:{v:1,d:2,bogus:3}}])
  assert.notEqual(compare([{...record,...row}]).status,0)
 const result=compare([record])
 assert.equal(result.status,0,result.stderr)
 assert.ok(!result.stdout.includes('private fixture'))
 const r=JSON.parse(result.stdout).results[0]
 assert.equal(r.withinTolerance,false)
 assert.equal(r.uncertainty,4)
})
test('published nominal rates agree with cycle conversion and ideal output',()=>{
 for(const [n,t,rate] of [[32,6,19200],[128,8,57600]]){
  assert.equal(run('C06',{mode:'measured',n,t}).results.hour,rate)
  assert.equal(run('C12',{qty:rate,cycle:t,n,oee:100,hours:8,shifts:1,setup:0}).results.hour,rate)
 }
})

test('December 2024 retrospective reconciliation preserves the discrepancy',()=>{
 const {hour}=run('C12',{qty:17457,cycle:45,n:2,oee:73.55,hours:8,shifts:1,setup:0}).results
 assert.ok(Math.abs(hour-117.68)<1e-9)
 assert.ok(Math.abs(hour*(128.69+19.06)-(17528-71)+69.78)<1e-9)
})
test('C02 PP experimental comparison retains unresolved measurement basis',()=>{
 const mass=[2.676426887,5.352853775,5.713039489].map(v=>run('C02',{v,d:0.905}).results.g)
 assert.deepEqual(mass.map(x=>x.toFixed(6)),['2.422166','4.844333','5.170301'])
 assert.ok(mass.every(x=>x<5.7002828447))
})
