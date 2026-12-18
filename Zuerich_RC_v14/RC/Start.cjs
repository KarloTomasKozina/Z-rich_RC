// Fixed origin keeps the browser's aircraft library across launches.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const host = '127.0.0.1:48165';
const types = {
  '.md':'text/markdown; charset=utf-8', '.pbf':'application/octet-stream',
  '.html':'text/html; charset=utf-8', '.js':'text/javascript', '.css':'text/css',
  '.json':'application/json', '.wasm':'application/wasm', '.glb':'model/gltf-binary',
  '.png':'image/png', '.jpg':'image/jpeg', '.webp':'image/webp', '.svg':'image/svg+xml'
};
http.createServer((req,res)=>{
  if(req.headers.host!==host || !['GET','HEAD'].includes(req.method))
    return res.writeHead(403).end();
  try {
    const file=decodeURIComponent(new URL(req.url,'http://'+host).pathname.slice(1))||'index.html';
    if(file.includes(':')) throw Error();
    const target=fs.realpathSync(path.resolve(__dirname,file));
    if(!target.startsWith(__dirname+path.sep)) throw Error();
    const stat=fs.statSync(target);
    if(!stat.isFile()) throw Error();
    const stamp='W/"'+stat.size+'-'+Math.trunc(stat.mtimeMs)+'"';
    res.setHeader('ETag',stamp);
    res.setHeader('Cache-Control','private, no-cache');
    res.setHeader('X-Content-Type-Options','nosniff');
    if(req.headers['if-none-match']===stamp)return res.writeHead(304).end();
    res.writeHead(200,{'Content-Type':types[path.extname(file).toLowerCase()]||'application/octet-stream',
      'Content-Length':stat.size});
    if(req.method==='HEAD')return res.end();
    fs.createReadStream(target).on('error',()=>res.destroy()).pipe(res);
  }catch{res.writeHead(404).end()}
}).listen(48165,'127.0.0.1',()=>console.log('http://'+host+'/'));
