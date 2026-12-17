const fs=require('fs'),zlib=require('zlib')
const keys=fs.readdirSync('maps/vector').map(n=>n.split('.')[0])
let result
const worker=new Function('postMessage',fs.readFileSync('js/vector-worker.js','utf8')+
  ';return {decode,pack,foliage,selectPlants}')(({selection})=>result=selection)
for(const key of keys){
  const [x,y]=key.split('-').map(Number)
  let bytes=fs.readFileSync('maps/vector/'+key+'.pbf')
  if(bytes[0]===31)bytes=zlib.gunzipSync(bytes)
  worker.foliage.set(key,worker.pack(worker.decode(new Uint8Array(bytes),x,y),x,y).plants)
}
function baseline(x){
  const q=[]
  for(const p of worker.foliage.values()){
    for(let i=0;i<p.length;i+=4){
      const d=(p[i]-x)**2+p[i+1]**2
      if(d<90000&&(d<31500||p[i+3]>.54))q.push({p,i,d})
    }
  }
  q.sort((a,b)=>a.d-b.d)
  return Math.min(480,q.length)
}
function measure(fn){
  const samples=[]
  let count=0
  for(let i=-40;i<300;i++){
    const start=performance.now()
    count+=fn(i*3)
    if(i>=0)samples.push(performance.now()-start)
  }
  samples.sort((a,b)=>a-b)
  return {median:samples[150],p95:samples[284],count}
}
console.log('main baseline',measure(baseline))
console.log('worker kernel',measure(x=>{
  worker.selectPlants({keys,x,y:0,vx:80,vy:0,range:300})
  if(result.length>2400||!result.every(Number.isFinite))throw Error('invalid selection')
  return result.length/5
}))
