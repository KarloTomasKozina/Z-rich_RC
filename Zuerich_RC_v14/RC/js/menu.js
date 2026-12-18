document.body.classList.add('home');
const rail=document.querySelector('header .row'),card=$('card'),canvas=s.canvas;
function action(id,label,handler,parent=rail){
 const b=document.createElement('button');b.id=id;b.textContent=label;b.onclick=handler;parent.append(b);return b
}
rail.prepend($('fleet'));
$('wheels').onclick=toggleGear;
$('fleet').textContent='Aircraft';$('search').textContent='Regions';$('setup').textContent='Settings';
const options=document.createElement('dialog');
document.body.append(options);
const content=document.createElement('div');options.append(content);
action('backMenu','Back',()=>options.close(),options);
function panel(title){
 content.replaceChildren();
 const h=document.createElement('h2');h.textContent=title;content.append(h);
 options.showModal()
}
let bindings={};
try{
 const saved=JSON.parse(localStorage.getItem('rcKeys')||'{}');
 for(const [key,value] of Object.entries(saved))if(typeof value==='string')bindings[key]=value
}catch{}
let assist=false,rate=0,hour=18,automatic=false;
action('weatherMenu','Weather',()=>{
 panel('Weather');
 content.insertAdjacentHTML('beforeend',`<label>Cloud cover <input id="cloudDial" type="range" value="${cfg.cover}"></label>
 <label>Rain <input id="rainDial" type="range"></label>
 <label>Season <select id="seasonDial"><option>Automatic</option><option>Spring</option><option>Summer</option><option>Autumn</option><option>Winter</option></select></label>
 <label>Automatic clouds <input type="checkbox" id="autoCloud"></label>
 <label>UTC <input type="range" id="timeDial" max="23.99" step=".01" value="${hour}"></label>
 <label>Time × <input type="number" id="rateDial" min="0" max="3600" value="${rate}"></label>`);
 $('seasonDial').selectedIndex=cfg.season;
 $('seasonDial').onchange=e=>cfg.season=e.target.selectedIndex;
 $('rainDial').value=cfg.rain;
 $('rainDial').oninput=e=>cfg.rain=+e.target.value;
 $('cloudDial').oninput=e=>cfg.cover=+e.target.value;
 $('autoCloud').checked=automatic;$('autoCloud').onchange=e=>automatic=e.target.checked;
 $('timeDial').oninput=e=>setHour(+e.target.value);
 $('rateDial').oninput=e=>{cfg.cycle=0;rate=clamp(+e.target.value,0,3600)};
 for(const [title,speed] of [['Hold',0],['Real time',1],['Fast',120]]){
   action('rate'+speed,title,()=>{cfg.cycle=0;rate=speed;$('rateDial').value=speed},content)
 }
 action('sunset','Hold sunset',()=>{rate=0;cfg.cycle=0;setHour(19);$('rateDial').value=0;$('timeDial').value=19},content)
});
function setHour(h){
 hour=h%24;const phase=hour<4||hour>=20?3:hour<8?2:hour>=16?1:0;
 if(day!==phase){day=phase;sun()}
 C.JulianDate.addSeconds(midnight,hour*3600,v.clock.currentTime)
}
const midnight=C.JulianDate.fromIso8601('2026-06-20T00:00:00Z');
options.addEventListener('close',()=>{
 try{localStorage.setItem('rcFlight',JSON.stringify({assist,rate,hour,automatic}))}catch{}
 save()
});
try{
 const saved=JSON.parse(localStorage.getItem('rcFlight')||'{}');
 assist=saved.assist===true;automatic=saved.automatic===true;
 if(Number.isFinite(saved.rate))rate=clamp(saved.rate,0,3600);
 if(Number.isFinite(saved.hour))setHour(clamp(saved.hour,0,23.99))
}catch{}
const actions=['KeyW','KeyS','KeyA','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyB','KeyG','KeyC','KeyQ','KeyE','KeyX','KeyL','KeyF','KeyP','KeyN'];
action('keysMenu','Controls',()=>{
 panel('Controls');
 action('assist',assist?'Level assist on':'Level assist off',e=>{assist=!assist;e.target.textContent=assist?'Level assist on':'Level assist off'},content)
 for(const key of actions){
 action('bind'+key,key+' → '+(bindings[key]||key),e=>{
 const b=e.target;b.textContent='Press a key';
 b.onkeydown=ev=>{
 ev.stopPropagation();ev.preventDefault();
 if(!['Escape','KeyI','KeyM','KeyK','KeyV','KeyH','Tab'].includes(ev.code)){
 const other=actions.find(k=>(bindings[k]||k)===ev.code);
 if(other&&other!==key){
   bindings[other]=bindings[key]||key;
   $('bind'+other).textContent=other+' → '+bindings[other]
 }
 bindings[key]=ev.code;try{localStorage.setItem('rcKeys',JSON.stringify(bindings))}catch{}
 }
 b.onkeydown=null;b.textContent=key+' → '+(bindings[key]||key)
 }
 },content)
 }
});
action('helpMenu','Help',()=>{
 panel('Flight controls');
 content.append(card.querySelector('p').cloneNode(true));
 content.insertAdjacentHTML('beforeend','<p>W · Roll out<br>↑ · Lift above 76 km/h<br>1–4 · Cockpit / Chase / Orbit / Wing<br>Drag · Look around · V · Centre<br>G · Wheels &nbsp; P · Pause<br>Gamepad · Left stick, triggers, A gear, B brake, Y camera, Start fly/pause</p>')
});
action('returnHome','Hangar',()=>{
 setViewMode(1);wingMix=orbitPitch=targetGlance=glance=0;fpv=false;camBlend=0;lookX=lookY=pan=tilt=0;inspect=1;document.body.classList.add('home');warp(apronSpot);syncMenu()
},card);
function syncMenu(){
 $('contextTitle').textContent=document.body.classList.contains('home')?'FLIGHT DECK':'PAUSED'
 $('go').textContent=document.body.classList.contains('home')?'Fly  ↗':'Resume  ↗'
}
syncMenu();
$('go').disabled=true;
let prevGear=false,prevStart=false,prevView=false;
const readyToFly=()=>!!plane?.ready&&hangarShell.ready&&wheels.ready;
function padActions(pad){
 const start=!!pad?.buttons[9]?.pressed,view=!!pad?.buttons[3]?.pressed;
 if(drawer.hidden&&$('finder').hidden&&!document.querySelector('dialog[open]')){
   if(start&&!prevStart&&readyToFly()){startAudio();play(!run)}
   if(view&&!prevView&&run)$('cam').click()
 }
 prevStart=start;prevView=view
}
function toggleGear(){if(run&&!rolling)gearTarget=1-gearTarget}
function pollPilot(dt){
 const pad=navigator.getGamepads?.()?.[0];
 if(pad&&!run)navigatePad(pad);
 if(pad||prevStart||prevView)padActions(pad);
 $('go').disabled=$('fleet').disabled=!readyToFly();
 if(!run||!drawer.hidden||photo)return;
 
 if(rate&&!cfg.cycle)setHour(hour+dt*rate/3600);
 if(automatic)cfg.cover=48+42*Math.sin(elapsed*.017);

 if(pad&&Math.abs(pad.axes[2])>.13){
   if(fpv)lookX=pad.axes[2]*1.8;
   else targetGlance=-pad.axes[2]*2.6
 }
 if(pad){
 const dead=v=>Math.abs(v)>.14?v:0;
 keys.rollL=pad.buttons[4]?.pressed;keys.rollR=pad.buttons[5]?.pressed;
 keys.padBrake=pad.buttons[1]?.pressed;
 x=dead(pad.axes[0]);y=-dead(pad.axes[1]);
 keys.plus=pad.buttons[7]?.pressed;keys.minus=pad.buttons[6]?.pressed;
 if(pad.buttons[0]?.pressed&&!prevGear)toggleGear();
 prevGear=pad.buttons[0]?.pressed
 }
 if(assist&&!rolling&&!K('ArrowLeft')&&!K('ArrowRight'))rotate(Y,axes()[0].z*dt)
}
addEventListener('gamepaddisconnected',()=>{x=y=0;keys={};prevGear=false});
const pilotDown=onkeydown;
function mapped(code){return Object.keys(bindings).find(k=>bindings[k]===code)||(bindings[code]?'':code)}
onkeydown=e=>{
 if(document.querySelector('dialog[open]')||!drawer.hidden||!$('finder').hidden){
 if(e.code==='Escape'&&!drawer.hidden)$('done').click();
 if(!$('finder').hidden)pilotDown(e);
 return
 }
 if(document.body.classList.contains('home')||!plane?.ready)return;
 const code=mapped(e.code);
 if(code==='KeyV')targetGlance=orbitTilt=0;
 if(code==='Escape'&&!e.repeat)return play(!run);
 if(code==='KeyG'&&!e.repeat)toggleGear();
 pilotDown({code,repeat:e.repeat,preventDefault:()=>e.preventDefault()})
}
onkeyup=e=>keys[mapped(e.code)]=0;
canvas.addEventListener('pointermove',e=>{
 if(run&&!fpv&&drawer.hidden&&(e.buttons===1||document.pointerLockElement===canvas)){
   targetGlance-=e.movementX*.00008*cfg.orbitGain;
   orbitTilt=clamp(orbitTilt+e.movementY*.00006*cfg.orbitGain,rolling?0:-1,1.12)
 }
 if(!run&&inspect&&e.buttons===1){
 orbit=Math.atan2(Math.sin(orbit+e.movementX*.00009*cfg.orbitGain),Math.cos(orbit+e.movementX*.00009*cfg.orbitGain));
 elevation=clamp(elevation+e.movementY*.008,-.1,2);wake()
 }
});
canvas.addEventListener('wheel',e=>{if(!run&&inspect){zoom=clamp(zoom+e.deltaY*.002,1.7,4.5);wake()}});
