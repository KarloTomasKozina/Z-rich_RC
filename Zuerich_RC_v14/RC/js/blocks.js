// Resident colour mesh and collision share indices. Refinement swaps only the material layer.
let blockTime=0, sectors=[], pendingSector=null, nextUpload=0, residentPixels=0
const blockPos=new V()
fetch('maps/sectors/index.json').then(r=>r.json()).then(rows=>sectors=rows)
 .catch(()=>msg('Texture index unavailable · base scenery active'))
function coarse(row){return row.district==='City'?outer:city}
function releaseSector(row){
 if(row.base)for(const node of row.base)node.show=true
 if(row.model){s.primitives.remove(row.model);row.model=null;residentPixels-=row.pixels}
}
async function refine(row){
 pendingSector=row
 const controller=row.controller=new AbortController()
 let model,url
 try{
  const response=await fetch('maps/sectors/'+row.id+'.glb',{signal:controller.signal})
  if(!response.ok)throw Error(row.id)
  url=URL.createObjectURL(await response.blob())
  if(controller.signal.aborted)return
  model=await C.Model.fromGltfAsync({url,modelMatrix:matrix,forwardAxis:C.Axis.X,
    customShader:haze,incrementallyLoadTextures:false,shadows:C.ShadowMode.RECEIVE_ONLY,show:false})
  if(controller.signal.aborted){model.destroy();return}
  await new Promise((resolve,reject)=>{
    model.readyEvent.addEventListener(resolve)
    model.errorEvent.addEventListener(reject)
    s.primitives.add(model)
    wake()
  })
  if(controller.signal.aborted){s.primitives.remove(model);return}
  row.base=row.boxes.map(b=>coarse(row).getNode(b[0]))
  row.model=model;residentPixels+=row.pixels;blockTime=0
 }catch(e){
  if(model&&!model.isDestroyed())s.primitives.remove(model)
  if(!controller.signal.aborted){row.retry=performance.now()+30000;console.warn('Base retained',row.id,e)}
 }finally{
  if(url)URL.revokeObjectURL(url)
  pendingSector=null;nextUpload=performance.now()+320
 }
}
function updateBlocks(center,dt){
 blockTime-=dt
 if(blockTime>0)return
 blockTime=.24
 const now=performance.now()
 M.multiplyByPoint(inverseCity,center,blockPos)
 const x=blockPos.x,y=-blockPos.y,lead=clamp(spd*3,0,460)
 const ax=x+Math.sin(heading*rad)*lead,ay=y-Math.cos(heading*rad)*lead
 const range=cfg.pre?Infinity:Math.min(cfg.range,effective('houses'),s.canvas.height*3)
 const budget=(mobile?14:32)*1048576
 let best,worst
 for(const row of sectors){
  const parent=coarse(row)
  if(!parent?.ready)continue
  let d=Infinity
  for(const [,l,b,r,t] of row.boxes){
   d=Math.min(d,Math.hypot(Math.max(l-x,0,x-r),Math.max(b-y,0,y-t)),
     Math.hypot(Math.max(l-ax,0,ax-r),Math.max(b-ay,0,ay-t)))
  }
  row.distance=d
  const want=local&&d<range+(row.model?400:0)
  if(row===pendingSector&&!want)row.controller.abort()
  if(row.model){
    const visible=want&&parent.show
    row.model.color=parent.color
    row.model.show=visible
    for(const n of row.base)if(n.show===visible)n.show=!visible
    if(visible)row.last=now
    if(!visible&&now-(row.last||0)>5000)releaseSector(row)
    else if(!worst||d>worst.distance)worst=row
  }else if(want&&!(row.retry>now)&&(!best||d<best.distance))best=row
 }
 if(best&&!pendingSector&&now>nextUpload&&(!run||!rolling&&spd>12)){
  if(residentPixels+best.pixels>budget){
   if(worst&&worst.distance>best.distance+200)releaseSector(worst)
   return
  }
  refine(best)
 }
}
