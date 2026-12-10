import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CONTACT } from "../data/catalog";
import { Button, Container, PageHero, Reveal, SectionHeading } from "../components/ui";

const REASONS = [
  {
    title: "Work on real ground",
    text: "Your drawings and weld lines go to a park, school or society within weeks. You can visit the site and see it standing.",
  },
  {
    title: "One workshop, one team",
    text: "Design, cutting, welding, coating and installation sit under one roof in Ghaziabad. Questions do not travel between vendors.",
  },
  {
    title: "Learn the full trade",
    text: "Helpers grow into welders, welders into supervisors. We train on DIN and EN safety practice inside working hours.",
  },
  {
    title: "Steady work, fair pay",
    text: "Monthly salary on time, PF and ESI where applicable, safety gear, and overtime paid at the legal rate.",
  },
];

const STEPS = [
  { title: "Send your CV", text: "Email your CV and a line about the role you want. A photo of past work helps." },
  { title: "Short call", text: "A 15 minute call to check experience, location and notice period." },
  { title: "Workshop visit", text: "A practical round at the unit or a portfolio review for design roles." },
  { title: "Offer", text: "We share the salary band, joining date and documents list in writing." },
];

export default function Careers() {
  const mailto = `mailto:${CONTACT.email}?subject=${encodeURIComponent("Application — Athletic Trends")}`;

  return (
    <>
      <PageHero
        crumbs={[{ label: "Careers" }]}
        title={
          <>
            Build things that <span className="text-brand-700">stand in the sun</span> for years
          </>
        }
        text="We make outdoor gyms and playgrounds for parks, schools and societies. If you like steel, site work and finished places, talk to us."
      >
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button external={mailto} size="lg">
            Send your CV
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Button>
          <a
            href={CONTACT.phoneHref}
            className="inline-flex h-[52px] items-center rounded-full border border-line bg-surface px-6 text-[15px] font-semibold text-ink transition-colors hover:border-ink"
          >
            Call {CONTACT.phoneDisplay}
          </a>
        </div>
      </PageHero>

      <section className="bg-transparent py-14 lg:py-20">
        <Container>
          <SectionHeading
            eyebrow="Why join"
            title="A workshop job with a finished place at the end"
            text="Most of our team started on the floor. We keep the same crew from drawing to handover, so everyone sees the result."
          />
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {REASONS.map((r, i) => (
              <Reveal key={r.title} delay={i * 0.04}>
                <div className="flex h-full flex-col rounded-[22px] border border-line/70 bg-surface p-6 transition-[transform,box-shadow] duration-300 ease-premium hover:-translate-y-1 hover:shadow-[0_24px_46px_-34px_rgba(38,29,25,0.5)]">
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-brand-700 tnum">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-[16px] font-extrabold leading-snug tracking-[-0.02em] text-ink">{r.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted">{r.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-transparent pb-14 lg:pb-20">
        <Container>
          <div className="flex flex-col gap-6 rounded-[26px] border border-line/70 bg-surface px-6 py-9 sm:px-9 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="eyebrow">Open roles</p>
              <h2 className="mt-3 text-[clamp(1.4rem,2.6vw,1.9rem)] font-extrabold leading-[1.15] tracking-[-0.03em] text-ink">
                No listed vacancies right now
              </h2>
              <p className="mt-2 max-w-[52ch] text-[14.5px] leading-relaxed text-body">
                We keep CVs on file for workshop, site and design work. Send yours and we will call when a role opens.
              </p>
            </div>
            <Button external={mailto} size="lg" className="shrink-0">
              Send your CV
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Button>
          </div>
        </Container>
      </section>

      <section className="bg-transparent pb-16 lg:pb-24">
        <Container>
          <div className="overflow-hidden rounded-[28px] bg-deep px-6 py-10 text-white sm:px-10 lg:py-14">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
              <div>
                <p className="eyebrow !text-brand">Hiring process</p>
                <h2 className="mt-3 text-[clamp(1.6rem,2.8vw,2.2rem)] font-extrabold leading-[1.1] tracking-[-0.03em] !text-white">
                  Three short rounds, no long waits
                </h2>
                <p className="mt-3 max-w-[42ch] text-[14.5px] leading-relaxed text-white/65">
                  We reply to every application within a week. If the role is filled, we say so and keep your CV for the
                  next opening.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button external={mailto}>
                    Email your CV
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Button>
                  <Link
                    href="/contact"
                    className="inline-flex h-11 items-center rounded-full border border-white/20 px-5 text-sm font-semibold text-white transition-colors hover:border-white/60"
                  >
                    Visit the unit
                  </Link>
                </div>
              </div>

              <ol className="divide-y divide-white/10 border-t border-white/10">
                {STEPS.map((s, i) => (
                  <li key={s.title} className="flex gap-4 py-4">
                    <span className="mt-0.5 text-[10px] font-bold tracking-[0.16em] text-brand tnum">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="text-[14.5px] font-bold text-white">{s.title}</p>
                      <p className="mt-1 text-[12.5px] leading-relaxed text-white/60">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
