import {engineeringSpecs, solveEngineering} from './engineering.js'
// All user decimals enter as exact ratios. Round only at presentation boundaries.
export const VERSION='1.0.0'
class Ratio{
 constructor(n,d=1n){
  if(!d)throw Error('Zero denominator')
  if(d<0n){n=-n;d=-d}
  let a=n<0n?-n:n,b=d
  while(b)[a,b]=[b,a%b]
  this.n=n/a;this.d=d/a
 }
 add(y){const {n,d}=R(y);return new Ratio(this.n*d+this.d*n,this.d*d)}
 sub(y){return this.add(R(y).mul(-1))}
 mul(y){const {n,d}=R(y);return new Ratio(this.n*n,this.d*d)}
 div(y){const {n,d}=R(y);return new Ratio(this.n*d,this.d*n)}
 floor(){return R(this.n/this.d)}
 ceil(){return R((this.n+this.d-1n)/this.d)}
 valueOf(){return Number(this.n)/Number(this.d)}
 toJSON(){return +this}
 fixed(k){
  const n=this.n<0n?-this.n:this.n
  const s=String((2n*n*10n**BigInt(k)+this.d)/(2n*this.d)).padStart(k+1,'0')
  return (this.n<0n?'-':'')+(k?s.slice(0,-k)+'.'+s.slice(-k):s)
 }
}
function R(x){
 if(x instanceof Ratio)return x
 const [a,b='']=String(x).split('.')
 return new Ratio(BigInt(a+b),10n**BigInt(b.length))
}
export const factors={'mm':['in','25.4'],'mm²':['in²','645.16'],'cm³':['in³','16.387064'],'g/cm³':['lb/in³',R('453.59237').div('16.387064')],g:['oz',R('453.59237').div(16)],kg:['lb','0.45359237'],MPa:['psi','0.006894757293168'],kN:['US short ton-force','8.896443230521'],'/kg':['/lb',R(1).div('0.45359237')]}
export const imperial=u=>factors[u]?.[0]||u
export function parse(value){
 if(value instanceof Ratio)return value
 if(!['number','string'].includes(typeof value))throw Error('Enter a number.')
 const s=typeof value==='number'&&Number.isFinite(value)&&/e-/.test(value.toString())&&Number(value.toFixed(12))===value?value.toFixed(12):String(value).trim()
 if(!/^-?(?:\d{1,12}(?:\.\d{0,12})?|\.\d{1,12})$/.test(s))throw Error('Use up to 12 digits and 12 decimals.')
 return R(s)
}
export function convert(v,u,us=true,inverse=false){
 const x=parse(v),factor=us==='bar'&&u==='MPa'?'0.1':us&&factors[u]?.[1]||1
 return inverse?x.div(factor):x.mul(factor)
}
export const decimal=(v,k=12)=>{
 const a=R(v),s=a.fixed(k).replace(/(\.\d*?)0+$/,'$1').replace(/\.$/,'')
 return a.n&&Number(s)===0?(+a).toExponential(6):s
}
export const serialize=x=>JSON.parse(JSON.stringify(x,function(k,v){const r=this[k];return r instanceof Ratio?{num:String(r.n),den:String(r.d)}:v}))
export const revive=x=>JSON.parse(JSON.stringify(x),(k,v)=>v&&typeof v==='object'&&/^-?\d{1,110}$/.test(v.num)&&/^[1-9]\d{0,109}$/.test(v.den)?new Ratio(BigInt(v.num),BigInt(v.den)):v)
const production='q:Good parts ordered:,n:Parts per shot:,w:Net part weight:g,r:Cold runner per shot:g,b:Expected reject rate:%,z:Extra purge:kg'
const batch={q:1000,n:2,w:52,r:6,b:2,z:1}
export const specs={
 ...engineeringSpecs,
 C03:['mold-shrinkage','Mold Shrinkage Calculator','Cavity = part / (1 − s/100). Part = cavity × (1 − s/100). Measured % = 100 × (cavity − part) / cavity.','Linear shrinkage uses the cavity denominator. Confirm direction and test conditions. Adding a percentage of finished length differs. Do not cut steel from this estimate.','x:Target part:mm,s:Linear shrinkage:%,s2:Upper shrinkage (optional):%',{mode:'cavity',x:99,s:1},'KEYENCE · injection molding formulas · cavity denominator'],
 C04:['clamping-force','Injection Molding Clamping Force Calculator','Net area = cavities × part projection + runner. Base kN = total mm² × MPa / 1000. Required = base × margin.','Use cavity pressure only. Do not enter hydraulic or injection set pressure. Count projections once. Nonuniform loads and machine suitability require review. No start-up clearance.','a:Part projection per cavity:mm²,n:Pressurized cavities:,r:Runner projection per mold:mm²,p:Cavity pressure:MPa,k:Margin multiplier:×',{a:8000,n:2,r:500,p:40,k:1.1},'KEYENCE · pressure and projection · SI conversion'],
 C06:['cycle-time','Injection Molding Cycle Time Calculator','Cycle = fill + hold + cooling and recovery + open. Use max for simultaneous starts, sum for serial stages. Output = 3600 × cavities / seconds.','Cooling starts after hold. Overlap only with a shared start. For partial overlap enter measured total. Theoretical output excludes downtime and rejects. No thermal prediction.','f:Close and fill:s,h:Hold:s,c:Remaining cooling:s,u:Screw recovery:s,o:Open and eject plus other serial time:s,n:Parts per shot:',{f:4,h:6,c:15,u:8,o:5,n:2,overlap:true},'Critical path scheduling · supplied times'],
 C07:['resin-consumption','Resin Consumption & Shot Weight Calculator','Shot = cavities × part mass + runner. Shots = round up order / (cavities × yield). Gross kg = shots × shot / 1000 + purge.','Full cavities and identical parts. No regrind credit. Expected good parts are statistical. Shot mass is not rated PS capacity. Count losses once.',production,{...batch},'Gross mass balance · whole shots'],
 C01:['injection-molding-cost','Injection Molding Cost Calculator','Shots = ceil(order / (parts per shot × yield)). Resin = shots × (parts per shot × weight + runner) / 1000 + purge. Hours = shots × cycle / 3600. Batch = resin + machine + setup + finishing costs. Unit = batch / order + mold / life.','Use an all-in rate and check labor, electricity and depreciation once. No regrind credit, downtime, replacement tooling, financing, profit, taxes or freight. Estimate only.',production+',t:Cycle time:s,price:Resin price:/kg,rate:All-in machine rate:/h,setup:Batch setup:cash,post:Finishing per good part:/part,mold:Tooling investment:cash,life:Planned good parts over life:',{...batch,t:30,price:3,rate:60,setup:100,post:0.2,mold:9900,life:30000},'Whole-shot production budget · straight-line tooling allocation'],
 C05:['mold-cost','Injection Mold Cost Calculator','Subtotal = steel and base + components + Σ(hours × rate) + trials + other. Total = subtotal × (1 + reserve / 100).','Enter each cost once, including subcontract work. No supplier pricing, tax, shipping or unlisted costs inferred. Enter 0 for excluded fees.','steel:Steel and mold base:cash,parts:Purchased components:cash,trial:Trials:cash,other:Other:cash,reserve:Reserve:%',{steel:3000,parts:1000,jobs:[[80,50]],trial:500,other:500,reserve:10},'Bottom-up tooling budget · user-supplied rates'],
 C08:['quote-comparison','Injection Mold Quote Comparison Calculator','Total = fixed + delivered quantity × unit charge. Difference = B − A. Intersection = (fixed B − fixed A) / (unit A − unit B).','Match specifications, delivery, quality, tax and freight. Use only the common valid constant-price tier, including minimum order and mold life. If tooling is embedded enter zero separate tooling. Price does not rank suppliers.','q:Delivered quantity:,af:A · fixed:cash,av:A · per part:/part,bf:B · fixed:cash,bv:B · per part:/part,min:Common minimum quantity:,max:Common maximum quantity:',{q:1000,A:[6000,1.2],B:[9000,0.8],min:1,max:30000},'Two linear quotes · fixed delivery scope'],
 C02:['part-weight','Plastic Part Weight Calculator','Volume × solid density. For a solid block, volume = L × W × H / 1000.','Use net CAD volume for hollow parts. Excludes inserts, runners and waste. Check grade density.','v:Net plastic volume:cm³,d:Solid density:g/cm³,d2:Upper density (optional):g/cm³',{v:50,d:1.04},'Mass balance · dimensional identity'],
}
export const codes=['cost','weight','shrink','force','tooling','cycle','resin','compare-quotes','cooling','draft','stock','output','slider','lifter','gate','water']
export const codeFor=id=>'C'+String(codes.indexOf(id)+1).padStart(2,'0')
export const pathFor=id=>'/calculators/'+specs[codeFor(id)][0]+'/'
export function fields(id,x){
 let list=specs[id][4].split(',').map(s=>s.split(':'))
 if(id==='C02'&&x.mode==='block')list=[['L','Length','mm'],['W','Width','mm'],['H','Height','mm'],...list.slice(1)]
 if(id==='C03'&&x.mode!=='cavity')list=x.mode==='measure'?[['x','Measured cavity','mm'],['y','Measured part','mm']]:[['x','Cavity dimension','mm'],...list.slice(1)]
 if(id==='C04'&&x.mode==='total')list=[['a','Total projection including runners','mm²'],...list.slice(3)]
 if(id==='C06'&&x.mode==='measured')list=[['t','Measured cycle','s'],list.at(-1)]
 if(id==='C05')for(let i=0;i<(x.rows||x.jobs?.length||1);i++)list.push(['hours'+i,'Job '+(i+1)+' hours','h'],['fee'+i,'Job '+(i+1)+' rate','/h'])
 return list
}
export function calculate(id,version,x){
 const errors={},results={},steps=[],warnings=[],exact={}
 const out={id,version,valid:false,errors,results,steps,warnings,exact,inputs:{},material:x?.material||null,assumptions:specs[id]?.[3]}
 if(version!==VERSION||!Object.hasOwn(specs,id)||!x||typeof x!=='object'){errors.version='Unsupported formula or inputs';return out}
 if(Object.hasOwn(engineeringSpecs,id))return solveEngineering(out,x,parse)
 const val=(k,v=x[k],kind='nonnegative')=>{
  try{
   const a=parse(v)
   if(a<0||a>=1e12)throw Error('Enter a non-negative value below 10¹².')
   if(kind==='positive'&&a<=0)throw Error('Enter a value above zero.')
   if(kind==='count'&&(a.d!==1n||a<1||a>1e9))throw Error('Enter a whole number from 1 to 1 billion.')
   if(kind==='percent'&&a.sub(100).n>=0n)throw Error('Enter 0 to below 100%.')
   out.inputs[k]=a;return a
  }catch(e){errors[k]=e.message;return R(1)}
 }
 const money=x.currency||'USD'
 const put=(k,a,label,unit='',style='')=>{
  a=R(a)
  exact[k]=a;results[k]=+a
  const digits=style==='money'?2:8
  let text=style==='money'?a.fixed(digits):decimal(a,digits)
  if(style==='unit')text=a.fixed(8).replace(/(\.\d{4}.*?)0+$/,'$1')
  if(a.n&&Number(text)===0)text=(+a).toExponential(6)
  steps.push({k,label,unit,text})
 }
 const cost=(k,v,t,per=false)=>put(k,v,t,money+(per?'/part':''),per?'unit':'money')
 const mode=x.mode
 const requireMode=allowed=>{if(!allowed.includes(mode))errors.mode='Choose a valid method.'}
 if(x.units&&x.units!=='metric')errors.units='Normalize all inputs before calculation.'
 if(!['USD','CNY','EUR'].includes(money))errors.currency='Choose one supported currency.'
 if(id==='C02'){
  requireMode([undefined,'volume','block'])
  const v=mode==='block'?val('L',x.L,'positive').mul(val('W',x.W,'positive')).mul(val('H',x.H,'positive')).div(1000):val('v',x.v,'positive')
  const d=val('d',x.d,'positive')
  put('g',v.mul(d),'Net part weight','g')
  put('oz',v.mul(d).div(factors.g[1]),'Net part weight','oz')
  put('volume',v,'Net volume','cm³')
  if(x.d2!=null&&x.d2!==''){
   const hi=val('d2',x.d2,'positive')
   if(hi.sub(d).n<0n)errors.d2='Enter the upper bound.'
   put('high',v.mul(hi),'Upper weight','g')
   put('highOz',v.mul(hi).div(factors.g[1]),'Upper weight','oz')
  }
 }
 const positive=k=>val(k,x[k],'positive'),count=k=>val(k,x[k],'count'),pct=k=>val(k,x[k],'percent')
 if(id==='C03'){
  requireMode(['cavity','part','measure'])
  const a=positive('x')
  if(mode==='measure'){
   const y=positive('y')
   put('pct',a.sub(y).mul(100).div(a),'Measured shrinkage','%')
   if(y>a)warnings.push('Expansion detected. Check measurement and conditioning.')
  }else{
   const length=v=>{const f=R(1).sub(v.div(100));return mode==='part'?a.mul(f):a.div(f)}
   const v=pct('s'),upper=x.s2!=null&&x.s2!==''?pct('s2'):null
   if(upper&&upper.sub(v).n<0n)errors.s2='Enter the upper bound.'
   const ends=[length(v),length(upper||v)].sort((a,b)=>+a.sub(b))
   put('mm',ends[0],mode==='part'?'Part dimension':'Cavity dimension','mm')
   if(upper)put('high',ends[1],'Upper dimension','mm')
  }
 }
 if(id==='C04'){
  requireMode([undefined,'part','total'])
  const a=positive('a'),p=positive('p'),k=positive('k')
  if(k<1)errors.k='Use a multiplier of at least 1.'
  const area=mode==='total'?a:a.mul(count('n')).add(val('r'))
  const base=area.mul(p).div(1000),kn=base.mul(k)
  put('kn',kn,'Force with margin','kN')
  put('area',area,'Total projection','mm²')
  put('base',base,'Base force','kN')
  put('tf',kn.div('9.80665'),'Metric tonne-force','tf')
  put('short',kn.div('8.896443230521'),'US short ton-force','tonf')
 }
 if(id==='C06'){
  requireMode([undefined,'stages','measured'])
  let sec
  if(mode==='measured')sec=positive('t')
  else{
   if(typeof x.overlap!=='boolean')errors.overlap='Choose a schedule.'
   const c=val('c'),u=val('u')
   sec=positive('f').add(val('h')).add(x.overlap?(c>u?c:u):c.add(u)).add(val('o'))
  }
  put('sec',sec,'Cycle time','s')
  put('hour',count('n').mul(3600).div(sec),'Theoretical output','parts/h')
 }
 if(id==='C07'||id==='C01'){
  const q=count('q'),n=count('n'),w=positive('w'),r=val('r'),z=val('z')
  const yieldRate=R(1).sub(pct('b').div(100)),shot=n.mul(w).add(r)
  const cycles=q.div(n.mul(yieldRate)).ceil(),made=cycles.mul(n),good=made.mul(yieldRate)
  if(made>Number.MAX_SAFE_INTEGER)errors.b='Reduce the quantity or reject rate.'
  const kg=cycles.mul(shot).div(1000).add(z)
  put('kg',kg,'Gross resin','kg')
  put('shot',shot,'Shot weight','g')
  put('cycles',cycles,'Whole shots')
  put('made',made,'Parts molded')
  put('good',good,'Expected good parts')
  put('surplus',good.sub(q),'Expected surplus')
  put('runner',cycles.mul(r).div(1000),'Total runners','kg')
  put('purge',z,'Purge','kg')
  if(id==='C01'){
   const t=positive('t'),hours=cycles.mul(t).div(3600)
   const resin=kg.mul(val('price')),machine=hours.mul(val('rate')),setup=val('setup'),finish=q.mul(val('post'))
   const mold=val('mold'),life=count('life'),batch=resin.add(machine).add(setup).add(finish)
   if(life<q)errors.life='Planned lifetime volume must cover this order.'
   const net=batch.div(q),allocation=mold.div(life),unit=net.add(allocation)
   put('hours',hours,'Machine hours','h')
   cost('resin',resin,'Resin');cost('machine',machine,'Machine');cost('setup',setup,'Setup');cost('finish',finish,'Finishing')
   cost('batch',batch,'Production batch')
   cost('net',net,'Per part without mold',true)
   cost('allocation',allocation,'Mold per part',true)
   cost('unit',unit,'Amortized unit cost',true)
   cost('amortized',unit.mul(q),'Batch with amortization')
   cost('cash',batch.add(mold),'First batch + full mold purchase')
  }
 }

 if(id==='C05'){
  let subtotal=R(0)
  for(const key of ['steel','parts','trial','other']){
   const value=val(key);subtotal=subtotal.add(value);cost(key,value,key)
  }
  if(!Array.isArray(x.jobs)||x.jobs.length>20)errors.jobs='Enter up to 20 job rows.'
  else x.jobs.forEach((row,i)=>{
   if(!Array.isArray(row)||row.length!==2){errors.jobs='Provide hours and rate.';return}
   const line=val('hours'+i,row[0]).mul(val('fee'+i,row[1]))
   if(errors['hours'+i]||errors['fee'+i])errors.jobs='Check job hours and rates.'
   cost('job'+i,line,'Job '+(i+1));subtotal=subtotal.add(line)
  })
  if(!subtotal.n)errors.steel='Include at least one positive cost.'
  const reserve=subtotal.mul(val('reserve')).div(100)
  cost('subtotal',subtotal,'Subtotal');cost('contingency',reserve,'Reserve')
  cost('total',subtotal.add(reserve),'Mold investment')
 }
 if(id==='C08'){
  const q=count('q'),min='min'in x?count('min'):R(1),max='max'in x?count('max'):R(1000000000)
  if(q<min||q>max||min>max)errors.q='Outside common quote validity. Do not extrapolate.'
  if(x.comparable===false||x.currencyB&&x.currencyB!==money)errors.comparable='Match currency and scope before comparing.'
  for(const k of ['A','B'])if(!Array.isArray(x[k])||x[k].length!==2)errors[k]='Two costs required.'
  const af=val('af',x.A?.[0]),av=val('av',x.A?.[1]),bf=val('bf',x.B?.[0]),bv=val('bv',x.B?.[1])
  const a=af.add(q.mul(av)),b=bf.add(q.mul(bv)),delta=b.sub(a),slope=av.sub(bv)
  cost('totalA',a,'A total');cost('totalB',b,'B total');cost('delta',delta,'B − A')
  warnings.push(!delta.n?'Equal at this quantity.':(delta>0?'A':'B')+' costs less at this quantity.')
  const cross=slope.n?bf.sub(af).div(slope):null
  results.cross=null
  if(cross&&cross>0&&(!('min'in x)||cross.sub(min).n>=0n)&&(!('max'in x)||cross.sub(max).n<=0n)){
   put('cross',cross,'Break-even quantity','parts')
   const after=slope>0?'B':'A'
   warnings.push((slope>0?'A':'B')+' lower before intersection. '+after+' lower after.'+(cross.d===1n?' Equal at '+cross.n+' parts.':''))
   const first=cross.floor().add(1)
   if(first<=max)put('first',first,'First whole quantity with '+after+' strictly lower','parts')
  }else warnings.push(!slope.n&&!delta.n?'Identical cost lines.':!slope.n?'Parallel costs. No tie.':'No positive intersection in the valid range.')
 }
 if(Object.keys(errors).length)return {...out,results:{},steps:[],exact:{}}
 out.valid=true;return out
}

export function expand(id,example){
 const {A,B,jobs,...x}=example
 if(id==='C08')Object.assign(x,{af:A[0],av:A[1],bf:B[0],bv:B[1]})
 if(id==='C05'){
  x.rows=jobs.length
  jobs.forEach(([h,r],i)=>{x['hours'+i]=h;x['fee'+i]=r})
 }
 return x
}
