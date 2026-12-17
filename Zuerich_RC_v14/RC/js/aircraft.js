const jetSize = 1.5;
C.Model.fromGltfAsync({
  url: "aircraft/165_LOD1.glb",
  forwardAxis: C.Axis.X,
  scale: (jetSize * 1.8) / 46.8,
  shadows: C.ShadowMode.ENABLED,
})
  .then((m) => {
    plane = s.primitives.add(m);
  })
  .catch((e) => {
    console.error(e);
    msg("Modell konnte nicht laden");
  });
let plume;
const nozzle = M.fromTranslation(new V(0.852 * jetSize, 0, 0)),
  plumeMatrix = new M(),
  jetScale = new V(),
  jetColor = new C.Color(1, 1, 1, 1);
C.Model.fromGltfAsync({
  url: "aircraft/Plume.glb",
  forwardAxis: C.Axis.X,
  show: false,
  shadows: C.ShadowMode.DISABLED,
}).then((model) => {
  plume = s.primitives.add(model);
});
function burner() {
  if (!plume) return;
  const power = clamp((motor - 0.68) / 0.32, 0, 1);
  plume.show = !!plane?.ready && camBlend < 0.12 && !impact && power > 0.005;
  if (!plume.show) return;
  const shimmer =
    1 + 0.034 * Math.sin(43 * elapsed) + 0.018 * Math.sin(77 * elapsed);
  jetScale.x = (0.07 + 0.86 * power) * shimmer;
  jetScale.y = jetScale.z = (0.52 + 0.32 * power) * shimmer;
  V.multiplyByScalar(jetScale, jetSize, jetScale);
  M.multiplyTransformation(plane.modelMatrix, nozzle, plumeMatrix);
  plume.modelMatrix = M.multiplyByScale(plumeMatrix, jetScale, plumeMatrix);
  jetColor.green=.66+.23*power;jetColor.blue=.45+.43*power;
  jetColor.alpha = Math.min(1, power * 1.85);
  plume.color = jetColor;
}
let nearAir, cruiseAir, usingNear;
function selectAirframe() {
  if (!plane?.ready) return;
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
