import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {referenceChecks,reports} from '../examples/reference-checks.mjs'
import {run} from '../service/run.mjs'

test('Published dimensions and force use the same reference units in both directions',()=>{
 const [size,force]=referenceChecks()
 assert.equal(size.expected,100*(400-399)/400)
 assert.equal(run('C03',{mode:'cavity',x:399,s:size.expected}).results.mm,400)
 assert.equal(run('C03',{mode:'part',x:400,s:size.expected}).results.mm,399)
 assert.equal(force.expected,400*(16+5)/1000)
 assert.ok(Math.abs(force.input.p-400*0.0980665)<1e-10)
 assert.equal(run('C04',{mode:'total',a:2100,p:39.2266,k:1}).results.kn,82.37586)
})
test('Preserve reported baselines and separate insert-only improvement',()=>{
 const html=readFileSync('public/developers/index.html','utf8')
 const data=JSON.parse(html.split('const data=')[1].split('\n')[0])
 assert.deepEqual(data.reports,reports)
 assert.deepEqual(data.references,referenceChecks())
 const change=({values:v})=>Number(((v.at(-1)/v[0]-1)*100).toFixed(2))
 assert.deepEqual(reports.map(x=>x.metrics.map(change)),[[-54.55,40],[-21.15,-16.33]])
 for(const r of [...reports,...data.references])assert.ok(readFileSync('docs/evidence.md','utf8').includes(r.url))
})
