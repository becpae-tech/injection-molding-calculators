import test from 'node:test'
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {catalog,planExample,release} from '../service/catalog.mjs'
import {run,plan,convertUnits} from '../service/run.mjs'

import {materialRoutes} from '../service/materials.mjs'

const rpc=(id,method,params={})=>({jsonrpc:'2.0',id,method,params})
const clientInfo={name:'smoke',version:'1'}
const init=(protocolVersion='2025-11-25')=>rpc(1,'initialize',{protocolVersion,clientInfo,capabilities:{}})
const ready=rpc(undefined,'notifications/initialized')
function exchange(...lines){
 const input=lines.map(x=>typeof x==='string'?x:JSON.stringify(x)).join('\r\n')+'\r\n'
 const child=spawnSync(process.execPath,['service/mcp.mjs'],{encoding:'utf8',input,timeout:10000,maxBuffer:2*1024*1024})
 assert.equal(child.status,0,child.stderr||String(child.error))
 assert.equal(child.stderr,'')
 return child.stdout.trim().split('\n').map(s=>JSON.parse(s))
}
const call=(id,name,args,_meta)=>rpc(id,'tools/call',{name,arguments:args,_meta})
const units={pair:'in:mm',value:2}
test('stdio exposes 22 distinct, read-only tools with SDK-equivalent results',()=>{
 const samples=[...materialRoutes.map(r=>[r.name,r.example,r.call(r.example)]),...catalog.map(m=>[m.name,m.example,run(m.id,m.example)]),
  ['estimate_production_plan',planExample,plan(planExample)],['convert_molding_units',units,convertUnits(units)]]
 const [hello,list,...calls]=exchange(init(),ready,rpc(2,'tools/list'),...samples.map(([name,input],i)=>call(3+i,name,input)))
 assert.equal(hello.result.serverInfo.version,release)
 assert.equal(hello.result.protocolVersion,'2025-11-25')
 const tools=list.result.tools
 assert.equal(new Set(tools.map(t=>t.name)).size,22)
 assert.deepEqual(tools.map(t=>t.name),samples.map(s=>s[0]))
 assert.ok(tools.every(t=>t.annotations.readOnlyHint&&!t.annotations.openWorldHint&&t.inputSchema.type==='object'))
 assert.equal(calls.length,22)
 samples.forEach(([name,,expected],i)=>{
  const {result,id}=calls[i]
  assert.equal(id,i+3)
  assert.equal(result.isError,false,name)
  assert.deepEqual(result.structuredContent,JSON.parse(JSON.stringify(expected)))
  assert.deepEqual(JSON.parse(result.content[0].text),result.structuredContent)
 })
})
test('invalid inputs do not kill the server or produce estimates',()=>{
 const messages=exchange('{','x'.repeat(66000),rpc(0,'tools/list'),init(),rpc(2,'tools/list'),ready,
  rpc(3,'resources/list'),call(4,'unknown',{}),call(5,'estimate_production_plan',{}),
  call(6,'convert_molding_units',{...units,extra:true}),rpc('ping','ping'))
 assert.deepEqual(messages.map(m=>m.error?.code),[-32700,-32600,-32600,undefined,-32600,-32601,-32602,undefined,undefined,undefined])
 for(const m of messages.slice(7,9)){
  assert.equal(m.result.isError,true)
  assert.equal(m.result.structuredContent.valid,false)
  assert.ok(Object.keys(m.result.structuredContent.errors).length)
 }
 assert.equal(messages.at(-1).id,'ping')
})
test('legacy client receives text with no structured content',()=>{
 const [hello,response]=exchange(init('2025-03-26'),ready,call(2,'convert_molding_units',units))
 assert.equal(hello.result.protocolVersion,'2025-03-26')
 assert.equal(response.result.structuredContent,undefined)
 assert.deepEqual(JSON.parse(response.result.content[0].text),convertUnits(units))
})
test('per-request metadata, discovery, protocol mismatch and tool call',()=>{
 const version='io.modelcontextprotocol/protocolVersion'
 const _meta={[version]:'2026-07-28','io.modelcontextprotocol/clientInfo':clientInfo,'io.modelcontextprotocol/clientCapabilities':{}}
 const [bad,discover,list,response]=exchange(rpc(1,'server/discover',{_meta:{..._meta,[version]:'unknown'}}),
  rpc(2,'server/discover',{_meta}),rpc(3,'tools/list',{_meta}),call(4,'convert_molding_units',units,_meta))
 assert.equal(bad.error.code,-32022)
 assert.deepEqual(discover.result.supportedVersions,[_meta[version]])
 assert.equal(list.result.tools.length,22)
 assert.equal(response.result.resultType,'complete')
 assert.deepEqual(response.result.structuredContent,convertUnits(units))
})
