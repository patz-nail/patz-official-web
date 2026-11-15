import type * as THREE_NS from "three";

// The almond nail tip as a parametric surface (u across, v along): straight-ish sides,
// an elliptical tip, curved across the width and gently arched along the length.
// Shared by the hero tip and the candidate scenes.
export function nailPoint(u: number, v: number): [number, number, number] {
  const halfW = v < 0.42 ? 0.47 + 0.03 * (v / 0.42) : 0.5 * Math.sqrt(Math.max(0, 1 - ((v - 0.42) / 0.58) ** 2));
  const x = u * halfW;
  const y = -0.8 + 1.62 * v - 0.12 * (1 - u * u) * (1 - v) ** 3;
  const z = -0.62 * x * x - 0.1 * y * y;
  return [x, y, z];
}

export function buildNailGeometry(THREE: typeof THREE_NS, SU = 56, SV = 96, center = true) {
  const verts: number[] = [];
  const uvs: number[] = [];
  const idx: number[] = [];
  for (let j = 0; j <= SV; j++) {
    const v = j / SV;
    for (let i = 0; i <= SU; i++) {
      const u = (i / SU) * 2 - 1;
      verts.push(...nailPoint(u, v));
      uvs.push((u + 1) / 2, v);
    }
  }
  for (let j = 0; j < SV; j++) {
    for (let i = 0; i < SU; i++) {
      const a = j * (SU + 1) + i;
      const b = a + 1;
      const c = a + SU + 1;
      const d = c + 1;
      idx.push(a, b, d, a, d, c);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(verts, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  if (center) geo.center();
  return geo;
}
