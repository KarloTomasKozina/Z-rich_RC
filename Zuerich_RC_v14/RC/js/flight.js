let probing = false,
  nextProbe = 0;
launch();
const K = (k) => (keys[k] ? 1 : 0);
const locationScratch = new C.Cartographic();
s.preUpdate.addEventListener(() => {
  const now = performance.now(),
    dt = Math.min(0.14, (now - (last || now)) / 1000);
  last = now;
  selectAirframe();
  if(impact)settle(dt);
  if (photo) {
    soundFrame();
    blendStep();
    idle = true;
    return;
  }
  idle =
    !run && crashPhase!=="Aufprall" &&
    loaded &&
    outer?.ready &&
    Math.abs(camBlend - (fpv ? 1 : 0)) < 0.001;
  if (run && drawer.hidden) {
    for (let t = dt; t > 0 && run; t -= 1 / 120) {
      const step = Math.min(t, 1 / 120);
      advance(step);
    }
    if (
      local &&
      !started &&
      (lon < 8.505 || lon > 8.564 || lat < 47.356 || lat > 47.405)
    )
      online();
    if (local && (lon < 8.499 || lon > 8.57 || lat < 47.352 || lat > 47.409)) {
      setMode(false);
    }
    if (lon < 8.33 || lon > 9.02 || lat < 47.14 || lat > 47.715) {
      lon = clamp(lon, 8.331, 9.019);
      lat = clamp(lat, 47.141, 47.714);
      rotate(Z, Math.PI, true);
    }
  }
  if (run && drawer.hidden) {
    if (local && flightPosition.altitude - ground >= 35) contact(localHeight(), dt);
    if (!local) {
      const z = g.getHeight(
        C.Cartographic.fromDegrees(lon, lat, 0, locationScratch),
      );
      if (z > 285 && z < 1800 && Math.abs(z - ground) < 70) contact(z, dt);
      else {
        contact(ground, dt);
        if (terrain && now > nextProbe && !probing) {
          const id = seq,
            x = lon,
            y = lat;
          nextProbe = now + 1200;
          probing = true;
          C.sampleTerrainMostDetailed(terrain, [
            C.Cartographic.fromDegrees(x, y),
          ])
            .then(([p]) => {
              if (
                id === seq &&
                !local &&
                Math.abs(x - lon) + Math.abs(y - lat) < 0.001 &&
                p.height > 285 &&
                p.height < 1800
              )
                ground = p.height;
            })
            .catch(() => {})
            .finally(() => {
              probing = false;
            });
        }
      }
    }
  }
  clock += dt;
  if (clock > 0.12) {
    clock = 0;
    $("gas").textContent = Math.round(throttle * 100) + "%";
    $("sink").textContent = rolling
      ? "ROLL"
      : cobra
        ? "COBRA"
        : stalled
          ? "STALL"
          : (vertical > 0 ? "+" : "") + vertical.toFixed(1);
    $("sink").style.color = stalled ? "#ff9969" : "white";
    $("vel").textContent = Math.round(spd * 3.6);
    $("alt").textContent = Math.round(flightPosition.altitude - ground);
    $("hd").textContent =
      String(Math.round(heading) % 360).padStart(3, "0") + "°";
  }
  if (drawer.hidden && flightPosition.altitude > ground + 2400 && velocity.z > 0) velocity.z -= dt * 18;
  animate(run ? dt : dt * 0.6);
  soundFrame();
  blendStep();
});
let startLimit = performance.now() + 19000;
const off = s.postRender.addEventListener(() => {
  if (
    (loaded && outer?.ready && plane?.ready) ||
    performance.now() > startLimit
  ) {
    $("loading").style.opacity = 0;
    setTimeout(() => $("loading").remove(), 900);
    off();
  }
});
