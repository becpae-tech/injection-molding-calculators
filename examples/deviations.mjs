// Read one private JSON array on stdin. No network calls or register writes.
import {VERSION} from '../src/index.js'
import {run} from '../service/run.mjs'

const rules = new Map([["C01","unit"],["C02","g"],["C03","mm"],["C04","kn"],["C05","total"],["C06","sec"],["C07","kg"],["C08","totalA"],["C09","seconds"],["C10","offset"],["C11","kg"],["C12","hour"],["C13","opening"],["C14","travel"],["C15","width"],["C16","kw"]])
function check(condition,message){
 if(!condition)throw new Error(message)
}

function compare(row,used){
 const {tool,caseId,kind,input,unit,observed,tolerance,conditions}=row
 check(kind!=='synthetic'||row.uncertainty===undefined||Number.isFinite(row.uncertainty)&&row.uncertainty>=0,'invalid uncertainty')
 check(typeof caseId==='string' && caseId.trim() && !used.has(caseId),'missing or duplicate caseId')
 used.add(caseId)
 check(rules.has(tool),'choose C01 through C16')
 const field=rules.get(tool)
 check(!Object.hasOwn(row,'field')||row.field===field,'expected field '+field)
 check(['synthetic','measured','literature'].includes(kind),'unknown kind')
 check(typeof conditions==='string' && conditions.trim(),'record conditions')
 if(kind!=='synthetic'){
  check(typeof row.reference==='string' && row.reference.trim(),'supply a traceable reference')
  check(Number.isFinite(row.uncertainty) && row.uncertainty>=0,'record measurement uncertainty')
 }
 check(Number.isFinite(observed)&&observed>0,'positive observation required')
 check(Number.isFinite(tolerance)&&tolerance>=0,'nonnegative absolute tolerance required')
 check(input && typeof input==='object'&&!Array.isArray(input),'missing input')
 if(tool==='C03')check(input.mode==='part'&&input.s2==null,'predict a single part dimension')
 if(tool==='C06')check(input.mode===undefined||input.mode==='stages','predict from stages, not measured time')
 const result=run(tool,input)
 check(result.valid,'invalid model inputs: '+Object.keys(result.errors??{}).join(', '))
 const predicted=result.results[field]
 check(unit===result.units[field],'expected '+result.units[field])
 const signed=predicted-observed,absolute=Math.abs(signed)
 const relativePct=100*(absolute/observed)
 check([predicted,signed,relativePct].every(Number.isFinite),'non-finite deviation')
 const rounding=4*Number.EPSILON*Math.max(predicted,observed)
 return {caseId,tool,kind,field,unit,uncertainty:row.uncertainty??null,predicted,observed,signed,absolute,relativePct,tolerance,
  withinTolerance:absolute<=tolerance+rounding}
}

try{
 let source=''
 process.stdin.setEncoding('utf8')
 for await(const chunk of process.stdin)source+=chunk
 const rows=JSON.parse(source.replace(/^\uFEFF/,''))
 check(Array.isArray(rows)&&rows.length,'provide a nonempty array of cases')
 const used=new Set()
 const results=rows.map((row,index)=>{
  try{return compare(row,used)}
  catch(e){throw new Error('Case '+(index+1)+': '+e.message)}
 })
 console.log(JSON.stringify({formula:VERSION,notice:'Comparison only. No engineering approval.',results},null,2))
}catch(e){
 console.error(e instanceof SyntaxError?'Invalid JSON':e.message)
 process.exitCode=1
}
