import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Factory,
  Globe2,
  Palette,
  PencilRuler,
  Phone,
  ShieldCheck,
  Truck,
} from "lucide-react";
import {
  BANNERS,
  CATEGORIES,
  CERTS,
  CONTACT,
  GYM_TYPES,
  LOGO,
  MARKETS,
  PRODUCTS,
  SOLUTIONS,
  STATS,
  VALUES,
  productBySlug,
  waLink,
  type GymType,
} from "../data/catalog";
import { href } from "../lib/router";
import { useStore } from "../lib/store";
import { ProductCard } from "../components/Commerce";
import { Button, Container, EASE, Reveal, SectionHeading, WhatsAppIcon } from "../components/ui";

const REDUCED =
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const SLIDE_MS = 6500;

/* ================================================================= hero */
function HeroSlider() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = BANNERS.length;
  const go = (k: number) => setI(((k % n) + n) % n);
  const start = useRef<number | null>(null);
  const swiped = useRef(false);

  return (
    <div
      className="group/slider relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onPointerDown={(e) => {
        start.current = e.clientX;
        swiped.current = false;
      }}
      onPointerUp={(e) => {
        if (start.current === null) return;
        const dx = e.clientX - start.current;
        if (Math.abs(dx) > 45) {
          swiped.current = true;
          go(i + (dx < 0 ? 1 : -1));
        }
        start.current = null;
      }}
      onClickCapture={(e) => {
        if (swiped.current) {
          e.preventDefault();
          swiped.current = false;
        }
      }}
    >
      <div className="r-banner relative overflow-hidden bg-surface" style={{ aspectRatio: "1600 / 784" }}>
        <div
          className="flex h-full transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ transform: `translate3d(-${i * 100}%,0,0)` }}
        >
          {BANNERS.map((b, k) => (
            <a
              key={b.img}
              href={href(b.to)}
              aria-hidden={k !== i}
              tabIndex={k === i ? 0 : -1}
              draggable={false}
              className="relative block h-full w-full shrink-0 select-none"
            >
              <img
                src={b.img}
                alt={b.alt}
                draggable={false}
                loading={k === 0 ? "eager" : "lazy"}
                className="h-full w-full object-cover"
              />
              <span
                className="absolute hidden items-center gap-2 rounded-full bg-deep py-2.5 pl-5 pr-2.5 text-[13.5px] font-bold text-white shadow-[0_14px_28px_-12px_rgba(19,19,22,0.6)] transition-colors hover:bg-accent md:inline-flex"
                style={{ left: b.pos.left, bottom: b.pos.bottom }}
              >
                {b.cta}
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </span>
            </a>
          ))}
        </div>
      </div>

      {(["prev", "next"] as const).map((d) => (
        <button
          key={d}
          onClick={() => go(i + (d === "next" ? 1 : -1))}
          aria-label={d === "next" ? "Next slide" : "Previous slide"}
          className={`absolute top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-surface/95 text-ink shadow-card transition-all duration-300 hover:bg-deep hover:text-white md:flex md:opacity-0 md:group-hover/slider:opacity-100 ${
            d === "prev" ? "left-4" : "right-4"
          }`}
        >
          {d === "prev" ? <ChevronLeft className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
        </button>
      ))}

      <div className="mt-4 flex items-center justify-center gap-2">
        {BANNERS.map((b, k) => (
          <button
            key={b.img}
            onClick={() => go(k)}
            aria-label={`Show slide ${k + 1}`}
            aria-current={k === i}
            className={`relative h-2 overflow-hidden rounded-full transition-all duration-500 ${
              k === i ? "w-12 bg-ink/10" : "w-2 bg-ink/20 hover:bg-ink/40"
            }`}
          >
            {k === i && !REDUCED && (
              <span
                key={i}
                className="progress-run absolute inset-0 rounded-full bg-brand"
                style={{ animationDuration: `${SLIDE_MS}ms`, animationPlayState: paused ? "paused" : "running" }}
                onAnimationEnd={() => go(i + 1)}
              />
            )}
            {k === i && REDUCED && <span className="absolute inset-0 rounded-full bg-brand" />}
          </button>
        ))}
      </div>
    </div>
  );
}

function Hero() {
  const { setDrawer } = useStore();
  const walker = productBySlug("outdoor-double-air-walker-surfboard-station");
  return (
    <section className="bg-transparent pb-10 pt-5 lg:pt-7">
      <Container>
        <div className="grid gap-4 lg:gap-5 xl:grid-cols-[minmax(0,1fr)_350px]">
          <HeroSlider />

          <div className="grid gap-4 sm:grid-cols-2 lg:gap-5 xl:grid-cols-1 xl:grid-rows-2 xl:pb-6">
            <a
              href={href("/shop?cat=outdoor-gym")}
              className="group relative flex min-h-[200px] overflow-hidden rounded-[26px] bg-mint p-6 transition-shadow hover:shadow-lift"
            >
              <div className="relative z-10 flex max-w-[58%] flex-col">
                <span className="w-fit rounded-full bg-surface px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-[#89dfac]">
                  Bestselling
                </span>
                <h3 className="mt-3 text-[21px] font-extrabold leading-[1.15]">Outdoor Gym Equipment</h3>
                <p className="mt-1.5 text-[13px] font-medium text-ink/65">{PRODUCTS.length} commercial-grade stations</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[13.5px] font-bold text-ink">
                  Shop now
                  <ArrowRight className="h-4 w-4 text-brand-700 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
              {walker && (
                <img
                  src={walker.image}
                  alt=""
                  className="product-shadow floaty absolute -right-4 bottom-2 h-[88%] w-auto max-w-[58%] object-contain"
                />
              )}
            </a>

            <div className="relative flex min-h-[200px] flex-col overflow-hidden rounded-[26px] bg-deep p-6 text-white">
              <span className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full bg-brand/35 blur-2xl" />
              <span className="relative w-fit rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-brand">
                Free service
              </span>
              <h3 className="relative mt-3 text-[21px] font-extrabold leading-[1.15] !text-white">
                Site layout &amp; quotation
              </h3>
              <p className="relative mt-1.5 text-[13px] leading-relaxed text-white/65">
                Share your site details — we plan the layout and send a detailed quote.
              </p>
              <div className="relative mt-auto flex flex-wrap items-center gap-3 pt-4">
                <Button size="sm" onClick={() => setDrawer(true)}>
                  Request a quote
                </Button>
                <a href={CONTACT.phoneHref} className="inline-flex items-center gap-1.5 text-[13px] font-bold text-white hover:text-brand">
                  <Phone className="h-4 w-4" />
                  Call us
                </a>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ================================================================= usps */
const USPS = [
  { icon: ShieldCheck, bg: "var(--color-mint)", title: "Weatherproof steel", text: "Powder-coated for sun & rain" },
  { icon: Truck, bg: "var(--color-sky)", title: "Pan-India installation", text: "From design to installation" },
  { icon: BadgeCheck, bg: "var(--color-butter)", title: "Certified quality", text: "ISO 14001 · DIN 79000" },
  { icon: Palette, bg: "var(--color-blush)", title: "Custom colours", text: "Finishes as per client choice" },
];

function UspStrip() {
  return (
    <section className="bg-transparent pb-6">
      <Container>
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[24px] border border-line bg-line lg:grid-cols-4">
          {USPS.map(({ icon: I, bg, title, text }) => (
            <div key={title} className="flex flex-col items-start gap-3 bg-surface p-4 sm:flex-row sm:items-center sm:gap-4 sm:p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl sm:h-12 sm:w-12" style={{ background: bg }}>
                <I className="h-5 w-5 text-ink sm:h-6 sm:w-6" />
              </span>
              <span className="min-w-0">
                <span className="block text-[13.5px] font-bold text-ink sm:text-[14.5px]">{title}</span>
                <span className="block text-[12px] text-muted sm:text-[12.5px]">{text}</span>
              </span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* =========================================================== categories */
function Categories() {
  return (
    <section className="bg-transparent py-16 lg:py-20">
      <Container>
        <SectionHeading
          eyebrow="Shop by category"
          title="Everything for play, fitness & parks"
          text="Explore our wide range of high-quality playground, fitness and recreational equipment."
          link={{ label: "View all products", to: "/shop" }}
        />
        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
          {CATEGORIES.map((c, idx) => (
            <Reveal key={c.slug} delay={(idx % 5) * 0.05}>
              <a href={href(`/shop?cat=${c.slug}`)} className="group relative block" aria-label={c.name}>
                <div className="r-tile overflow-hidden bg-surface ring-1 ring-black/[0.03] transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-lift">
                  <img
                    src={c.tile}
                    alt={c.name}
                    loading="lazy"
                    width={720}
                    height={468}
                    className="block h-auto w-full transition-transform duration-500 group-hover:scale-[1.035]"
                  />
                </div>
                <span className="absolute right-[6%] top-[9%] flex h-8 w-8 scale-75 items-center justify-center rounded-full bg-surface text-ink opacity-0 shadow-card transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </a>
            </Reveal>
          ))}
          <Reveal delay={0.2} className="col-span-2 md:col-span-1">
            <a
              href={href("/contact")}
              className="r-tile group relative flex h-full min-h-[150px] flex-col justify-between overflow-hidden bg-deep p-5 text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lift md:aspect-[720/468] md:min-h-0"
            >
              <span className="pointer-events-none absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-brand/40 blur-2xl" />
              <span className="relative text-[11px] font-bold uppercase tracking-[0.14em] text-brand">Custom build</span>
              <span className="relative">
                <span className="block text-[17px] font-extrabold leading-tight">Need something bespoke?</span>
                <span className="mt-1.5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-white/75 group-hover:text-white">
                  Talk to our team <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </span>
            </a>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

/* ============================================================ featured */
function Featured() {
  const [tab, setTab] = useState<"All" | GymType>("All");
  const list = useMemo(
    () => (tab === "All" ? PRODUCTS : PRODUCTS.filter((p) => p.type === tab)).slice(0, 8),
    [tab]
  );
  const tabs: ("All" | GymType)[] = ["All", ...GYM_TYPES];

  return (
    <section className="bg-soft py-16 lg:py-20">
      <Container>
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Featured products"
            title="Outdoor gym stations, built for daily use"
            text="Body-weight resistance, powder-coated steel and smooth bearings — engineered for parks and open-air gyms."
          />
          <div className="no-scrollbar -mx-4 flex gap-1.5 overflow-x-auto px-4 lg:mx-0 lg:rounded-full lg:border lg:border-line lg:bg-surface lg:p-1.5 lg:px-1.5">
            {tabs.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                aria-pressed={tab === t}
                className={`h-10 shrink-0 rounded-full px-4 text-[13.5px] font-bold transition-colors ${
                  tab === t ? "bg-deep text-white" : "bg-surface text-body hover:text-ink lg:bg-transparent"
                }`}
              >
                {t}
                <span className={`ml-1.5 text-[11.5px] tnum ${tab === t ? "text-white/60" : "text-muted"}`}>
                  {t === "All" ? PRODUCTS.length : PRODUCTS.filter((p) => p.type === t).length}
                </span>
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((p) => (
              <motion.div
                key={p.slug}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: EASE }}
              >
                <ProductCard p={p} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-10 flex justify-center">
          <Button to="/shop" variant="dark" size="lg">
            View all {PRODUCTS.length} products
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </Container>
    </section>
  );
}

/* ============================================================ solutions */
function Solutions() {
  return (
    <section className="bg-transparent py-16 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow="Solutions"
          title="Designed for every outdoor space"
          text="From municipal parks to school campuses, we plan, manufacture and install complete play and fitness zones."
          link={{ label: "Explore solutions", to: "/solutions/parks" }}
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SOLUTIONS.map((s, idx) => (
            <Reveal key={s.slug} delay={idx * 0.06}>
              <a
                href={href(`/solutions/${s.slug}`)}
                className="group relative block aspect-[4/5] overflow-hidden rounded-[26px] bg-soft"
              >
                <img
                  src={s.image}
                  alt={s.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep/90 via-deep/25 to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-surface/95 px-3 py-1.5 text-[12px] font-bold text-ink">
                  {s.label}
                </span>
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <h3 className="text-[19px] font-bold leading-snug !text-white">{s.title}</h3>
                  <span className="mt-4 inline-flex items-center gap-2 text-[13px] font-bold text-white">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent transition-transform group-hover:translate-x-1">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                    Explore
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ================================================================ about */
function About() {
  return (
    <section className="overflow-hidden bg-cream py-16 lg:py-24">
      <Container className="grid items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <Reveal className="relative">
          <div className="relative mr-10 overflow-hidden rounded-[30px] sm:mr-20">
            <img
              src={SOLUTIONS[0].image}
              alt="Outdoor gym installed in a public park"
              loading="lazy"
              className="aspect-[4/4.4] w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-8 right-0 w-[52%] overflow-hidden rounded-[24px] border-[6px] border-cream shadow-lift">
            <img src={SOLUTIONS[3].image} alt="Society play area and gym" loading="lazy" className="aspect-[4/3] w-full object-cover" />
          </div>
          <div className="absolute left-5 top-5 flex items-center gap-3 rounded-2xl bg-surface/95 p-2.5 pr-4 shadow-card backdrop-blur">
            <img src={LOGO} alt="" className="h-11 w-11" />
            <span className="leading-tight">
              <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-muted">Since</span>
              <span className="block text-[18px] font-extrabold text-ink">2018</span>
            </span>
          </div>
        </Reveal>

        <div>
          <p className="eyebrow flex items-center gap-2">
            <span className="inline-block h-[3px] w-5 rounded-full bg-brand" />
            About Athletic Trends
          </p>
          <h2 className="mt-3 text-[clamp(1.75rem,3.2vw,2.6rem)] font-extrabold leading-[1.1] tracking-[-0.025em]">
            Engineered for every outdoor space across India
          </h2>
          <p className="mt-4 text-[15.5px] leading-relaxed text-body">
            Athletic Trends manufactures outdoor gym and playground equipment for public parks, schools and residential
            communities. Every station is built from weatherproof steel, tested for heavy daily use, and designed to perform
            through every season. From design through installation, our team works directly with municipalities, builders
            and institutions.
          </p>
          <div className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {VALUES.map((v) => (
              <div key={v.n} className="flex gap-4">
                <span className="text-[13px] font-extrabold text-brand-700 tnum">{v.n}.</span>
                <div>
                  <p className="text-[15.5px] font-bold text-ink">{v.title}</p>
                  <p className="mt-1 line-clamp-3 text-[13.5px] leading-relaxed text-muted">{v.text}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label} className="rounded-2xl bg-surface p-4 shadow-card">
                <p className="text-[26px] font-extrabold leading-none text-ink tnum">{s.value}</p>
                <p className="mt-2 text-[12px] font-medium leading-snug text-muted">{s.label}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/about" variant="dark">
              More about us <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
            <Button to="/contact" variant="outline">
              Visit our facility
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ============================================================== process */
const STEPS = [
  { icon: ClipboardList, title: "Share your requirement", text: "Tell us about your site, expected users and budget — a photo of the space helps." },
  { icon: PencilRuler, title: "Free layout & quotation", text: "We recommend the right equipment, plan the layout and send a detailed quotation." },
  { icon: Factory, title: "Manufacturing & QC", text: "Fabricated in powder-coated steel and checked for weld strength and weather resistance." },
  { icon: Truck, title: "Delivery & installation", text: "Delivered to site and installed by our team — ready for daily public use." },
];

function Process() {
  return (
    <section className="bg-transparent py-16 lg:py-24">
      <Container>
        <SectionHeading
          center
          eyebrow="How it works"
          title="From first call to final installation"
          text="One team handles your project end to end — one point of contact, one standard of quality."
        />
        <ol className="relative mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          <span className="pointer-events-none absolute left-[12%] right-[12%] top-[52px] hidden border-t-2 border-dashed border-brand-200 lg:block" />
          {STEPS.map(({ icon: I, title, text }, idx) => (
            <Reveal key={title} delay={idx * 0.08}>
              <li className="relative h-full rounded-[24px] border border-line bg-surface p-6 transition-shadow hover:shadow-lift">
                <div className="flex items-center justify-between">
                  <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
                    <I className="h-6 w-6" />
                  </span>
                  <span className="text-[34px] font-extrabold leading-none text-ink/[0.07] tnum">0{idx + 1}</span>
                </div>
                <p className="mt-5 text-[16.5px] font-bold text-ink">{title}</p>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}

/* ================================================================ trust */
function Trust() {
  return (
    <section className="border-y border-line bg-soft py-12">
      <Container className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-ink">Certified &amp; registered</p>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {CERTS.map((c) => (
              <div key={c.title} className="rounded-2xl border border-line bg-surface p-4">
                <BadgeCheck className="h-6 w-6 text-brand-700" />
                <p className="mt-3 text-[14.5px] font-extrabold leading-tight text-ink">{c.title}</p>
                <p className="mt-1 text-[11.5px] leading-snug text-muted">{c.text}</p>
              </div>
            ))}
          </div>
        </div>
        <div>
          <p className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.14em] text-ink">
            <Globe2 className="h-4 w-4 text-brand-700" /> Exporting to
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {MARKETS.map((m) => (
              <span key={m} className="rounded-full border border-line bg-surface px-3.5 py-2 text-[13px] font-semibold text-ink">
                {m}
              </span>
            ))}
            <span className="rounded-full bg-deep px-3.5 py-2 text-[13px] font-semibold text-white">+ African countries</span>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ================================================================== cta */
function Cta() {
  const { setDrawer } = useStore();
  const rig = productBySlug("outdoor-double-lat-pulldown-machine");
  return (
    <section className="bg-transparent py-16 lg:py-20">
      <Container>
        <div className="relative overflow-hidden rounded-[32px] bg-deep px-6 py-12 sm:px-12 lg:px-16 lg:py-16">
          <span className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand/30 blur-3xl" />
          <span className="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-[#1a8fd8]/20 blur-3xl" />
          <div className="relative grid items-center gap-10 lg:grid-cols-[1.25fr_1fr]">
            <div>
              <p className="eyebrow flex items-center gap-2 !text-brand">
                <span className="inline-block h-[3px] w-5 rounded-full bg-brand" /> Start your project
              </p>
              <h2 className="mt-3 max-w-[18ch] text-[clamp(1.9rem,3.6vw,3rem)] font-extrabold leading-[1.08] !text-white">
                Planning a park, school or society project?
              </h2>
              <p className="mt-4 max-w-[52ch] text-[15.5px] leading-relaxed text-white/70">
                Share your site details and our team will recommend equipment, prepare a free layout and send a detailed
                quotation.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button size="lg" onClick={() => setDrawer(true)}>
                  Request a free quote <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
                <Button size="lg" variant="wa" external={waLink("Hello Athletic Trends, I am planning a project and would like a quotation.")}>
                  <WhatsAppIcon className="h-5 w-5" /> WhatsApp us
                </Button>
                <a href={CONTACT.phoneHref} className="ml-1 inline-flex items-center gap-2 text-[14.5px] font-bold text-white hover:text-brand">
                  <Phone className="h-4 w-4" /> <span className="tnum">{CONTACT.phoneDisplay}</span>
                </a>
              </div>
            </div>
            <div className="relative mx-auto aspect-square w-full max-w-[400px]">
              <span className="absolute inset-[8%] rounded-full bg-white/[0.06] ring-1 ring-white/10" />
              {rig && <img src={rig.image} alt="" className="product-shadow floaty relative h-full w-full object-contain p-[8%]" />}
              <span className="absolute left-0 top-[16%] rounded-full bg-surface px-3.5 py-2 text-[12.5px] font-bold text-ink shadow-card">
                ✓ Free site layout
              </span>
              <span className="absolute bottom-[14%] right-0 rounded-full bg-brand px-3.5 py-2 text-[12.5px] font-bold text-deep shadow-card">
                Pan-India installation
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <UspStrip />
      <Categories />
      <Featured />
      <Solutions />
      <About />
      <Process />
      <Trust />
      <Cta />
    </>
  );
}
