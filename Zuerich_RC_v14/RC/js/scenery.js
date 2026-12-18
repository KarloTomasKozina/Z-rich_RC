const vectorTiles=new Map(),pendingTiles=new Set(),failedTiles=new Map();
const vectorLoader=new Worker('js/vector-worker.js');
let wanted=new Set(),lastWorld=-10,worldMode;
function worldUpdate(){
 const x=(lon/360+.5)*16384,y=(1-Math.asinh(Math.tan(lat*rad))/Math.PI)*8192;
 const next=new Set();
 const dx=velocity.x*3/1660,dy=-velocity.y*3/1660;
 for(let i=Math.floor(x-.46+Math.min(0,dx));i<=Math.floor(x+.46+Math.max(0,dx));i++)
 for(let j=Math.floor(y-.46+Math.min(0,dy));j<=Math.floor(y+.46+Math.max(0,dy));j++){
  const key=i+'-'+j;next.add(key);
  if(vectorTiles.has(key)||pendingTiles.has(key)||failedTiles.get(key)>performance.now())continue;
  const bundled=i>=8579&&i<=8581&&j>=5736&&j<=5737;
  if(!bundled&&local)continue;
  if(pendingTiles.size>=3)continue;
  pendingTiles.add(key);
  vectorLoader.postMessage({key,url:bundled?'../maps/vector/'+key+'.pbf':
   'https://vectortiles0.geo.admin.ch/tiles/ch.swisstopo.base.vt/v1.0.0/14/'+i+'/'+j+'.pbf'})
 }
 wanted=next;
 for(const [id,until] of failedTiles)if(until<performance.now())failedTiles.delete(id);
 for(const [key,t] of vectorTiles)if(!wanted.has(key)){
  if(t.mesh)s.primitives.remove(t.mesh);
  vectorTiles.delete(key);vectorLoader.postMessage({key,drop:true})
 }
 for(const t of vectorTiles.values()){
  if(t.mesh)t.mesh.show=!local;
  if(!local&&terrain&&!t.started&&(!t.retry||t.retry<performance.now()))buildRoads(t)
 }
}
vectorLoader.onmessage=({data:t})=>{
 if(t.selection){
  plantQueue=t.selection;plantIndex=0;selecting=false;
  for(let i=plantQueue.length/5;i<meadow.length;i++)meadow.get(i).show=false;
  return
 }
 pendingTiles.delete(t.key);
 if(t.error){failedTiles.set(t.key,performance.now()+30000);return}
 if(!wanted.has(t.key)){vectorLoader.postMessage({key:t.key,drop:true});return}
 t.grid=new Map();t.boxes=[];
 for(let i=0;i<t.cells.length;i+=3)t.grid.set(t.cells[i],i);
 t.bases=new Float32Array(t.walls.length/8).fill(NaN);
 indexTrees(t);delete t.trees;vectorTiles.set(t.key,t);
};
const widths={motorway:10,trunk:10,primary:10,secondary:8,tertiary:7,minor:5,rail:4,footway:2.6,path:2.4,service:4};
async function buildRoads(t){
 t.started=true;
 const points=[],routes=[],seen=new Set();
 for(const r of t.roads){
  const a=r.points[0],b=r.points.at(-1);
  const key=[a.join(),b.join()].sort().join(':');
  if(seen.has(key))continue;
  seen.add(key);
  const path=[C.Cartographic.fromDegrees(...a)];
  for(let i=1;i<r.points.length;i++){
   const [x,y]=r.points[i-1],[l,b]=r.points[i];
   const steps=Math.max(1,Math.ceil(Math.hypot((l-x)*75500,(b-y)*111150)/36));
   for(let j=1;j<=steps;j++)path.push(C.Cartographic.fromDegrees(x+(l-x)*j/steps,y+(b-y)*j/steps))
  }
  let len=0;
  for(let i=1;i<path.length;i++){
   len+=Math.hypot((path[i].longitude-path[i-1].longitude)*75500/rad,(path[i].latitude-path[i-1].latitude)*111150/rad);
   path[i].station=len
  }
  if(len<3)continue;
  path[0].station=0;
  points.push(...path);routes.push({path,len,w:widths[r.kind]||5,rail:r.kind==='rail'})
 }
 if(!points.length)return;
 try{
  await C.sampleTerrainMostDetailed(terrain,points);
  if(vectorTiles.get(t.key)!==t)return;
  const batch=[],boxes=[],boxGrid=new Map();
  function beam(a,b,w,thick,color,solid=true){
   const pos=V.midpoint(a,b,new V()),axis=V.subtract(b,a,new V()),length=V.magnitude(axis);
   if(length<.02)return;
   V.normalize(axis,axis);
   const side=V.normalize(V.cross(Math.abs(V.dot(pos,axis))>.9999*V.magnitude(pos)?V.UNIT_Z:pos,axis,new V()),new V()),up=V.cross(axis,side,new V());
   const rot=new C.Matrix3();
   [axis,side,up].forEach((col,i)=>C.Matrix3.setColumn(rot,i,col,rot));
   const frame=M.fromRotationTranslation(rot,pos);
   batch.push(new C.GeometryInstance({
    geometry:C.BoxGeometry.fromDimensions({dimensions:new V(length+.08,w,thick),vertexFormat:C.PerInstanceColorAppearance.VERTEX_FORMAT}),
    modelMatrix:frame,attributes:{color:C.ColorGeometryInstanceAttribute.fromColor(C.Color.fromCssColorString(color))}
   }));
   if(solid){
    const box={inv:M.inverseTransformation(frame,new M()),pos,half:[length*.5+.04,w*.5,thick*.5],radius:length*.5+w+4};
    const center=C.Cartographic.fromCartesian(pos);
    const x=(center.longitude/rad-8.535)*75500,y=(center.latitude/rad-47.383)*111150;
    const extent=box.radius*1.04;
    for(let i=Math.floor((x-extent)/64);i<=Math.floor((x+extent)/64);i++)
     for(let j=Math.floor((y-extent)/64);j<=Math.floor((y+extent)/64);j++){
      const key=i*65536+j;
      if(!boxGrid.has(key))boxGrid.set(key,[]);
      boxGrid.get(key).push(box)
     }
    boxes.push(box)
   }
  }
  for(const {path,len,w,rail} of routes){
   const start=path[0].height,end=path.at(-1).height;
   if(!Number.isFinite(start+end)||Math.abs(start-end)>len*.24)continue;
   let previous,lastSupport=0;
   for(let i=0;i<path.length;i++){
    const p=path[i],u=p.station/len;
    const z=start+(end-start)*u+.04+Math.min(1.4,len*.014)*4*u*(1-u);
    const at=V.fromRadians(p.longitude,p.latitude,z-.23);
    if(previous){
     beam(previous,at,w,.46,rail?'#575553':'#757778');
     const dir=V.subtract(at,previous,new V()),side=V.normalize(V.cross(at,dir,new V()),new V());
     for(const sign of [-1,1]){
      const edge=point=>V.add(V.add(point,V.multiplyByScalar(side,sign*(w/2-.1),new V()),new V()),V.multiplyByScalar(V.normalize(point,new V()),.64,new V()),new V());
      beam(edge(previous),edge(at),.17,.84,'#bbb9af')
     }
    }
    if(p.station-lastSupport>17&&len-p.station>9&&z-p.height>2.5){
     beam(V.fromRadians(p.longitude,p.latitude,p.height-.35),at,Math.min(2,w*.45),1.2,'#aaa8a1');
     lastSupport=p.station
    }
    previous=at
   }
  }
  if(!batch.length)return;
  t.mesh=s.primitives.add(new C.Primitive({geometryInstances:batch,appearance:new C.PerInstanceColorAppearance({translucent:false}),show:!local}));
  t.boxes=boxes;t.boxGrid=boxGrid
 }catch{t.started=false;t.retry=performance.now()+20000}
}
// One shared atlas, deterministic candidates and a bounded instance pool.
const meadow=s.primitives.add(new C.BillboardCollection({scene:s}));
function vegetationArt(type,near){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=near?96:24;
 const c=canvas.getContext('2d');c.scale(canvas.width/96,canvas.width/96);
 if(type===2){c.fillStyle='#584534';c.fillRect(44,45,7,51)}
 for(let i=0;i<(near?54:12);i++){
  const a=i*2.4,r=Math.sqrt((i*47%59)/59),x=48+30*r*Math.cos(a);
  const y=(type===2?39:64)+r*Math.sin(a)*(type===2?25:15);
  c.fillStyle=(type===2?['#294631','#3e5a33','#54703f','#78914a']:['#51602c','#637c3c','#8e994b','#a2ac58'])[Math.min(3,Math.max(0,Math.floor((82-y)/21+Math.sin(i))))];
  c.beginPath();
  if(!type){c.moveTo(x,96);c.lineTo(x+Math.sin(i)*14,y-13);c.lineTo(x+6,96)}
  else c.arc(x,y,near?9+i%5:15,0,Math.PI*2);
  c.fill()
 }
 return canvas
}
const art=Array.from({length:6},(_,i)=>vegetationArt(i>>1,i&1));
const grassLocation=new C.Cartographic(),grassPoint=new V(),grassLocal=new V();
let selecting=false,lastPlants=-10,plantQueue=[],plantIndex=0;
function plantsFrame(){
 const range=effective('green');
 meadow.show=range>0;
 if(!range)return;
 if(!selecting&&plantIndex>=plantQueue.length&&(elapsed-lastPlants>.45||worldMode!==local)){
  selecting=true;lastPlants=elapsed;
  vectorLoader.postMessage({keys:[...vectorTiles.keys()],x:(lon-8.535)*75500,y:(lat-47.383)*111150,
    vx:velocity.x,vy:velocity.y,range});
 }
 const until=performance.now()+.75;
 for(let j=0;j<20&&plantIndex<plantQueue.length&&performance.now()<until;j++){
  const i=plantIndex,slot=i/5,p=plantQueue,d=p[i+4],type=p[i+2];
  plantIndex+=5;
  const l=8.535+p[i]/75500,b=47.383+p[i+1]/111150;
  C.Cartographic.fromDegrees(l,b,0,grassLocation);
  let z;
  if(local){
   M.multiplyByPoint(inverseCity,V.fromDegrees(l,b,450,undefined,grassPoint),grassLocal);
   z=450+floorAt(grassLocal.x,-grassLocal.y)-grassLocal.z
  }else z=g.getHeight(grassLocation);
  const item=meadow.get(slot)||meadow.add({show:false,sizeInMeters:true,verticalOrigin:C.VerticalOrigin.BOTTOM});
  if(!Number.isFinite(z)||z<250){item.show=false;continue}
  const id=type*2+(d<150**2?1:0),height=[.8,2.2,10][type]*(.75+p[i+3]*.6);
  item.setImage('veg'+id,art[id]);item.width=height*(type===2?.58+p[i+3]*.48:1.7);item.height=height;
  item.position=V.fromDegrees(l,b,z-.1,undefined,grassPoint);
  if(item.distanceDisplayCondition?.far!==range){
   item.distanceDisplayCondition=new C.DistanceDisplayCondition(0,range);
   item.translucencyByDistance=new C.NearFarScalar(range*.72,1,range,0);
  }
  item.show=true
 }
}
const smoke=s.primitives.add(new C.PointPrimitiveCollection({blendOption:C.BlendOption.TRANSLUCENT}));
const embers=Array.from({length:21},()=>smoke.add({pixelSize:2,color:new C.Color(1,.64,.32,.52)}));
const spark=new V(),fixed=new V();
function sceneryFrame(center){
 if(elapsed-lastWorld>.5||worldMode!==local){worldUpdate();lastWorld=elapsed}
 trafficFrame(center);forestFrame();plantsFrame();worldMode=local;
 smoke.show=!!plume?.show&&effective('particles')>0&&!fpv;
 if(!smoke.show)return;
 const n=7*Math.min(effective('particles'),s.canvas.width<800?1:3);
 for(let i=0;i<embers.length;i++){
 const a=embers[i];a.show=i<n;if(!a.show)continue;
 const age=(elapsed*3.7+i*.618)%1,angle=i*12.32,r=.046+age*.056;
 V.fromElements(nozzle[12]+age*jetScale.x,Math.cos(angle)*r,Math.sin(angle)*r,spark);
 a.position=M.multiplyByPoint(modelScratch,spark,fixed);
 a.pixelSize=2.8-2.1*age;
 }}
// Reuse bridge polylines from the resident vector tiles. Share a bounded pool.
const traffic=[];
let trafficTime=0,streetLevel=0;
function vehicle(rail){
 const shapes=[],length=rail?12:3.8;
 box(shapes,0,0,.62,length,rail?2.3:1.7,.76,rail?'#275e97':'#ad4431');
 box(shapes,0,0,rail?1.63:1.24,rail?11.94:2.3,rail?2.22:1.48,rail?1.32:.55,'#293c46');
 box(shapes,0,0,rail?2.4:1.55,rail?12:2.35,rail?2.3:1.54,.15,'#d6d4ca');
 if(rail)for(let i=-5;i<=5;i+=2)box(shapes,i,0,1.66,.14,2.28,1.39,'#cccac4');
 for(const side of [-1,1]){
  box(shapes,length/2,side*.6,.64,.08,.3,.16,'#ffe7ad');
  box(shapes,-length/2,side*.6,.64,.08,.3,.16,'#ff3621')
 }
 return batch(shapes,field)
}
const roadPos=new V(),roadAxis=new V(),roadLeft=new V(),roadUp=new V(),roadRot=new C.Matrix3();
function trafficFrame(center){
 let count=0;
 streetLevel=0;
 if(run)trafficTime+=Math.min(.14,Math.max(0,elapsed-lastTraffic));
 lastTraffic=elapsed;
 for(const t of vectorTiles.values()){
  if(count>=6||!t.roads||effective('lod')<2)break;
  if(!t.lanes||t.localMode!==local){
   t.localMode=local;
   t.lanes=t.roads.filter(r=>r.points.length>1&&(r.kind==='rail'||widths[r.kind]>=7))
    .map(r=>{
     const rail=r.kind==='rail',points=[],stations=[];
     let length=0;
     for(const [l,b] of r.points){
      const p=V.fromDegrees(l,b,450);
      if(points.length)length+=V.distance(points.at(-1),p);
      points.push(p);stations.push(length)
     }
     return {rail,points,stations,length}
    }).filter(r=>r.length>45)
  }
  for(const {rail,points,stations,length} of t.lanes){
   if(count>=6)break;
   if(!local||grids.length<2||V.distance(center,points[0])>650)continue;
   const d=(trafficTime*(rail?8:11)+length*.37)%(length+45);
   if(d>=length)continue;
   const i=stations.findIndex(x=>x>d);
   if(i<1)continue;
   V.lerp(points[i-1],points[i],(d-stations[i-1])/(stations[i]-stations[i-1]),roadPos);
   M.multiplyByPoint(inverseCity,roadPos,roadUp);
   const height=floorAt(roadUp.x,-roadUp.y,40);
   if(!Number.isFinite(height))continue;
   roadUp.z=height;
   M.multiplyByPoint(matrix,roadUp,roadPos);
   V.normalize(roadPos,roadUp);
   V.subtract(points[i],points[i-1],roadAxis);
   V.normalize(V.cross(roadUp,roadAxis,roadLeft),roadLeft);
   V.cross(roadLeft,roadUp,roadAxis);
   C.Matrix3.setColumn(roadRot,0,roadAxis,roadRot);
   C.Matrix3.setColumn(roadRot,1,roadLeft,roadRot);
   C.Matrix3.setColumn(roadRot,2,roadUp,roadRot);
   const slot=traffic[count]??={};
   if(slot.active)slot.active.show=false;
   const car=slot[rail?'rail':'car']??=vehicle(rail);
   slot.active=car;car.show=true;
   M.fromRotationTranslation(roadRot,roadPos,car.modelMatrix);
   streetLevel=Math.max(streetLevel,Math.exp(-V.distance(center,roadPos)/52));
   count++
  }
 }
 for(let i=count;i<traffic.length;i++)traffic[i].active.show=false
}
let lastTraffic=0;
