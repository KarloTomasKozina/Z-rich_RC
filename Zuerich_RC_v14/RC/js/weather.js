// Depth-clipped atmospheric layer. March in metres in a local tangent frame.
let cycleTime=0;
const air=new C.Cartesian4(),weatherState=new C.Cartesian4();
const atmosphere=s.postProcessStages.add(new C.PostProcessStage({
 name:'LimmatAir',uniforms:{reflectWater:()=>effective('ssr'),air:()=>air,weatherState:()=>weatherState,originXY:()=>cameraXY},
 fragmentShader:`
uniform sampler2D colorTexture;
uniform sampler2D depthTexture;
uniform vec4 air;
uniform float reflectWater;
uniform vec4 weatherState;
uniform vec2 originXY;
in vec2 v_textureCoordinates;
float hash13(vec3 p){
 p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);
}
float field(vec3 p){
 vec3 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);
 vec3 a=vec3(1,0,0),b=a.yxz,c=a.yzx;
 return mix(mix(mix(hash13(i),hash13(i+a),u.x),mix(hash13(i+b),hash13(i+a+b),u.x),u.y),
 mix(mix(hash13(i+c),hash13(i+c+a),u.x),mix(hash13(i+c+b),hash13(i+c+a+b),u.x),u.y),u.z);
}
float cloud(vec3 p){
 vec3 q=p*vec3(.00064,.00064,.0021);
 float n=field(q)*.72+field(q*3.17)*.28;
 if(air.z>1.5)n+=.12*(field(q*7.5)-.5);
 float layer=min(abs(p.z-1410.)/520.,abs(p.z-2120.)/190.+.09);
 return smoothstep(.45,.68,n+.42*(weatherState.y-.5)-.32*layer*layer);
}
void main(){
 vec2 uv=v_textureCoordinates,d=uv-.5;
 vec3 col=texture(colorTexture,uv).rgb;
 float depth=texture(depthTexture,uv).r;
 vec4 eye=czm_windowToEyeCoordinates(gl_FragCoord.xy,depth);
 float dist=depth>=.999999?1.e6:length(eye.xyz)/max(abs(eye.w),.000001);
 vec3 ray=normalize(czm_inverseViewRotation*eye.xyz);
 vec3 up=normalize(czm_viewerPositionWC);
 float z=dot(ray,up);
 float night=weatherState.z;
 // Trace a reflected eye-space ray against the current depth buffer.
 if(reflectWater>.5&&dist>5.&&dist<700.&&col.b>col.r*1.21&&col.g>col.r*1.28&&z<-.01){
 vec3 point=ray*dist;
 vec3 normal=normalize(cross(dFdx(point),dFdy(point)));
 if(abs(dot(normal,up))>.965){
 vec3 bounce=czm_viewRotation*reflect(ray,normal);
 vec3 eyeStart=czm_viewRotation*point;
 float gap=-1.;
 for(int j=1;j<=14;j++){
 float stepLen=float(j*j)*.85;
 vec3 samplePoint=eyeStart+bounce*stepLen;
 vec4 clip=czm_projection*vec4(samplePoint,1.);
 vec2 coord=.5+.5*clip.xy/clip.w;
 if(clip.w<=0.||any(lessThan(coord,vec2(.001)))||any(greaterThan(coord,vec2(.999))))break;
 float raw=texture(depthTexture,coord).r;
 vec4 surf=czm_windowToEyeCoordinates(coord*czm_viewport.zw,raw);
 float delta=length(samplePoint)-length(surf.xyz)/max(abs(surf.w),.00001);
 if(gap<0.&&delta>0.&&delta<2.+float(j)*2.){
 vec2 edge=min(coord,1.-coord);
 col=mix(col,texture(colorTexture,coord).rgb,.32*smoothstep(.0,.09,min(edge.x,edge.y))*(1.-smoothstep(300.,700.,dist)));
 break;}
 gap=delta;
 }
 }}
 if(air.z>1.5&&dist>8.&&dist<4000.&&air.x+dist*z<900.){
 vec3 ec=normalize(cross(vec3(0.,0.,1.),up));
 vec3 sun=czm_sunDirectionWC;
 vec3 projected=ray*dist+sun*max(0.,1410.-air.x-dist*z)/max(.25,dot(up,sun));
 vec2 shadowUV=originXY+vec2(dot(projected,ec)+weatherState.x*6.,dot(projected,cross(up,ec)));
 col*=1.-.17*cloud(vec3(shadowUV,1410.))*(1.-night);
 }
 if(air.w>.00001&&dist>3.){
 vec2 off=d*air.w*smoothstep(.19,.63,length(d));
 col=(col*2.+texture(colorTexture,uv-off).rgb+texture(colorTexture,uv+off).rgb)*.25;
 }
 vec3 mist=mix(vec3(.73,.82,.89),vec3(.074,.101,.17),night);
 if(dist>5.e5)col=mix(col,mist,1.-smoothstep(.01,.17,z));
 else col=mix(col,mist,smoothstep(weatherState.w*.54,weatherState.w,dist)*.94);
 if(air.z>.5&&weatherState.y>0.&&dist>1.){
 float vz=abs(z)<.0001?.0001:z;
 vec2 t=(vec2(880.,2340.)-air.x)/vz;
 float start=max(0.,min(t.x,t.y)),endT=min(min(air.y,dist),max(t.x,t.y));
 if(endT>start){
 vec3 east=normalize(cross(vec3(0.,0.,1.),up));
 vec3 dir=vec3(dot(ray,east),dot(ray,cross(up,east)),z);
 vec3 o=vec3(originXY+vec2(weatherState.x*6.,0.),air.x);
 float steps=air.z*6.+4.,stride=(endT-start)/steps;
 float trans=1.;vec3 light=vec3(0.);
 float glow=pow(max(dot(ray,czm_sunDirectionWC),0.),7.);
 for(int i=0;i<22;i++){
 if(float(i)>=steps||trans<.025)break;
 float r=start+stride*(float(i)+.5);
 vec3 pos=o+r*dir;
 float density=cloud(pos)*(1.-smoothstep(.73,1.,r/air.y));
 if(density<.005)continue;
 float a=1.-exp(-density*stride*.006);
 float l=clamp(.36+.00083*(pos.z-1000.)+.3*glow-.22*density,.1,1.);
 if(air.z>2.5)l*=1.-.26*cloud(pos+vec3(70.,40.,125.));
 vec3 lit=mix(vec3(.49,.60,.73),vec3(1.,.985,.96),l)*(1.-.86*night);
 light+=trans*a*mix(lit,mist,.5*r/air.y);trans*=1.-a;
 }
 col=col*trans+light;
 }}
 out_FragColor=vec4(col,1.);
}`
}));
function updateSky(dt){
 if(run&&drawer.hidden&&cfg.cycle&&(cycleTime+=dt)>180){cycleTime=0;$('light').click()}
 air.x=flightPosition.altitude;air.y=Math.min(cfg.range,effective('sky'));air.z=effective('clouds');
 air.w=run&&drawer.hidden?effective('blur')*.00019*clamp((spd-35)/110,0,1):0;
 weatherState.x=elapsed;weatherState.y=cfg.cover*.01;weatherState.z=day===3?1:0;
 weatherState.w=Math.min(cfg.range,effective('land'));
}
