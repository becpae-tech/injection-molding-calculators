import {calculate, VERSION} from '../src/tool-core.js'

function run(id, input) {
  const r = calculate(id, VERSION, input)
  if (!r.valid) throw new Error(JSON.stringify(r.errors))
  return r.results
}

// All figures are illustrative. Use one quote currency throughout.
export function cases() {
  const {g} = run('C02', {v:50, d:1.04})
  const order = {q:1000, n:2, w:g, r:6, b:2, z:1}
  const costs = {price:3, rate:60, setup:100, post:0.2, mold:9900, life:30000}
  const schedule = overlap => {
    const {sec, hour} = run('C06', {n:2, f:4, h:6, c:15, u:8, o:5, overlap})
    const {machine, unit} = run('C01', {...order, ...costs, t:sec})
    return {sec, hour, machine, unit}
  }
  const runner = r => {
    const {cycles, shot, kg} = run('C07', {...order, r})
    return {cycles, shot, kg}
  }
  const quotes = q => {
    const {totalA, totalB, delta, cross} = run('C08', {
      q, A:[6000,1.2], B:[9000,0.8], min:1, max:30000
    })
    return {totalA, totalB, delta, cross}
  }
  return {
    sequential:schedule(false), concurrent:schedule(true),
    runner6:runner(6), runner2:runner(2),
    low:quotes(5000), tie:quotes(7500), high:quotes(10000)
  }
}
