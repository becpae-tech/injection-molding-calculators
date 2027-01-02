import {readFileSync} from 'node:fs'
import {object,catalog} from './catalog.mjs'
import {run,validate,invalid,notice} from './run.mjs'

const {resins,steels}=JSON.parse(readFileSync(new URL('materials.json',import.meta.url),'utf8'))
export const lists={resins,steels}
const resin={type:'string',enum:resins.map(x=>x.slug),description:'Example grade by family slug'}
const stock={type:'string',enum:steels.map(x=>x.slug),description:'Tooling stock slug'}
const bool=description=>({type:'boolean',description})
const select=(description,...options)=>({type:'string',enum:options,description})
const count=description=>({type:'integer',minimum:1,maximum:1e9,description})
const lookupSchema=object({catalog:select('Catalog','resins','steels'),slug:{type:'string',description:'Use the exact lower-case slug'}})
function lookup(input){
 const errors=validate(lookupSchema,input)
 if(Object.keys(errors).length)return invalid(errors)
 const record=lists[input.catalog].find(r=>r.slug===input.slug)
 return record?{valid:true,notice,record}:invalid({slug:'Unknown material for this catalog'})
}

const partSchema=object({resin,netVolumeCm3:{type:'number',minimum:0.000001,description:'Finished net volume in cm³'},
 targetMm:{type:'number',minimum:0.000001,description:'One finished dimension in mm'},
 direction:select('Select range, flow or cross exactly as reported in the sheet. Use none for mass only.','none','range','flow','cross')},['targetMm'])
function part(input){
 const errors=validate(partSchema,input)
 if(Object.keys(errors).length)return invalid(errors)
 const {direction,targetMm,netVolumeCm3}=input
 const grade=resins.find(r=>r.slug===input.resin)
 if(grade.densityGcm3===null)return invalid({resin:'No solid density supplied. Confirm with supplier and use C02 directly.'})
 if((direction==='none')!==(targetMm===undefined))return invalid({targetMm:'Supply a dimension only when checking shrinkage.'})
 const mass=run('C02',{v:netVolumeCm3,d:grade.densityGcm3})
 if(!mass.valid)return mass
 const summary={partG:mass.results.g}
 const warnings=['Confirm the exact grade and material state. Net volume excludes feed and inserts.']
 const shrink=grade.shrinkagePct
 if(direction!=='none'){
  const values=shrink?.[direction]
  if(values==null)return invalid({direction:'No value for this direction. Choose a listed basis or use none for mass only.'})
  const rates=Array.isArray(values)?values:[values]
  for(const [index,s] of rates.entries()){
   const size=run('C03',{mode:'cavity',x:targetMm,s})
   if(!size.valid)return size
   summary[rates.length===1?'cavityMm':index?'maxMm':'minMm']=size.results.mm
  }
  warnings.push(shrink.conditions,'Verify orientation, mold conditions and dimensional tolerances separately.')
 }
 return {valid:true,notice,summary,grade,direction,warnings}
}

const screenSchema=object({resin,order:count('Total good parts over project life'),cavities:count('Active cavities'),
 rejectPct:{type:'number',minimum:0,maximum:99,description:'Rejected parts (%)'},
 finish:select('Requested surface','standard','mirror'),corrosive:bool('Known corrosive compound or environment'),
 abrasive:bool('Known abrasive additives or wear exposure')})
function screen(input){
 const errors=validate(screenSchema,input)
 if(Object.keys(errors).length)return invalid(errors)
 const grade=resins.find(r=>r.slug===input.resin)
 if(grade.slug==='lsr')return invalid({resin:'Cured silicone needs a separate process and tooling review.'})
 // C07 counts shots with exact ratios. Dummy weights do not enter the shot count.
 const order=run('C07',{q:input.order,n:input.cavities,b:input.rejectPct,w:1,r:0,z:0})
 if(!order.valid)return order
 const shots=order.results.cycles
 const wear=!!grade.glassPct||input.abrasive
 const rust=input.corrosive||grade.slug==='pvc'
 const gloss=input.finish==='mirror'
 const warnings=['Screen for cavity inserts only. Quote load, finish trials, heat treatment and maintenance with a toolmaker.']
 let ids
 if(rust){
  ids=['stavax','s136']
  warnings.push('Review corrosion and water chemistry on the actual compound and final heat treatment.')
  if(wear)warnings.push('Combined abrasion and corrosion need an insert and surface-treatment trial.')
 }else if(wear){
  ids=gloss?['stavax','h13']:['h13','skd61']
  warnings.push('Check wear at gates, moving surfaces and fiber-rich flow paths.')
 }else if(gloss)ids=['nak80','stavax']
 else if(shots<50000)ids=['7075-aluminum','p20']
 else if(shots<300000)ids=['p20','718h']
 else ids=['718h','h13']
 if(gloss)warnings.push('Require a polished plaque and an approved appearance sample.')
 if(grade.slug==='peek'&&!rust&&!wear&&!gloss)ids=['h13','corrax']
 if(grade.slug==='peek')warnings.push('High mold temperature requires a separate thermal stability and seals review.')
 if(shots>=300000)warnings.push('Request a wear plan and replacement-insert budget for the full run.')
 warnings.push('50,000 and 300,000 shots are example quote bands only. No steel life, SPI class or price is guaranteed.')
 const candidates=ids.map(id=>steels.find(s=>s.slug===id))
 return {valid:true,notice,grade,summary:{shots},flags:{abrasion:wear,corrosion:rust,mirror:gloss},
  candidates,warnings,sources:['https://www.uddeholm.com/app/uploads/sites/242/2024/05/Tech-Uddeholm-Steel-for-moulds-EN.pdf','https://www.uddeholm.com/en/products/uddeholm-stavax-esr/']}
}

const {density,...dimensions}=catalog.find(m=>m.id==='C11').schema.properties
const blankSchema=object({stock,...dimensions},['price'])
function blank(input){
 const errors=validate(blankSchema,input)
 if(Object.keys(errors).length)return invalid(errors)
 const {stock,...dims}=input
 const grade=steels.find(s=>s.slug===stock)
 if(grade.densityGcm3===null)return invalid({stock:'Confirm density with the mill and use C11 directly.'})
 const value=run('C11',{...dims,density:grade.densityGcm3})
 if(!value.valid)return value
 return {valid:true,notice,grade,summary:{blankKg:value.results.kg,stockUSD:value.results.cost??null},
  warnings:[grade.densityBasis,'Use a current supplier quote in USD/kg. Machining and tooling are excluded.']}
}
export const materialRoutes=[
 {path:'materials/lookup',name:'lookup_molding_material',title:'Material record',schema:lookupSchema,example:{catalog:'resins',slug:'pa66-gf30'},method:'Read a grade example, conditions and references. Missing values are null.',call:lookup},
 {path:'materials/part',name:'estimate_resin_part',title:'Resin mass and shrinkage',schema:partSchema,example:{resin:'pa66-gf30',netVolumeCm3:50,targetMm:100,direction:'cross'},method:'C02 net mass and optional C03 cavity dimension for the reported direction.',call:part},
 {path:'materials/steel-selector',name:'screen_mold_steel',title:'Mold steel shortlist',schema:screenSchema,example:{resin:'abs',order:200000,cavities:2,rejectPct:2,finish:'standard',abrasive:false,corrosive:false},method:'Screen two candidates by resin, expected shots, finish, abrasion and corrosion. No life guarantee.',call:screen},
 {path:'materials/blank',name:'estimate_stock_blank',title:'Steel or aluminum blank',schema:blankSchema,example:{stock:'p20',l:250,w:180,h:75,extra:3,blocks:2,price:4},method:'C11 stock mass and price with your own USD/kg rate.',call:blank}
]
