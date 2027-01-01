// Draw dimensionless sections and scaled charts. All coordinates come from validated values.
function drawEngineering(id,x,y){
 const steel='#a8c6e7',orange='#ffae58',blue='#43ceff',green='#58dbb8'
 const alert=y.margin<0||y.spaceLeft<0?'#ff716e':green
 const rect=(a,b,w,h,c)=>'<rect x="'+a+'" y="'+b+'" width="'+w+'" height="'+h+'" fill="'+c+'" rx="2"/>'
 const line=(a,b,c,d,color,w=2,flow='')=>'<line x1="'+a+'" y1="'+b+'" x2="'+c+'" y2="'+d+'" stroke="'+color+'" stroke-width="'+w+'" class="'+flow+'"/>'
 const txt=(a,b,value)=>'<text direction="ltr" x="'+a+'" y="'+b+'">'+value+'</text>'
 const show=n=>fmt.format(+n.toPrecision(4))
 const n=Object.fromEntries(Object.entries(x).map(([k,v])=>[k,Number(v)]))
 let art=''
 if(id==='C09'){
  const goal=(n.eject-n.mold)/(n.melt-n.mold)
  const curve=Array.from({length:101},(_,i)=>(30+i*2.9)+','+(112-88*centerRatio(y.fourier*i/100))).join(' ')
  art=line(30,16,30,112,steel)+line(30,112,330,112,steel)
   +line(30,112-goal*88,320,112-goal*88,blue,1.5,'flow')
   +'<polyline fill="none" stroke="'+orange+'" stroke-width="3" points="'+curve+'"/>'
   +txt(40,16,show(n.melt)+' °C')+txt(38,131,show(n.mold)+' °C')+txt(232,131,show(y.seconds)+' s')
 }else if(id==='C10'){
  const inset=Math.min(88,98*Math.tan(y.minimum*deg))
  art='<path fill="'+steel+'" d="M75 22 H285 L'+(285-inset)+' 120 H'+(75+inset)+' Z"/>'
   +line(75,22,75,120,orange,3,'flow')+line(285,22,285,120,orange,3,'flow')
   +txt(142,64,show(y.minimum)+'°')+txt(135,84,'Δ '+show(y.offset)+' '+x.unit)
 }else if(id==='C11'){
  const scale=Math.min(292/(n.l+2*n.extra),88/(n.w+2*n.extra)),a=(n.l+2*n.extra)*scale,b=(n.w+2*n.extra)*scale
  art=rect(180-a/2,60-b/2,a,b,orange)+rect(180-n.l*scale/2,60-n.w*scale/2,n.l*scale,n.w*scale,steel)
   +txt(40,128,show(n.l)+' × '+show(n.w)+' × '+show(n.h)+' mm   × '+n.blocks)
 }else if(id==='C12'){
  const shots=Math.min(24,Math.max(1,Math.ceil(n.qty/n.n)))
  for(let i=0;i<shots;i++)art+=rect(24+i*312/shots,32,300/shots,70,'#335977')+rect(24+i*312/shots,102-.7*n.oee,300/shots,.7*n.oee,green)
  art+=txt(24,126,'OEE '+show(n.oee)+' %')+txt(201,126,show(y.hour)+' /h')
 }else if(id==='C13'||id==='C14'){
  const rise=id==='C13'?y.opening:n.stroke
  const scale=Math.min(85/rise,195/Math.max(y.travel,.0001)),d=y.travel*scale,h=rise*scale
  art=rect(22,110,310,10,steel)+rect(44+d,99-h,67,22,alert)
   +line(75,110,75+d,110-h,steel,9)+line(75,110,75+d,110-h,orange,2,'flow')
   +line(75,125,75+d,125,alert,3)+txt(125,140,show(y.travel)+' mm')+txt(24,20,show(n.angle)+'°')
 }else if(id==='C15'){
  const h=Math.max(2,80*y.size/y.width)
  art=rect(28,20,304,106,steel)
  art+=x.shape==='edge'?rect(140,73-h/2,80,h,orange):'<circle cx="180" cy="73" r="40" fill="'+orange+'"/>'
  art+=line(140,73,220,73,'#192f44',2,'flow')+txt(230,78,show(y.width)+' mm')
 }else{
  const shown=Math.min(12,y.circuits)
  for(let i=0;i<shown;i++){
   const pos=48+256*(i+.5)/shown
   art+=line(pos,30,pos,100,steel,9)+line(pos,30,pos,100,blue,5,'flow')
  }
  art+=line(36,30,320,30,blue,7)+line(36,100,320,100,alert,7)+txt(36,130,'× '+y.circuits+'    '+show(y.flow)+' L/min')
 }
 get('diagram').querySelector('svg').innerHTML=art
}
