// Shared water shading. Index → packed shore mask → waves only on wet fragments.
const seaCode = `
vec2 horizontal(vec3 v){
 return vec2(dot(v,vec3(-.14841629,.98892497,0.)),dot(v,vec3(-.72775006,-.10921958,.67709005)));
}
vec4 waterAt(vec3 eye){
 float dist=length(eye);
 if(dist>2300.)return vec4(0.);
 vec3 viewRay=czm_inverseViewRotation*eye;
 vec2 p=horizontal(viewRay)+waterCamera;
 #ifdef LOCAL_SHORE
 vec2 shore=(p+vec2(5120.,5632.))/10240.;
 if(any(lessThan(shore,vec2(0.)))||any(greaterThan(shore,vec2(1.))))return vec4(0.);
 float cover=texture(hydroMap,shore).r;
 #else
 vec2 grid=(p+vec2(24576.,32768.))/512.;
 if(any(lessThan(grid,vec2(0.)))||any(greaterThanEqual(grid,vec2(128.))))return vec4(0.);
 vec3 key=floor(texture(hydroMap,(floor(grid)+.5)/4096.).rgb*255.+.5);
 if(key.b<4.||key.b>18.)return vec4(0.);
 float index=mod(key.b,4.);
 vec2 uv=(key.rg*68.+1.+fract(grid)*floor(key.b*.25)*64.)/4096.;
 vec3 wet=texture(hydroMap,uv).rgb;
 float cover=index<.5?wet.r:index<1.5?wet.g:wet.b;
 #endif
 if(cover<.12)return vec4(0.);
 vec4 lake=vec4(.075,.253,.347,smoothstep(.12,.86,cover)*.95*(1.-smoothstep(1400.,2300.,dist)));if(dist>700.)return lake;float waveTime=waterState.x;
 vec2 dir=normalize(waterFlow.xy+vec2(.00001));
 vec2 delta=p-waterState.yz;
 float behind=-dot(delta,dir);
 float span=abs(dot(delta,vec2(-dir.y,dir.x)));
 float wake=0.;
 if(waterState.w>0.001&&behind>0.&&behind<56.){
 float edge=span-behind*.30;
 wake=waterState.w*(1.-smoothstep(0.,56.,behind))*smoothstep(0.,2.,behind)*(1.-smoothstep(.1,2.4,abs(edge)))*(.65+.35*sin(5.*edge+behind-waveTime*6.));
 }
 if(waterState.w>0.001&&dot(delta,delta)<81.){float radius=length(delta);float ripple=sin(radius*5.-waveTime*10.);wake+=waterState.w*(1.-smoothstep(1.,8.,radius))*(.25+.22*ripple)*smoothstep(.2,1.5,radius);}
 vec2 q=p+vec2(1.6*sin(dot(p,vec2(.15,.128))+.5*waveTime),1.2*cos(dot(p,vec2(.097,-.21))-.69*waveTime));
 vec2 slope=vec2(.064*sin(dot(q,vec2(.53,.79))+waveTime*1.1),.054*cos(dot(q,vec2(.88,-.38))-waveTime*.89));
 if(dist<500.){
 vec2 fine=sin(vec2(dot(q,vec2(2.62,1.23)),dot(q,vec2(-1.4,3.7)))+waveTime*vec2(1.8,-2.2));
 slope+=.079*(1.-smoothstep(65.,500.,dist))*fine;
 }
 vec3 V=-viewRay/max(dist,.01);
 vec3 N=normalize(vec3(.66959,.10049,.73590)+vec3(-.1484,.9889,0.)*slope.x+vec3(-.72775,-.10922,.67709)*slope.y);
 float fres=pow(1.-clamp(dot(N,V),0.,1.),3.);
 vec3 R=reflect(-V,N);
 float sun=pow(max(0.,dot(R,czm_sunDirectionWC)),190.);
 vec3 base=mix(vec3(.009,.103,.17),vec3(.024,.25,.29),cover*.6+.12*sin(dot(p,vec2(.047,.029))));
 vec3 water=mix(base,vec3(.38,.65,.84),.1+.55*fres)+sun*vec3(1.,.92,.72);
 water*=waterFlow.z*(.98+.47*slope.x-.24*slope.y);
 return mix(vec4(mix(water,vec3(.9,1.,1.),min(1.,wake*.85)),smoothstep(.12,.86,cover)*(.82+.15*fres+.16*wake)*(1.-smoothstep(1400.,2300.,dist))),lake,smoothstep(240.,700.,dist));
}
`;
const waterUniforms = {
  hydroMap: {
    type: C.UniformType.SAMPLER_2D,
    value: new C.TextureUniform({
      typedArray: new Uint8Array(4),
      width: 1,
      height: 1,
      repeat: false,
    }),
  },
  waterCamera: { type: C.UniformType.VEC2, value: new C.Cartesian2() },
  waterState: { type: C.UniformType.VEC4, value: new C.Cartesian4() },
  waterFlow: { type: C.UniformType.VEC3, value: new V(0, 1, 1) },
};
const haze = new C.CustomShader({
  uniforms: waterUniforms,
  fragmentShaderText:
    "#define LOCAL_SHORE\n" +
    seaCode +
    `
void fragmentMain(FragmentInput fsInput,inout czm_modelMaterial material){
 vec3 eye=fsInput.attributes.positionEC;
 vec4 water=waterAt(eye);
 float t=smoothstep(390.,3200.,length(eye));
 vec3 gn=cross(dFdx(eye),dFdy(eye)); float shade=max(0.,dot(gn,czm_lightDirectionEC)/max(length(gn),.000001));
 vec3 sky=vec3(.445,.606,.76);float glow=max(dot(normalize(eye),czm_sunDirectionEC),0.);
 vec3 lit=material.diffuse*mix(vec3(.74,.85,1.03),vec3(1.3,1.14,.97),shade);
 material.diffuse=mix(mix(lit,water.rgb,water.a),sky,.74*t)+vec3(1.,.71,.43)*pow(glow,8.)*(.055+.35*t);
 if(waterFlow.z<.2){vec2 uvN=horizontal(czm_inverseViewRotation*eye)+waterCamera;vec2 gridN=uvN/5.;float lamp=fract(sin(dot(mod(floor(gridN),173.),vec2(1.5,23.4)))*1557.);float b=dot(lit,vec3(.3,.5,.2));float powerN=smoothstep(.14,.41,b)*smoothstep(.80,.96,lamp)*(1.-water.a);material.diffuse=material.diffuse*vec3(.014,.024,.057)+vec3(1.,.54,.18)*powerN*(1.-smoothstep(.06,.35,length(fract(gridN)-.5)))*(1.-t);}
}`,
});
let lakeMat;
function onlineWater() {
  lakeMat = g.material = new C.Material({
    fabric: {
      type: "ZurichLakes",
      uniforms: {
        hydroMap: "maps/hydro.png",
        waterCamera: new C.Cartesian2(),
        waterState: new C.Cartesian4(),
        waterFlow: new V(0, 1, 1),
      },
      source:
        seaCode +
        `
 czm_material czm_getMaterial(czm_materialInput inputData){
 czm_material mat=czm_getDefaultMaterial(inputData);
 vec4 w=waterAt(-inputData.positionToEyeEC);
 mat.diffuse=w.rgb;mat.alpha=w.a;return mat;
 }`,
    },
  });
}
const cameraXY = new C.Cartesian2(),
  waveData = new C.Cartesian4(),
  flowData = new V(),
  tmpCam = new V(),
  tmpJet = new V();
let waterClock = 0;
function waterStep(dt, jet) {
  if (!run) dt = 0;
  waterClock = (waterClock + dt) % 8192;
  M.multiplyByPoint(groundInverse, s.camera.positionWC, tmpCam);
  M.multiplyByPoint(groundInverse, jet, tmpJet);
  cameraXY.x = tmpCam.x;
  cameraXY.y = tmpCam.y;
  waveData.x = waterClock;
  waveData.y = tmpJet.x;
  waveData.z = tmpJet.y;
  waveData.w = clamp(1 - (flightPosition.altitude - ground) / 14, 0, 1) * clamp(spd / 26, 0, 1);
  flowData.x = velocity.x;
  flowData.y = velocity.y;
  flowData.z = [1, 0.73, 0.87,.13][day];
  if (local) {
    haze.setUniform("waterCamera", cameraXY);
    haze.setUniform("waterState", waveData);
    haze.setUniform("waterFlow", flowData);
  } else if (lakeMat)
    Object.assign(lakeMat.uniforms, {
      waterCamera: cameraXY,
      waterState: waveData,
      waterFlow: flowData,
    });
}

// Single-channel, direct local UV. Canton streaming retains the sparse atlas.
(async () => {
  try {
    const resp = await fetch("maps/shore.bin");
    const raw = await new Response(
      resp.body.pipeThrough(new DecompressionStream("gzip")),
    ).arrayBuffer();
    if (raw.byteLength !== 4096 * 4096) throw Error("shore");
    haze.setUniform(
      "hydroMap",
      new C.TextureUniform({
        typedArray: new Uint8Array(raw),
        pixelFormat: C.PixelFormat.RED,
        width: 4096,
        height: 4096,
        repeat: false,
      }),
    );
  } catch {
    const bitmap = await createImageBitmap(
      await (await fetch("maps/shore.png")).blob(),
    );
    const c = document.createElement("canvas");
    c.width = c.height = 4096;
    const ctx = c.getContext("2d");
    ctx.drawImage(bitmap, 0, 0);
    bitmap.close();
    haze.setUniform(
      "hydroMap",
      new C.TextureUniform({
        typedArray: new Uint8Array(
          ctx.getImageData(0, 0, 4096, 4096).data.buffer,
        ),
        width: 4096,
        height: 4096,
        repeat: false,
      }),
    );
  }
})().catch(() => msg("Uferdaten konnten nicht geladen werden"));
