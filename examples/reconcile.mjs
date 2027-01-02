// Reproduce the two open discrepancies offline. No writes to the review register.
import {readFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import {run} from '../service/run.mjs'

export function massAudit(){
 const data=JSON.parse(readFileSync(new URL('pp-summary.json',import.meta.url),'utf8'))
 const scopes=['one part','two parts','complete shot including feed']
 const comparisons=data.volumeCm3.map((v,i)=>{
  const predictedG=run('C02',{v,d:data.densityGcm3}).results.g
  const differenceG=predictedG-data.meanRecordedG
  return {scope:scopes[i],volumeCm3:v,predictedG,differenceG,differencePct:100*differenceG/data.meanRecordedG}
 })
 return {source:'https://doi.org/10.5281/zenodo.20309380',...data,comparisons}
}

export function outputAudit(){
 // December 2024, Table 1. Planned hours are approximate. Reconstruct from printed components.
 const reported={parts:17528,rejects:71,runningH:128.69,downH:19.06,cycleS:45,cavities:2,
  availabilityPct:87.10,performancePct:84.78,qualityPct:99.59,oeePct:73.55}
 const {parts,rejects,runningH,downH,cycleS,cavities,oeePct}=reported
 const plannedH=runningH+downH, good=parts-rejects
 const idealRate=3600*cavities/cycleS, availability=runningH/plannedH, quality=good/parts
 // Only .hour is used. Shift and setup placeholders do not describe this factory.
 function replay(value){
  // Round only at the decimal input boundary of the SDK.
  const oee=Number(value.toFixed(10))
  const {hour}=run('C12',{qty:good,n:cavities,cycle:cycleS,oee,hours:8,shifts:1,setup:0}).results
  const output=hour*plannedH
  return {oeePct:oee,partsPerHour:hour,output,difference:output-good,differencePct:100*(output-good)/good}
 }
 function scenario(numerator){
  const performance=numerator/(idealRate*runningH)
  return {performancePct:100*performance,...replay(100*availability*performance*quality)}
 }
 return {source:'https://www.mdpi.com/2504-4494/10/5/159',reported,plannedH,good,idealRate,
  availabilityPct:100*availability,qualityPct:100*quality,asPrinted:replay(oeePct),
  totalInPerformance:scenario(parts),goodInPerformance:scenario(good),
  oeeRoundingOnlyParts:idealRate*plannedH*0.005/100,
  status:'open. Retrospective identities and hypotheses only. Verify shift weighting and counters.'}
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)
 console.log(JSON.stringify({C02:massAudit(),C12:outputAudit()},null,2))
