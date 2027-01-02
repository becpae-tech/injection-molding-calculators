// Shared by the browser builder and the optional <sujiao-calculator> element.
const widgetHost='https://becpae-tech.github.io/injection-molding-calculators/'
const widgetLangs='en zh-cn de es fr pt-br ja it tr ko ru ar vi'.split(' ')
const widgetBound=(n,min,max,fallback)=>Math.max(min,Math.min(max,Math.round(Number(n))||fallback))

export function widgetOptions(input={}){
 return {
  tool:/^C(0[1-9]|1[0-6])$/.test(String(input.tool))?String(input.tool):'C02',
  lang:widgetLangs.includes(input.lang)?input.lang:'en',
  theme:['auto','dark','light'].includes(input.theme)?input.theme:'light',
  color:/^[a-f0-9]{6}$/i.test(String(input.color))?String(input.color).toLowerCase():'0856b4',
  brand:input.brand==='1'?'1':'0',
  width:!input.width||input.width==='100%'?'100%':String(widgetBound(input.width,280,1600,900)),
  height:String(widgetBound(input.height,320,2400,760))
 }
}

export function widgetURL(options={}){
 const {tool,lang,theme,color,brand}=widgetOptions(options)
 return widgetHost+'?'+new URLSearchParams({embed:'1',tool,lang,theme,color,brand})
}

// Check the sending frame as well as its origin. Only resize the associated instance.
export function fitWidget(frame,origin){
 function start(){frame.contentWindow?.postMessage('sujiao:measure',origin)}
 function receive({source,origin:sender,data}){
  if(sender!==origin||source!==frame.contentWindow||data?.type!=='sujiao:height')return
  if(Number.isInteger(data.height)&&data.height>=100&&data.height<=6000)frame.height=String(data.height)
 }
 frame.addEventListener('load',start)
 window.addEventListener('message',receive)
 return ()=>{
  frame.removeEventListener('load',start)
  window.removeEventListener('message',receive)
 }
}

export function defineCalculator(){
 const tag='sujiao-calculator'
 if(customElements.get(tag))return
 customElements.define(tag,class extends HTMLElement{
  static observedAttributes=[...Object.keys(widgetOptions()),'title']
  constructor(){
   super()
   const root=this.attachShadow({mode:'open'})
   this.frame=document.createElement('iframe')
   this.frame.loading='lazy'
   this.frame.referrerPolicy='no-referrer'
   this.frame.style.cssText='display:block;max-width:100%;border:0'
   const style=document.createElement('style')
   style.textContent=':host{display:block;max-width:100%}'
   root.append(style,this.frame)
  }
  connectedCallback(){
   this.stop=fitWidget(this.frame,new URL(widgetHost).origin)
   this.refresh()
  }
  disconnectedCallback(){this.stop?.();this.stop=null}
  attributeChangedCallback(){if(this.stop)this.refresh()}
  refresh(){
   const options=widgetOptions(Object.fromEntries(this.constructor.observedAttributes.map(k=>[k,this.getAttribute(k)])))
   const frame=this.frame
   frame.title=this.getAttribute('title')||'SuJiao Mold · '+options.tool
   frame.width=options.width
   const src=widgetURL(options)+'&fit=1'
   if(frame.src!==src){
    frame.height=options.height
    frame.src=src
   }
  }
 })
}
