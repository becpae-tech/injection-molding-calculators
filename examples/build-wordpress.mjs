import {readFile,writeFile} from 'node:fs/promises'
import {crc32} from 'node:zlib'

const file=p=>new URL('../'+p,import.meta.url)
const read=p=>readFile(file(p),'utf8')

// Deterministic ZIP32, stored entries only. No timestamps or files from the host.
function archive(entries){
 const files=[],directory=[]
 let offset=0
 for(const [key,content] of Object.entries(entries)){
  const name=Buffer.from('sujiao-calculators/'+key),data=Buffer.from(content)
  const local=Buffer.alloc(30),central=Buffer.alloc(46)
  local.writeUInt32LE(0x04034b50)
  local.writeUInt16LE(20,4)
  local.writeUInt16LE(33,12)
  local.writeUInt32LE(crc32(data),14)
  local.writeUInt32LE(data.length,18)
  local.writeUInt32LE(data.length,22)
  local.writeUInt16LE(name.length,26)
  central.writeUInt32LE(0x02014b50)
  central.writeUInt16LE(20,4)
  local.copy(central,6,4)
  central.writeUInt32LE(offset,42)
  files.push(local,name,data)
  directory.push(central,name)
  offset+=local.length+name.length+data.length
 }
 const index=Buffer.concat(directory),end=Buffer.alloc(22)
 end.writeUInt32LE(0x06054b50)
 end.writeUInt16LE(directory.length/2,8)
 end.writeUInt16LE(directory.length/2,10)
 end.writeUInt32LE(index.length,12)
 end.writeUInt32LE(offset,16)
 return Buffer.concat([...files,index,end])
}

export async function wordpress(bundle,widget,version){
 const php=await read('wordpress/sujiao-calculators.php')
 if(!php.includes('Version: '+version))throw Error('Check WordPress release version')
 const fit=widget.slice(widget.indexOf('function fitWidget('),widget.indexOf('export function defineCalculator'))
 if(!fit.startsWith('function fitWidget('))throw Error('Missing frame helper')
 const zip=archive({
  'sujiao-calculators.php':php,
  'calculator.html':bundle,
  'resize.js':'(()=>{\n'+fit+await read('wordpress/resize.js')+'\n})()\n',
  'readme.txt':await read('wordpress/readme.txt'),
  'LICENSE':await read('LICENSE'),
  'NOTICE':await read('NOTICE')
 })
 await writeFile(file('public/sujiao-calculators.zip'),zip)
}
