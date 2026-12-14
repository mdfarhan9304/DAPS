import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import schoolLogo from "../assets/daps-girls-school-logo.png";

const nav = [
  { to: "/about", label: "About" },
  { to: "/academics", label: "Academics" },
  { to: "/islamic-studies", label: "Islamic Studies" },
  { to: "/school-life", label: "School Life & Hostel" },
  { to: "/admissions", label: "Admissions" },
] as const;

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
    <header className="sticky top-0 z-40 border-b border-border/70 bg-card/95 shadow-[0_8px_28px_color-mix(in_oklab,var(--ink)_9%,transparent)] backdrop-blur-xl">
      <div className="hidden bg-ink text-ink-foreground md:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-2 text-sm">
          <span className="rounded-full border border-gold/50 px-3 py-0.5 text-xs font-semibold">NEW</span>
          <Link to="/admissions" className="font-semibold text-gold hover:underline">Admissions open for Session 2027–28 →</Link>
        </div>
      </div>
      <div className="hidden bg-gold text-gold-foreground md:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-2 text-sm font-medium">
          <span>Imaan · Ilm · Haya · Ihsan</span>
          <span>📍 Phool Bagh Road, Baheer, Tonk, Rajasthan</span>
          <span>Nursery – Class 10 · Day school & Hostel</span>
        </div>
      </div>
      <div className="relative">
        <div className="relative z-10 mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:gap-4 sm:px-5 sm:py-3">
          <Link to="/" className="flex min-w-0 items-center gap-3" onClick={() => setOpen(false)}>
            <img src={schoolLogo} alt="DAPS Girls School crest" className="h-13 w-13 shrink-0 object-contain sm:h-15 sm:w-15" />
            <span className="min-w-0">
              <span className="hidden text-[10px] font-semibold uppercase tracking-widest text-muted-foreground sm:block">Girls of Faith · Women of Purpose</span>
              <span className="block font-display text-xl font-bold sm:text-3xl leading-none text-primary">DAPS GIRLS SCHOOL</span>
              <span className="block text-[10px] font-bold uppercase tracking-[0.3em] text-gold">Baheer · Tonk</span>
            </span>
          </Link>
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Main">
            <Link to="/" className="nav-link text-sm font-semibold text-primary hover:text-gold" activeOptions={{ exact: true }} activeProps={{ className: "nav-link text-gold" }}>Home</Link>
            {nav.map((n) => (
              <Link key={n.to} to={n.to} className="nav-link text-sm font-semibold text-primary hover:text-gold" activeProps={{ className: "nav-link text-gold" }}>
                {n.label}
              </Link>
            ))}
          </nav>
          <button
            className="relative grid h-11 w-11 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground shadow-lg lg:hidden"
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
          className={`absolute inset-x-0 top-full max-h-[calc(100vh-4.5rem)] origin-top overflow-y-auto rounded-b-3xl border-b border-border bg-card px-1 shadow-2xl transition-all duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] lg:hidden ${open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-6 opacity-0"}`}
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
              className={`button-lift mt-5 block rounded-full bg-gold py-3 text-center font-bold text-gold-foreground transition-all duration-500 ${open ? "opacity-100" : "opacity-0"}`}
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
    <Link to="/admissions" className="button-lift pulse-ring fixed bottom-4 right-4 z-50 rounded-full bg-gold px-4 py-2.5 text-sm font-display md:bottom-5 md:right-5 md:px-5 md:py-3 md:text-base font-semibold text-gold-foreground">
      🎓 Admission
    </Link>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.15fr_1fr_0.85fr]">
        <div>
          <div className="flex items-center gap-4">
            <img src={schoolLogo} alt="DAPS Girls School crest" className="h-17 w-17 shrink-0 object-contain" />
            <p className="font-display text-3xl font-bold">DAPS Girls School</p>
          </div>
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
    <section className="site-grain relative overflow-hidden border-b border-border bg-linear-to-br from-ink via-ink to-primary text-primary-foreground">
      <div className="hero-pattern pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="rise relative mx-auto max-w-6xl px-5 py-16 md:py-24">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">{eyebrow}</p>
        <h1 className="mt-3 max-w-4xl text-4xl font-bold leading-[0.98] sm:text-5xl md:text-6xl">{title}</h1>
        {children && <div className="mt-6 max-w-2xl border-l-2 border-gold pl-4 text-base leading-relaxed opacity-90 md:text-lg">{children}</div>}
      </div>
    </section>
  );
}

export function Section({ title, eyebrow, children, tone }: { title: string; eyebrow?: string; children: ReactNode; tone?: "muted" }) {
  return (
    <section className={tone === "muted" ? "site-grain bg-muted/65" : ""}>
      <div className="mx-auto max-w-6xl px-5 py-14 md:py-20">
        <Reveal>
          {eyebrow && <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">{eyebrow}</p>}
          <h2 className="mt-2 max-w-3xl text-4xl font-bold leading-none text-primary md:text-5xl">{title}</h2>
          <div className="mt-5 h-px w-20 bg-gold" aria-hidden="true" />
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
        <div key={r.join()} className="rounded-2xl border border-border bg-card p-5 shadow-[0_10px_26px_color-mix(in_oklab,var(--ink)_6%,transparent)]">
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
    <div className="hidden overflow-x-auto rounded-2xl border border-border bg-card shadow-[0_12px_32px_color-mix(in_oklab,var(--ink)_6%,transparent)] md:block">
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
        <div key={it.title} className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-[0_8px_24px_color-mix(in_oklab,var(--ink)_5%,transparent)] transition duration-300 hover:-translate-y-1 hover:border-gold/35 hover:shadow-xl">
          <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100" aria-hidden="true" />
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
