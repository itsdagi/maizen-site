"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight, Mail } from "lucide-react";
import { useState, useEffect } from "react";

const links = [
  { name: "Home", path: "/" },
  { name: "Work", path: "/projects" },
  { name: "Method", path: "/#process" },
  { name: "Journal", path: "/blog" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    const frame = requestAnimationFrame(onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-[100] px-5 pt-4 md:px-10 md:pt-6">
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className={`pointer-events-auto relative mx-auto flex max-w-[1400px] items-center justify-between rounded-full transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]
          ${
            scrolled
              ? "border border-line bg-ink-2/95 px-5 py-2.5 shadow-[0_18px_60px_rgba(0,0,0,0.5)] md:px-7"
              : "border border-transparent bg-transparent px-1 py-3 md:px-2"
          }`}
      >
        {/* hairline highlight along the top edge */}
        <span
          className={`pointer-events-none absolute inset-x-10 top-0 h-px rule-accent transition-opacity duration-700 ${
            scrolled ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Wordmark */}
        <Link
          href="/"
          aria-label="Maizen — home"
          className="relative block h-9 w-28 shrink-0 [perspective:1000px] md:h-10 md:w-32"
          onMouseEnter={() => setFlipped(true)}
          onMouseLeave={() => setFlipped(false)}
        >
          <motion.div
            className="relative h-full w-full [transform-style:preserve-3d]"
            initial={false}
            animate={{ rotateX: flipped ? 180 : 0 }}
            transition={{ type: "spring", stiffness: 150, damping: 18 }}
          >
            <div className="absolute inset-0 flex items-center [backface-visibility:hidden]">
              <Image
                src="/logo1.png"
                alt="Maizen"
                fill
                sizes="128px"
                className="object-contain object-left"
                priority
              />
            </div>
            <div className="absolute inset-0 flex items-center [backface-visibility:hidden] [transform:rotateX(180deg)]">
              <Image
                src="/logo2.png"
                alt=""
                fill
                sizes="128px"
                className="object-contain object-left"
                priority
              />
            </div>
          </motion.div>
        </Link>

        {/* Links */}
        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 md:flex">
          {links.map((link) => {
            const active = pathname === link.path;
            return (
              <Link
                key={link.name}
                href={link.path}
                className={`relative py-1 text-[10px] font-semibold uppercase tracking-[0.26em] transition-colors duration-300 ${
                  active
                    ? "text-foreground"
                    : "text-foreground/40 hover:text-foreground/90"
                }`}
              >
                {link.name}
                <span
                  className={`absolute -bottom-1 left-0 h-px w-full origin-left bg-accent transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    active ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Right cluster */}
        <div className="hidden shrink-0 items-center gap-7 md:flex">
          {/* The centred nav is absolutely positioned and so does not push
              this cluster aside; below xl the two collided. The number is
              still one tap away in the hero, the menu and the footer. */}
          <a
            href="tel:+251911636407"
            className="group hidden items-center gap-2.5 font-mono text-[11px] tracking-wider text-foreground/40 transition-colors duration-300 hover:text-accent xl:flex"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent breathe" />
            +251 911 636 407
          </a>

          <Link
            href="/get-started"
            className="group flex items-center gap-2.5 rounded-full bg-accent px-6 py-2.5 text-[10px] font-bold uppercase tracking-[0.2em] text-ink transition-colors duration-500 hover:bg-foreground"
          >
            Start a project
            <ArrowRight
              size={13}
              className="transition-transform duration-500 group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-foreground/[0.03] text-foreground/70 transition-colors hover:border-accent/40 hover:text-accent md:hidden"
        >
          <AnimatePresence mode="wait" initial={false}>
            {open ? (
              <motion.span
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                <X size={18} />
              </motion.span>
            ) : (
              <motion.span
                key="open"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                <Menu size={18} />
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </motion.div>

      {/* Mobile sheet */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto absolute inset-x-5 top-[calc(100%+6px)] overflow-hidden rounded-3xl border border-line bg-ink-2 p-3 shadow-[0_30px_80px_rgba(0,0,0,0.7)] md:hidden"
          >
            <span className="pointer-events-none absolute inset-x-12 top-0 h-px rule-accent" />
            <div className="pointer-events-none absolute inset-y-0 left-0 w-[4px] timber opacity-80" />

            <nav className="flex flex-col">
              {links.map((link, i) => (
                <Link
                  key={link.name}
                  href={link.path}
                  onClick={() => setOpen(false)}
                  className={`flex items-center justify-between border-b border-line px-5 py-4 text-sm font-light transition-colors last:border-b-0 ${
                    pathname === link.path
                      ? "text-accent"
                      : "text-foreground/70 hover:text-foreground"
                  }`}
                >
                  <span className="font-display text-lg">{link.name}</span>
                  <span className="eyebrow text-[9px] text-foreground/25">
                    0{i + 1}
                  </span>
                </Link>
              ))}
            </nav>

            <div className="mt-3 flex flex-col gap-2 px-2 pb-1">
              <a
                href="tel:+251911636407"
                className="flex items-center gap-3 px-3 py-2 font-mono text-xs text-foreground/50"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-accent breathe" />
                +251 911 636 407
              </a>
              <a
                href="mailto:maizen@maizenworkshop.com.et"
                className="flex items-center gap-3 px-3 py-2 font-mono text-xs text-foreground/50"
              >
                <Mail size={13} className="shrink-0 text-accent" />
                maizen@maizenworkshop.com.et
              </a>
              <Link
                href="/get-started"
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-2xl bg-accent px-6 py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-ink"
              >
                Start a project
                <ArrowRight size={15} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
