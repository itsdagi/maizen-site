import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";

const nav = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/projects" },
  { label: "Method", href: "/#process" },
  { label: "Journal", href: "/blog" },
  { label: "Start a project", href: "/get-started" },
];

const social = [
  { label: "Instagram", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "Facebook", href: "#" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-ink pt-24 pb-10">
      {/* a board's edge, running the full width */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[3px] timber opacity-80" />
      <div
        className="bloom pointer-events-none absolute -left-48 bottom-0 h-[34rem] w-[34rem]"
        style={{ "--bloom": 0.055 }}
      />

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="grid grid-cols-1 gap-x-16 gap-y-14 lg:grid-cols-12">
          {/* Wordmark & contact */}
          <div className="lg:col-span-5">
            <Link
              href="/"
              className="font-display text-4xl font-light tracking-[-0.04em] text-foreground transition-colors hover:text-accent md:text-5xl"
            >
              Maizen
            </Link>

            <p className="mt-7 max-w-sm text-sm leading-[1.85] text-foreground/45">
              Custom furniture, wood works, metal fabrication and complete
              interior fit-outs — drawn, built and installed by one team in
              Addis Ababa.
            </p>

            <a
              href="mailto:maizen@maizenworkshop.com.et"
              className="group mt-9 inline-flex items-center gap-3 rounded-full border border-line bg-foreground/[0.03] px-6 py-3.5 text-[11px] text-foreground/80 transition-all duration-500 hover:border-accent/40 hover:text-accent"
            >
              maizen@maizenworkshop.com.et
              <ArrowUpRight
                size={14}
                className="transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>

            <div className="mt-7 flex flex-col gap-2 border-l border-accent/30 pl-5">
              <a
                href="tel:+251911636407"
                className="font-mono text-xs tracking-wider text-foreground/55 transition-colors hover:text-foreground"
              >
                +251 911 636 407
              </a>
              <a
                href="tel:+251912016794"
                className="font-mono text-xs tracking-wider text-foreground/55 transition-colors hover:text-foreground"
              >
                +251 912 016 794
              </a>
            </div>
          </div>

          {/* Navigate */}
          <nav className="lg:col-span-3">
            <h4 className="eyebrow mb-7 text-[9px] text-accent">Navigate</h4>
            <ul className="flex flex-col">
              {nav.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="group flex items-center justify-between border-b border-line py-3 text-sm font-light text-foreground/55 transition-colors hover:text-foreground"
                  >
                    {item.label}
                    <ArrowUpRight
                      size={13}
                      className="text-accent opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Elsewhere */}
          <nav className="lg:col-span-2">
            <h4 className="eyebrow mb-7 text-[9px] text-accent">Elsewhere</h4>
            <ul className="flex flex-col">
              {social.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="group flex items-center justify-between border-b border-line py-3 text-sm font-light text-foreground/55 transition-colors hover:text-foreground"
                  >
                    {item.label}
                    <ArrowUpRight
                      size={13}
                      className="text-accent opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Workshop */}
          <div className="lg:col-span-2">
            <h4 className="eyebrow mb-7 text-[9px] text-accent">Workshop</h4>
            <a
              href="https://www.google.com/maps/place/ML+Furnitures/@9.0301577,38.8808358,18z"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block overflow-hidden rounded-2xl border border-line bg-surface-2/50 p-5 transition-all duration-500 hover:border-accent/35"
            >
              <span className="pointer-events-none absolute inset-y-0 left-0 w-[4px] timber opacity-80" />

              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-accent/30 bg-accent/10 transition-all duration-500 group-hover:bg-accent">
                <MapPin
                  size={14}
                  className="text-accent transition-colors duration-500 group-hover:text-ink"
                />
              </span>

              <span className="mt-5 block text-xs leading-[1.8] text-foreground/55">
                Ayat, Kibir Demena
                <br />
                Lemi Kura, Addis Ababa
              </span>

              <span className="mt-4 flex items-center gap-1.5 border-t border-line pt-4 text-[9px] font-semibold uppercase tracking-[0.2em] text-foreground/35 transition-colors group-hover:text-accent">
                Find on map <ArrowUpRight size={10} />
              </span>
            </a>
          </div>
        </div>

        {/* Baseline */}
        <div className="mt-20 flex flex-col items-start justify-between gap-5 border-t border-line pt-8 text-[10px] uppercase tracking-[0.2em] text-foreground/30 md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} Maizen Workshop. All rights reserved.</p>
          <p className="font-mono tracking-wider normal-case text-foreground/25">
            9.0303° N, 38.8834° E
          </p>
          <div className="flex gap-7">
            <Link href="#" className="transition-colors hover:text-foreground/70">
              Privacy
            </Link>
            <Link href="#" className="transition-colors hover:text-foreground/70">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
