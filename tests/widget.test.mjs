import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {widgetOptions,widgetURL,fitWidget} from '../src/widget.js'
const read=p=>readFileSync(p,'utf8')
const ui=JSON.parse(read('examples/ui.json'))
for(const lang of Object.keys(ui))test('Widget guardrails and 16 calculator links · '+lang,()=>{
 const doc=read(({en:'README.md','zh-cn':'README.zh-CN.md'})[lang]||'docs/languages/'+lang+'.md')
 assert.ok(doc.includes('?builder=1&lang='+lang))
 for(let n=1;n<=16;n++){
  const tool='C'+String(n).padStart(2,'0')
  const url=new URL(widgetURL({lang,tool,theme:'auto',price:7890}))
  assert.equal(url.origin,'https://becpae-tech.github.io')
  assert.deepEqual(Object.fromEntries(url.searchParams),{embed:'1',lang,tool,theme:'auto',color:'0856b4',brand:'0'})
 }
})
test('Bound dimensions and ignore unsupported settings',()=>{
 assert.deepEqual(widgetOptions({tool:'C17',width:-12,height:5000,lang:'constructor',theme:'invalid',color:'1234567',brand:'true'}),
  {tool:'C02',width:'280',height:'2400',lang:'en',theme:'light',color:'0856b4',brand:'0'})
 assert.equal(read('public/widget.js'),read('src/widget.js')+'\ndefineCalculator()\n')
})
test('Only this iframe may resize itself and detached elements stop listening',()=>{
 const listeners=new Map()
 const events={addEventListener:(k,f)=>listeners.set(k,f),removeEventListener:k=>listeners.delete(k)}
 const origin='https://example.org',source={},frame={...events,contentWindow:source,height:'760'}
 globalThis.window=events
 try{
  const detach=fitWidget(frame,origin)
  const receive=listeners.get('message')
  const data={type:'sujiao:height',height:921}
  receive({source:{},data,origin})
  receive({source,data,origin:'https://other.example'})
  receive({source,origin,data:{...data,height:999999}})
  receive({source,origin,data:{...data,type:'other'}})
  assert.equal(frame.height,'760')
  receive({source,data,origin})
  assert.equal(frame.height,'921')
  detach()
  assert.equal(listeners.size,0)
 }finally{delete globalThis.window}
})

test('WordPress distribution includes only local calculator assets and plugin code',()=>{
 const zip=readFileSync('public/sujiao-calculators.zip')
 assert.equal(zip.readUInt32LE(),0x04034b50)
 assert.equal(zip.readUInt32LE(zip.length-22),0x06054b50)
 assert.equal(zip.readUInt16LE(zip.length-12),6)
 for(const name of ['sujiao-calculators.php','calculator.html','resize.js','readme.txt','LICENSE','NOTICE'])
  assert.ok(zip.includes('sujiao-calculators/'+name))
 assert.ok(zip.includes(readFileSync('demo.html')))
 assert.ok(zip.includes(readFileSync('wordpress/sujiao-calculators.php')))
})
