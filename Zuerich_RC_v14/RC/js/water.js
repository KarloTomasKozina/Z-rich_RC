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
  surfaceEye: {type:C.UniformType.FLOAT,value:0},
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

 // Anchor facade bays to the same local tangent frame as the shoreline.
 vec3 delta=czm_inverseViewRotation*eye;
 vec3 localUp=vec3(.66961,.10049,.73589);
 vec2 xy=horizontal(delta)+waterCamera;
 float altitude=surfaceEye+dot(delta,localUp);
 vec3 n=czm_inverseViewRotation*gn/max(.000001,length(gn));
 float slope=abs(dot(n,localUp));
 float green=smoothstep(.015,.08,lit.g-max(lit.r,lit.b));
 float wall=(1.-smoothstep(.32,.57,slope))*(1.-water.a)*(1.-green);
 float roof=smoothstep(.46,.71,slope)*(1.-smoothstep(.93,.99,slope))*(1.-green)*(1.-water.a);
 float nearDetail=1.-smoothstep(125.,520.,length(eye));
 vec2 nxy=abs(horizontal(n));
 float along=nxy.x>nxy.y?xy.y:xy.x;
 float blockTint=fract(sin(dot(floor(xy/30.),vec2(.981,3.811)))*45.25);
 vec2 cell=vec2(along/2.84,altitude/3.22);
 vec2 coord=fract(cell)-.5;
 vec2 aa=clamp(fwidth(cell),vec2(.003),vec2(.22));
 vec2 grid=abs(coord);
 vec2 pane=1.-smoothstep(vec2(.22,.284)-aa,vec2(.22,.284)+aa,grid);
 float windowArea=pane.x*pane.y;
 float seed=fract(sin(dot(mod(floor(cell),271.),vec2(17.72,3.91)))*4312.);
 float drape=step(.48,seed)*smoothstep(seed-.82-aa.y,seed-.82+aa.y,coord.y);
 float bars=1.-smoothstep(.009,.018+aa.x,grid.x);
 float frame=1.-smoothstep(.015,.042+aa.x,abs(grid.x-.228));
 vec3 plaster=mix(lit,mix(vec3(.49,.545,.56),vec3(.76,.592,.39),blockTint),.42)*(.67+.38*shade);
 plaster*=1.-.21*smoothstep(.43,.49,grid.y);
 vec3 glass=mix(vec3(.047,.094,.13),vec3(.27,.35,.39),.4+coord.y*.6+seed*.22);
 glass=mix(glass,plaster,.66*drape);
 vec3 facade=mix(plaster,glass,windowArea*(1.-bars*.76));
 facade*=1.-frame*pane.y*.29;
 float tiles=fract(altitude*4.75);
 float courses=fract(along*3.15+floor(altitude*4.75)*.5);
 float roofDetail=1.-smoothstep(22.,98.,length(eye));
 float seams=1.-smoothstep(.02,.08+fwidth(tiles),tiles);
 vec3 roofing=mix(lit,vec3(.34,.16,.098),.38)*(.89+.18*shade-roofDetail*(.18*seams+.084*(1.-smoothstep(.01,.08,courses))));
 material.diffuse=mix(material.diffuse,roofing,roof*nearDetail);
 material.diffuse=mix(material.diffuse,facade,wall*nearDetail);
 if(waterFlow.z<.2){
   float lamp=smoothstep(.676,.71,seed)*windowArea*wall*(1.-.78*drape)*(1.-.8*bars);
   float glowRoom=.45+.45*(1.-smoothstep(.01,.32,length(coord-vec2(seed*.2-.1,.09))));
   material.diffuse=material.diffuse*vec3(.026,.042,.094)+mix(vec3(1.,.46,.15),vec3(1.,.81,.57),seed)*lamp*glowRoom*(1.-t);
 }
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
    haze.setUniform("surfaceEye",tmpCam.z);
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
