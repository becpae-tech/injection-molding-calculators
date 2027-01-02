// Explicit, read-only deploy check. No credentials, cookies or redirect following.
import {readFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import {specs} from '../src/index.js'
const json=p=>JSON.parse(readFileSync(new URL(p,import.meta.url),'utf8'))
const release='v'+json('../package.json').version
const host='https://sujiaomoju.com'
export function paths(full=false){
 const shared=['/open-source/developers/','/open-source/sandbox/']
 const routes=['/open-source/']
 if(full)routes.push('/','/data-sources/',...Object.values(specs).map(([slug])=>'/calculators/'+slug+'/'))
 return shared.concat(Object.keys(json('ui.json')).flatMap(lang=>routes.map(path=>(lang==='en'?'':'/'+lang)+path)))
}
export function inspect(path,status,body){
 const versions=[...new Set(body.match(/\bv0\.\d+\.\d+\b/g)||[])]
 const marker=path.endsWith('/developers/')?'id="exercise"':path.endsWith('/sandbox/')?'id="editor"':path.endsWith('/open-source/')?'id="downloads"':'data-oss-source'
 const state=status>=300&&status<400?'redirect':status!==200?'http-error':
  versions.length!==1||versions[0]!==release?'version-mismatch':!body.includes(marker)?'content-mismatch':'current'
 return {path,status,versions,state}
}
async function main(){
 const queue=paths(process.argv.includes('--full')),rows=[]
 async function worker(){
  while(queue.length){
   const path=queue.shift()
   try{
    const res=await fetch(host+path,{redirect:'manual',signal:AbortSignal.timeout(15000)})
    const result=inspect(path,res.status,await res.text())
    rows.push(result)
    if([403,429].includes(res.status))queue.length=0
   }catch{rows.push({path,state:'unverified'})}
   if(queue.length)await new Promise(resolve=>setTimeout(resolve,350))
  }
 }
 const expected=queue.length
 await Promise.all([worker(),worker()])
 const current=rows.filter(r=>r.state==='current').length
 console.log(JSON.stringify({release,host,utc:new Date().toISOString(),expected,checked:rows.length,current,rows},null,2))
 if(current!==expected)process.exitCode=1
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)await main()
