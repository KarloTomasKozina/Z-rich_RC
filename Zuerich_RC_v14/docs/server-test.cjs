const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const root=path.resolve(__dirname,'../RC')
const source=fs.readFileSync(path.join(root,'Start.cjs'),'utf8').replaceAll('48165','48166')
const serve=new Function('require','__dirname',source.replace('http.createServer','return http.createServer'))(require,root)
serve.once('listening',async()=>{
 try{
 const url='http://127.0.0.1:48166/docs/Zuerich_RC_AIRCRAFT_CREATOR.md'
 const r=await fetch(url)
 assert.equal(r.status,200)
 assert.match(r.headers.get('content-type'),/^text\/markdown/)
 assert.equal(await r.text(),fs.readFileSync(path.join(root,'docs/Zuerich_RC_AIRCRAFT_CREATOR.md'),'utf8').replace(/^\uFEFF/,''))
 assert.equal((await fetch(url,{headers:{'if-none-match':r.headers.get('etag')}})).status,304)
 assert.equal((await fetch(url,{method:'POST'})).status,403)
 assert.equal((await fetch(new URL('/%2e%2e%2fdocs%2fchecklist.md',url))).status,404)
 console.log('200 Markdown, byte content, 304 validation, method rejection, path containment passed')
 }finally{serve.close()}
})
