// Build a local reference file from the reviewed JS revision. No network requests.
import {readFileSync, writeFileSync} from 'node:fs'
import {calculate,VERSION} from '../../src/index.js'
const cases=JSON.parse(readFileSync(new URL('./cases.json',import.meta.url),'utf8'))
const expected=cases.map(({id,input})=>{
 const v=calculate(id,VERSION,input)
 return {id,version:VERSION,valid:v.valid,warnings:v.valid?v.warnings:[],errors:Object.keys(v.errors).sort(),results:v.valid?v.results:{},
   units:v.valid?Object.fromEntries(v.steps.map(({k,unit})=>[k,unit])):{}}
})
writeFileSync(new URL('./expected.json',import.meta.url),JSON.stringify(expected,null,2)+'\n')
