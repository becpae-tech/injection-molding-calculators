// Node.js 22+, no client library, network access or global configuration needed.
import {spawn} from 'node:child_process'
import {fileURLToPath} from 'node:url'
import {createInterface} from 'node:readline'
import {planExample} from '../service/catalog.mjs'

const child=spawn(process.execPath,[fileURLToPath(new URL('../service/mcp.mjs',import.meta.url))],
 {stdio:['pipe','pipe','inherit'],windowsHide:true})
const lines=createInterface({input:child.stdout})[Symbol.asyncIterator]()
const timer=setTimeout(()=>child.kill(),10000)
function send(id,method,params){
 child.stdin.write(JSON.stringify({jsonrpc:'2.0',id,method,params})+'\n')
}
async function request(id,method,params={}){
 send(id,method,params)
 const {value,done}=await lines.next()
 if(done)throw Error('Server stopped before replying')
 const message=JSON.parse(value)
 if(message.error||message.id!==id)throw Error(message.error?.message??'Unexpected reply')
 return message.result
}
try{
 const hello=await request(1,'initialize',{protocolVersion:'2025-11-25',capabilities:{},
  clientInfo:{name:'production-planner',version:'1.0.0'}})
 if(hello.protocolVersion!=='2025-11-25')throw Error('Protocol mismatch')
 send(undefined,'notifications/initialized',{})
 const {tools}=await request(2,'tools/list')
 console.log(hello.serverInfo,tools.length,'tools')
 const report=await request(3,'tools/call',{name:'estimate_production_plan',arguments:planExample})
 if(report.isError)throw Error(report.content[0].text)
 const {summary,notice,assumptions}=report.structuredContent
 console.log(notice,summary,assumptions)
}finally{
 clearTimeout(timer)
 child.stdin.end()
}
