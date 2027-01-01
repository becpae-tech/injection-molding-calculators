import test from 'node:test'
import assert from 'node:assert/strict'
import * as sdk from 'injection-molding-calculators'

const names = ['partCost','partWeight','moldShrinkage','clampingForce','moldCost','cycleTime','resinConsumption','compareQuotes','coolingTime','draftAngle','steelBlankCost','productionOutput','sliderStroke','lifterStroke','gateSize','coolingCircuit']
for (const [i, name] of names.entries()) {
 const id = 'C'+String(i+1).padStart(2,'0')
 test(name+' uses the same engine as '+id, () => {
  const input = sdk.specs[id][5]
  const actual = sdk[name](input)
  assert.ok(actual.valid)
  assert.deepEqual(actual,sdk.calculate(id,sdk.VERSION,input))
  assert.equal(sdk[name]({}).valid,false)
 })
}
test('a failed calculation cannot supply a partial estimate', () => {
 const res = sdk.moldShrinkage({mode:'cavity',x:99,s:100})
 assert.equal(res.valid,false)
 assert.ok(res.errors.s)
 assert.deepEqual(res.results,{})
})
