const flightPosition={altitude:0.01};
var photo = false,
  prevScale;
var eco = false;
const $ = (id) => document.getElementById(id),
  C = window.Cesium;
if (!C)
  $("notice").textContent = "Internetverbindung prüfen und Seite neu laden";
const V = C.Cartesian3,
  M = C.Matrix4,
  rad = Math.PI / 180,
  clamp = (x, a, b) => Math.max(a, Math.min(b, x)),
  mobile = matchMedia("(pointer: coarse)").matches;
const v = new C.Viewer("map", {
    contextOptions: { webgl: { powerPreference: "high-performance" } },
    scene3DOnly: true,
    baseLayer: false,
    animation: false,
    timeline: false,
    geocoder: false,
    baseLayerPicker: false,
    homeButton: false,
    sceneModePicker: false,
    navigationHelpButton: false,
    fullscreenButton: false,
    infoBox: false,
    selectionIndicator: false,
    shadows: false,
    orderIndependentTranslucency: false,
    msaaSamples: 1,
  }),
  s = v.scene,
  g = s.globe;
s.skyBox.show = false;
s.moon.show = false;
s.backgroundColor = C.Color.fromCssColorString("#bdd8ea");
s.screenSpaceCameraController.enableInputs = false;
s.camera.frustum.near = 0.08;
s.camera.frustum.fov = 64 * rad;
s.postProcessStages.fxaa.enabled = true;
g.depthTestAgainstTerrain = true;
g.maximumScreenSpaceError = mobile ? 4 : 2.5;
function nativeScale() {
  return Math.min(1, Math.sqrt(4147200 / (innerWidth * innerHeight)));
}
v.resolutionScale = nativeScale();
g.tileCacheSize = 200;
C.RequestScheduler.requestsByServer["wmts.geo.admin.ch:443"] = 14;
C.RequestScheduler.requestsByServer["3d.geo.admin.ch:443"] = 14;
g.enableLighting = true;
s.fog.density = 0.00016;
s.shadowMap.maximumDistance = 240;
s.shadowMap.size = mobile ? 1024 : 2048;
const base = "https://3d.geo.admin.ch/ch.swisstopo.",
  spots = [
    ["Zürich Nord · Werkhof",8.544959,47.395116,538.38],
    ["Zürich HB", 8.5402, 47.3782, 455],
    ["Bürkliplatz", 8.541, 47.3669, 455],
    ["Zürichsee · Wasserflug", 8.5437, 47.359, 456],
    ["Winterthur", 8.724, 47.499, 488],
    ["Uster", 8.718, 47.349, 514],
    ["Wallisellen", 8.593, 47.414, 482],
    ["Uetliberg", 8.491, 47.349, 917],
    ["Rheinfall", 8.615, 47.677, 420],
    ["Rapperswil · See", 8.81, 47.225, 456],
  ];
var lon,
  lat,
  heading,
  pitch,
  bank,
  spd,
  run = false,
  fpv = false,
  plane,
  ground,
  last,
  spot,
  terrain,
  seq = 0,
  keys = {},
  x = 0,
  y = 0,
  clock = 0,
  day = 1;
function msg(t) {
  $("notice").textContent = t;
}
function play(a) {
  if(a&&(!plane?.ready||!hangarShell.ready||!wheels.ready))return;
  if (a && typeof impact !== "undefined" && impact) {
    warp(spot);
    launch();
  }
  run = a;
  if(!a&&typeof targetGlance!=="undefined")targetGlance=0;
  document.body.classList.toggle("flying",a);
  if(a) document.body.classList.remove("home");
  if(typeof syncMenu==="function")syncMenu();
  if (!a && typeof setPhoto === "function") setPhoto(false);
  if (!run) document.body.classList.remove("clear");
  $("card").hidden = a;
  if(typeof applyInstruments==="function")applyInstruments()
  if(!a&&document.pointerLockElement)document.exitPointerLock()
  $("pause").lastChild.textContent=a?"Pause":"Start";
  $("go").textContent = document.body.classList.contains("home")?"Fly  ↗":"Resume  ↗";
  keys = {};
  x = y = 0;
  $("dot").style.transform = "";
}
