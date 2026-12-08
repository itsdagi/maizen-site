"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];

/* Intrinsic pixels of /sofa-boucle.webp — the annotation SVG shares this
   coordinate space, so leader lines stay pinned to the piece at any size. */
const W = 958;
const H = 625;

const BLUR =
  "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARQXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAAKABADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwCGx1G1KIRcCIBcbd239OlRXFzo+ZWnkN0zDoTnn2IHFcvRU8pVz//Z";

/* Leader lines, in image space. `to` is where the hairline exits toward
   the label; `label` renders as HTML so it keeps the site's type stack. */
const CALLOUTS = [
  {
    id: "velvet",
    dot: [726, 152],
    elbow: [898, 62],
    end: [958, 62],
    label: "Velvet bolster",
    sub: "hand-filled",
    delay: 1.5,
  },
  {
    id: "boucle",
    dot: [712, 470],
    elbow: [896, 556],
    end: [958, 556],
    label: "Channelled bouclé",
    sub: "14 ribs, stitched",
    delay: 1.68,
  },
];

export default function HeroPiece({ className = "" }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();

  /* Scroll: the piece drifts slower than the headline, so the two layers
     separate as the hero leaves. */
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const driftY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  /* Pointer: a few pixels of counter-motion between object and backdrop. */
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const spring = { stiffness: 60, damping: 18, mass: 0.6 };
  const sx = useSpring(px, spring);
  const sy = useSpring(py, spring);

  const pieceX = useTransform(sx, [-1, 1], [16, -16]);
  const pieceY = useTransform(sy, [-1, 1], [10, -10]);
  const backX = useTransform(sx, [-1, 1], [-22, 22]);
  const backY = useTransform(sy, [-1, 1], [-12, 12]);

  /* The box is pointer-events-none so it never steals a click from the
     hero copy, which also means it gets no mouse events of its own — so
     read the pointer from the window and normalise against our own rect. */
  useEffect(() => {
    if (reduce) return;
    /* A fine pointer is the only one that can drive this; on touch the
       parallax never shows, so skip the listener and the springs with it. */
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    /* mousemove fires faster than the compositor can draw. Coalesce to one
       update per frame so four springs aren't restarted dozens of times
       between paints. */
    let frame = 0;
    let last = null;

    const apply = () => {
      frame = 0;
      const el = ref.current;
      if (!el || !last) return;
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      px.set(((last.x - r.left) / r.width) * 2 - 1);
      py.set(((last.y - r.top) / r.height) * 2 - 1);
    };

    function onMove(e) {
      last = { x: e.clientX, y: e.clientY };
      if (!frame) frame = requestAnimationFrame(apply);
    }
    function onLeave() {
      px.set(0);
      py.set(0);
    }

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [reduce, px, py]);

  return (
    /* Outer box owns position + size (Tailwind transforms stay intact here);
       the inner layer owns motion, which writes its own `transform`. */
    <div ref={ref} className={`pointer-events-none absolute z-0 ${className}`}>
      <motion.div
        style={reduce ? undefined : { y: driftY, opacity: fade }}
        className="relative h-full w-full"
      >
        {/* ── Backdrop: warm bloom + drafting ring ───────────────────── */}
        <motion.div
          style={reduce ? undefined : { x: backX, y: backY }}
          className="absolute inset-0"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.86 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2.2, ease: EASE, delay: 0.35 }}
            className="absolute left-1/2 top-[52%] aspect-square w-[86%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(249,115,22,0.17),rgba(249,115,22,0.06)_38%,transparent_72%)]"
          />

          {/* Set-out circle — the piece is drawn before it is built */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.8, ease: EASE, delay: 0.75 }}
            className="absolute left-1/2 top-[52%] aspect-square w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-line-strong"
          />
          <motion.div
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.8, ease: EASE, delay: 0.9 }}
            className="absolute left-1/2 top-[52%] aspect-square w-[88%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-accent/15 spin-slow"
          />
        </motion.div>

        {/* ── The piece ──────────────────────────────────────────────── */}
        <motion.div
          style={reduce ? undefined : { x: pieceX, y: pieceY }}
          className="absolute inset-x-[4%] top-1/2 -translate-y-1/2"
        >
          <div className="relative">
            {/* Contact shadow, cast onto the ground plane */}
            <motion.div
              initial={{ opacity: 0, scaleX: 0.7 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 1.6, ease: EASE, delay: 0.95 }}
              className="absolute inset-x-[6%] bottom-[-2%] h-[18%] bg-[radial-gradient(closest-side,rgba(0,0,0,0.78),rgba(0,0,0,0.34)_52%,transparent)]"
            />

            <motion.div
              initial={{ opacity: 0, y: 46, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1.7, ease: EASE, delay: 0.55 }}
              className="relative float-piece"
            >
              <Image
                src="/sofa-boucle.webp"
                alt="Maizen bouclé lounge sofa — channelled two-seat on solid walnut legs"
                width={W}
                height={H}
                priority
                placeholder="blur"
                blurDataURL={BLUR}
                sizes="(max-width: 1023px) 115vw, 62vw"
                className="h-auto w-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.55)]"
              />
            </motion.div>

            {/* ── Leader lines, pinned to the piece ──────────────────── */}
            <svg
              viewBox={`0 0 ${W} ${H}`}
              fill="none"
              aria-hidden="true"
              className="absolute inset-0 hidden h-full w-full overflow-visible lg:block"
            >
              {CALLOUTS.map((c) => (
                <g key={c.id}>
                  <motion.path
                    d={`M${c.dot[0]} ${c.dot[1]} L${c.elbow[0]} ${c.elbow[1]} L${c.end[0]} ${c.end[1]}`}
                    stroke="rgba(249,115,22,0.55)"
                    strokeWidth="1.25"
                    vectorEffect="non-scaling-stroke"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 1, ease: EASE, delay: c.delay }}
                  />
                  <motion.circle
                    cx={c.dot[0]}
                    cy={c.dot[1]}
                    r="4"
                    fill="var(--color-accent)"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.6, ease: EASE, delay: c.delay }}
                    style={{ transformOrigin: `${c.dot[0]}px ${c.dot[1]}px` }}
                  />
                </g>
              ))}
            </svg>

            {CALLOUTS.map((c) => (
              <motion.div
                key={c.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.9, ease: EASE, delay: c.delay + 0.5 }}
                className="absolute hidden translate-x-2 -translate-y-1/2 lg:block"
                style={{
                  left: `${(c.end[0] / W) * 100}%`,
                  top: `${(c.end[1] / H) * 100}%`,
                }}
              >
                <span className="block whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/70">
                  {c.label}
                </span>
                <span className="block whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.18em] text-foreground/30">
                  {c.sub}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ── Edge caption ───────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, ease: EASE, delay: 1.9 }}
          className="absolute right-1 top-1/2 hidden -translate-y-1/2 items-center gap-4 xl:flex"
          style={{ writingMode: "vertical-rl" }}
        >
          <span className="h-14 w-px bg-gradient-to-b from-transparent to-accent/50" />
          <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-foreground/25">
            Workshop no. 014 · Bouclé lounge
          </span>
        </motion.div>
      </motion.div>
    </div>
  );
}
