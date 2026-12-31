import {readFile, writeFile} from 'node:fs/promises'
const file = name => new URL(name, import.meta.url)
const [core, html] = await Promise.all(['../src/tool-core.js','demo.template.html']
  .map(name => readFile(file(name), 'utf8')))
if (/<\/script/i.test(core)) throw new Error('Unexpected end tag in source')
await writeFile(file('../demo.html'), html.replace('/* ENGINE */', () => core.replace(/^export /gm, '')))
console.log('Open demo.html in a browser. All calculations run locally.')
