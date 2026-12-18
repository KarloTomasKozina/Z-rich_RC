const {chromium}=require('playwright-core'),fs=require('fs')
const name=process.argv[2],url='http://127.0.0.1:48165/'
;(async()=>{
const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
const p=await b.newPage({viewport:{width:960,height:540}})
p.on('pageerror',e=>console.error(e.message))
const c=await p.context().newCDPSession(p)
await c.send('Tracing.start',{categories:'devtools.timeline,v8,blink.user_timing',transferMode:'ReturnAsStream'})
await p.goto(url)
await p.waitForFunction(()=>typeof plane!=='undefined'&&plane?.ready&&loaded&&outer?.ready&&!document.getElementById('loading'),null,{timeout:240000})
console.log(await p.evaluate(()=>{
 const gl=s.canvas.getContext('webgl2'),ext=gl.getExtension('WEBGL_debug_renderer_info')
 return [C.VERSION,performance.now(),gl.getParameter(ext.UNMASKED_RENDERER_WEBGL),document.querySelectorAll('#map canvas').length,location.href,spot,cfg.scale]
}))
await p.screenshot({path:name+'-home.jpg'})
await p.evaluate(()=>{cfg.view=1;cfg.auto=0;cfg.scale=100;cfg.fps=60;cfg.clouds=1;cfg.shadow=0;applySetup();play(true);fpv=false;inspect=0;window.samples=[];window.startSample=()=>new Promise(res=>{
 const frames=[],begin=performance.now();let last=begin
 const off=s.postRender.addEventListener(()=>{
 let now=performance.now();if(now-begin>1800)frames.push(now-last);last=now
 if(now-begin>1800+window.duration){off();let n=frames.length;frames.sort((a,b)=>a-b)
 const slow=frames.slice(-Math.ceil(n*.01)),q=x=>+frames[Math.floor(n*x)].toFixed(2)
 res({n,median:q(.5),p95:q(.95),p99:q(.99),low:1000*slow.length/slow.reduce((a,b)=>a+b),stalls:frames.filter(x=>x>50).length,miss:frames.filter(x=>x>25).length,cpuMs,gpuMs,heap:performance.memory.usedJSHeapSize,trees:woods.size,texels:residentPixels,draw:s.frameState.commandList.length,pixels:[s.canvas.width,s.canvas.height],pending:pendingTiles.size})}
 })})})
for(const mode of ['full','half','noPost','noCity','noPlants','restore','city','weather','turn','return']){
 await p.evaluate(([mode,d])=>{
 window.duration=d
 if(mode==='half'){cfg.scale=65;applySetup()}
 if(mode==='noPost'){cfg.scale=100;applySetup();atmosphere.enabled=false}
 if(mode==='noCity'){city.show=outer.show=false}
 if(mode==='noPlants'){cfg.green=0;meadow.show=false}
 if(mode==='restore'){cfg.green=300;city.show=outer.show=meadow.show=atmosphere.enabled=true}
 if(mode==='city'){lon=8.541;lat=47.3669;flightPosition.altitude=518;heading=15;resetPose();rolling=false;run=false;window.keep=s.postRender.addEventListener(()=>wake())}
 if(mode==='weather'){cfg.rain=55;cfg.clouds=3}
 if(mode==='turn'){window.spin=s.preUpdate.addEventListener(()=>{heading=(performance.now()/30)%360;resetPose()})}
 if(mode==='return'){spin();cfg.rain=0;cfg.clouds=1;document.getElementById('returnHome').click()}
 },[mode,['full','city','weather','turn','return'].includes(mode)?60000:4000])
 console.log(mode,JSON.stringify(await p.evaluate(()=>startSample())))
 if(mode==='full'){
 const done=new Promise(r=>c.once('Tracing.tracingComplete',r));await c.send('Tracing.end');const {stream}=await done
 const file=fs.openSync(name+'.trace.json','w')
 for(;;){const a=await c.send('IO.read',{handle:stream});fs.writeSync(file,a.data);if(a.eof)break}fs.closeSync(file)
 }
 if(['city','weather','return'].includes(mode))await p.screenshot({path:name+'-'+mode+'.jpg'})
}
console.log(await p.evaluate(()=>performance.getEntriesByType('resource').reduce((a,r)=>[a[0]+r.transferSize,a[1]+(!r.transferSize),a[2]+1],[0,0,0])))
}finally{await b.close()}
})()
