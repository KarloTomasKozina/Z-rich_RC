const fs=require('fs'),vm=require('vm')
const read=p=>fs.readFileSync(p,'utf8')
const C=vm.runInThisContext(read('vendor/Cesium/Cesium.js')+';Cesium')
const anim=read('js/animation.js')
const test=new Function('C',`
const V=C.Cartesian3,M=C.Matrix4,rad=Math.PI/180,clamp=(n,a,b)=>Math.max(a,Math.min(b,n)),cfg={gain:100},flightPosition={altitude:500};
let heading=0,x=0,y=0,bank=0,spd=46,lon=0,lat=0;
${anim.slice(0,anim.indexOf('const pool'))}
${read('js/physics.js')}
velocity=new V(0,spd,0)
let peak=0;
for(let i=0;i<360;i++){
 pilot(1/120,key=>+(key==='KeyE'&&i<240))
 peak=Math.max(peak,Math.abs(V.dot(velocity,axes()[0])))
}
return {peak,heading,residual:Math.abs(V.dot(velocity,axes()[0]))}
`)
console.log(test(C))
