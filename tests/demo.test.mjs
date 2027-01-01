import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { Script } from 'node:vm'
const page=readFileSync('demo.html','utf8')
const ui=JSON.parse(readFileSync('examples/ui.json','utf8'))
test('All 13 locales expose the same complete interface',()=>{
 assert.deepEqual(Object.keys(ui),'en zh-cn de es fr pt-br ja it tr ko ru ar vi'.split(' '))
 for(const [locale,t] of Object.entries(ui)){
  assert.deepEqual(Object.keys(t),Object.keys(ui.en))
  for(const v of Object.values(t)) assert.ok(v.trim()&&!v.includes('�'),locale)
  assert.ok(page.includes(t.title))
 }
})
test('Standalone demo has no network dependencies and matches Pages',()=>{
 assert.equal(page, readFileSync('public/index.html','utf8'))
 assert.doesNotMatch(page,/<script[^>]+src=|<link.*stylesheet|\bfetch\(/)
 new Script(page.split('<script>')[1].split('</script>')[0])
})
