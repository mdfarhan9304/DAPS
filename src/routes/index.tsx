import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import building from "@/assets/building.jpg";
import classroom from "@/assets/classroom.jpg";
import hostel from "@/assets/hostel.jpg";
import g1 from "@/assets/g1.jpg";
import g2 from "@/assets/g2.jpg";
import g3 from "@/assets/g3.jpg";
import g4 from "@/assets/g4.jpg";
import g5 from "@/assets/g5.jpg";
import g6 from "@/assets/g6.jpg";
import { meta, Reveal } from "@/components/site";

export const Route = createFileRoute("/")({
  head: () => meta("Girls of Faith. Women of Purpose.", "An exclusive English-medium Islamic school for girls in Tonk, Rajasthan — Nursery to Class 10, day school and hostel, with female faculty."),
  component: Index,
});

const slides = [
  { img: building, alt: "The DAPS school building and entrance", eyebrow: "Welcome to DAPS Girls School!", a: "Nurturing ", hl: "Faith", b: " and ", hl2: "Knowledge", c: " Together", en: "“Read in the name of your Lord who created.”", ar: "اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ", ref: "Surah Al-‘Alaq, 96:1" },
  { img: classroom, alt: "Girls learning in a classroom with a female teacher", eyebrow: "Modern education · Islamic identity", a: "Girls of ", hl: "Faith", b: ". Women of ", hl2: "Purpose", c: ".", en: "“The most beloved of you to Allah are those with the best character.”", ar: "إِنَّ مِنْ أَحَبِّكُمْ إِلَيَّ أَحْسَنَكُمْ أَخْلَاقًا", ref: "Sahih al-Bukhari" },
];

const pillars = [
  { icon: "📘", title: "Strong Academics", text: "English-medium learning across maths, science, languages and social sciences, on the path to CBSE affiliation." },
  { icon: "🕌", title: "Daily Deeniyat", text: "Qur'an, Hadith, Seerah, Fiqh and Islamic manners woven into every school day." },
  { icon: "🧕", title: "Female Faculty", text: "An exclusively girls' environment, taught and cared for entirely by women." },
  { icon: "⭐", title: "Character & Leadership", text: "Confidence, Haya and Ihsan — girls who speak up, serve others and lead." },
];

const gallery = [
  { img: g1, cap: "Science laboratory" },
  { img: g2, cap: "Qur'an recitation" },
  { img: g3, cap: "Sports & fitness" },
  { img: g4, cap: "Library & reading" },
  { img: g5, cap: "Early years creativity" },
  { img: g6, cap: "Computer lab" },
];

function Hero() {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(true);
  }, []);
  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setI((x) => (x + 1) % slides.length), 6500);
    return () => clearInterval(t);
  }, [playing]);
  const s = slides[i] ?? slides[0]!;
  return (
    <section className="relative min-h-[590px] overflow-hidden bg-ink text-ink-foreground md:h-[680px]">
      {slides.map((sl, k) => (
        <img key={sl.img} src={sl.img} alt={sl.alt} fetchPriority={k === 0 ? "high" : "low"} className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${k === i ? "kenburns opacity-100" : "opacity-0"}`} />
      ))}
      <div className="absolute inset-0 bg-linear-to-r from-ink/95 via-ink/72 to-ink/25" />
      <div className="hero-pattern pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
      <div key={i} className="relative mx-auto flex h-full max-w-6xl flex-col justify-center px-5 pb-36 pt-14 md:pb-24 md:pt-0">
        <p className="rise inline-block w-fit border-b-2 border-gold pb-1 text-xs font-semibold uppercase tracking-[0.2em] md:text-sm md:tracking-[0.3em]">{s.eyebrow}</p>
        <h1 className="rise mt-5 max-w-4xl text-5xl font-bold leading-[0.96] sm:text-6xl md:text-7xl" style={{ animationDelay: "150ms" }}>
          {s.a}<span className="text-gold">{s.hl}</span>{s.b}<span className="text-gold">{s.hl2}</span>{s.c}
        </h1>
        <div className="rise mt-6 max-w-xl rounded-xl bg-ink-foreground/10 p-5 backdrop-blur-sm" style={{ animationDelay: "300ms" }}>
          <p className="text-base italic md:text-lg">{s.en}</p>
          <p dir="rtl" lang="ar" className="mt-1 text-right text-xl md:text-2xl" style={{ fontFamily: "Amiri, serif" }}>{s.ar}</p>
          <p className="mt-1 text-xs opacity-75">({s.ref})</p>
        </div>
        <div className="rise mt-7 flex flex-wrap gap-3" style={{ animationDelay: "450ms" }}>
          <Link to="/admissions" className="button-lift rounded-full bg-gold px-5 py-3 text-xs font-bold uppercase tracking-wider text-gold-foreground md:px-6 md:text-sm">Admission 2027–28 →</Link>
          <Link to="/about" className="button-lift rounded-full bg-card px-5 py-3 text-xs font-bold uppercase tracking-wider text-primary md:px-6 md:text-sm hover:bg-secondary">Discover DAPS</Link>
        </div>
      </div>
      <div className="absolute bottom-20 left-5 flex items-center gap-2 md:left-auto md:bottom-28 md:right-10">
        {slides.map((sl, k) => (
          <button key={sl.img} aria-label={`Show slide ${k + 1}`} onClick={() => setI(k)} className={`h-2.5 rounded-full transition-all ${k === i ? "w-8 bg-gold" : "w-2.5 bg-ink-foreground/60"}`} />
        ))}
        <button onClick={() => setPlaying(!playing)} className="ml-2 rounded-full bg-ink-foreground/20 px-3 py-1 text-xs font-semibold">{playing ? "Pause" : "Play"}</button>
      </div>
    </section>
  );
}

function Index() {
  return (
    <>
      <Hero />

      <section className="relative z-10 mx-auto -mt-14 grid max-w-6xl gap-5 px-5 sm:grid-cols-2 lg:-mt-16 lg:grid-cols-4">
        {pillars.map((p, k) => (
          <Reveal key={p.title} delay={k * 120}>
            <div className="h-full rounded-tl-[2.5rem] rounded-br-[2.5rem] rounded-tr-lg rounded-bl-lg border border-gold/10 bg-secondary p-6 shadow-[0_16px_32px_color-mix(in_oklab,var(--ink)_16%,transparent)] transition duration-300 hover:-translate-y-2 hover:shadow-xl">
              <div className="flex items-start justify-between">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-gold text-3xl shadow-[6px_6px_0_var(--card)]">{p.icon}</span>
                <span className="font-display text-5xl font-light text-gold">0{k + 1}</span>
              </div>
              <h3 className="mt-5 text-xl font-bold text-primary">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground/80">{p.text}</p>
            </div>
          </Reveal>
        ))}
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <Reveal className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-gold">Leadership</p>
          <h2 className="mt-2 text-3xl font-bold text-primary md:text-4xl">A Message from the <span className="text-gold">School</span></h2>
        </Reveal>
        <div className="mt-12 grid items-center gap-10 md:grid-cols-[2fr_3fr]">
          <Reveal dir="left">
            <div className="relative">
              <img src={classroom} alt="Students learning with their teacher" loading="lazy" className="aspect-[4/5] w-full rounded-2xl object-cover shadow-xl" />
              <div className="absolute -bottom-6 right-3 rounded-xl md:-right-4 bg-primary px-6 py-4 text-primary-foreground shadow-lg">
                <p className="font-display text-lg font-bold">School Management</p>
                <p className="text-xs text-gold">DAPS Girls School</p>
              </div>
            </div>
          </Reveal>
          <Reveal dir="right" className="space-y-4 text-foreground/85">
            <p className="text-sm italic text-muted-foreground">In the Name of Allah, the Most Gracious, the Most Merciful</p>
            <p className="font-display text-2xl font-semibold leading-snug text-primary">“Our commitment is modern education without compromising Islamic identity.”</p>
            <p className="leading-relaxed">We are building a school where Muslim girls excel academically, remain rooted in Islamic values and engage with the modern world with knowledge, wisdom, dignity and courage.</p>
            <p className="leading-relaxed">Education here extends beyond examinations — to character, confidence and practical skills. Every girl is encouraged to be ambitious, curious and to use technology responsibly.</p>
            <p className="leading-relaxed"><strong className="text-primary">Our promise:</strong> a DAPS student leaves Class 10 grounded in faith, accomplished in learning, dignified in conduct and prepared for meaningful service.</p>
            <Link to="/about" className="button-lift inline-block rounded-full bg-gold px-6 py-3 text-sm font-bold text-gold-foreground">Read more about us →</Link>
          </Reveal>
        </div>
      </section>

      <section className="site-grain bg-muted py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal className="text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-gold">Our unique approach</p>
            <h2 className="mt-2 text-3xl font-bold text-primary md:text-4xl">Integrating <span className="text-gold">Faith</span> with Knowledge</h2>
            <p className="mx-auto mt-4 max-w-3xl text-muted-foreground">An English-medium programme from Nursery to Class 10, guided by the Maqasid al-Shariah — nurturing faith, knowledge, wellbeing, dignity and responsibility.</p>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <Reveal dir="left"><div className="h-full rounded-2xl border-l-4 border-gold bg-card p-8 shadow-sm"><h3 className="text-2xl font-bold text-primary">Our Vision</h3><p className="mt-3 leading-relaxed text-foreground/80">To nurture educated, confident, responsible and morally upright Muslim girls who excel academically and remain rooted in Islamic values.</p></div></Reveal>
            <Reveal dir="right"><div className="h-full rounded-2xl border-l-4 border-gold bg-card p-8 shadow-sm"><h3 className="text-2xl font-bold text-primary">Our Mission</h3><p className="mt-3 leading-relaxed text-foreground/80">High-quality English-medium education, meaningful Islamic learning and strong character development in a safe, caring, exclusively girls' environment.</p></div></Reveal>
          </div>
          <Reveal dir="zoom" className="mt-10 rounded-3xl bg-primary p-8 text-center text-primary-foreground shadow-[0_20px_45px_color-mix(in_oklab,var(--ink)_22%,transparent)] md:p-10">
            <p className="text-lg italic md:text-xl">“Seeking knowledge is an obligation upon every Muslim.”</p>
            <p dir="rtl" lang="ar" className="mt-2 text-2xl text-gold md:text-3xl" style={{ fontFamily: "Amiri, serif" }}>طَلَبُ الْعِلْمِ فَرِيضَةٌ عَلَى كُلِّ مُسْلِمٍ</p>
            <p className="mt-2 text-sm opacity-75">— Sunan Ibn Majah</p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 md:py-24">
        <div className="grid gap-6 text-center sm:grid-cols-2 lg:grid-cols-4">
          {[["N–10", "Nursery to Class 10"], ["4", "Languages taught"], ["2", "Specialised tracks: Hifz & Hadith"], ["100%", "Female faculty"]].map(([n, l], k) => (
            <Reveal key={l} delay={k * 100} dir="zoom">
              <p className="font-display text-5xl font-extrabold text-gold">{n}</p>
              <p className="mt-2 font-medium text-primary">{l}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="site-grain bg-ink py-20 text-ink-foreground md:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal className="text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-gold">Moments</p>
            <h2 className="mt-2 text-4xl font-bold">Life at DAPS</h2>
            <p className="mt-3 opacity-75">Glimpses of academic, spiritual, sports and creative life.</p>
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((g, k) => (
              <Reveal key={g.cap} delay={(k % 3) * 120} dir="zoom">
                <figure className="group relative overflow-hidden rounded-xl">
                  <img src={g.img} alt={g.cap} loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-110" />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/90 to-transparent p-4 font-semibold">{g.cap}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 md:grid-cols-2 md:py-28">
        <Reveal dir="left"><img src={hostel} alt="Hostel study room" loading="lazy" className="aspect-[4/3] w-full rounded-2xl object-cover shadow-xl" /></Reveal>
        <Reveal dir="right">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-gold">Residential life</p>
          <h2 className="mt-2 text-4xl font-bold text-primary">A safe home away from home</h2>
          <p className="mt-4 leading-relaxed text-foreground/80">Female wardens day and night, nutritious meals, supervised study, prayer at its proper times and a mobile-free environment with scheduled family contact.</p>
          <Link to="/school-life" className="button-lift mt-6 inline-block rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground">Explore school life →</Link>
        </Reveal>
      </section>

      <section className="bg-secondary py-14">
        <Reveal className="mx-auto max-w-6xl px-5 text-center">
          <h3 className="text-xl font-bold text-primary">Quick access to important pages</h3>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/about" className="rounded-full bg-card px-5 py-2.5 text-sm font-semibold text-primary shadow-sm hover:bg-gold hover:text-gold-foreground">Our Values</Link>
            <Link to="/academics" className="rounded-full bg-card px-5 py-2.5 text-sm font-semibold text-primary shadow-sm hover:bg-gold hover:text-gold-foreground">Curriculum</Link>
            <Link to="/islamic-studies" className="rounded-full bg-card px-5 py-2.5 text-sm font-semibold text-primary shadow-sm hover:bg-gold hover:text-gold-foreground">Hifz & Hadith Tracks</Link>
            <Link to="/school-life" className="rounded-full bg-card px-5 py-2.5 text-sm font-semibold text-primary shadow-sm hover:bg-gold hover:text-gold-foreground">Daily Routine</Link>
            <Link to="/admissions" className="rounded-full bg-card px-5 py-2.5 text-sm font-semibold text-primary shadow-sm hover:bg-gold hover:text-gold-foreground">Admission Process</Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
