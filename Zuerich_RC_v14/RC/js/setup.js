// User ceilings and effective values stay separate, so adaptive changes never overwrite preferences.
const schema={
 Grafik:[
 ['scale','Auflösung',65,100,5,100,'%'],['lod','LOD',1,4,1,3],['texture','Dachtexturen',1,4,1,3],
 ['shadow','Schatten',0,3,1,0],['ssr','Wasserreflexionen',0,1,1,0],['ao','Umgebungsverdeckung',0,1,1,0],['particles','Abgaspartikel',0,3,1,2],['blur','Randunschärfe',0,100,5,20,'%']],
 Welt:[['density','Woodland density',0,100,5,90,'%'],['pre','Stadt vollständig vorladen',0,1,1,0],['range','Gesamtsicht',1000,12000,500,6000,' m'],['land','Gelände',1000,10000,500,5000,' m'],['houses','Gebäude',500,6000,250,2500,' m'],['clouds','Wolken',0,3,1,1],['green','Bodenbewuchs',0,600,50,300,' m'],['sky','Wolkensicht',1000,12000,500,8000,' m'],['cover','Bewölkung',0,100,5,55,'%'],['cycle','Automatic time ×40',0,1,1,0]],
 Steuerung:[['gain','Steuerausschlag',40,100,5,100,'%'],['pitchInvert','Höhenruder umkehren',0,1,1,0],['mouse','Mausempfindlichkeit',20,150,5,100,'%'],['invert','Blick Y umkehren',0,1,1,0]],
 Audio:[['engineVol','Engine',0,100,1,85,'%'],['windVol','Wind',0,100,1,85,'%'],['envVol','Environment',0,100,1,65,'%']],
 Klima:[['rain','Rain',0,100,1,0,'%'],['season','Season · auto / spring / summer / autumn / winter',0,4,1,2]],
 View:[['view','View · cabin / chase / orbit / wing',0,3,1,0],['eyeX','Seat offset',-25,25,1,0,' cm'],['eyeZ','Seat height',-12,20,1,0,' cm'],['damping','Camera damping',1,10,1,5],['orbitGain','Orbit sensitivity',20,180,5,100,'%'],['comfort','Reduced motion',0,1,1,0]],
 Cinema:[['grade','Film mix',0,100,1,52,'%'],['exposure','Exposure',-100,100,5,0],['contrast','Contrast',60,140,5,100,'%'],['saturation','Saturation',0,160,5,100,'%'],['vignette','Edge falloff',0,100,5,12,'%'],['grain','Grain',0,100,5,0,'%'],['post','Atmosphere pass',0,1,1,1]],
 Instruments:[['hudMode','Standard / Technical / Minimal / Cinema',0,3,1,0],['uiScale','Interface size',75,130,5,100,'%'],['highContrast','High contrast',0,1,1,0],['ivory','Light instruments',0,1,1,0],['gauges','Dials',0,1,1,1]],
 Kamera:[['motion','Kopfbewegung',0,150,5,85,'%'],['fov','Cockpit-Blickwinkel',75,110,1,95,'°'],['follow','Kameraabstand',80,140,5,100,'%']],
 Leistung:[['auto','Automatik',0,1,1,1],['fps','FPS-Limit',30,120,5,60],['stats','Messfenster',0,1,1,0]]
};
const defaults=Object.fromEntries(Object.values(schema).flat().map(a=>[a[0],a[5]]));
var cfg={...defaults},locks={},quality=1,tab='Grafik';
try{const raw=localStorage.rc13||decodeURIComponent(document.cookie.split('; ').find(t=>t.startsWith('zrc13='))?.slice(6)||'{}');
 const data=JSON.parse(raw);
 for(let [k,,a,b] of Object.values(schema).flat()){
 const n=data.cfg?.[k];if(Number.isFinite(n))cfg[k]=clamp(n,a,b);
 locks[k]=data.locks?.[k]===true;
 }}catch{}
const drawer=$('drawer'), adaptive=['ao','ssr','blur','scale','lod','particles','shadow','clouds','houses','sky','land','green','texture'];
function effective(key){
 let n=cfg[key];
 if(!cfg.auto||locks[key]||!adaptive.includes(key))return n;
 if(key==='scale')return Math.min(n, [78,80,84,88,92,96,100][Math.round(quality*6)]);
 if(key==='blur')return Math.round(n*quality);
 if(key==='ao'||key==='ssr')return quality>.8?n:0;
 if(['houses','sky','land','green'].includes(key))return Math.round(n*(.55+.45*quality));
 return Math.max(key==='texture'||key==='lod'?1:0,n-Math.round((1-quality)*2));
}
function applySetup(){
 if(typeof applyInstruments==='function')applyInstruments();
 atmosphere.enabled=!!cfg.post;
 const target=nativeScale()*effective('scale')/100;
 if(!photo&&Math.abs(target-v.resolutionScale)>.002){v.resolutionScale=target; dirty=true}
 const lod=effective('lod'),shadow=effective('shadow');
 g.maximumScreenSpaceError=6-lod;
 if(buildings)buildings.maximumScreenSpaceError=[0,40,26,16,10][lod];
 if(roofShader)roofShader.setUniform('texLevel',effective('texture'));
 v.shadows=!!shadow;s.shadowMap.softShadows=true;s.shadowMap.size=256*2**shadow;
 g.shadows=shadow?C.ShadowMode.ENABLED:C.ShadowMode.DISABLED;
 for(let m of [city,outer,buildings])if(m)m.shadows=shadow?C.ShadowMode.RECEIVE_ONLY:C.ShadowMode.DISABLED;
 s.postProcessStages.ambientOcclusion.enabled=!!effective('ao');
 blockTime=0;
 if(!drawer.hidden)for(let a of schema[tab]){
 const [k,,lo,hi,,,unit]=a,n=effective(k);
 $('val'+k).textContent=hi===1?(n?'Ein':'Aus'):n+(unit||'')+(n===cfg[k]?'':' / '+cfg[k]);
 }
}
function save(){
 try{localStorage.rc13=JSON.stringify({cfg,locks});
 if(location.hostname==='127.0.0.1')document.cookie='zrc13='+encodeURIComponent(localStorage.rc13)+'; Max-Age=2592000; Path=/; SameSite=Strict' }catch{}
 applySetup();wake()
}
function renderTab(){
 $('tabs').replaceChildren();$('rows').replaceChildren();
 for(let t in schema){
 let b=document.createElement('button');b.textContent=t;b.className=t===tab?'active':'';
 b.onclick=()=>{tab=t;renderTab()};$('tabs').append(b)}
 for(let [k,title,min,max,step] of schema[tab]){
 let row=document.createElement('div');
 row.innerHTML='<b>'+title+'</b><output id="val'+k+'"></output><input aria-label="'+title+'" type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+cfg[k]+'">'+(adaptive.includes(k)?'<label><input type="checkbox" '+(locks[k]?'checked':'')+'>Fix</label>':'');
 let [slider,lock]=row.querySelectorAll('input');
 slider.oninput=()=>{$("preset").value="Custom";cfg[k]=+slider.value;if(k==='stats')$('meter').hidden=!(meterEnabled=!!cfg.stats);save()};
 if(lock)lock.onchange=()=>{locks[k]=lock.checked;save()};
 $('rows').append(row)}
 applySetup()
}
$('setup').onclick=()=>{drawer.hidden=false;keys={};renderTab()};
$('done').onclick=()=>{drawer.hidden=true;last=performance.now();wake()};
$('defaults').onclick=()=>{$("preset").value="Custom";cfg={...defaults};locks={};quality=1;meterEnabled=false;$('meter').hidden=true;renderTab();save()};
addEventListener('keydown',e=>{if(!drawer.hidden){e.stopImmediatePropagation();if(e.code==='Escape')$('done').click()}},true);
const gl=s.context._gl,timer=gl.getExtension('EXT_disjoint_timer_query_webgl2');
var gpuQuery=null,gpuMs=0,cpuMs=0,sampleCount=0;
function renderTimed(){
 const start=performance.now();
 if(gpuQuery&&gl.getQueryParameter(gpuQuery,gl.QUERY_RESULT_AVAILABLE)){
 if(!gl.getParameter(timer.GPU_DISJOINT_EXT))gpuMs=gl.getQueryParameter(gpuQuery,gl.QUERY_RESULT)/1e6;
 gl.deleteQuery(gpuQuery);gpuQuery=null}
 const measure=timer&&!gpuQuery&&++sampleCount%24===0&&!gl.getQuery(timer.TIME_ELAPSED_EXT,gl.CURRENT_QUERY);
 if(measure){gpuQuery=gl.createQuery();gl.beginQuery(timer.TIME_ELAPSED_EXT,gpuQuery)}
 try{v.render()}finally{if(measure)gl.endQuery(timer.TIME_ELAPSED_EXT)}
 cpuMs+=.1*(performance.now()-start-cpuMs)
}
function metrics(){
 return 'Render CPU '+cpuMs.toFixed(1)+' ms · GPU '+(gpuMs?gpuMs.toFixed(1)+' ms':'n/a')+' · JS '+(performance.memory?Math.round(performance.memory.usedJSHeapSize/1048576)+' MB':'n/a')
}
setInterval(()=>{if(!drawer.hidden)$('readings').textContent=$('fps').textContent+'   /   '+s.canvas.width+' × '+s.canvas.height+'   /   '+(local?'Stadt':'Kanton')+'\n'+metrics()+'\n3D-Tiles '+Math.round((buildings?.totalMemoryUsageInBytes||0)/1048576)+' MB'},500)
$("preset").onchange = function () {
  const i = this.selectedIndex - 1;
  if (i < 0) return;
  const profiles = {
    scale:[65,80,95,100], lod:[1,2,3,4], texture:[1,2,3,4],
    shadow:[0,0,1,3], particles:[0,1,2,3], clouds:[0,1,2,3],
    blur:[0,10,20,30], ssr:[0,0,0,1], ao:[0,0,0,1],
    green:[100,200,350,600], houses:[1000,1750,3000,5000],
    land:[2500,4000,5500,9000], sky:[3500,5000,8000,12000]
  };
  for (const [key, values] of Object.entries(profiles))
    if (!locks[key]) cfg[key] = values[i];
  quality = 1;
  renderTab();
  save();
};
