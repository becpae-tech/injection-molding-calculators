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
 $('number').textContent=(Number.isInteger(c.hour)&&c.key!=='cube'?'':'≈ ')+num(c.hour)
 $('context').textContent=c.key==='cube'?t.twoShot:t.count+' · '+num(n)
 $('tryCase').textContent='C06 · '+t.sandbox+' ↗'
 $('tryCase').href=sandbox('C06')+'&case='+c.key
 if(location.protocol.startsWith('http'))history.replaceState(null,'','?lang='+lang+'&case='+c.key)
}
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
  row.append(name,links,link(t.review.submit,repo+'/issues/new?template=calculation-review.md&title='+encodeURIComponent('[Review] '+id+' · '+formula)))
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
 for(const id of ['cases','note','rateLabel','warning','reviewLabel'])$(id).textContent=t[id]
 $('stats').textContent=data.accepted+' / '+data.tools.length
 const guide=lang==='en'?'README.md':lang==='zh-cn'?'README.zh-CN.md':'docs/languages/'+lang+'.md'
 $('start').replaceChildren(link(t.sandbox,sandbox('C03')),link(t.embed,demo+'?builder=1&lang='+lang),link(t.guide,root+guide),link('GitHub',repo),link('v'+data.version,repo+'/releases/tag/v'+data.version))
 $('start').firstChild.className='primary'
 $('help').replaceChildren(link(t.help,root+'CONTRIBUTING.md'),link(t.criteria+' · v1.0',root+'docs/stable.md'),link(t.evidence+' · C02 / C12',root+'docs/evidence.md'))
 $('sdk').replaceChildren(...Object.entries({'JavaScript / TypeScript':'docs/sdk.md','Python · Excel · Jupyter':'python/README.md','HTML · React · Vue':'docs/widgets.md','REST API':'docs/api.md','MCP':'docs/mcp.md'}).map(([label,path])=>link(label,root+path)))
 $('choices').replaceChildren(...data.cases.map((c,i)=>{
  const b=create('button'),span=create('span',t[c.key])
  b.value=c.key
  const path=['M6 22V10Q6 5 11 5H29Q34 5 34 10V22ZM6 18H34M12 9V15M17 9V15M22 9V15M27 9V15','M5 4H35V8H5ZM8 8L12 30H28L32 8M12 24H28','M5 28V11H35V28ZM10 11V5H30V11M5 18H35M14 18V28M26 18V28'][i]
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
}
for(const [locale,labels] of Object.entries(data.labels))$('language').add(new Option(labels.name,locale))
$('language').onchange=e=>{lang=e.target.value;render()}
$('filter').oninput=renderTools
render()
