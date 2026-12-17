// The worker owns at most one patch and its 16 decoded source tiles.
const tiles = new Map(),
  surface = new OffscreenCanvas(1024, 1024);
const ctx = surface.getContext("2d", { willReadFrequently: true });
ctx.setTransform(1, 0, 0, -1, 0, 1024);
onmessage = async ({ data: [x, y] }) => {
  let next = 0,
    ok = 0;
  for (const [k, img] of tiles) {
    const [i, j] = k.split("/").map(Number);
    if (i < x || j < y || i >= x + 4 || j >= y + 4) {
      img.close();
      tiles.delete(k);
    }
  }
  ctx.clearRect(0, 0, 1024, 1024);
  async function decode() {
    while (next < 16) {
      const n = next++,
        i = n % 4,
        j = n >> 2,
        key = x + i + "/" + (y + j);
      try {
        let img = tiles.get(key);
        if (!img) {
          const r = await fetch(
            "https://wmts.geo.admin.ch/1.0.0/ch.swisstopo.swissimage/default/current/3857/16/" +
              key +
              ".jpeg",
            { signal: AbortSignal.timeout(8000) },
          );
          if (!r.ok) continue;
          img = await createImageBitmap(await r.blob());
          tiles.set(key, img);
        }
        ctx.drawImage(img, i * 256, j * 256, 256, 256);
        ok++;
      } catch {}
    }
  }
  await Promise.all([decode(), decode()]);
  if (!ok) return postMessage({ ok });
  const buffer = ctx.getImageData(0, 0, 1024, 1024).data.buffer;
  postMessage({ ok, x, y, buffer }, [buffer]);
};
