"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Fragment, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Ruler,
  Hammer,
  Trees,
  Flame,
  PencilRuler,
  Palette,
  Phone,
  Mail,
} from "lucide-react";
import HeroPiece from "../components/HeroPiece";
import { featured } from "../data/projects";

/* ── Motion primitives ───────────────────────────────────────────────── */

const EASE = [0.16, 1, 0.3, 1];

/* Headline reveal.

   Each word rides up from behind a clipped box, a fraction after the one
   before it. Transform and opacity only — no filters, nothing that forces
   a re-raster — so this stays free on the compositor. */
function RevealWords({ text, delay = 0, className = "" }) {
  const words = text.split(" ");
  return (
    <span className={`block ${className}`}>
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          {/* the clip box needs slack for descenders at line-height 0.92 */}
          <span className="inline-block overflow-hidden pb-[0.14em] align-bottom -mb-[0.14em]">
            <motion.span
              initial={{ y: "115%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 1.15, ease: EASE, delay: delay + i * 0.075 }}
              className="inline-block"
            >
              {word}
            </motion.span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}

const rise = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 1, ease: EASE } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const inView = {
  initial: "hidden",
  whileInView: "visible",
  viewport: { once: true, margin: "-12%" },
};

function SectionLabel({ children, className = "", tone = "accent" }) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <span className={`h-px w-10 ${tone === "accent" ? "bg-accent/70" : "bg-accent"}`} />
      <span className={`eyebrow ${tone === "accent" ? "text-accent" : "text-accent-deep"}`}>
        {children}
      </span>
    </div>
  );
}

const showcase = featured.slice(0, 4);

/* ══════════════════════════════════════════════════════════════════════
   PAGE
   ══════════════════════════════════════════════════════════════════════ */

export default function Home() {
  const heroRef = useRef(null);
  const processRef = useRef(null);

  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroTextY = useTransform(heroProgress, [0, 1], ["0%", "28%"]);
  const heroFade = useTransform(heroProgress, [0, 0.75], [1, 0]);

  const { scrollYProgress: processProgress } = useScroll({
    target: processRef,
    offset: ["start 0.85", "end 0.55"],
  });

  return (
    <div className="relative bg-ink-2">
      {/* ═══════════════════════════════════════════════════════════════
          HERO
          ═══════════════════════════════════════════════════════════════ */}
      <section
        ref={heroRef}
        className="relative flex min-h-[100svh] w-full flex-col overflow-hidden bg-ink-2 grain"
      >
        {/* Drafting grid sits under the piece, not over it */}
        <div className="pointer-events-none absolute inset-0 z-0 plan-grid [mask-image:radial-gradient(ellipse_at_30%_40%,black,transparent_78%)]" />

        {/* Desktop scrim: holds the left column legible, clears the piece */}
        <div className="pointer-events-none absolute inset-0 z-[2] hidden lg:block lg:bg-[linear-gradient(90deg,var(--color-ink-2)_0%,rgba(6,14,10,0.9)_26%,rgba(6,14,10,0.34)_46%,transparent_62%)]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] hidden h-48 bg-gradient-to-t from-ink-2 to-transparent lg:block" />

        <motion.div
          style={{ y: heroTextY, opacity: heroFade }}
          className="relative z-10 flex flex-1 items-center"
        >
          <div className="mx-auto w-full max-w-[1400px] px-6 pb-6 pt-24 md:px-12 lg:pb-16 lg:pt-40">
            <div className="max-w-3xl">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: EASE, delay: 0.15 }}
                className="mb-7 flex items-center gap-x-3 sm:gap-x-5 lg:mb-10"
              >
                <span className="eyebrow whitespace-nowrap text-[9px] text-foreground/45 sm:text-[10px]">
                  Furniture · Metal works · Interiors
                </span>
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 1.4, ease: EASE, delay: 0.5 }}
                  className="h-px flex-1 origin-left bg-gradient-to-r from-line-strong to-transparent"
                />
                <span className="eyebrow hidden whitespace-nowrap text-[10px] text-foreground/45 sm:block">
                  Addis Ababa
                </span>
              </motion.div>

              {/* 10.5vw orphaned "twice." onto its own line at 375px; 8.9vw
                  keeps each line whole down to the narrowest phones. */}
              <h1 className="display-xl text-[clamp(2.75rem,8.9vw,8.5rem)] text-foreground">
                <RevealWords text="Measured twice." delay={0.2} />
                <RevealWords
                  text="Built once."
                  delay={0.38}
                  className="italic text-accent"
                />
              </h1>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.1, ease: EASE, delay: 0.55 }}
                className="mt-6 flex max-w-xl gap-5 sm:gap-6 lg:mt-10"
              >
                <span className="mt-1 h-auto w-px shrink-0 bg-gradient-to-b from-accent/70 via-accent/20 to-transparent" />
                <p className="text-[14.5px] leading-[1.7] text-foreground/60 sm:text-[15px] sm:leading-[1.75] md:text-base">
                  An Ethiopia-based design, manufacturing and construction
                  house.{" "}
                  {/* Six lines of copy crowded the piece off a phone screen,
                      so the detail waits until there is room for it. */}
                  <span className="sm:hidden">
                    Furniture, metal works and interiors, built in our own
                    workshop.
                  </span>
                  <span className="hidden sm:inline">
                    Custom furniture, precision metal works and complete
                    interior fit-outs &mdash; drawn, built in our own workshop,
                    and installed by the same team that detailed them.
                  </span>
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.1, ease: EASE, delay: 0.7 }}
                className="mt-7 lg:mt-12"
              >
                <div className="flex flex-wrap items-center gap-x-10 gap-y-4">
                  <Link
                    href="/projects"
                    className="group relative inline-flex w-full items-center justify-center gap-4 overflow-hidden rounded-full bg-accent px-9 py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-ink sm:w-auto"
                  >
                    {/* a wipe, not a colour swap — transform only */}
                    <span className="absolute inset-0 -translate-x-full bg-foreground transition-transform duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0" />
                    <span className="relative z-10">See the work</span>
                    <ArrowRight
                      size={15}
                      className="relative z-10 transition-transform duration-500 group-hover:translate-x-1.5"
                    />
                  </Link>

                  <Link
                    href="/get-started"
                    className="link-rule text-[11px] font-bold uppercase tracking-[0.2em] text-foreground/70 transition-colors hover:text-foreground"
                  >
                    Start a project
                  </Link>
                </div>

                {/* Direct lines, held apart from the calls to action */}
                <div className="mt-5 flex flex-col gap-y-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8">
                  <a
                    href="tel:+251911636407"
                    className="group flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.18em] text-foreground/40 transition-colors hover:text-accent"
                  >
                    <span className="relative flex h-1.5 w-1.5 shrink-0">
                      <span className="absolute inset-0 rounded-full bg-accent breathe" />
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    </span>
                    <span className="tnum font-mono">+251 911 636 407</span>
                  </a>

                  <a
                    href="mailto:maizen@maizenworkshop.com.et"
                    className="group flex items-center gap-3 font-mono text-[11px] font-bold lowercase tracking-[0.06em] text-foreground/40 transition-colors hover:text-accent"
                  >
                    <Mail size={13} className="shrink-0" />
                    <span className="truncate">maizen@maizenworkshop.com.et</span>
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* The piece gets its own stage.

            On a phone it used to sit behind the body copy at 38% opacity,
            which read as a smudge rather than as the product. It now owns
            a row of its own at the foot of the hero, at full strength,
            with the type stacked above it — nothing overlaps.

            The wrapper is positioned on small screens, so the piece lays
            itself out inside this row. From lg the wrapper goes static and
            collapses to nothing, and the piece resolves against the section
            again — back to the right-hand side, alongside the type. */}
        <div className="relative z-[1] h-[36svh] w-full shrink-0 sm:h-[42svh] lg:static lg:h-auto">
          <HeroPiece className="inset-0 w-[106%] -translate-x-[3%] sm:w-[98%] sm:translate-x-[1%] lg:inset-y-0 lg:left-auto lg:right-[-3%] lg:w-[63%] lg:translate-x-0" />

          {/* Feather the top edge into the field, ground the foot */}
          <div className="pointer-events-none absolute inset-0 z-[2] bg-[linear-gradient(to_bottom,var(--color-ink-2)_0%,rgba(6,14,10,0.5)_14%,transparent_40%,rgba(6,14,10,0.72)_95%)] lg:hidden" />
        </div>

        {/* Spec bar — figures from the company record */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: EASE, delay: 0.9 }}
          className="relative z-10 border-t border-line bg-ink-2/90"
        >
          <div className="mx-auto grid max-w-[1400px] grid-cols-2 px-6 md:grid-cols-4 md:px-12">
            {[
              { k: "Clients served", v: "30+" },
              { k: "On-site team", v: "20+" },
              { k: "Local & int'l partners", v: "15+" },
              { k: "Workshop", v: "Ayat, A.A." },
            ].map((item, i) => (
              <div
                key={item.k}
                className={`flex flex-col gap-1.5 py-6 md:py-7 ${
                  i !== 0 ? "md:border-l md:border-line md:pl-8" : ""
                } ${i % 2 === 1 ? "border-l border-line pl-6 md:pl-8" : ""}`}
              >
                <span className="font-display text-2xl font-light text-foreground md:text-3xl">
                  {item.v}
                </span>
                <span className="eyebrow text-[9px] text-foreground/35">
                  {item.k}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="pointer-events-none absolute bottom-[8.5rem] right-8 z-10 hidden items-center gap-4 lg:flex md:right-12">
          <span className="eyebrow text-[8px] text-foreground/30">Scroll</span>
          <span className="h-px w-16 bg-gradient-to-r from-transparent to-accent/60" />
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          DISCIPLINE BAND
          ═══════════════════════════════════════════════════════════════ */}
      <section className="mask-edges relative overflow-hidden border-y border-line bg-ink py-7">
        {/* The mask lives on the static section, not on the moving strip —
            masking a promoted layer that is several thousand pixels wide
            re-composites the whole thing on every frame. */}
        <div className="flex w-max drift-slow">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center">
              {[
                "Wood works",
                "Metal works",
                "Interior design",
                "Furniture design",
                "Partitioning",
                "Installations",
                "Floor finish",
                "Branding & signage",
              ].map((word) => (
                <span key={word} className="flex items-center">
                  <span className="whitespace-nowrap px-8 font-display text-xl font-light italic text-foreground/25 md:text-2xl">
                    {word}
                  </span>
                  <span className="h-1 w-1 shrink-0 rounded-full bg-accent/50" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          OUR STORY
          ═══════════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-ink-2 py-28 md:py-40 grain">
        <div
          className="bloom pointer-events-none absolute -left-64 top-0 h-[44rem] w-[44rem]"
          style={{ "--bloom": 0.055 }}
        />

        <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-12">
          <div className="grid grid-cols-1 gap-x-20 gap-y-16 lg:grid-cols-12">
            <motion.div {...inView} variants={stagger} className="lg:col-span-7">
              <motion.div variants={rise}>
                <SectionLabel className="mb-10">Our story</SectionLabel>
              </motion.div>

              <motion.h2
                variants={rise}
                className="font-display text-[clamp(1.9rem,4.2vw,3.4rem)] font-light leading-[1.14] tracking-[-0.03em] text-foreground"
              >
                The first project we ever undertook was{" "}
                <span className="italic text-accent">our own workshop.</span>
              </motion.h2>

              <motion.p
                variants={rise}
                className="mt-9 max-w-2xl text-[15px] leading-[1.9] text-foreground/55"
              >
                We laid the foundation, designed the space and brought our own
                vision to life &mdash; a tangible testament to the quality and
                dedication we deliver to every client, every single time. We
                built our own success, and now we&rsquo;re ready to build
                yours.
              </motion.p>

              <motion.div
                variants={rise}
                className="mt-12 grid max-w-2xl grid-cols-1 gap-8 border-t border-line pt-12 text-[15px] leading-[1.85] text-foreground/50 sm:grid-cols-2"
              >
                <p>
                  <span className="text-foreground/80">Maizen</span>{" "}
                  was born from a hands-on understanding of how spaces are designed,
                  built and used. Our foundation is rooted in craftsmanship
                  &mdash; particularly custom furniture production and precision
                  metal works &mdash; combined with a deep appreciation for
                  functional, well-designed environments.
                </p>
                <p>
                  Exposure to diverse design standards and construction
                  practices shaped a clear ambition: to deliver fully
                  integrated interior solutions that meet global quality
                  expectations while responding to the Ethiopian context.
                  Today Maizen is a design-and-build partner that turns ideas
                  into durable, well-crafted spaces.
                </p>
              </motion.div>

              <motion.div variants={rise} className="mt-14">
                <Link
                  href="/projects"
                  className="group inline-flex items-center gap-4 text-[11px] font-bold uppercase tracking-[0.22em] text-foreground/70 transition-colors hover:text-accent"
                >
                  <span className="link-rule">Selected projects</span>
                  <ArrowUpRight
                    size={14}
                    className="transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </Link>
              </motion.div>
            </motion.div>

            {/* Philosophy */}
            <motion.aside
              {...inView}
              variants={rise}
              className="relative lg:col-span-5"
            >
              <div className="relative overflow-hidden rounded-[1.75rem] border border-line bg-surface-2/80 p-9 md:p-12">
                <div className="absolute inset-y-0 left-0 w-[6px] timber opacity-90" />
                <div
                  className="bloom pointer-events-none absolute -right-24 -top-24 h-64 w-64"
                  style={{ "--bloom": 0.13 }}
                />

                <SectionLabel className="mb-9">Philosophy</SectionLabel>

                <p className="font-display text-7xl leading-[0.6] text-accent/40">
                  &ldquo;
                </p>

                <p className="mt-4 font-display text-lg font-light italic leading-[1.6] text-foreground/80 md:text-xl">
                  Good design must be supported by strong engineering and
                  skilled craftsmanship. Every project is a collaboration,
                  where the client&rsquo;s vision is translated into practical,
                  well-executed solutions. We create spaces that balance
                  aesthetics with performance, so that each element &mdash;
                  especially furniture and metal components &mdash; serves a
                  clear purpose and endures over time.
                </p>

                <div className="mt-10 flex items-center gap-4 border-t border-line pt-7">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-accent/30 bg-accent/10">
                    <Ruler size={14} className="text-accent" />
                  </span>
                  <span className="eyebrow text-[9px] text-foreground/40">
                    The Maizen standard
                  </span>
                </div>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          SELECTED WORK
          ═══════════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden border-t border-line bg-ink py-24 md:py-32">
        <div className="mx-auto max-w-[1400px] px-6 md:px-12">
          <motion.div
            {...inView}
            variants={rise}
            className="mb-14 flex flex-col justify-between gap-7 md:flex-row md:items-end"
          >
            <div>
              <SectionLabel className="mb-8">Selected work</SectionLabel>
              <h2 className="font-display text-[clamp(2.25rem,5.5vw,4.5rem)] font-light leading-[0.98] tracking-[-0.035em] text-foreground">
                Drawn here.
                <br />
                <span className="italic text-accent">Built here.</span>
              </h2>
            </div>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-foreground/60 transition-colors hover:text-accent"
            >
              <span className="link-rule">All projects</span>
              <ArrowRight
                size={14}
                className="transition-transform duration-500 group-hover:translate-x-1.5"
              />
            </Link>
          </motion.div>

          <motion.div
            {...inView}
            variants={stagger}
            className="grid grid-cols-1 gap-4 lg:grid-cols-12"
          >
            {showcase.map((p, i) => {
              const span =
                i === 0
                  ? "lg:col-span-7 lg:h-[32rem]"
                  : i === 1
                  ? "lg:col-span-5 lg:h-[32rem]"
                  : "lg:col-span-6 lg:h-[26rem]";
              return (
                <motion.div variants={rise} key={p.slug} className={`col-span-1 ${span}`}>
                  <Link
                    href="/projects"
                    className="group relative block h-[20rem] w-full overflow-hidden rounded-[1.5rem] border border-line bg-ink sm:h-[24rem] lg:h-full"
                  >
                    <Image
                      src={p.plates[0].src}
                      alt={p.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 55vw"
                      className="object-cover transition-transform duration-[1500ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]"
                    />
                    <span className="absolute inset-0 bg-ink/20 mix-blend-multiply transition-opacity duration-700 group-hover:opacity-40" />
                    <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/15 to-transparent" />
                    <span className="absolute inset-0 bg-gradient-to-br from-accent/[0.14] to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />

                    <span className="absolute left-6 top-6 rounded-full border border-line-strong bg-ink/80 px-3.5 py-1.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-foreground/80">
                      {p.engagement}
                    </span>

                    <span className="absolute inset-x-0 bottom-0 block p-6 md:p-8">
                      <span className="flex items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.22em] text-accent">
                        {p.sector}
                        <span className="h-px w-5 bg-accent/50" />
                        <span className="text-foreground/40">{p.year}</span>
                      </span>
                      <span className="mt-3 block font-display text-2xl font-light leading-[1.1] tracking-[-0.02em] text-foreground md:text-3xl">
                        {p.title}
                      </span>
                      <span className="mt-1.5 block text-xs text-foreground/50">
                        {p.client}
                      </span>
                    </span>

                    <span className="absolute bottom-6 right-6 flex h-10 w-10 items-center justify-center rounded-full border border-accent/40 bg-ink/85 opacity-0 transition-opacity duration-500 group-hover:opacity-100 md:bottom-8 md:right-8">
                      <ArrowUpRight size={15} className="text-accent" />
                    </span>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          MATERIALS
          ═══════════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden border-t border-line bg-ink-2 py-24 md:py-32 grain">
        <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-12">
          <motion.div
            {...inView}
            variants={stagger}
            className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-20"
          >
            <motion.div variants={rise} className="lg:col-span-4">
              <SectionLabel className="mb-8">Materials</SectionLabel>
              <h2 className="font-display text-[clamp(1.75rem,3.2vw,2.75rem)] font-light leading-[1.1] tracking-[-0.03em] text-foreground">
                We choose the stock
                <br />
                <span className="italic text-accent">before</span> we choose
                the form.
              </h2>
              <p className="mt-7 max-w-sm text-sm leading-[1.8] text-foreground/50">
                Every piece begins at the rack. Grain direction, movement,
                weight and finish are settled on paper, then matched to the
                board or the section that suits them.
              </p>
            </motion.div>

            <motion.ul variants={rise} className="lg:col-span-8">
              {[
                {
                  n: "01",
                  name: "Solid timber",
                  note: "Select hardwood for frames, tops and joinery",
                  swatch: "timber",
                  icon: Trees,
                },
                {
                  n: "02",
                  name: "Veneer & ply",
                  note: "Stable panels, matched leaves, clean edges",
                  swatch: "end-grain",
                  icon: Trees,
                },
                {
                  n: "03",
                  name: "Carbon steel",
                  note: "Welded frames, railings, brackets, structure",
                  swatch: "steel",
                  icon: Flame,
                },
                {
                  n: "04",
                  name: "Aluminium & gypsum",
                  note: "Partitioning systems and ceilings",
                  swatch: "cool",
                  icon: PencilRuler,
                },
                {
                  n: "05",
                  name: "Brass & hardware",
                  note: "Fittings, pulls, hinges and precision fixings",
                  swatch: "brass",
                  icon: Hammer,
                },
                {
                  n: "06",
                  name: "Ceramic & finishes",
                  note: "Floor finish, paint and surface protection",
                  swatch: "neutral",
                  icon: Hammer,
                },
              ].map((m) => (
                <li
                  key={m.n}
                  className="group flex items-center gap-5 border-b border-line py-5 transition-colors duration-500 first:border-t hover:border-accent/30 md:gap-8 md:py-6"
                >
                  <span className="eyebrow w-8 shrink-0 text-[9px] text-foreground/25 transition-colors group-hover:text-accent">
                    {m.n}
                  </span>

                  <span
                    className={`h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-line-strong transition-transform duration-700 group-hover:scale-[1.08] md:h-12 md:w-16 ${
                      m.swatch === "timber"
                        ? "timber"
                        : m.swatch === "end-grain"
                        ? "end-grain"
                        : m.swatch === "steel"
                        ? "bg-gradient-to-br from-[#2a3b33] via-[#54685d] to-[#16221c]"
                        : m.swatch === "cool"
                        ? "bg-gradient-to-br from-[#1e3a2b] via-[#7e9c8c] to-[#0b1a14]"
                        : m.swatch === "brass"
                        ? "bg-gradient-to-br from-[#b9702b] via-[#f97316] to-[#432a14]"
                        : "bg-gradient-to-br from-[#ecfdf5]/70 via-[#9fb3a8] to-[#1e3a2b]"
                    }`}
                  />

                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-lg font-light text-foreground transition-colors group-hover:text-accent md:text-xl">
                      {m.name}
                    </span>
                    <span className="mt-0.5 block text-xs leading-relaxed text-foreground/40">
                      {m.note}
                    </span>
                  </span>

                  <m.icon
                    size={16}
                    strokeWidth={1.4}
                    className="shrink-0 text-foreground/15 transition-colors duration-500 group-hover:text-accent/70"
                  />
                </li>
              ))}
            </motion.ul>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          DEPARTMENTS
          ═══════════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden border-t border-line bg-ink py-28 md:py-36">
        <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-12">
          <motion.div
            {...inView}
            variants={stagger}
            className="mb-16 flex flex-col justify-between gap-8 md:mb-20 md:flex-row md:items-end"
          >
            <motion.div variants={rise}>
              <SectionLabel className="mb-8">Departments</SectionLabel>
              <h2 className="font-display text-[clamp(2.25rem,5.5vw,4.5rem)] font-light leading-[0.98] tracking-[-0.035em] text-foreground">
                Three departments,
                <br />
                <span className="italic text-accent">one workshop.</span>
              </h2>
            </motion.div>
            <motion.div variants={rise}>
              <Link
                href="/get-started"
                className="group inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-foreground/60 transition-colors hover:text-accent"
              >
                <span className="link-rule">Brief us</span>
                <ArrowRight
                  size={14}
                  className="transition-transform duration-500 group-hover:translate-x-1.5"
                />
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            {...inView}
            variants={stagger}
            className="grid grid-cols-1 gap-4 lg:grid-cols-3"
          >
            {[
              {
                num: "01",
                icon: Hammer,
                title: "Furniture & Metal Works",
                desc: "Our core strength: the design and production of custom furniture and metal-based elements — workstations, storage systems, partitions, railings, fittings and bespoke interior features. Every piece is engineered for durability, safety and visual harmony.",
                items: [
                  "Metal works",
                  "Wood works",
                  "Workstations",
                  "Storage systems",
                  "Railings & fittings",
                  "Ceramic works",
                ],
              },
              {
                num: "02",
                icon: PencilRuler,
                title: "Interior Design & Build",
                desc: "Complete interior solutions — from space planning and material selection to construction, fit-out and final installation — ensuring consistency from concept through to completion.",
                items: [
                  "Interior design",
                  "Exterior design",
                  "Furniture design",
                  "Product design",
                  "Partitioning",
                  "Floor finish",
                ],
              },
              {
                num: "03",
                icon: Palette,
                title: "Branding & Visual Integration",
                desc: "We support spatial branding through signage, environmental graphics and printed materials, making sure the physical space aligns with the client's brand identity.",
                items: [
                  "Signage",
                  "Environmental graphics",
                  "Printed materials",
                  "Graphic design",
                  "Brand guidelines",
                  "Paint",
                ],
              },
            ].map((dept) => (
              <motion.article
                key={dept.num}
                variants={rise}
                className="group relative overflow-hidden rounded-[1.75rem] border border-line bg-gradient-to-b from-surface-2/70 to-ink p-8 transition-colors duration-700 hover:border-accent/25 md:p-10"
              >
                <span className="pointer-events-none absolute -top-6 right-5 select-none font-display text-[8rem] font-light leading-none text-foreground/[0.035] transition-colors duration-700 group-hover:text-accent/[0.07]">
                  {dept.num}
                </span>

                <div className="relative z-10 flex items-start justify-between gap-5">
                  <div>
                    <span className="eyebrow text-[9px] text-accent/70">
                      Dept. {dept.num}
                    </span>
                    <h3 className="mt-4 max-w-[14ch] font-display text-2xl font-light leading-[1.1] tracking-[-0.02em] text-foreground">
                      {dept.title}
                    </h3>
                  </div>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-foreground/[0.03] transition-all duration-500 group-hover:border-accent/40 group-hover:bg-accent/10">
                    <dept.icon size={18} strokeWidth={1.4} className="text-accent" />
                  </span>
                </div>

                <p className="relative z-10 mt-7 text-sm leading-[1.8] text-foreground/50">
                  {dept.desc}
                </p>

                <ul className="relative z-10 mt-8">
                  {dept.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 border-b border-line/60 py-2.5 text-[11px] uppercase tracking-[0.12em] text-foreground/45 transition-colors duration-300 group-hover:text-foreground/70"
                    >
                      <span className="h-1 w-1 shrink-0 rounded-full bg-accent/50" />
                      {item}
                    </li>
                  ))}
                </ul>

                <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-accent to-transparent transition-all duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-full" />
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          CAPABILITY INDEX
          ═══════════════════════════════════════════════════════════════ */}
      <section className="relative border-t border-line bg-ink-2 py-24 md:py-32 grain">
        <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-12">
          <motion.div
            {...inView}
            variants={rise}
            className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
          >
            <div>
              <SectionLabel className="mb-7">Capability index</SectionLabel>
              <h2 className="font-display text-[clamp(1.6rem,3vw,2.5rem)] font-light tracking-[-0.03em] text-foreground">
                Eighteen trades, under one roof.
              </h2>
            </div>
            <p className="max-w-xs text-xs leading-[1.9] text-foreground/40">
              Nothing here is subcontracted away from our own supervision.
            </p>
          </motion.div>

          <motion.ol
            {...inView}
            variants={stagger}
            className="grid grid-cols-1 gap-x-16 md:grid-cols-2"
          >
            {[
              "Partitioning",
              "Aluminium & gypsum",
              "Floor finish",
              "Metal works",
              "Wood works",
              "Ceramic works",
              "Installations",
              "Electric & sanitary",
              "Site work",
              "Paint",
              "Exterior design",
              "Interior design",
              "Graphic design",
              "Product design",
              "Furniture design",
              "Signage & environmental graphics",
              "Printed materials",
              "Brand guidelines",
            ].map((svc, i) => (
              <motion.li
                key={svc}
                variants={rise}
                className="group relative flex items-baseline gap-6 border-b border-line py-4 md:py-5"
              >
                <span className="eyebrow w-10 shrink-0 text-[9px] text-foreground/20 transition-colors duration-500 group-hover:text-accent">
                  S.{String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex-1 font-display text-lg font-light text-foreground/75 transition-all duration-500 group-hover:translate-x-2 group-hover:text-foreground md:text-xl">
                  {svc}
                </span>
                <ArrowUpRight
                  size={15}
                  className="shrink-0 -translate-x-2 text-accent opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100"
                />
                <span className="absolute bottom-0 left-0 h-px w-0 bg-accent/60 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-full" />
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          PROCESS
          ═══════════════════════════════════════════════════════════════ */}
      <section
        id="process"
        ref={processRef}
        className="relative overflow-hidden border-t border-line bg-ink py-28 md:py-40"
      >
        <div
          className="bloom pointer-events-none absolute left-1/2 top-1/2 h-[54rem] w-[54rem] -translate-x-1/2 -translate-y-1/2"
          style={{ "--bloom": 0.05 }}
        />

        <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-12">
          <motion.div {...inView} variants={rise} className="mb-20 max-w-2xl">
            <SectionLabel className="mb-8">Method</SectionLabel>
            <h2 className="font-display text-[clamp(2.25rem,5.5vw,4.25rem)] font-light leading-[1] tracking-[-0.035em] text-foreground">
              Four phases, and
              <br />
              <span className="italic text-accent">no surprises.</span>
            </h2>
          </motion.div>

          <div className="relative mb-px h-px w-full bg-line">
            <motion.span
              style={{ scaleX: processProgress }}
              className="absolute inset-0 origin-left bg-gradient-to-r from-accent via-accent to-accent/30"
            />
          </div>

          <motion.ol
            {...inView}
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
          >
            {[
              {
                step: "01",
                title: "Discovery & briefing",
                desc: "Site visits, functional requirements, brand guidelines and budget, mapped into a precise written brief before anything is drawn.",
              },
              {
                step: "02",
                title: "Design & engineering",
                desc: "Concepts become technical drawings, 3D models and material specifications. Every dimension is resolved before a tool is lifted.",
              },
              {
                step: "03",
                title: "Fabrication",
                desc: "Metal works, wood works and interior elements are built to specification under direct supervision in our Addis Ababa facility.",
              },
              {
                step: "04",
                title: "Installation & delivery",
                desc: "Furniture, partitioning, flooring, electric, sanitary and finishes — installed by our own on-site team, on schedule.",
              },
            ].map((phase, i) => (
              <motion.li
                key={phase.step}
                variants={rise}
                className={`group relative pb-14 pt-10 lg:pr-10 ${
                  i !== 0 ? "lg:border-l lg:border-line lg:pl-10" : ""
                }`}
              >
                <span className="absolute -top-[5px] left-0 h-[9px] w-[9px] rounded-full border border-accent/60 bg-ink transition-all duration-500 group-hover:bg-accent group-hover:shadow-[0_0_18px_rgba(249,115,22,0.7)] lg:left-[-5px]" />

                <span className="font-mono text-xs tracking-[0.3em] text-accent/70">
                  {phase.step}
                </span>
                <h3 className="mt-6 font-display text-xl font-light leading-[1.2] tracking-[-0.02em] text-foreground md:text-2xl">
                  {phase.title}
                </h3>
                <p className="mt-5 max-w-xs text-sm leading-[1.8] text-foreground/45">
                  {phase.desc}
                </p>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          VISION, MISSION & VALUES — the light room
          ═══════════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-foreground py-28 text-surface md:py-40">
        <div className="pointer-events-none absolute inset-0 opacity-[0.07] end-grain" />

        <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-12">
          <motion.div
            {...inView}
            variants={stagger}
            className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-24"
          >
            <motion.div variants={rise} className="lg:col-span-7">
              <SectionLabel className="mb-10" tone="deep">
                Vision & mission
              </SectionLabel>

              <h2 className="font-display text-[clamp(2rem,4.8vw,3.75rem)] font-light leading-[1.06] tracking-[-0.035em]">
                To become a leading authority in custom furniture, metal works
                and
                <span className="italic text-accent-deep">
                  {" "}
                  integrated interiors
                </span>{" "}
                in Ethiopia and East Africa.
              </h2>

              <p className="mt-10 max-w-xl text-[15px] leading-[1.9] text-surface/70">
                Our mission is to deliver seamless design-and-build solutions
                by combining creative design, skilled manufacturing and
                technical expertise &mdash; producing interiors and furniture
                that elevate brands, improve functionality and stand the test
                of time.
              </p>

              <div className="mt-12 flex flex-wrap gap-x-14 gap-y-7 border-t border-surface/15 pt-10">
                {[
                  { v: "30+", k: "Clients" },
                  { v: "20+", k: "On-site team" },
                  { v: "3", k: "Architects" },
                  { v: "2", k: "Engineers" },
                  { v: "5", k: "International partners" },
                ].map((s) => (
                  <div key={s.k} className="flex flex-col gap-1">
                    <span className="font-display text-3xl font-light tracking-tight md:text-4xl">
                      {s.v}
                    </span>
                    <span className="eyebrow text-[9px] text-surface/45">
                      {s.k}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div variants={rise} className="lg:col-span-5">
              <span className="eyebrow text-[9px] text-surface/40">
                Core values
              </span>
              <ol className="mt-8">
                {[
                  {
                    n: "01",
                    k: "Integrity",
                    v: "Honest communication and transparent processes",
                  },
                  {
                    n: "02",
                    k: "Craftsmanship",
                    v: "Precision, durability and attention to detail",
                  },
                  {
                    n: "03",
                    k: "Excellence",
                    v: "High standards in design, production and execution",
                  },
                  {
                    n: "04",
                    k: "Innovation",
                    v: "Practical creativity in materials, systems and solutions",
                  },
                  {
                    n: "05",
                    k: "Accountability",
                    v: "Full ownership of quality, timelines and outcomes",
                  },
                ].map((val) => (
                  <li
                    key={val.n}
                    className="group flex items-start gap-5 border-b border-surface/15 py-5 first:border-t"
                  >
                    <span className="eyebrow mt-1.5 shrink-0 text-[9px] text-surface/30 transition-colors group-hover:text-accent-deep">
                      {val.n}
                    </span>
                    <span>
                      <span className="block font-display text-lg font-light transition-colors group-hover:text-accent-deep">
                        {val.k}
                      </span>
                      <span className="mt-0.5 block text-xs leading-relaxed text-surface/55">
                        {val.v}
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          THE WORKSHOP
          ═══════════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-ink-2 py-28 md:py-36 grain">
        <div
          className="bloom pointer-events-none absolute left-1/2 top-1/3 h-[46rem] w-[46rem] -translate-x-1/2"
          style={{ "--bloom": 0.07 }}
        />

        <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-12">
          <motion.div {...inView} variants={rise} className="mb-16 max-w-xl">
            <SectionLabel className="mb-8">Visit</SectionLabel>
            <h2 className="font-display text-[clamp(2rem,4.5vw,3.5rem)] font-light leading-[1.04] tracking-[-0.035em] text-foreground">
              The workshop
            </h2>
            <p className="mt-6 text-sm leading-[1.85] text-foreground/50">
              Drawings, machines and the finishing room share one floor. Come
              and see a piece being made before you commission one.
            </p>
          </motion.div>

          <motion.div
            {...inView}
            variants={rise}
            className="group overflow-hidden rounded-[1.75rem] border border-line bg-surface-2/70"
          >
            <div className="flex flex-col lg:flex-row">
              <div className="relative flex w-full flex-col justify-between gap-12 border-b border-line p-9 md:p-12 lg:w-5/12 lg:border-b-0 lg:border-r">
                <div className="absolute inset-y-0 left-0 w-[5px] timber opacity-80" />

                <div className="flex items-center gap-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent breathe" />
                  <span className="eyebrow text-[9px] text-accent">
                    Open facility
                  </span>
                </div>

                <dl className="space-y-8">
                  <div>
                    <dt className="eyebrow mb-3 text-[9px] text-foreground/35">
                      Address
                    </dt>
                    <dd className="font-display text-base font-light leading-[1.7] text-foreground/90">
                      Maizen Workshop
                      <br />
                      Ayat, Kibir Demena
                      <br />
                      Lemi Kura, Addis Ababa
                    </dd>
                  </div>
                  <div>
                    <dt className="eyebrow mb-3 text-[9px] text-foreground/35">
                      Coordinates
                    </dt>
                    <dd className="font-mono text-xs tracking-wider text-foreground/70">
                      9.0303° N, 38.8834° E
                    </dd>
                  </div>
                  <div>
                    <dt className="eyebrow mb-3 text-[9px] text-foreground/35">
                      Direct line
                    </dt>
                    <dd className="flex flex-col gap-1.5">
                      <a
                        href="tel:+251911636407"
                        className="font-mono text-xs text-foreground/70 transition-colors hover:text-accent"
                      >
                        +251 911 636 407
                      </a>
                      <a
                        href="tel:+251912016794"
                        className="font-mono text-xs text-foreground/70 transition-colors hover:text-accent"
                      >
                        +251 912 016 794
                      </a>
                    </dd>
                  </div>
                </dl>

                <a
                  href="https://www.google.com/maps/place/ML+Furnitures/@9.0301577,38.8808358,18z/data=!4m6!3m5!1s0x164b91b2bb667ca5:0x208d590a3882005f!8m2!3d9.030367!4d38.8834917!16s%2Fg%2F11lt9wvqfl"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn flex w-full items-center justify-between rounded-xl border border-line bg-foreground/[0.03] px-6 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-foreground/80 transition-all duration-500 hover:border-accent/40 hover:text-accent"
                >
                  <span>Open in maps</span>
                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-500 group-hover/btn:-translate-y-1 group-hover/btn:translate-x-1"
                  />
                </a>
              </div>

              <div className="relative h-[340px] w-full overflow-hidden bg-ink lg:h-auto lg:w-7/12">
                <div className="pointer-events-none absolute inset-0 z-10 bg-accent/[0.06] mix-blend-overlay" />
                <div className="h-full w-full opacity-70 grayscale invert-[0.92] transition-all duration-1000 group-hover:opacity-95 group-hover:grayscale-[0.6]">
                  <iframe
                    title="Maizen Workshop location"
                    width="100%"
                    height="100%"
                    frameBorder="0"
                    scrolling="no"
                    loading="lazy"
                    src="https://maps.google.com/maps?q=Ayat%20Kiber%20Demena%20Church,%20Addis%20Ababa,%20Ethiopia&t=&z=16&ie=UTF8&iwloc=&output=embed"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          CLOSING CTA
          ═══════════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden border-t border-line bg-ink py-28 md:py-36">
        <div className="pointer-events-none absolute inset-0 opacity-[0.12] timber mask-fade-b" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px rule-accent" />

        <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-12">
          <motion.div
            {...inView}
            variants={stagger}
            className="flex flex-col items-start justify-between gap-14 lg:flex-row lg:items-end"
          >
            <motion.div variants={rise}>
              <SectionLabel className="mb-9">Next</SectionLabel>
              <h2 className="font-display text-[clamp(2.25rem,6vw,5rem)] font-light leading-[0.98] tracking-[-0.04em] text-foreground">
                Have something
                <br />
                <span className="italic text-accent">worth building?</span>
              </h2>
              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
                <a
                  href="mailto:maizen@maizenworkshop.com.et"
                  className="link-rule text-sm text-foreground/70 transition-colors hover:text-accent"
                >
                  maizen@maizenworkshop.com.et
                </a>
                <a
                  href="tel:+251911636407"
                  className="flex items-center gap-2.5 font-mono text-xs text-foreground/50 transition-colors hover:text-accent"
                >
                  <Phone size={13} /> +251 911 636 407
                </a>
              </div>
            </motion.div>

            <motion.div variants={rise}>
              <Link
                href="/get-started"
                className="group inline-flex items-center gap-5 rounded-full bg-accent px-10 py-5 text-[11px] font-bold uppercase tracking-[0.22em] text-ink transition-colors duration-500 hover:bg-foreground"
              >
                Start a project
                <ArrowRight
                  size={16}
                  className="transition-transform duration-500 group-hover:translate-x-2"
                />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
