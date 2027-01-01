import test from 'node:test'
import assert from 'node:assert/strict'
import {calculate,specs,VERSION,codes,codeFor,pathFor} from '../src/index.js'
import {models} from '../src/engineering.js'

const run=(id,values)=>calculate(id,VERSION,{...specs[id][5],...values})
const fixtures={
 C09:[[{},{seconds:11.90000309083}],[{wall:5},{seconds:47.60001236332}],[{hold:16},{remaining:0}],[{alpha:0},'alpha'],[{eject:60},'eject'],[{wall:0},'wall']],
 C10:[[{depth:10,base:45},{offset:10,both:20}],[{textureMin:0,base:0},{offset:0}],[{angle:1},{margin:-1}],[{unit:'ft'},'unit'],[{depth:0},'depth'],[{base:90},'base']],
 C11:[[{l:100,w:100,h:100,blocks:1,extra:0},{kg:7.8,cost:31.2}],[{price:0},{cost:0}],[{blocks:1},{net:26.325}],[{density:0},'density'],[{price:-1},'price'],[{blocks:1.1},'blocks']],
 C12:[[{oee:100},{hour:240,minutes:4}],[{oee:50},{daily:1920}],[{qty:1921,setup:0,oee:100,hours:8,shifts:1},{days:2}],[{shifts:4},'shifts'],[{oee:0},'oee'],[{n:1.5},'n']],
 C13:[[{angle:45},{opening:7,margin:23}],[{angle:30,seat:0},{pin:14}],[{clear:0},{travel:5}],[{angle:0},'angle'],[{open:0},'open'],[{clear:-1},'clear']],
 C14:[[{stroke:7},{minimum:45}],[{angle:0},{margin:-7}],[{angle:45,stroke:10},{travel:10,spaceLeft:0}],[{space:0},'space'],[{angle:90},'angle'],[{stroke:0},'stroke']],
 C15:[[{g:10,rho:1,fill:1},{width:2,flow:10,shear:30000}],[{shape:'pin',g:.1,rho:1,fill:1},{size:1}],[{shape:'tunnel',gates:2,g:10,rho:1,fill:1},{flow:5}],[{limit:undefined},'limit'],[{shape:'x'},'shape'],[{fraction:101},'fraction']],
 C16:[[{rate:36,drop:100,cp:1},{kw:1,btu:3412.142}],[{rate:36,drop:100,cp:1,rise:6},{flow:60/4.184/6}],[{span:40},{positions:0,margin:-3}],[{rise:0},'rise'],[{pitch:10},'pitch'],[{edge:4},'edge']]
}
for(const [id,rows] of Object.entries(fixtures)){
 for(const [index,[values,expected]] of rows.entries())test(id+' engineering case '+(index+1),()=>{
  const a=run(id,values)
  if(typeof expected==='string'){
   assert.equal(a.valid,false)
   assert.ok(a.errors[expected])
   assert.deepEqual(a.results,{})
   assert.deepEqual(a.steps,[])
  }else{
   assert.equal(a.valid,true)
   for(const [k,v] of Object.entries(expected))assert.ok(Math.abs(a.results[k]-v)<1e-8,k)
  }
 })
}
test('Each of the 16 tools has a unique route, preset and six regression cases',()=>{
 assert.equal(new Set(codes.map(pathFor)).size,16)
 for(const code of codes){
  const id=codeFor(code)
  assert.ok(run(id,{}).valid)
  if(models[id])assert.equal(fixtures[id].length,6)
 }
})
test('Optional price is distinct from a free block and margins are flagged',()=>{
 assert.equal('cost' in run('C11',{price:undefined}).results,false)
 assert.equal(run('C11',{currency:'CNY'}).valid,false)
 assert.equal(run('C10',{unit:'in',depth:1,base:45}).steps[1].unit,'in')
 assert.ok(run('C13',{open:1}).warnings.length)
 assert.ok(run('C14',{space:1}).warnings.length)
 assert.ok(run('C16',{span:40}).warnings.length)
})
test('C09 passes remaining cooling to the existing cycle model once',()=>{
 const a=run('C09',{})
 const b=run('C06',{f:1.2,h:2.5,c:+a.results.remaining.toFixed(8),u:2,o:2.8,overlap:true})
 assert.ok(Math.abs(b.results.sec-4-a.results.seconds)<1e-8)
})
