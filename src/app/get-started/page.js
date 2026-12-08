"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ArrowLeft, Check, Mail, Phone, MapPin } from "lucide-react";

const EASE = [0.16, 1, 0.3, 1];

const SCOPES = [
  "Custom furniture",
  "Metal works",
  "Wood works & joinery",
  "Interior design & build",
  "Partitioning & ceilings",
  "Doors, gates & cabinets",
  "Floor finish & paint",
  "Branding & signage",
];

const SPACES = [
  "Office / workspace",
  "Retail store",
  "Hospitality",
  "Residential",
  "Institutional",
  "Industrial",
];

const TIMELINES = ["As soon as possible", "1–3 months", "3–6 months", "Still planning"];

const BUDGETS = [
  "Under 500,000 ETB",
  "500,000 – 2M ETB",
  "2M – 10M ETB",
  "Over 10M ETB",
  "Prefer to discuss",
];

const STEPS = ["Contact", "Scope", "Details"];

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="eyebrow mb-3 block text-[9px] text-foreground/40">
        {label}
      </span>
      {children}
    </label>
  );
}

function Chip({ active, children, ...props }) {
  return (
    <button
      type="button"
      {...props}
      className={`rounded-full border px-5 py-2.5 text-[11px] tracking-wide transition-all duration-400 ${
        active
          ? "border-accent bg-accent text-ink"
          : "border-line text-foreground/55 hover:border-line-strong hover:text-foreground"
      }`}
    >
      {children}
    </button>
  );
}

const inputCls =
  "w-full border-b border-line bg-transparent pb-3 font-display text-xl font-light text-foreground outline-none transition-colors placeholder:text-foreground/20 focus:border-accent";

export default function GetStartedPage() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    scopes: [],
    space: "",
    location: "",
    timeline: "",
    budget: "",
    notes: "",
  });

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const toggleScope = (s) =>
    setForm((f) => ({
      ...f,
      scopes: f.scopes.includes(s)
        ? f.scopes.filter((x) => x !== s)
        : [...f.scopes, s],
    }));

  const canAdvance =
    (step === 1 && form.name.trim() && form.email.trim()) ||
    (step === 2 && form.scopes.length > 0) ||
    step === 3;

  const mailto = useMemo(() => {
    const body = [
      `Name / organisation: ${form.name}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone || "—"}`,
      "",
      `Scope: ${form.scopes.join(", ") || "—"}`,
      `Space type: ${form.space || "—"}`,
      `Location: ${form.location || "—"}`,
      `Timeline: ${form.timeline || "—"}`,
      `Budget: ${form.budget || "—"}`,
      "",
      "Notes:",
      form.notes || "—",
    ].join("\n");
    return `mailto:maizen@maizenworkshop.com.et?subject=${encodeURIComponent(
      `Project brief — ${form.name || "New enquiry"}`
    )}&body=${encodeURIComponent(body)}`;
  }, [form]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-ink-2 grain">
      <div className="pointer-events-none absolute inset-0 plan-grid [mask-image:radial-gradient(ellipse_at_50%_0%,black,transparent_70%)]" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-accent/[0.06] blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 pb-28 pt-36 md:px-12 md:pt-44">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-24">
          {/* ── Left: context ── */}
          <aside className="lg:col-span-4">
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-accent/70" />
              <span className="eyebrow text-accent">Start a project</span>
            </div>

            <h1 className="mt-9 font-display text-[clamp(2.25rem,5vw,3.75rem)] font-light leading-[1] tracking-[-0.035em] text-foreground">
              Tell us what
              <br />
              <span className="italic text-accent">you need built.</span>
            </h1>

            <p className="mt-7 max-w-sm text-sm leading-[1.85] text-foreground/50">
              A few questions so we arrive at the first conversation already
              understanding your space, your scope and your schedule.
            </p>

            <div className="mt-12 space-y-5 border-t border-line pt-10">
              {[
                { icon: Mail, v: "maizen@maizenworkshop.com.et", href: "mailto:maizen@maizenworkshop.com.et" },
                { icon: Phone, v: "+251 911 636 407", href: "tel:+251911636407" },
                { icon: Phone, v: "+251 912 016 794", href: "tel:+251912016794" },
              ].map((c) => (
                <a
                  key={c.v}
                  href={c.href}
                  className="group flex items-center gap-4 text-xs text-foreground/55 transition-colors hover:text-accent"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line transition-colors group-hover:border-accent/40">
                    <c.icon size={12} className="text-accent" />
                  </span>
                  <span className="font-mono tracking-wide">{c.v}</span>
                </a>
              ))}
              <div className="flex items-start gap-4 pt-1 text-xs leading-relaxed text-foreground/40">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line">
                  <MapPin size={12} className="text-accent" />
                </span>
                Ayat, Kibir Demena
                <br />
                Lemi Kura, Addis Ababa
              </div>
            </div>
          </aside>

          {/* ── Right: the form ── */}
          <div className="lg:col-span-8">
            {/* progress */}
            <div className="mb-10 flex items-center gap-4">
              {STEPS.map((s, i) => {
                const n = i + 1;
                const done = step > n;
                const active = step === n;
                return (
                  <div key={s} className="flex flex-1 items-center gap-4">
                    <div className="flex-1">
                      <div className="mb-3 flex items-center gap-2">
                        <span
                          className={`font-mono text-[10px] ${
                            active || done ? "text-accent" : "text-foreground/25"
                          }`}
                        >
                          0{n}
                        </span>
                        <span
                          className={`eyebrow text-[9px] ${
                            active ? "text-foreground" : "text-foreground/30"
                          }`}
                        >
                          {s}
                        </span>
                      </div>
                      <div className="h-px w-full bg-line">
                        <motion.div
                          className="h-px bg-accent"
                          initial={false}
                          animate={{ scaleX: done ? 1 : active ? 0.45 : 0 }}
                          style={{ transformOrigin: "left" }}
                          transition={{ duration: 0.7, ease: EASE }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="relative overflow-hidden rounded-[1.75rem] border border-line bg-surface-2/50 p-8 backdrop-blur-sm md:p-12">
              <span className="pointer-events-none absolute inset-y-0 left-0 w-[5px] timber opacity-80" />

              <AnimatePresence mode="wait">
                {/* ── 1 ── */}
                {step === 1 && (
                  <motion.div
                    key="s1"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.45, ease: EASE }}
                    className="space-y-10"
                  >
                    <h2 className="font-display text-2xl font-light tracking-[-0.02em] text-foreground">
                      Who are we speaking with?
                    </h2>

                    <Field label="Name or organisation">
                      <input
                        className={inputCls}
                        value={form.name}
                        onChange={(e) => set("name", e.target.value)}
                        placeholder="Your name"
                      />
                    </Field>

                    <div className="grid grid-cols-1 gap-10 sm:grid-cols-2">
                      <Field label="Email">
                        <input
                          type="email"
                          className={inputCls}
                          value={form.email}
                          onChange={(e) => set("email", e.target.value)}
                          placeholder="you@company.com"
                        />
                      </Field>
                      <Field label="Phone (optional)">
                        <input
                          className={inputCls}
                          value={form.phone}
                          onChange={(e) => set("phone", e.target.value)}
                          placeholder="+251 …"
                        />
                      </Field>
                    </div>
                  </motion.div>
                )}

                {/* ── 2 ── */}
                {step === 2 && (
                  <motion.div
                    key="s2"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.45, ease: EASE }}
                    className="space-y-10"
                  >
                    <h2 className="font-display text-2xl font-light tracking-[-0.02em] text-foreground">
                      What should we build?
                    </h2>

                    <Field label="Scope — choose any">
                      <div className="flex flex-wrap gap-2.5 pt-1">
                        {SCOPES.map((s) => (
                          <Chip
                            key={s}
                            active={form.scopes.includes(s)}
                            onClick={() => toggleScope(s)}
                          >
                            {s}
                          </Chip>
                        ))}
                      </div>
                    </Field>

                    <Field label="Type of space">
                      <div className="flex flex-wrap gap-2.5 pt-1">
                        {SPACES.map((s) => (
                          <Chip
                            key={s}
                            active={form.space === s}
                            onClick={() => set("space", s)}
                          >
                            {s}
                          </Chip>
                        ))}
                      </div>
                    </Field>
                  </motion.div>
                )}

                {/* ── 3 ── */}
                {step === 3 && (
                  <motion.div
                    key="s3"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.45, ease: EASE }}
                    className="space-y-10"
                  >
                    <h2 className="font-display text-2xl font-light tracking-[-0.02em] text-foreground">
                      Where, when, and how much?
                    </h2>

                    <Field label="Site location">
                      <input
                        className={inputCls}
                        value={form.location}
                        onChange={(e) => set("location", e.target.value)}
                        placeholder="Bole, Addis Ababa"
                      />
                    </Field>

                    <Field label="Timeline">
                      <div className="flex flex-wrap gap-2.5 pt-1">
                        {TIMELINES.map((t) => (
                          <Chip
                            key={t}
                            active={form.timeline === t}
                            onClick={() => set("timeline", t)}
                          >
                            {t}
                          </Chip>
                        ))}
                      </div>
                    </Field>

                    <Field label="Indicative budget">
                      <div className="flex flex-wrap gap-2.5 pt-1">
                        {BUDGETS.map((b) => (
                          <Chip
                            key={b}
                            active={form.budget === b}
                            onClick={() => set("budget", b)}
                          >
                            {b}
                          </Chip>
                        ))}
                      </div>
                    </Field>

                    <Field label="Anything else we should know">
                      <textarea
                        rows={4}
                        className={`${inputCls} resize-none text-base leading-relaxed`}
                        value={form.notes}
                        onChange={(e) => set("notes", e.target.value)}
                        placeholder="Drawings, references, constraints…"
                      />
                    </Field>
                  </motion.div>
                )}

                {/* ── Done ── */}
                {step === 4 && (
                  <motion.div
                    key="s4"
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, ease: EASE }}
                    className="py-6 text-center"
                  >
                    <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-accent/40 bg-accent/10">
                      <Check size={26} className="text-accent" />
                    </span>

                    <h2 className="mt-9 font-display text-3xl font-light tracking-[-0.025em] text-foreground">
                      Your brief is ready.
                    </h2>
                    <p className="mx-auto mt-5 max-w-md text-sm leading-[1.85] text-foreground/50">
                      Send it over and we&rsquo;ll come back to you with first
                      questions, a site visit date, and an idea of what it takes
                      to build.
                    </p>

                    <div className="mt-10 flex flex-col items-center justify-center gap-5 sm:flex-row">
                      <a
                        href={mailto}
                        className="group inline-flex items-center gap-4 rounded-full bg-accent px-9 py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-ink transition-colors duration-500 hover:bg-foreground"
                      >
                        Send the brief
                        <ArrowRight
                          size={15}
                          className="transition-transform duration-500 group-hover:translate-x-1.5"
                        />
                      </a>
                      <a
                        href="tel:+251911636407"
                        className="link-rule text-[11px] font-bold uppercase tracking-[0.2em] text-foreground/60 transition-colors hover:text-accent"
                      >
                        Or call the workshop
                      </a>
                    </div>

                    <div className="mt-12 border-t border-line pt-8 text-left">
                      <span className="eyebrow text-[9px] text-foreground/35">
                        Summary
                      </span>
                      <dl className="mt-5 grid grid-cols-1 gap-x-10 gap-y-4 sm:grid-cols-2">
                        {[
                          ["Contact", form.name || "—"],
                          ["Email", form.email || "—"],
                          ["Scope", form.scopes.join(", ") || "—"],
                          ["Space", form.space || "—"],
                          ["Location", form.location || "—"],
                          ["Timeline", form.timeline || "—"],
                          ["Budget", form.budget || "—"],
                        ].map(([k, v]) => (
                          <div
                            key={k}
                            className="flex items-baseline justify-between gap-6 border-b border-line/60 pb-3"
                          >
                            <dt className="eyebrow shrink-0 text-[9px] text-foreground/30">
                              {k}
                            </dt>
                            <dd className="text-right text-xs text-foreground/70">
                              {v}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* ── Controls ── */}
              {step < 4 && (
                <div className="mt-12 flex items-center justify-between border-t border-line pt-8">
                  <button
                    type="button"
                    onClick={() => setStep((s) => Math.max(1, s - 1))}
                    disabled={step === 1}
                    className="group flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-foreground/40 transition-colors hover:text-foreground disabled:pointer-events-none disabled:opacity-0"
                  >
                    <ArrowLeft
                      size={14}
                      className="transition-transform duration-500 group-hover:-translate-x-1"
                    />
                    Back
                  </button>

                  <button
                    type="button"
                    onClick={() => setStep((s) => s + 1)}
                    disabled={!canAdvance}
                    className="group flex items-center gap-4 rounded-full bg-accent px-8 py-3.5 text-[10px] font-bold uppercase tracking-[0.2em] text-ink transition-all duration-500 hover:bg-foreground disabled:cursor-not-allowed disabled:bg-surface-3 disabled:text-foreground/30"
                  >
                    {step === 3 ? "Review brief" : "Continue"}
                    <ArrowRight
                      size={14}
                      className="transition-transform duration-500 group-hover:translate-x-1.5"
                    />
                  </button>
                </div>
              )}
            </div>

            <p className="mt-8 text-center text-[11px] text-foreground/30">
              Prefer to see the work first?{" "}
              <Link href="/projects" className="link-rule text-foreground/60 hover:text-accent">
                Browse recent projects
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
