window.stats = { calls: 0, tri: 0, links: 0, linkMS: 0 };
const proto = WebGL2RenderingContext.prototype;
for (const name of [
  "drawArrays",
  "drawElements",
  "drawArraysInstanced",
  "drawElementsInstanced",
  "linkProgram",
  "compileShader",
]) {
  const fn = proto[name];
  proto[name] = function (...args) {
    if (name.startsWith("draw")) {
      stats.calls++;
      if (args[0] === 4)
        stats.tri +=
          (args[name.startsWith("drawArrays") ? 2 : 1] *
            (name.endsWith("Instanced") ? args.at(-1) : 1)) /
          3;
      return fn.apply(this, args);
    }
    const t = performance.now(),
      result = fn.apply(this, args);
    stats.links++;
    stats.linkMS += performance.now() - t;
    return result;
  };
}
