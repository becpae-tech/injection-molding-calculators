// Generate a new private working folder. Never overwrite a completed review.
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import {catalog,release} from '../service/catalog.mjs'
import {run} from '../service/run.mjs'
import {readiness} from './readiness.mjs'
import {massAudit,outputAudit} from './reconcile.mjs'

const read=file=>JSON.parse(readFileSync(new URL(file,import.meta.url),'utf8'))
const targets=[
 'All-in unit cost including tooling allocation / 含模具摊销的单件成本',
 'Net mass of one part / 单件净重',
 'Finished dimension along the specified axis / 指定方向成品尺寸',
 'Clamping force including margin / 含余量的锁模力',
 'Tooling total including reserve / 含预备费的模具总价',
 'Time between cycle starts / 连续两次周期开始的时间差',
 'Batch resin demand including purge / 含清机料的批次用料',
 'Quote A total at order quantity / 订单量下 A 方案总价',
 'Core reaches ejection target from end of fill / 充填结束至中心达到顶出温度',
 'Required offset per side / 单侧所需偏移量',
 'Total blank mass including machining stock / 含加工余量的全部毛坯质量',
 'Good output per scheduled hour / 每计划小时合格产量',
 'Opening for lateral release / 完成侧向抽芯所需开模行程',
 'Lateral travel at specified stroke / 指定顶出行程下的横移量',
 'Edge gate width / 侧浇口宽度',
 'Heat removal duty / 需移除的热负荷'
]
const instructions=`# SuJiao Mold · v${release} · Independent review / 独立复核

Private working copy. Supply only the relevant worksheets to the reviewer first. Record the independent method, reference result and absolute tolerance before opening the maintainer files. Each synthetic case checks one output. It does not establish physical accuracy or cover every mode. Review the full method and limits separately with traceable evidence.

先独立复算，再核对软件结果。每个示例仅涉及一项输出。请另附实测工况、样本量、不确定度、其他模式与边界案例。记录可公开的脱敏来源，客户资料请留在本地。不得把示例输入、容差或软件结果冒充实测数据。

Use ISO dates (UTC). Use USD for money, percentages as displayed, and the units on each form. Report conflicts or insufficient evidence. A different maintainer must verify provenance and independence before recording any decision. This folder never updates the register.

金额单位为美元，百分数按显示值填写。由另一名维护者核实来源、复核人独立性与适用范围。表单不会自动修改发布状态。
`

export function worksheets(){
 const records=read('../docs/review.json'),cases=read('benchmarks.json'),report=readiness()
 if(cases.length!==catalog.length||targets.length!==catalog.length)throw Error('Check review coverage')
 const exercises={}
 const forms=[],answers=['# Maintainer comparison / 复算后对照','Software outputs on synthetic inputs only. Estimates pending review.']
 for(const [i,model] of catalog.entries()){
  const {id,schema,formula,title}=model
  const sample=cases[i],record=records[i]
  if(sample.tool!==id||record.id!==id||sample.kind!=='synthetic'||id!=='C'+String(i+1).padStart(2,'0'))
   throw Error('Check case mapping for '+id)
  const {input,field,unit}=sample
  const result=run(id,input)
  if(!result.valid||result.units[field]!==unit||!Number.isFinite(result.results[field]))throw Error('Check '+id)
  const variant=schema.oneOf?.find(v=>input.mode===undefined?!v.required.includes('mode'):v.properties.mode.const===input.mode)??schema
  const inputs=[]
  exercises[id]={target:targets[i],field,unit,inputs,value:result.results[field]}
  const rows=Object.entries(input).map(([k,value])=>{
   const property=variant.properties[k]
   const label=k==='jobs'?property.description+' '+property.items.description:property.description
   inputs.push({key:k,label,value})
   return '| '+k+' | '+label+' | '+JSON.stringify(value)+' |'
  })
  forms.push([id,`# ${id} · ${title}

SuJiao Mold v${release} · Formula revision ${formula} · Synthetic case / 合成算例

**${targets[i]}** (${field}, ${unit})

| Key | Input and unit | Value |
| --- | --- | --- |
${rows.join('\n')}

## Before comparison / 对照前填写

- Reviewer, qualifications, conflicts, UTC date / 复核人、资历、利益关系及日期 →
- Independent method and references / 独立算法与依据 →
- Absolute tolerance (${unit}) and rationale / 预设绝对容差及理由 →
- Independent result (${unit}), working and rounding / 独立结果、步骤及舍入规则 →

## Engineering evidence / 工程证据

${record.requestedEvidence}

- Traceable source, conditions, input units / 来源、工况与输入单位 →
- Sample size, measurement method and uncertainty / 样本量、测量方法及不确定度 →
- Other modes, boundary cases and limitations / 其他模式、边界与限制 →

## After comparison / 对照后填写

- Software minus reference (${unit}), deviations and explanation / 软件值减参考值、差异原因 →
- Scope, unresolved questions and recommendation / 适用范围、待核事项与建议 →
- Evidence cleared for publication (HTTPS) / 允许公开的证据链接 →
- Separate maintainer, independence check and date / 另一位维护者、独立性核验及日期 →
`])
  answers.push(`## ${id} · ${title}\n\n${field} = ${result.results[field]} ${unit}\n\n${record.method}\n\n${record.limits}`)
 }
 return {forms,answers,report,exercises}
}

export function makeKit(folder){
 const {forms,answers,report}=worksheets()
 const audit={C02:massAudit(),C12:outputAudit()}
 mkdirSync(folder)
 const save=(file,data)=>writeFileSync(join(folder,file),data,{flag:'wx'})
 for(const name of ['reviewer','maintainer'])mkdirSync(join(folder,name))
 save('reviewer/README.md',instructions)
 for(const [id,body] of forms)save('reviewer/'+id+'.md',body)
 save('maintainer/comparison.md',answers.join('\n\n')+'\n')
 save('maintainer/status.json',JSON.stringify(report,null,2)+'\n')
 save('maintainer/discrepancies.json',JSON.stringify(audit,null,2)+'\n')
 save('maintainer/evidence.md',readFileSync(new URL('../docs/evidence.md',import.meta.url),'utf8')
  .replaceAll('](../examples/','](https://github.com/becpae-tech/injection-molding-calculators/blob/main/examples/')
  .replace(/\]\((review.json|methods.md)\)/g,'](https://github.com/becpae-tech/injection-molding-calculators/blob/main/docs/$1)'))
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 if(process.argv.length!==3)throw Error('Specify a new folder outside the repository')
 makeKit(process.argv[2])
}
