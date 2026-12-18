// Repack the existing district surfaces. Keep identical triangle coordinates at each quality.
const fs=require('fs'),jpeg=require('jpeg-js'),path=require('path')
const root=path.resolve(__dirname,'../RC/maps'),out=path.join(root,'sectors')
fs.mkdirSync(out,{recursive:true})
const bytes=a=>Buffer.from(a.buffer,a.byteOffset,a.byteLength)
function glb(name,groups,texture){
 const bin=[],g={asset:{version:'2.0'},extensionsUsed:['KHR_materials_unlit'],scene:0,scenes:[{nodes:[]}],nodes:[],meshes:[],materials:[{doubleSided:true,extensions:{KHR_materials_unlit:{}},pbrMetallicRoughness:{metallicFactor:0}}],accessors:[],bufferViews:[]}
 let offset=0
 function push(data){
  const id=g.bufferViews.push({buffer:0,byteOffset:offset,byteLength:data.length})-1
  const pad=Buffer.alloc((4-data.length%4)%4);bin.push(data,pad);offset+=data.length+pad.length;return id
 }
 function attr(array,type,componentType,count,extras={}){
  return g.accessors.push({bufferView:push(bytes(array)),componentType,count,type,...extras})-1
 }
 if(texture){
  g.images=[{bufferView:push(texture),mimeType:'image/jpeg'}];g.textures=[{source:0}]
  g.materials[0].pbrMetallicRoughness.baseColorTexture={index:0}
 }
 for(const a of groups){
  const n=a.p.length/3
  const attributes={POSITION:attr(new Float32Array(a.p),'VEC3',5126,n,{min:a.min,max:a.max})}
  if(texture)attributes.TEXCOORD_0=attr(new Uint16Array(a.uv),'VEC2',5123,n,{normalized:true})
  else attributes.COLOR_0=attr(new Uint8Array(a.color),'VEC4',5121,n,{normalized:true})
  const indices=attr(n<65536?new Uint16Array(a.idx):new Uint32Array(a.idx),'SCALAR',n<65536?5123:5125,a.idx.length)
  g.scenes[0].nodes.push(g.nodes.length)
  g.nodes.push({mesh:g.meshes.length,name:a.key})
  g.meshes.push({primitives:[{attributes,indices,material:0}]})
 }
 g.buffers=[{byteLength:offset}]
 let json=JSON.stringify(g);json+=' '.repeat((4-json.length%4)%4)
 const h=new Uint32Array([0x46546c67,2,28+json.length+offset,json.length,0x4e4f534a])
 fs.writeFileSync(path.join(out,name+'.glb'),Buffer.concat([bytes(h),Buffer.from(json),bytes(new Uint32Array([offset,0x004e4942])),...bin]))
}
const manifest=[]
for(const district of ['Center','City']){
 const f=fs.readFileSync(path.join(root,district+'.glb')),size=f.readUInt32LE(12),g=JSON.parse(f.subarray(20,20+size))
 function data(i){const v=g.bufferViews[i],start=28+size+(v.byteOffset||0);return f.subarray(start,start+v.byteLength)}
 function array(i){const a=g.accessors[i],b=data(a.bufferView);return new ({5123:Uint16Array,5125:Uint32Array,5126:Float32Array}[a.componentType])(b.buffer,b.byteOffset+(a.byteOffset||0),a.count*({VEC3:3,VEC2:2,SCALAR:1}[a.type]))}
 const all=[]
 for(const [material,m] of g.materials.entries()){
  const texture=data(g.images[g.textures[m.pbrMetallicRoughness.baseColorTexture.index].source].bufferView)
  const {width,height,data:rgb}=jpeg.decode(texture,{useTArray:true,maxMemoryUsageInMB:1024})
  const bins=new Map()
  for(const mesh of g.meshes){
   const p=mesh.primitives[0];if(p.material!==material)continue
   const {min,max}=g.accessors[p.attributes.POSITION],key=[0,2].map(j=>Math.round((min[j]+max[j])/4200)).join('_')
   if(!bins.has(key))bins.set(key,{key:district+material+'_'+key,p:[],uv:[],idx:[],color:[],min:min.slice(),max:max.slice()})
   const a=bins.get(key),base=a.p.length/3
   for(let j=0;j<3;j++){a.min[j]=Math.min(a.min[j],min[j]);a.max[j]=Math.max(a.max[j],max[j])}
   for(const v of array(p.attributes.POSITION))a.p.push(v)
   for(const i of array(p.indices))a.idx.push(base+i)
   const uv=array(p.attributes.TEXCOORD_0)
   for(let i=0;i<uv.length;i+=2){
    a.uv.push(uv[i],uv[i+1])
    const pos=4*(Math.round(uv[i]/65535*(width-1))+width*Math.round(uv[i+1]/65535*(height-1)))
    for(let k=0;k<3;k++)a.color.push(Math.round(255*Math.pow(rgb[pos+k]/255,2.2)))
    a.color.push(255)
   }
  }
  const groups=[...bins.values()],id=district+material
  glb(id,groups,texture);all.push(...groups)
  manifest.push({district,id,pixels:width*height,boxes:groups.map(a=>[a.key,a.min[0],a.min[2],a.max[0],a.max[2]])})
 }
 glb(district,all)
 console.log(district,all.length,all.reduce((s,a)=>s+a.idx.length/3,0))
}
fs.writeFileSync(path.join(out,'index.json'),JSON.stringify(manifest))
