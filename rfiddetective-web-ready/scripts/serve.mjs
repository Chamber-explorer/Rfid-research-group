import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
const dir=resolve('out');
const port=Number(process.env.PORT || 3000);
const mime={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.mp4':'video/mp4','.woff2':'font/woff2','.xml':'application/xml','.txt':'text/plain; charset=utf-8','.json':'application/json'};
createServer(async(req,res)=>{
 try{
   const file=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
   const path=resolve(dir,file==='/'?'index.html':'.'+file);
   if(!path.startsWith(dir+sep))throw new Error();
   const body=await readFile(path);
   res.writeHead(200,{'Content-Type':mime[extname(path)]||'application/octet-stream','Content-Length':body.length});
   res.end(body);
 }catch{res.writeHead(404);res.end('Page unavailable')}
}).listen(port,'127.0.0.1',()=>console.log('Preview at http://127.0.0.1:'+port+'/'));
