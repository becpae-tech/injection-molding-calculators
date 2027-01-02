'use strict'
const $=s=>document.querySelector(s)
function element(tag,text){
 const e=document.createElement(tag);e.textContent=text;return e
}
let selected,serial=0
const format=new Intl.NumberFormat('en-US',{maximumSignificantDigits:8})
function status(label,error=false){
 $('#state').textContent=label
 $('#state').dataset.error=String(error)
}
function clear(){
 serial++
 $('#results').replaceChildren()
 $('pre').textContent=''
 $('#raw').open=false
 status('Ready')
}
function select(path,op){
 selected=path
 $('#path').textContent=path
 $('#title').textContent=op.summary
 $('#method').textContent=op.description
 const {example,schema}=op.requestBody.content['application/json']
 $('textarea').value=JSON.stringify(example,null,2)
 $('dl').replaceChildren()
 for(const [key,p] of Object.entries(schema.properties)){
  const options=p.enum?' · '+p.enum.join(', '):''
  $('dl').append(element('dt',key),element('dd',(p.description||p.type)+options))
 }
 for(const button of document.querySelectorAll('nav button'))button.setAttribute('aria-pressed',String(button.value===path))
 clear()
}
const summaryLabels={
 minMm:'Min cavity (mm)',maxMm:'Max cavity (mm)',shots:'Expected shots',blankKg:'Stock (kg)',stockUSD:'Stock (USD)',
 cavityMm:'Cavity dimension (mm)',partG:'Part weight (g)',resinKg:'Resin order (kg)',
 coolingAfterHoldS:'Cooling after hold (s)',cycleS:'Cycle (s)',theoreticalUPH:'Theoretical parts/h',
 goodUPH:'Good parts/h',clampKN:'Clamp target (kN)',toolUSD:'Tooling (USD)',
 unitUSD:'Allocated cost (USD/part)',cashUSD:'First batch (USD)',workingDays:'Working days'
}
function show(data){
 $('pre').textContent=JSON.stringify(data,null,2)
 const results=$('#results')
 const fields=data.summary||data.results||(data.to?{value:data.value}:null)
 if(!fields)$('#raw').open=true
 if(data.grade)results.append(element('p',data.grade.grade||data.grade.name))
 for(const c of data.candidates||[]){
  const a=element('a',c.name+' ↗')
  a.href=c.url
  a.target='_blank'
  a.rel='noopener noreferrer'
  results.append(element('p',''))
  results.lastChild.append(a)
 }
 for(const [key,v] of Object.entries(fields||{})){
  const row=element('div',data.summary?summaryLabels[key]||key:key)
  const unit=data.units?.[key]||data.to||''
  row.append(element('strong',v===null?'—':format.format(v)+' '+unit))
  results.append(row)
 }
 for(const line of [...(data.warnings||[]),...(data.assumptions||[])])results.append(element('p',line))
}
async function run(){
 clear()
 const ticket=serial
 let body
 try{body=JSON.stringify(JSON.parse($('textarea').value))}
 catch{status('Check JSON syntax',true);return}
 status('Running…')
 try{
  const res=await fetch(selected,{method:'POST',headers:{'Content-Type':'application/json'},body})
  const data=await res.json()
  if(ticket!==serial)return
  status('HTTP '+res.status+(data.allValid===false?' · Check batch':''),!res.ok||data.allValid===false)
  show(data)
 }catch{if(ticket===serial)status('Local API unreachable',true)}
}
async function init(){
 const api=await (await fetch('/openapi.json')).json()
 $('#version').textContent='v'+api.info.version+' · local'
 for(const [path,{post}] of Object.entries(api.paths)){
  if(!post)continue
  const button=element('button',post.summary.replace(/ Calculator$/,''))
  button.value=path
  button.onclick=()=>select(path,post)
  $('nav').append(button)
 }
 const catalog=await (await fetch('/api/v1/calculators/')).json()
 for(const c of catalog){
  const button=[...document.querySelectorAll('nav button')].find(b=>b.value.endsWith('/'+c.slug))
  button.prepend(element('small',c.id))
 }
 $('#filter').oninput=e=>{
  for(const b of document.querySelectorAll('nav button'))b.hidden=!(b.textContent+' '+b.value).toLowerCase().includes(e.target.value.toLowerCase())
 }
 $('textarea').oninput=clear
 $('#reset').onclick=()=>select(selected,api.paths[selected].post)
 $('#run').onclick=run
 $('#copy').onclick=async()=>{
  try{
   const json=JSON.stringify(JSON.parse($('textarea').value)).replaceAll("'","\\u0027")
   await navigator.clipboard.writeText("curl -H 'Content-Type: application/json' --data '"+json+"' "+location.origin+selected)
   status('Copied')
  }catch{status('Check JSON or clipboard access',true)}
 }
 const path='/api/v1/plan'
 select(path,api.paths[path].post)
 await run()
}
init().catch(()=>status('Cannot load local API',true))
