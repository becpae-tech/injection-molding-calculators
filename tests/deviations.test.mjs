import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {spawnSync} from 'node:child_process'
const rows=JSON.parse(readFileSync('examples/review-cases.json','utf8'))
const run=cases=>spawnSync(process.execPath,['examples/deviations.mjs'],{input:JSON.stringify(cases),encoding:'utf8'})
test('sample deviations include a missed tolerance and signed errors',()=>{
 const p=run(rows)
 assert.equal(p.status,0,p.stderr)
 const {results}=JSON.parse(p.stdout)
 assert.deepEqual(results.map(r=>r.withinTolerance),[true,false,true])
 assert.ok(results[0].signed>0&&results[1].signed<0)
 assert.equal(results[2].predicted.toFixed(2),'11.90')
 assert.ok(!p.stdout.includes(rows[0].conditions))
})
test('trial comparison fails closed on bad references, units and circular inputs',()=>{
 for(const data of [[],[rows[0],rows[0]],[{...rows[1],input:{t:30,n:2,mode:'measured'}}],
   [{...rows[0],input:{x:400,y:399,mode:'measure'}}],
   ...[{observed:0},{unit:'in'},{kind:'measured'},{conditions:''},{tolerance:-1},
   {input:{mode:'part',x:1,s:100}}].map(delta=>[{...rows[0],...delta}])]){
  const p=run(data)
  assert.equal(p.status,1,p.stdout)
  assert.equal(p.stdout,'')
 }
})
test('traceable row retains no private reference in output',()=>{
 const p=run([{...rows[0],kind:'measured',reference:'PRIVATE-TEST-ID',uncertainty:0.01}])
 assert.equal(p.status,0,p.stderr)
 assert.ok(!p.stdout.includes('PRIVATE-TEST-ID'))
})
