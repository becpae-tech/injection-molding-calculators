import {calculate,VERSION} from '../src/index.js'
import {catalog,conversions,conversionSchema,planSchema,object} from './catalog.mjs'

export const notice='Estimates only. Engineering review pending. Verify before quoting or production.'
export const invalid=(errors,code='INVALID_INPUT')=>({valid:false,code,errors})
export const isObject=x=>x!==null&&typeof x==='object'&&!Array.isArray(x)

// Validate the small JSON Schema subset emitted by catalog.mjs before invoking the SDK.
export function validate(schema,x,path='input',errors=Object.create(null)){
 const fail=message=>{errors[path]=message}
 if(schema.oneOf){
  const selected=schema.oneOf.find(s=>s.properties.mode.const===x?.mode||
   (x?.mode===undefined&&!s.required.includes('mode')))
  if(selected)return validate(selected,x,path,errors)
  errors[path+'.mode']='Choose '+schema.properties.mode.enum.join(', ')
 }else if(schema.type==='object'){
  if(!isObject(x))fail('Expected object')
  else{
   for(const key of schema.required)if(!Object.hasOwn(x,key))errors[path+'.'+key]='Required'
   for(const key of Object.keys(x)){
    if(!Object.hasOwn(schema.properties,key)){fail('Unexpected field: '+key.slice(0,64));break}
    validate(schema.properties[key],x[key],path+'.'+key,errors)
   }
  }
 }else if(schema.type==='array'){
  if(!Array.isArray(x)||x.length<(schema.minItems??0)||x.length>schema.maxItems)fail('Invalid array length')
  else x.forEach((item,i)=>validate(schema.items,item,path+'.'+i,errors))
 }else if(schema.enum&&!schema.enum.includes(x))fail('Choose '+schema.enum.join(', '))
 else if(schema.const!==undefined&&schema.const!==x)fail('Expected '+schema.const)
 else if(schema.type==='number'||schema.type==='integer'){
  if(!Number.isFinite(x)||x<schema.minimum||x>schema.maximum||schema.type==='integer'&&!Number.isSafeInteger(x))
   fail('Expected '+schema.type+' in range '+(schema.minimum??'−∞')+' … '+(schema.maximum??'∞'))
 }else if(typeof x!==schema.type)fail('Expected '+schema.type)
 return errors
}

export function run(key,input){
 const model=catalog.find(item=>item.id===key||item.slug===key)
 if(!model)return invalid({calculator:'Unknown calculator'},'UNKNOWN_CALCULATOR')
 const errors=validate(model.schema,input)
 if(Object.keys(errors).length)return invalid(errors)
 const out=calculate(model.id,VERSION,input)
 if(!out.valid)return invalid(out.errors)
 const {id,formula,method,limits,review,sources,url}=model
 return {valid:true,id,formula,method,limits,review,sources,url,notice,
  results:out.results,units:Object.fromEntries(out.steps.map(s=>[s.k,s.unit])),
  warnings:out.warnings}
}

export const batchSchema=object({items:{type:'array',minItems:1,maxItems:32,items:object({
 calculator:{type:'string'},input:{type:'object'}
})}})
export function batch(body){
 if(!isObject(body)||Object.keys(body).length!==1||!Array.isArray(body.items)||!body.items.length||body.items.length>32)
  return invalid({items:'Supply 1 to 32 calculator requests'})
 const items=body.items.map(item=>isObject(item)&&Object.keys(item).length===2&&typeof item.calculator==='string'&&Object.hasOwn(item,'input')?
  run(item.calculator,item.input):invalid({item:'Supply calculator and input'}))
 return {valid:true,allValid:items.every(i=>i.valid),items}
}
export function convertUnits(x){
 const errors=validate(conversionSchema,x)
 if(Object.keys(errors).length)return invalid(errors)
 const [from,to]=x.pair.split(':')
 const value=from==='F'?(x.value-32)*5/9:from==='C'?x.value*9/5+32:
  Object.hasOwn(conversions,x.pair)?x.value*conversions[x.pair]:x.value/conversions[to+':'+from]
 return Number.isFinite(value)?{valid:true,value,from,to}:invalid({value:'Out of range'})
}

export function plan(x){
 const errors=validate(planSchema,x)
 if(Object.keys(errors).length)return invalid(errors)
 const stages={}
 function step(id,values){
  const output=run(id,values)
  if(!output.valid){
   for(const [k,v] of Object.entries(output.errors))errors[id+'.'+k]=v
   return
  }
  stages[id]=output
  return output.results
 }
 const n=x.cavities,q=x.order
 const size=step('C03',{mode:'cavity',x:x.targetMm,s:x.shrinkPct})
 const mass=step('C02',{v:x.netVolumeCm3,d:x.density})
 const cooling=step('C09',{wall:x.wallMm,alpha:x.alpha,melt:x.meltC,mold:x.moldC,eject:x.ejectC,hold:x.holdS})
 const clamp=step('C04',{a:x.areaMm2,r:x.runnerAreaMm2,n,p:x.cavityMPa,k:x.margin})
 const tool=step('C05',x.tooling)
 if(Object.keys(errors).length)return invalid(errors)
 // The SDK accepts at most twelve fractional digits on a new input.
 const pass=v=>Number(v.toFixed(12))
 const cycle=step('C06',{f:x.fillS,h:x.holdS,c:pass(cooling.remaining),u:x.recoveryS,o:x.motionS,overlap:x.overlap,n})
 const consumption={q,n,w:pass(mass.g),r:x.runnerG,b:x.rejectPct,z:x.purgeKg}
 const resin=step('C07',consumption)
 if(Object.keys(errors).length)return invalid(errors)
 const t=pass(cycle.sec)
 const cost=step('C01',{...consumption,t,price:x.resinPerKg,rate:x.machinePerHour,setup:x.setupUSD,
  post:x.finishUSD,mold:pass(tool.total),life:x.lifeParts})
 const output=step('C12',{qty:q,cycle:t,n,oee:x.oeePct,hours:x.hours,shifts:x.shifts,setup:x.setupHours})
 if(Object.keys(errors).length)return invalid(errors)
 return {valid:true,formula:VERSION,notice,summary:{cavityMm:size.mm,partG:mass.g,resinKg:resin.kg,
  coolingAfterHoldS:cooling.remaining,cycleS:t,theoreticalUPH:cycle.hour,goodUPH:output.hour,
  clampKN:clamp.kn,toolUSD:tool.total,unitUSD:cost.unit,cashUSD:cost.cash,workingDays:output.days},
  assumptions:['One dimension only. Net CAD volume and projected area are independent inputs.',
   'OEE includes quality. Rejects affect purchased resin and batch cost, not the schedule twice.',
   'Tooling cost comes from supplied costs. No press selection, shipping or taxes inferred.'],stages}
}
