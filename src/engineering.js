// Engineering screens use floating-point geometry and heat transfer.
// The original eight tools keep their exact-ratio API and archived vectors.
export const models = {}
const deg = Math.PI / 180
const positive = 0.000001
const field = (key, label, value, unit='mm', min=positive, max=1e8, integer=false) =>
 ({ key, label, value, unit, min, max, integer })
const countField = (key, label, value, max=1e9) => field(key,label,value,'',1,max,true)
function model(id,slug,title,formula,limits,fields,solve){
 models[id]={slug,title,formula,limits,fields,solve}
}
const clearance = field('clear','Clearance',2,'mm',0)
const undercut = field('under','Undercut',5)
const degrees = (key,label,value,min=0,max=70)=>field(key,label,value,'°',min,max)
const temperature = (key,label,value)=>field(key,label,value,'°C',-100,600)

// Same full-thickness Fourier convention and bisection as thermal-core.js.
// At the mid-plane the even terms vanish and the odd terms alternate.
export function centerRatio(fo){
 if(fo < .0002)return 1
 let sum=0
 for(let k=1;k<=151;k+=2){
  const a=Math.exp(-k*k*Math.PI*Math.PI*fo)
  if(a<1e-15)break
  sum+=a*(k%4===1?1:-1)/k
 }
 return Math.min(1,Math.max(0,sum*4/Math.PI))
}
model('C09','plastic-cooling-time','Plastic cooling time',
 't = Fo × h² / α','Constant wall temperatures on both faces. Cooling starts at end of fill. Subtract hold once.',[
 field('wall','Wall thickness',2.5,'mm',.5,10),field('alpha','Thermal diffusivity',.1,'mm²/s',.001,5),
 temperature('melt','Melt temperature',240),temperature('mold','Mold surface',60),temperature('eject','Ejection target',95),
 field('hold','Hold time',2.5,'s',0,600)
],(s,put,check)=>{
 check(s.eject-s.mold>=.01&&s.melt-s.eject>=.01,'eject','Tmold < Teject < Tmelt (Δ ≥ 0.01 °C)')
 const goal=(s.eject-s.mold)/(s.melt-s.mold)
 let lo=0,hi=4
 for(let i=0;i<56;i++){
  const mid=(lo+hi)/2
  if(centerRatio(mid)>goal)lo=mid
  else hi=mid
 }
 const t=hi*s.wall*s.wall/s.alpha
 put('seconds','Core cooling',t,'s')
 put('remaining','After hold',Math.max(0,t-s.hold),'s')
 put('fourier','Fo',hi,'')
})
model('C10','draft-angle','Draft angle','Δ = h × tan(max(θ₁, θ₂))',
 'Enter the texture supplier minimum per side. Offsets use the selected depth unit.',[
 field('depth','Draw depth',32),{key:'unit',label:'Depth unit',value:'mm',options:['mm','in']},
 degrees('base','Drawing minimum',1),degrees('textureMin','Texture minimum',2),degrees('angle','Proposed angle',2)
],(s,put)=>{
 const a=Math.max(s.base,s.textureMin),x=s.depth*Math.tan(a*deg)
 put('minimum','Required angle',a,'°')
 put('offset','Offset per side',x,s.unit)
 put('both','Both sides',2*x,s.unit)
 put('margin','Angle margin',s.angle-a,'°')
})
model('C11','mold-steel-weight','Steel blank cost','m = Nρ(L+2a)(W+2a)(H+2a) / 10⁶',
 'Solid rectangular stock. Price is optional and excludes freight.',[
 field('l','Length',250),field('w','Width',180),field('h','Height',75),field('density','Density',7.8,'g/cm³'),
 field('extra','Stock per face',3,'mm',0),countField('blocks','Blocks',2),
 {...field('price','Price (optional)',4,'USD/kg',0),optional:true}
],(s,put)=>{
 const mass=a=>s.blocks*s.density*(s.l+2*a)*(s.w+2*a)*(s.h+2*a)/1e6
 const kg=mass(s.extra)
 put('kg','Blank mass',kg,'kg')
 put('net','Net mass',mass(0),'kg')
 if(s.price!==undefined)put('cost','Stock cost',kg*s.price,'USD')
})
model('C12','production-output','Output and lead time','UPH = 3600 × n × OEE / (100 × t)',
 'OEE includes quality. Setup is counted once. Workdays exclude transport.',[
 countField('qty','Order quantity',50000),field('cycle','Cycle time',30,'s'),countField('n','Cavities',2,512),
 field('oee','OEE',85,'%',.0000001,100),field('hours','Hours per shift',8,'h',.01,24),
 countField('shifts','Shifts per day',2,24),field('setup','Setup time',2,'h',0)
],(s,put,check)=>{
 const h=s.hours*s.shifts
 check(h<=24,'shifts','h × N ≤ 24')
 const hourly=s.n*3600/s.cycle*s.oee/100
 const total=s.setup+Math.ceil(s.qty/s.n)*s.cycle/36/s.oee
 put('hour','Hourly output',hourly,'parts/h')
 put('daily','Daily output',hourly*h,'parts')
 put('days','Working days',Math.ceil(total/h),'')
 put('minutes','Per minute',hourly/60,'parts/min')
 put('shift','Per shift',hourly*s.hours,'parts')
 put('totalHours','Total time',total,'h')
})
model('C13','slider-stroke','Slider and angle pin','S = u + c   ·   H = S / tan θ',
 'Angle measured from opening axis. A negative margin indicates insufficient opening. Check loads separately.',[
 undercut,clearance,degrees('angle','Pin angle',18,.1,75),field('open','Available opening',30),field('seat','Seating length',12,'mm',0)
],(s,put)=>{
 const x=s.under+s.clear,y=x/Math.tan(s.angle*deg)
 put('travel','Slide travel',x,'mm')
 put('opening','Required opening',y,'mm')
 put('pin','Pin length',Math.hypot(x,y)+s.seat,'mm')
 put('margin','Opening margin',s.open-y,'mm')
})
model('C14','lifter-stroke','Lifter travel','S = H × tan θ   ·   θmin = atan((u + c) / H)',
 'Both margins must be non-negative. A 3D collision check is still required.',[
 undercut,clearance,field('stroke','Ejector stroke',45),degrees('angle','Lifter angle',10),field('space','Free side space',10)
],(s,put)=>{
 const x=s.under+s.clear,d=s.stroke*Math.tan(s.angle*deg)
 put('minimum','Required angle',Math.atan(x/s.stroke)/deg,'°')
 put('travel','Side travel',d,'mm')
 put('spaceLeft','Space left',s.space-d,'mm')
 put('margin','Release margin',d-x,'mm')
})
model('C15','gate-size','Gate size','Q = 1000m / (ρtn)   ·   γ̇ = 6Q/(wh²) | 32Q/(πd³)',
 'Equal flow per gate. Supply a grade-specific shear limit. The example is not a production setting.',[
 {key:'shape',label:'Gate shape',value:'edge',options:['edge','pin','tunnel']},
 field('wall','Wall thickness',2),field('g','Part mass',32,'g'),field('rho','Melt density',.94,'g/cm³'),
 field('fill','Fill time',1.2,'s'),countField('gates','Gates per part',1),
 field('fraction','Wall ratio',50,'%',.1,100),field('limit','Shear limit',30000,'1/s')
],(s,put)=>{
 const q=s.g*1000/s.rho/s.fill/s.gates,d=s.wall*s.fraction/100,edge=s.shape==='edge'
 const h=edge?d:Math.max(d,Math.cbrt(32*q/Math.PI/s.limit))
 const w=edge?Math.max(h,6*q/s.limit/h**2):h
 put('size',edge?'Gate depth':'Diameter',h,'mm')
 put('width','Gate width',w,'mm')
 put('flow','Flow per gate',q/1000,'cm³/s')
 put('shear','Apparent shear',edge?6*q/w/h**2:32*q/Math.PI/h**3,'1/s')
 put('margin','Wall margin',s.wall-h,'mm')
})
model('C16','cooling-channel-heat-load','Cooling circuit sizing','P = ṁ(cp ΔT + L) / 3600   ·   Q = 60P / (4.184 ΔTw)',
 'Water at 1 kg/L. Do not double count latent heat. Check pressure losses and steel clearance.',[
 field('rate','Throughput',35,'kg/h'),field('cp','Specific heat',2,'kJ/(kg·K)'),field('drop','Resin temperature drop',160,'K'),
 field('latent','Latent heat',0,'kJ/kg',0),field('rise','Water temperature rise',3,'K'),field('d','Bore diameter',10),
 field('speed','Velocity limit',1.5,'m/s'),field('span','Available width',220),field('pitch','Channel pitch',35),field('edge','Edge distance',25)
],(s,put,check)=>{
 check(s.pitch>s.d,'pitch','> Ø')
 check(s.edge>s.d/2,'edge','> Ø/2')
 const kw=s.rate*(s.cp*s.drop+s.latent)/3600,L=kw*60/4.184/s.rise
 const n=Math.max(1,Math.ceil(L/60000/(Math.PI*(s.d/2000)**2*s.speed)))
 const fit=Math.max(0,1+Math.floor((s.span-2*s.edge)/s.pitch))
 put('kw','Heat load',kw,'kW')
 put('flow','Water flow',L,'L/min')
 put('circuits','Circuits needed',n,'')
 put('btu','Cooling duty',kw*3412.142,'BTU/h')
 put('positions','Available positions',fit,'')
 put('margin','Spare positions',fit-n,'')
})

export const engineeringSpecs=Object.fromEntries(Object.entries(models).map(([id,m])=>[
 id,[m.slug,m.title,m.formula,m.limits,m.fields.map(f=>[f.key,f.label,f.unit||''].join(':')).join(','),
 Object.fromEntries(m.fields.map(f=>[f.key,f.value])),'Engineering screen · independent review pending']
]))

export function solveEngineering(out,x,parse){
 const {id,errors,inputs,results,steps,warnings}=out
 const s={}
 const fail=(key,reason)=>{errors[key]=reason}
 if(x.units!==undefined&&x.units!=='metric')fail('units','Expected metric units')
 if(x.currency!==undefined&&x.currency!=='USD')fail('currency','Expected USD')
 for(const f of models[id].fields){
  const value=x[f.key]
  if(f.optional&&(value===undefined||value===''))continue
  if(f.options){
   if(!f.options.includes(value))fail(f.key,f.options.join(' / '))
   else s[f.key]=value
   continue
  }
  const message=f.min+' … '+f.max+(f.integer?' (ℕ)':'')
  try{
   const n=parse(value)
   if(n<f.min||n>f.max||f.integer&&n.d!==1n)fail(f.key,message)
   else {inputs[f.key]=n;s[f.key]=+n}
  }catch{fail(f.key,message)}
 }
 if(Object.keys(errors).length)return out
 models[id].solve(s,(k,label,num,unit)=>{
  if(!Number.isFinite(num)||Math.abs(num)>Number.MAX_SAFE_INTEGER)fail('range','Result outside numeric range')
  results[k]=num
  steps.push({k,label,unit,text:String(num)})
 },(valid,k,msg)=>{if(!valid)fail(k,msg)})
 if(Object.keys(errors).length)return {...out,results:{},steps:[]}
 if(results.margin<0||results.spaceLeft<0)warnings.push('Negative design margin')
 out.valid=true
 return out
}
