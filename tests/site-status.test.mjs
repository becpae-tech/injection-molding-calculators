import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {paths,inspect} from '../examples/site-status.mjs'
const release='v'+JSON.parse(readFileSync('package.json')).version
test('Site status checks the current release and refuses homepage redirects',()=>{
 assert.equal(paths().length,15)
 assert.equal(new Set(paths(true)).size,249)
 const path='/open-source/developers/'
 for(const [status,body,expected] of [[301,'','redirect'],[403,'','http-error'],[200,release,'content-mismatch'],[200,release+' v0.7.1','version-mismatch']])
  assert.equal(inspect(path,status,body).state,expected)
 for(const name of ['developers','sandbox']){
  const body=readFileSync('public/'+name+'/index.html','utf8')
  assert.equal(inspect('/open-source/'+name+'/',200,body).state,'current')
 }
})
