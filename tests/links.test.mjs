import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import {specs} from '../src/tool-core.js'

test('All localized demo links lead to the correct calculator on the primary domain', () => {
 const source = readFileSync('examples/app.js', 'utf8')
 const link = runInNewContext(source.slice(0, source.indexOf('\n}') + 2) + '\ncalculatorURL')
 for (const locale of Object.keys(JSON.parse(readFileSync('examples/ui.json', 'utf8')))) {
  for (const [slug] of Object.values(specs)) {
   const dest = new URL(link(locale, slug))
   assert.equal(dest.origin, 'https://sujiaomoju.com')
   assert.equal(dest.pathname, (locale === 'en' ? '' : '/' + locale) + '/calculators/' + slug + '/')
   assert.equal(dest.searchParams.get('utm_content'), locale)
  }
 }
})

test('13 guides link to their own download center and current GitHub release',()=>{
 const version = JSON.parse(readFileSync('package.json')).version
 const locales = Object.keys(JSON.parse(readFileSync('examples/ui.json')))
 assert.equal(locales.length,13)
 for(const lang of locales){
  const name = {en:'README.md','zh-cn':'README.zh-CN.md'}[lang] || 'docs/languages/'+lang+'.md'
  const doc = readFileSync(name,'utf8')
  const prefix = lang==='en'?'':'/'+lang
  assert.ok(doc.includes('https://sujiaomoju.com'+prefix+'/open-source/?utm_source=github&utm_medium=referral&utm_campaign=downloads&utm_content='+lang+'#downloads'),name)
  for(const file of ['production.xlsx','production.ipynb','orders.csv','demo.html']){
   assert.ok(doc.includes('https://github.com/becpae-tech/injection-molding-calculators/releases/download/v'+version+'/'+file),name+' '+file)
  }
 }
})
