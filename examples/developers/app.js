const $=id=>document.getElementById(id)
const repo='https://github.com/becpae-tech/injection-molding-calculators'
const root=repo+'/blob/v'+data.version+'/'
const demo='https://becpae-tech.github.io/injection-molding-calculators/'
const params=new URLSearchParams(location.search)
let lang=Object.hasOwn(data.labels,params.get('lang'))?params.get('lang'):'en'
let active=data.cases.find(c=>c.key===params.get('case'))||data.cases[0]
let t
function create(tag,content){
 const el=document.createElement(tag)
 if(content)el.textContent=content
 return el
}
function link(title,url){
 const a=create('a',title+' ↗')
 a.href=url
 return a
}
function sandbox(id){
 const base=location.protocol==='file:'?demo:new URL('../',location.href).href
 return base+'sandbox/?lang='+lang+'&api='+id
}
function renderCase(c){
 active=c
 for(const b of $('choices').children)b.setAttribute('aria-pressed',String(b.value===c.key))
 $('machine').textContent=c.machine
 $('source').textContent=t.review.sources+' ↗'
 $('source').href=c.url
 const {n,t:seconds}=c.input
 $('marks').replaceChildren(...Array.from({length:n},()=>create('i')))
 const num=x=>x.toLocaleString(lang,{maximumFractionDigits:2})
 $('equation').textContent=num(n)+' × '+num(3600)+' ÷ '+num(seconds)+' s'
 $('number').textContent=(Number.isInteger(c.hour)&&!c.approximate?'':'≈ ')+num(c.hour)
 $('context').textContent=c.key==='cube'?t.twoShot:t.count+' · '+num(n)
 $('tryCase').textContent='C06 · '+t.sandbox+' ↗'
 $('tryCase').href=sandbox('C06')+'&case='+c.key
 if(location.protocol.startsWith('http'))history.replaceState(null,'','?lang='+lang+'&case='+c.key+location.hash)
}
function worksheet(id){
 const button=create('button',t.worksheet+' ↓')
 button.className='worksheet'
 button.setAttribute('aria-label',t.worksheet+' · '+id+' '+t[id])
 button.onclick=()=>{
  const prompts=t.checklist.split(' | ').map(label=>'- '+label+' →').join('\n')
  const body=['# '+id+' · '+t[id],t.privacy,prompts,'---',data.forms[id]].join('\n\n')
  const a=create('a')
  a.href=URL.createObjectURL(new Blob([body],{type:'text/markdown;charset=utf-8'}))
  a.download='SuJiao-'+id+'-v'+data.version+'-'+lang+'.md'
  document.body.append(a)
  a.click()
  a.remove()
  setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 }
 return button
}
function renderReports(){
 const number=v=>v.toLocaleString(lang,{maximumFractionDigits:2,signDisplay:'exceptZero',style:'percent'})
 $('reports').replaceChildren(...data.reports.map((report,index)=>{
  const card=create('article')
  card.append(link(report.name,report.url))
  for(const {label,values} of report.metrics){
   const row=create('div'),from=values[0],to=values.at(-1)
   row.className='row'
   const amount=create('bdi',values.map(value=>value.toLocaleString(lang)).join(' → ')+'  ('+number((to-from)/from)+')')
   amount.dir='ltr'
   row.append(create('span',t[label]),amount)
   card.append(row)
  }
  card.append(create('small',index===0?t.k2Note:t.rainNote))
  return card
 }))
 $('references').replaceChildren(create('strong',t.arithmetic),...data.references.map(r=>
  link(r.tool+' · '+t[r.tool]+' · '+r.expected.toLocaleString(lang)+' '+r.unit,sandbox(r.tool)+'&case='+r.key)))
 $('first').replaceChildren(create('strong',t.join),...[t.C03,t.C06,t.translateTerm].map((label,i)=>link(label,repo+'/issues/'+(i+1))))
}
function reviewURL(id,formula){
 // Include only fixed public labels. Never include typed search text or case values.
 const title='[Review] '+id+' · '+formula+' · '+lang
 const body=['SuJiao Mold v'+data.version+' · '+id+' · '+t[id]+' · '+t.method+' '+formula,
  t.privacy,...t.checklist.split(' | ').map(s=>'**'+s+'**'),
  'Inputs with units / 输入与单位','Observed output, conditions, sample size and UTC date / 结果、条件、样本量和日期',
  'Public reference, permission and conflicts / 公开来源、授权与利益关系'].join('\n\n')
 return repo+'/issues/new?'+new URLSearchParams({title,body})
}
function decimal(text){
 const s=text.trim().replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632).replace(/[,٫]/,'.')
 if(!/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(s))return NaN
 return Number(s)
}
function resetResult(){
 $('verdict').textContent=''
 $('verdict').removeAttribute('data-state')
}
function compare(ex){
 const ref=decimal($('reference').value),tol=decimal($('tolerance').value)
 const out=$('verdict')
 if(!Number.isFinite(ref)||!Number.isFinite(tol)){
  out.dataset.state='invalid'
  out.textContent=t.invalidEntry
  return
 }
 const diff=ex.value-ref
 const inside=Math.abs(diff)<=tol+4*Number.EPSILON*Math.max(ref,ex.value)
 const show=x=>x.toLocaleString(lang,{maximumSignificantDigits:15,useGrouping:false})+' '+ex.unit
 out.dataset.state=inside?'within':'outside'
 out.replaceChildren(create('span',inside?t.within:t.outside),create('bdi',' · SDK '+show(ex.value)+' · Δ '+show(diff)))
}
function renderExercise(focus=false){
 const id=location.hash.slice('#review-'.length)
 const tool=data.tools.find(row=>row.id===id && location.hash==='#review-'+row.id)
 const form=$('exercise').querySelector('form')
 form.reset()
 resetResult()
 $('exercise').hidden=!tool
 if(!tool)return
 const ex=data.exercises[id]
 $('challenge').textContent=id+' · '+t[id]
 $('dismiss').textContent=t.dismiss
 $('exerciseNote').textContent=t.exerciseNote
 $('goal').textContent=ex.target+' ('+ex.unit+')'
 $('given').replaceChildren(...ex.inputs.map(({key,label,value})=>{
  const pair=create('div')
  pair.append(create('dt',label),create('dd',key+' = '+JSON.stringify(value)))
  return pair
 }))
 $('referenceLabel').textContent=t.independent+' ('+ex.unit+')'
 $('toleranceLabel').textContent=t.absTol+' ('+ex.unit+')'
 $('compare').textContent=t.compareLocal
 form.oninput=resetResult
 form.onsubmit=e=>{e.preventDefault();compare(ex)}
 $('shareLabel').textContent=t.shareTask
 $('share').value=demo+'developers/?lang='+lang+'#review-'+id
 $('share').onclick=()=>$('share').select()
 $('resources').replaceChildren(worksheet(id),link(t.review.submit,reviewURL(id,tool.formula)))
 if(focus){
  $('challenge').focus({preventScroll:true})
  $('exercise').scrollIntoView()
 }
}
$('dismiss').onclick=()=>{
 const button=document.querySelector('.practice[value="'+location.hash.slice(8)+'"]')
 history.replaceState(null,'',location.href.split('#')[0])
 $('resources').replaceChildren()
 renderExercise()
 const next=button||$('filter')
 next.focus()
}
window.addEventListener('hashchange',()=>renderExercise(true))
function renderTools(){
 const query=$('filter').value.trim().toLocaleLowerCase(lang)
 const list=data.tools.filter(({id,slug})=>[id,t[id],slug].join(' ').toLocaleLowerCase(lang).includes(query))
 $('matches').textContent=list.length+' / '+data.tools.length
 $('tools').replaceChildren(...list.map(({id,status,formula})=>{
  const row=create('div'),name=create('div'),links=create('div')
  row.className='tool'
  links.className='links'
  name.append(create('code',id+' '),create('strong',t[id]),create('small',t.method+' '+formula+' · '+t.review[status]))
  links.append(link('API',sandbox(id)),link(t.embed,demo+'?builder=1&lang='+lang+'&tool='+id))
  const review=create('div')
  review.className='links'
  const practice=create('button',t.practice)
  practice.className='practice'
  practice.value=id
  practice.onclick=()=>{
   if(location.hash==='#review-'+id)$('exercise').scrollIntoView()
   else location.hash='review-'+id
  }
  review.append(practice,worksheet(id),link(t.review.submit,reviewURL(id,formula)))
  row.append(name,links,review)
  return row
 }))
}
function render(){
 t=data.labels[lang]
 document.documentElement.lang=lang
 document.documentElement.dir=lang==='ar'?'rtl':'ltr'
 $('language').value=lang
 $('language').setAttribute('aria-label',t.language)
 $('home').href='https://sujiaomoju.com/'+(lang==='en'?'':lang+'/')+'open-source/'
 $('home').querySelector('span').textContent=lang==='zh-cn'?'塑胶模具网':'SuJiao Mold'
 $('version').textContent='v'+data.version
 document.title=t.dev+' · '+$('home').textContent
 $('heading').textContent=t.dev
 $('fieldReports').textContent=t.fieldReports
 renderReports()
 for(const id of ['cases','note','rateLabel','warning','reviewLabel','privacy'])$(id).textContent=t[id]
 $('stats').textContent=data.accepted+' / '+data.tools.length
 const guide=lang==='en'?'README.md':lang==='zh-cn'?'README.zh-CN.md':'docs/languages/'+lang+'.md'
 $('start').replaceChildren(link(t.sandbox,sandbox('C03')),link(t.embed,demo+'?builder=1&lang='+lang),link('WordPress',demo+'?builder=1&format=wordpress&lang='+lang),link(t.guide,root+guide),link('GitHub',repo),link('v'+data.version,repo+'/releases/tag/v'+data.version))
 $('start').firstChild.className='primary'
 $('spotlight').replaceChildren(create('strong',t.question),create('span',t.exercisePrompt),
  link('C06 · '+t.C06,demo+'?lang='+lang+'&tool=C06'),link(t.practice,'#review-C06'))
 $('help').replaceChildren(link(t.help,root+'CONTRIBUTING.md'),link(t.criteria+' · v1.0',root+'docs/stable.md'),link(t.evidence+' · C02 / C12',root+'docs/evidence.md'))
 $('sdk').replaceChildren(...Object.entries({'JavaScript / TypeScript':'docs/sdk.md','Python · Excel · Jupyter':'python/README.md','HTML · React · Vue':'docs/widgets.md','REST API':'docs/api.md','MCP':'docs/mcp.md'}).map(([label,path])=>link(label,root+path)))
 $('choices').replaceChildren(...data.cases.map((c,i)=>{
  const b=create('button'),span=create('span',t[c.key])
  b.value=c.key
  const path=['M6 22V10Q6 5 11 5H29Q34 5 34 10V22ZM6 18H34M12 9V15M17 9V15M22 9V15M27 9V15','M5 4H35V8H5ZM8 8L12 30H28L32 8M12 24H28','M5 28V11H35V28ZM10 11V5H30V11M5 18H35M14 18V28M26 18V28','M5 4H14L11 23L9 31L7 23ZM16 4H25L22 23L20 31L18 23ZM27 4H36L33 23L31 31L29 23Z','M3 9H37V29H3ZM11 9V5H29V9M9 14H15V23H9ZM25 14H31V23H25Z','M4 13Q4 8 9 8H31Q36 8 36 13V22Q36 26 31 26H9Q4 26 4 22ZM11 13V21M17 13V21M23 13V21M29 13V21'][i]
  b.innerHTML='<svg width="42" height="34" viewBox="0 0 40 34" aria-hidden="true"><path d="'+path+'" fill="#cae9ff" stroke="#0b589d" stroke-width="1.6" stroke-linejoin="round"/></svg>'
  span.append(create('small',c.machine))
  b.append(span)
  b.onclick=()=>renderCase(c)
  return b
 }))
 $('filter').placeholder=t.searchTool
 $('filter').setAttribute('aria-label',t.searchTool)
 $('filter').value=''
 renderCase(active)
 renderTools()
 renderExercise(true)
}
for(const [locale,labels] of Object.entries(data.labels))$('language').add(new Option(labels.name,locale))
$('language').onchange=e=>{lang=e.target.value;render()}
$('filter').oninput=renderTools
render()
