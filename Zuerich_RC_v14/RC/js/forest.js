// A patch owns one opaque indexed mesh. Keep roots in the same tangent frame as the city.
const woods=new Map(), treeSites=new Map()
let nextWood=0,forestIndex=0
function indexTrees(tile){
 const p=tile.trees
 for(let i=0;i<p.length;i+=3){
  const x=p[i],y=p[i+1],seed=p[i+2],key=tile.key+':'+Math.floor(x/96)+':'+Math.floor(y/96)
  let patch=treeSites.get(key)
  if(!patch)treeSites.set(key,patch={key,tile:tile.key,x,y,sites:[]})
  patch.sites.push([x,y,seed])
 }
}
function buildGrove(patch,near){
 const xyz=[],colors=[],indices=[]
 function crown(x,y,z,w,h,shade,seed,taper=1,tilt=0){
  const count=near?7:5,base=xyz.length/3
  const rings=taper===0?[[0,.8],[1,.58]]:[[0,.19],[.28,1],[.7,taper],[1,.09]]
  for(let k=0;k<rings.length;k++){
   const [t,r]=rings[k]
   for(let j=0;j<count;j++){
    const a=j*2*Math.PI/count+seed*6.2,noise=Math.sin(a*3+k*7+seed*42)
    const radius=w*r*(1+noise*.12)
    xyz.push(x+radius*Math.cos(a)+tilt*t,y+radius*Math.sin(a),z+h*(t+noise*.025))
    const l=.59+t*.45+noise*.055
    colors.push(shade[0]*l,shade[1]*l,shade[2]*l,255)
    if(k){
     const u=base+k*count+j,v=base+k*count+(j+1)%count
     indices.push(u-count,v-count,u,v-count,v,u)
    }
   }
  }
 }
 let roots=0
 for(const [x,y,seed] of patch.sites){
  if(seed*100>cfg.density)continue
  const l=8.535+x/75500,b=47.383+y/111150
  if(Math.abs(l-apronSpot[1])*75400<11&&Math.abs(b-apronSpot[2])<.0015)continue
  const p=M.multiplyByPoint(inverseCity,V.fromDegrees(l,b,450),new V())
  const groundZ=local?floorAt(p.x,-p.y):g.getHeight(C.Cartographic.fromDegrees(l,b))-450+p.z
  if(!Number.isFinite(groundZ))continue
  const h=8+seed*8,evergreen=seed<.43,wide=evergreen?.24:.31
  const leaf=evergreen?[46,84+seed*30,59]:cfg.season===3?[164,88+seed*41,41]:cfg.season===4?[87,101,94]:[77+seed*25,117+seed*26,59]
  const z=groundZ-.48
  roots++
  crown(p.x,p.y,z,.22,h*.72,[92,70,54],seed,0)
  if(near){
   for(let j=0;j<3;j++){
    const dx=Math.cos(seed*7+j*2.1)*h*.13,dy=Math.sin(seed*7+j*2.1)*h*.13
    crown(p.x,p.y,z+h*(.29+j*.09),.085,h*.21,[94,78,54],seed,0,dx)
    crown(p.x+dx,p.y+dy,z+h*(.34+j*.085),h*wide*.66,h*.43,leaf,seed+j,evergreen?.42:.82)
   }
  }
  crown(p.x,p.y,z+h*.31,h*wide,h*.74,leaf,seed,evergreen?.46:.91)
 }
 if(!roots)return
 const positions=new Float64Array(xyz)
 const geometry=new C.Geometry({attributes:{
  position:new C.GeometryAttribute({componentDatatype:C.ComponentDatatype.DOUBLE,componentsPerAttribute:3,values:positions}),
  color:new C.GeometryAttribute({componentDatatype:C.ComponentDatatype.UNSIGNED_BYTE,componentsPerAttribute:4,normalize:true,values:new Uint8Array(colors)})
 },indices:C.IndexDatatype.createTypedArray(positions.length/3,indices),primitiveType:C.PrimitiveType.TRIANGLES,boundingSphere:C.BoundingSphere.fromVertices(positions)})
 C.GeometryPipeline.computeNormal(geometry)
 return s.primitives.add(new C.Primitive({geometryInstances:new C.GeometryInstance({geometry}),
  appearance:new C.PerInstanceColorAppearance({translucent:false,closed:false}),modelMatrix:matrix,
  asynchronous:false,allowPicking:false,shadows:C.ShadowMode.RECEIVE_ONLY}))
}
function forestFrame(){
 const now=performance.now()
 if(now<nextWood)return
 nextWood=now+85
 if(!forestIndex){forestIndex=1;
  const trees=[]
  for(let i=0;i<68;i++){
   const sign=i%2?1:-1,n=(i*73%101)/101
   trees.push((apronSpot[1]-8.535)*75500+sign*(17+n*23),(apronSpot[2]-47.383)*111150+9-i*2.57,n)
  }
  indexTrees({key:'fringe',trees})
 }
 const range=effective('green'),x=(lon-8.535)*75500,y=(lat-47.383)*111150
 let next,priority=Infinity
 for(const [key,p] of treeSites){
  const current=woods.get(key)
  const distance=Math.hypot(x-p.x,y-p.y)
  const stale=p.tile!=='fringe'&&!vectorTiles.has(p.tile)
  if(stale||!range||distance>range*2.3+(current?195:100)){
   if(current){if(current.model)s.primitives.remove(current.model);woods.delete(key)}
   if(stale)treeSites.delete(key)
   continue
  }
  const near=distance<Math.min(225,range)+(current?.near?75:0)
  const signature=[near,local,cfg.season,cfg.density].join('/')
  if(current?.signature===signature)continue
  if(distance<priority){next={p,near,signature,current};priority=distance}
 }
 if(next&&(!local||grids.length===2)){
  if(woods.size>=48&&!next.current)return
  const model=buildGrove(next.p,next.near)
  if(next.current?.model)s.primitives.remove(next.current.model)
  if(model||local)woods.set(next.p.key,{model,near:next.near,signature:next.signature})
 }
}
