import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowRight, Check } from "lucide-react";
import { CATEGORIES, PRODUCTS, SOLUTIONS, solutionBySlug, waLink } from "../data/catalog";
import { useStoreActions } from "../lib/store";
import { gsap, prefersReducedMotion } from "../lib/gsap";
import { ProductCard } from "../components/Commerce";
import { Button, Container, PageHero, Reveal, SectionHeading, WhatsAppIcon } from "../components/ui";

export default function SolutionsPage({ slug }: { slug?: string }) {
  const s = solutionBySlug(slug) ?? SOLUTIONS[0];
  const { setDrawer } = useStoreActions();
  const cats = s.cats.map((c) => CATEGORIES.find((x) => x.slug === c)).filter(Boolean) as typeof CATEGORIES;
  const showGym = s.cats.includes("outdoor-gym");
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = contentRef.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from("[data-sol-intro]", {
        opacity: 0,
        y: 16,
        duration: 0.45,
        stagger: 0.06,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }, el);
    return () => ctx.revert();
  }, [s.slug]);

  return (
    <>
      <PageHero
        crumbs={[{ label: "Solutions" }, { label: s.label }]}
        title="Solutions for every space"
        text="Complete play and fitness zones — planned, manufactured and installed by one team."
      >
        <div className="no-scrollbar -mx-4 mt-8 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0">
          {SOLUTIONS.map((x) => (
            <Link
              key={x.slug}
              href={`/solutions/${x.slug}`}
              aria-current={x.slug === s.slug ? "page" : undefined}
              className={`flex shrink-0 items-center gap-2.5 rounded-full border py-1.5 pl-1.5 pr-4 text-[14px] font-bold transition-colors ${
                x.slug === s.slug ? "border-ink bg-deep text-white" : "border-line bg-surface text-ink hover:border-ink"
              }`}
            >
              <img src={x.image} alt="" className="h-8 w-8 rounded-full object-cover" />
              {x.label}
            </Link>
          ))}
        </div>
      </PageHero>

      <div ref={contentRef}>
      <Container className="grid items-center gap-10 py-12 lg:grid-cols-[1.15fr_1fr] lg:gap-14 lg:py-16">
        <div data-sol-intro>
          <div className="relative overflow-hidden rounded-[30px]">
            <img src={s.image} alt={s.title} className="aspect-[3/2] w-full object-cover" />
            <span className="absolute left-5 top-5 rounded-full bg-surface/95 px-3.5 py-1.5 text-[12.5px] font-bold text-ink">
              {s.label}
            </span>
          </div>
        </div>
        <div data-sol-intro>
          <p className="eyebrow flex items-center gap-2">
            <span className="inline-block h-[3px] w-5 rounded-full bg-brand" /> {s.label}
          </p>
          <h2 className="mt-3 text-[clamp(1.75rem,3.2vw,2.5rem)] font-extrabold leading-[1.1] tracking-[-0.025em]">{s.title}</h2>
          <p className="mt-4 text-[15.5px] leading-relaxed text-body">{s.blurb}</p>
          <ul className="mt-6 space-y-3">
            {s.points.map((pt) => (
              <li key={pt} className="flex items-center gap-3 text-[15px] font-semibold text-ink">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-50">
                  <Check className="h-3.5 w-3.5 text-brand-700" />
                </span>
                {pt}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button size="lg" onClick={() => setDrawer(true)}>
              Get a free layout <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button size="lg" variant="wa" external={waLink(`Hello Athletic Trends, I'd like a proposal ${s.label.toLowerCase()}.`)}>
              <WhatsAppIcon className="h-5 w-5" /> WhatsApp
            </Button>
          </div>
        </div>
      </Container>

      <section className="bg-transparent pb-16">
        <Container>
          <SectionHeading
            eyebrow="Recommended equipment"
            title={`Popular categories ${s.label.toLowerCase()}`}
            link={{ label: "Browse all", to: "/shop" }}
          />
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
            {cats.map((c, i) => (
              <Reveal key={c.slug} delay={i * 0.05}>
                <Link href={`/shop?cat=${c.slug}`} className="group block" aria-label={c.name}>
                  <div className="r-tile overflow-hidden bg-surface transition-[transform,box-shadow] duration-200 group-hover:-translate-y-1 group-hover:shadow-lift">
                    <img src={c.tile} alt={c.name} loading="lazy" decoding="async" className="block w-full" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {showGym && (
        <section className="bg-soft py-16">
          <Container>
            <SectionHeading eyebrow="Outdoor gym" title="Stations our clients choose most" link={{ label: "View all", to: "/shop?cat=outdoor-gym" }} />
            <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              {PRODUCTS.slice(0, 4).map((p) => (
                <ProductCard key={p.slug} p={p} />
              ))}
            </div>
          </Container>
        </section>
      )}
      </div>
    </>
  );
}
