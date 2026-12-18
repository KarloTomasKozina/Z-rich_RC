const {chromium}=require('playwright-core');
(async()=>{
const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']}),p=await b.newPage({viewport:{width:960,height:540}});
p.on('pageerror',e=>console.log(e.message))
await p.goto('http://127.0.0.1:48165/');
await p.waitForFunction(()=>window.Cesium&&typeof plane!=='undefined'&&plane?.ready&&document.getElementById('go')&&!document.getElementById('loading'),null,{timeout:120000});
await p.waitForTimeout(500);
console.log((await p.locator('body').innerText()).slice(0,420))
await p.screenshot({path:process.argv[2]+'.jpg'})
await p.locator('#go').click({timeout:90000})
console.log(await p.evaluate(()=>[run,rolling,spd,ground,plane?.ready,inspect,grids.length]))
console.log(await p.evaluate(()=>[flightPosition.altitude,gear,wheels.show,wheels.ready,wheels.modelMatrix[12],modelScratch[12]]))
await p.keyboard.press('2')
await p.keyboard.press('i')
await p.waitForTimeout(550)
console.log('chase audio',await p.evaluate(()=>[audio.ac.state,audio.main.gain.value,audio.lp.frequency.value]))
await p.keyboard.press('m')
await p.waitForTimeout(650)
console.log('mute',await p.evaluate(()=>audio.main.gain.value))
await p.keyboard.press('m')
await p.keyboard.down('w')
await p.waitForFunction(()=>spd>32)
await p.keyboard.down('ArrowUp')
await p.waitForFunction(()=>!rolling)
await p.keyboard.up('ArrowUp')
await p.keyboard.press('g')
await p.waitForFunction(()=>gear===0||impact)
console.log(await p.evaluate(()=>[run,rolling,spd,ground,impact,inspect,flightPosition.altitude]))

await p.keyboard.up('w')
await p.keyboard.press('c')
await p.waitForFunction(()=>camBlend>.95)
await p.screenshot({path:process.argv[2]+'cockpit.jpg'})
console.log('cockpit audio',await p.evaluate(()=>[audio.main.gain.value,audio.lp.frequency.value]))
await p.keyboard.press('c')
await p.waitForFunction(()=>camBlend<.01)
await p.keyboard.press('p')
await p.waitForTimeout(650)
console.log('paused audio',await p.evaluate(()=>audio.main.gain.value))
await p.screenshot({path:process.argv[2]+'pause.jpg'})
await p.evaluate(()=>document.getElementById('returnHome').click())
console.log(await p.evaluate(()=>[run,rolling,gear,inspect,spd]))
await p.evaluate(()=>{cfg.rain=55;setHour(22);wake()})
await p.waitForTimeout(1800)
await p.screenshot({path:process.argv[2]+'night.jpg'})
if(await p.locator('.cesium-widget-errorPanel').count())throw Error(await p.locator('.cesium-widget-errorPanel').innerText())
console.log(await p.evaluate(()=>document.getElementById('meter').textContent))

const checks=await p.evaluate(()=>{
 const values=[]
 for(const hz of [30,60,120,144]){
   warp(apronSpot);play(true);
   for(let i=0;i<hz*4;i++){
     keys.KeyW=i>=hz;
     keys.ArrowUp=i>=3*hz&&i<3.2*hz;
     accumulator+=1/hz;
     while(accumulator>=1/120&&run){
       accumulator-=1/120;advance(1/120)
     }
   }
   values.push([hz,run,rolling,spd,flightPosition.altitude])
 }
 warp(apronSpot);play(true);
 rolling=false;spd=28;velocity=new V(0,-28,-1.4);vertical=-1.4;
 flightPosition.altitude=ground+.33;
 contact(ground,1/120);
 const landed=rolling&&!impact;
 keys.KeyB=1;
 for(let i=0;i<300;i++)advance(1/120);
 const stopped=spd===0&&!impact;
 keys.KeyB=0;keys.KeyW=1;
 for(let i=0;i<60;i++)advance(1/120);
 const rolled=spd>0&&rolling;
 warp(apronSpot);return {values,landed,stopped,rolled}
})
console.log(JSON.stringify(checks))
if(!checks.landed||!checks.stopped||!checks.rolled||checks.values.some(v=>!v[1]||v[2]))throw Error('Flight regression')
await b.close()
})().catch(e=>{console.error(e);process.exit(1)})



