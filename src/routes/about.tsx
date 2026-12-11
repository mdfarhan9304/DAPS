import { createFileRoute } from "@tanstack/react-router";
import { Cards, meta, PageHero, Section } from "@/components/site";

export const Route = createFileRoute("/about")({
  head: () => meta("About Us", "Vision, mission, values and leadership of DAPS Girls School, Tonk."),
  component: About,
});

function About() {
  return (
    <>
      <PageHero eyebrow="About DAPS" title="Modern education without compromising Islamic identity">
        DAPS is an Islamic school exclusively for girls, with female teaching faculty and both day-school and residential facilities.
      </PageHero>
      <Section title="Vision & mission">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-lg bg-card p-8 shadow-sm"><h3 className="text-3xl font-semibold text-primary">Vision</h3><p className="mt-3 leading-relaxed">To nurture educated, confident, responsible and morally upright Muslim girls who excel academically, remain rooted in Islamic values and engage with the modern world with knowledge, wisdom, dignity and courage.</p></div>
          <div className="rounded-lg bg-card p-8 shadow-sm"><h3 className="text-3xl font-semibold text-primary">Mission</h3><p className="mt-3 leading-relaxed">To provide high-quality English-medium education, meaningful Islamic learning and strong character development in a safe, caring and exclusively girls' environment, preparing students for higher education and a purposeful life.</p></div>
        </div>
      </Section>
      <Section tone="muted" eyebrow="Core values" title="Imaan · Ilm · Haya · Ihsan">
        <Cards items={[
          { title: "Imaan", sub: "Faith", text: "Develop a sincere connection with Allah through worship, gratitude, honesty and a strong Islamic identity." },
          { title: "Ilm", sub: "Knowledge", text: "Seek beneficial Islamic and academic knowledge through curiosity, hard work, reflection and independent thinking." },
          { title: "Haya", sub: "Modesty & dignity", text: "Practise modesty in appearance, speech and conduct. Haya does not mean silence or weakness — every girl should speak confidently, seek help and stand against wrongdoing." },
          { title: "Ihsan", sub: "Excellence", text: "Strive to do what is right and do it well, with sincerity, care and responsibility in worship, studies, relationships and service." },
          { title: "Discipline", sub: "With dignity", text: "Self-control through Islamic manners, clear expectations, mutual respect and fair correction. Humiliation, violence and intimidation have no place at DAPS." },
          { title: "Leadership", sub: "Through service", text: "Taking responsibility, serving others and acting with courage and integrity." },
        ]} />
      </Section>
      <Section title="Leadership & guidance">
        <div className="grid gap-8 text-foreground/85 md:grid-cols-2">
          <p className="leading-relaxed">School management is responsible for recognition, staffing, resources and safety. The Principal leads daily operations and teaching, supported by Academic and Deeniyat leads and a hostel warden who oversees residential care.</p>
          <p className="leading-relaxed"><strong className="text-primary">Mimber US</strong> serves as our advisory partner in academics and school operations — curriculum planning, teaching standards, teacher development, assessment and regular reviews of school performance.</p>
        </div>
      </Section>
    </>
  );
}
