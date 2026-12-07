import { useEffect, useRef } from "react";
import { ArrowRight, Globe2 } from "lucide-react";
import { CONTACT, LOGO, MARKETS, SOLUTIONS } from "../data/catalog";
import { useStoreActions } from "../lib/store";
import { gsap, prefersReducedMotion } from "../lib/gsap";
import { Button, Container, Reveal, SectionHeading } from "../components/ui";

const FACTS: [string, string][] = [
  ["Founded", "2018"],
  ["Headquarters", "Ghaziabad, Uttar Pradesh"],
  ["Leadership", "Mr. Anshul Kumar, CEO"],
  ["Business", "Manufacturer · Exporter · Wholesaler"],
  ["Shipment modes", "By air · By cargo · By sea"],
  ["Payment modes", "Bank transfer · Wire transfer · RTGS"],
];

const clients = [
  ["cag", "Comptroller and Auditor General of India"],
  ["rbi", "Reserve Bank of India"], ["army", "Indian Army"],
  ["air-force", "Indian Air Force"], ["navy", "Indian Navy"],
  ["mcd", "Municipal Corporation of Delhi"], ["development-authorities", "Development Authorities"],
  ["gaur", "Gaur Homes"], ["taj", "Taj Hotels"], ["gmda", "GMDA"],
];

const documents = [
  ["din", "DIN 79000:2012", "Outdoor gym equipment"],
  ["iso16630", "ISO 16630:2017", "Metallic materials — sheet and strip"],
  ["ce", "CE compliance document", "Machinery Directive 2006/42/EC for outdoor gym and playground equipment"],
  ["iso9001", "ISO 9001:2015", "Quality management system"],
  ["iec", "Importer-Exporter Code", "Registration issued by the Directorate General of Foreign Trade"],
  ["iso45001", "ISO 45001:2018", "Occupational health and safety management system"],
];

export default function About() {
  const { setDrawer } = useStoreActions();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from("[data-about-hero]", {
        opacity: 0,
        y: 18,
        duration: 0.6,
        stagger: 0.07,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
      gsap.from("[data-client-card]", {
        opacity: 0,
        y: 18,
        duration: 0.45,
        stagger: 0.04,
        ease: "power2.out",
        clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "[data-clients-grid]",
            start: "top 96%",
            once: true,
            fastScrollEnd: true,
            invalidateOnRefresh: true,
          },
      });
      gsap.from("[data-doc-card]", {
        opacity: 0,
        y: 18,
        duration: 0.5,
        stagger: 0.05,
        ease: "power2.out",
        clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "[data-docs-grid]",
            start: "top 96%",
            once: true,
            fastScrollEnd: true,
            invalidateOnRefresh: true,
          },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef}>
      {/* hero */}
      <section className="relative overflow-hidden bg-deep">
        <img src={SOLUTIONS[0].image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-45" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-deep/85 to-ink/30" />
        <Container className="relative py-20 lg:py-28">
          <p data-about-hero className="eyebrow flex items-center gap-2 !text-brand">
            <span className="inline-block h-[3px] w-5 rounded-full bg-brand" /> About Athletic Trends
          </p>
          <h1 data-about-hero className="mt-4 max-w-[16ch] text-[clamp(2.2rem,5vw,4rem)] font-extrabold leading-[1.04] tracking-[-0.03em] !text-white">
            Engineered for every outdoor space across India
          </h1>
          <p data-about-hero className="mt-5 max-w-[56ch] text-[16px] leading-relaxed text-white/75">
            Designing and manufacturing durable outdoor gym and playground equipment for parks, schools and communities
            nationwide.
          </p>
          <div data-about-hero className="mt-8 flex flex-wrap gap-3">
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
            <SectionHeading eyebrow="Our story" title="From playground rides to outdoor gyms" />
            <div className="mt-6 space-y-4 text-[15.5px] leading-relaxed text-body">
              <p>
                In Ghaziabad, we manufacture and export playground rides, multi-play stations, indoor and
                outdoor gym equipment, and calisthenics rigs. Our equipment serves people at different
                stages of life, from toddlers exploring a playground to older adults exercising in a park.
              </p>
              <p>
                Our in-house fitness specialists worked with industry experts to develop our first outdoor
                exercise range. Their observations and recommendations helped our engineers design stations
                for different fitness levels and for regular use in changing weather.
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
          <SectionHeading eyebrow="Mission and vision" title="Making room for play and exercise" />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <div><h3 className="font-bold">Our mission</h3><p className="mt-2 text-body">We aim to make high-quality outdoor play and fitness equipment for everyone from first-time participants to professional athletes.</p></div>
            <div><h3 className="font-bold">Our vision</h3><p className="mt-2 text-body">We want advances in design and technology to help people pursue their goals and improve their wellbeing.</p></div>
          </div>
          <p className="mt-6 text-body">Competition, performance, teamwork, fair play and creativity guide our work.</p>
        </Container>
      </section>

      <section className="py-16 lg:py-24">
        <Container>
          <SectionHeading eyebrow="Our clients" title="Major clients" text="These organisations appear in our 2025 company catalogue." />
          <ul data-clients-grid className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {clients.map(([id, name]) => (
              <li key={id} data-client-card className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-line p-5 text-center">
                <img src={`/company/${id}.webp`} alt="" loading="lazy" decoding="async" className="h-20 w-full object-contain mix-blend-multiply" />
                <span className="text-sm font-semibold">{name}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-soft py-16 lg:py-24">
        <Container>
          <SectionHeading eyebrow="Company documents" title="Certifications and registration" text="Our 2025 catalogue reproduces the following documents. Select a document to read its scope and dates." />
          <div data-docs-grid className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {documents.map(([id, title, scope]) => (
              <a key={id} data-doc-card href={`/company/${id}.webp`} className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-5 hover:shadow-card">
                <img src={`/company/${id}.webp`} alt="" loading="lazy" decoding="async" className="w-20 shrink-0" />
                <div><h3 className="font-bold">{title}</h3><p className="mt-1 text-sm text-muted">{scope}</p></div>
              </a>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 lg:py-24">
        <Container>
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
    </div>
  );
}
