const fs=require('fs'),grids=[]
const worker=new Function("postMessage",fs.readFileSync("js/ground-worker.js","utf8")+";return onmessage")(d=>grids.push(d))
for(const n of ['City','Center']){let b=fs.readFileSync('maps/'+n+'.glb');worker({data:b.buffer.slice(b.byteOffset,b.byteOffset+b.length)})}
const floor=new Function("grids",fs.readFileSync("js/ground.js","utf8").split("function floorAt")[1].split("const terrainPoint")[0].replace(/^/,'return function floorAt'))(grids)
function at(x,y){return 450+floor(x-.013992*y,-y-.013992*x)+(x*x+y*y)/12740000}
let res=[]
for(let x=-1890;x<1550;x+=10)for(let y=350;y<2190;y+=10){
 const a=at(x,y);if(!isFinite(a)||a<455)continue
 let hi=a,lo=a
 outer:for(let dy=8;dy>=-140;dy-=4)for(let dx=-8;dx<=8;dx+=4){
 let h=at(x+dx,y+dy);hi=Math.max(hi,h);lo=Math.min(lo,h);if(hi-lo>1)break outer
 }
 if(hi-lo<1)res.push([hi-lo,x,y,lo,hi,8.53515959536+x/75518,47.38333417+y/111186])
}
console.log(res.sort((a,b)=>a[0]-b[0]).slice(0,3))
