import {readFileSync} from 'node:fs'
import {specs,VERSION,fields} from '../src/index.js'
import {models} from '../src/engineering.js'

const json=path=>JSON.parse(readFileSync(new URL(path,import.meta.url),'utf8'))
export const release=json('../package.json').version
const register=json('../docs/review.json')
const names=['calculate_part_cost','calculate_part_weight','calculate_shrinkage','calculate_clamping_force',
 'estimate_mold_cost','calculate_cycle_time','calculate_resin_consumption','compare_quotes',
 'calculate_cooling_time','calculate_draft_angle','calculate_steel_blank_cost','calculate_production_output',
 'calculate_slider_stroke','calculate_lifter_stroke','calculate_gate_size','calculate_cooling_circuit']

const number=(description,minimum=0)=>({type:'number',description,minimum})
const pair=description=>({type:'array',items:number('Nonnegative amount'),minItems:2,maxItems:2,description})
const choice=(description,...values)=>({type:'string',enum:values,description})
export function object(properties,optional=[]){
 return {type:'object',properties,required:Object.keys(properties).filter(k=>!optional.includes(k)),additionalProperties:false}
}
const modes={C02:['volume','block'],C03:['cavity','part','measure'],C04:['part','total'],C06:['stages','measured']}
function variant(id,mode){
 const props={},optional=[]
 if(mode){
  props.mode={type:'string',const:mode,description:'Calculation method'}
  if(id!=='C03'&&mode===modes[id][0])optional.push('mode')
 }
 for(const [key,label,unit] of fields(id,{mode})){
  if(id==='C05'&&/^(hours|fee)\d+$/.test(key))continue
  if(id==='C08'&&['af','av','bf','bv'].includes(key))continue
  const f=models[id]?.fields.find(item=>item.key===key)
  let p=number(label+(unit?' ('+unit+')':''),f?.min)
  if(f?.options)p=choice(label,...f.options)
  if(f?.integer)p.type='integer'
  if(f?.max!==undefined)p.maximum=f.max
  if(!f&&['n','q','min','max','life'].includes(key))Object.assign(p,{type:'integer',minimum:1,maximum:1e9})
  if(f?.optional||['s2','d2','min','max'].includes(key))optional.push(key)
  props[key]=p
 }
 if(id==='C05')props.jobs={type:'array',description:'Machining operations',items:pair('[hours, hourly rate]'),maxItems:20}
 if(id==='C06'&&mode==='stages')props.overlap={type:'boolean',description:'True for simultaneous starts, false for serial. For partial overlap use measured mode.'}
 if(id==='C08'){
  props.A=pair('Quote A [fixed cost, price per part]')
  props.B=pair('Quote B [fixed cost, price per part]')
  props.comparable={type:'boolean',description:'Both quotes have identical scope'}
  props.currencyB=choice('Quote B currency','USD','CNY','EUR')
  optional.push('comparable','currencyB')
 }
 if(['C01','C05','C08'].includes(id)){
  props.currency=choice('Currency for all prices. Default USD.','USD','CNY','EUR')
  optional.push('currency')
 }
 return object(props,optional)
}
function inputSchema(id){
 if(!modes[id])return variant(id)
 const oneOf=modes[id].map(mode=>variant(id,mode))
 const properties=Object.assign({},...oneOf.map(s=>s.properties))
 properties.mode=choice('Method',...modes[id])
 if(id==='C03')properties.x=number('Part length for cavity mode, cavity length otherwise (mm)')
 if(id==='C04')properties.a=number('Projected area (mm²) per cavity by default. In total mode include all cavities and runners once.')
 return {type:'object',properties,oneOf,additionalProperties:false}
}
export const catalog=register.map(({id,slug,scope,method,limits,formula,status,methodSources},index)=>{
 if(slug!==specs[id][0]||formula!==VERSION||Number(id.slice(1))!==index+1)throw Error('Review register mismatch: '+id)
 return {id,slug,name:names[index],title:scope,method,limits,review:status,formula,
  url:'https://sujiaomoju.com/calculators/'+slug+'/',sources:methodSources||[],
  schema:inputSchema(id),example:specs[id][5]}
})
const planInputs={
 order:[10000,'Good parts ordered'],cavities:[2,'Active cavities'],targetMm:[150,'One finished dimension, mm'],
 shrinkPct:[0.55,'Shrinkage on this axis, percent of cavity length'],netVolumeCm3:[50,'CAD net volume per part, cm³'],
 density:[1.04,'Solid density, g/cm³'],areaMm2:[8000,'Projected area per part, mm²'],runnerAreaMm2:[500,'Runner projection per mold, mm²'],
 cavityMPa:[40,'Cavity pressure, MPa'],margin:[1.1,'Clamp safety multiplier'],wallMm:[2.5,'Full wall thickness, mm'],
 alpha:[0.1,'Thermal diffusivity, mm²/s'],meltC:[240,'Melt, °C'],moldC:[60,'Mold surface, °C'],ejectC:[95,'Center target, °C'],
 fillS:[1.2,'Fill, s'],holdS:[2.5,'Hold, s'],recoveryS:[2,'Screw recovery, s'],motionS:[2.8,'Open, eject, close and other serial time, s'],
 overlap:[true,'Recovery starts with residual cooling (false for serial). No partial overlap.'],
 runnerG:[6,'Cold runner per shot, g'],rejectPct:[2,'Reject rate for purchasing and cost, %'],purgeKg:[1,'Batch purge, kg'],
 resinPerKg:[3,'USD/kg'],machinePerHour:[60,'All-in USD/hour'],setupUSD:[100,'Batch setup, USD'],finishUSD:[0.2,'Finishing, USD/part'],
 lifeParts:[100000,'Good parts over tool life'],oeePct:[85,'OEE including quality for schedule, %'],hours:[8,'Hours/shift'],
 shifts:[2,'Shifts/day'],setupHours:[2,'Setup time for schedule, hours']
}
export const planExample=Object.fromEntries(Object.entries(planInputs).map(([k,[v]])=>[k,v]))
planExample.tooling=specs.C05[5]
export const planSchema=object({...Object.fromEntries(Object.entries(planInputs).map(([key,[v,label]])=>{
 const p=typeof v==='boolean'?{type:'boolean',description:label}:number(label)
 if(['order','cavities','lifeParts','shifts'].includes(key))Object.assign(p,{type:'integer',minimum:1})
 return [key,p]
})),tooling:{...variant('C05'),description:'Bottom-up tooling budget in USD',properties:{...variant('C05').properties,currency:{const:'USD',type:'string'}}}})
export const conversions={
 'in:mm':25.4,'in2:mm2':645.16,'in3:cm3':16.387064,'oz:g':28.349523125,'lb:kg':0.45359237,
 'psi:MPa':0.006894757293168,'US-tonf:kN':8.896443230521,'F:C':5/9
}
export const conversionSchema=object({value:number('Input quantity',-1e12),pair:choice('Source:target',...Object.keys(conversions).flatMap(k=>[k,k.split(':').reverse().join(':')]))})
