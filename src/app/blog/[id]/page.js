"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Calendar, User, Tag, ArrowRight } from "lucide-react";

// ── Data ─────────────────────────────────────────────────────────────────────
const blogPosts = [
  {
    id: 1,
    title: "The Intersection of Forged Carbon and Modern Minimalism",
    excerpt:
      "Exploring how lightweight composite materials are reshaping structural aesthetics in high-end furniture design.",
    author: "X. Mercer",
    role: "Lead Architect",
    date: "August 12, 2026",
    readTime: "7 min read",
    category: "Materials",
    image:
      "https://images.unsplash.com/photo-1600607686527-6fb886090705?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80",
    content: [
      {
        type: "lead",
        text: "Forged carbon provides unparalleled strength without compromising the raw, industrial finish we strive for. At Maizen, this isn't just a material choice — it's a philosophical one.",
      },
      {
        type: "h2",
        text: "Why Carbon Changes Everything",
      },
      {
        type: "p",
        text: "Traditional metalwork has defined the vocabulary of industrial design for over a century. Steel, iron, and brass carry with them a language of permanence — of weight, resistance, and endurance. But forged carbon composite inverts that entire lexicon. It is lighter than aluminum yet stronger than steel. It resists warping under thermal stress and maintains dimensional accuracy to fractions of a millimeter.",
      },
      {
        type: "p",
        text: "For furniture and interior metalwork, this translates into forms that were previously structurally impossible. Cantilevered surfaces with no visible support. Table legs less than four millimeters in diameter bearing loads exceeding 150 kilograms. The aesthetics that once required compromise now require none.",
      },
      {
        type: "h2",
        text: "The Fabrication Challenge",
      },
      {
        type: "p",
        text: "Working with forged carbon in a production environment is not without its complexities. The material is anisotropic — its strength properties differ along different axes — which means structural direction must be considered from the very first sketch. Our engineering team now incorporates fiber orientation maps as standard deliverables alongside traditional 2D elevations.",
      },
      {
        type: "quote",
        text: "The process demands the designer and the engineer exist in the same mind. With carbon, there is no 'we'll figure it out in fabrication.' The decision happens at the drawing board or it does not happen correctly at all.",
        attribution: "— X. Mercer, Lead Architect",
      },
      {
        type: "h2",
        text: "Minimalism as Structural Honesty",
      },
      {
        type: "p",
        text: "Modern minimalism is often misunderstood as emptiness — the removal of decoration for its own sake. At Maizen, we understand minimalism as structural honesty. Every edge, every radius, every joint is derived from a function. It is the material and process revealing themselves, unobscured by ornament.",
      },
      {
        type: "p",
        text: "Forged carbon, with its visible fiber weave and matte obsidian surface, does not hide its nature. It broadcasts it. There is no applied finish that lies about what the object is or how it was made. This radical transparency is, in our view, the most powerful form of minimalist expression available in contemporary materials science.",
      },
      {
        type: "h2",
        text: "Looking Forward",
      },
      {
        type: "p",
        text: "We are currently piloting a hybrid approach — forged carbon primary structures mated to hand-finished Addis Ababa walnut panels — that combines the strength of advanced composites with the warmth of local Ethiopian hardwoods. The result is a material dialogue between the hyper-modern and the deeply rooted. Samples will be presented at our upcoming studio showcase.",
      },
    ],
    tags: ["Carbon Fiber", "Materials Science", "Minimalism", "Fabrication"],
  },
  {
    id: 2,
    title: "Architectural Lighting: Sculpting with Pure Photons",
    excerpt:
      "A deep dive into our luminary staircase project, detailing how directional LED matrices create an atmosphere of clinical precision.",
    author: "V. Sterling",
    role: "Creative Director",
    date: "July 24, 2026",
    readTime: "5 min read",
    category: "Lighting",
    image:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80",
    content: [
      {
        type: "lead",
        text: "Light is not a finishing touch. In our practice, light is the primary material from which the spatial experience is carved.",
      },
      {
        type: "h2",
        text: "The Luminary Staircase",
      },
      {
        type: "p",
        text: "The brief was deceptively simple: design a staircase for a corporate headquarters lobby that commands attention without competing with the building's architecture. The client had seen too many feature staircases that were landmarks in isolation, disconnected from the spatial narrative around them.",
      },
      {
        type: "p",
        text: "Our response was to make light the primary material. The structural steel is almost incidental — a framework designed to disappear. What remains, what you perceive from 40 meters away, is a cascading sequence of horizontal light planes, each step edge emitting a 2700K warm white that pools on the polished concrete below.",
      },
      {
        type: "h2",
        text: "Engineering Precision Light",
      },
      {
        type: "p",
        text: "Each step houses a custom LED matrix — 48 individual point sources per linear meter — controlled by a DMX system that allows the entire staircase to shift color temperature, intensity, and pulse pattern in real time. The corporate client can morph the staircase from clinical 6500K daylight white for presentation days to a warm 2200K amber for evening events.",
      },
      {
        type: "quote",
        text: "We are fundamentally in the business of making people feel things in space. Light is the most immediate instrument we have. Touch a light switch, and you have changed the entire emotional register of a room.",
        attribution: "— V. Sterling, Creative Director",
      },
      {
        type: "h2",
        text: "Diffusion and Form",
      },
      {
        type: "p",
        text: "The diffusion channels are machined from a single-pour acrylic substrate to achieve uniform light emission without visible hotspots. This was the most technically demanding aspect of the project. We went through eleven diffusion formulations before achieving a coefficient of variation below 2% across the full 28-meter run.",
      },
      {
        type: "p",
        text: "The result is a staircase where you cannot locate the source of light. It simply exists, emanating from the geometry itself. This erasure of the light source is, for us, the highest achievement in architectural lighting design.",
      },
    ],
    tags: ["Lighting Design", "LED", "Architecture", "Staircases"],
  },
  {
    id: 3,
    title: "Why 'Form Follows Function' is Dead",
    excerpt:
      "In the modern era, form and function must exist in a state of absolute symbiosis. A functional piece that lacks aesthetic purity is a missed opportunity.",
    author: "T. Wright",
    role: "Design Theorist",
    date: "June 03, 2026",
    readTime: "9 min read",
    category: "Philosophy",
    image:
      "https://images.unsplash.com/photo-1541123437800-141315182dd3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80",
    content: [
      {
        type: "lead",
        text: "Louis Sullivan's dictum has guided designers for over a century. It is time to retire it — not because it is wrong, but because it has become a crutch for mediocrity.",
      },
      {
        type: "h2",
        text: "The Problem with Hierarchy",
      },
      {
        type: "p",
        text: "The phrase 'form follows function' establishes a hierarchy: function is primary, form is derivative. This is a useful corrective against pure ornamentalism, but as a positive design philosophy, it is dangerously incomplete. The moment form is positioned as secondary — as a consequence rather than a co-equal — designers begin to cut aesthetic corners and justify them.",
      },
      {
        type: "p",
        text: "We have all seen the result. Brutalist buildings that are functionally sensible and humanly alienating. Ergonomic chairs designed for lumbar science that make their users look like they are sitting in medical apparatus. Industrial shelving that organizes beautifully and destroys the character of every room it enters.",
      },
      {
        type: "h2",
        text: "The Case for Symbiosis",
      },
      {
        type: "p",
        text: "At Maizen, we operate from a different premise: form and function are not in a relationship of priority. They are in a relationship of symbiosis. Each defines and enables the other. A table that is structurally impeccable but aesthetically inert is a failure. A beautiful object that cannot perform its task is equally a failure.",
      },
      {
        type: "quote",
        text: "The question is never 'does this work?' nor 'does this look good?' The question is always both simultaneously. If you cannot answer both with conviction, the design is unfinished.",
        attribution: "— T. Wright, Design Theorist",
      },
      {
        type: "h2",
        text: "Ethiopian Context",
      },
      {
        type: "p",
        text: "Working in Addis Ababa provides a particular lens on this question. Ethiopian craft traditions — weaving, metalwork, woodworking — do not historically separate form from function. A traditional injera basket is engineered to maintain moisture, to stack efficiently, to present food at the correct height. It is also one of the most beautiful objects in East African material culture. No one designed the basket by first solving function and then adding beauty. The two emerged together.",
      },
      {
        type: "p",
        text: "This integrated tradition informs how we approach every commission. We do not design the structure and then skin it in aesthetics. We hold both in tension from the first mark on paper. The material, the joint, the surface — each decision is simultaneously structural and expressive. This is the standard we apply to a desk leg, to a curtain-wall frame, to a complete interior environment.",
      },
      {
        type: "h2",
        text: "A New Dictum",
      },
      {
        type: "p",
        text: "If Sullivan's maxim must persist, let us amend it: form and function are one. Not sequence, not hierarchy. Simultaneity. The object that achieves this — that performs impeccably and moves the person who uses it — is the object worth making.",
      },
    ],
    tags: ["Design Philosophy", "Theory", "Craft", "Ethiopia"],
  },
];

// ── Animation Variants ────────────────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

// ── Content Block Renderer ────────────────────────────────────────────────────
function ContentBlock({ block, index }) {
  const base = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut", delay: index * 0.05 } } };

  switch (block.type) {
    case "lead":
      return (
        <motion.p variants={base} className="font-display text-xl md:text-2xl font-light italic text-foreground/80 leading-[1.6] mb-12 border-l border-accent/60 pl-7">
          {block.text}
        </motion.p>
      );
    case "h2":
      return (
        <motion.h2 variants={base} className="text-2xl md:text-[2rem] font-display font-light tracking-[-0.025em] text-foreground mt-16 mb-6 flex items-center gap-4">
          <span className="w-6 h-px bg-accent shrink-0" />
          {block.text}
        </motion.h2>
      );
    case "p":
      return (
        <motion.p variants={base} className="text-foreground/55 text-[15px] md:text-base leading-[1.95] mb-6">
          {block.text}
        </motion.p>
      );
    case "quote":
      return (
        <motion.blockquote
          variants={base}
          className="relative my-12 bg-gradient-to-br from-surface-3/50 to-ink-2/80 border border-accent/20 rounded-2xl p-8 md:p-12 overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-accent to-transparent rounded-l-2xl" />
          <span className="absolute top-4 right-8 text-[120px] leading-none font-serif text-accent/5 select-none pointer-events-none">&ldquo;</span>
          <p className="font-display text-xl md:text-2xl font-light text-foreground/90 leading-[1.6] italic mb-6 relative z-10">
            {block.text}
          </p>
          <span className="text-[11px] font-bold uppercase tracking-widest text-accent">
            {block.attribution}
          </span>
        </motion.blockquote>
      );
    default:
      return null;
  }
}

// ── Main Component ────────────────────────────────────────────────────────────
export default function BlogPostPage() {
  const { id } = useParams();
  const post = blogPosts.find((p) => p.id === Number(id));

  if (!post) {
    return (
      <div className="min-h-screen bg-ink-2 flex flex-col items-center justify-center text-foreground gap-6">
        <h1 className="font-display text-6xl font-light text-accent">404</h1>
        <p className="text-foreground/60 uppercase tracking-widest text-sm">Article not found.</p>
        <Link
          href="/blog"
          className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-foreground hover:text-accent transition-colors"
        >
          <ArrowLeft size={14} /> Back to Journal
        </Link>
      </div>
    );
  }

  const relatedPosts = blogPosts.filter((p) => p.id !== post.id).slice(0, 2);

  return (
    <div className="min-h-screen bg-ink-2 ">

      {/* ── HERO ── */}
      <div className="relative h-[75vh] min-h-[520px] w-full overflow-hidden">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center scale-110"
          style={{ backgroundImage: `url(${post.image})`, filter: "brightness(0.3) saturate(0.4)" }}
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink-2 via-ink-2/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-2/80 to-transparent" />

        {/* Grid texture */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(249,115,22,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(249,115,22,0.02)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none" />

        {/* Content */}
        <div className="relative z-10 h-full container mx-auto px-6 md:px-12 flex flex-col justify-end pb-16">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
          >
            {/* Back link */}
            <motion.div variants={fadeUp}>
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-foreground/50 hover:text-accent transition-colors mb-10 group"
              >
                <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
                The Journal
              </Link>
            </motion.div>

            {/* Category badge */}
            <motion.div variants={fadeUp} className="mb-6">
              <span className="px-4 py-1.5 text-[10px] uppercase tracking-widest font-bold bg-accent/15 border border-accent/40 text-accent rounded-full">
                {post.category}
              </span>
            </motion.div>

            {/* Title */}
            <motion.h1
              variants={fadeUp}
              className="font-display text-[clamp(2.25rem,6vw,5rem)] font-light tracking-[-0.038em] text-foreground leading-[1.02] max-w-4xl mb-8"
            >
              {post.title}
            </motion.h1>

            {/* Meta */}
            <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-x-8 gap-y-3 text-[11px] uppercase tracking-widest font-bold text-foreground/40">
              <span className="flex items-center gap-2">
                <User size={12} className="text-accent" />
                {post.author}
                <span className="text-foreground/20 font-normal">·</span>
                <span className="font-normal normal-case text-foreground/30">{post.role}</span>
              </span>
              <span className="flex items-center gap-2">
                <Calendar size={12} className="text-accent" />
                {post.date}
              </span>
              <span className="px-3 py-1 rounded-full border border-line-strong text-foreground/30 font-normal">
                {post.readTime}
              </span>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* ── ARTICLE BODY ── */}
      <div className="container mx-auto px-6 md:px-12 max-w-4xl py-20">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
        >
          {post.content.map((block, i) => (
            <ContentBlock key={i} block={block} index={i} />
          ))}
        </motion.div>

        {/* Tags */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 pt-10 border-t border-line flex flex-wrap items-center gap-3"
        >
          <Tag size={14} className="text-accent" />
          {post.tags.map((tag, i) => (
            <span
              key={i}
              className="px-4 py-2 text-[10px] uppercase tracking-widest font-bold border border-line-strong text-foreground/40 rounded-full hover:border-accent/30 hover:text-foreground/80 transition-all cursor-default"
            >
              {tag}
            </span>
          ))}
        </motion.div>

        {/* Author card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 bg-surface-2/50 border border-line rounded-2xl p-8 flex items-center gap-6"
        >
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-accent/30 to-surface-3 border border-accent/30 flex items-center justify-center text-accent font-display text-xl font-light shrink-0">
            {post.author.charAt(0)}
          </div>
          <div>
            <p className="font-display text-lg font-light text-foreground">{post.author}</p>
            <p className="text-foreground/40 text-xs uppercase tracking-widest mt-1">{post.role} · Maizen Workshop</p>
          </div>
        </motion.div>
      </div>

      {/* ── RELATED ARTICLES ── */}
      <section className="border-t border-accent/10 py-24 bg-ink">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-between mb-14"
          >
            <h2 className="font-serif text-2xl md:text-3xl font-bold uppercase tracking-tight text-foreground">
              More from <span className="text-accent">The Journal</span>
            </h2>
            <Link
              href="/blog"
              className="text-xs font-bold uppercase tracking-widest text-foreground/40 hover:text-accent transition-colors flex items-center gap-2 group"
            >
              All Articles <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {relatedPosts.map((related, index) => (
              <motion.article
                key={related.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: index * 0.15 }}
                className="group relative bg-[#1e3a2b]/10 border border-line hover:border-accent/30 transition-all duration-500 rounded-2xl overflow-hidden flex flex-col"
              >
                {/* Thumbnail */}
                <div className="relative h-48 w-full overflow-hidden">
                  <img
                    src={related.image}
                    alt={related.title}
                    className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 text-[10px] uppercase tracking-widest font-bold bg-ink-2/95 text-accent rounded-full border border-accent/30">
                      {related.category}
                    </span>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-2/60 to-transparent" />
                </div>

                {/* Content */}
                <div className="p-7 flex flex-col flex-grow">
                  <div className="flex items-center gap-4 text-[10px] uppercase tracking-widest font-bold text-foreground/30 mb-4">
                    <span className="flex items-center gap-1.5"><Calendar size={11} className="text-accent" /> {related.date}</span>
                    <span>{related.readTime}</span>
                  </div>
                  <h3 className="font-serif text-lg md:text-xl font-bold uppercase tracking-tight text-foreground group-hover:text-accent transition-colors mb-3 flex-grow leading-tight">
                    {related.title}
                  </h3>
                  <p className="text-foreground/50 text-sm leading-relaxed mb-6 line-clamp-2">
                    {related.excerpt}
                  </p>
                  <Link
                    href={`/blog/${related.id}`}
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-foreground/50 group-hover:text-accent transition-colors mt-auto"
                  >
                    Read Article <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 bg-ink border-t border-line relative overflow-hidden">
        <div
          className="bloom pointer-events-none absolute top-1/2 left-1/2 h-[44rem] w-[44rem] -translate-x-1/2 -translate-y-1/2"
          style={{ "--bloom": 0.055 }}
        />
        <div className="container mx-auto px-6 md:px-12 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-[10px] uppercase tracking-[0.3em] text-accent mb-4 font-bold">Commission a Project</p>
            <h2 className="font-serif text-4xl md:text-6xl font-bold uppercase tracking-tighter text-foreground mb-10 leading-tight">
              Ready to Build <br />
              <span className="text-accent">Something Lasting?</span>
            </h2>
            <Link
              href="/get-started"
              className="group inline-flex items-center gap-4 rounded-full bg-accent px-10 py-4 text-[11px] font-bold uppercase tracking-[0.22em] text-ink transition-colors duration-500 hover:bg-foreground"
            >
              Start a Project <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
