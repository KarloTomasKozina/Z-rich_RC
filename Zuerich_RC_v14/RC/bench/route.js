async (mode) => {
  cfg.auto=0;applySetup();
  const start = performance.now(),
    gl = s.context._gl;
  play(true);
  throttle = motor = 1;
  fpv = mode === "cockpit";
  const gpu = gl.getExtension("EXT_disjoint_timer_query_webgl2");
  const times = [],
    queue = [];
  let i = 0,
    rows = [],
    cpu = 0,
    now = 0,
    prev = 0;
  pilot = () => {
    lon = 8.53516 + Math.min(i / 100, 1) * 0.005;
    lat = 47.38333;
    flightPosition.altitude = 560;
  };
  capResolution();
  function capResolution() {
    v.resolutionScale = typeof nativeScale === "function" ? nativeScale() : 0.55;
    dirty = true;
  }
  const render = v.render.bind(v);
  return new Promise((resolve) => {
    v.render = () => {
      const t = performance.now();
      stats.calls = stats.tri = 0;
      const q = gpu && gl.createQuery();
      if (q) gl.beginQuery(gpu.TIME_ELAPSED_EXT, q);
      render();
      if (q) {
        gl.endQuery(gpu.TIME_ELAPSED_EXT);
        queue.push(q);
        while (
          queue.length &&
          gl.getQueryParameter(queue[0], gl.QUERY_RESULT_AVAILABLE)
        ) {
          let r = queue.shift();
          if (!gl.getParameter(gpu.GPU_DISJOINT_EXT))
            times.push(gl.getQueryParameter(r, gl.QUERY_RESULT) / 1e6);
          gl.deleteQuery(r);
        }
      }
      const dt = performance.now() - t;
      if (++i > 15) rows.push([t - prev, dt, stats.calls, stats.tri]);
      prev = t;
      if (i === 115) {
        v.render = render;
        const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;
        const col = (n) => rows.map((r) => r[n]);
        const ms = col(0).sort((a, b) => b - a);
        resolve({
          start,
          fps: 1000 / mean(ms),
          low: 1000 / ms[0],
          p95: ms[4],
          submit: mean(col(1)),
          calls: mean(col(2)),
          tri: mean(col(3)),
          width: s.canvas.width,
          heap: performance.memory.usedJSHeapSize / 1048576,
          grid:
            grids.reduce(
              (n, g) =>
                n +
                Object.values(g).reduce((k, a) => k + (a.byteLength || 0), 0),
              0,
            ) / 1048576,
          gpu: times.length > 15 ? mean(times.slice(15)) : null,
          samples: times.length,
          links: stats.links,
          linkMS: stats.linkMS,
          rows,
        });
      }
    };
  });
};
