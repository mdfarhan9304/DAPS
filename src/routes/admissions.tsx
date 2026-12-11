import { createFileRoute } from "@tanstack/react-router";
import { meta, PageHero, Section } from "@/components/site";

export const Route = createFileRoute("/admissions")({
  head: () => meta("Admissions", "Admissions for session 2027–28 at DAPS Girls School, Tonk — Nursery to Class 10, day scholars and hostel."),
  component: Admissions,
});

function Admissions() {
  return (
    <>
      <PageHero eyebrow="Admissions 2027–28" title="Begin your daughter's journey">
        We welcome girls from Nursery to Class 10, as day scholars or hostel residents.
      </PageHero>
      <Section title="How to apply">
        <ol className="grid gap-5 md:grid-cols-4">
          {["Visit the school and meet our team", "Collect and complete the admission form", "Initial student assessment and track placement", "Confirmation and joining"].map((s, i) => (
            <li key={s} className="rounded-lg bg-card p-6 shadow-sm">
              <span className="font-display text-5xl font-bold text-gold">{i + 1}</span>
              <p className="mt-2 font-medium">{s}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section tone="muted" title="Visit us">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="text-lg leading-relaxed">
            <p className="font-display text-3xl font-semibold text-primary">DAPS Girls School</p>
            <p className="mt-2">Phool Bagh Road, Baheer<br />Tonk, Rajasthan, India</p>
            <a className="mt-6 inline-block rounded-md bg-primary px-6 py-3 font-semibold text-primary-foreground" href="https://www.google.com/maps/search/?api=1&query=Phool+Bagh+Road+Baheer+Tonk+Rajasthan" target="_blank" rel="noreferrer">Get directions</a>
          </div>
          <div className="text-foreground/80">
            <p>Admissions, fees and hostel policies will be shared with families during their visit. Day-scholar timings and collection arrangements will be confirmed before opening.</p>
          </div>
        </div>
      </Section>
    </>
  );
}
