// Supply this site's Nginx combined logs via stdin. Emit only allowlisted aggregates.
import {createInterface} from 'node:readline'
import {specs} from '../src/index.js'
import {readFileSync} from 'node:fs'

const langs = Object.keys(JSON.parse(readFileSync(new URL('./ui.json',import.meta.url),'utf8')))
const routes = new Map()
for (const lang of langs) {
  routes.set((lang==='en'?'':'/'+lang)+'/open-source/',{lang,id:'hub'})
  for (const [id,[slug]] of Object.entries(specs)) {
    routes.set((lang==='en'?'':'/'+lang)+'/calculators/'+slug+'/',{lang,id})
  }
}
const counts = new Map()
for await (const row of createInterface({input:process.stdin,crlfDelay:Infinity})) {
  const line = row.match(/\] "GET (\/[^\s"]*) HTTP\/[\d.]+" (200|304) /)
  if (!line) continue
  const [path,query] = line[1].split('?')
  const route = routes.get(path)
  if (!route || !query) continue
  const params = new URLSearchParams(query)
  const campaign = params.get('utm_campaign')
  const source=params.get('utm_source')
  if(['linkedin','reddit','devto'].includes(source)&&params.get('utm_medium')==='community'&&campaign==='cycle_review'&&params.get('utm_content')===route.lang&&route.id==='C06'){
    const key=[route.lang,route.id,campaign,source].join('/')
    counts.set(key,(counts.get(key)??0)+1)
    continue
  }
  if (params.get('utm_source')!=='github'||params.get('utm_medium')!=='referral'||
      params.get('utm_content')!==route.lang||
      !['calculator_demo','widget','readme','library','downloads'].includes(campaign)) continue
  const key = [route.lang,route.id,campaign].join('/')
  counts.set(key, (counts.get(key)??0)+1)
}
console.log(JSON.stringify(Object.fromEntries([...counts].sort()),null,2))
