// Depth-clipped atmospheric layer. March in metres in a local tangent frame.
let cycleTime=0;
const air=new C.Cartesian4(),weatherState=new C.Cartesian4();
const gradeData=new C.Cartesian4(),filmData=new C.Cartesian2();
const atmosphere=s.postProcessStages.add(new C.PostProcessStage({
 name:'LimmatAir',uniforms:{gradeData:()=>gradeData,filmData:()=>filmData,shedCamera:()=>shedCamera,shedAxes:()=>shedAxes,rainLevel:()=>insideShed()?0:cfg.rain*.01,season:()=>cfg.season||1+Math.floor(elapsed/240)%4,reflectWater:()=>effective('ssr'),air:()=>air,weatherState:()=>weatherState,originXY:()=>cameraXY},
 fragmentShader:`
uniform sampler2D colorTexture;
uniform sampler2D depthTexture;
uniform vec4 air;
uniform vec4 gradeData;
uniform vec2 filmData;
uniform vec3 shedCamera;
uniform mat3 shedAxes;
uniform float rainLevel;
uniform float season;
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
 float solarHeight=dot(czm_sunDirectionWC,up);
 float amber=(1.-smoothstep(.01,.24,abs(solarHeight)))*(1.-night);
 float sunward=pow(max(0.,dot(ray,czm_sunDirectionWC)),4.);
 float horizon=exp(-abs(z)*6.);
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
 mist=mix(mist,vec3(.97,.51,.28),amber*(.24+.65*sunward));
 if(dist>5.e5){
   col=mix(col,mist,1.-smoothstep(.01,.17,z));
   col+=amber*sunward*horizon*vec3(.44,.16,.045);
 }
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
 lit=mix(lit,vec3(1.,.63,.39)*(.45+.63*l),amber*(.24+.65*glow));
 light+=trans*a*mix(lit,mist,.5*r/air.y);trans*=1.-a;
 }
 col=col*trans+light;
 }}
 if(dist<22.&&length(shedCamera)<18.){
   vec3 roomPos=shedCamera+shedAxes*ray*dist;
   if(abs(roomPos.x)<5.91&&roomPos.y<7.&&roomPos.y>-5.&&roomPos.z<4.6){
    float low=1.-smoothstep(.02,.055,abs(roomPos.z));
    float grain=hash13(floor(roomPos*180.));
    float edge=smoothstep(4.2,5.8,abs(roomPos.x));
    float windowY=roomPos.y+roomPos.x*.42;
    vec2 pane=abs(fract(vec2(windowY,roomPos.x*.54))-.5);
    float opening=(1.-smoothstep(.39,.49,max(pane.x,pane.y)))*smoothstep(-3.,2.,roomPos.x);
    float spill=low*opening*(1.-weatherState.y*.75)*(1.-night);
    float pool=exp(-.29*dot(roomPos.xy,roomPos.xy));
    col*=.73+.16*pool-.19*edge+.055*grain;
    col*=mix(vec3(1.),vec3(.49,.59,.76)+pool*.26,night);
    col+=spill*vec3(.26,.144,.048);
    col+=vec3(.12,.088,.046)*pool*low;
   }
 }
 if(dist>6.&&dist<3200.){
   float leaf=smoothstep(.016,.085,col.g-max(col.r,col.b));
   vec3 tint=season<1.5?vec3(1.1,1.15,.86):season<2.5?vec3(1.):season<3.5?vec3(1.62,.82,.57):vec3(1.08,.97,1.24);
   col*=mix(vec3(1.),tint,leaf);
 }
 if(rainLevel>.001){
   float fog=1.-exp(-dist*.0017*rainLevel);
   col=mix(col,vec3(.54,.59,.62)*(1.-.8*night),fog*.74);
   vec2 grid=vec2(uv.x+uv.y*.11,uv.y+weatherState.x*1.62)*vec2(290.,13.);
   float drop=step(1.-rainLevel*.19,hash13(vec3(floor(grid),7.)));
   col+=drop*.16*(1.-night*.75)*(1.-smoothstep(.0,.22,abs(fract(grid.x)-.5)))*sin(fract(grid.y)*3.14159);
 }
 col=max(vec3(0.),col*exp2(gradeData.y));
 float lum=dot(col,vec3(.2126,.7152,.0722));
 col=mix(vec3(lum),col,gradeData.w);
 col=(col-.36)*gradeData.z+.36;
 vec3 look=col+vec3(-.022,.003,.026)*(1.-smoothstep(.06,.55,lum))+vec3(.04,.014,-.025)*smoothstep(.32,.93,lum);
 vec3 high=max(look-.72,vec3(0.));
 look=look-high+high/(1.+high*1.8);
 col=mix(col,look,gradeData.x);
 col*=1.-filmData.x*smoothstep(.045,.54,dot(d,d));
 if(filmData.y>.001)col+=(hash13(vec3(gl_FragCoord.xy,floor(weatherState.x*24.)))-.5)*.043*filmData.y;
 out_FragColor=vec4(col,1.);
}`
}));
function updateSky(dt){
 gradeData.x=cfg.grade*.01;gradeData.y=cfg.exposure*.01;gradeData.z=cfg.contrast*.01;gradeData.w=cfg.saturation*.01;
 filmData.x=cfg.vignette*.01;filmData.y=cfg.comfort?0:cfg.grain*.01;
 M.multiplyByPoint(fieldInverse,s.camera.position,shedCamera);
 if(run&&drawer.hidden&&cfg.cycle)setHour(hour+dt/90)
 air.x=flightPosition.altitude;air.y=Math.min(cfg.range,effective('sky'));air.z=effective('clouds');
 air.w=run&&drawer.hidden?effective('blur')*.00019*clamp((spd-35)/110,0,1):0;
 weatherState.x=elapsed;weatherState.y=cfg.cover*.01;weatherState.z=day===3?1:0;
 weatherState.w=Math.min(cfg.range,effective('land'));
}
