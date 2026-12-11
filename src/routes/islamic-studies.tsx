import { createFileRoute } from "@tanstack/react-router";
import { Cards, meta, PageHero, Section, Table } from "@/components/site";

export const Route = createFileRoute("/islamic-studies")({
  head: () => meta("Islamic Studies", "Daily Deeniyat, Maqasid al-Shariah and the Hifz or Hadith specialised tracks at DAPS Girls School."),
  component: Islamic,
});

function Islamic() {
  return (
    <>
      <PageHero eyebrow="Deeniyat" title="Faith connected to understanding and daily life">
        Daily Deeniyat is central to the curriculum for every student, taught by qualified female teachers using resources reviewed by Islamic scholars.
      </PageHero>
      <Section title="The five Maqasid al-Shariah">
        <div className="grid gap-4 md:grid-cols-5">
          {[
            ["Hifz al-Deen", "حفظ الدين", "Faith — identity, worship, Qur'an and Sunnah."],
            ["Hifz al-Nafs", "حفظ النفس", "Life — health, safety and emotional wellbeing."],
            ["Hifz al-Aql", "حفظ العقل", "Intellect — knowledge and critical thinking."],
            ["Hifz al-Nasl", "حفظ النسل", "Family — Haya, dignity and family values."],
            ["Hifz al-Mal", "حفظ المال", "Wealth — financial literacy and honesty."],
          ].map(([en, ar, d]) => (
            <div key={en} className="rounded-lg bg-primary p-5 text-primary-foreground">
              <p dir="rtl" lang="ar" className="text-2xl text-gold">{ar}</p>
              <h3 className="mt-2 text-xl font-semibold">{en}</h3>
              <p className="mt-2 text-sm opacity-85">{d}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section tone="muted" title="Deeniyat subjects">
        <Cards items={[
          { title: "Aqeedah", text: "Tawheed and foundations of Islamic belief." },
          { title: "Qur'an & Tajweed", text: "Correct recitation, selected memorisation, meaning and reflection." },
          { title: "Fiqh & Ibadah", text: "Purification, Salah, fasting and age-appropriate responsibilities." },
          { title: "Seerah", text: "The life, character and teachings of Prophet Muhammad ﷺ." },
          { title: "Hadith & Sunnah", text: "Authentic teachings and their application in daily life." },
          { title: "Akhlaq & Adab", text: "Honesty, kindness, respect, modesty and patience." },
        ]} />
        <p className="mt-8 max-w-3xl leading-relaxed text-foreground/85">Students learn from Khadijah, Aisha, Maryam, Fatimah and other inspiring Muslim women — recognising that faith, scholarship, dignity and ambition belong together.</p>
      </Section>
      <Section eyebrow="Compulsory" title="Two specialised tracks, valued equally">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-lg border-l-4 border-gold bg-card p-8"><p className="text-xs font-semibold uppercase tracking-widest text-gold">Track A</p><h3 className="mt-1 text-3xl font-semibold text-primary">Hifz of the Qur'an</h3><p className="mt-3 leading-relaxed">Structured memorisation with correct Tajweed, regular revision and individual targets set by teachers according to ability and progress.</p></div>
          <div className="rounded-lg border-l-4 border-gold bg-card p-8"><p className="text-xs font-semibold uppercase tracking-widest text-gold">Track B</p><h3 className="mt-1 text-3xl font-semibold text-primary">Hadith understanding</h3><p className="mt-3 leading-relaxed">Study of selected authentic Hadith — meaning, context and how to apply prophetic guidance to worship, character and daily decisions.</p></div>
        </div>
        <p className="mt-6 text-muted-foreground">Placement considers age, readiness and preference, in consultation with parents. Neither track replaces mainstream academics or daily Deeniyat.</p>
      </Section>
      <Section tone="muted" title="Islamic learning by age">
        <Table head={["Stage", "Deeniyat learning"]} rows={[
          ["Nursery–UKG", "Greetings, duas, gratitude, cleanliness, Arabic letters and stories."],
          ["Classes 1–2", "Pillars of Islam, basic beliefs, short Surahs, Wudu and Salah."],
          ["Classes 3–5", "Salah, Tajweed, Seerah, selected Hadith and responsibility."],
          ["Classes 6–8", "Age-appropriate Fiqh, hygiene, Haya, friendships, history and digital conduct."],
          ["Classes 9–10", "Islamic ethics, contemporary challenges, women's rights and responsibilities, financial ethics and service."],
        ]} />
      </Section>
    </>
  );
}
