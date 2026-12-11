import { createFileRoute } from "@tanstack/react-router";
import { Cards, meta, PageHero, Section, Table } from "@/components/site";

export const Route = createFileRoute("/academics")({
  head: () => meta("Academics", "Curriculum, languages, teaching approach and assessment at DAPS Girls School, Nursery to Class 10."),
  component: Academics,
});

function Academics() {
  return (
    <>
      <PageHero eyebrow="Academics" title="Learning that shapes the whole girl">
        DAPS is pursuing CBSE affiliation and the required recognition. Learning follows each student's intellectual, emotional, physical and spiritual development.
      </PageHero>
      <Section title="What our students learn">
        <Cards items={[
          { title: "Academic subjects", text: "Mathematics, science, languages, social sciences and other required subjects." },
          { title: "Islamic education", text: "Daily Deeniyat, Qur'an, Hadith, worship and Islamic manners." },
          { title: "Practical skills", text: "Communication, reasoning, technology, creativity and problem-solving." },
          { title: "Personal development", text: "Confidence, leadership, emotional awareness and responsibility." },
          { title: "Physical & creative", text: "Health, sports, physical education, arts and creative expression." },
          { title: "Career guidance", text: "Class 10 students receive guidance on further studies and careers." },
        ]} />
      </Section>
      <Section tone="muted" eyebrow="Stage by stage" title="Our learning journey">
        <Table head={["Stage", "Academic priorities", "Islamic learning"]} rows={[
          ["Nursery–UKG", "Play, language, early numeracy, social skills and creativity.", "Love for Allah, gratitude, cleanliness, kindness and Islamic manners."],
          ["Classes 1–2", "Reading, writing, numeracy and good habits.", "Foundations of Imaan, Salah, honesty, respect and responsibility."],
          ["Classes 3–5", "Understanding concepts, communication and independent learning.", "Worship habits, Haya, self-discipline and respect for knowledge."],
          ["Classes 6–8", "Scientific enquiry, reasoning, digital skills and leadership.", "Islamic responsibilities, protection of dignity, health and ethics."],
          ["Classes 9–10", "Subject mastery, board preparation, career guidance.", "Mature Islamic identity, accountability, financial ethics and service."],
        ]} />
      </Section>
      <Section title="Languages">
        <Table head={["Language", "Purpose"]} rows={[
          ["English", "Main medium of instruction; reading, writing, discussion and confident public speaking."],
          ["Hindi", "Literacy and communication in wider Indian society."],
          ["Urdu", "Heritage, literature and access to Islamic learning resources."],
          ["Arabic", "Qur'anic reading, pronunciation, vocabulary and understanding."],
        ]} />
      </Section>
      <Section tone="muted" title="How we teach & assess">
        <div className="grid gap-8 md:grid-cols-2">
          <p className="leading-relaxed text-foreground/85">Teachers explain concepts clearly and use questions, experiments, projects, discussion and independent study. Every lesson has a clear purpose. Students who need help receive timely support; those ready for more are stretched further. Technology is used under supervision when it supports learning.</p>
          <p className="leading-relaxed text-foreground/85">Assessment helps us understand how each girl is growing — from observation in the early years to board-aligned practice in Classes 9–10. Termly reports describe achievement, strengths and next steps. Deeniyat progress is reported separately, and personal faith is never graded.</p>
        </div>
      </Section>
    </>
  );
}
