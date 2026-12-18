// Read just the protobuf fields used by swissBase vector tiles.
const utf=new TextDecoder();
function uint(b){
 let n=0,f=1;
 while(b.i<b.length){const x=b[b.i++];n+=(x&127)*f;if(x<128)return n;f*=128}
 throw Error("Incomplete varint")
}
function fields(b,visit){
 b.i=0;
 while(b.i<b.length){
  const k=uint(b),wire=k&7;let value;
  if(wire===2){const n=uint(b);value=b.subarray(b.i,b.i+n);b.i+=n}
  else if(!wire)value=uint(b);
  else if(wire===1||wire===5){
   const view=new DataView(b.buffer,b.byteOffset+b.i);
   value=wire===1?view.getFloat64(0,true):view.getFloat32(0,true);b.i+=wire===1?8:4
  }else throw Error('Unknown wire type');
  visit(k>>3,value)
 }
}
const signed=x=>(x>>>1)^-(x&1);
function decode(bytes,x,y){
 const out={roads:[],houses:[],zones:[]};
 fields(bytes,(tag,layer)=>{
  if(tag!==3)return;
  let name,size=4096;const keys=[],values=[],features=[];
  fields(layer,(k,d)=>{
   if(k===1)name=utf.decode(d);
   if(k===5)size=d;
   if(k===2)features.push(d);
   if(k===3)keys.push(utf.decode(d));
   if(k===4)fields(d,(t,v)=>values.push(t===1?utf.decode(v):t===6?signed(v):v))
  });
  if(!['transportation','building','landcover','landuse'].includes(name))return;
  for(const f of features){
   let tags={},geom;
   fields(f,(k,d)=>{
    if(k===2){d.i=0;while(d.i<d.length)tags[keys[uint(d)]]=values[uint(d)]}
    if(k===4)geom=d
   });
   const road=name==='transportation',house=name==='building';
   if(!geom||road&&tags.brunnel!=='bridge')continue;
   let a=0,b=0,path;geom.i=0;
   const paths=[];
   while(geom.i<geom.length){
    const cmd=uint(geom),type=cmd&7;
    if(type===7)continue;
    if(type!==1&&type!==2)throw Error('Geometry');
    for(let i=0;i<(cmd>>>3);i++){
     if(type===1){path=[];paths.push(path)}
     a+=signed(uint(geom));b+=signed(uint(geom));
     path.push([((x+a/size)/16384-.5)*360,Math.atan(Math.sinh(Math.PI*(1-(y+b/size)/8192)))*180/Math.PI])
    }
   }
   for(const points of paths){
    if(points.length<(road?2:3))continue;
    if(road)out.roads.push({points,kind:tags.class,sub:tags.subclass,layer:+tags.layer||0});
    else if(house)out.houses.push({points,height:+tags.render_height||9,min:+tags.render_min_height||0});
    else out.zones.push({points,kind:tags.class,sub:tags.subclass})
   }
  }
 });
 return out
}
// Shared metric projection for the short-range spatial hash.
function pack(d,x,y){
 const bins=new Map(),verts=[],walls=[],plants=[];
 const project=([l,b])=>[(l-8.535)*75500,(b-47.383)*111150];
 function insert(i,a,b,c,e){
  for(let u=Math.floor(a/32);u<=Math.floor(c/32);u++)
   for(let v=Math.floor(b/32);v<=Math.floor(e/32);v++){
    const key=u*65536+v;
    if(!bins.has(key))bins.set(key,[]);
    bins.get(key).push(i)
   }
 }
 let seed=(x*8191+y)>>>0;
 function rand(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
 for(const item of d.houses.concat(d.zones)){
  if(!item.height&&!['wood','grass','farmland','forest'].includes(item.kind))continue;
  const p=item.points.map(project);
  let a=Infinity,b=Infinity,c=-Infinity,e=-Infinity,area=0;
  for(let i=0,j=p.length-1;i<p.length;j=i++){
   const [u,v]=p[i];a=Math.min(a,u);b=Math.min(b,v);c=Math.max(c,u);e=Math.max(e,v);
   area+=p[j][0]*v-p[j][1]*u
  }
  if(area>=0)continue;
  if(item.height){
   if(item.height<=item.min)continue;
   insert(walls.length,a,b,c,e);
   walls.push(verts.length,p.length,a,b,c,e,item.min,item.height);
   for(const [u,v] of p)verts.push(u,v)
  }else{
   const type=item.kind==='wood'||item.kind==='forest'?2:item.kind==='grass'?1:0;
   const step=[24,13,8][type];
   for(let u=a;u<c;u+=step)for(let v=b;v<e;v+=step){
    const xx=u+rand()*step,yy=v+rand()*step;
    let inside=false;
    for(let i=0,j=p.length-1;i<p.length;j=i++){
     const [m,n]=p[i],[r,s]=p[j];
     if((n>yy)!==(s>yy)&&xx<(r-m)*(yy-n)/(s-n)+m)inside=!inside
    }
    if(inside)plants.push(xx,yy,type,rand())
   }
  }
 }
 const index=[],cells=[];
 for(const [key,ids] of bins){cells.push(key,index.length,ids.length);for(const i of ids)index.push(i)}
 return {roads:clipRoutes(d.roads,x,y).filter(r=>r.sub!=='steps'&&r.kind!=='transit'),verts:new Float32Array(verts),walls:new Float32Array(walls),plants:new Float32Array(plants),cells:new Int32Array(cells),index:new Uint32Array(index)}
}
// Retain vegetation alongside the decoder. Only selected instances cross the thread boundary.
const foliage=new Map();
function selectPlants({keys,x,y,vx,vy,range}){
 const selected=[];
 for(const key of keys){
  const p=foliage.get(key);
  if(!p)continue;
  for(let i=0;i<p.length;i+=4){
   const dx=p[i]-x,dy=p[i+1]-y,d=dx*dx+dy*dy;
   const ahead=(dx-vx*.9)**2+(dy-vy*.9)**2;
   if(p[i+2]===2)continue;
   const score=Math.min(d,ahead*1.35);
   if(score<range*range&&(score<range*range*.35||p[i+3]>.54))
     selected.push({p,i,d,score});
  }
 }
 selected.sort((a,b)=>a.score-b.score);
 const result=new Float32Array(Math.min(480,selected.length)*5);
 for(let j=0;j<result.length;j+=5){
  const {p,i,d}=selected[j/5];
  result.set(p.subarray(i,i+4),j);
  result[j+4]=d;
 }
 postMessage({selection:result},[result.buffer]);
}
onmessage=async({data:request})=>{
 const {key,url}=request;
 if(request.keys)return selectPlants(request);
 if(request.drop){foliage.delete(key);return}
 try{
 const response=await fetch(url,{signal:AbortSignal.timeout(13000)});
 if(!response.ok)throw Error(response.status);
 let bytes=new Uint8Array(await response.arrayBuffer());
 if(bytes[0]===31&&bytes[1]===139)bytes=new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
 const [x,y]=key.split('-').map(Number),data=pack(decode(bytes,x,y),x,y);
 const trees=[]
 for(let i=0;i<data.plants.length;i+=4)if(data.plants[i+2]===2)trees.push(data.plants[i],data.plants[i+1],data.plants[i+3])
 data.trees=new Float32Array(trees)
 foliage.set(key,data.plants);delete data.plants;
 postMessage({key,...data},Object.values(data).filter(ArrayBuffer.isView).map(a=>a.buffer))
 }catch(e){postMessage({key,error:String(e)})}
}
// Clip buffered vector paths at the tile edge to avoid overlapping decks.
function clipRoutes(rows,x,y){
 const x0=x*360/16384-180,x1=(x+1)*360/16384-180;
 const latitude=j=>Math.atan(Math.sinh(Math.PI*(1-j/8192)))*180/Math.PI;
 const y0=latitude(y+1),y1=latitude(y),result=[];
 for(const row of rows){
  let chain;
  for(let j=1;j<row.points.length;j++){
   const a=row.points[j-1],b=row.points[j];
   let start=0,end=1;
   for(let k=0;k<2;k++){
    const lo=k?y0:x0,hi=k?y1:x1,delta=b[k]-a[k];
    if(!delta){if(a[k]<lo||a[k]>=hi)end=-1;continue}
    const p=(lo-a[k])/delta,q=(hi-a[k])/delta;
    start=Math.max(start,Math.min(p,q));end=Math.min(end,Math.max(p,q))
   }
   if(end<=start){chain=null;continue}
   const at=f=>[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f];
   if(!chain||start>0){
    chain=[at(start)];result.push({...row,points:chain})
   }
   chain.push(at(end));if(end<1)chain=null
  }
 }
 return result
}
