import {test,before,after} from 'node:test'
import assert from 'node:assert/strict'
import {once} from 'node:events'
import {createAPI,spec} from '../service/api.mjs'
import {catalog,planExample} from '../service/catalog.mjs'
import {run,plan,convertUnits} from '../service/run.mjs'
import {calculate,VERSION} from '../src/index.js'
import {readFileSync} from 'node:fs'

let base
const app=createAPI()
before(async()=>{
 app.listen(0,'127.0.0.1')
 await once(app,'listening')
 base='http://127.0.0.1:'+app.address().port
})
after(()=>app.close())
function post(path,x,headers={}){
 return fetch(base+'/api/v1/'+path+'/',{method:'POST',headers:{'content-type':'application/json',...headers},body:typeof x==='string'?x:JSON.stringify(x)})
}
const fixtures=JSON.parse(readFileSync('python/examples/models.json','utf8'))
for(const {slug,id} of catalog)test(id+' API agrees with the SDK',async()=>{
 const input=fixtures[id].input
 const r=await post('calculate/'+slug,input)
 const body=await r.json()
 assert.equal(r.status,200,JSON.stringify(body))
 assert.equal(body.review,'pending')
 assert.deepEqual(body.results,calculate(id,VERSION,input).results)
 assert.equal(run(id,{...input,extraneous:1}).valid,false)
})
test('openapi and docs use executable requests',async()=>{
 const schema=await (await fetch(base+'/openapi.json')).json()
 assert.deepEqual(schema,spec)
 assert.equal((await (await fetch(base+'/api/v1/calculators/')).json()).length,16)
 for(const [path,{post}] of Object.entries(schema.paths)){
  if(!post)continue
  const r=await fetch(base+path,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(post.requestBody.content['application/json'].example)})
  assert.equal(r.status,200,path)
  assert.deepEqual(await r.json(),post.responses[200].content['application/json'].example)
 }
 assert.match(await (await fetch(base+'/docs')).text(),/API Explorer/)
})
test('linked plan propagates mass, cavity count, cooling, costs and schedule',()=>{
 const {summary:s,stages}=plan(planExample)
 assert.equal(Object.keys(stages).length,9)
 assert.equal(s.partG,52)
 assert.equal(s.cycleS.toFixed(2),'15.90')
 assert.equal(s.toolUSD,9900)
 assert.equal(stages.C01.results.kg,stages.C07.results.kg)
 assert.equal(stages.C01.results.cash-stages.C01.results.batch,s.toolUSD)
 assert.ok(Math.abs(s.goodUPH/s.theoreticalUPH-0.85)<1e-10)
 assert.equal(plan({...planExample,rejectPct:4}).summary.workingDays,s.workingDays)
 for(const override of [{netVolumeCm3:undefined},{areaMm2:0},{alpha:0},{lifeParts:1},{hours:20},{overlap:1},{tooling:{...planExample.tooling,currency:'EUR'}}]){
  const f=plan({...planExample,...override})
  assert.ok(!f.valid&&!f.summary&&!f.stages)
 }
})
test('alternate modes and conversions',()=>{
 assert.equal(run('C02',{mode:'block',L:10,W:10,H:10,d:1}).results.g,1)
 assert.equal(run('C03',{mode:'measure',x:400,y:399}).results.pct,0.25)
 assert.equal(run('C06',{mode:'measured',t:30,n:2}).results.hour,240)
 assert.equal(convertUnits({value:212,pair:'F:C'}).value,100)
 assert.equal(convertUnits({value:25.4,pair:'mm:in'}).value,1)
 assert.equal(convertUnits({value:1,pair:'oz:g'}).value,28.349523125)
})
test('batch keeps order and separates errors',async()=>{
 const r=await post('batch',{items:[{calculator:'C02',input:{v:1,d:1}},{calculator:'C03',input:{}},{calculator:'missing',input:{}}]})
 const data=await r.json()
 assert.equal(data.allValid,false)
 assert.equal(data.items[0].results.g,1)
 assert.equal(data.items[1].valid,false)
 assert.equal(data.items[2].code,'UNKNOWN_CALCULATOR')
 assert.equal((await post('batch',{items:Array(33).fill({})})).status,422)
})
test('strict HTTP boundaries',async()=>{
 for(const [x,h,status] of [['{',{},400],[' '.repeat(70000),{},413],[{}, {'content-type':'text/plain'},415],[{}, {origin:'https://other.example'},403],[null,{},422]])
  assert.equal((await post('plan',x,h)).status,status)
 assert.equal((await post('calculate/unknown',{})).status,404)
 const s=createAPI({limit:1}).listen(0,'127.0.0.1')
 await once(s,'listening')
 try{
  const url='http://127.0.0.1:'+s.address().port+'/api/v1/convert'
  await fetch(url,{method:'POST'})
  assert.equal((await fetch(url,{method:'POST'})).status,429)
 }finally{s.close()}
})
