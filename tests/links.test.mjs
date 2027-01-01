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
