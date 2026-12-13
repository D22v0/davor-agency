import http from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname } from 'node:path'
const port=Number(process.env.PORT||4173)
const types={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.jpg':'image/jpeg','.webp':'image/webp','.woff2':'font/woff2','.xml':'application/xml'}
http.createServer(async(req,res)=>{
  try {
    let path=new URL(req.url,'http://localhost').pathname.replace(/\/$/,'')||'/index'
    if(!/^\/[a-zA-Z0-9_./-]+$/.test(path)||path.includes('..')) throw Error()
    if(!extname(path)) path+='.html'
    const body=await readFile('dist'+path)
    res.writeHead(path==='/404.html'?404:200,{'Content-Type':types[extname(path)]||'text/plain'})
    res.end(body)
  } catch {
    res.writeHead(404,{'Content-Type':types['.html']})
    res.end(await readFile('dist/404.html').catch(()=>'404'))
  }
}).listen(port,'127.0.0.1',()=>console.log(`Local: http://127.0.0.1:${port}`))

