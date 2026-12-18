// Stream one small orthophoto patch around the viewer, independently of the terrain.
let roofShader,
  patch,
  fetching = false,
  nextCheck = 0;
function makeRoofs() {
  roofShader = new C.CustomShader({
    lightingModel: C.LightingModel.UNLIT,
    uniforms: {
      orthoTex: {
        type: C.UniformType.SAMPLER_2D,
        value: new C.TextureUniform({
          typedArray: new Uint8Array([0, 0, 0, 0]),
          width: 1,
          height: 1,
        }),
      },
      patchUV: { type: C.UniformType.VEC3, value: new V(-1, -1, 0) },
      wallZ: { type: C.UniformType.FLOAT, value: 0 },
      cityEye: { type: C.UniformType.VEC2, value: new C.Cartesian2() },
      rangeM: {type:C.UniformType.FLOAT,value:2500},
      texLevel: {type:C.UniformType.FLOAT,value:3},
      tint: { type: C.UniformType.VEC3, value: new V(1, 1, 1) },
    },
    fragmentShaderText: `
 void fragmentMain(FragmentInput fsInput,inout czm_modelMaterial material){
 vec3 eyePos=fsInput.attributes.positionEC;
 if(length(eyePos)>rangeM)discard;float nightLight=0.;
 vec3 worldOffset=czm_inverseViewRotation*eyePos;
 vec3 normal=normalize(czm_inverseViewRotation*cross(dFdx(eyePos),dFdy(eyePos)));
 vec3 up=normalize(czm_viewerPositionWC);
 vec3 east=normalize(cross(vec3(0.,0.,1.),up));
 vec3 north=cross(up,east);
 vec2 offset=vec2(dot(worldOffset,east),dot(worldOffset,north));
 vec2 xy=cityEye+offset;
 float roof=smoothstep(.35,.68,abs(dot(normal,up)));
 float variant=fract(sin(dot(floor(xy/32.),vec2(1.7,8.8)))*253.1);
 vec3 tiles=mix(vec3(.22,.217,.21),vec3(.46,.16,.083),smoothstep(.25,.7,variant));
 vec2 uv=patchUV.xy+offset*patchUV.z;
 if(roof>.01&&patchUV.z>0.&&all(greaterThan(uv,vec2(0.)))&&all(lessThan(uv,vec2(1.)))){
 float stepUV=exp2(4.-texLevel)/1024.;vec4 sampleRoof=texture(orthoTex,(floor(uv/stepUV)+.5)*stepUV);
 float mask=sampleRoof.a*smoothstep(.0,.05,min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y)));
 tiles=mix(tiles,pow(sampleRoof.rgb,vec3(2.1))*1.12,mask);
 }
 // Sixteen facade families with five proportions and finish variants each.
 float d=length(eyePos);
 vec3 wallEast=vec3(-.14841629,.98892497,0.);
 vec3 wallNorth=vec3(-.72775006,-.10921958,.67709005);
 vec2 mapPos=cityEye+vec2(dot(worldOffset,wallEast),dot(worldOffset,wallNorth));
 float seed;
 #ifdef HAS_SELECTED_FEATURE_ID
 seed=float(fsInput.featureIds.SELECTED_FEATURE_ID);
 #else
 seed=dot(floor(mapPos/26.),vec2(19.,41.));
 #endif
 float id=mod(seed*37.+11.,80.);
 float family=floor(id/5.);
 float style=mod(id,5.);
 float w=style*.25;
 vec3 walls;
 if(family<1.)walls=mix(vec3(.86,.78,.63),vec3(.57,.64,.58),w);
 else if(family<2.)walls=mix(vec3(.29,.105,.064),vec3(.64,.33,.19),w);
 else if(family<3.)walls=mix(vec3(.47,.44,.40),vec3(.87,.84,.77),w);
 else if(family<4.)walls=mix(vec3(.22,.28,.33),vec3(.63,.7,.74),w);
 else if(family<5.)walls=mix(vec3(.78,.75,.69),vec3(.39,.42,.41),w);
 else if(family==5.)walls=mix(vec3(.22,.13,.08),vec3(.63,.48,.32),w);
 else if(family==6.)walls=mix(vec3(.93,.84,.67),vec3(.63,.75,.78),w);
 else if(family==7.)walls=mix(vec3(.17,.088,.056),vec3(.59,.32,.15),w);
 else if(family==8.)walls=mix(vec3(.32,.38,.42),vec3(.81,.78,.69),w);
 else if(family==9.)walls=mix(vec3(.88,.71,.48),vec3(.65,.35,.26),w);
 else if(family==10.)walls=mix(vec3(.095,.135,.16),vec3(.35,.44,.42),w);
 else if(family==11.)walls=mix(vec3(.69,.58,.43),vec3(.92,.89,.78),w);
 else if(family==12.)walls=mix(vec3(.35,.105,.07),vec3(.65,.41,.28),w);
 else if(family==13.)walls=mix(vec3(.35,.39,.41),vec3(.74,.77,.74),w);
 else if(family==14.)walls=mix(vec3(.64,.74,.67),vec3(.88,.68,.61),w);
 else walls=mix(vec3(.34,.29,.24),vec3(.76,.70,.61),w);
 if(roof<.95&&d<560.){
 float block=family==3.?1.65:family==4.?4.6:2.64;
 float floorH=(family==1.?3.74:3.06)+.16*style;
 if(family==7.||family==11.||family==15.)block=3.85;
 if(family==8.||family==13.){block=5.1;floorH+=.6;}
 if(family==10.)block=1.45;
 if(family==12.)floorH+=.9;
 // Fixed tangent axes avoid swimming details and large ECEF subtraction.
 float across=abs(dot(normal,wallEast))>abs(dot(normal,wallNorth))?mapPos.y:mapPos.x;
 vec2 bay=vec2(across/(block+.17*style),(wallZ+dot(worldOffset,cross(wallEast,wallNorth)))/floorH);
 vec2 f=fract(bay)-.5;
 vec2 a=abs(f);
 float aa=clamp(d*.00039,.006,.19);
 vec2 halfWin=vec2(.205+.018*style,.292+.01*style);
 if(family==1.)halfWin=vec2(.31,.35);
 if(family==2.)halfWin=vec2(.355,.28);
 if(family==3.)halfWin=vec2(.48,.448);
 if(family==4.)halfWin=vec2(.418,.314);
 if(family==6.)halfWin=vec2(.194+.012*style,.318);
 if(family==7.)halfWin=vec2(.252,.237+.015*style);
 if(family==8.)halfWin=vec2(.488,.213+.015*style);
 if(family==9.)halfWin=vec2(.249,.344);
 if(family==10.)halfWin=vec2(.366,.428);
 if(family==11.)halfWin=vec2(.272,.25);
 if(family==12.)halfWin=vec2(.359,.364);
 if(family==13.)halfWin=vec2(.443,.137+.016*style);
 if(family==14.)halfWin=vec2(.246,.305);
 if(family==15.)halfWin=vec2(.394,.386);
 float border=max(a.x-halfWin.x,a.y-halfWin.y);
 if(family==1.&&f.y>.18)border=max(border,length(vec2(f.x*.58,f.y-.18))-.17);
 if(family==9.&&f.y>.11)border=max(border,length(vec2(f.x*.94,f.y-.11))-.234);
 float windowMask=1.-smoothstep(-aa,aa,border);
 float frame=1.-smoothstep(.024-aa,.024+aa,border);
 float unit=fract(sin(dot(mod(floor(bay),127.),vec2(.91,2.43)))*231.5);
 float room=fract(unit*133.31);
 float blind=smoothstep(room-.53-aa,room-.53+aa,f.y)*step(.38,room);
 float curtain=smoothstep(.14-aa,.16+aa,abs(f.x+.03))*step(.56,unit);
 float lamp=1.-smoothstep(.04,.27,length(f-vec2(room*.18-.09,.1)));
 nightLight=windowMask*step(.72,unit)*(.46+.5*lamp+.21*room)*(1.-.73*blind)*(1.-.54*curtain);
 vec3 pane=mix(vec3(.036,.067,.091),vec3(.27,.39,.47),unit*.66+f.y*.29+.17);
 pane+=.27*pow(max(0.,dot(reflect(normalize(worldOffset),normal),czm_sunDirectionWC)),14.);
 if(unit>.9)pane=mix(pane,vec3(.82,.62,.39),.52);
 if(unit<.25&&f.y>unit-.12)pane=mix(pane,walls,.51);
 vec3 detail=walls;
 if(family==0.&&a.x<halfWin.x+.126&&a.y<halfWin.y)detail=mix(vec3(.08,.19,.145),vec3(.28,.084,.06),w);
 if(family==1.&&d<65.)detail*=.90+.1*smoothstep(0.,.18,fract(bay.y*28.));
 if(family==2.||family==4.)detail*=1.-.26*smoothstep(.438-aa,.438+aa,a.y);
 if(family==5.&&d<100.)detail*=.79+.21*smoothstep(.02,.21,fract(bay.x*16.));
 if(family>=6.){
 float fine=1.-smoothstep(65.,190.,d);
 float band=1.-smoothstep(.015,.019+aa,abs(a.y-.45));
 if(family==6.){ // half timber
 float brace=abs(a.x-.475+a.y*.37);
 detail=mix(detail,vec3(.144,.064,.036),.9*max(band,1.-smoothstep(.018,.025+aa,min(brace,.5-a.x))));}
 else if(family==7.){ // chalet
 detail*=1.-.28*fine*(1.-smoothstep(.0,.16,fract(bay.y*13.)));
 if(a.x>.266&&a.x<.416&&a.y<.294)detail=vec3(.075,.115,.092);}
 else if(family==8.)detail*=1.-.32*band;
 else if(family==9.)detail=mix(detail,vec3(.91,.83,.67),max(band,smoothstep(.408,.43+aa,a.x)));
 else if(family==10.)detail*=.72+.28*smoothstep(.42,.468,a.x);
 else if(family==11.){
 float z=bay.y*5.;float joint=min(fract(z),fract(bay.x*2.+.5*mod(floor(z),2.)));
 detail*=1.-.27*fine*(1.-smoothstep(.0,.055,joint));}
 else if(family==12.){if(a.x>.409)detail*=.64;detail*=1.-.31*band;}
 else if(family==13.)detail*=1.-fine*.23*smoothstep(.65,1.,fract(bay.x*28.));
 else if(family==14.){if(a.x>.32&&a.x<.39)detail*=.79;detail*=1.-.2*band;}
 else detail*=1.-.44*smoothstep(.408,.464,a.x);
 }
 vec3 trim=family==3.||family==5.?vec3(.065,.082,.09):vec3(.79,.76,.68);
 float mullion=1.-smoothstep(.008,.017+aa,min(a.x,abs(f.y-.105)));
 if(family==3.)mullion=0.;
 if(family==7.||family==10.||family==12.||family==15.)trim=vec3(.076,.088,.094);
 if(family==8.||family==12.||family==13.){
 float bars=abs(fract(bay.x*4.)-.5);
 mullion=1.-smoothstep(.028,.04+aa*2.,family==12.?min(bars,abs(fract(bay.y*4.)-.5)):bars);
 }
 if(family==10.)mullion=0.;
 if(family==11.)mullion=1.-smoothstep(.039,.055+aa,a.x);
 detail=mix(detail,trim,frame);
 detail=mix(detail,mix(pane,trim,mullion*(1.-smoothstep(30.,140.,d))),windowMask);
 if(family==4.&&f.y<-.09&&a.x<.465)detail=mix(detail,vec3(.14,.2,.22),.48);
 if(abs(f.y+halfWin.y+.036)<.022&&a.x<halfWin.x+.049&&family!=3.)detail=trim*.85;
 if(family==7.&&f.y<-.21)detail=mix(detail,walls*.56,.89);
 if(family==14.&&f.y<-.08&&f.y>-.32&&a.x<.312){
 float rail=1.-smoothstep(.065,.087+aa,abs(fract(bay.x*15.)-.5));
 detail=mix(detail,vec3(.07,.10,.11),f.y>-.115?.94:rail*(1.-smoothstep(45.,135.,d)));}
 if(family==15.&&f.y<-.115&&a.x<.398)detail=mix(detail,vec3(.115,.212,.226),.76);
 walls=mix(detail,walls*(family==3.?.56:.81),smoothstep(130.,560.,d));
 }else if(roof<.95)walls*=family==3.?.56:.81;
 float light=.63+.51*max(0.,dot(normal,czm_sunDirectionWC));
 vec3 col=mix(walls,tiles,roof)*light*tint;
 material.diffuse=mix(col,vec3(.54,.65,.74),smoothstep(650.,4000.,d)*.8);
 if(tint.x<.1)material.diffuse=col+nightLight*vec3(.95,.5,.18);
 }`,
  });
  return roofShader;
}
function merc(l, b) {
  return [
    ((l + 180) * 65536) / 360,
    (1 - Math.asinh(Math.tan(b * rad)) / Math.PI) * 32768,
  ];
}
async function fallbackPatch(x, y) {
  fetching = true;
  try {
    const c = document.createElement("canvas");
    c.width = c.height = 1024;
    const paint = c.getContext("2d");
    let ok = 0;
    await Promise.all(
      Array.from({ length: 16 }, async (_, n) => {
        const i = n % 4,
          j = n >> 2;
        try {
          const img = new Image();
          img.crossOrigin = "anonymous";
          img.src =
            "https://wmts.geo.admin.ch/1.0.0/ch.swisstopo.swissimage/default/current/3857/16/" +
            (x + i) +
            "/" +
            (y + j) +
            ".jpeg";
          await img.decode();
          paint.drawImage(img, i * 256, (3 - j) * 256, 256, 256);
          ok++;
        } catch {}
      }),
    );
    if (ok) {
      // Reorient individual JPEG rows to match bottom-up texture coordinates.
      const data = paint.getImageData(0, 0, 1024, 1024).data,
        raw = new Uint8Array(data.length);
      for (let j = 0; j < 1024; j++) {
        let k = (j ^ 255) * 4096;
        raw.set(data.subarray(k, k + 4096), j * 4096);
      }
      roofShader.setUniform(
        "orthoTex",
        new C.TextureUniform({
          typedArray: raw,
          width: 1024,
          height: 1024,
          repeat: false,
        }),
      );
      patch = [x, y];
    }
  } finally {
    fetching = false;
    if (!patch) nextCheck = performance.now() + 6000;
  }
}
let patchWorker,
  canTransfer =
    !!window.OffscreenCanvas &&
    !!window.createImageBitmap &&
    !!AbortSignal.timeout;
function refreshPatch(x, y) {
  if (!canTransfer) return fallbackPatch(x, y);
  fetching = true;
  if (!patchWorker) {
    patchWorker = new Worker("js/roof-worker.js");
    patchWorker.onerror = () => {
      canTransfer = false;
      dropPatch();
    };
    patchWorker.onmessage = ({ data: d }) => {
      fetching = false;
      if (!d.ok) {
        nextCheck = performance.now() + 5000;
        return;
      }
      const [a, b] = merc(lon, lat);
      if (local || Math.abs(a - d.x - 2) > 2 || Math.abs(b - d.y - 2) > 2)
        return;
      roofShader.setUniform(
        "orthoTex",
        new C.TextureUniform({
          typedArray: new Uint8Array(d.buffer),
          width: 1024,
          height: 1024,
          repeat: false,
        }),
      );
      patch = [d.x, d.y];
    };
  }
  patchWorker.postMessage([x, y]);
}
function dropPatch() {
  patchWorker?.terminate();
  patchWorker = null;
  fetching = false;
}
const roofUV = new V();
function roofsFrame() {
  if (local || !roofShader || !terrain || !buildings) return;
  const cam = s.camera.positionCartographic;
  const now = performance.now();
  if (now > nextCheck) {
    nextCheck = now + 450;
    roofShader.setUniform("rangeM",Math.min(cfg.range,effective("houses")));
    const [x, y] = merc(lon, lat);
    if (
      !fetching &&
      (!patch ||
        Math.abs(x - patch[0] - 2) > 1 ||
        Math.abs(y - patch[1] - 2) > 1)
    )
      refreshPatch(Math.round(x) - 2, Math.round(y) - 2);
    roofShader.setUniform(
      "tint",
      [new V(1, 1, 1), new V(1, 0.81, 0.67), new V(0.78, 0.86, 1),new V(.035,.055,.11)][day],
    );
  }
  if (patch) {
    const [x, y] = merc(cam.longitude / rad, cam.latitude / rad);
    roofShader.setUniform(
      "patchUV",
      V.fromElements(
        (x - patch[0]) / 4,
        1 - (y - patch[1]) / 4,
        65536 / (4 * 40075016.69 * Math.cos(cam.latitude)),
        roofUV,
      ),
    );
  }
  roofShader.setUniform("wallZ", tmpCam.z);
  roofShader.setUniform("cityEye", cameraXY);
}
