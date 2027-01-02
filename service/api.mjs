import {createServer} from 'node:http'
import {readFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {resolve} from 'node:path'
import {invalid} from './run.mjs'
import {routes,prefix,spec,catalogs} from './routes.mjs'
export {routes,spec}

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
    for(const [key,values] of Object.entries(catalogs))if(path===prefix+key)return send(200,values)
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
