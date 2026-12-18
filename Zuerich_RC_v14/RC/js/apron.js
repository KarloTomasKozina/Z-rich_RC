let showWheels=true;
let gear=1,gearTarget=1,inspect=1,orbit=2.34,zoom=3.16,elevation=.54;
const field=C.Transforms.eastNorthUpToFixedFrame(V.fromDegrees(...apronSpot.slice(1)));
const shedCamera=new V(),shedEye=new V(),shedAxes=new C.Matrix3();
const fieldInverse=M.inverseTransformation(field,new M());
M.getMatrix3(fieldInverse,shedAxes);
function deckHeight(){
 const y=(lat-apronSpot[2])*111150;
 return y>=-135&&y<=7&&Math.abs(lon-apronSpot[1])*75400<6;
}
function insideShed(){
 return deckHeight() && (lat-apronSpot[2])*111150>-5 && flightPosition.altitude<apronSpot[3]+3.6
}
function batch(items,frame){
 return s.primitives.add(new C.Primitive({geometryInstances:items,modelMatrix:frame,
 appearance:new C.PerInstanceColorAppearance({flat:true,translucent:false}),asynchronous:false}));
}
function box(items,x,y,z,w,d,h,color,angle=0){
 items.push(new C.GeometryInstance({
 geometry:C.BoxGeometry.fromDimensions({dimensions:new V(w,d,h),vertexFormat:C.VertexFormat.POSITION_ONLY}),
 modelMatrix:M.fromRotationTranslation(C.Matrix3.fromRotationY(angle),new V(x,y,z)),
 attributes:{color:C.ColorGeometryInstanceAttribute.fromColor(C.Color.fromCssColorString(color))}}))
}
const shed=[],steel='#283338',brass='#db993c';
function beam(...args){box(shed,...args)}
beam(0,-64,-.13,12,142,.26,'#666466');
for(let i=-134;i<7;i+=2){
 beam(0,i,.003,.046,1,.005,brass);
 for(const j of [-1,1])beam(j*5,i,.004,.08,1.99,.006,'#ddd4b3')
}
for(const j of [-1,1]){
 beam(j*5.7,1,.68,.18,12,1.36,'#685247');
 beam(j*3,1,4.14,6.3,12,.12,steel,j*.22);
 for(let i=-5;i<=7;i++){
  beam(j*5.67,i,1.77,.12,.075,3.54,steel);
  if(i<7)beam(j*5.8,i+.5,2.4,.05,1,2.08,i%3?'#e6c597':'#bfafa2');
  for(let n=0;n<6;n++)beam(j*5.55,i,1.35+n*.4,.06,1,.04,steel)
 }
 for(let i=-5;i<8;i+=3){
  beam(j*5.48,i,1.75,.2,.2,3.5,steel);
  beam(j*3,i,3.96,6.2,.14,.15,steel,j*.22);
  beam(j*3,i,3.34,6,.09,.1,steel);
  beam(j*2,i,3.25,1.4,.11,.055,'#fff2ca');
  for(let n=0;n<5;n++)beam(j*(n+.5),i,3.89-n*.11,.055,.08,1.1-.2*n,steel)
 }
 for(let i=0;i<5;i++){
  beam(j*4.76,i,.38,1,.96,.76,i%2?'#983b2e':'#344349');
  for(let n=1;n<5;n++)beam(j*4.23,i,n*.14,.02,.72,.022,'#adb1aa')
 }
}

for(let n=-5;n<=5;n++){
 beam(n,-64,.001,.009,141,.002,'#484847');
 for(let j=0;j<3;j++)beam(n+.21*j,6.6,2.46,.18,.07,1.8,j===1?'#9f8270':'#745949')
}
for(let y=-134;y<=6;y+=3)beam(0,y,.002,12,.012,.002,'#504f4d');
for(const j of [-1,1]){
 for(let k=-4;k<7;k++){
  beam(j*5.53,k,.76,.08,.9,.042,'#9c7761');
  beam(j*5.53,k,.2,.08,.96,.34,steel);
  beam(j*5.49,k,1.19,.08,.98,.07,brass);
 }
 for(let k=0;k<7;k++){
  beam(j*4.7,-2,.1+k*.18,.94,1.5,.15,k%2?'#394349':'#765541');
  beam(j*4.19,-2,.1+k*.18,.05,.42,.04,'#d5b889')
 }
}
beam(0,6.9,2,12,.15,4,'#554b45');
for(let i=-5;i<=5;i++){
 beam(i,6.8,2,.09,.12,4,steel);
 beam(i,6.7,1,.07,.05,.09,brass)
}
const hangarShell=batch(shed,field),legs=[];
for(const [x,y] of [[-.85,0],[.24,.34],[.24,-.34]]){
 box(legs,x,y,-.16,.032,.032,.25,'#85847f');
 legs.push(new C.GeometryInstance({geometry:new C.CylinderGeometry({length:.052,topRadius:.035,bottomRadius:.035,slices:16,vertexFormat:C.VertexFormat.POSITION_ONLY}),
 modelMatrix:M.fromRotationTranslation(C.Matrix3.fromRotationX(Math.PI/2),new V(x,y,-.271)),
 attributes:{color:C.ColorGeometryInstanceAttribute.fromColor(C.Color.fromCssColorString('#aaa69c'))}}));
 legs.push(new C.GeometryInstance({geometry:new C.CylinderGeometry({length:.045,topRadius:.069,bottomRadius:.069,slices:20,vertexFormat:C.VertexFormat.POSITION_ONLY}),
 modelMatrix:M.fromRotationTranslation(C.Matrix3.fromRotationX(Math.PI/2),new V(x,y,-.271)),
 attributes:{color:C.ColorGeometryInstanceAttribute.fromColor(C.Color.fromCssColorString('#17181c'))}}))
}
const wheels=batch(legs,field),legScale=new V(1,1,1);
const contactPatch=s.primitives.add(new C.Primitive({
 geometryInstances:new C.GeometryInstance({
 geometry:new C.EllipsoidGeometry({radii:new V(1.12,.39,.003),stackPartitions:8,slicePartitions:24,vertexFormat:C.VertexFormat.POSITION_ONLY}),
 attributes:{color:C.ColorGeometryInstanceAttribute.fromColor(new C.Color(.04,.03,.025,.16))}
 }),asynchronous:false,appearance:new C.PerInstanceColorAppearance({flat:true,translucent:true})
}));
const shadeAt=new V(),shadeFrame=new M();
let glance=0,targetGlance=0;
function apronFrame(dt,cam,center,r,f,u){
 hangarShell.show=local;
 contactPatch.show=!!plane&&local&&rolling&&deckHeight();
 if(contactPatch.show){
   V.fromDegrees(lon,lat,apronSpot[3]+.009,undefined,shadeAt);
   M.setTranslation(modelScratch,shadeAt,shadeFrame);
   contactPatch.modelMatrix=shadeFrame;
 }
 glance+=(targetGlance-glance)*(1-Math.exp(-dt*9));
 if(!inspect&&!fpv&&Math.abs(glance)>.001){
   const q=Q.fromAxisAngle(u,glance);
   const rot=C.Matrix3.fromQuaternion(q);
   V.subtract(cam.position,center,cam.position);
   for(const a of [cam.position,cam.direction,cam.up,cam.right])C.Matrix3.multiplyByVector(rot,a,a);
   V.add(cam.position,center,cam.position)
 }
 gear+=clamp(gearTarget-gear,-dt,dt);
 wheels.show=!!plane&&showWheels&&gear>.01;
 legScale.z=Math.max(.01,gear);
 if(plane)M.multiplyByScale(modelScratch,legScale,wheels.modelMatrix);
 if(run)inspect=Math.max(0,inspect-dt*(matchMedia('(prefers-reduced-motion: reduce)').matches?5:.72));
 if(!inspect||fpv)return;
 const t=inspect*inspect*(3-2*inspect),a=orbit*t;
 const back=V.multiplyByScalar(f,-Math.cos(a),vec());
 V.add(back,V.multiplyByScalar(r,Math.sin(a),vec()),back);
 const aspect=Math.min(1,innerWidth/innerHeight);
 const fitZoom=Math.min(4.95,zoom/Math.pow(aspect,.55));
 V.multiplyByScalar(back,boom+(fitZoom-boom)*t,back);
 V.add(back,V.multiplyByScalar(u,boom*.215*(1-t)+elevation*t,vec()),back);
 V.add(center,back,cam.position);
 V.negate(back,cam.direction);
 V.add(cam.direction,V.multiplyByScalar(u,.058*boom*(1-t)+.05*t,vec()),cam.direction);
 V.normalize(cam.direction,cam.direction);
 const lateral=V.normalize(V.cross(cam.direction,u,vec()),vec());
 V.add(cam.direction,V.multiplyByScalar(lateral,-.119*t*clamp((aspect-.62)/.38,0,1),vec()),cam.direction);
 V.normalize(cam.direction,cam.direction);
 V.normalize(V.cross(cam.direction,u,cam.right),cam.right);
 V.cross(cam.right,cam.direction,cam.up);
}
