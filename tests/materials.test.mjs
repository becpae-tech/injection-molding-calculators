import test from 'node:test'
import assert from 'node:assert/strict'
import {once} from 'node:events'
import {createAPI} from '../service/api.mjs'
import {lists,materialRoutes} from '../service/materials.mjs'

const [lookup,part,select,blank]=materialRoutes.map(r=>(data={})=>r.call({...r.example,...data}))
test('API catalogs serve all 24 resin references and 16 stock records',async t=>{
 const app=createAPI().listen(0,'127.0.0.1')
 t.after(()=>app.close())
 await once(app,'listening')
 for(const [catalog,rows] of Object.entries(lists)){
  const response=await fetch('http://127.0.0.1:'+app.address().port+'/api/v1/'+catalog)
  assert.deepEqual(await response.json(),rows)
  assert.equal(new Set(rows.map(x=>x.slug)).size,catalog==='resins'?24:16)
  for(const row of rows){
   assert.deepEqual(lookup({catalog,slug:row.slug}).record,row)
   assert.ok(row.sources.length&&row.sources.every(s=>new URL(s).protocol==='https:'))
   assert.ok(row.densityGcm3===null||row.densityGcm3>0)
  }
 }
 assert.equal(lookup({slug:'unknown'}).valid,false)
 assert.equal(lookup({catalog:'constructor'}).valid,false)
})
test('part uses C02 and C03 with exactly the reported orientation or range',()=>{
 assert.equal(part().summary.partG,68.15)
 assert.ok(part().summary.cavityMm>part({direction:'flow'}).summary.cavityMm)
 const abs=part({resin:'abs',direction:'range'}).summary
 assert.equal(abs.partG,52)
 assert.ok(Math.abs(abs.minMm-100/0.996)<1e-8)
 assert.ok(Math.abs(abs.maxMm-100/0.993)<1e-8)
 for(const resin of ['abs','pp','pvc','lsr','unknown'])assert.equal(part({resin}).valid,false)
 const mass=materialRoutes[1].call
 for(const {slug,densityGcm3} of lists.resins){
  const result=mass({resin:slug,netVolumeCm3:100,direction:'none'})
  assert.equal(result.valid,densityGcm3!==null,slug)
 }
})
test('selection uses whole shots and keeps corrosion and wear warnings',()=>{
 assert.equal(select().summary.shots,102041)
 for(const [order,id] of [[49999,'7075-aluminum'],[50000,'p20'],[299999,'p20'],[300000,'718h']])
  assert.equal(select({order,cavities:1,rejectPct:0}).candidates[0].slug,id)
 const both=select({resin:'pa66-gf30',corrosive:true})
 assert.ok(both.flags.corrosion&&both.flags.abrasion)
 assert.equal(both.candidates[0].slug,'stavax')
 assert.equal(select({resin:'pvc'}).flags.corrosion,true)
 assert.equal(select({resin:'pet'}).flags.abrasion,true)
 assert.equal(select({resin:'peek',order:1}).candidates[0].slug,'h13')
 assert.equal(select({finish:'mirror'}).candidates[0].slug,'nak80')
 for(const data of [{resin:'lsr'},{cavities:0},{rejectPct:100},{abrasive:'yes'},{order:2.4}])
  assert.equal(select(data).valid,false)
 for(const {slug} of lists.resins.filter(x=>x.slug!=='lsr')){
  const result=select({resin:slug})
  assert.ok(result.valid&&result.candidates.every(s=>s&&s.family!=='base'),slug)
 }
})
test('C11 blank uses the selected density and only explicit prices',()=>{
 for(const stock of ['dac','pak90','other'])assert.equal(blank({stock}).valid,false)
 const {price,...other}=materialRoutes[3].example
 const result=materialRoutes[3].call(other)
 assert.equal(result.summary.stockUSD,null)
 assert.equal(blank().summary.stockUSD,result.summary.blankKg*price)
 assert.ok(blank({stock:'7075-aluminum'}).summary.blankKg<result.summary.blankKg)
 assert.equal(blank({price:-1}).valid,false)
 assert.equal(blank({density:1}).valid,false)
})
