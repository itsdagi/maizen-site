"use client";

/* ══════════════════════════════════════════════════════════════════════
   TIMBER SCENE — the hero's centrepiece.

   An exploded cabinet corner: one upright, three floating shelves,
   two brass dowels threading through them, and a single thin steel arc
   (the metalwork half of the business). Wood grain is generated
   procedurally on a canvas at runtime — no image assets, no network.
   Tones are mixes of the brand orange and the brand green, so the
   palette is untouched.
   ══════════════════════════════════════════════════════════════════════ */

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { RoundedBox, ContactShadows } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

/* ── Procedural wood ─────────────────────────────────────────────────── */

/* Deterministic PRNG — keeps render pure and the scene identical every load */
function mulberry32(seed) {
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

function createWoodTextures(size = 512) {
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

/* ── Pieces ──────────────────────────────────────────────────────────── */

function Plank({
  size,
  position,
  rotation = [0, 0, 0],
  textures,
  repeat = [1, 1],
  rotate = 0,
  tint = "#ffffff",
  seed = 1,
}) {
  const material = useMemo(() => {
    const rand = mulberry32(seed * 9176 + 13);
    const clone = (t) => {
      const c = t.clone();
      c.needsUpdate = true;
      c.repeat.set(repeat[0], repeat[1]);
      c.center.set(0.5, 0.5);
      c.rotation = rotate;
      c.offset.set(rand() * 0.6, rand() * 0.6);
      return c;
    };
    return new THREE.MeshStandardMaterial({
      map: clone(textures.map),
      bumpMap: clone(textures.bump),
      bumpScale: 0.06,
      roughnessMap: clone(textures.rough),
      roughness: 0.54,
      metalness: 0.05,
      color: new THREE.Color(tint),
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [textures]);

  return (
    <RoundedBox
      args={size}
      radius={0.022}
      smoothness={3}
      position={position}
      rotation={rotation}
      material={material}
    />
  );
}

function Dowel({ position, length = 2.9, radius = 0.055 }) {
  return (
    <mesh position={position}>
      <cylinderGeometry args={[radius, radius, length, 22]} />
      <meshStandardMaterial
        color="#b9702b"
        metalness={0.95}
        roughness={0.3}
        emissive="#f97316"
        emissiveIntensity={0.14}
      />
    </mesh>
  );
}

function SteelArc() {
  return (
    <group position={[0.1, 0.1, -1.5]} rotation={[0.42, -0.35, 0.18]}>
      {/* the thin accent arc — a drawn radius, struck in steel */}
      <mesh>
        <torusGeometry args={[2.62, 0.009, 8, 180, Math.PI * 1.15]} />
        <meshStandardMaterial
          color="#f97316"
          metalness={1}
          roughness={0.3}
          emissive="#c2560c"
          emissiveIntensity={0.1}
        />
      </mesh>
      {/* cold-rolled flat bar, the quiet structural member */}
      <mesh position={[-0.35, -0.5, 0.5]} rotation={[0, 0, Math.PI / 3.1]}>
        <boxGeometry args={[0.05, 3.6, 0.13]} />
        <meshStandardMaterial color="#223f31" metalness={0.9} roughness={0.38} />
      </mesh>
    </group>
  );
}

function Sawdust({ count = 260 }) {
  const ref = useRef();

  const positions = useMemo(() => {
    const rand = mulberry32(0xc0ffee);
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 1.5 + rand() * 2.1;
      const a = rand() * Math.PI * 2;
      arr[i * 3] = Math.cos(a) * r * 0.95;
      arr[i * 3 + 1] = (rand() - 0.5) * 4.6;
      arr[i * 3 + 2] = Math.sin(a) * r * 0.55;
    }
    return arr;
  }, [count]);

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.035;
    ref.current.position.y =
      Math.sin(state.clock.elapsedTime * 0.18) * 0.22 - 0.1;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.026}
        color="#f1d2a8"
        transparent
        opacity={0.32}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

/* ── The assembly ────────────────────────────────────────────────────── */

function Assembly({ reduced }) {
  const group = useRef();
  const textures = useMemo(() => createWoodTextures(512), []);
  const { viewport } = useThree();
  const scale = Math.min(1.05, Math.max(0.52, viewport.width / 9.5));

  useEffect(() => {
    return () => {
      textures.map.dispose();
      textures.bump.dispose();
      textures.rough.dispose();
    };
  }, [textures]);

  useFrame((state, delta) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    const px = reduced ? 0 : state.pointer.x;
    const py = reduced ? 0 : state.pointer.y;

    const targetY = -0.42 + (reduced ? 0 : Math.sin(t * 0.17) * 0.11) + px * 0.17;
    const targetX = 0.12 + (reduced ? 0 : Math.sin(t * 0.13) * 0.045) - py * 0.1;

    group.current.rotation.y += (targetY - group.current.rotation.y) * Math.min(1, delta * 1.8);
    group.current.rotation.x += (targetX - group.current.rotation.x) * Math.min(1, delta * 1.8);
    group.current.position.y = reduced ? 0 : Math.sin(t * 0.42) * 0.07;
  });

  return (
    <group ref={group} scale={scale} position={[0, 0, 0]}>
      {/* upright — the cabinet side */}
      <Plank
        seed={1}
        size={[0.2, 3.45, 1.15]}
        position={[-1.42, 0.05, 0]}
        textures={textures}
        repeat={[1, 2.6]}
        rotate={Math.PI / 2}
      />

      {/* three shelves, drifting apart */}
      <Plank
        seed={2}
        size={[3.05, 0.2, 1.15]}
        position={[0.18, -1.2, 0.04]}
        rotation={[0, 0.03, 0.004]}
        textures={textures}
        repeat={[2.2, 1]}
      />
      <Plank
        seed={3}
        size={[2.62, 0.18, 1.05]}
        position={[0.35, -0.1, 0.1]}
        rotation={[0, -0.05, -0.008]}
        textures={textures}
        repeat={[1.9, 1]}
        tint="#f6e7d6"
      />
      <Plank
        seed={4}
        size={[2.1, 0.17, 0.95]}
        position={[0.02, 1.02, -0.06]}
        rotation={[0, 0.08, 0.012]}
        textures={textures}
        repeat={[1.6, 1]}
      />

      {/* a small offcut, catching the light */}
      <Plank
        seed={5}
        size={[0.62, 0.14, 0.52]}
        position={[1.72, 1.74, 0.42]}
        rotation={[0.22, -0.5, 0.14]}
        textures={textures}
        repeat={[0.7, 0.7]}
        tint="#ffeedd"
      />

      {/* brass dowels threading the stack */}
      <Dowel position={[-0.52, 0.0, 0.32]} length={3.5} />
      <Dowel position={[1.05, -0.35, -0.2]} length={2.6} radius={0.045} />

      <SteelArc />
      <Sawdust count={reduced ? 70 : 170} />

      <ContactShadows
        position={[0, -1.72, 0]}
        opacity={0.55}
        scale={11}
        blur={2.8}
        far={4.2}
        resolution={512}
        color="#000000"
      />
    </group>
  );
}

/* ── Public component ────────────────────────────────────────────────── */

export default function TimberScene({ className = "" }) {
  const [ready, setReady] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e) => setReduced(e.matches);
    mq.addEventListener?.("change", onChange);

    /* Read the environment on the next frame, so the effect only
       synchronises React with an external system. */
    const frame = requestAnimationFrame(() => {
      setReduced(mq.matches);
      let supported = false;
      try {
        const c = document.createElement("canvas");
        supported = !!(
          window.WebGLRenderingContext &&
          (c.getContext("webgl2") || c.getContext("webgl"))
        );
      } catch {
        supported = false;
      }
      setReady(supported);
    });

    return () => {
      cancelAnimationFrame(frame);
      mq.removeEventListener?.("change", onChange);
    };
  }, []);

  if (!ready) {
    /* Graceful fallback: a lit timber field, pure CSS */
    return (
      <div className={`${className} overflow-hidden`} aria-hidden="true">
        <div className="absolute inset-0 timber opacity-60" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_35%,rgba(249,115,22,0.22),transparent_62%)]" />
      </div>
    );
  }

  return (
    <div className={className} aria-hidden="true">
      <Canvas
        dpr={[1, 1.8]}
        camera={{ position: [0.1, 0.35, 7.4], fov: 36 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        style={{ pointerEvents: "none" }}
      >
        <fog attach="fog" args={["#060e0a", 7.5, 17]} />

        <ambientLight intensity={0.3} color="#ecfdf5" />
        {/* key light, raking across the grain */}
        <directionalLight position={[6.5, 8, 5]} intensity={3.4} color="#ecfdf5" />
        {/* warm workshop bounce */}
        <pointLight
          position={[-4.2, 0.8, 4]}
          intensity={32}
          distance={15}
          decay={2}
          color="#f97316"
        />
        {/* low amber rim from behind */}
        <spotLight
          position={[3.5, 5.5, -6]}
          angle={0.6}
          penumbra={1}
          intensity={85}
          distance={20}
          decay={2}
          color="#fbbf24"
        />
        {/* cool green fill, keeps the shadows in palette */}
        <directionalLight position={[-5, -3, -4]} intensity={0.9} color="#1e3a2b" />

        <Assembly reduced={reduced} />
      </Canvas>
    </div>
  );
}
