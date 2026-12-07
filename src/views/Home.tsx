import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { useReducedMotion } from "../lib/useReducedMotion";
import { gsap, prefersReducedMotion, revealInView } from "../lib/gsap";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  Phone,
  ShieldCheck,
  SwatchBook,
  Truck,
} from "lucide-react";
import {
  BANNERS,
  CATEGORIES,
  CERTS,
  CONTACT,
  MARKETS,
  PRODUCTS,
  SOLUTIONS,
  STATS,
  VALUES,
  productBySlug,
  waLink,
} from "../data/catalog";
import { useStoreActions } from "../lib/store";
import { ProductCard } from "../components/Commerce";
import { ProjectIcon } from "../components/ProjectIcon";
import { Button, Container, Reveal, SectionHeading, WhatsAppIcon } from "../components/ui";

const SLIDE_MS = 6500;

/* ================================================================= hero */
function HeroSlider() {
  const reduced = useReducedMotion();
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
        <div className="relative h-full isolate">
          {BANNERS.map((b, k) => (
            <Link
              key={b.img}
              href={b.to}
              aria-hidden={k !== i}
              tabIndex={k === i ? 0 : -1}
              draggable={false}
              data-active={k === i}
              className="hero-frame absolute inset-0 block overflow-hidden select-none"
            >
              <img
                src={b.img}
                alt={b.alt}
                draggable={false}
                loading="eager"
                decoding="async"
                fetchPriority={k === 0 ? "high" : "low"}
                className="hero-frame-image h-full w-full object-cover"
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
            </Link>
          ))}
        </div>
      </div>

      {(["prev", "next"] as const).map((d) => (
        <button
          key={d}
          onClick={() => go(i + (d === "next" ? 1 : -1))}
          aria-label={d === "next" ? "Next slide" : "Previous slide"}
          className={`absolute top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-surface/95 text-ink shadow-card transition-[opacity,background-color,color] duration-200 hover:bg-deep hover:text-white md:flex md:opacity-0 md:group-hover/slider:opacity-100 ${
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
            className={`relative h-2 overflow-hidden rounded-full transition-[width,background-color] duration-300 ${
              k === i ? "w-12 bg-ink/10" : "w-2 bg-ink/20 hover:bg-ink/40"
            }`}
          >
            {k === i && !reduced && (
              <span
                key={i}
                className="progress-run absolute inset-0 rounded-full bg-brand"
                style={{ animationDuration: `${SLIDE_MS}ms`, animationPlayState: paused ? "paused" : "running" }}
                onAnimationEnd={() => go(i + 1)}
              />
            )}
            {k === i && reduced && <span className="absolute inset-0 rounded-full bg-brand" />}
          </button>
        ))}
      </div>
    </div>
  );
}

function Hero() {
  const { setDrawer } = useStoreActions();
  const walker = productBySlug("outdoor-double-air-walker-surfboard-station");
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from("[data-hero-item]", {
        opacity: 0,
        y: 18,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
      gsap.to("[data-gsap-float]", {
        y: -8,
        duration: 2.6,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="bg-transparent pb-10 pt-5 lg:pt-7">
      <Container>
        <div className="grid gap-4 lg:gap-5 xl:grid-cols-[minmax(0,1fr)_350px]">
          <div data-hero-item>
            <HeroSlider />
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:gap-5 xl:grid-cols-1 xl:grid-rows-2 xl:pb-6">
            <Link
              href={"/shop?cat=outdoor-gym"}
              data-hero-item
              className="group relative flex min-h-[200px] overflow-hidden rounded-[26px] bg-mint p-6 transition-shadow hover:shadow-lift"
            >
              <div className="relative z-10 flex max-w-[58%] flex-col">
                <span className="w-fit rounded-full bg-surface px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-[#286343]">
                  Bestselling
                </span>
                <h3 className="mt-3 text-[21px] font-extrabold leading-[1.15]">Outdoor Gym Equipment</h3>
                <p className="mt-1.5 text-[13px] font-medium text-ink/65">{PRODUCTS.filter(p => p.category === "outdoor-gym").length} commercial-grade stations</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[13.5px] font-bold text-ink">
                  Shop now
                  <ArrowRight className="h-4 w-4 text-brand-700 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
              {walker && (
                <img
                  src={walker.image}
                  alt=""
                  decoding="async"
                  data-gsap-float
                  className="absolute -right-4 bottom-2 h-[88%] w-auto max-w-[58%] object-contain"
                />
              )}
            </Link>

            <div data-hero-item className="relative flex min-h-[200px] flex-col overflow-hidden rounded-[26px] bg-deep p-6 text-white">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full"
                style={{ background: "radial-gradient(circle, rgba(222,185,121,0.34) 0%, rgba(222,185,121,0) 70%)" }}
              />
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

/* ============================================================== USP strip */

const USPS = [
  {
    icon: ShieldCheck,
    title: "Weatherproof steel",
    text: "Powder-coated for outdoor use",
  },
  {
    icon: Truck,
    title: "Pan-India installation",
    text: "Site planning and on-site assembly",
  },
  {
    icon: BadgeCheck,
    title: "Certified quality",
    text: "ISO 14001 · DIN 79000",
  },
  {
    icon: SwatchBook,
    title: "Custom colours",
    text: "Finishes chosen for your project",
  },
];

function UspStrip() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      revealInView("[data-usp-item]", el, { y: 14, duration: 0.5, stagger: 0.06 });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} aria-label="Equipment and service benefits" className="bg-transparent pb-6">
      <Container>
        <ul className="grid grid-cols-2 gap-x-5 border-y border-line/90 sm:gap-x-8 lg:grid-cols-4 lg:gap-x-0">
          {USPS.map(({ icon: Icon, title, text }) => (
            <li
              key={title}
              data-usp-item
              className="flex min-w-0 flex-col items-start gap-2.5 py-4 nth-[n+3]:border-t nth-[n+3]:border-line/80 sm:flex-row sm:gap-4 sm:py-5 lg:border-l lg:border-line/80 lg:px-5 lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0 lg:nth-[n+3]:border-t-0 xl:px-6"
            >
              <Icon aria-hidden="true" strokeWidth={1.5} className="size-6 shrink-0 text-brand-700 sm:mt-0.5" />
              <div className="min-w-0">
                <p className="text-[15.5px] font-bold leading-snug text-ink">{title}</p>
                <p className="mt-1 text-[13.5px] leading-snug text-muted">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/* =========================================================== categories */
function Categories() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = gridRef.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      revealInView("[data-cat-card]", el, { y: 18, scale: 0.98, duration: 0.52, stagger: 0.03 });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section className="bg-transparent py-16 lg:py-20">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Shop by category"
            title="Everything for play, fitness & parks"
            text="Explore our wide range of high-quality playground, fitness and recreational equipment."
            link={{ label: "View all products", to: "/shop" }}
          />
        </Reveal>
        <div ref={gridRef} className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
          {CATEGORIES.map((c) => (
            <div key={c.slug} data-cat-card>
              <Link href={`/shop?cat=${c.slug}`} className="group relative block" aria-label={c.name}>
                <div className="r-tile overflow-hidden bg-surface ring-1 ring-black/[0.03] transition-[transform,box-shadow] duration-200 group-hover:-translate-y-1 group-hover:shadow-lift">
                  <img
                    src={c.tile}
                    alt={c.name}
                    loading="lazy"
                    decoding="async"
                    width={720}
                    height={468}
                    className="block h-auto w-full transition-transform duration-300 group-hover:scale-[1.035]"
                  />
                </div>
                <span className="absolute right-[6%] top-[9%] flex h-8 w-8 scale-75 items-center justify-center rounded-full bg-surface text-ink opacity-0 shadow-card transition-[transform,opacity] duration-200 group-hover:scale-100 group-hover:opacity-100">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
            </div>
          ))}
          <div data-cat-card className="col-span-2 md:col-span-1">
            <Link
              href={"/contact"}
              className="r-tile group relative flex h-full min-h-[150px] flex-col justify-between overflow-hidden bg-deep p-5 text-white transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-lift md:aspect-[720/468] md:min-h-0"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-10 -right-10 h-32 w-32 rounded-full"
                style={{ background: "radial-gradient(circle, rgba(222,185,121,0.38) 0%, rgba(222,185,121,0) 70%)" }}
              />
              <span className="relative text-[11px] font-bold uppercase tracking-[0.14em] text-brand">Custom build</span>
              <span className="relative">
                <span className="block text-[17px] font-extrabold leading-tight">Need something bespoke?</span>
                <span className="mt-1.5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-white/75 group-hover:text-white">
                  Talk to our team <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </span>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ============================================================ featured */
const featuredCategories = CATEGORIES.map((category) => ({
  ...category,
  products: PRODUCTS.filter((product) => product.category === category.slug),
}));

const featuredProducts = [0, 1]
  .flatMap((index) => featuredCategories.flatMap(({ products }) => products.slice(index, index + 1)))
  .slice(0, 8);

function Featured() {
  const [tab, setTab] = useState("all");
  const gridRef = useRef<HTMLDivElement>(null);
  const firstRun = useRef(true);
  const list = tab === "all"
    ? featuredProducts
    : featuredCategories.find(({ slug }) => slug === tab)?.products.slice(0, 8) ?? [];

  useEffect(() => {
    const el = gridRef.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const cards = el.querySelectorAll("[data-featured-card]");
      if (!cards.length) return;
      if (firstRun.current) {
        firstRun.current = false;
        revealInView(cards, el, { y: 18, scale: 0.98, duration: 0.5, stagger: 0.04 });
      } else {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 14, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.36,
            stagger: 0.035,
            ease: "power2.out",
            clearProps: "transform,opacity",
          }
        );
      }
    }, el);
    return () => ctx.revert();
  }, [tab]);

  return (
    <section className="bg-soft py-16 lg:py-20">
      <Container>
        <div className="flex flex-col gap-7">
          <Reveal>
            <SectionHeading
              eyebrow="Featured products"
              title="Playground, fitness and park equipment"
            />
          </Reveal>
          <div className="no-scrollbar -mx-4 flex gap-1.5 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
            {[{ slug: "all", short: "All", productCount: PRODUCTS.length }, ...featuredCategories].map(({ slug, short, productCount }) => (
              <button
                key={slug}
                type="button"
                onClick={() => setTab(slug)}
                aria-pressed={tab === slug}
                className={`h-10 shrink-0 rounded-full px-4 text-[13.5px] font-bold transition-colors ${
                  tab === slug ? "bg-deep text-white" : "bg-surface text-body hover:text-ink"
                }`}
              >
                {short}
                <span className={`ml-1.5 text-[11.5px] tnum ${tab === slug ? "text-white/60" : "text-muted"}`}>
                  {productCount}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div ref={gridRef} className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {list.map((p) => (
            <div key={p.slug} data-featured-card className="h-full">
              <ProductCard p={p} />
            </div>
          ))}
        </div>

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
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = gridRef.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      revealInView("[data-sol-card]", el, { y: 20, duration: 0.55, stagger: 0.07 });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section aria-labelledby="outdoor-solutions-title" className="bg-transparent py-16 lg:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Solutions"
            title="Designed for every outdoor space"
            titleId="outdoor-solutions-title"
            text="From municipal parks to school campuses, we plan, manufacture and install complete play and fitness zones."
            link={{ label: "Explore solutions", to: "/solutions/parks" }}
          />
        </Reveal>
        <div ref={gridRef} className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SOLUTIONS.map((s) => (
            <div key={s.slug} data-sol-card>
              <Link
                href={`/solutions/${s.slug}`}
                className="group relative block aspect-[4/5] overflow-hidden rounded-[26px] bg-soft"
              >
                <img
                  src={s.image}
                  alt=""
                  width={880}
                  height={660}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep/90 via-deep/25 to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-surface/95 px-3 py-1.5 text-[12px] font-bold text-ink">
                  {s.label}
                </span>
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <h3 className="text-[19px] font-bold leading-snug !text-white">{s.title}</h3>
                  <span className="mt-4 inline-flex items-center gap-2 text-[13px] font-bold text-white">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent motion-safe:transition-transform motion-safe:group-hover:translate-x-1">
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </span>
                    Explore
                  </span>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ================================================================ about */
function About() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      revealInView("[data-about-value]", "[data-about-values]", { y: 14, duration: 0.48, stagger: 0.05 });
      revealInView("[data-about-stat]", "[data-about-stats]", { y: 14, scale: 0.97, duration: 0.48, stagger: 0.05 });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} aria-labelledby="about-athletic-trends" className="bg-canvas py-16 lg:py-24">
      <Container>
        <div className="grid items-start gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:gap-14 xl:gap-20">
          <Reveal className="lg:h-full">
            <figure className="relative isolate aspect-[5/4] overflow-hidden rounded-[28px] bg-deep sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[435px]">
              <img
                src="/at/sol-parks.webp"
                alt="People using outdoor fitness equipment in a public park"
                width={1200}
                height={800}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </figure>
          </Reveal>

          <div className="lg:py-4">
            <SectionHeading
              eyebrow="About Athletic Trends"
              title="Outdoor equipment built for everyday use"
              titleId="about-athletic-trends"
              text="We manufacture outdoor gym and playground equipment for parks, schools and residential communities across India. Our team works directly with municipalities, builders and institutions from design through installation."
            />
            <dl data-about-values className="mt-7 grid gap-x-7 sm:grid-cols-2">
              {VALUES.map(({ title, text }) => (
                <div key={title} data-about-value className="border-t border-line py-4">
                  <dt className="flex items-center gap-2.5 text-[15.5px] font-bold text-ink">
                    <span aria-hidden="true" className="h-px w-4 shrink-0 bg-brand-600" />
                    {title}
                  </dt>
                  <dd className="mt-1.5 text-[13.5px] leading-relaxed text-muted">{text}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-4 flex flex-wrap gap-3">
              <Button to="/about" variant="dark">
                More about us <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Button>
              <Button to="/contact" variant="outline">
                Visit our facility
              </Button>
            </div>
          </div>
        </div>

        <dl data-about-stats className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-[24px] bg-brand/25 lg:mt-8 lg:grid-cols-4">
          {STATS.map(({ value, label }) => (
            <div key={label} data-about-stat className="flex flex-col bg-deep px-5 py-5 sm:px-7 lg:px-8 lg:py-6">
              <dt className="order-2 mt-1.5 text-[13.5px] leading-snug text-surface/85">{label}</dt>
              <dd className="order-1 text-[26px] font-extrabold leading-none text-brand tnum">{value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}

/* ============================================================== process */
const STEPS = [
  { icon: "requirements", title: "Share your requirement", text: "Tell us about your site, expected users and budget — a photo of the space helps." },
  { icon: "layout", title: "Free layout & quotation", text: "We recommend the right equipment, plan the layout and send a detailed quotation." },
  { icon: "manufacturing", title: "Manufacturing & QC", text: "Fabricated in powder-coated steel and checked for weld strength and weather resistance." },
  { icon: "installation", title: "Delivery & installation", text: "Delivered to site and installed by our team — ready for daily public use." },
] as const;

function moveProjectGlass(event: PointerEvent<HTMLLIElement>) {
  if (event.pointerType !== "mouse" || prefersReducedMotion()) return;
  const surface = event.currentTarget;
  const bounds = surface.getBoundingClientRect();
  surface.style.setProperty("--glass-x", `${event.clientX - bounds.left}px`);
  surface.style.setProperty("--glass-y", `${event.clientY - bounds.top}px`);
}

function Process() {
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = listRef.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const alreadyVisible = el.getBoundingClientRect().top <= window.innerHeight * 0.96;
      const tl = gsap.timeline(
        alreadyVisible
          ? undefined
          : {
              scrollTrigger: {
                trigger: el,
                start: "top 96%",
                once: true,
                fastScrollEnd: true,
                invalidateOnRefresh: true,
              },
            }
      );
      tl.from("[data-process-step]", {
        opacity: 0,
        y: 20,
        duration: 0.5,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section aria-labelledby="project-roadmap-title" className="bg-soft pt-16 lg:pt-24">
      <Container>
        <div className="grid gap-5 lg:grid-cols-[0.95fr_1.05fr] lg:gap-8">
          <div className="relative isolate flex min-h-[470px] flex-col items-start overflow-hidden rounded-[28px] bg-deep p-7 shadow-card sm:p-10 lg:min-h-[545px] lg:p-12">
            <img src="/at/project-roadmap.webp" alt="" loading="lazy" decoding="async" width={1122} height={1402} className="absolute inset-0 -z-20 h-full w-full object-cover object-[center_72%]" />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-b from-deep/95 via-deep/45 to-transparent" />
            <div className="max-w-[26rem]">
              <SectionHeading
                dark
                eyebrow="How it works"
                title="From first call to final installation"
                titleId="project-roadmap-title"
                text="One team handles your project end to end, from planning the layout to installing the equipment."
              />
            </div>
            <Link href="/contact" className="mt-6 inline-flex items-center gap-3 rounded-full bg-surface px-5 py-3 text-[13.5px] font-bold text-ink hover:bg-brand-50">
              Discuss your project <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
          <ol ref={listRef} className="grid gap-3 sm:grid-cols-2 lg:gap-4">
            {STEPS.map(({ icon, title, text }, index) => {
              const finalStep = index === STEPS.length - 1;
              return (
                <li
                  key={title}
                  data-process-step
                  onPointerMove={moveProjectGlass}
                  className={`project-glass relative isolate flex min-h-[200px] flex-col overflow-hidden rounded-[24px] border p-5 shadow-card sm:p-6 ${
                    finalStep
                      ? "project-glass-dark border-brand-800 bg-deep bg-linear-to-br from-ink to-deep text-surface"
                      : "border-line bg-surface text-ink"
                  }`}
                >
                  <div className="mb-6 flex items-start justify-between gap-3 lg:mb-9">
                    <span className={`grid size-13 place-items-center rounded-2xl border ${
                      finalStep ? "border-brand/25 bg-brand/10 text-brand" : "border-brand-100 bg-brand-50 text-brand-800"
                    }`}>
                      <ProjectIcon name={icon} className="size-8" />
                    </span>
                    <span aria-hidden="true" className={`text-[24px] font-extrabold leading-none tracking-tight tnum ${
                      finalStep ? "text-brand" : "text-brand-700"
                    }`}>0{index + 1}</span>
                  </div>
                  <div className={`mt-auto border-t pt-3.5 ${finalStep ? "border-surface/20" : "border-line/75"}`}>
                    <h3 className={`text-[15.5px] font-bold leading-snug ${finalStep ? "text-surface" : "text-ink"}`}>{title}</h3>
                    <p className={`mt-1.5 text-[13.5px] leading-relaxed ${finalStep ? "text-surface/80" : "text-muted"}`}>{text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}

/* ================================================================ trust */
function Trust() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      revealInView("[data-trust-cert]", el, { y: 14, duration: 0.48, stagger: 0.05 });
      revealInView("[data-trust-pill]", el, { y: 8, scale: 0.95, duration: 0.38, stagger: 0.025, ease: "power2.out" });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="border-b border-line bg-soft pb-16 pt-5 lg:pb-24 lg:pt-6">
      <Container>
        <div className="grid gap-5 lg:grid-cols-[0.95fr_1.05fr] lg:gap-8">
          <div className="rounded-[28px] border border-line bg-surface p-6 shadow-card sm:p-8 lg:p-9">
            <h2 className="flex min-h-10 items-center text-[24px] font-extrabold tracking-tight text-ink">Certified &amp; registered</h2>
            <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {CERTS.map(({ title, text }) => (
                <li key={title} data-trust-cert onPointerMove={moveProjectGlass} className="project-glass flex items-start gap-3 rounded-xl border border-line/80 bg-brand-50/35 p-3.5">
                  <ProjectIcon name="credential" className="h-6 w-6 shrink-0 text-brand-700" />
                  <div>
                    <p className="text-[15.5px] font-bold leading-snug text-ink">{title}</p>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-muted">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative isolate overflow-hidden rounded-[28px] border border-brand-800 bg-deep bg-linear-to-br from-ink to-deep p-6 text-surface shadow-card sm:p-8 lg:p-9">
            <ProjectIcon name="exports" className="pointer-events-none absolute -right-16 -top-20 -z-10 size-72 text-brand/[0.09]" />
            <h2 className="flex min-h-10 items-center gap-3 text-[24px] font-extrabold tracking-tight text-surface">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-brand/25 bg-brand/10 text-brand">
                <ProjectIcon name="exports" className="h-6 w-6" />
              </span>
              Exporting to
            </h2>
            <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {MARKETS.map((market) => (
                <li key={market} data-trust-pill onPointerMove={moveProjectGlass} className="project-glass project-glass-dark flex items-center gap-2.5 rounded-lg border border-surface/15 bg-deep/35 px-3 py-2 text-sm font-semibold text-surface">
                  <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-brand" />
                  {market}
                </li>
              ))}
              <li data-trust-pill onPointerMove={moveProjectGlass} className="project-glass project-glass-dark rounded-lg border border-brand/20 bg-brand/10 px-3 py-2 text-sm font-semibold text-brand sm:col-span-2">
                Additional African countries
              </li>
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ================================================================== cta */
function Cta() {
  const { setDrawer } = useStoreActions();
  const rig = productBySlug("outdoor-double-lat-pulldown-machine");
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      revealInView("[data-cta-box]", el, { y: 20, duration: 0.6, stagger: 0 });
      gsap.to("[data-gsap-cta-float]", {
        y: -9,
        duration: 2.8,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="bg-transparent py-16 lg:py-20">
      <Container>
        <div data-cta-box className="relative overflow-hidden rounded-[32px] bg-deep px-6 py-12 sm:px-12 lg:px-16 lg:py-16">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full"
            style={{ background: "radial-gradient(circle, rgba(222,185,121,0.28) 0%, rgba(222,185,121,0) 70%)" }}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full"
            style={{ background: "radial-gradient(circle, rgba(26,143,216,0.18) 0%, rgba(26,143,216,0) 70%)" }}
          />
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
              {rig && <img src={rig.image} alt="" loading="lazy" decoding="async" data-gsap-cta-float className="relative h-full w-full object-contain p-[8%]" />}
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
