// One browser clock. Accumulate deadlines rather than waiting a whole extra refresh on rounding errors.
v.useDefaultRenderLoop = false;
let deadline = 0,
  idle = false,
  force = true,
  dirty = true,
  startTime = 0,
  count = 0;
const fpsReadout = $("fps");
function wake() {
  force = true;
  idle = false;
  s.requestRender();
}
for (const event of ["pointerdown", "keydown", "visibilitychange", "resize"])
  window.addEventListener(event, wake);
new ResizeObserver(() => {
  dirty = true;
  wake();
}).observe(v.container);
v.resize();
function present(timestamp) {
  if (document.hidden) {
    deadline = 0;
    last = 0;
    requestAnimationFrame(present);
    return;
  }
  const interval = 1000 / (idle ? 8 : cfg.fps);
  if (force || timestamp >= deadline - 1.8) {
    if (dirty) {
      v.resize();
      dirty = false;
    }
    deadline =
      force || timestamp - deadline > interval
        ? timestamp + interval
        : deadline + interval;
    force = false;
    renderTimed();
  }
  requestAnimationFrame(present);
}
s.postRender.addEventListener(() => {
  if (!run || photo) {
    startTime = count = 0;
    if (fpsReadout.textContent !== "PAUSE") fpsReadout.textContent = "PAUSE";
    return;
  }
  let t = performance.now();
  if (!startTime) {
    startTime = t;
    count = 0;
    return;
  }
  count++;
  if (t - startTime >= 1000) {
    fpsReadout.textContent =
      ((1000 * count) / (t - startTime)).toFixed(1) + " FPS";
    startTime = t;
    count = 0;
  }
});
// start.js schedules the first frame after all scene owners are ready.
// Frame budget with hysteresis. HUD remains at screen resolution.
document.addEventListener("visibilitychange", () => {
  budgetStart = startTime = count = frames = headroom = 0;
  last = deadline = 0;
});
let pressure=0,budgetStart = 0,
  frames = 0,
  headroom = 0;
s.postRender.addEventListener(() => {
  const now = performance.now();
  if (!run || !drawer.hidden || photo || !budgetStart) {
    budgetStart = now;
    frames = headroom = 0;
    return;
  }
  frames++;
  if (now - budgetStart < 820) return;
  const rate = (frames * 1000) / (now - budgetStart);
  budgetStart = now;
  frames = 0;
  const slow=rate<cfg.fps*.88||gpuMs>1150/cfg.fps||cpuMs>1150/cfg.fps||
    (performance.memory&&performance.memory.usedJSHeapSize>performance.memory.jsHeapSizeLimit*.8);
  headroom=slow||rate<cfg.fps*.97?0:headroom+1;
  pressure=slow?pressure+1:0;
  const direction=pressure>=3?-1:headroom>=7?1:0;
  if(!direction)return;
  const next=clamp(quality+direction/6,0,1);
  pressure=headroom=0;
  if(next!==quality){quality=next;applySetup()}
});
applySetup()
