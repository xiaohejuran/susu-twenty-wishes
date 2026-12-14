import fs from 'node:fs'
import assert from 'node:assert/strict'
import {runInNewContext} from 'node:vm'
const read=f=>fs.readFileSync('dist/'+f,'utf8')
const window={}
runInNewContext(read('content.js'),{window},{timeout:1500})
const c=window.gift
const html=read('index.html'),css=read('app.css')
const files=new Set(['index.html','app.js','app.css','content.js',c.portrait,c.instant,...c.memories.map(m=>m.src),
 ...c.gallery.flatMap(n=>typeof n==='number'?['photos/'+n+'.webp','mini/'+n+'.webp']:[n]),
 ...['hat','cake','bow','glasses','crown','camera','film','tube'].map(n=>'art/'+n+'.webp'),
 ...Array.from(html.matchAll(/(?:src|href)="([^"]+)"/g),m=>m[1]),
 ...Array.from(css.matchAll(/url\(["']?([^"')]+)["']?\)/g),m=>m[1])].map(f=>f.replace(/^\.\//,'')))
for(const f of files){
 assert(!f.includes('..')&&!f.includes(':')&&!f.startsWith('/'),'Must be relative to Pages base: '+f)
 const stat=fs.statSync('dist/'+f)
 assert(stat.isFile()&&stat.size>0,f)
}
assert(c.wishes.length>=6 && c.memories.length>=6 && c.gallery.length>0)
console.log(files.size+' referenced files present, paths relative')
