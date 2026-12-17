// Optional rolling frame-time sample. No WebGL readbacks.
let meterEnabled = !!cfg.stats,
  track = 0,
  filled = 0,
  lastFrame = 0,
  nextMeter = 0;
const bufferMs = new Float32Array(300);
addEventListener("keydown", (e) => {
  if (e.code !== "KeyI" || e.repeat || !$("finder").hidden) return;
  meterEnabled = !meterEnabled;
  $("meter").hidden = !meterEnabled;
  lastFrame = filled = track = 0;
});
s.postRender.addEventListener(() => {
  if (!meterEnabled) return;
  if (!run || photo || document.hidden) {
    lastFrame = 0;
    return;
  }
  const t = performance.now();
  if (lastFrame) {
    bufferMs[track++] = t - lastFrame;
    track %= 300;
    filled = Math.min(300, filled + 1);
  }
  lastFrame = t;
  if (t < nextMeter || filled < 2) return;
  nextMeter = t + 1000;
  const a = bufferMs.slice(0, filled).sort(),
    mean = a.reduce((x, y) => x + y) / filled;
  const count = Math.ceil(filled * 0.01),
    low = (1000 * count) / a.slice(-count).reduce((x, y) => x + y);
  $("meter").textContent = [
    local ? "STADT" : "KANTON",
    s.canvas.width + " × " + s.canvas.height,
    filled + " Frames",
    mean.toFixed(1) + " ms Ø",
    "P95 " + a[Math.ceil(0.95 * filled) - 1].toFixed(1) + " ms",
    filled >= 100 ? "1% Low " + low.toFixed(1) + " FPS" : "1% Low …",
    metrics(),
  ].join("   ·   ");
});
document.addEventListener("visibilitychange", () => (lastFrame = 0));
$("meter").hidden=!meterEnabled
