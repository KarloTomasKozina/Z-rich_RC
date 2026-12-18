let lakeBase;
let outer;
let local = true,
  city,
  started = false,
  loaded = false;
g.show = false;
const origin = C.Transforms.eastNorthUpToFixedFrame(
  V.fromDegrees(8.53515959536, 47.38333417, 450),
);
const groundInverse = M.inverseTransformation(origin, new M());
const matrix = M.multiplyByMatrix3(
  origin,
  C.Matrix3.fromRotationZ(-0.013992),
  new M(),
);
async function loadDistrict(name) {
  const url = await mapMesh("maps/" + name + ".glb");
  try {
    const m = await C.Model.fromGltfAsync({
      url,
      customShader: haze,
      incrementallyLoadTextures: false,
      modelMatrix: matrix,
      forwardAxis: C.Axis.X,
      shadows: C.ShadowMode.DISABLED,
    });
    m.show = local;
    m.color = C.Color.fromCssColorString(
      ["#ffffff", "#ffca9c", "#d4e5ff","#ffffff"][day],
    );
    return s.primitives.add(m);
  } finally {
    URL.revokeObjectURL(url);
  }
}
loadDistrict("Center")
  .then((m) => {
    city = m;
    m.readyEvent.addEventListener(() => {
      loaded = true;
      if (local) msg("");
    });
  })
  .catch(() => msg("Stadtmodell fehlt · Kanton für Onlinekarte wählen"));
loadDistrict("City")
  .then((m) => (outer = m))
  .catch(() => msg("Äusseres Stadtgebiet nicht geladen"));
function online() {
  if (started) return;
  started = true;
  onlineWater();
  v.imageryLayers.addImageryProvider(
    new C.UrlTemplateImageryProvider({
      url: "https://wmts.geo.admin.ch/1.0.0/ch.swisstopo.swissimage/default/current/3857/{z}/{x}/{y}.jpeg",
      minimumLevel: 7,
      maximumLevel: 19,
      rectangle: C.Rectangle.fromDegrees(5.96, 45.82, 10.49, 47.81),
    }),
  );
  C.CesiumTerrainProvider.fromUrl(base + "terrain.3d/v1/", {
    requestVertexNormals: true,
  })
    .then((t) => {
      terrain = t;
      v.terrainProvider = t;
      if (!run && !local) warp(spot);
      if (!local) msg("Luftbilder werden geladen …");
      setTimeout(() => msg(""), 6800);
    })
    .catch(() => msg("Onlinekarte nicht erreichbar · Stadt wählen"));
  C.Cesium3DTileset.fromUrl(base + "swissbuildings3d.3d/v1/tileset.json", {
    customShader: makeRoofs(),
    preferLeaves: false,
    cullRequestsWhileMoving: false,
    foveatedTimeDelay: .08,
    foveatedConeSize: .25,
    preloadWhenHidden: false,
    dynamicScreenSpaceErrorDensity: 0.002,
    dynamicScreenSpaceErrorFactor: 32,
    maximumScreenSpaceError: eco ? 32 : mobile ? 24 : 16,
    maximumCacheOverflowBytes: 32 * 1048576,
    cacheBytes: (mobile ? 80 : 160) * 1048576,
    dynamicScreenSpaceError: true,
  })
    .then((t) => {
      s.primitives.add(t);
      buildings = t;
      applySetup();
      t.show = !local;
    })
    .catch(() => msg("Gebäude nicht erreichbar"));
}
let buildings;
function setMode(off) {
  if (local !== off) blendMap();
  if (lakeBase) lakeBase.show = off;
  local = off;
  if(baseLand)baseLand.show=local;
  if (local) {
    dropPatch();
    buildings?.trimLoadedTiles();
  }

  if (outer) outer.show = local;
  if (city) city.show = local;
  g.show = !local;
  if (buildings) buildings.show = !local;
  $("mode").textContent = local ? "Kanton" : "Stadt";
  if (typeof applySetup==="function")applySetup();
  if (!local) {
    online();
    msg("Kanton · Luftbilder laden …");
    setTimeout(() => {
      if (!local && !terrain)
        msg("Langsame Verbindung · Stadt funktioniert offline");
    }, 12000);
  } else msg(loaded ? "" : "Stadtmodell lädt …");
}
$("mode").onclick = () => {
  setMode(!local);
  warp(local ? spots[0] : spot===apronSpot ? spots[3] : spot);
};
function warp(o) {
  if (loaded) blendMap();
  if(o===apronSpot&&!local)setMode(true);
  if (local && o!==apronSpot && !spots.slice(0, 4).includes(o)) setMode(false);
  spot = o;
  [lon, lat] = o.slice(1);
  ground = o[3] || 800;
  flightPosition.altitude = ground + (local ? 78 : 120);
  heading = o===apronSpot?180:o === spots[3] ? 157 : 70;
  if (local && o === spots[3]) {
    ground = localHeight();
    flightPosition.altitude = ground + 5;
  }
  if (typeof resetPose === "function") resetPose();
  pitch = bank = 0;
  spd = 18;
  $("place").textContent = o[0];
  $("finder").hidden = true;
  play(false);
  if (typeof launch === "function") launch();
  let id = ++seq;
  if (!local && terrain)
    C.sampleTerrainMostDetailed(terrain, [C.Cartographic.fromDegrees(lon, lat)])
      .then(([p]) => {
        if (seq === id && !run && isFinite(p.height)) {
          ground = p.height;
          flightPosition.altitude = ground + 105;
        }
      })
      .catch(() => {});
}
const apronSpot=["Zürichsee · Hangar 01",8.5437,47.359,453];
spots.push(apronSpot);
warp(apronSpot);
function sun() {
  s.backgroundColor=C.Color.fromCssColorString(day===3?"#091128":"#bdd8ea");
  v.clock.currentTime = C.JulianDate.fromIso8601(
    "2026-06-20T" + ["12", "18", "05","22"][day] + ":00:00Z",
  );
  $("light").textContent = ["Tag", "Abend", "Früh","Nacht"][day];
  if (city)
    city.color = C.Color.fromCssColorString(
      ["#ffffff", "#ffca9c", "#d4e5ff","#ffffff"][day],
    );
  if (outer && city) outer.color = city.color;
  if (lakeBase && city) lakeBase.color = city.color;
  if (v.imageryLayers.length)
    v.imageryLayers.get(0).brightness = [1, 0.88, 0.94, 0.38][day];
}
sun();
$("light").onclick = () => {
  day = (day + 1) % 4;
  hour=[12,18,5,22][day];
  sun();
};
const inverseCity = M.inverseTransformation(matrix, new M());
C.Model.fromGltfAsync({
  url: "maps/Lake.glb",
  modelMatrix: origin,
  forwardAxis: C.Axis.X,
  customShader: haze,
  shadows: C.ShadowMode.DISABLED,
})
  .then((m) => {
    lakeBase = s.primitives.add(m);
    m.show = local;
  })
  .catch(() => {});
let changeUntil = 0;
function blendMap() {
  const veil = $("veil");
  changeUntil = performance.now() + 2600;
  veil.style.transition = "opacity .16s";
  veil.style.opacity = run ? ".39" : ".67";
}
function blendStep() {
  if (!changeUntil) return;
  const left = changeUntil - performance.now();
  if (left < 0 || (left < 2200 && (local || (g.tilesLoaded && terrain)))) {
    changeUntil = 0;
    $("veil").style.transition = "opacity .8s";
    $("veil").style.opacity = "0";
  }
}
let baseLand;
C.Model.fromGltfAsync({url:'maps/Base.glb',modelMatrix:matrix,forwardAxis:C.Axis.X,customShader:haze,shadows:C.ShadowMode.DISABLED}).then(m=>{baseLand=s.primitives.add(m);m.show=local});
spots.push(['Kloten',8.587,47.45,491],['Bülach',8.54,47.517,470],['Pfäffikon ZH',8.785,47.365,574],['Wädenswil',8.673,47.229,510],['Meilen',8.645,47.27,470],['Dübendorf',8.62,47.398,490],['Regensberg',8.438,47.483,680],['Greifensee',8.676,47.357,490],['Horgen',8.6,47.26,500],['Eglisau',8.516,47.575,440]);
