const $=id=>document.getElementById(id)
const original='<!doctype html>\n'+document.documentElement.outerHTML
const params=new URLSearchParams(location.search)
let lang=Object.hasOwn(translations,params.get('lang'))?params.get('lang'):'en'
const byPath=path=>endpoints.find(x=>x.path===path||x.id===path)
let current=byPath(params.get('api')||'')||byPath('/api/v1/materials/part')
let t,reply,inputView='input',resultView='summary',timer
const requests=new Map()
const apiBase='http://127.0.0.1:7316'
const pretty=value=>JSON.stringify(value,null,2)
const industry=industryCases.find(c=>(c.tool||'C06')===current.id&&c.key===params.get('case'))
if(industry)requests.set(current.path,pretty(industry.input))
function caseVisible(){return industry&&current.id===(industry.tool||'C06')&&requests.get(current.path)===pretty(industry.input)}
function node(tag,text,cls){
 const n=document.createElement(tag)
 if(text!==undefined)n.textContent=text
 if(cls)n.className=cls
 return n
}
function download(file,type,text){
 const a=node('a')
 a.href=URL.createObjectURL(new Blob([text],{type}))
 a.download=file
 a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
function message(text){
 clearTimeout(timer)
 $('toast').textContent=text
 timer=setTimeout(()=>$('toast').textContent='',2400)
}
async function copy(text){
 try{await navigator.clipboard.writeText(text);message(t.copied)}
 catch{window.prompt(t.copyText,text)}
}
function label(x){return t[x.id||x.path.split('/').pop()]||x.name}
function shareURL(){
 const url=new URL(location.href)
 url.search='';url.hash=''
 url.searchParams.set('lang',lang)
 url.searchParams.set('api',current.id||current.path)
 if(caseVisible())url.searchParams.set('case',industry.key)
 return url.href
}
function menu(){
 const nav=document.querySelector('nav'),select=$('smallMenu')
 const search=$('filter').value.trim().toLowerCase()
 nav.replaceChildren();select.replaceChildren()
 const matches=endpoints.filter(x=>[label(x),x.name,x.id,x.path,x.method].join(' ').toLowerCase().includes(search))
 for(const [key,filter] of [
  ['materials',x=>x.path.includes('/materials/')],
  ['examples',x=>!x.id&&x.method==='POST'&&!x.path.includes('/materials/')],
  ['tools',x=>x.id],['catalog',x=>x.method==='GET']]){
  const entries=matches.filter(filter)
  if(!entries.length)continue
  const opt=node('optgroup');opt.label=t[key]
  nav.append(node('h3',t[key]))
  for(const x of entries){
   const button=node('button',label(x)),icon=node('small',x.id||x.method)
   button.value=x.path
   icon.dataset.method=x.method
   if(x.id)icon.dataset.id=x.id
   icon.dir='ltr'
   button.prepend(icon)
   button.setAttribute('aria-pressed',String(x===current))
   button.onclick=()=>choose(x)
   nav.append(button)
   opt.append(new Option((x.id?x.id+' · ':'')+label(x),x.path))
  }
  select.append(opt)
 }
 if(!matches.length){nav.append(node('p',t.empty));select.add(new Option(t.empty,''))}
 else if(matches.includes(current))select.value=current.path
 else{select.insertBefore(new Option(t.search,''),select.firstChild);select.value=''}
 select.disabled=!matches.length
}
function mark(id,view){
 for(const button of $(id).children)button.setAttribute('aria-pressed',String(button.dataset.view===view))
}
function lines(){
 const n=Math.min(10000,$('body').value.split('\n').length)
 document.querySelector('.numbers').textContent=Array.from({length:n},(_,i)=>i+1).join('\n')
 syncLines()
}
function syncLines(){document.querySelector('.numbers').scrollTop=$('body').scrollTop}
function snippet(){
 const {path,method}=current,url=apiBase+path
 const post=method==='POST'
 const op=spec.paths[path][method.toLowerCase()]
 if(inputView==='schema')return pretty(post?op.requestBody.content['application/json'].schema:op.responses[200].content['application/json'].schema)
 const raw=post?JSON.stringify(JSON.parse($('body').value)):''
 const arg=JSON.stringify(raw)
 if($('syntax').value==='Python')return 'import json\nfrom urllib.request import Request, urlopen\n\nreq = Request("'+url+'"'+(post?',\n    data='+arg+'.encode("utf-8"),\n    headers={"Content-Type": "application/json"}':'')+')\nwith urlopen(req) as res:\n    print(json.load(res))'
 if($('syntax').value==='JavaScript')return 'const res = await fetch'+'("'+url+'"'+(post?', {\n  method: "POST",\n  headers: {"Content-Type": "application/json"},\n  body: '+arg+'\n}':'')+')\nconsole.log(await res.json())'
 return 'curl '+(post?"-H 'Content-Type: application/json' --data-raw '"+raw.replaceAll("'","\\u0027")+"' ":'')+url
}
function requestView(view){
 inputView=view
 mark('requesttabs',view)
 $('editor').hidden=view!=='input'
 $('snippet').hidden=view==='input'
 $('codebar').hidden=view!=='code'
 $('copy').disabled=false
 if(view==='input'){lines();return}
 try{$('sample').textContent=snippet()}
 catch{$('sample').textContent=t.check;$('copy').disabled=true}
}
function metric(key,value){
 const r=node('div',undefined,'metric')
 const b=node('b',String(value??'—'));b.dir='auto'
 r.append(node('span',key),b)
 $('summary').append(r)
}
function show(){
 const area=$('summary'),raw=$('raw')
 area.replaceChildren()
 for(const btn of $('quick').children)btn.setAttribute('aria-pressed','false')
 raw.textContent=reply?pretty(reply.data):''
 $('save').disabled=$('copyResult').disabled=!reply
 $('status').textContent=reply?String(reply.status)+(reply.data.allValid===false?' !':reply.status===200?' OK':''):''
 $('status').dataset.error=String(reply?.status>=400||reply?.data?.allValid===false)
 mark('replytabs',resultView)
 area.hidden=!!reply&&resultView==='json'
 raw.hidden=!area.hidden
 area.scrollTop=raw.scrollTop=0
 if(!reply){area.append(node('p',t.pending));return}
 const d=reply.data
 const nf=new Intl.NumberFormat(lang,{maximumSignificantDigits:8})
 if(reply.status!==200){
  area.append(node('p',t.check))
  for(const [key,v] of Object.entries(d.errors))metric(key,v)
  return
 }
 if(Array.isArray(d)){
  for(const rec of d)metric(rec.id||rec.code,rec.grade||rec.name||rec.title)
 }else if(d.record){
  metric(t.grade,d.record.grade||d.record.name)
  metric(t.density,d.record.densityGcm3?nf.format(d.record.densityGcm3)+' g/cm³':'—')
  for(const [key,val] of Object.entries(d.record))if(val!=null&&!['grade','name','densityGcm3','url','sources'].includes(key))metric(key,typeof val==='object'?JSON.stringify(val):val)
  const link=node('a',t.materials+' ↗');link.href=d.record.url;link.target='_blank';link.rel='noopener';area.append(link)
 }else if(d.items){
  d.items.forEach((x,i)=>metric((i+1)+' · '+(x.id||x.code),x.valid?'OK':t.check))
 }else if(d.to)metric(d.from+' → '+d.to,nf.format(d.value)+' '+d.to)
 else{
  if(d.direction){
   for(const btn of $('quick').children)btn.setAttribute('aria-pressed',String(btn.dataset.l===d.direction))
   const hero=node('div',undefined,'visual')
   const text=node('div')
   text.append(node('span',t.weight),node('strong',nf.format(d.summary.partG)+' g'),node('span',d.grade.code))
   hero.append(text,$('drawing').content.cloneNode(true))
   const arrow=hero.querySelector('#arrow')
   if(d.direction==='cross')arrow.setAttribute('transform','rotate(90) scale(.8)')
   if(!['flow','cross'].includes(d.direction))arrow.remove()
   area.append(hero)
   if(t[d.direction])metric(t.rate,t[d.direction]+' · '+nf.format(d.grade.shrinkagePct[d.direction])+'%')
  }
  const labels={cavityMm:t.cavity,partG:t.weight,cycleS:t.cycle}
  for(const [key,val] of Object.entries(d.summary||d.results||{})){
   if(d.direction&&key==='partG')continue
   const unit=d.units?.[key]||({partG:'g',cycleS:'s',cavityMm:'mm',minMm:'mm',maxMm:'mm',blankKg:'kg',stockUSD:'USD'})[key]||''
   metric(labels[key]||key,val==null?'—':(typeof val==='number'?nf.format(val):String(val))+' '+unit)
  }
  if(d.grade)metric(t.grade,d.grade.grade||d.grade.name)
  for(const c of d.candidates||[])metric(c.code,c.name)
  const notes=d.direction?[t.gradeCheck,...(d.direction==='none'?[]:[
   lang==='zh-cn'?d.warnings[1].replace('parallel / normal to flow','沿流向 / 横流向'):d.warnings[1],t.orientation
  ])]:[...(d.warnings||[]),...(d.assumptions||[])]
  for(const warning of notes)area.append(node('p',warning))
 }
}
function execute(){
 reply=simulate(current.path,$('body').value)
 show()
}
function choose(x,reset=false){
 current=x
 const get=x.method==='GET'
 $('verb').textContent=x.method
 $('path').textContent=x.path
 $('title').textContent=label(x)
 $('body').readOnly=get
 $('body').placeholder=get?t.noBody:''
 if(reset)requests.delete(x.path)
 $('industry').hidden=!caseVisible()
 if(caseVisible()){
  const ref=node('a',industry.machine+' ↗')
  ref.href=industry.url
  $('industry').replaceChildren(ref,' · '+(industry.tool?t[industry.tool]+' · '+t.arithmetic:t[industry.key]+' · '+t.note))
 }
 $('body').value=requests.get(x.path)??(get?'':pretty(x.example))
 $('body').scrollTop=0
 $('reset').disabled=get
 $('quick').hidden=x.path!=='/api/v1/materials/part'
 $('share').hidden=location.protocol==='file:'
 menu()
 requestView('input')
 resultView=Array.isArray(x.example?.items)?'json':'summary'
 execute()
 if(location.protocol.startsWith('http'))history.replaceState(null,'',shareURL())
}
function translate(){
 t=translations[lang]
 document.documentElement.lang=lang
 document.documentElement.dir=lang==='ar'?'rtl':'ltr'
 $('brand').querySelector('span').textContent=lang==='zh-cn'?'塑胶模具网':'SuJiao Mold'
 $('brand').href='https://sujiaomoju.com/'+(lang==='en'?'':lang+'/')+'open-source/'
 document.title=t.title+' · '+$('brand').textContent
 for(const el of document.querySelectorAll('[data-l]'))el.textContent=t[el.dataset.l]
 $('language').value=lang
 $('language').setAttribute('aria-label',t.language)
 $('filter').placeholder=t.search
 $('filter').value=''
 for(const el of [$('filter'),$('smallMenu'),document.querySelector('nav')])el.setAttribute('aria-label',t.search)
 $('devLink').href=location.protocol==='file:'?'https://becpae-tech.github.io/injection-molding-calculators/developers/?lang='+lang:'../developers/?lang='+lang
 $('docs').href=$('repo').href+'/blob/v'+spec.info.version+'/docs/api.md'
 choose(current)
}
for(const [code,terms] of Object.entries(translations))$('language').add(new Option(terms.name,code))
$('language').onchange=e=>{lang=e.target.value;translate()}
$('filter').oninput=menu
$('filter').onkeydown=e=>{
 if(e.key==='Enter')document.querySelector('nav button')?.click()
}
$('smallMenu').onchange=e=>{if(e.target.value)choose(byPath(e.target.value))}
$('body').onscroll=syncLines
$('body').oninput=()=>{requests.set(current.path,$('body').value);$('industry').hidden=!caseVisible()
 if(location.protocol.startsWith('http'))history.replaceState(null,'',shareURL())
 reply=null;lines();show()}
$('body').onkeydown=e=>{if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();execute()}}
$('reset').onclick=()=>choose(current,true)
$('run').onclick=()=>{execute();if(matchMedia('(max-width:720px)').matches)$('status').scrollIntoView({block:'center'})}
$('syntax').onchange=()=>requestView('code')
for(const b of $('requesttabs').children)b.onclick=()=>requestView(b.dataset.view)
for(const b of $('replytabs').children)b.onclick=()=>{resultView=b.dataset.view;show()}
for(const b of $('quick').children)b.onclick=()=>{
 try{
  const input=JSON.parse($('body').value)
  input.direction=b.dataset.l
  $('body').value=pretty(input)
  $('body').oninput()
  requestView('input')
  execute()
 }catch{message(t.check)}
}
$('copy').onclick=()=>copy(inputView==='input'?$('body').value:$('sample').textContent)
$('copyResult').onclick=()=>copy($('raw').textContent)
$('share').onclick=()=>copy(shareURL())
$('save').onclick=()=>download(current.name+'.json','application/json',pretty(reply.data))
$('spec').onclick=()=>download('openapi.json','application/json',pretty({...spec,servers:[{url:apiBase}]}))
$('offline').onclick=()=>download('sujiao-sandbox.html','text/html',original)
translate()
