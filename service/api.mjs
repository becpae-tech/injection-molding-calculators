import {createServer} from 'node:http'
import {readFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {resolve} from 'node:path'
import {catalog,release,planSchema,planExample,conversionSchema} from './catalog.mjs'
import {run,plan,invalid,batch,batchSchema,convertUnits,notice} from './run.mjs'

import {lists,materialRoutes} from './materials.mjs'

const prefix='/api/v1/'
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
const files=new Map([['/docs',['text/html','explorer.html']],['/explorer.js',['text/javascript','explorer.js']],
 ['/explorer.css',['text/css','explorer.css']]].map(([path,[type,name]])=>[path,[type,readFileSync(new URL(name,import.meta.url))]]))

export function createAPI({limit=120}={}){
 let windowStart=Date.now(),count=0
 const server=createServer({requestTimeout:15000,headersTimeout:10000,maxHeaderSize:8192},async(req,res)=>{
  res.setHeader('Content-Security-Policy',"default-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'")
  res.setHeader('X-Content-Type-Options','nosniff')
  res.setHeader('Referrer-Policy','no-referrer')
  res.setHeader('Cache-Control','no-store')
  function send(status,value,type='application/json'){
   res.writeHead(status,{'content-type':type+'; charset=utf-8'})
   res.end(type==='application/json'?JSON.stringify(value):value)
  }
  const fail=(status,code,message)=>send(status,invalid({request:message},code))
  try{
   const port=server.address().port
   const host=req.headers.host
   if(!['127.0.0.1:'+port,'localhost:'+port].includes(host)||
      (req.headers.origin&&req.headers.origin!=='http://'+host))return fail(403,'LOCAL_ONLY','Use the local API origin.')
   const path=req.url.split('?')[0].replace(/\/$/,'')||'/docs'
   if(req.method==='GET'){
    if(files.has(path)){const [type,data]=files.get(path);return send(200,data,type)}
    if(path==='/openapi.json')return send(200,spec)
    if(path===prefix+'calculators')return send(200,catalog)
    for(const [key,values] of Object.entries(lists))if(path===prefix+key)return send(200,values)
   }
   const route=routes.find(r=>prefix+r.path===path)
   if(!route)return fail(404,'NOT_FOUND','Unknown endpoint')
   if(req.method!=='POST')return fail(405,'METHOD','Use POST')
   if(Date.now()-windowStart>=60000){count=0;windowStart=Date.now()}
   if(++count>limit){
    res.setHeader('Retry-After',Math.max(1,Math.ceil((60000-Date.now()+windowStart)/1000)))
    return fail(429,'RATE_LIMIT','Local request budget exhausted')
   }
   if(req.headers['content-type']?.split(';')[0].trim().toLowerCase()!=='application/json')
    return fail(415,'MEDIA_TYPE','Use application/json')
   const chunks=[]
   let length=0
   for await(const chunk of req){
    length+=chunk.length
    if(length>65536)return fail(413,'TOO_LARGE','Maximum body size is 64 KiB')
    chunks.push(chunk)
   }
   let input
   try{input=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(Buffer.concat(chunks)))}
   catch{return fail(400,'BAD_JSON','Expected UTF-8 JSON')}
   const result=route.call(input)
   send(result.valid?200:422,result)
  }catch{if(!res.headersSent)fail(500,'INTERNAL','Calculation failed')}
 })
 return server
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const port=Number(process.env.SUJIAO_PORT??7316)
 if(!Number.isInteger(port)||port<1||port>65535)throw Error('Invalid SUJIAO_PORT')
 createAPI().listen(port,'127.0.0.1',()=>console.log('SuJiao Mold http://127.0.0.1:'+port+'/docs'))
}
