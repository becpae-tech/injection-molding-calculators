function calculatorURL(lang, slug){
 return 'https://sujiaomoju.com/'+(lang==='en'?'':lang+'/')+'calculators/'+slug+'/?utm_source=github&utm_medium=referral&utm_campaign=calculator_demo&utm_content='+lang
}
const get=id=>document.getElementById(id)
const params=new URLSearchParams(location.search)
const langs={'en':'English','zh-cn':'简体中文',de:'Deutsch',es:'Español',fr:'Français','pt-br':'Português (Brasil)',ja:'日本語',it:'Italiano',tr:'Türkçe',ko:'한국어',ru:'Русский',ar:'العربية',vi:'Tiếng Việt'}
const titles={C01:'cost',C02:'weight',C03:'shrink',C04:'force',C05:'mold',C06:'cycle',C07:'resin',C08:'quotes'}
const common={q:'count',n:'count',w:'w',r:'runner',b:'reject',z:'purge'}
const keys={
 C01:{...common,t:'duration',price:'price',rate:'machineRate',setup:'setup',post:'finish',mold:'investment',life:'lifetime'},
 C02:{v:'volume',d:'density',d2:'high'}, C03:{x:'target',s:'rate',s2:'high'},
 C04:{a:'area',n:'n',r:'runnerArea',p:'pressure',k:'margin'},
 C05:{steel:'steel',parts:'parts',trial:'trial',other:'other',reserve:'reserve',hours0:'hours',fee0:'fee'},
 C06:{t:'duration',f:'fill',h:'hold',c:'cool',u:'recover',o:'open',n:'count',overlap:'parallel'}, C07:common,
 C08:{q:'count',af:'fixed',av:'per',bf:'fixed',bv:'per',min:'min',max:'max'}
}
for(const [id,m] of Object.entries(models)){
 titles[id]='eng.'+m.title
 keys[id]=Object.fromEntries(m.fields.map(f=>[f.key,f.label]))
}
function term(key){
 const alias={'Angle margin':'Margin','Opening margin':'Margin','Release margin':'Margin','Wall margin':'Margin','Spare positions':'Margin','Side travel':'Slide travel','Pin angle':'Proposed angle','Lifter angle':'Proposed angle','Gate width':'Width','Bore diameter':'Diameter','Available width':'Width','Cooling duty':'Heat load'}
 const existing={'Hold time':'hold','Density':'density','Order quantity':'order','Cycle time':'duration','Cavities':'n','Part mass':'weight','Fill time':'fill'}
 return t['eng.'+(alias[key]||key)]??t[existing[key]]??key
}
const resultKeys={unit:'cost',g:'weight',oz:'weight',volume:'volume',high:'high',highOz:'high',mm:'cavity',kn:'force',area:'runnerArea',base:'base',tf:'force',short:'force',sec:'duration',hour:'output',kg:'resin',shot:'shot',cycles:'cycles',made:'total',good:'good',surplus:'surplus',runner:'runner',purge:'purge',hours:'machineHours',resin:'resinCost',machine:'machine',setup:'setup',finish:'finish',batch:'subtotal',net:'net',allocation:'alloc',amortized:'total',cash:'cash',steel:'steel',parts:'parts',trial:'trial',other:'other',job0:'hours',subtotal:'subtotal',contingency:'reserve',total:'investment',totalA:'total',totalB:'total',cross:'cross'}
const focusResult={C01:'unit',C05:'total',C07:'kg',C08:'delta'}
let lang=Object.hasOwn(langs,params.get('lang'))?params.get('lang'):'en'
let current=Object.hasOwn(titles,params.get('tool'))?params.get('tool'):'C02'
const drafts={}
let t, fmt
function normalize(v){
 return v.trim().replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[٫,]/g,'.')
}
function unit(u){
 return ({'cash':'USD','/kg':'USD/kg','/h':'USD/h','/part':'USD/'+t.part,'USD/part':'USD/'+t.part,'parts/min':t.part+'/min','parts/h':t.part+'/h',parts:t.part})[u]??u
}
function title(k){
 if(models[current])return term(keys[current][k])
 if(k==='q')return t.order
 if(current==='C08'&&['af','av','bf','bv'].includes(k))return k[0].toUpperCase()+' · '+t[keys[current][k]]
 return t[keys[current][k]]
}
function label(k,x){
 if(k==='area')return t.projected
 if(k==='runner')return t.totalRunner
 if(k==='job0')return t.hours+' × '+t.fee
 if(k==='delta')return 'B − A'
 if(k==='first')return t.lower+' · '+(+x.av>+x.bv?'B':'A')+' (≥)'
 if(k==='totalA'||k==='totalB')return k.at(-1)+' · '+t.total
 return t[resultKeys[k]]
}
function describe(x){
 if(models[current]){
  const m=models[current]
  get('method').textContent=m.formula+'\n'+term('limit'+current)
  return
 }
 const math={
  C01:t.subtotal+' ÷ '+t.order+' + '+t.investment+' ÷ '+t.lifetime,
  C02:t.volume+' × '+t.density,
  C03:t.target+' ÷ (1 − '+t.rate+' / 100)',
  C04:'('+t.area+' × '+t.n+' + '+t.runnerArea+') × '+t.pressure+' × '+t.margin+' / 1000',
  C05:t.subtotal+' × (1 + '+t.reserve+' / 100)',
  C06:x.mode==='measured'?t.review.measured:t.fill+' + '+t.hold+' + '+(x.overlap?'max('+t.cool+', '+t.recover+')':t.cool+' + '+t.recover)+' + '+t.open,
  C07:t.cycles+' × '+t.shot+' / 1000 + '+t.purge,
  C08:t.fixed+' + '+t.order+' × '+t.per
 }
 get('method').textContent=math[current]+'\n'+t['limits'+current.at(-1)]
}
function render(){
 const data=drafts[current]
 const x=current==='C06'&&data.mode==='measured'?{mode:'measured',t:data.t,n:data.n}:{...data}
 if(current==='C06'&&x.mode!=='measured')delete x.t
 for(const k of Object.keys(keys[current]))if(typeof x[k]==='string')x[k]=normalize(x[k])
 if(current==='C05') x.jobs=[[x.hours0,x.fee0]]
 if(current==='C08'){x.A=[x.af,x.av];x.B=[x.bf,x.bv]}
 const a=calculate(current,VERSION,x)
 describe(x)
 for(const el of get('fields').querySelectorAll('input,select')) el.setAttribute('aria-invalid',String(Object.hasOwn(a.errors,el.name)))
 const errors=Object.entries(a.errors).filter(([k])=>k!=='jobs').map(([k,v])=>{
  if(models[current])return (keys[current][k]?title(k):t.error)+' · '+(k==='range'?t.error:v)
  const reason=k==='life'&&v.startsWith('Planned')?t.life:v.startsWith('Outside')?t.validity:v.startsWith('Enter the upper')?t.maxlow:v.includes('whole')?t.positiveCount+' (1 … 10⁹)':v.includes('multiplier')?'≥ 1':v.includes('above zero')?'> 0':v.includes('100%')?'0 ≤ % < 100':v.includes('non-negative')?'0 ≤ x < 10¹²':t.error
  return title(k)+' · '+reason
 })
 get('error').textContent=errors.join(' / ')
 get('results').replaceChildren()
 get('warnings').textContent=''
 showStudy(!builder && a.valid && current==='C06'&&x.mode!=='measured'?x:null)
 get('diagram').hidden=!models[current]||!a.valid
 if(!a.valid)return
 if(models[current]){
  drawEngineering(current,x,a.results)
  if(a.warnings.length)get('warnings').textContent='⚠ '+term('Negative margin')
 }
 if(current==='C08'){
  const d=a.results.delta
  get('warnings').textContent=(d===0?t.same:t.lower+' · '+(d>0?'A':'B'))+(a.results.cross===null?' · '+t.noCross:'')
 }
 const first=focusResult[current]
 for(const item of a.steps.sort((a,b)=>Number(b.k===first)-Number(a.k===first))){
  const row=document.createElement('div'), value=document.createElement('b')
  row.className='line';value.dir='ltr'
  const num=Number(item.text)
  const display=models[current]?fmt.format(+num.toPrecision(7)):item.k==='hour'&&num>=.01?fmt.format(+num.toFixed(2)):fmt.format(num)
  value.textContent=display+' '+unit(item.unit)
  row.append(models[current]?term(item.label):label(item.k,x),value);get('results').append(row)
 }
}
const examplesByTool={
 C03:'(400 mm − 399 mm) ÷ 400 mm × 100 = 0.25%',
 C06:'4 + 6 + max(15, 8) + 5 = 30 s   /   4 + 6 + 15 + 8 + 5 = 38 s',
 C09:'11.90 s − 2.50 s = 9.40 s → C06'
}
function displayReview(id){
 const {status,formula,methodSources}=reviews[id]
 const panel=get('review'),sample=get('reviewSample'),links=get('reviewLinks')
 panel.dataset.state=status
 get('revision').textContent=id+' · v'+formula
 get('reviewState').textContent=t.review[status]
 sample.hidden=!examplesByTool[id]
 sample.replaceChildren()
 if(!sample.hidden){
  const calculation=document.createElement('bdi')
  calculation.dir='ltr'
  calculation.textContent=examplesByTool[id]
  sample.append(t.review.sample+' · '+t.review[id],calculation)
 }
 links.replaceChildren()
 links.hidden=!methodSources.length
 if(methodSources.length)links.append(t.review.sources)
 for(const {label,url} of methodSources){
  const link=document.createElement('a')
  link.textContent=label+' ↗';link.href=url
  link.target='_blank';link.rel='noopener noreferrer';links.append(link)
 }
 const submit=get('reviewSubmit')
 submit.href='https://github.com/becpae-tech/injection-molding-calculators/issues/new?template=calculation-review.md&title='+encodeURIComponent('[Review] '+id+' · '+formula)
 submit.textContent=t.review.submit+' ↗'
}
get('useMeasured').onchange=()=>{
 drafts.C06.mode=get('useMeasured').checked?'measured':'stages'
 choose('C06')
}
function choose(id){
 current=id
 for(const b of document.querySelectorAll('nav button'))b.setAttribute('aria-pressed',String(id===b.value))
 const [slug,,,,,preset]=specs[id]
 get('online').href=calculatorURL(lang,slug)
 get('name').textContent=t[titles[id]]
 get('fields').replaceChildren()
 const initial=drafts[id]??=expand(id,preset)
 const list=fields(id,initial)
 displayReview(id)
 get('measured').hidden=id!=='C06'
 get('measured').querySelector('span').textContent=t.review.measured
 get('useMeasured').checked=initial.mode==='measured'
 if(id==='C06'&&initial.mode!=='measured')list.push(['overlap','',''])
 for(const [key,,u] of list){
  const f=models[id]?.fields.find(f=>f.key===key)
  const wrapper=document.createElement('label'),input=document.createElement(f?.options?'select':'input')
  if(f?.options)for(const v of f.options)input.add(new Option(term(v),v))
  input.name=key;input.dir='ltr'
  if(key==='overlap'){input.type='checkbox';input.checked=initial[key]}
  else{if(!f?.options)input.inputMode='decimal';input.value=initial[key]??''}
  input.oninput=()=>{initial[key]=key==='overlap'?input.checked:input.value;render()}
  wrapper.append(title(key)+(u&&!(id==='C10'&&key==='depth')?' ('+unit(u)+')':''),input)
  get('fields').append(wrapper)
 }
 render()
}
function translate(){
 t=translations[lang]
 document.documentElement.lang=lang
 document.documentElement.dir=lang==='ar'?'rtl':'ltr'
 fmt=new Intl.NumberFormat(lang,{maximumSignificantDigits:14})
 get('brand').textContent=lang==='zh-cn'?'塑胶模具网':'SuJiao Mold'
 get('devCenter').href='https://becpae-tech.github.io/injection-molding-calculators/developers/?lang='+lang
 get('devCenter').textContent=t.dev+' ↗'
 get('sandboxLink').href='https://becpae-tech.github.io/injection-molding-calculators/sandbox/?lang='+lang
 get('sandboxLink').textContent=t.sandbox+' ↗'
 get('language').value=lang;get('language').setAttribute('aria-label',t.language)
 document.title=t.title+' · '+get('brand').textContent
 document.querySelector('h1').textContent=t.title
 get('reset').textContent=t.reset
 get('online').textContent=t.site+' ↗'
 get('estimate').textContent=t.result
 get('formula').textContent=t.method
 get('limits').textContent=t.warning
 const nav=document.querySelector('nav')
 nav.replaceChildren();nav.setAttribute('aria-label',t.tools)
 for(const [id,key] of Object.entries(titles)){
  const b=document.createElement('button'),tag=document.createElement('small')
  b.value=id;tag.textContent=id;b.append(tag,t[key]);b.onclick=()=>{choose(id);widgetLabels()};nav.append(b)
 }
 choose(current)
 widgetLabels()
}
const study=get('study'), motion=matchMedia('(prefers-reduced-motion: reduce)')
let frame,playing=!motion.matches,clock=0,last,stages
const play=study.querySelector('button')
play.onclick=()=>{playing=!playing;last=0;paint(performance.now())}
motion.onchange=()=>{playing=!motion.matches;last=0;paint(performance.now())}
function showStudy(x){
 cancelAnimationFrame(frame)
 study.hidden=!x
 if(!x)return
 stages=[['fill',+x.f],['hold',+x.h],['cool',+x.c],['recover',x.overlap?Math.max(0,x.u-x.c):+x.u],['open',+x.o]].filter(s=>s[1]>0)
 clock=0;last=0;paint(performance.now())
}
function paint(now){
 cancelAnimationFrame(frame)
 if(study.hidden)return
 const total=stages.reduce((a,s)=>a+s[1],0)
 clock=(clock+(last&&playing?Math.min(100,now-last)/8000:0))%1
 last=now
 let passed=clock*total,offset=0,bars='',stage=null,progress=0
 const colors={fill:'#ff9449',hold:'#bc9dff',cool:'#52c1ff',recover:'#91a8bb',open:'#34cfb5'}
 for(const [name,s] of stages){
  bars+='<rect x="'+offset*350+'" y="115" width="'+s/total*350+'" height="10" fill="'+colors[name]+'"/>'
  offset+=s/total
  if(!stage&&passed<s){stage=name;progress=passed/s}
  passed-=s
 }
 stage??=stages.at(-1)[0]
 const gap=stage==='open'?Math.min(1,progress*4,(1-progress)*4)*100:0
 const fall=stage==='open'?Math.max(0,Math.min(1,(progress-.39)*4)):0
 const molten=stage==='fill'?progress:1
 const plastic=stage==='cool'?'hsl('+(25+177*progress)+' 88% 61%)':stage==='open'||stage==='recover'?'#50bfff':'#ff8628'
 study.querySelector('svg').innerHTML=`<defs><linearGradient id="steel"><stop stop-color="#7799bf"/><stop offset=".5" stop-color="#e3effa"/><stop offset="1" stop-color="#88a7c8"/></linearGradient></defs>
 <path d="M20 23H330M20 86H330" stroke="#6284a4" stroke-width="6"/>
 <g fill="url(#steel)"><rect x="70" y="10" width="46" height="90" rx="4"/><rect x="${134+gap}" y="10" width="55" height="90" rx="4"/><path d="M22 45h38l10 6v6l-10 6H22z"/></g>
 <path d="M68 54h48" stroke="${plastic}" stroke-width="5"/>
 <path d="M94 23v63M${159+gap} 23v63" stroke="#2786ba" stroke-width="6" stroke-dasharray="4 4"/>
 <rect x="${116+gap*(1-fall*.46)}" y="${54-35*molten+fall*fall*110}" width="18" height="${70*molten}" rx="3" fill="${plastic}" opacity="${1-fall}"/>
 ${bars}<path stroke="white" stroke-width="3" d="M${350*clock} 110v20"/>`
 study.querySelector('p').textContent=t[stage]+' · '+fmt.format(+((clock*total).toPrecision(3)))+' / '+fmt.format(total)+' s'
 play.textContent=playing?t.pause:t.play
 if(playing)frame=requestAnimationFrame(paint)
}
for(const [code,name] of Object.entries(langs))get('language').add(new Option(name,code))
get('language').onchange=e=>{lang=e.target.value;translate()}
get('reset').onclick=()=>{delete drafts[current];choose(current)}
const embedded=params.get('embed')==='1'
const builder=params.get('builder')==='1'&&!embedded

function linkMode(mode){
 const url=new URL(location.href)
 url.search='';url.hash=''
 if(mode)url.searchParams.set(mode,'1')
 url.searchParams.set('tool',current);url.searchParams.set('lang',lang)
 return url
}
const scheme=matchMedia('(prefers-color-scheme:dark)')
function styleWidget(){
 const dark=params.get('theme')==='dark'||(params.get('theme')==='auto'&&scheme.matches)
 const root=document.documentElement
 root.toggleAttribute('data-dark',dark)
 const hex=params.get('color')
 if(!/^[a-f0-9]{6}$/i.test(hex))return
 const rgb=hex.match(/../g).map(v=>parseInt(v,16))
 const luminance=channels=>channels.reduce((sum,c,i)=>{
  const x=c/255
  return sum+[.2126,.7152,.0722][i]*(x<=.04045?x/12.92:((x+.055)/1.055)**2.4)
 },0)
 // Keep text readable on both the card and the tinted result background.
 const adjusted=rgb.slice()
 while(dark?luminance(adjusted)<.55:luminance(adjusted)>.139){
  for(let i=0;i<3;i++)adjusted[i]=dark?Math.min(255,adjusted[i]+6):Math.max(0,adjusted[i]-6)
 }
 root.style.setProperty('--accent','rgb('+adjusted.join(',')+')')
 root.style.setProperty('--on',dark?'#071725':'#fff')
 root.style.setProperty('--stripe','#'+hex)
}
function widgetLabels(){
 const link=get('modeLink')
 link.textContent=builder?t.tools+' ↗':t.embed+' ↗'
 link.href=linkMode(builder?null:'builder')
 if(embedded){
  document.title=t[titles[current]]
  get('brand').hidden=true
  get('online').hidden=params.get('brand')!=='1'
  get('online').textContent=(lang==='zh-cn'?'塑胶模具网':'SuJiao Mold')+' ↗'
  get('online').href=get('online').href.replace('calculator_demo','widget')
 }
 if(!builder)return
 document.title=t.embed+' · '+get('brand').textContent
 document.querySelector('h1').textContent=t.embed
 get('tool').replaceChildren(...Object.entries(titles).map(([id,k])=>new Option(t[k],id)))
 get('tool').value=current
 for(const el of document.querySelectorAll('[data-key]'))el.textContent=t[el.dataset.key]
 get('code').setAttribute('aria-label',t.embed)
 get('viewport').setAttribute('aria-label',t.viewport)
 updateCode()
}
let stopFit,setupURL,testHTML
function updateCode(){
 current=get('tool').value
 const format=get('format').value
 const wp=format==='wordpress'
 const automatic=format==='element'||wp
 get('wpDownload').hidden=!wp
 const o=widgetOptions({
  tool:current,lang,theme:get('theme').value,color:get('color').value.slice(1),
  brand:get('credit').checked?'1':'0',width:get('fluid').checked?'100%':get('width').value||'900',height:get('height').value
 })
 get('width').disabled=get('fluid').checked
 get('height').disabled=automatic
 const iframe=get('preview')
 const title=t[titles[current]]
 iframe.title=title
 iframe.style.maxWidth='min(100%, '+get('viewport').value+')'
 iframe.width=o.width
 const url=linkMode(null)
 url.search=new URL(widgetURL(o)).search
 if(automatic)url.searchParams.set('fit','1')
 if(iframe.src!==url.href){
  stopFit?.()
  iframe.height=o.height
  if(automatic&&location.origin!=='null')stopFit=fitWidget(iframe,location.origin)
  iframe.src=url.href
 }else if(!automatic)iframe.height=o.height
 const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')
 const props='src="'+esc(widgetURL(o))+'" title="'+esc(title)+'" width="'+o.width+'" height="'+o.height+'"'
 const html='<iframe '+props+' style="border:0;max-width:100%" loading="lazy" referrerpolicy="no-referrer"></iframe>'
 const element='\x3cscript type="module" src="'+widgetHost+'widget.js" referrerpolicy="no-referrer"><\/script>\n'+
  '<sujiao-calculator '+Object.entries(o).map(([k,val])=>k+'="'+val+'"').join(' ')+' title="'+esc(title)+'"></sujiao-calculator>'
 const code={
  html,element,
  wordpress:'[sujiao_calculator '+Object.entries(o).map(([key,v])=>key+'="'+v+'"').join(' ')+']',
  react:'export default function MoldCalculator() {\n  return <iframe '+props+' style={{border: 0, maxWidth: "100%"}} loading="lazy" referrerPolicy="no-referrer" />\n}',
  vue:'<template>\n  '+html+'\n</template>'
 }
 get('code').value=code[format]
 get('hint').textContent=wp?t.wpHelp:automatic?t.howElement:t.howFrame
 const share=new URL(widgetHost)
 share.search=new URLSearchParams({builder:'1',...o,format})
 setupURL=share.href
 testHTML='<!doctype html>\n<html lang="'+lang+'" dir="'+document.documentElement.dir+'"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(title)+'</title><body>\n'+(format==='element'?element:html)+'\n</body></html>'
 get('modeLink').href=linkMode(null)
 get('status').textContent=''
}
if(embedded){
 document.body.classList.add('embedded')
 styleWidget()
 scheme.addEventListener('change',styleWidget)
 if(params.get('fit')==='1'&&parent!==window&&typeof ResizeObserver==='function'){
  let observer
  window.addEventListener('message',event=>{
   if(event.source!==parent||event.data!=='sujiao:measure'||!/^https?:\/\//.test(event.origin))return
   observer?.disconnect()
   const reply=()=>parent.postMessage({type:'sujiao:height',height:Math.ceil(document.body.getBoundingClientRect().height)+2},event.origin)
   observer=new ResizeObserver(reply)
   observer.observe(document.body)
  })
 }
}
if(builder){
 document.body.classList.add('builder')
 get('designer').hidden=false
 const o=widgetOptions(Object.fromEntries(params))
 get('theme').value=o.theme
 get('color').value='#'+o.color
 get('fluid').checked=o.width==='100%'
 if(o.width!=='100%')get('width').value=o.width
 get('height').value=o.height
 get('credit').checked=o.brand==='1'
 if(['html','react','vue','element','wordpress'].includes(params.get('format')))get('format').value=params.get('format')
 get('designer').oninput=updateCode
 for(const name of ['width','height'])get(name).onchange=()=>{
  get(name).value=get('preview')[name]
  updateCode()
 }
 async function copyValue(value){
  try{await navigator.clipboard.writeText(value);get('status').textContent=t.copied}
  catch{window.prompt(t.manual,value)}
 }
 get('copy').onclick=()=>copyValue(get('code').value)
 get('setup').onclick=()=>copyValue(setupURL)
 get('downloadTest').onclick=()=>{
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([testHTML],{type:'text/html'}))
  a.download='sujiao-'+current+'-'+lang+'.html'
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),1500)
 }
}
translate()
