"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  X,
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Calendar,
  Building2,
  Layers,
} from "lucide-react";
import { projects, sectors } from "../../data/projects";

const EASE = [0.16, 1, 0.3, 1];

/* Mosaic rhythm — a repeating 12-column cycle that never settles into a grid */
const SPANS = [
  "lg:col-span-7 lg:h-[34rem]",
  "lg:col-span-5 lg:h-[34rem]",
  "lg:col-span-4 lg:h-[26rem]",
  "lg:col-span-4 lg:h-[26rem]",
  "lg:col-span-4 lg:h-[26rem]",
];

/* ── Card ────────────────────────────────────────────────────────────── */

function ProjectCard({ project, index, onOpen }) {
  const lead = project.plates[0];

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8%" }}
      transition={{ duration: 0.9, delay: (index % 3) * 0.08, ease: EASE }}
      onClick={() => onOpen(project)}
      className={`group relative col-span-1 h-[22rem] cursor-pointer overflow-hidden rounded-[1.5rem] border border-line bg-ink sm:h-[26rem] ${SPANS[index % SPANS.length]}`}
    >
      {lead && (
        <Image
          src={lead.src}
          alt={project.title}
          fill
          sizes="(max-width: 1024px) 100vw, 60vw"
          className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]"
        />
      )}

      {/* tone the photography into the palette */}
      <div className="absolute inset-0 bg-ink/18 mix-blend-multiply transition-opacity duration-700 group-hover:opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/18 to-transparent opacity-95" />
      <div className="absolute inset-0 bg-gradient-to-br from-accent/[0.12] to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />

      {/* meta */}
      <div className="absolute inset-x-0 top-0 flex items-start justify-between p-6">
        <span className="rounded-full border border-line-strong bg-ink/50 px-3.5 py-1.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-foreground/80 backdrop-blur-md">
          {project.engagement}
        </span>
        <span className="font-mono text-[10px] tracking-widest text-foreground/35">
          {String(project.id).padStart(2, "0")}
        </span>
      </div>

      <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
        <div className="flex items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.22em] text-accent">
          <span>{project.sector}</span>
          <span className="h-px w-5 bg-accent/50" />
          <span className="text-foreground/40">{project.year}</span>
        </div>

        <h3 className="mt-3 font-display text-2xl font-light leading-[1.1] tracking-[-0.02em] text-foreground md:text-3xl">
          {project.title}
        </h3>

        <p className="mt-2 text-xs text-foreground/50">
          {project.client}
          {project.location ? ` · ${project.location}` : ""}
        </p>

        {/* hover reveal */}
        <div className="mt-0 max-h-0 overflow-hidden opacity-0 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:mt-5 group-hover:max-h-24 group-hover:opacity-100">
          <div className="flex flex-wrap gap-2">
            {project.tags.slice(0, 3).map((t) => (
              <span
                key={t}
                className="rounded-full border border-line-strong px-3 py-1 text-[9px] uppercase tracking-[0.16em] text-foreground/60"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* plate count + open affordance */}
      <div className="absolute bottom-6 right-6 flex items-center gap-2 opacity-0 transition-all duration-500 group-hover:opacity-100 md:bottom-8 md:right-8">
        <span className="font-mono text-[10px] text-foreground/40">
          {project.plates.length}
        </span>
        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-accent/40 bg-ink/60 backdrop-blur-md">
          <ArrowUpRight size={15} className="text-accent" />
        </span>
      </div>

      <span className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-accent to-transparent transition-transform duration-[1000ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
    </motion.article>
  );
}

/* ── Case study ──────────────────────────────────────────────────────── */

function CaseStudy({ project, onClose }) {
  const [lead, ...rest] = project.plates;

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="fixed inset-0 z-[300] overflow-y-auto bg-ink/95 backdrop-blur-xl"
      onClick={onClose}
    >
      <motion.article
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 30 }}
        transition={{ duration: 0.6, ease: EASE }}
        onClick={(e) => e.stopPropagation()}
        className="relative mx-auto my-6 w-[min(1180px,94vw)] overflow-hidden rounded-[1.75rem] border border-line bg-ink-2 shadow-[0_60px_140px_rgba(0,0,0,0.85)] md:my-10"
      >
        {/* close */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="fixed right-[max(1.5rem,calc((100vw-1180px)/2+1.5rem))] top-8 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-line-strong bg-ink/80 text-foreground/70 backdrop-blur-xl transition-all duration-300 hover:border-accent/50 hover:text-accent"
        >
          <X size={17} />
        </button>

        {/* ── Lead plate ── */}
        <header className="relative h-[52vh] min-h-[320px] w-full overflow-hidden">
          {lead && (
            <Image
              src={lead.src}
              alt={project.title}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          )}
          <div className="absolute inset-0 bg-ink/15 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-2 via-ink-2/40 to-transparent" />

          <div className="absolute inset-x-0 bottom-0 p-7 md:p-14">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-accent/35 bg-accent/10 px-4 py-1.5 text-[9px] font-semibold uppercase tracking-[0.22em] text-accent">
                {project.engagement}
              </span>
              <span className="eyebrow text-[9px] text-foreground/45">
                {project.sector}
              </span>
            </div>

            <h2 className="mt-5 font-display text-[clamp(2rem,5vw,4rem)] font-light leading-[0.98] tracking-[-0.035em] text-foreground">
              {project.title}
            </h2>

            {project.concept && (
              <p className="mt-3 font-display text-base font-light italic text-accent/90 md:text-lg">
                {project.concept}
              </p>
            )}
          </div>
        </header>

        {/* ── Facts ── */}
        <div className="grid grid-cols-2 border-y border-line md:grid-cols-4">
          {[
            { icon: Building2, k: "Client", v: project.client },
            { icon: Calendar, k: "Year", v: project.year },
            { icon: MapPin, k: "Location", v: project.location || "—" },
            { icon: Layers, k: "Plates", v: `${project.plates.length} photographs` },
          ].map((f, i) => (
            <div
              key={f.k}
              className={`p-6 md:p-8 ${i % 2 === 1 ? "border-l border-line" : ""} ${
                i < 2 ? "border-b border-line md:border-b-0" : ""
              } ${i === 2 ? "md:border-l md:border-line" : ""}`}
            >
              <span className="eyebrow mb-3 flex items-center gap-2 text-[9px] text-foreground/35">
                <f.icon size={11} /> {f.k}
              </span>
              <span className="block text-sm font-light leading-snug text-foreground/90">
                {f.v}
              </span>
            </div>
          ))}
        </div>

        {/* ── Brief ── */}
        <div className="grid grid-cols-1 gap-10 p-7 md:grid-cols-12 md:gap-16 md:p-14">
          <div className="md:col-span-4">
            <span className="eyebrow text-[9px] text-accent">The brief</span>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-line px-3.5 py-1.5 text-[9px] uppercase tracking-[0.16em] text-foreground/55"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
          <p className="text-[15px] leading-[1.95] text-foreground/60 md:col-span-8">
            {project.desc}
          </p>
        </div>

        {/* ── Dissected plates ── */}
        {rest.length > 0 && (
          <div className="border-t border-line px-7 pb-14 pt-12 md:px-14">
            <div className="mb-9 flex items-end justify-between">
              <span className="eyebrow text-[9px] text-accent">
                From the site
              </span>
              <span className="font-mono text-[10px] text-foreground/30">
                {String(rest.length).padStart(2, "0")} frames
              </span>
            </div>

            <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
              {rest.map((plate, i) => (
                <motion.figure
                  key={plate.src}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-5%" }}
                  transition={{ duration: 0.8, delay: (i % 3) * 0.07, ease: EASE }}
                  className="group relative block break-inside-avoid overflow-hidden rounded-xl border border-line bg-ink"
                >
                  <Image
                    src={plate.src}
                    alt={`${project.title} — frame ${i + 2}`}
                    width={plate.w}
                    height={plate.h}
                    sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 33vw"
                    className="h-auto w-full transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                  />
                  <span className="pointer-events-none absolute inset-0 bg-ink/10 mix-blend-multiply transition-opacity duration-700 group-hover:opacity-0" />
                  <span className="pointer-events-none absolute bottom-3 left-3 font-mono text-[9px] text-foreground/0 transition-colors duration-500 group-hover:text-foreground/70">
                    {String(i + 2).padStart(2, "0")}
                  </span>
                </motion.figure>
              ))}
            </div>
          </div>
        )}

        {/* ── Foot ── */}
        <div className="flex flex-col items-start justify-between gap-6 border-t border-line bg-ink p-7 md:flex-row md:items-center md:p-14">
          <p className="font-display text-xl font-light tracking-[-0.02em] text-foreground md:text-2xl">
            Something similar in mind?
          </p>
          <Link
            href="/get-started"
            className="group inline-flex items-center gap-4 rounded-full bg-accent px-8 py-4 text-[10px] font-bold uppercase tracking-[0.22em] text-ink transition-colors duration-500 hover:bg-foreground"
          >
            Start a project
            <ArrowRight
              size={15}
              className="transition-transform duration-500 group-hover:translate-x-1.5"
            />
          </Link>
        </div>
      </motion.article>
    </motion.div>
  );
}

/* ── Page ────────────────────────────────────────────────────────────── */

export default function ProjectsPage() {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(
    () =>
      filter === "All"
        ? projects
        : projects.filter((p) => p.sector === filter),
    [filter]
  );

  const counts = useMemo(() => {
    const m = { All: projects.length };
    projects.forEach((p) => (m[p.sector] = (m[p.sector] || 0) + 1));
    return m;
  }, []);

  const open = useCallback((p) => setSelected(p), []);

  return (
    <div className="min-h-screen bg-ink-2">
      {/* ── Hero ── */}
      <section className="relative overflow-hidden border-b border-line bg-ink-2 px-6 pb-20 pt-36 grain md:px-12 md:pt-44">
        <div className="pointer-events-none absolute inset-0 plan-grid [mask-image:radial-gradient(ellipse_at_25%_20%,black,transparent_75%)]" />
        <div className="pointer-events-none absolute -right-20 top-0 h-[30rem] w-[30rem] rounded-full bg-accent/[0.06] blur-[140px]" />

        <div className="relative z-10 mx-auto max-w-[1400px]">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE }}
          >
            <div className="mb-9 flex items-center gap-4">
              <span className="h-px w-10 bg-accent/70" />
              <span className="eyebrow text-accent">Portfolio</span>
            </div>

            <div className="flex flex-col justify-between gap-12 lg:flex-row lg:items-end">
              <div>
                <h1 className="font-display text-[clamp(2.75rem,8vw,7rem)] font-light leading-[0.92] tracking-[-0.04em] text-foreground">
                  Selected
                  <br />
                  <span className="italic text-accent">work.</span>
                </h1>
                <p className="mt-8 max-w-lg text-[15px] leading-[1.85] text-foreground/55">
                  Corporate, retail, hospitality, residential and industrial
                  commissions — designed, fabricated and installed by our own
                  team in Addis Ababa.
                </p>
              </div>

              <div className="flex shrink-0 gap-10 border-l border-line pl-8 lg:gap-14">
                {[
                  { n: `${projects.length}`, k: "Projects shown" },
                  { n: "30+", k: "Clients served" },
                  { n: "6", k: "Sectors" },
                ].map((s) => (
                  <div key={s.k} className="flex flex-col gap-1.5">
                    <span className="font-display text-3xl font-light text-foreground md:text-4xl">
                      {s.n}
                    </span>
                    <span className="eyebrow text-[9px] text-foreground/35">
                      {s.k}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Filter ── */}
      <div className="sticky top-[5.5rem] z-50 border-b border-line bg-ink-2/85 px-6 py-4 backdrop-blur-xl md:px-12">
        <div className="no-scrollbar mx-auto flex max-w-[1400px] gap-2 overflow-x-auto">
          {sectors.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setFilter(s)}
              className={`group flex shrink-0 items-center gap-2 rounded-full border px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] transition-all duration-400 ${
                filter === s
                  ? "border-accent bg-accent text-ink"
                  : "border-line text-foreground/45 hover:border-line-strong hover:text-foreground"
              }`}
            >
              {s}
              <span
                className={`font-mono text-[9px] ${
                  filter === s ? "text-ink/60" : "text-foreground/25"
                }`}
              >
                {counts[s] || 0}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* ── Mosaic ── */}
      <main className="mx-auto max-w-[1400px] px-6 py-14 md:px-12 md:py-20">
        <motion.div layout className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} onOpen={open} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <p className="py-32 text-center text-sm text-foreground/40">
            Nothing in this sector yet.
          </p>
        )}
      </main>

      {/* ── CTA ── */}
      <section className="relative overflow-hidden border-t border-line bg-ink px-6 py-24 md:px-12 md:py-32">
        <div className="pointer-events-none absolute inset-0 opacity-[0.1] timber mask-fade-b" />
        <div className="relative z-10 mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
          <div>
            <span className="eyebrow text-accent">Next</span>
            <h2 className="mt-7 font-display text-[clamp(2rem,5vw,4rem)] font-light leading-[1] tracking-[-0.035em] text-foreground">
              Let&rsquo;s build
              <br />
              <span className="italic text-accent">yours.</span>
            </h2>
          </div>
          <Link
            href="/get-started"
            className="group inline-flex shrink-0 items-center gap-5 rounded-full bg-accent px-10 py-5 text-[11px] font-bold uppercase tracking-[0.22em] text-ink transition-colors duration-500 hover:bg-foreground"
          >
            Start a project
            <ArrowRight
              size={16}
              className="transition-transform duration-500 group-hover:translate-x-2"
            />
          </Link>
        </div>
      </section>

      <AnimatePresence>
        {selected && (
          <CaseStudy project={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}
