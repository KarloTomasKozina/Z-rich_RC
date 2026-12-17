const jetSize = 1.5;
C.Model.fromGltfAsync({
  url: "aircraft/165_LOD1.glb",
  forwardAxis: C.Axis.X,
  scale: (jetSize * 1.8) / 46.8,
  shadows: C.ShadowMode.ENABLED,
})
  .then((m) => {
    stockPlane = s.primitives.add(m);
    if (!plane) plane = stockPlane;
  })
  .catch((e) => {
    console.error(e);
    msg("Modell konnte nicht laden");
  });
let stockPlane, plume, customPose;
const alignedModel = new M();
function airframePose(frame) {
  return customPose ? M.multiplyTransformation(frame, customPose, alignedModel) : frame;
}
const nozzle = M.fromTranslation(new V(0.852 * jetSize, 0, 0)),
  plumeMatrix = new M(),
  jetScale = new V(),
  jetColor = new C.Color(1, 1, 1, 1);
const exhaustShader = new C.CustomShader({
  uniforms: {
    jetTime: {type:C.UniformType.FLOAT,value:0},
    jetHeat: {type:C.UniformType.FLOAT,value:0}
  },
  fragmentShaderText: `
  void fragmentMain(FragmentInput fsInput, inout czm_modelMaterial material) {
    vec3 p = fsInput.attributes.positionMC;
    float axial = clamp(p.x,0.,1.);
    float wave = sin(29.*p.x-jetTime*24.+sin(53.*p.y+jetTime*9.));
    float ripple = sin(57.*p.x+31.*p.z-jetTime*37.);
    float core = 1.-smoothstep(.018,.09,length(p.yz));
    float glow = (.55+.35*core+.08*wave+.04*ripple)*(1.-axial*.68);
    material.emissive += glow*mix(vec3(1.,.26,.06),vec3(.48,.73,1.),core*jetHeat);
    material.alpha *= (1.-smoothstep(.68,1.04,p.x))*(.83+.12*wave);
  }`
});
C.Model.fromGltfAsync({
  customShader:exhaustShader,
  url: "aircraft/Plume.glb",
  forwardAxis: C.Axis.X,
  show: false,
  shadows: C.ShadowMode.DISABLED,
}).then((model) => {
  plume = s.primitives.add(model);
});
function burner() {
  if (!plume) return;
  const heat = clamp((motor - 0.56) / 0.44, 0, 1);
  const power = heat * heat * (3 - 2 * heat);
  plume.show = !!plane?.ready && camBlend < 0.12 && !impact && power > 0.005;
  if (!plume.show) return;
  exhaustShader.setUniform("jetTime",elapsed);
  exhaustShader.setUniform("jetHeat",power);
  const shimmer =
    1 + 0.034 * Math.sin(43 * elapsed) + 0.018 * Math.sin(77 * elapsed);
  jetScale.x = (0.07 + 0.86 * power) * shimmer;
  jetScale.y = jetScale.z = (0.52 + 0.32 * power) * shimmer;
  V.multiplyByScalar(jetScale, jetSize, jetScale);
  M.multiplyTransformation(modelScratch, nozzle, plumeMatrix);
  plume.modelMatrix = M.multiplyByScale(plumeMatrix, jetScale, plumeMatrix);
  jetColor.green=.66+.23*power;jetColor.blue=.45+.43*power;
  jetColor.alpha = Math.min(1, power * 1.85);
  plume.color = jetColor;
}
let hullScale=1, surfaces=[];
const hinge=new C.Matrix3(), deflection=new M();
function animateSurfaces(){
  for(const part of surfaces){
    const angle = part.input==='rudder' ? yawRate*.36 :
      part.input==='elevator' ? liftRate*.27 : rollRate*(part.input==='leftWing'?.1:-.1);
    if(part.input==='rudder') C.Matrix3.fromRotationY(angle,hinge);
    else C.Matrix3.fromRotationX(angle,hinge);
    M.fromRotationTranslation(hinge,V.ZERO,deflection);
    part.node.matrix=M.multiplyTransformation(part.rest,deflection,part.matrix);
  }
}
let nearAir, cruiseAir, usingNear;
function selectAirframe() {
  if (!plane?.ready) return;
  if(customPose){animateSurfaces();return}
  if (!nearAir) {
    nearAir = ["165 | Airframe", "165 | Canopy"].map((name) =>
      plane.getNode(name),
    );
    cruiseAir = ["Cruise0", "Cruise1"].map((name) => plane.getNode(name));
  }
  const close =
    fpv || photo || !run || effective("lod")===4 || (effective("lod")>1 && s.canvas.width >= (usingNear ? 1000 : 1120));
  if (close === usingNear) return;
  usingNear = close;
  for (let i = 0; i < 2; i++) {
    nearAir[i].show = close;
    cruiseAir[i].show = !close;
  }
}
