import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext,Script} from 'node:vm'
import {engine} from '../examples/build-sandbox.mjs'
import {endpoints,spec,simulate} from '../service/routes.mjs'

const code=await engine(spec.info.version)
const browser=runInNewContext(code+'\n;({simulate,spec,endpoints})',{TextEncoder})
const asJSON=x=>JSON.parse(JSON.stringify(x))
test('standalone document uses the shared version and needs no network',()=>{
 const html=readFileSync('public/sandbox/index.html','utf8')
 assert.ok(html.includes(code))
 assert.ok(html.includes('v'+spec.info.version))
 assert.doesNotMatch(html,/<script[^>]+src=|<link.*stylesheet|\beval\(|\bfetch\(/)
 new Script(html.split('<script>')[1].split('</script>')[0])
 assert.deepEqual(asJSON(browser.spec),asJSON(spec))
 assert.equal(new Set(browser.endpoints.map(x=>x.path)).size,26)
 assert.deepEqual(asJSON(browser.endpoints),asJSON(endpoints))
})
for(const {path,method,example} of endpoints)test(method+' '+path+' agrees with the API example',()=>{
 const expected=spec.paths[path][method.toLowerCase()].responses[200].content['application/json'].example
 const body=JSON.stringify(example)
 const response=browser.simulate(path,body)
 assert.equal(response.status,200)
 assert.deepEqual(asJSON(response.data),asJSON(expected??simulate(path,body).data))
 if(method==='POST')assert.equal(browser.simulate(path,'{}').status,422)
})
test('only registered operations run and invalid edits never yield old results',()=>{
 const exec=body=>browser.simulate('/api/v1/materials/part',body)
 assert.equal(exec('{').status,400)
 assert.equal(exec('水'.repeat(22000)).status,413)
 assert.equal(exec('{"__proto__":{}}').status,422)
 assert.equal(browser.simulate('https://example.com/','{}').status,404)
 const check=direction=>exec(JSON.stringify({resin:'pa66-gf30',direction,netVolumeCm3:54,targetMm:99})).data
 assert.ok(check('flow').summary.cavityMm<check('cross').summary.cavityMm)
 assert.equal(check('range').summary,undefined)
})
