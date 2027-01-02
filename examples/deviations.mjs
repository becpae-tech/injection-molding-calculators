// Read one private JSON array on stdin. No network calls or register writes.
import {calculate, VERSION} from '../src/index.js'

const rules = new Map([['C03',['mm','mm']],['C06',['sec','s']],['C09',['seconds','s']]])
function check(condition,message){
 if(!condition)throw new Error(message)
}

function compare(row,used){
 const {tool,caseId,kind,input,unit,observed,tolerance,conditions}=row
 check(typeof caseId==='string' && caseId.trim() && !used.has(caseId),'missing or duplicate caseId')
 used.add(caseId)
 check(rules.has(tool),'choose C03, C06 or C09')
 const [field,expectedUnit]=rules.get(tool)
 check(unit===expectedUnit,'expected '+expectedUnit)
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
 const result=calculate(tool,VERSION,input)
 check(result.valid,'invalid model inputs: '+Object.keys(result.errors).join(', '))
 const predicted=result.results[field]
 const signed=predicted-observed,absolute=Math.abs(signed)
 const relativePct=100*(absolute/observed)
 check([predicted,signed,relativePct].every(Number.isFinite),'non-finite deviation')
 const rounding=4*Number.EPSILON*Math.max(predicted,observed)
 return {caseId,tool,kind,unit,predicted,observed,signed,absolute,relativePct,tolerance,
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
