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

test('download referrals respect the language and suppress query details',()=>{
 const line='site - - [date] "GET /vi/open-source/?utm_source=github&utm_medium=referral&utm_campaign=downloads&utm_content=vi&secret=ignored HTTP/2.0" 200 123'
 const p=spawnSync(process.execPath,['examples/referrals.mjs'],{encoding:'utf8',input:[line,line.replace('/vi/','/fr/')].join('\n')})
 assert.equal(p.status,0,p.stderr)
 assert.deepEqual(JSON.parse(p.stdout),{'vi/hub/downloads':1})
})

test('Community reports recognize only campaign, channel and locale matches',()=>{
 const hit='example - - [date] "GET /calculators/cycle-time/?utm_source=devto&utm_medium=community&utm_content=en&utm_campaign=cycle_review&extra=ignored HTTP/2.0" 200 50'
 const input=[hit,hit.replace('en&','it&'),hit.replace('devto','other'),hit.replace('cycle-time','gate-size')].join('\n')
 const p=spawnSync(process.execPath,['examples/referrals.mjs'],{encoding:'utf8',input})
 assert.deepEqual(JSON.parse(p.stdout),{'en/C06/cycle_review/devto':1})
})
