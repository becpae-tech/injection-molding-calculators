import {cases} from './cases.mjs'
const {sequential, concurrent, runner6, runner2, low, tie, high} = cases()
console.log('01  Cycle time (s) / parts per hour / machine cost (USD) / amortized unit cost (USD)')
console.table({sequential, concurrent})
console.log('02  Shots / shot mass (g) / total resin (kg)')
console.table({runner6, runner2})
console.log('03  Delivered parts / total costs (USD) / B minus A (USD) / break-even volume')
console.table({5000:low, 7500:tie, 10000:high})
console.log('Illustrative examples only. Independent engineering review is pending.')
