import { ArrowRight, ArrowUpRight, Building2, Globe2 } from "lucide-react";
import Image from "next/image";
import { CONTACT, MARKETS, SOLUTIONS, STATS, VALUES } from "../data/catalog";
import { useStoreActions } from "../lib/store";
import { Button, Container, Reveal, SectionHeading } from "../components/ui";

const FACTS: [string, string][] = [
  ["Founded", "2018"],
  ["Headquarters", "Ghaziabad, Uttar Pradesh"],
  ["Leadership", "Mr. Anshul Kumar, CEO"],
  ["Business", "Manufacturer · Exporter · Wholesaler"],
  ["Shipment modes", "By air · By cargo · By sea"],
  ["Payment modes", "Bank transfer · Wire transfer · RTGS"],
  ["GSTIN", CONTACT.gst],
];

const clients = [
  ["cag", "Comptroller and Auditor General of India"],
  ["rbi", "Reserve Bank of India"],
  ["army", "Indian Army"],
  ["air-force", "Indian Air Force"],
  ["navy", "Indian Navy"],
  ["mcd", "Municipal Corporation of Delhi"],
  ["development-authorities", "Development Authorities"],
  ["gaur", "Gaur Homes"],
  ["taj", "Taj Hotels"],
  ["gmda", "GMDA"],
];

const documents = [
  ["din", "DIN 79000:2012", "Outdoor gym equipment"],
  ["iso16630", "ISO 16630:2017", "Metallic materials — sheet and strip"],
  ["ce", "CE compliance document", "Machinery Directive 2006/42/EC for outdoor gym and playground equipment"],
  ["iso9001", "ISO 9001:2015", "Quality management system"],
  ["iec", "Importer-Exporter Code", "Registration issued by the Directorate General of Foreign Trade"],
  ["iso45001", "ISO 45001:2018", "Occupational health and safety management system"],
];

const pad = (n: number) => String(n).padStart(2, "0");

export default function About() {
  const { setDrawer } = useStoreActions();

  return (
    <div>
      {/* hero */}
      <section className="bg-canvas pb-14 pt-12 lg:pb-20 lg:pt-16">
        <Container>
          <div className="mx-auto max-w-[820px] text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-line/80 bg-surface/85 px-3.5 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-brand-700 shadow-[0_2px_10px_-6px_rgba(48,37,32,0.5)]">
              <Building2 aria-hidden="true" className="h-3.5 w-3.5" />
              About Athletic Trends
            </span>
            <h1 className="mt-6 text-[clamp(2.1rem,4.6vw,3.6rem)] font-extrabold leading-[1.02] tracking-[-0.04em]">
              Equipment for the way India plays, trains and gathers
            </h1>
            <p className="mx-auto mt-5 max-w-[58ch] text-[15px] leading-[1.75] text-body">
              Designing and manufacturing durable outdoor gym and playground equipment for parks, schools and
              communities nationwide — from our facility in Ghaziabad.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button size="lg" onClick={() => setDrawer(true)}>
                Request a quote <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" to="/shop">
                Explore products
              </Button>
            </div>
          </div>

          <Reveal className="mt-12 lg:mt-14">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[0.92fr_1.26fr_0.92fr] lg:gap-4">
              <div className="flex flex-col gap-3 lg:gap-4">
                <img
                  src="/at/about-wheel-hub.jpg"
                  alt="Two technicians inspecting the hub of an outdoor exercise wheel in our workshop"
                  width={1184}
                  height={880}
                  className="aspect-[4/3] w-full rounded-[24px] object-cover"
                />
                <div className="flex flex-1 flex-col justify-between rounded-[24px] bg-accent p-6 text-white sm:p-7">
                  <p className="text-[clamp(2.3rem,3.4vw,3rem)] font-extrabold leading-none tracking-[-0.05em] !text-white tnum">
                    14
                  </p>
                  <p className="mt-6 max-w-[20ch] text-[12.5px] leading-[1.55] text-white/75">
                    Product categories for play, fitness, surfacing and park furniture.
                  </p>
                </div>
              </div>

              <img
                src="/at/about-hero.jpg"
                alt="A woman on an outdoor air walker and a man using shoulder wheels in a tree-lined park"
                width={1184}
                height={880}
                className="h-[260px] w-full rounded-[24px] object-cover sm:h-[340px] lg:h-full lg:min-h-[420px]"
              />

              <div className="flex flex-col gap-3 lg:gap-4">
                <div className="flex flex-1 flex-col justify-between rounded-[24px] bg-deep p-6 text-white sm:p-7">
                  <p className="text-[clamp(2.3rem,3.4vw,3rem)] font-extrabold leading-none tracking-[-0.05em] text-brand tnum">
                    8+
                  </p>
                  <p className="mt-6 max-w-[18ch] text-[12.5px] leading-[1.55] text-white/55">
                    Export countries served across four continents.
                  </p>
                </div>
                <img
                  src="/at/about-play-install.jpg"
                  alt="Two fitters installing a colourful play tower on a park lawn"
                  width={1184}
                  height={880}
                  className="aspect-[4/3] w-full rounded-[24px] object-cover"
                />
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* what we stand for */}
      <section className="bg-cream py-16 lg:py-24">
        <Container>
          <div className="flex flex-col items-center text-center">
            <p className="eyebrow flex items-center gap-2">
              <span className="inline-block h-[3px] w-7 rounded-full bg-brand-600/70" />
              What we stand for
            </p>
            <h2 className="mt-4 text-[clamp(1.85rem,3.4vw,2.55rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-ink">
              Built on four principles
            </h2>
          </div>

          <dl className="mt-10 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
            {VALUES.map(({ n, title, text }) => (
              <div
                key={title}
                className="rounded-[20px] bg-surface p-6 shadow-[0_18px_40px_-32px_rgba(48,37,32,0.55)] ring-1 ring-white/60 transition-transform duration-300 hover:-translate-y-1"
              >
                <span
                  aria-hidden="true"
                  className="block text-[32px] font-extrabold leading-none tracking-[-0.03em] text-brand-600 tnum"
                >
                  {n}
                </span>
                <dt className="mt-6 text-[15.5px] font-extrabold leading-snug text-ink">{title}</dt>
                <dd className="mt-2 text-[13px] leading-[1.7] text-muted">{text}</dd>
              </div>
            ))}
          </dl>

          <dl className="mt-3.5 grid grid-cols-2 gap-3.5 lg:mt-4 lg:grid-cols-4 lg:gap-4">
            {STATS.map(({ value, label }) => (
              <div
                key={label}
                className="flex flex-col-reverse items-center justify-center gap-2 rounded-[18px] bg-canvas/85 px-4 py-6 text-center ring-1 ring-white/50"
              >
                <dt className="text-[12px] font-medium leading-snug text-muted">{label}</dt>
                <dd className="text-[clamp(1.55rem,2.4vw,1.9rem)] font-extrabold leading-none tracking-[-0.02em] text-ink tnum">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* story */}
      <section className="bg-canvas py-16 lg:py-24">
        <Container>
          <div className="mx-auto max-w-[840px] text-center">
            <p className="eyebrow flex items-center justify-center gap-2">
              <span className="inline-block h-[3px] w-7 rounded-full bg-brand-600/70" />
              Our story
            </p>
            <h2 className="mt-4 text-[clamp(1.85rem,3.4vw,2.55rem)] font-extrabold leading-[1.1] tracking-[-0.03em]">
              From playground rides to outdoor gyms
            </h2>
            <p className="mx-auto mt-7 max-w-[34ch] text-[clamp(1.15rem,2.1vw,1.5rem)] font-semibold leading-[1.5] text-ink">
              Our equipment serves people at different stages of life, from toddlers exploring a playground to older
              adults exercising in a park.
            </p>
            <div className="mt-10 grid gap-6 text-left text-[14px] leading-[1.8] text-body sm:grid-cols-2 sm:gap-10">
              <p>
                In Ghaziabad, we manufacture and export playground rides, multi-play stations, indoor and outdoor gym
                equipment, and calisthenics rigs.
              </p>
              <p>
                Our in-house fitness specialists worked with industry experts to develop our first outdoor exercise
                range — designing stations for different fitness levels and for regular use in changing weather.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* company profile */}
      <section className="bg-canvas pb-16 lg:pb-24">
        <Container>
          <div className="grid gap-3.5 lg:grid-cols-[0.92fr_1.08fr] lg:gap-4">
            <div className="overflow-hidden rounded-[28px] bg-deep shadow-card">
              <img
                src="/at/solution-photo-institutions.webp"
                alt="Inclusive outdoor fitness equipment at an institutional campus"
                loading="lazy"
                decoding="async"
                className="h-full min-h-[260px] w-full object-cover"
              />
            </div>

            <div className="rounded-[28px] bg-surface p-7 shadow-card sm:p-9">
              <p className="eyebrow flex items-center gap-2">
                <span className="inline-block h-[3px] w-7 rounded-full bg-brand-600/70" />
                Registered details
              </p>
              <h2 className="mt-3 max-w-[22ch] text-[clamp(1.5rem,2.4vw,2rem)] font-extrabold leading-[1.12] tracking-[-0.03em]">
                A registered Indian manufacturer and exporter
              </h2>
              <dl className="mt-7 grid gap-x-8 sm:grid-cols-2">
                {FACTS.map(([k, v]) => (
                  <div key={k} className="border-b border-line/70 py-3">
                    <dt className="text-[10px] font-bold uppercase tracking-[0.13em] text-muted">{k}</dt>
                    <dd className="mt-1 text-[13px] font-semibold leading-snug text-ink">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Container>
      </section>

      {/* mission and vision */}
      <section className="relative isolate overflow-hidden bg-deep py-16 text-surface lg:py-24">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 -top-32 -z-10 size-[26rem] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(222,185,121,0.18) 0%, rgba(222,185,121,0) 70%)" }}
        />
        <Container>
          <div className="mx-auto max-w-[720px] text-center">
            <p className="eyebrow flex items-center justify-center gap-2 !text-brand">
              <span className="inline-block h-[3px] w-7 rounded-full bg-brand" />
              Mission and vision
            </p>
            <h2 className="mt-4 text-[clamp(1.85rem,3.4vw,2.55rem)] font-extrabold leading-[1.08] tracking-[-0.03em] !text-white">
              Making room for play and exercise
            </h2>
          </div>

          <div className="mt-10 grid gap-3.5 md:grid-cols-2 lg:gap-4">
            {[
              {
                title: "Our mission",
                text: "We aim to make high-quality outdoor play and fitness equipment for everyone from first-time participants to professional athletes.",
              },
              {
                title: "Our vision",
                text: "We want advances in design and technology to help people pursue their goals and improve their wellbeing.",
              },
            ].map(({ title, text }, index) => (
              <div key={title} className="rounded-[24px] border border-white/10 bg-white/[0.06] p-7 sm:p-9">
                <span className="text-[26px] font-extrabold leading-none tracking-[-0.03em] text-brand tnum">
                  {pad(index + 1)}
                </span>
                <h3 className="mt-5 text-[17px] font-extrabold leading-snug !text-white">{title}</h3>
                <p className="mt-2 max-w-[42ch] text-[13.5px] leading-[1.7] text-surface/60">{text}</p>
              </div>
            ))}
          </div>

          <p className="mx-auto mt-10 max-w-[30ch] text-center text-[clamp(1.2rem,2.2vw,1.6rem)] font-bold leading-[1.35] tracking-[-0.02em] text-brand">
            Competition, performance, teamwork, fair play and creativity guide our work.
          </p>
        </Container>
      </section>

      {/* clients */}
      <section className="bg-canvas py-16 lg:py-24">
        <Container>
          <SectionHeading
            center
            eyebrow="Our clients"
            title="Major clients"
            text="These organisations appear in our 2025 company catalogue."
          />
          <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {clients.map(([id, name]) => (
              <li
                key={id}
                className="flex flex-col items-center justify-between gap-3 rounded-[20px] bg-surface px-3 py-5 text-center shadow-[0_14px_34px_-30px_rgba(48,37,32,0.6)] transition-transform duration-300 hover:-translate-y-1"
              >
                <img
                  src={`/company/home-clients/${id}.webp`}
                  alt=""
                  width={480}
                  height={360}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full max-w-[144px] mix-blend-multiply sm:max-w-[168px]"
                />
                <span className="text-[11.5px] font-semibold leading-snug text-body">{name}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* documents */}
      <section className="bg-cream py-16 lg:py-24">
        <Container>
          <SectionHeading
            center
            eyebrow="Company documents"
            title="Certifications and registration"
            text="Our 2025 catalogue reproduces the following documents. Select one to read its scope and dates."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {documents.map(([id, title, scope]) => (
              <a
                key={id}
                href={`/company/certificates/${id}.webp`}
                className="group flex flex-col gap-4 rounded-[22px] bg-surface p-4 shadow-[0_18px_40px_-32px_rgba(48,37,32,0.55)] ring-1 ring-white/60 transition-[transform,box-shadow] hover:-translate-y-1 hover:shadow-card sm:p-5"
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-line/50 bg-white">
                  <Image
                    src={`/company/certificates/${id}.webp`}
                    alt=""
                    fill
                    sizes="(min-width: 1280px) 360px, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                    className="object-contain p-3"
                  />
                </div>
                <div>
                  <h3 className="text-[14.5px] font-bold leading-snug text-ink">{title}</h3>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted">{scope}</p>
                </div>
                <span className="mt-auto inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-brand-700">
                  View document
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </span>
              </a>
            ))}
          </div>
        </Container>
      </section>

      {/* global reach */}
      <section className="bg-canvas py-16 lg:py-24">
        <Container>
          <div className="relative isolate overflow-hidden rounded-[32px] bg-deep p-8 text-surface sm:p-12">
            <Globe2
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-20 -z-10 size-72 text-brand/[0.08]"
            />
            <div className="grid gap-9 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-14">
              <div>
                <p className="text-[clamp(3rem,5.5vw,4.3rem)] font-extrabold leading-[0.85] tracking-[-0.05em] text-brand tnum">
                  {MARKETS.length}+
                </p>
                <p className="mt-3 text-[10.5px] font-bold uppercase tracking-[0.18em] text-surface/45">
                  Countries &amp; regions served
                </p>
                <h2 className="mt-6 max-w-[16ch] text-[clamp(1.5rem,2.6vw,2rem)] font-extrabold leading-[1.12] tracking-[-0.03em] !text-white">
                  Trusted beyond India
                </h2>
                <p className="mt-3 max-w-[38ch] text-[13.5px] leading-relaxed text-surface/55">
                  We export our equipment to buyers across the Americas, the Middle East, Asia and Africa.
                </p>
              </div>
              <ul className="flex flex-wrap gap-2">
                {MARKETS.map((market) => (
                  <li
                    key={market}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2.5 text-[12.5px] font-semibold text-white"
                  >
                    <span aria-hidden="true" className="size-1.5 rounded-full bg-brand" />
                    {market}
                  </li>
                ))}
                <li className="rounded-full bg-brand px-4 py-2.5 text-[12.5px] font-bold text-deep">
                  Additional African countries
                </li>
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* closing */}
      <section className="bg-cream pb-16 lg:pb-24">
        <Container>
          <div className="rounded-[32px] bg-surface px-6 py-12 text-center shadow-card ring-1 ring-white/60 sm:px-10 lg:py-16">
            <p className="eyebrow flex items-center justify-center gap-2">
              <span className="inline-block h-[3px] w-7 rounded-full bg-brand-600/70" />
              Visit our facility
            </p>
            <h2 className="mx-auto mt-4 max-w-[22ch] text-[clamp(1.7rem,3.2vw,2.5rem)] font-extrabold leading-[1.12] tracking-[-0.03em]">
              See the workshop in Ghaziabad before you order
            </h2>
            <p className="mx-auto mt-4 max-w-[46ch] text-[13.5px] leading-relaxed text-muted">
              Walk the floor, check the finishes and talk through your site with the team that builds the equipment.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button size="lg" onClick={() => setDrawer(true)}>
                Request a quote <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" to="/contact">
                Get directions
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
