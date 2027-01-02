// Independent numerical checks of assumptions, not measurements or review decisions.
import test from 'node:test'
import assert from 'node:assert/strict'
import {moldShrinkage,cycleTime,coolingTime} from '../src/index.js'

function valid(result){
 assert.ok(result.valid,JSON.stringify(result.errors))
 return result.results
}

test('C03 published KEYENCE example uses the cavity denominator',()=>{
 assert.equal(valid(moldShrinkage({mode:'measure',x:400,y:399})).pct,0.25)
 assert.equal(valid(moldShrinkage({mode:'part',x:400,s:0.25})).mm,399)
 assert.equal(valid(moldShrinkage({mode:'cavity',x:399,s:0.25})).mm,400)
})

test('C03 synthetic dimensions preserve range ordering in both directions',()=>{
 const x=valid(moldShrinkage({mode:'part',x:200,s:0.5,s2:2}))
 assert.deepEqual([x.mm,x.high],[196,199])
 const y=valid(moldShrinkage({mode:'cavity',x:196,s:0,s2:2}))
 assert.deepEqual([y.mm,y.high],[196,200])
 const expansion=moldShrinkage({mode:'measure',x:200,y:201})
 assert.equal(valid(expansion).pct,-0.5)
 assert.ok(expansion.warnings.length)
})

const schedules=[
 // End of fill, end of hold, cooling end, recovery start/end, next start.
 [4,10,25,10,18,30],
 [4,10,25,25,33,38],
 [4,10,18,10,25,30],
 [4,10,25,21,29,34]
]
for(const [fill,hold,cool,start,end,next] of schedules){
 test('C06 synthetic event log: recovery '+start+'–'+end+', next start '+next,()=>{
  // Compare to elapsed timestamps, independent of the stage formulas.
  const common={f:fill,h:hold-fill,c:cool-hold,u:end-start,o:5,n:2}
  const stages=overlap=>valid(cycleTime({...common,overlap})).sec
  let actual
  if(start===hold||start===cool){
   actual=valid(cycleTime({...common,overlap:start===hold}))
  }else{
   assert.notEqual(stages(true),next)
   assert.notEqual(stages(false),next)
   actual=valid(cycleTime({mode:'measured',t:next,n:2}))
  }
  assert.equal(actual.sec,next)
  assert.ok(Math.abs(actual.hour*next-7200)<1e-9)
 })
}

// Explicit finite differences across the full slab. No Fourier series,
// root finder or coefficients from the production solver are used.
function crossing({wall,alpha,melt,mold,eject},cells){
 const dx=wall/cells, dt=0.4*dx*dx/alpha, mid=cells/2
 let a=new Float64Array(cells+1).fill(melt), b=new Float64Array(cells+1)
 a[0]=a[cells]=b[0]=b[cells]=mold
 for(let step=0;step<4*cells*cells;step++){
  for(let i=1;i<cells;i++)b[i]=a[i]+0.4*(a[i-1]-2*a[i]+a[i+1])
  if(b[mid]<=eject)return dt*(step+(a[mid]-eject)/(a[mid]-b[mid]))
  const prev=a;a=b;b=prev
 }
 throw Error('No center-temperature crossing')
}
const base={wall:2.5,alpha:0.1,melt:240,mold:60,eject:95,hold:2.5}
for(const change of [{},{wall:5,hold:50},{wall:1,alpha:0.2,eject:160,hold:0},{melt:320,mold:85,eject:97,alpha:0.075}]){
 const input={...base,...change}
 test('C09 finite difference check '+JSON.stringify(change),t=>{
  const model=valid(coolingTime(input))
  const grid=[40,80,160].map(n=>crossing(input,n))
  const errors=grid.map(s=>Math.abs(s-model.seconds)/model.seconds)
  t.diagnostic(JSON.stringify({model:model.seconds,grid,errors}))
  assert.ok(errors[2]<errors[1]&&errors[1]<errors[0])
  assert.ok(errors[2]<0.0002,'numerical difference exceeds 0.02%')
  assert.ok(Math.abs(model.remaining-Math.max(0,grid[2]-input.hold))<model.seconds*0.0002)
 })
}

test('C09 → C06 counterexample: adding hold twice biases UPH',()=>{
 const result=valid(coolingTime(base))
 const scenario=c=>valid(cycleTime({f:1.2,h:base.hold,c:+c.toFixed(8),u:2,o:2.8,n:2,overlap:true}))
 const right=scenario(result.remaining),wrong=scenario(result.seconds)
 assert.equal(right.sec.toFixed(2),'15.90')
 assert.equal(wrong.sec.toFixed(2),'18.40')
 assert.equal(Math.round(right.hour),453)
 assert.equal(Math.round(wrong.hour),391)
})
