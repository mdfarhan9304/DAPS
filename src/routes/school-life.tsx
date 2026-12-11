import { createFileRoute } from "@tanstack/react-router";
import hostel from "@/assets/hostel.jpg";
import { Cards, meta, PageHero, Section } from "@/components/site";

export const Route = createFileRoute("/school-life")({
  head: () => meta("School Life & Hostel", "The daily routine and residential life at DAPS Girls School, with female wardens and a safe, mobile-free hostel."),
  component: Life,
});

const day = [
  ["7:00 am – 2:00 pm", "Main school session: academic lessons, Deeniyat, breaks and activities. Dhuhr Salah at its proper time."],
  ["2:00 pm", "Lunch, followed by rest and personal time."],
  ["At Asr", "Asr Salah, followed by Dhikr and Qur'an recitation."],
  ["After Asr", "Specialised Hifz or Hadith track, with supervised learning."],
  ["Evening (hostel)", "Maghrib and Isha, dinner, supervised study, recreation, family contact and bedtime."],
];

function Life() {
  return (
    <>
      <PageHero eyebrow="School life" title="A balanced, purposeful day">
        Prayer times follow the local timetable and change with the seasons. Younger children have shorter sessions and suitable rest.
      </PageHero>
      <Section title="A day at DAPS">
        <ol className="relative space-y-6 border-l-2 border-gold pl-8">
          {day.map(([t, d]) => (
            <li key={t} className="relative">
              <span className="absolute -left-[41px] top-1.5 h-4 w-4 rounded-full border-4 border-background bg-primary" />
              <p className="font-display text-2xl font-semibold text-primary">{t}</p>
              <p className="text-foreground/80">{d}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section tone="muted" eyebrow="Residential life" title="Our hostel">
        <img src={hostel} alt="Hostel study room" loading="lazy" className="mb-10 aspect-[21/9] w-full rounded-lg object-cover" />
        <Cards items={[
          { title: "Accommodation", text: "Clean, ventilated rooms, suitable beds, personal storage and private washing facilities." },
          { title: "Female supervision", text: "Trained female wardens and residential staff, day and night." },
          { title: "Meals & water", text: "Nutritious meals, safe drinking water and hygienic food preparation." },
          { title: "Health & hygiene", text: "First aid, access to medical care, illness procedures and emergency contacts." },
          { title: "Study & recreation", text: "Quiet study areas, supervised revision, reading, exercise and rest." },
          { title: "Mobile-free", text: "Personal phones are not permitted; scheduled supervised family contact is available." },
        ]} />
      </Section>
      <Section title="Care and protection">
        <p className="max-w-3xl text-lg leading-relaxed text-foreground/85">Every girl has access to trusted female adults and a confidential way to raise concerns. Bullying, abuse, corporal punishment and humiliation are prohibited, and staff follow child protection procedures at all times.</p>
      </Section>
    </>
  );
}
