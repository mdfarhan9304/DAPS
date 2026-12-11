import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";

const nav = [
  { to: "/about", label: "About" },
  { to: "/academics", label: "Academics" },
  { to: "/islamic-studies", label: "Islamic Studies" },
  { to: "/school-life", label: "School Life & Hostel" },
  { to: "/admissions", label: "Admissions" },
] as const;

function Mark() {
  return (
    <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
      <path d="M20 2 L24 10 L33 7 L30 16 L38 20 L30 24 L33 33 L24 30 L20 38 L16 30 L7 33 L10 24 L2 20 L10 16 L7 7 L16 10 Z" fill="var(--gold)" />
      <circle cx="20" cy="20" r="8" fill="var(--primary)" />
    </svg>
  );
}

export function Reveal({ children, className = "", dir, delay = 0 }: { children: ReactNode; className?: string; dir?: "left" | "right" | "zoom"; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e?.isIntersecting) { setShown(true); io.disconnect(); }
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} data-dir={dir} style={{ transitionDelay: `${delay}ms` }} className={`reveal ${shown ? "is-visible" : ""} ${className}`}>
      {children}
    </div>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 shadow-sm">
      <div className="hidden bg-ink text-ink-foreground md:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-2 text-sm">
          <span className="rounded-full border border-gold/50 px-3 py-0.5 text-xs font-semibold">NEW</span>
          <Link to="/admissions" className="font-semibold text-gold hover:underline">Admissions open for Session 2027–28 →</Link>
        </div>
      </div>
      <div className="hidden bg-gold text-ink md:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-2 text-sm font-medium">
          <span>Imaan · Ilm · Haya · Ihsan</span>
          <span>📍 Phool Bagh Road, Baheer, Tonk, Rajasthan</span>
          <span>Nursery – Class 10 · Day school & Hostel</span>
        </div>
      </div>
      <div className="relative bg-card">
        <div className="relative z-10 bg-card mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
          <Link to="/" className="flex min-w-0 items-center gap-3" onClick={() => setOpen(false)}>
            <Mark />
            <span className="min-w-0">
              <span className="hidden text-[10px] font-medium uppercase tracking-widest text-muted-foreground sm:block">Girls of Faith · Women of Purpose</span>
              <span className="block font-display text-lg font-extrabold sm:text-2xl leading-none text-gold">DAPS GIRLS SCHOOL</span>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.3em] text-primary">Baheer · Tonk</span>
            </span>
          </Link>
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Main">
            <Link to="/" className="text-sm font-semibold text-gold hover:text-primary" activeOptions={{ exact: true }} activeProps={{ className: "text-primary" }}>Home</Link>
            {nav.map((n) => (
              <Link key={n.to} to={n.to} className="text-sm font-semibold text-gold hover:text-primary" activeProps={{ className: "text-primary" }}>
                {n.label}
              </Link>
            ))}
          </nav>
          <button
            className="relative grid h-11 w-11 place-items-center rounded-full bg-primary text-primary-foreground lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            <span className={`absolute h-0.5 w-5 rounded bg-current transition-all duration-300 ${open ? "rotate-45" : "-translate-y-1.5"}`} />
            <span className={`absolute h-0.5 w-5 rounded bg-current transition-all duration-300 ${open ? "opacity-0" : ""}`} />
            <span className={`absolute h-0.5 w-5 rounded bg-current transition-all duration-300 ${open ? "-rotate-45" : "translate-y-1.5"}`} />
          </button>
        </div>
        <div
          className={`fixed inset-0 top-[68px] -z-10 bg-ink/50 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
        <div
          id="mobile-menu"
          inert={!open}
          className={`absolute inset-x-0 top-full origin-top overflow-hidden rounded-b-3xl bg-card shadow-2xl transition-all duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] lg:hidden ${open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-6 opacity-0"}`}
        >
          <nav className="px-5 pb-6 pt-2" aria-label="Mobile">
            {[{ to: "/", label: "Home" } as const, ...nav].map((n, k) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: true }}
                style={{ transitionDelay: open ? `${80 + k * 50}ms` : "0ms" }}
                className={`flex items-center justify-between border-b border-border py-3.5 font-display text-lg font-semibold text-primary transition-all duration-500 ${open ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0"}`}
                activeProps={{ className: "text-gold" }}
              >
                {n.label}
                <span className="text-gold">→</span>
              </Link>
            ))}
            <Link
              to="/admissions"
              onClick={() => setOpen(false)}
              style={{ transitionDelay: open ? "420ms" : "0ms" }}
              className={`mt-5 block rounded-full bg-gold py-3 text-center font-bold text-ink transition-all duration-500 ${open ? "opacity-100" : "opacity-0"}`}
            >
              🎓 Apply for Admission 2027–28
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}

export function FloatingAdmission() {
  return (
    <Link to="/admissions" className="pulse-ring fixed bottom-4 right-4 z-50 rounded-full bg-gold px-4 py-2.5 text-sm font-display md:bottom-5 md:right-5 md:px-5 md:py-3 md:text-base font-semibold text-ink shadow-lg hover:scale-105 transition-transform">
      🎓 Admission
    </Link>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <p className="font-display text-3xl font-bold">DAPS Girls School</p>
          <p className="mt-2 font-display text-xl italic text-gold">Girls of Faith. Women of Purpose.</p>
        </div>
        <div className="text-sm leading-relaxed opacity-85">
          <p className="font-semibold uppercase tracking-widest text-gold">Visit</p>
          <p className="mt-2">Phool Bagh Road, Baheer,<br />Tonk, Rajasthan, India</p>
          <p className="mt-2">Nursery to Class 10 · Day school and hostel</p>
        </div>
        <div className="text-sm">
          <p className="font-semibold uppercase tracking-widest text-gold">Explore</p>
          <ul className="mt-2 space-y-1">
            {nav.map((n) => (
              <li key={n.to}><Link to={n.to} className="opacity-85 hover:opacity-100">{n.label}</Link></li>
            ))}
          </ul>
        </div>
      </div>
      <p className="border-t border-ink-foreground/15 py-5 text-center text-xs opacity-70">
        Imaan · Ilm · Haya · Ihsan — Academic session 2027–28
      </p>
    </footer>
  );
}

export function PageHero({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <section className="border-b border-border bg-linear-to-br from-ink to-primary text-primary-foreground">
      <div className="rise mx-auto max-w-6xl px-5 py-16 md:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-3xl font-bold sm:text-4xl md:text-5xl">{title}</h1>
        {children && <div className="mt-5 max-w-2xl text-lg opacity-85">{children}</div>}
      </div>
    </section>
  );
}

export function Section({ title, eyebrow, children, tone }: { title: string; eyebrow?: string; children: ReactNode; tone?: "muted" }) {
  return (
    <section className={tone === "muted" ? "bg-muted/60" : ""}>
      <div className="mx-auto max-w-6xl px-5 py-12 md:py-16">
        <Reveal>
          {eyebrow && <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">{eyebrow}</p>}
          <h2 className="mt-2 text-3xl font-bold text-primary md:text-4xl">{title}</h2>
        </Reveal>
        <Reveal className="mt-8" delay={120}>{children}</Reveal>
      </div>
    </section>
  );
}

export function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <>
    <div className="space-y-3 md:hidden">
      {rows.map((r) => (
        <div key={r.join()} className="rounded-xl border border-border bg-card p-4">
          <p className="font-display font-bold text-primary">{r[0]}</p>
          {r.slice(1).map((c, i) => (
            <div key={i} className="mt-2 text-sm">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-gold">{head[i + 1]}</p>
              <p className="text-foreground/85">{c}</p>
            </div>
          ))}
        </div>
      ))}
    </div>
    <div className="hidden overflow-x-auto rounded-lg border border-border bg-card md:block">
      <table className="w-full text-left text-sm">
        <thead className="bg-primary text-primary-foreground">
          <tr>{head.map((h) => <th key={h} className="px-4 py-3 font-semibold">{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.join()} className="border-t border-border align-top">
              {r.map((c, i) => <td key={i} className={i === 0 ? "px-4 py-3 font-semibold text-primary" : "px-4 py-3 text-foreground/85"}>{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </>
  );
}

export function Cards({ items }: { items: { title: string; sub?: string; text: string }[] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((it) => (
        <div key={it.title} className="rounded-2xl border border-border bg-card p-6 transition hover:-translate-y-1 hover:shadow-lg">
          <h3 className="text-2xl font-semibold text-primary">{it.title}</h3>
          {it.sub && <p className="text-xs font-semibold uppercase tracking-widest text-gold">{it.sub}</p>}
          <p className="mt-3 text-sm leading-relaxed text-foreground/80">{it.text}</p>
        </div>
      ))}
    </div>
  );
}

export function meta(title: string, description: string) {
  const t = `${title} — DAPS Girls School`;
  return {
    meta: [
      { title: t },
      { name: "description", content: description },
      { property: "og:title", content: t },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
