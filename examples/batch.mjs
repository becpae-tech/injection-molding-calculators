import {calculate, VERSION} from '../src/tool-core.js'

function estimate(id, input) {
  const result = calculate(id, VERSION, input)
  if (!result.valid) throw Error(JSON.stringify(result.errors))
  return result.results
}

const {g} = estimate('C02', {v:50, d:1.04})
const batch = {q:1000, n:2, w:g, r:6, b:2, z:1}
const {cycles, kg} = estimate('C07', batch)
const {sec} = estimate('C06', {n:batch.n, f:4, h:6, c:15, u:8, o:5, overlap:true})
const {total} = estimate('C05', {
  steel:3000, parts:1000, trial:500, other:500, jobs:[[80,50]], reserve:10
})
const {unit, cash} = estimate('C01', {
  ...batch, t:sec, price:3, rate:60, setup:100, post:0.2, mold:total, life:30000
})
console.log({partGrams:g, shots:cycles, resinKg:kg, secondsPerShot:sec,
  amortizedUSDPerPart:unit, firstBatchCashUSD:cash})
console.log('Illustrative inputs only. Independent engineering review is pending.')
