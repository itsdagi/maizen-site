"use client";

/* ══════════════════════════════════════════════════════════════════════
   DOVETAIL SCENE — the hero's centrepiece.

   One object, not a pile: a through-dovetail corner, the joint that
   has signalled fine casework for three hundred years. It breathes —
   the tail board easing out of the pin board and back — turning slowly
   under a single raking key light.

   The tails and the pins are cut from one partition of the corner, so
   they interlock exactly by construction rather than by eye: every
   tail is a trapezoid that widens toward the outer face, and every pin
   is precisely the gap left between two of them.

   Wood is generated procedurally (see ./wood). Palette untouched.
   ══════════════════════════════════════════════════════════════════════ */

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { RoundedBox, ContactShadows } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { createWoodTextures, mulberry32 } from "./wood";

/* ── Joint geometry ──────────────────────────────────────────────────── */

const T = 0.34; // board thickness
const W = 2.3; // joint width, across the boards
const SLOTS = 7; // alternating tails and pins
const SLOT = W / SLOTS;
const FLARE = 0.08; // dovetail splay, outer face vs inner face
const LEN_A = 3.35; // tail board, running out along −X
const LEN_B = 2.95; // pin board, running up along +Y

const slotCentre = (j) => -W / 2 + (j + 0.5) * SLOT;

/* Half-width of a tail at a given depth through the joint.
   Narrow at the inner face, wide at the outer — so once the pins are
   home the joint cannot be pulled apart in the direction of load. */
const halfWidth = (x) => SLOT / 2 + FLARE * ((x + T / 2) / T - 0.5);

function extrude(points) {
  const shape = new THREE.Shape();
  points.forEach(([u, v], i) =>
    i === 0 ? shape.moveTo(u, v) : shape.lineTo(u, v)
  );
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: T,
    bevelEnabled: true,
    bevelThickness: 0.006,
    bevelSize: 0.006,
    bevelSegments: 1,
  });
  /* Extruded along local Z; centre it, then the mesh is laid flat so the
     extrusion becomes board thickness in Y. */
  geo.translate(0, 0, -T / 2);
  geo.computeVertexNormals();
  return geo;
}

/* Tails belong to the horizontal board — even slots. */
function tailShapes() {
  const inner = SLOT / 2 - FLARE / 2;
  const outer = SLOT / 2 + FLARE / 2;
  const out = [];
  for (let j = 0; j < SLOTS; j += 2) {
    const c = slotCentre(j);
    out.push(
      extrude([
        [-T / 2, c - inner],
        [-T / 2, c + inner],
        [T / 2, c + outer],
        [T / 2, c - outer],
      ])
    );
  }
  return out;
}

/* Pins are exactly the gaps between the tails — same partition, inverted. */
function pinShapes() {
  const inner = SLOT / 2 - FLARE / 2;
  const outer = SLOT / 2 + FLARE / 2;
  const out = [];
  for (let j = 0; j < SLOTS - 2; j += 2) {
    const c = slotCentre(j);
    out.push(
      extrude([
        [-T / 2, c + inner],
        [-T / 2, c + 2 * SLOT - inner],
        [T / 2, c + 2 * SLOT - outer],
        [T / 2, c + outer],
      ])
    );
  }
  return out;
}

/* ── Material ────────────────────────────────────────────────────────── */

function useWoodMaterial(textures, { repeat, rotate = 0, tint, seed }) {
  return useMemo(() => {
    const rand = mulberry32(seed * 7331 + 17);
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
      bumpScale: 0.05,
      roughnessMap: clone(textures.rough),
      roughness: 0.52,
      metalness: 0.04,
      color: new THREE.Color(tint),
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [textures]);
}

/* ── Boards ──────────────────────────────────────────────────────────── */

function TailBoard({ textures, groupRef }) {
  const material = useWoodMaterial(textures, {
    repeat: [2.4, 1],
    tint: "#ffffff",
    seed: 3,
  });
  const geos = useMemo(() => tailShapes(), []);
  useEffect(() => () => geos.forEach((g) => g.dispose()), [geos]);

  return (
    <group ref={groupRef}>
      <RoundedBox
        args={[LEN_A - T / 2, T, W]}
        radius={0.014}
        smoothness={3}
        position={[-(LEN_A + T / 2) / 2, 0, 0]}
        material={material}
      />
      {geos.map((g, i) => (
        <mesh
          key={i}
          geometry={g}
          material={material}
          rotation={[-Math.PI / 2, 0, 0]}
        />
      ))}
    </group>
  );
}

function PinBoard({ textures, groupRef }) {
  const material = useWoodMaterial(textures, {
    repeat: [1, 2.2],
    rotate: Math.PI / 2,
    tint: "#f3e3d2",
    seed: 5,
  });
  const geos = useMemo(() => pinShapes(), []);
  useEffect(() => () => geos.forEach((g) => g.dispose()), [geos]);

  return (
    <group ref={groupRef}>
      <RoundedBox
        args={[T, LEN_B - T / 2, W]}
        radius={0.014}
        smoothness={3}
        position={[0, (LEN_B + T / 2) / 2, 0]}
        material={material}
      />
      {geos.map((g, i) => (
        <mesh
          key={i}
          geometry={g}
          material={material}
          rotation={[-Math.PI / 2, 0, 0]}
        />
      ))}
    </group>
  );
}

/* ── The metalwork half of the business: one drawn brass rule ────────── */

function BrassRule() {
  return (
    <mesh position={[-1.5, -1.12, 0.78]} rotation={[0, 0.17, 0.021]}>
      <boxGeometry args={[3.5, 0.035, 0.17]} />
      <meshStandardMaterial
        color="#b9702b"
        metalness={0.96}
        roughness={0.28}
        emissive="#f97316"
        emissiveIntensity={0.1}
      />
    </mesh>
  );
}

/* ── Dust in the key light ───────────────────────────────────────────── */

function Dust({ count = 90 }) {
  const ref = useRef();

  const positions = useMemo(() => {
    const rand = mulberry32(0x5eed);
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 1.3 + rand() * 2.4;
      const a = rand() * Math.PI * 2;
      arr[i * 3] = Math.cos(a) * r;
      arr[i * 3 + 1] = (rand() - 0.5) * 4.2;
      arr[i * 3 + 2] = Math.sin(a) * r * 0.6;
    }
    return arr;
  }, [count]);

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.025;
    ref.current.position.y =
      Math.sin(state.clock.elapsedTime * 0.16) * 0.2 - 0.1;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.022}
        color="#f1d2a8"
        transparent
        opacity={0.26}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

/* ── Assembly ────────────────────────────────────────────────────────── */

const SEPARATION = 0.62; // how far the joint breathes open
const PERIOD = 12; // seconds for one full open-and-home cycle

function Assembly({ reduced }) {
  const group = useRef();
  const tails = useRef();
  const pins = useRef();

  const textures = useMemo(() => createWoodTextures(512), []);
  const { viewport } = useThree();
  const scale = Math.min(1.15, Math.max(0.56, viewport.width / 9.2));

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

    /* The joint breathes: a long, slow draw out and home again. */
    const phase = (t % PERIOD) / PERIOD;
    const raw = 0.5 - 0.5 * Math.cos(phase * Math.PI * 2);
    const eased = raw * raw * (3 - 2 * raw); // smoothstep — dwell at both ends
    const open = reduced ? 0 : eased * SEPARATION;

    if (tails.current) tails.current.position.x = -open;
    if (pins.current) pins.current.position.y = open;

    /* A slow three-quarter turn, nudged by the cursor. */
    const targetY = -0.62 + (reduced ? 0 : Math.sin(t * 0.14) * 0.1) + px * 0.2;
    const targetX = 0.16 + (reduced ? 0 : Math.sin(t * 0.11) * 0.04) - py * 0.11;

    group.current.rotation.y +=
      (targetY - group.current.rotation.y) * Math.min(1, delta * 1.6);
    group.current.rotation.x +=
      (targetX - group.current.rotation.x) * Math.min(1, delta * 1.6);
    group.current.position.y = reduced ? 0.25 : 0.25 + Math.sin(t * 0.4) * 0.06;
  });

  return (
    <group ref={group} scale={scale} position={[0.75, 0.25, 0]}>
      <TailBoard textures={textures} groupRef={tails} />
      <PinBoard textures={textures} groupRef={pins} />
      <BrassRule />
      <Dust count={reduced ? 40 : 90} />

      <ContactShadows
        position={[0, -1.78, 0]}
        opacity={0.6}
        scale={12}
        blur={3}
        far={4.5}
        resolution={512}
        color="#000000"
      />
    </group>
  );
}

/* ── Public component ────────────────────────────────────────────────── */

export default function DovetailScene({ className = "" }) {
  const [ready, setReady] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e) => setReduced(e.matches);
    mq.addEventListener?.("change", onChange);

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
        camera={{ position: [0, 0.35, 7.8], fov: 32 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        style={{ pointerEvents: "none" }}
      >
        <fog attach="fog" args={["#060e0a", 7.5, 18]} />

        <ambientLight intensity={0.26} color="#ecfdf5" />
        {/* key light, raking across the end grain so the tails read */}
        <directionalLight position={[6, 7.5, 5.5]} intensity={3.5} color="#ecfdf5" />
        {/* warm workshop bounce from the left */}
        <pointLight
          position={[-4.4, 0.6, 4]}
          intensity={30}
          distance={15}
          decay={2}
          color="#f97316"
        />
        {/* low amber rim, separating the joint from the ground */}
        <spotLight
          position={[3.2, 5.2, -6]}
          angle={0.6}
          penumbra={1}
          intensity={90}
          distance={20}
          decay={2}
          color="#fbbf24"
        />
        {/* cool green fill, keeps shadows inside the palette */}
        <directionalLight position={[-5, -3, -4]} intensity={0.85} color="#1e3a2b" />

        <Assembly reduced={reduced} />
      </Canvas>
    </div>
  );
}
