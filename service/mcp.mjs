// MCP stdio only. No REST listener, requests to external services or telemetry.
import {once} from 'node:events'
import {catalog,release,planSchema,conversionSchema} from './catalog.mjs'
import {run,plan,isObject,convertUnits,notice} from './run.mjs'

import {materialRoutes} from './materials.mjs'

const modern='2026-07-28'
const legacy=['2025-11-25','2025-06-18','2025-03-26','2024-11-05']
const capabilities={tools:{listChanged:false}}
const serverInfo={name:'sujiao-mold',version:release}
const instructions=notice+' Ask for missing engineering inputs. Never invent measured values or present estimates as certified quotes.'
const definitions=[
 ...materialRoutes.map(r=>({name:r.name,title:r.title,inputSchema:r.schema,description:r.method+' '+notice,execute:r.call})),
 ...catalog.map(m=>({name:m.name,title:m.title,inputSchema:m.schema,
  description:m.id+' · '+m.title+'. '+m.method+' '+m.limits,execute:input=>run(m.id,input)})),
 {name:'estimate_production_plan',title:'Production plan',inputSchema:planSchema,execute:plan,
  description:'Link nine models for one single-material order. USD and metric. Requires net volume, projected area, grade properties, timings, costs and schedule. No partial overlap.'},
 {name:'convert_molding_units',title:'Convert engineering units',inputSchema:conversionSchema,execute:convertUnits,
  description:'Convert a single engineering value using an explicit source:target pair. Normalize before calculating.'}
]
const tools=definitions.map(({execute,...tool})=>({...tool,annotations:{
 readOnlyHint:true,destructiveHint:false,idempotentHint:true,openWorldHint:false
}}))
const fail=(id,code,message,data)=>({jsonrpc:'2.0',id,error:{code,message,data}})
let protocol,ready=false
function handle(request){
 if(!isObject(request)||request.jsonrpc!=='2.0'||typeof request.method!=='string')
  return fail(null,-32600,'Invalid request')
 const {id,method,params={}}=request
 if(id===undefined){
  if(method==='notifications/initialized'&&legacy.includes(protocol))ready=true
  return
 }
 if(typeof id!=='string'&&!Number.isSafeInteger(id))return fail(null,-32600,'Invalid request ID')
 if(!isObject(params))return fail(id,-32602,'Expected object parameters')
 const ok=data=>({jsonrpc:'2.0',id,result:protocol===modern?{resultType:'complete',...data}:data})
 const meta=params._meta
 const version=meta?.['io.modelcontextprotocol/protocolVersion']
 if(method==='initialize'){
  if(protocol||typeof params.protocolVersion!=='string'||!isObject(params.capabilities)||
     typeof params.clientInfo?.name!=='string'||typeof params.clientInfo?.version!=='string')
   return fail(id,-32602,'Invalid or repeated initialization')
  protocol=legacy.includes(params.protocolVersion)?params.protocolVersion:legacy[0]
  return ok({protocolVersion:protocol,capabilities,serverInfo,instructions})
 }
 if(!legacy.includes(protocol)&&(version!==undefined||method==='server/discover'||protocol===modern)){
  if(typeof version!=='string')return fail(id,-32602,'Missing protocol version')
  if(version!==modern)return fail(id,-32022,'Unsupported protocol version',{supported:[modern],requested:version})
  if(!isObject(meta['io.modelcontextprotocol/clientCapabilities'])||
     typeof meta['io.modelcontextprotocol/clientInfo']?.name!=='string'||
     typeof meta['io.modelcontextprotocol/clientInfo']?.version!=='string')
   return fail(id,-32602,'Missing client information or capabilities')
  protocol=modern
  ready=true
 }
 if(method==='ping')return ok({})
 if(!ready)return fail(id,-32600,'Initialize the client or send MCP version metadata')
 if(method==='server/discover'&&protocol===modern)
  return ok({supportedVersions:[modern],capabilities,serverInfo,instructions,ttlMs:60000,cacheScope:'public'})
 if(method==='tools/list'){
  if(params.cursor!==undefined)return fail(id,-32602,'No further pages')
  return ok(protocol===modern?{tools,ttlMs:60000,cacheScope:'public'}:{tools})
 }
 if(method!=='tools/call')return fail(id,-32601,'Method not found')
 const def=definitions.find(t=>t.name===params.name)
 if(!def)return fail(id,-32602,'Unknown tool')
 if(params.arguments!==undefined&&!isObject(params.arguments))return fail(id,-32602,'Expected an arguments object')
 const value=def.execute(params.arguments??{})
 const result={isError:!value.valid,content:[{type:'text',text:JSON.stringify(value)}]}
 if(!['2024-11-05','2025-03-26'].includes(protocol))result.structuredContent=value
 return ok(result)
}

async function reply(message){
 if(message&& !process.stdout.write(JSON.stringify(message)+'\n'))await once(process.stdout,'drain')
}
async function frame(bytes){
 let request
 try{request=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes))}
 catch{return reply(fail(null,-32700,'Invalid JSON'))}
 let response
 try{response=handle(request)}
 catch{response=fail(request?.id??null,-32603,'Calculation failed')}
 await reply(response)
}

// Bound memory even when the client forgets the newline. Discard an oversized
// line once, then continue at the next complete message.
const max=65536
let length=0,parts=[]
for await(const chunk of process.stdin){
 let start=0
 while(start<chunk.length){
  const end=chunk.indexOf(10,start)
  const part=chunk.subarray(start,end<0?chunk.length:end)
  length+=part.length
  if(length<=max)parts.push(part)
  if(end<0)break
  if(length>max)await reply(fail(null,-32600,'Maximum message size is 64 KiB'))
  else if(length)await frame(Buffer.concat(parts))
  length=0;parts=[];start=end+1
 }
}
