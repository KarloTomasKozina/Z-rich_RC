// Build a compact triangle index away from the render thread.
onmessage = ({ data: b }) => {
  const len = new DataView(b).getUint32(12, true),
    g = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 20, len)));
  const view = (i, T) => {
    let a = g.accessors[i];
    return new T(
      b,
      28 + len + g.bufferViews[a.bufferView].byteOffset,
      a.count * (a.type === "VEC3" ? 3 : 1),
    );
  };
  let n = 0,
    total = 0;
  for (const m of g.meshes) {
    const p = m.primitives[0];
    n += g.accessors[p.indices].count;
    total += g.accessors[p.attributes.POSITION].count;
  }
  const tri = new Float32Array(total * 3),
    ix = new Uint32Array(n),
    starts = new Uint32Array(512 * 512 + 1);
  let o = 0,
    q = 0;
  for (const mesh of g.meshes) {
    const p = mesh.primitives[0],
      xyz = view(p.attributes.POSITION, Float32Array),
      base = o;
    for (let i = 0; i < xyz.length; i += 3) {
      tri[o++] = xyz[i];
      tri[o++] = xyz[i + 2];
      tri[o++] = xyz[i + 1];
    }
    for (const i of view(
      p.indices,
      g.accessors[p.indices].componentType === 5123 ? Uint16Array : Uint32Array,
    ))
      ix[q++] = base + i * 3;
  }
  let ids;
  const ceilings=new Float32Array(512*512).fill(-Infinity);
  for (let pass = 0; pass < 2; pass++) {
    for (let i = 0; i < n; i += 3) {
      const p = ix[i],
        q = ix[i + 1],
        r = ix[i + 2],
        a = tri[p],
        b = tri[q],
        c = tri[r],
        d = tri[p + 1],
        e = tri[q + 1],
        f = tri[r + 1];
      const x0 = (Math.min(a, b, c) + 8192) >> 5,
        x1 = (Math.max(a, b, c) + 8192) >> 5,
        y0 = (Math.min(d, e, f) + 8192) >> 5,
        y1 = (Math.max(d, e, f) + 8192) >> 5;
      for (let y = y0; y <= y1; y++)
        for (let x = x0; x <= x1; x++) {
          let k = y * 512 + x;
          if (!pass) {starts[k]++;ceilings[k]=Math.max(ceilings[k],tri[p+2],tri[q+2],tri[r+2])}
          else ids[--starts[k]] = i;
        }
    }
    if (!pass) {
      for (let i = 1; i < starts.length; i++) starts[i] += starts[i - 1];
      ids = new Uint32Array(starts[starts.length - 1]);
    }
  }
  postMessage({ tri, ix, starts, ids, ceilings }, [
    tri.buffer,
    ix.buffer,
    starts.buffer,
    ids.buffer,
    ceilings.buffer,
  ]);
};
