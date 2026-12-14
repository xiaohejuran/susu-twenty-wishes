import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
const base=path.resolve('dist')
http.createServer((req,res)=>{
try{
const q=decodeURIComponent(new URL(req.url,'http://localhost').pathname)
const f=path.resolve(base,'.'+(q==='/'?'/index.html':q))
if(!f.startsWith(base+path.sep)||!fs.statSync(f).isFile())throw 1
res.setHeader('Content-Type',({'.js':'text/javascript','.css':'text/css','.webp':'image/webp','.png':'image/png','.ttf':'font/ttf','.html':'text/html'})[path.extname(f)]||'application/octet-stream')
res.setHeader('Cache-Control','no-store')
fs.createReadStream(f).pipe(res)
}catch{res.writeHead(404);res.end()}
}).listen(4267,'127.0.0.1',()=>console.log('http://127.0.0.1:4267/'))
