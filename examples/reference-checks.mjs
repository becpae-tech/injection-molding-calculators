// Published comparison problems, never independent approvals.
import {pathToFileURL} from 'node:url'
import {run} from '../service/run.mjs'
const url='https://www.keyence.com/ss/products/measure-sys/machining/formula/injection-molding.jsp'
const references=[
 {key:'shrinkage',tool:'C03',input:{mode:'measure',x:400,y:399},field:'pct',unit:'%',expected:0.25},
 {key:'clamp',tool:'C04',input:{a:1600,n:1,r:500,p:39.2266,k:1},field:'tf',unit:'tf',expected:8.4}
]
export function referenceChecks(){
 return references.map(item=>{
  const {tool,input,field,unit,expected}=item
  const result=run(tool,input)
  if(!result.valid||result.units[field]!==unit||result.results[field]!==expected)
   throw Error('Published reference mismatch for '+tool)
  return {...item,url,machine:'KEYENCE',formula:result.formula}
 })
}
export const reports=[
 {name:'Kärcher K2',url:'https://www.renishaw.com/en/responding-to-production-pressure-with-conformal-cooling--42510',
  metrics:[{label:'coolTime',values:[22,10]},{label:'perDay',values:[1500,2100]}]},
 {name:'K-Rain',url:'https://xactmetal.com/wp-content/uploads/2025/10/Krain_CaseStudy_voestalpine_web.pdf#page=3',
  metrics:[{label:'cycleTime',values:[52,49,41]},{label:'insertTime',values:[49,41]}]}
]
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 console.log(JSON.stringify({references:referenceChecks(),reports,notice:'Arithmetic checks only. Independent review pending.'},null,2))
}
