import test from 'node:test'
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'

test('referral summary never emits raw log fields or unknown sources',()=>{
 const hit='example.test - - [date] "GET /zh-cn/calculators/gate-size/?utm_source=github&utm_medium=referral&utm_content=zh-cn&utm_campaign=widget&other=private HTTP/2.0" 200 412'
 const input=[hit,hit.replace('200','304'),hit.replace('200','404'),hit.replace('widget','private'),
   hit.replace('source=github','source=other'),hit.replace('/zh-cn/','/de/')].join('\n')
 const p=spawnSync(process.execPath,['examples/referrals.mjs'],{encoding:'utf8',input})
 assert.equal(p.status,0,p.stderr)
 assert.deepEqual(JSON.parse(p.stdout),{'zh-cn/C15/widget':2})
})
