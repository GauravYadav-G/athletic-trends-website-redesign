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
  MapPin,
  Phone,
  Plus,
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
import Clients from "../components/Clients";
import CompanyIntro from "../components/CompanyIntro";
import Showcase from "../components/Showcase";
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
      <div
        className="r-banner relative overflow-hidden bg-surface shadow-[0_36px_70px_-46px_rgba(38,29,25,0.55)] ring-1 ring-black/[0.06]"
        style={{ aspectRatio: "1600 / 784" }}
      >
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
                className="absolute hidden items-center gap-2 rounded-full bg-deep py-2.5 pl-5 pr-2.5 text-[13.5px] font-bold text-white shadow-[0_18px_34px_-14px_rgba(19,19,22,0.75)] ring-1 ring-white/10 transition-[background-color,transform] hover:-translate-y-0.5 hover:bg-accent md:inline-flex"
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
          className={`absolute top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-surface/80 text-ink shadow-[0_12px_26px_-14px_rgba(19,19,22,0.6)] ring-1 ring-black/[0.06] backdrop-blur transition-[background-color,color,transform] duration-200 hover:scale-105 hover:bg-deep hover:text-white md:flex ${
            d === "prev" ? "left-5" : "right-5"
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
              k === i ? "w-14 bg-ink/10" : "w-2 bg-ink/20 hover:bg-ink/40"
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
              className="group relative flex min-h-[200px] overflow-hidden rounded-[26px] bg-mint p-6 ring-1 ring-black/[0.05] transition-[box-shadow,transform] duration-300 ease-premium hover:-translate-y-0.5 hover:shadow-lift"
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
                  className="absolute -right-4 bottom-2 h-[88%] w-auto max-w-[58%] object-contain drop-shadow-[0_18px_24px_rgba(38,29,25,0.22)]"
                />
              )}
            </Link>

            <div
              data-hero-item
              className="relative flex min-h-[200px] flex-col overflow-hidden rounded-[26px] bg-deep p-6 text-white ring-1 ring-white/10 shadow-[0_26px_50px_-36px_rgba(38,29,25,0.9)]"
            >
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
    label: "Years of experience",
    value: "8+",
    text: "Manufacturing since 2018 in Ghaziabad.",
  },
  {
    label: "Export countries",
    value: "8+",
    text: "Parks and schools supplied across four continents.",
  },
  {
    label: "Product categories",
    value: "14",
    text: "Play, fitness, surfacing and site furniture.",
  },
  {
    label: "Certified",
    value: "ISO 14001",
    text: "Tested welds and weather-resistant finishes.",
  },
];

function UspStrip() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      revealInView("[data-usp-item]", el, { y: 18, duration: 0.7, stagger: 0.06 });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} aria-label="Company facts" className="bg-transparent pb-6">
      <Container>
        <ul className="grid grid-cols-2 gap-x-5 border-y border-line/90 sm:gap-x-8 lg:grid-cols-4 lg:gap-x-0">
          {USPS.map(({ label, value, text }) => (
            <li
              key={label}
              data-usp-item
              className="flex min-w-0 flex-col gap-1.5 py-4 nth-[n+3]:border-t nth-[n+3]:border-line/80 sm:py-5 lg:border-l lg:border-line/80 lg:px-5 lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0 lg:nth-[n+3]:border-t-0 xl:px-6"
            >
              <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                <span aria-hidden="true" className="inline-block size-1.5 rounded-full bg-brand" />
                {label}
              </p>
              <p className="text-[clamp(1.5rem,2.2vw,1.9rem)] font-extrabold leading-[0.95] tracking-[-0.04em] text-ink tnum">
                {value}
              </p>
              <p className="max-w-[22ch] text-[12.5px] leading-[1.5] text-muted">{text}</p>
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
      revealInView("[data-cat-card]", el, { y: 22, scale: 0.97, duration: 0.72, stagger: 0.05 });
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
                <div className="r-tile overflow-hidden bg-surface ring-1 ring-black/[0.04] transition-[transform,box-shadow,--tw-ring-color] duration-200 group-hover:-translate-y-1 group-hover:shadow-lift group-hover:ring-brand/40">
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
                <span className="absolute right-[6%] top-[9%] flex h-8 w-8 scale-75 items-center justify-center rounded-full bg-deep text-brand opacity-0 shadow-card transition-[transform,opacity] duration-200 group-hover:scale-100 group-hover:opacity-100">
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

const FEATURED_SLUGS = [
  "multi-play-station-ati-mps-12",
  "multi-play-station-ati-mps-14",
  "multi-play-station-ati-mps-15",
  "multi-play-station-ati-mps-17",
  "multi-play-station-ati-mps-13",
  "multi-play-station-ati-mps-16",
  "multi-play-station-ati-mps-11",
  "multi-play-station-ati-mps-01",
];

const featuredProducts = (() => {
  const picked = FEATURED_SLUGS.map((slug) => PRODUCTS.find((p) => p.slug === slug)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p),
  );
  if (picked.length >= 8) return picked.slice(0, 8);
  const pickedSlugs = new Set(picked.map((p) => p.slug));
  const rest = PRODUCTS.filter((p) => !pickedSlugs.has(p.slug) && Boolean(p.photos?.length));
  return [...picked, ...rest].slice(0, 8);
})();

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
        revealInView(cards, el, { y: 22, scale: 0.97, duration: 0.72, stagger: 0.05 });
      } else {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 18, scale: 0.98 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.5,
            stagger: 0.04,
            ease: "expo.out",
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

/* ============================================================= lookbook */
const LOOKBOOK = (() => {
  const featured = PRODUCTS.find((p) => p.slug === "multi-play-station-ati-mps-12");
  const others = CATEGORIES.filter((c) => c.slug !== "outdoor-gym")
    .flatMap((c) => {
      const pick = PRODUCTS.find((p) => p.category === c.slug && Boolean(p.photos?.length));
      return pick ? [{ product: pick, label: c.short }] : [];
    })
    .slice(0, 2);
  return featured ? [{ product: featured, label: "Multi Play" }, ...others] : others;
})();

const LOOKBOOK_TINTS = ["bg-mint", "bg-peach", "bg-butter"];

function LookbookTile({
  item,
  tint,
  className = "",
}: {
  item: (typeof LOOKBOOK)[number];
  tint: string;
  className?: string;
}) {
  const { product, label } = item;
  return (
    <Link
      href={`/product/${product.slug}`}
      className={`group relative isolate flex flex-col overflow-hidden rounded-[26px] ${tint} ring-1 ring-black/[0.04] transition-shadow duration-300 hover:shadow-lift ${className}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 bottom-16 h-10 rounded-[50%] bg-ink/[0.07] blur-[12px]"
      />
      <div className="relative flex flex-1 items-center justify-center p-6 pb-3">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          decoding="async"
          className="max-h-[85%] w-auto max-w-full object-contain mix-blend-multiply transition-transform duration-500 ease-out motion-safe:group-hover:-translate-y-2 motion-safe:group-hover:scale-[1.05]"
        />
      </div>
      <div className="relative flex items-end justify-between gap-3 p-5 pt-2">
        <span className="min-w-0">
          <span className="block text-[9.5px] font-bold uppercase tracking-[0.16em] text-ink/45">{label}</span>
          <span className="mt-1 block truncate text-[14px] font-bold text-ink">{product.title}</span>
        </span>
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-surface/80 text-ink shadow-sm transition-[background-color,color,transform] duration-200 group-hover:bg-deep group-hover:text-brand">
          <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}

function Lookbook() {
  if (LOOKBOOK.length < 3) return null;

  return (
    <section aria-labelledby="lookbook-title" className="bg-transparent py-16 lg:py-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="eyebrow flex items-center gap-2">
              <span className="inline-block h-[3px] w-6 rounded-full bg-brand" />
              The collection
            </p>
            <h2
              id="lookbook-title"
              className="mt-4 max-w-[20ch] text-[clamp(1.8rem,3.4vw,2.6rem)] font-extrabold leading-[1.06] tracking-[-0.032em]"
            >
              Equipment built to look as good as it performs
            </h2>
          </div>
          <Link
            href="/shop"
            className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-line px-5 py-2.5 text-[13px] font-bold text-ink transition-colors hover:border-ink hover:bg-deep hover:text-white"
          >
            Browse the catalogue
            <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          <LookbookTile
            item={LOOKBOOK[0]}
            tint={LOOKBOOK_TINTS[0]}
            className="min-h-[320px] sm:col-span-2 lg:row-span-2 lg:min-h-[440px]"
          />

          <div className="relative isolate flex min-h-[200px] flex-col justify-between overflow-hidden rounded-[26px] bg-deep p-7 text-white sm:col-span-2 lg:col-span-2 lg:p-8">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-20 size-56 rounded-full"
              style={{ background: "radial-gradient(circle, rgba(222,185,121,0.22) 0%, rgba(222,185,121,0) 70%)" }}
            />
            <p className="eyebrow flex items-center gap-2 !text-brand">
              <span className="inline-block h-[3px] w-6 rounded-full bg-brand" />
              Made for public spaces
            </p>
            <p className="mt-4 max-w-[22ch] text-[clamp(1.25rem,1.9vw,1.6rem)] font-extrabold leading-[1.18] tracking-[-0.02em] !text-white">
              Powder-coated steel, rounded edges, colours that stay bright.
            </p>
            <Link
              href="/solutions/parks"
              className="group mt-6 inline-flex items-center gap-2 text-[12.5px] font-bold uppercase tracking-[0.14em] text-brand"
            >
              See park projects
              <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <LookbookTile item={LOOKBOOK[1]} tint={LOOKBOOK_TINTS[1]} className="min-h-[210px]" />
          <LookbookTile item={LOOKBOOK[2]} tint={LOOKBOOK_TINTS[2]} className="min-h-[210px]" />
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
      revealInView("[data-sol-card]", el, { y: 24, duration: 0.72, stagger: 0.08 });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section aria-labelledby="outdoor-solutions-title" className="bg-transparent py-16 lg:py-24">
      <Container>
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow flex items-center gap-2">
              <span className="inline-block h-[3px] w-5 rounded-full bg-brand" />
              Solutions
            </p>
            <h2
              id="outdoor-solutions-title"
              className="mt-3 text-[clamp(1.75rem,3.2vw,2.6rem)] font-extrabold leading-[1.1] tracking-[-0.025em]"
            >
              Designed for every outdoor space
            </h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-body">
              From municipal parks to school campuses, we plan, manufacture and install complete play and fitness zones.
            </p>
          </div>
          <Button to="/solutions/parks" variant="outline">
            Explore solutions
            <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Button>
        </div>

        <div ref={gridRef} className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SOLUTIONS.map((s) => (
            <div key={s.slug} data-sol-card>
              <Link
                href={`/solutions/${s.slug}`}
                className="group relative block aspect-[4/5] overflow-hidden rounded-[26px] bg-soft"
              >
                <img
                  src={`/at/solution-cartoon-${s.slug}.webp`}
                  alt=""
                  width={800}
                  height={1000}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep/90 via-deep/25 to-transparent" />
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
const ABOUT_SPECS = [
  { label: "Product categories", value: "14" },
  { label: "Export countries", value: "8+" },
  { label: "14001 certified", value: "ISO" },
];

function About() {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      revealInView("[data-about-value]", el, { y: 20, duration: 0.72, stagger: 0.06 });
      revealInView("[data-about-stat]", "[data-about-spec]", { y: 16, duration: 0.6, stagger: 0.05 });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section aria-labelledby="about-athletic-trends" className="bg-canvas py-16 lg:py-28">
      <Container>
        <div ref={wrapRef}>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line/80 pb-3 text-[10.5px] font-bold uppercase tracking-[0.18em] text-muted">
            <span className="text-brand-700">About Athletic Trends</span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin aria-hidden="true" className="h-3.5 w-3.5" />
              Ghaziabad, India — Est. 2018
            </span>
          </div>

          <div className="mt-10 grid gap-7 lg:grid-cols-[1.22fr_0.78fr] lg:items-end lg:gap-16">
            <div>
              <h2
                id="about-athletic-trends"
                className="max-w-[16ch] text-[clamp(2.1rem,4.8vw,3.7rem)] font-extrabold leading-[1.02] tracking-[-0.038em]"
              >
                Outdoor equipment built for <span className="text-brand-700">everyday use</span>
              </h2>
            </div>
            <div className="lg:pb-1.5">
              <p className="max-w-[46ch] text-[14.5px] leading-[1.75] text-body">
                We manufacture outdoor gym and playground equipment for parks, schools and residential communities across
                India. Our team works directly with municipalities, builders and institutions from design through
                installation.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button to="/about" variant="dark">
                  More about us
                  <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
                <Button to="/contact" variant="outline">
                  Visit our facility
                </Button>
              </div>
            </div>
          </div>

          <div className="mt-12 grid gap-3 lg:grid-cols-12 lg:gap-4">
            <div className="group relative overflow-hidden rounded-[28px] bg-deep lg:col-span-7">
              <img
                src="/at/about-community-park.jpg"
                alt="A woman on an outdoor air walker in a tree-lined park, with a play tower and shoulder wheels behind"
                width={1248}
                height={832}
                loading="lazy"
                decoding="async"
                className="h-full min-h-[280px] w-full object-cover transition-transform duration-[1.2s] ease-out motion-safe:group-hover:scale-[1.03]"
              />
              <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-deep/60 via-transparent to-transparent" />
              <div className="absolute inset-x-5 bottom-5 flex flex-wrap items-end justify-between gap-3">
                <p className="max-w-[22ch] text-[13px] font-semibold leading-snug text-white/90">
                  Public parks, school campuses and residential amenities
                </p>
                <span className="rounded-full border border-white/25 bg-white/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
                  In use daily
                </span>
              </div>
            </div>

            <aside
              data-about-spec
              className="flex flex-col justify-between rounded-[28px] bg-deep p-7 text-surface sm:p-9 lg:col-span-5"
            >
              <div>
                <p className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-brand/80">Manufacturing since</p>
                <p className="mt-4 text-[clamp(3.4rem,6.5vw,4.6rem)] font-extrabold leading-[0.82] tracking-[-0.05em] text-brand tnum">
                  2018
                </p>
                <p className="mt-4 text-[13px] leading-relaxed text-surface/55">Ghaziabad, Uttar Pradesh · India</p>
              </div>
              <dl className="mt-8 border-t border-white/12">
                {ABOUT_SPECS.map((spec) => (
                  <div
                    key={spec.label}
                    data-about-stat
                    className="flex items-baseline justify-between gap-4 border-b border-white/12 py-3.5"
                  >
                    <dt className="text-[11px] font-bold uppercase tracking-[0.13em] text-surface/50">{spec.label}</dt>
                    <dd className="text-[17px] font-extrabold text-surface tnum">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>

          <div className="mt-14 lg:mt-20">
            <div className="flex items-end justify-between gap-4 pb-4">
              <p className="eyebrow">What we stand for</p>
              <p className="hidden text-[10.5px] font-bold uppercase tracking-[0.18em] text-muted sm:block">01 — 04</p>
            </div>
            <dl className="grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
              {VALUES.map((v) => (
                <div
                  key={v.n}
                  data-about-value
                  className="group border-t border-line pt-5 transition-colors duration-200 hover:border-brand-600"
                >
                  <span className="text-[11px] font-bold tracking-[0.18em] text-brand-600 tnum">{v.n}</span>
                  <dt className="mt-3 text-[17px] font-bold leading-snug text-ink">{v.title}</dt>
                  <dd className="mt-2 text-[13.5px] leading-relaxed text-muted">{v.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ============================================================== process */
const STEPS = [
  {
    title: "Share your requirement",
    text: "Tell us about your site, expected users and budget — a photo of the space helps.",
    icon: (
      <>
        <path d="M6 8h18v13H13l-7 5V8Z" fill="currentColor" fillOpacity=".12" />
        <path d="M27 11h3v14h-4l-4 4v-4h-5M10 12h10m-10 5h7" />
      </>
    ),
  },
  {
    title: "Free layout & quotation",
    text: "We recommend the right equipment, plan the layout and send a detailed quotation.",
    icon: (
      <>
        <path d="M5 7h19v19H5z" fill="currentColor" fillOpacity=".10" />
        <path d="M5 16h8v10m0-14V7m4 5h7m-7 8h3" />
        <path d="M23 29 30 22l-3-3-7 7-1 4 4-1Z" fill="currentColor" fillOpacity=".2" />
      </>
    ),
  },
  {
    title: "Manufacturing & QC",
    text: "Fabricated in powder-coated steel and checked for weld strength and weather resistance.",
    icon: (
      <>
        <path d="M4 28V14l8 4v-6l8 4V9h6l2 19H4Z" fill="currentColor" fillOpacity=".12" />
        <path d="M9 23h2m4 0h2m4 0h2M20 6h6" />
      </>
    ),
  },
  {
    title: "Delivery & installation",
    text: "Delivered to site and installed by our team — ready for daily public use.",
    icon: (
      <>
        <path d="M4 7h16v17H4z" fill="currentColor" fillOpacity=".12" />
        <path d="M20 13h6l4 5v6h-3m-7 0h2m1-7h5M8 12h8m-8 4h5" />
        <circle cx="10" cy="25" r="3" fill="var(--color-brand-50)" />
        <circle cx="25" cy="25" r="3" fill="var(--color-brand-50)" />
      </>
    ),
  },
];

function Process() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      revealInView("[data-process-step]", el, { y: 26, duration: 0.72, stagger: 0.1 });
      if (lineRef.current && listRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: listRef.current,
              start: "top 75%",
              end: "bottom 75%",
              scrub: true,
            },
          },
        );
      }
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section
      aria-labelledby="project-roadmap-title"
      className="relative isolate overflow-hidden bg-deep py-16 text-surface lg:py-28"
    >
      <img
        src="/at/project-roadmap.webp"
        alt=""
        loading="lazy"
        decoding="async"
        width={1122}
        height={1402}
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[center_65%] opacity-[0.22]"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-deep via-deep/92 to-deep" />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-1/4 -z-10 size-[34rem] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(222,185,121,0.14) 0%, rgba(222,185,121,0) 70%)" }}
      />

      <Container>
        <div ref={wrapRef} className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow flex items-center gap-2 !text-brand">
              <span className="inline-block h-[3px] w-6 rounded-full bg-brand" />
              How it works
            </p>
            <h2
              id="project-roadmap-title"
              className="mt-5 max-w-[14ch] text-[clamp(2rem,3.6vw,3.05rem)] font-extrabold leading-[1.04] tracking-[-0.035em] !text-white"
            >
              From first call to final installation
            </h2>
            <p className="mt-5 max-w-[38ch] text-[14.5px] leading-relaxed text-white/55">
              One team handles your project end to end, from planning the layout to installing the equipment.
            </p>
            <Link
              href="/contact"
              className="group mt-8 inline-flex items-center gap-3 rounded-full border border-white/25 px-5 py-3 text-[13.5px] font-bold text-white transition-colors hover:border-brand hover:bg-brand hover:text-deep"
            >
              Discuss your project
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          <ol ref={listRef} className="relative pl-6 sm:pl-8">
            <span aria-hidden="true" className="absolute bottom-7 left-0 top-7 w-[2px] rounded-full bg-white/15" />
            <span
              ref={lineRef}
              aria-hidden="true"
              className="absolute bottom-7 left-0 top-7 w-[2px] origin-top rounded-full bg-brand"
              style={{ transform: "scaleY(0)" }}
            />
            {STEPS.map((step, index) => (
              <li key={step.title} data-process-step className="group border-b border-white/12 first:border-t">
                <div className="flex items-start gap-5 py-7 sm:gap-8">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-[clamp(1.9rem,3.2vw,2.6rem)] font-extrabold leading-none tracking-[-0.03em] text-transparent transition-colors duration-200 group-hover:text-brand tnum"
                    style={{ WebkitTextStroke: "1px rgba(222,185,121,0.45)" }}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[17px] font-bold leading-snug !text-white sm:text-[18px]">{step.title}</h3>
                    <p className="mt-2 max-w-[46ch] text-[13.5px] leading-relaxed text-white/55">{step.text}</p>
                  </div>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 32 32"
                    className="mt-1 hidden size-7 shrink-0 text-brand/40 transition-colors group-hover:text-brand sm:block"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.55"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {step.icon}
                  </svg>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}

/* ================================================================ trust */
function Trust() {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      revealInView("[data-trust-cert]", el, { y: 20, duration: 0.7, stagger: 0.06 });
      revealInView("[data-trust-pill]", el, { y: 12, duration: 0.55, stagger: 0.035 });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section aria-labelledby="trust-title" className="bg-canvas py-16 lg:py-28">
      <Container>
        <div ref={wrapRef}>
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16">
            <div>
              <p className="eyebrow flex items-center gap-2">
                <span className="inline-block h-[3px] w-6 rounded-full bg-brand" />
                Compliance
              </p>
              <h2
                id="trust-title"
                className="mt-5 max-w-[18ch] text-[clamp(2rem,3.7vw,2.95rem)] font-extrabold leading-[1.04] tracking-[-0.035em]"
              >
                Certified &amp; registered
              </h2>
            </div>
            <div className="flex items-start gap-4 lg:justify-self-end lg:pb-1.5">
              <span className="hidden shrink-0 place-items-center rounded-2xl border border-brand-100 bg-brand-50 p-3 text-brand-800 sm:grid">
                <BadgeCheck aria-hidden="true" className="size-6" />
              </span>
              <p className="max-w-[38ch] text-[14px] leading-[1.7] text-body">
                Manufacturing standards, government registration and export licensing — evidenced for every project
                order.
              </p>
            </div>
          </div>

          <ul className="mt-10 grid border-t border-line sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-line">
            {CERTS.map((cert, index) => (
              <li
                key={cert.title}
                data-trust-cert
                className="project-glass group border-b border-line py-6 sm:[&:nth-child(-n+2)]:border-b lg:border-b-0 lg:px-7 lg:first:pl-0 lg:last:pr-0"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[10.5px] font-bold tracking-[0.2em] text-brand-600 tnum">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 32 32"
                    className="size-5 shrink-0 text-brand-700/60 transition-colors group-hover:text-brand-800"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.55"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M10 20 8 30l8-4 8 4-2-10" fill="currentColor" fillOpacity=".12" />
                    <path
                      d="m16 3 3 2 4 .3 1.2 3.5L27 12l-2 3-1 4-4 .8-4 2.2-3.8-2.2L8 19l-1-4-2-3 2.8-3.2L9 5.3l4-.3 3-2Z"
                      fill="var(--color-surface)"
                    />
                    <path d="m12 12 2.5 2.5L20 9" />
                  </svg>
                </div>
                <p className="mt-4 text-[19px] font-extrabold leading-tight tracking-[-0.02em] text-ink">{cert.title}</p>
                <p className="mt-2 max-w-[28ch] text-[13px] leading-relaxed text-muted">{cert.text}</p>
              </li>
            ))}
          </ul>

          <div className="relative isolate mt-14 overflow-hidden rounded-[30px] border border-brand-800 bg-deep bg-gradient-to-br from-ink to-deep p-7 text-surface sm:p-10 lg:p-12">
            <svg
              aria-hidden="true"
              viewBox="0 0 32 32"
              className="pointer-events-none absolute -right-20 -top-28 -z-10 size-[22rem] text-brand/[0.07]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.55"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="16" cy="16" r="11" fill="currentColor" fillOpacity=".10" />
              <ellipse cx="16" cy="16" rx="4.5" ry="11" />
              <path d="M5 16h22M8 9.5c4 2.5 12 2.5 16 0m-16 13c4-2.5 12-2.5 16 0" />
              <circle cx="20.5" cy="16" r="1.7" fill="currentColor" stroke="none" />
            </svg>

            <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
              <div>
                <p className="eyebrow flex items-center gap-2 !text-brand">
                  <span className="inline-block h-[3px] w-6 rounded-full bg-brand" />
                  Exporting to
                </p>
                <p className="mt-6 text-[clamp(3rem,6vw,4.4rem)] font-extrabold leading-[0.82] tracking-[-0.05em] text-brand tnum">
                  8+
                </p>
                <p className="mt-3 text-[10.5px] font-bold uppercase tracking-[0.18em] text-surface/45">
                  Countries &amp; regions served
                </p>
                <p className="mt-6 max-w-[34ch] text-[13.5px] leading-relaxed text-surface/55">
                  Parks, schools and residential societies fitted with our equipment across four continents.
                </p>
              </div>

              <ol className="grid sm:grid-cols-2 sm:gap-x-10">
                {MARKETS.map((market, index) => (
                  <li
                    key={market}
                    data-trust-pill
                    className="project-glass project-glass-dark group flex items-baseline gap-3 border-t border-surface/12 py-3 text-[14px] font-semibold text-surface/80 transition-colors hover:text-white"
                  >
                    <span className="text-[10.5px] font-bold tracking-[0.14em] text-brand/60 tnum">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {market}
                  </li>
                ))}
                <li
                  data-trust-pill
                  className="project-glass project-glass-dark border-t border-brand/25 py-3 text-[14px] font-semibold text-brand sm:col-span-2"
                >
                  Additional African countries
                </li>
              </ol>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ==================================================================== faq */
const FAQS = [
  {
    q: "What kind of outdoor equipment do you manufacture?",
    a: "Outdoor gym stations, multi-play and playground units, climbing walls, swings, safety surfacing, benches and dustbins — manufactured at our own facility in Ghaziabad.",
  },
  {
    q: "Can you plan the layout for our space?",
    a: "Yes. Share your site dimensions, the number and age of users, and a photo of the space. We recommend the right equipment, plan the layout and send a detailed quotation.",
  },
  {
    q: "Do you supply and install outside your city?",
    a: "We supply and install across India, and export to buyers in the United States, UAE, Saudi Arabia, Canada, Nepal, Singapore, Indonesia, South Africa and beyond.",
  },
  {
    q: "What materials and finishes do you use?",
    a: "Powder-coated steel built for sun and rain, with rounded edges and non-slip surfaces. Units are checked for weld strength and weather resistance before dispatch.",
  },
  {
    q: "Do you handle flooring and site furniture too?",
    a: "Yes — safety surfacing, benches and dustbins can be included in the same layout, so the zone is delivered complete rather than in parts.",
  },
  {
    q: "How do I get pricing?",
    a: "Pricing is quoted per project rather than listed online, because it depends on the equipment mix, quantities and site. Add items to your quote list or send your requirement and we will respond with a detailed quotation.",
  },
];

function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section aria-labelledby="faq-title" className="bg-canvas py-16 lg:py-24">
      <Container>
        <div className="grid gap-9 lg:grid-cols-[0.38fr_0.62fr] lg:items-start lg:gap-16">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <p className="eyebrow flex items-center gap-2 !text-brand-700">
                <span className="inline-block h-[3px] w-6 rounded-full bg-brand" />
                Questions
              </p>
              <h2
                id="faq-title"
                className="mt-4 text-[clamp(1.75rem,3.4vw,2.6rem)] font-extrabold leading-[1.06] tracking-[-0.035em]"
              >
                Answers before you commit.
              </h2>
              <p className="mt-4 max-w-[34ch] text-[13.5px] leading-[1.75] text-muted">
                The things buyers ask us most, before a layout is drawn.
              </p>
              <Button to="/contact" variant="outline" className="mt-6">
                Ask something else
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </Button>
            </Reveal>
          </div>

          <dl className="border-t border-line/70">
            {FAQS.map((item, index) => {
              const isOpen = open === index;
              const panelId = `home-faq-${index}`;
              return (
                <div key={item.q} className="border-b border-line/70">
                  <dt>
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpen(isOpen ? null : index)}
                        className="group flex w-full items-start justify-between gap-6 py-5 text-left"
                      >
                        <span className="flex min-w-0 items-baseline gap-4">
                          <span className="shrink-0 text-[10.5px] font-bold tracking-[0.16em] text-brand-600 tnum">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span
                            className={`text-[14.5px] font-bold leading-snug tracking-[-0.01em] transition-colors duration-200 ease-premium ${
                              isOpen ? "text-brand-800" : "text-ink group-hover:text-brand-700"
                            }`}
                          >
                            {item.q}
                          </span>
                        </span>
                        <span
                          aria-hidden="true"
                          className={`mt-0.5 grid size-8 shrink-0 place-items-center rounded-full border transition-[transform,background-color,border-color,color] duration-300 ease-premium ${
                            isOpen
                              ? "rotate-45 border-deep bg-deep text-brand"
                              : "border-line text-ink/70 group-hover:border-brand-600/60 group-hover:text-brand-700"
                          }`}
                        >
                          <Plus className="h-4 w-4" />
                        </span>
                      </button>
                    </h3>
                  </dt>
                  <dd
                    id={panelId}
                    className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-300 ease-premium ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <p className="max-w-[56ch] pb-5 pl-[2.1rem] pr-6 text-[13px] leading-[1.8] text-muted">{item.a}</p>
                    </div>
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
      </Container>
    </section>
  );
}

/* ================================================================== cta */
function Cta() {
  const { setDrawer } = useStoreActions();
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      revealInView("[data-cta-box]", el, { y: 26, duration: 0.8, stagger: 0 });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="relative isolate overflow-hidden border-b border-white/10 bg-deep text-white">
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-brand/60 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[34%] lg:block">
        <img
          src="/at/sol-communities.webp"
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-deep via-deep/70 to-deep/20" />
        <div className="absolute inset-0 bg-linear-to-t from-deep via-transparent to-deep" />
      </div>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -top-32 size-[26rem] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(222,185,121,0.18) 0%, rgba(222,185,121,0) 70%)" }}
      />

      <Container className="relative z-10 py-16 lg:py-24">
        <div data-cta-box className="grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-end lg:gap-16">
          <div>
            <p className="eyebrow flex items-center gap-2 !text-brand">
              <span className="inline-block h-[3px] w-6 rounded-full bg-brand" />
              Start your project
            </p>
            <h2 className="mt-5 max-w-[16ch] text-[clamp(2.1rem,4.6vw,3.55rem)] font-extrabold leading-[1.03] tracking-[-0.038em] !text-white">
              Planning a park, school or society project?
            </h2>
            <p className="mt-5 max-w-[42ch] text-[14.5px] leading-[1.75] text-white/60">
              Share your site details and our team will recommend equipment, prepare a free layout and send a detailed
              quotation.
            </p>
            <a href="/at/athletic-trends-catalogue-2025.pdf" download className="mt-7 inline-flex items-center gap-3 rounded-xl border border-white/35 px-5 py-3 text-sm font-bold text-white hover:bg-white/10">Download catalogue <ArrowRight size={16}/></a>
          </div>

          <div className="lg:border-l lg:border-white/12 lg:pl-14">
            <p className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-white/40">Talk to our team</p>
            <ul className="mt-5 divide-y divide-white/12 border-y border-white/12">
              <li>
                <a href={CONTACT.phoneHref} className="group flex items-center justify-between gap-6 py-5">
                  <span className="min-w-0">
                    <span className="block text-[10.5px] font-bold uppercase tracking-[0.16em] text-white/40">
                      Call us
                    </span>
                    <span className="mt-1.5 block text-[17px] font-extrabold text-white transition-colors group-hover:text-brand tnum">
                      {CONTACT.phoneDisplay}
                    </span>
                  </span>
                  <Phone aria-hidden="true" className="h-5 w-5 shrink-0 text-brand/60 transition-colors group-hover:text-brand" />
                </a>
              </li>
              <li>
                <a
                  href={waLink("Hello Athletic Trends, I am planning a project and would like a quotation.")}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-6 py-5"
                >
                  <span className="min-w-0">
                    <span className="block text-[10.5px] font-bold uppercase tracking-[0.16em] text-white/40">
                      WhatsApp
                    </span>
                    <span className="mt-1.5 block text-[17px] font-extrabold text-white transition-colors group-hover:text-wa">
                      Chat with our team
                    </span>
                  </span>
                  <WhatsAppIcon className="h-5 w-5 shrink-0 text-brand/60 transition-colors group-hover:text-wa" />
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setDrawer(true)}
                  className="group flex w-full items-center justify-between gap-6 py-5 text-left"
                >
                  <span className="min-w-0">
                    <span className="block text-[10.5px] font-bold uppercase tracking-[0.16em] text-white/40">
                      Quotation
                    </span>
                    <span className="mt-1.5 block text-[17px] font-extrabold text-brand">Request a free quote</span>
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 text-brand/60 transition-transform group-hover:translate-x-1 group-hover:text-brand"
                  />
                </button>
              </li>
            </ul>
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
      <CompanyIntro />
      <Clients />
      <Categories />
      <Featured />
      <Showcase />
      <Lookbook />
      <Solutions />
      <About />
      <Process />
      <Trust />
      <Faq />
      <Cta />
    </>
  );
}
