import {catalog,release,planSchema,planExample,conversionSchema} from './catalog.mjs'
import {run,plan,invalid,batch,batchSchema,convertUnits,notice} from './run.mjs'

import {lists,materialRoutes} from './materials.mjs'

export const prefix='/api/v1/'
export const routes=[
 {path:'plan',title:'Production plan',schema:planSchema,example:planExample,method:notice,call:plan},
 ...materialRoutes,
 ...catalog.map(model=>({...model,path:'calculate/'+model.slug,call:x=>run(model.id,x)})),
 {path:'convert',title:'Unit conversion',method:'Choose a source:target pair. The calculators accept metric values.',schema:conversionSchema,example:{pair:'in:mm',value:1},call:convertUnits},
 {path:'batch',title:'Batch calculations',method:'Up to 32 independent inputs. Check allValid and each result.',schema:batchSchema,
  example:{items:catalog.slice(0,3).map(({id,example})=>({calculator:id,input:example}))},call:batch}
]
const json=schema=>({'application/json':{schema}})
const paths={[prefix+'calculators']:{get:{summary:'List the sixteen calculators',operationId:'catalog',responses:{
 200:{description:'Inputs, units, review state and example per calculator',content:json({type:'array',items:{type:'object'}})}}}}}
for(const [name,rows] of Object.entries(lists)){
 paths[prefix+name]={get:{summary:'List '+name+' with reference conditions',operationId:name,
  responses:{200:{description:'Screening references. Null means unavailable.',content:{'application/json':{schema:{type:'array',items:{type:'object'}},example:rows}}}}}}
}
for(const r of routes){
 const example=r.call(r.example)
 if(!example.valid)throw Error('Invalid example for '+r.path+' '+JSON.stringify(example.errors))
 const fields=Object.fromEntries(Object.entries(example).map(([key,v])=>[key,{type:Array.isArray(v)?'array':typeof v}]))
 paths[prefix+r.path]={post:{summary:r.title,description:[r.method,r.limits].filter(Boolean).join(' '),
  operationId:r.name||r.path,requestBody:{required:true,content:{'application/json':{schema:r.schema,example:r.example}}},
  responses:{200:{description:'Estimate or conversion',content:{'application/json':{schema:{type:'object',properties:fields},example}}},
   default:{description:'Invalid input or request limit',content:json({type:'object',required:['valid','code','errors'],
    properties:{valid:{const:false},code:{type:'string'},errors:{type:'object'}}})}}}}
}
export const spec={openapi:'3.1.1',info:{title:'SuJiao Mold · Engineering API',version:release,description:notice},paths}

export const catalogs={calculators:catalog,...lists}
export const endpoints=[...routes.map(r=>({path:prefix+r.path,method:'POST',name:r.name||r.path,id:r.id,example:r.example})),
 ...Object.keys(catalogs).map(key=>({path:prefix+key,method:'GET',name:key}))]
// Only dispatch fixed, published operations. No URL, user code or remote service is evaluated.
export function simulate(path,body){
 const key=Object.keys(catalogs).find(k=>prefix+k===path)
 if(key)return {status:200,data:catalogs[key]}
 const route=routes.find(r=>prefix+r.path===path)
 if(!route)return {status:404,data:invalid({request:'Unknown endpoint'},'NOT_FOUND')}
 if(typeof body!=='string'||new TextEncoder().encode(body).length>65536)
  return {status:413,data:invalid({request:'Maximum body size is 64 KiB'},'TOO_LARGE')}
 let input
 try{input=JSON.parse(body)}catch{return {status:400,data:invalid({request:'Expected UTF-8 JSON'},'BAD_JSON')}}
 const data=route.call(input)
 return {status:data.valid?200:422,data}
}
