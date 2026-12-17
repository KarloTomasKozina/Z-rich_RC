(() => {
  const p = WebGL2RenderingContext.prototype,
    bound = {},
    textures = new Map(),
    buffers = new Map(),
    shaders = [],
    orig = {},
    units = {};
  let active = 33984;
  const hook = (n, f) => {
    orig[n] = p[n];
    p[n] = function (...a) {
      const r = orig[n].apply(this, a);
      f(this, a);
      return r;
    };
  };
  hook("activeTexture", (_, a) => (active = a[0]));
  hook("bindTexture", (_, a) => (units[active + ":" + a[0]] = a[1]));
  const tex = (t) => units[active + ":" + t];
  hook("texImage2D", (gl, a) => {
    const obj = tex(a[0]);
    if (!obj || a[1] !== 0 || a[0] !== 3553) return;
    const w = a.length === 6 ? a[5]?.width : a[3],
      h = a.length === 6 ? a[5]?.height : a[4];
    const bytes =
      { 6403: 1, 33321: 1, 33323: 2, 34836: 16, 34842: 8, 33189: 2 }[a[2]] || 4;
    if (w && h) textures.set(obj, { bytes: w * h * bytes, mips: false });
  });
  hook("generateMipmap", (_, a) => {
    const t = textures.get(tex(a[0]));
    if (t) t.mips = true;
  });
  hook("deleteTexture", (_, a) => textures.delete(a[0]));
  hook("bindBuffer", (_, a) => (bound[a[0]] = a[1]));
  hook("bufferData", (_, a) => {
    if (bound[a[0]])
      buffers.set(bound[a[0]], a[1]?.byteLength || Number(a[1]) || 0);
  });
  hook("deleteBuffer", (_, a) => buffers.delete(a[0]));
  for (const n of [
    "compileShader",
    "linkProgram",
    "getProgramParameter",
    "getShaderParameter",
  ]) {
    const fn = p[n];
    p[n] = function (...a) {
      const t = performance.now(),
        r = fn.apply(this, a);
      shaders.push(performance.now() - t);
      return r;
    };
  }
  window.residency = () => ({
    texMiB:
      Array.from(textures.values()).reduce(
        (s, x) => s + x.bytes * (x.mips ? 4 / 3 : 1),
        0,
      ) / 1048576,
    buffersMiB:
      Array.from(buffers.values()).reduce((x, y) => x + y, 0) / 1048576,
    maxShader: Math.max(0, ...shaders),
    shaderCalls: shaders.length,
  });
})();
