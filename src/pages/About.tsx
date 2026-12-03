import { ArrowRight, BadgeCheck, Globe2 } from "lucide-react";
import { CERTS, CONTACT, LOGO, MARKETS, SOLUTIONS, STATS, VALUES } from "../data/catalog";
import { useStore } from "../lib/store";
import { Button, Container, Reveal, SectionHeading } from "../components/ui";

const FACTS: [string, string][] = [
  ["Founded", "2018"],
  ["Headquarters", "Ghaziabad, Uttar Pradesh"],
  ["Leadership", "Mr. Anshul Kumar, CEO"],
  ["Business", "Manufacturer · Exporter · Wholesaler"],
  ["Shipment modes", "By air · By cargo · By sea"],
  ["Payment modes", "Bank transfer · Wire transfer · RTGS"],
];

export default function About() {
  const { setDrawer } = useStore();
  return (
    <>
      {/* hero */}
      <section className="relative overflow-hidden bg-deep">
        <img src={SOLUTIONS[0].image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-45" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-deep/85 to-ink/30" />
        <Container className="relative py-20 lg:py-28">
          <p className="eyebrow flex items-center gap-2 !text-brand">
            <span className="inline-block h-[3px] w-5 rounded-full bg-brand" /> About Athletic Trends
          </p>
          <h1 className="mt-4 max-w-[16ch] text-[clamp(2.2rem,5vw,4rem)] font-extrabold leading-[1.04] tracking-[-0.03em] !text-white">
            Engineered for every outdoor space across India
          </h1>
          <p className="mt-5 max-w-[56ch] text-[16px] leading-relaxed text-white/75">
            Designing and manufacturing durable outdoor gym and playground equipment for parks, schools and communities
            nationwide.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button size="lg" onClick={() => setDrawer(true)}>
              Request a quote <ArrowRight className="h-4 w-4" />
            </Button>
            <Button size="lg" variant="light" to="/shop">
              Explore products
            </Button>
          </div>
        </Container>
      </section>

      {/* story */}
      <section className="bg-transparent py-16 lg:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <SectionHeading eyebrow="Our story" title="A company with a commitment" />
            <div className="mt-6 space-y-4 text-[15.5px] leading-relaxed text-body">
              <p>
                Athletic Trends Industries was founded in 2018 in Ghaziabad, Uttar Pradesh, with one objective: high-quality
                products in diverse specifications, delivered within schedule. Under the headship of our mentor, Mr. Anshul
                Kumar (CEO), we have built a large clientele across India and overseas.
              </p>
              <p>
                We manufacture outdoor gym and playground equipment engineered for public parks, schools and residential
                communities. Every station is built from weatherproof steel, tested for heavy daily use, and designed to
                perform through every season.
              </p>
              <p>
                From design through installation, our team works directly with municipalities, builders and institutions to
                deliver equipment that's safe, low-maintenance and built to last for years of continuous outdoor use.
              </p>
            </div>
          </div>
          <Reveal>
            <div className="rounded-[28px] border border-line bg-soft p-6 sm:p-8">
              <div className="flex items-center gap-4">
                <img src={LOGO} alt="Athletic Trends Industries emblem" className="h-16 w-16" />
                <div>
                  <p className="text-[18px] font-extrabold text-ink">Athletic Trends Industries</p>
                  <p className="text-[13px] font-medium text-muted">Get Moving, Get Fit, Feel Great</p>
                </div>
              </div>
              <dl className="mt-6 divide-y divide-line">
                {FACTS.map(([k, v]) => (
                  <div key={k} className="flex flex-wrap justify-between gap-x-6 gap-y-1 py-3 text-[14px]">
                    <dt className="font-medium text-muted">{k}</dt>
                    <dd className="font-semibold text-ink">{v}</dd>
                  </div>
                ))}
                <div className="flex flex-wrap justify-between gap-x-6 gap-y-1 py-3 text-[14px]">
                  <dt className="font-medium text-muted">GSTIN</dt>
                  <dd className="font-semibold text-ink tnum">{CONTACT.gst}</dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* values */}
      <section className="bg-cream py-16 lg:py-24">
        <Container>
          <SectionHeading center eyebrow="What we stand for" title="Built on four principles" />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => (
              <Reveal key={v.n} delay={i * 0.07}>
                <div className="h-full rounded-[24px] bg-surface p-7 shadow-card">
                  <span className="text-[40px] font-extrabold leading-none text-brand tnum">{v.n}</span>
                  <p className="mt-5 text-[18px] font-extrabold text-ink">{v.title}</p>
                  <p className="mt-2 text-[14px] leading-relaxed text-muted">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label} className="rounded-[22px] border border-black/5 bg-surface/70 p-6 text-center">
                <p className="text-[34px] font-extrabold leading-none text-ink tnum">{s.value}</p>
                <p className="mt-2 text-[13px] font-medium text-muted">{s.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* certs + markets */}
      <section className="bg-transparent py-16 lg:py-24">
        <Container className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading eyebrow="Quality" title="Certified & registered" text="Our certifications reflect a commitment to quality, compliance and responsible manufacturing." />
            <div className="mt-8 grid grid-cols-2 gap-3">
              {CERTS.map((c) => (
                <div key={c.title} className="rounded-[22px] border border-line p-5">
                  <BadgeCheck className="h-7 w-7 text-brand-700" />
                  <p className="mt-4 text-[17px] font-extrabold text-ink">{c.title}</p>
                  <p className="mt-1 text-[13px] text-muted">{c.text}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <SectionHeading eyebrow="Global reach" title="Trusted beyond India" text="We export our equipment to buyers across the Americas, the Middle East, Asia and Africa." />
            <div className="mt-8 rounded-[24px] bg-deep p-6 sm:p-8">
              <Globe2 className="h-8 w-8 text-brand" />
              <div className="mt-5 flex flex-wrap gap-2">
                {MARKETS.map((m) => (
                  <span key={m} className="rounded-full bg-white/10 px-3.5 py-2 text-[13px] font-semibold text-white">
                    {m}
                  </span>
                ))}
                <span className="rounded-full bg-brand px-3.5 py-2 text-[13px] font-bold text-deep">+ African countries</span>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
