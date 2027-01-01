import test from 'node:test'
import assert from 'node:assert/strict'
import {calculate, VERSION, specs, convert} from '../src/tool-core.js'
import vectors from './vectors.mjs'

const run = (id, x) => calculate(id, VERSION, x)
for (const {id, inputs, expected} of vectors) {
  test(id, () => {
    const answer = run(id.split('-')[0], inputs)
    if ('error' in expected) {
      assert.equal(answer.valid, false)
      assert.ok(Object.hasOwn(answer.errors, expected.error))
      assert.deepEqual(answer.results, {})
      return
    }
    assert.equal(answer.valid, true, JSON.stringify(answer.errors))
    for (const [key, value] of Object.entries(expected)) {
      assert.equal(answer.results[key], value, key)
    }
  })
}

test('Every legacy calculator has six reference vectors and a working example', () => {
  assert.equal(Object.keys(specs).length, 16)
  assert.equal(new Set(vectors.map(v => v.id)).size, 48)
  for (const [id, spec] of Object.entries(specs)) {
    if (+id.slice(1)>8) continue
    assert.equal(vectors.filter(v => v.id.startsWith(id + '-')).length, 6)
    assert.ok(run(id, spec[5]).valid)
  }
})

test('C03 rounds trip from finished part to cavity to finished part', () => {
  for (const s of [0, 0.55, 1, 2.5]) {
    const x = run('C03', {mode:'cavity', x:99, s}).exact.mm
    assert.equal(run('C03', {mode:'part', x, s}).results.mm, 99)
  }
})

test('C04 equivalent projections give the same force', () => {
  const {area, kn} = run('C04', specs.C04[5]).results
  assert.equal(run('C04', {mode:'total', a:area, p:40, k:1.1}).results.kn, kn)
})

test('C01 and C07 agree on full-shot rounding', () => {
  for (const q of [1, 3, 980, 981, 1000]) {
    const inputs = {...specs.C01[5], q}
    const a = run('C01', inputs)
    const b = run('C07', inputs)
    assert.ok(a.valid && b.valid)
    assert.equal(a.results.kg, b.results.kg)
    assert.equal(a.results.cycles, b.results.cycles)
  }
})

test('C08 excludes break-even outside an explicit price tier', () => {
  assert.equal(run('C08', {...specs.C08[5], max:7000}).results.cross, null)
})

test('Input contract rejects incompatible versions and units', () => {
  assert.ok(calculate('C02', 'unknown', specs.C02[5]).errors.version)
  assert.ok(run('C02', {...specs.C02[5], units:'imperial'}).errors.units)
  assert.equal(Number(convert(1, 'mm')), 25.4)
})

import {cases} from '../examples/cases.mjs'

test('Case 1 · Overlap changes the machine bill for 511 shots', () => {
  const {sequential:a, concurrent:b} = cases()
  assert.equal(a.sec, 38)
  assert.equal(b.sec, 30)
  assert.equal(a.hour.toFixed(2), '189.47')
  assert.equal(b.hour, 240)
  assert.equal((a.machine - b.machine).toFixed(2), '68.13')
  assert.equal(b.unit, 1.05713)
})

test('Case 2 · A smaller runner saves material once per shot', () => {
  const {runner6:a, runner2:b} = cases()
  assert.deepEqual(a, {cycles:511, shot:110, kg:57.21})
  assert.deepEqual(b, {cycles:511, shot:106, kg:55.166})
  assert.equal((a.kg - b.kg).toFixed(3), '2.044')
})

test('Case 3 · Quote ranking changes across the intersection', () => {
  const {low, tie, high} = cases()
  assert.deepEqual(low, {totalA:12000, totalB:13000, delta:1000, cross:7500})
  assert.deepEqual(tie, {totalA:15000, totalB:15000, delta:0, cross:7500})
  assert.deepEqual(high, {totalA:18000, totalB:17000, delta:-1000, cross:7500})
})
