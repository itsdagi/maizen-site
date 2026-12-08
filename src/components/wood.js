/* ══════════════════════════════════════════════════════════════════════
   Procedural wood — shared by the hero scenes.

   Grain is generated on a canvas at runtime: growth rings, fibre, open
   pores and a slow tonal drift, mapped through a ramp mixed only from
   the brand orange and the brand green. No texture assets, no network.
   ══════════════════════════════════════════════════════════════════════ */

import * as THREE from "three";

/* Deterministic PRNG — keeps render pure and the scene identical every load */
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeNoise() {
  const hash = (x, y) => {
    const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
    return n - Math.floor(n);
  };
  const lerp = (a, b, t) => a + (b - a) * t;
  const smooth = (t) => t * t * (3 - 2 * t);

  const noise = (x, y) => {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    const xf = x - xi;
    const yf = y - yi;
    const u = smooth(xf);
    const v = smooth(yf);
    return lerp(
      lerp(hash(xi, yi), hash(xi + 1, yi), u),
      lerp(hash(xi, yi + 1), hash(xi + 1, yi + 1), u),
      v
    );
  };

  const fbm = (x, y, octaves = 3) => {
    let value = 0;
    let amp = 0.5;
    let freq = 1;
    for (let i = 0; i < octaves; i++) {
      value += amp * noise(x * freq, y * freq);
      freq *= 2.07;
      amp *= 0.5;
    }
    return value;
  };

  return { noise, fbm };
}

/* Warm timber ramp, built only from the brand orange and brand green. */
const RAMP = [
  [14, 12, 9], // darkest late-wood line
  [31, 21, 12],
  [56, 36, 18],
  [94, 59, 27],
  [138, 87, 39],
  [182, 118, 57], // lit early-wood, reads as the brand orange under light
];

function sampleRamp(t) {
  const x = Math.max(0, Math.min(0.9999, t)) * (RAMP.length - 1);
  const i = Math.floor(x);
  const f = x - i;
  const a = RAMP[i];
  const b = RAMP[Math.min(RAMP.length - 1, i + 1)];
  return [
    a[0] + (b[0] - a[0]) * f,
    a[1] + (b[1] - a[1]) * f,
    a[2] + (b[2] - a[2]) * f,
  ];
}

export function createWoodTextures(size = 512) {
  const { fbm, noise } = makeNoise();

  const colorCanvas = document.createElement("canvas");
  const bumpCanvas = document.createElement("canvas");
  colorCanvas.width = colorCanvas.height = size;
  bumpCanvas.width = bumpCanvas.height = size;

  const cctx = colorCanvas.getContext("2d");
  const bctx = bumpCanvas.getContext("2d");
  const colorData = cctx.createImageData(size, size);
  const bumpData = bctx.createImageData(size, size);
  const cd = colorData.data;
  const bd = bumpData.data;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4;

      /* Long, slow warp along the board, so grain lines bend like real stock */
      const warp = fbm(x * 0.0055, y * 0.022) * 6;

      /* Growth rings: tight, running the length of the board */
      let rings = Math.sin(y * 0.52 + warp * 3.4);
      rings = Math.pow((rings + 1) * 0.5, 1.45);

      /* A second, finer set keeps the rings from looking printed */
      const micro = Math.sin(y * 1.9 + warp * 5.5) * 0.06;

      /* Fibre and open pores */
      const fibre = (fbm(x * 0.55, y * 2.4, 2) - 0.5) * 0.14;
      const pores = noise(x * 1.7, y * 0.7) > 0.9 ? -0.13 : 0;

      /* Broad tonal drift so no two areas look identical */
      const drift = (fbm(x * 0.0035, y * 0.0035, 2) - 0.5) * 0.3;

      let t = 0.26 + rings * 0.56 + micro + fibre + pores + drift;
      t = Math.max(0, Math.min(1, t));

      const [r, g, b] = sampleRamp(t);
      cd[i] = r;
      cd[i + 1] = g;
      cd[i + 2] = b;
      cd[i + 3] = 255;

      /* Dark grain sits slightly lower than the surface */
      const h = 40 + t * 215;
      bd[i] = bd[i + 1] = bd[i + 2] = h;
      bd[i + 3] = 255;
    }
  }

  cctx.putImageData(colorData, 0, 0);
  bctx.putImageData(bumpData, 0, 0);

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = 4;

  const bump = new THREE.CanvasTexture(bumpCanvas);
  bump.wrapS = bump.wrapT = THREE.RepeatWrapping;

  /* Roughness follows the grain: dark late-wood is a touch duller */
  const rough = new THREE.CanvasTexture(bumpCanvas);
  rough.wrapS = rough.wrapT = THREE.RepeatWrapping;

  return { map, bump, rough };
}
