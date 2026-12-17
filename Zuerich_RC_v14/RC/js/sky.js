const halo = $("sunHalo"),
  solar = new V(),
  pixel = new C.Cartesian2();
function lightFrame() {
  const dir = s.context.uniformState.sunDirectionWC;
  if (day===3 || !dir || V.dot(s.camera.directionWC, dir) < 0.35) {
    halo.style.opacity = 0;
    return;
  }
  V.multiplyByScalar(dir, 60000, solar);
  V.add(s.camera.positionWC, solar, solar);
  if (!C.SceneTransforms.worldToWindowCoordinates(s, solar, pixel)) {
    halo.style.opacity = 0;
    return;
  }
  halo.style.transform =
    "translate3d(" + pixel.x.toFixed(1) + "px," + pixel.y.toFixed(1) + "px,0)";
  halo.style.opacity = fpv ? 0.67 : 0.85;
}
