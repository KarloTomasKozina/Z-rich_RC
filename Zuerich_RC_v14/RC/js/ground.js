const grids = [],
  collision = new Worker("js/ground-worker.js");
collision.onmessage = (e) => {
  grids.push(e.data);
  if (grids.length === 2) collision.terminate();
};
async function mapMesh(path) {
  const r = await fetch(path);
  if (!r.ok) throw Error(path);
  const blob = await r.blob(),
    url = URL.createObjectURL(blob),
    data = await blob.arrayBuffer();
  collision.postMessage(data, [data]);
  return url;
}
function floorAt(x, y, ceiling=Infinity) {
  let best = -Infinity,
    k = ((y + 8192) >> 5) * 512 + ((x + 8192) >> 5);
  for (const { tri: t, ix, starts, ids } of grids) {
    for (let j = starts[k]; j < starts[k + 1]; j++) {
      const offset = ids[j],
        i = ix[offset],
        ib = ix[offset + 1],
        ic = ix[offset + 2],
        a = t[i],
        b = t[i + 1],
        dx = x - a,
        dy = y - b,
        p = t[ib] - a,
        q = t[ib + 1] - b,
        r = t[ic] - a,
        u = t[ic + 1] - b,
        det = p * u - q * r;
      if (Math.abs(det) < 1e-7) continue;
      let s = (dx * u - dy * r) / det,
        v = (dy * p - dx * q) / det;
      if (s >= -0.00001 && v >= -0.00001 && s + v <= 1.00001)
        {
          const z=t[i+2]*(1-s-v)+t[ib+2]*s+t[ic+2]*v;
          if(z<=ceiling&&z>best)best=z;
        }
    }
  }
  return best;
}
const terrainPoint = new V();
function localHeight() {
  if(typeof deckHeight==='function' && deckHeight())return apronSpot[3];
  const a = M.multiplyByPoint(
    inverseCity,
    V.fromDegrees(lon, lat, flightPosition.altitude, undefined, terrainPoint),
    terrainPoint,
  );
  let z = floorAt(a.x, -a.y,a.z+.35);
  return isFinite(z) ? flightPosition.altitude + z - a.z : ground;
}
// Signed distances to the two end planes of a segment, then barycentric test.
const hitA=new V(),hitB=new V(),geoHit=new C.Cartographic();
const rayHit=new C.Ray(),pickPoint=new V(),unitHit=new V();
const probes=[[0,0,0,'Rumpf'],[0,1.09,0,'Nase'],[-.64,-.22,0,'Flügel links'],[.64,-.22,0,'Flügel rechts'],[0,-1.21,.17,'Heck']];
const past=probes.map(()=>new V()),future=probes.map(()=>new V()),basisHit=new M();
let nearest=1,component='',surface='',impactSpeed=0;
function remember(t,kind,part){
 if(t>=0&&t<nearest){nearest=t;component=part;surface=kind}
}
function sweepTriangle(t,i,j,k,a,b,part){
 const x=t[i],y=t[i+1],z=t[i+2];
 const ux=t[j]-x,uy=t[j+1]-y,uz=t[j+2]-z,vx=t[k]-x,vy=t[k+1]-y,vz=t[k+2]-z;
 const nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;
 const den=(a.x-b.x)*nx+(a.y-b.y)*ny+(a.z-b.z)*nz;
 if(Math.abs(den)<1e-10)return;
 const f=((a.x-x)*nx+(a.y-y)*ny+(a.z-z)*nz)/den;
 if(f<0||f>=nearest)return;
 const px=a.x-x+f*(b.x-a.x),py=a.y-y+f*(b.y-a.y),pz=a.z-z+f*(b.z-a.z);
 const r=(py*vz-pz*vy)*nx+(pz*vx-px*vz)*ny+(px*vy-py*vx)*nz;
 const q=(uy*pz-uz*py)*nx+(uz*px-ux*pz)*ny+(ux*py-uy*px)*nz;
 if(r>=0&&q>=0&&r+q<=nx*nx+ny*ny+nz*nz)remember(f,'Stadt',part)
}
function sweepLocal(a,b,part){
 M.multiplyByPoint(inverseCity,a,hitA);M.multiplyByPoint(inverseCity,b,hitB);
 hitA.y*=-1;hitB.y*=-1;
 const x0=Math.floor(Math.min(hitA.x,hitB.x)/32),x1=Math.floor(Math.max(hitA.x,hitB.x)/32);
 for(const grid of grids){
 const {tri,ix,starts,ids,ceilings}=grid;
 for(let y=Math.floor(Math.min(hitA.y,hitB.y)/32);y<=Math.floor(Math.max(hitA.y,hitB.y)/32);y++)
 for(let x=x0;x<=x1;x++){
  const cell=(y+256)*512+x+256;
  if(Math.min(hitA.z,hitB.z)>ceilings[cell])continue;
  for(let p=starts[cell];p<starts[cell+1];p++){
   const h=ids[p];sweepTriangle(tri,ix[h],ix[h+1],ix[h+2],hitA,hitB,part)
  }
 }}
}
function boxEntry(a,b,half){
 let lo=0,hi=1;
 for(let j=0;j<3;j++){
  const k=j===0?'x':j===1?'y':'z',d=b[k]-a[k];
  if(Math.abs(d)<1e-8){if(Math.abs(a[k])>half[j])return Infinity;continue}
  const t=(-half[j]-a[k])/d,u=(half[j]-a[k])/d;
  lo=Math.max(lo,Math.min(t,u));hi=Math.min(hi,Math.max(t,u));
  if(lo>hi)return Infinity
 }
 return lo
}
function buildingHit(tile,index,x,y,z,dx,dy,dz,part){
 const w=tile.walls,p=tile.verts,i=index;
 if(Math.max(x,x+dx)<w[i+2]||Math.max(y,y+dy)<w[i+3]||Math.min(x,x+dx)>w[i+4]||Math.min(y,y+dy)>w[i+5])return;
 let baseZ=tile.bases[i/8];
 if(!Number.isFinite(baseZ)||!local&&g.tilesLoaded&&tile.samples?.[i/8]!==1){
  C.Cartographic.fromDegrees(8.535+(w[i+2]+w[i+4])/151000,47.383+(w[i+3]+w[i+5])/222300,0,geoHit);
  baseZ=g.getHeight(geoHit);
  if(!(baseZ>200)){baseZ=tile.bases[i/8];if(!Number.isFinite(baseZ))return}
  tile.bases[i/8]=baseZ; if(g.tilesLoaded){tile.samples??=new Uint8Array(tile.bases.length);tile.samples[i/8]=1}
 }
 const low=baseZ+w[i+6],high=baseZ+w[i+7];
 if(Math.max(z,z+dz)<low||Math.min(z,z+dz)>high)return;
 const cap=z>high?(high-z)/dz:z<low?(low-z)/dz:0;
 const px=x+cap*dx,py=y+cap*dy;
 let inside=false;
 for(let u=w[i],v=u+2*w[i+1]-2;u<w[i]+2*w[i+1];v=u,u+=2){
  const ax=p[u],ay=p[u+1],bx=p[v],by=p[v+1],ex=bx-ax,ey=by-ay;
  if((ay>py)!==(by>py)&&px<ax+(py-ay)*ex/ey)inside=!inside;
  const det=dx*ey-dy*ex;if(Math.abs(det)<1e-9)continue;
  const f=((ax-x)*ey-(ay-y)*ex)/det,r=((ax-x)*dy-(ay-y)*dx)/det;
  if(r>=0&&r<=1&&z+f*dz>=low&&z+f*dz<=high)remember(f,'Gebäude',part)
 }
 if(inside)remember(cap,'Gebäude',part)
}
function sweepOnline(a,b,part){
 const c=C.Cartographic.fromCartesian(a,undefined,geoHit);
 const x=(c.longitude/rad-8.535)*75500,y=(c.latitude/rad-47.383)*111150,z=c.height;
 C.Cartographic.fromCartesian(b,undefined,geoHit);
 const dx=(c.longitude/rad-8.535)*75500-x,dy=(c.latitude/rad-47.383)*111150-y,dz=c.height-z;
 for(const tile of vectorTiles.values()){
  const candidates=tile.mesh?.ready&&tile.boxGrid.get(Math.floor(x/64)*65536+Math.floor(y/64));
  if(candidates)for(const box of candidates){
   if(V.distanceSquared(a,box.pos)>box.radius*box.radius)continue;
   M.multiplyByPoint(box.inv,a,hitA);M.multiplyByPoint(box.inv,b,hitB);
   remember(boxEntry(hitA,hitB,box.half),'Brücke',part)
  }
  for(let i=Math.floor(Math.min(x,x+dx)/32);i<=Math.floor(Math.max(x,x+dx)/32);i++)
  for(let j=Math.floor(Math.min(y,y+dy)/32);j<=Math.floor(Math.max(y,y+dy)/32);j++){
   const cell=tile.grid.get(i*65536+j);if(cell===undefined)continue;
   const start=tile.cells[cell+1],end=start+tile.cells[cell+2];
   for(let k=start;k<end;k++)buildingHit(tile,tile.index[k],x,y,z,dx,dy,dz,part)
  }
 }
 if(part==='Rumpf'&&z-ground<8&&!rolling){
  V.subtract(b,a,unitHit);const length=V.magnitude(unitHit);
  if(length<1e-6)return;
  V.clone(a,rayHit.origin);V.normalize(unitHit,rayHit.direction);
  const pt=g.pick(rayHit,s,pickPoint);
  if(pt)remember(V.distance(a,pt)/length,'Gelände',part)
 }
}
function sampleHull(out){
 V.fromDegrees(lon,lat,flightPosition.altitude,undefined,out[0]);
 C.Transforms.eastNorthUpToFixedFrame(out[0],undefined,basisHit);
 const [right,forward,up]=axes();
 for(let i=1;i<probes.length;i++){
  const p=probes[i],a=out[i];
  const x=p[0]*Math.cos(bank)-p[2]*Math.sin(bank),z=p[0]*Math.sin(bank)+p[2]*Math.cos(bank);
  V.multiplyByScalar(right,x,a);
  V.add(a,V.multiplyByScalar(forward,p[1],unitHit),a);
  V.add(a,V.multiplyByScalar(up,z,unitHit),a);
  if(customPose)V.multiplyByScalar(a,hullScale,a);
  M.multiplyByPoint(basisHit,a,a)
 }
}
function advance(step){
 const l=lon,b=lat,z=flightPosition.altitude;
 sampleHull(past);pilot(step,K);sampleHull(future);nearest=1;
 if(local&&Math.abs(lat-apronSpot[2])<.0001){
  for(let i=0;i<future.length;i++){
    const p=M.multiplyByPoint(fieldInverse,future[i],unitHit);
    if(p.y>=-5&&p.y<=7&&p.z>=0&&p.z<3.6&&
      (Math.abs(Math.abs(p.x)-5.6)<.16||Math.abs(p.x)<5.8&&p.y>6.68)){
      crash(probes[i][3],'Hangar');return
    }
  }
 }
 for(let i=0;i<probes.length;i++){
  if(local)sweepLocal(past[i],future[i],probes[i][3]);
  else sweepOnline(past[i],future[i],probes[i][3])
 }
 if(nearest<1){
  const f=Math.max(0,nearest-.02/Math.max(.02,spd*step));
  lon=l+(lon-l)*f;lat=b+(lat-b)*f;flightPosition.altitude=z+(flightPosition.altitude-z)*f;
  crash(component,surface);return
 }
 if(local&&flightPosition.altitude-ground<35)contact(localHeight(),step)
}
