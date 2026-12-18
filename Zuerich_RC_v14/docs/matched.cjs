const {chromium}=require('playwright-core')
require('./original/Start.cjs')
;(async()=>{
const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
for(const port of [48167,48165]){
 const p=await b.newPage({viewport:{width:800,height:450}})
 p.on('pageerror',e=>console.error(e))
 await p.goto('http://127.0.0.1:'+port+'/')
 await p.waitForFunction(()=>typeof plane!=='undefined'&&plane?.ready&&loaded&&outer?.ready&&!document.getElementById('loading'),null,{timeout:180000})
 await p.evaluate(()=>{
 warp(spots[2]);if(typeof inspect!=='undefined')inspect=0;
 heading=15;resetPose();flightPosition.altitude=481;cfg.auto=0;cfg.scale=75;cfg.clouds=1;cfg.shadow=0;applySetup()
 document.getElementById('ui').style.display='none'
 })
 for(const phase of [0,1,3]){
 await p.evaluate(d=>{day=d;sun();elapsed=12;wake()},phase)
 await p.waitForTimeout(3300)
 console.log(port,phase,await p.evaluate(()=>[lon,lat,heading,flightPosition.altitude,s.canvas.width,s.canvas.height,cfg.cover,day,document.querySelector('.cesium-widget-errorPanel')?.innerText]))
 await p.screenshot({path:port+'-'+phase+'.jpg'})
 }
 console.log(port,await p.evaluate(()=>new Promise(resolve=>{
 let stamps=[],start=performance.now();
 const off=s.postRender.addEventListener(()=>{
 const now=performance.now();stamps.push(now-start);start=now;wake()
 if(stamps.length===22){off();resolve(stamps.slice(2).sort((a,b)=>a-b))}
 });wake()
 })))
 await p.close()
}
await b.close()
process.exit(0)
})()
