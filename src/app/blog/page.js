"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";

const EASE = [0.16, 1, 0.3, 1];

const blogPosts = [
  {
    id: 1,
    title: "The Intersection of Forged Carbon and Modern Minimalism",
    excerpt:
      "Exploring how lightweight composite materials are reshaping structural aesthetics in high-end furniture design. Forged carbon provides unparalleled strength without compromising the raw, industrial finish we strive for.",
    author: "X. Mercer",
    date: "August 12, 2026",
    category: "Materials",
    image:
      "https://images.unsplash.com/photo-1600607686527-6fb886090705?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 2,
    title: "Architectural Lighting: Sculpting with Pure Photons",
    excerpt:
      "A deep dive into our luminary staircase project, detailing how directional LED matrices and diffused acrylic channels create an atmosphere of clinical precision.",
    author: "V. Sterling",
    date: "July 24, 2026",
    category: "Lighting",
    image:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 3,
    title: "Why “Form Follows Function” is Dead",
    excerpt:
      "In the modern era, form and function must exist in a state of absolute symbiosis. A functional piece that lacks aesthetic purity is a missed opportunity.",
    author: "T. Wright",
    date: "June 03, 2026",
    category: "Philosophy",
    image:
      "https://images.unsplash.com/photo-1541123437800-141315182dd3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
  },
];

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-ink-2 grain">
      {/* ── Head ── */}
      <section className="relative overflow-hidden border-b border-line px-6 pb-20 pt-36 md:px-12 md:pt-44">
        <div className="pointer-events-none absolute inset-0 plan-grid [mask-image:radial-gradient(ellipse_at_30%_10%,black,transparent_75%)]" />
        <div
          className="bloom pointer-events-none absolute -right-32 top-0 h-[40rem] w-[40rem]"
          style={{ "--bloom": 0.07 }}
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE }}
          className="relative z-10 mx-auto max-w-[1400px]"
        >
          <div className="mb-9 flex items-center gap-4">
            <span className="h-px w-10 bg-accent/70" />
            <span className="eyebrow text-accent">Journal</span>
          </div>

          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <h1 className="font-display text-[clamp(2.75rem,8vw,7rem)] font-light leading-[0.92] tracking-[-0.04em] text-foreground">
              Notes from
              <br />
              <span className="italic text-accent">the bench.</span>
            </h1>
            <p className="max-w-md text-[15px] leading-[1.85] text-foreground/50">
              Materials, methods and the thinking behind the work &mdash;
              written by the people who draw and build it.
            </p>
          </div>
        </motion.div>
      </section>

      {/* ── Index ── */}
      <main className="mx-auto max-w-[1400px] px-6 py-16 md:px-12 md:py-24">
        <div className="border-t border-line">
          {blogPosts.map((post, i) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.9, delay: i * 0.08, ease: EASE }}
            >
              <Link
                href={`/blog/${post.id}`}
                className="group grid grid-cols-1 items-center gap-8 border-b border-line py-10 transition-colors duration-500 hover:border-accent/30 md:grid-cols-12 md:gap-12 md:py-12"
              >
                <span className="eyebrow col-span-1 text-[9px] text-foreground/25 transition-colors duration-500 group-hover:text-accent md:col-span-1">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div className="relative col-span-1 h-56 overflow-hidden rounded-xl border border-line bg-ink md:col-span-4 md:h-44">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={post.image}
                    alt=""
                    className="h-full w-full object-cover opacity-70 transition-all duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07] group-hover:opacity-100"
                  />
                  <span className="pointer-events-none absolute inset-0 bg-ink/25 mix-blend-multiply transition-opacity duration-700 group-hover:opacity-0" />
                </div>

                <div className="col-span-1 md:col-span-6">
                  <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[9px] font-semibold uppercase tracking-[0.2em]">
                    <span className="text-accent">{post.category}</span>
                    <span className="h-px w-4 bg-line-strong" />
                    <span className="text-foreground/35">{post.date}</span>
                    <span className="h-px w-4 bg-line-strong" />
                    <span className="text-foreground/35">{post.author}</span>
                  </div>

                  <h2 className="font-display text-2xl font-light leading-[1.15] tracking-[-0.02em] text-foreground transition-colors duration-500 group-hover:text-accent md:text-3xl">
                    {post.title}
                  </h2>

                  <p className="mt-4 max-w-xl text-sm leading-[1.8] text-foreground/45">
                    {post.excerpt}
                  </p>
                </div>

                <span className="col-span-1 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-foreground/40 transition-colors duration-500 group-hover:text-accent md:col-span-1 md:justify-end">
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </span>
              </Link>
            </motion.article>
          ))}
        </div>
      </main>

      {/* ── CTA ── */}
      <section className="relative overflow-hidden border-t border-line bg-ink px-6 py-24 md:px-12 md:py-28">
        <div className="pointer-events-none absolute inset-0 opacity-[0.1] timber mask-fade-b" />
        <div className="relative z-10 mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <h2 className="font-display text-[clamp(1.75rem,4vw,3rem)] font-light leading-[1.05] tracking-[-0.03em] text-foreground">
            Rather talk about
            <span className="italic text-accent"> your project?</span>
          </h2>
          <Link
            href="/get-started"
            className="group inline-flex shrink-0 items-center gap-4 rounded-full bg-accent px-9 py-4 text-[11px] font-bold uppercase tracking-[0.22em] text-ink transition-colors duration-500 hover:bg-foreground"
          >
            Start a project
            <ArrowRight
              size={15}
              className="transition-transform duration-500 group-hover:translate-x-1.5"
            />
          </Link>
        </div>
      </section>
    </div>
  );
}
