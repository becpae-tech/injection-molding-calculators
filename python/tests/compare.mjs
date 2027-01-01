// Build a local reference file from the reviewed JS revision. No network requests.
import assert from 'node:assert/strict'
import {readFileSync, writeFileSync} from 'node:fs'
import {calculate,VERSION} from '../../src/index.js'
const cases=JSON.parse(readFileSync(new URL('./cases.json',import.meta.url),'utf8'))
const expected=cases.map(({id,input})=>{
 const v=calculate(id,VERSION,input)
 return {id,version:VERSION,valid:v.valid,warnings:v.valid?v.warnings:[],errors:Object.keys(v.errors).sort(),results:v.valid?v.results:{},
   units:v.valid?Object.fromEntries(v.steps.map(({k,unit})=>[k,unit])):{}}
})
const file = new URL('./expected.json', import.meta.url)
if (process.argv.includes('--check')) {
  const baseline = JSON.parse(readFileSync(file, 'utf8'))
  assert.equal(expected.length, baseline.length)
  for (const [i, current] of expected.entries()) {
    const {results, ...metadata} = current
    const {results: previous, ...saved} = baseline[i]
    const where = current.id+' case '+i
    assert.deepEqual(metadata, saved, where)
    assert.deepEqual(Object.keys(results).sort(), Object.keys(previous).sort(), where)
    for (const [key, n] of Object.entries(results)) {
      const old = previous[key]
      // V8 math functions can differ by the last bit between platforms.
      const discrete = ['cycles','made','days','first','circuits','positions'].includes(key)
        || (current.id === 'C16' && key === 'margin')
      if (discrete || n === null || old === null) {
        assert.equal(n, old, where+' '+key)
      } else {
        assert.ok(Number.isFinite(n) && Number.isFinite(old) &&
          Math.abs(n-old) <= 1e-12 * Math.max(1,Math.abs(n),Math.abs(old)), where+' '+key)
      }
    }
  }
  console.log(expected.length+' JavaScript reference cases verified')
} else {
  writeFileSync(file, JSON.stringify(expected,null,2)+'\n')
}
