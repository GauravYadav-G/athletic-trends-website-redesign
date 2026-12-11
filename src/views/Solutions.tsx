import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CATEGORIES, PRODUCTS, SOLUTIONS, solutionBySlug, waLink } from "../data/catalog";
import { useStoreActions } from "../lib/store";
import { ProductCard } from "../components/Commerce";
import { Button, Container, Reveal, SectionHeading, WhatsAppIcon } from "../components/ui";

const pad = (n: number) => String(n).padStart(2, "0");

export default function SolutionsPage({ slug }: { slug?: string }) {
  const s = solutionBySlug(slug) ?? SOLUTIONS[0];
  const { setDrawer } = useStoreActions();
  const cats = s.cats.map((c) => CATEGORIES.find((x) => x.slug === c)).filter(Boolean) as typeof CATEGORIES;
  const picks = cats.flatMap(({ slug }) => {
    const product = PRODUCTS.find(item => item.category === slug);
    return product ? [product] : [];
  }).slice(0, 4);

  return (
    <div>
      {/* hero */}
      <section className="bg-canvas pb-14 pt-12 lg:pb-16 lg:pt-16">
        <Container>
          <div className="mx-auto max-w-[780px] text-center">
            <p className="eyebrow flex items-center justify-center gap-2">
              <span className="inline-block h-[3px] w-7 rounded-full bg-brand-600/70" />
              {s.label}
            </p>
            <h1 className="mt-5 text-[clamp(2.1rem,4.6vw,3.6rem)] font-extrabold leading-[1.03] tracking-[-0.04em]">
              {s.title}
            </h1>
            <p className="mx-auto mt-5 max-w-[54ch] text-[15px] leading-[1.75] text-body">{s.blurb}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button size="lg" onClick={() => setDrawer(true)}>
                Get a free layout <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="wa"
                external={waLink(`Hello Athletic Trends, I'd like a proposal for ${s.label.toLowerCase()}.`)}
              >
                <WhatsAppIcon className="h-4 w-4" /> WhatsApp
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* what's included */}
      <section className="bg-canvas pb-16 lg:pb-24">
        <Container>
          <SectionHeading title="What to plan for" />
          <div className="mt-6 grid gap-3.5 sm:grid-cols-3 lg:gap-4">
            {s.points.map((point, index) => (
              <Reveal key={point.title} delay={index * 0.05}>
                <div className="h-full rounded-[22px] bg-surface p-6 shadow-[0_18px_40px_-32px_rgba(48,37,32,0.55)] ring-1 ring-white/60">
                  <span className="text-[26px] font-extrabold leading-none tracking-[-0.03em] text-brand-600 tnum">
                    {pad(index + 1)}
                  </span>
                  <h3 className="mt-4 text-base font-bold leading-snug">{point.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-body">{point.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* solution switcher */}
      <section className="bg-cream py-16 lg:py-24">
        <Container>
          <SectionHeading
            center
            eyebrow="Solutions"
            title="Choose a space"
            text="Each space gets its own mix of equipment, layout and safety surfacing."
          />
          <ul className="mt-10 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
            {SOLUTIONS.map((option) => {
              const active = option.slug === s.slug;
              return (
                <li key={option.slug}>
                  <Link
                    href={`/solutions/${option.slug}`}
                    aria-current={active ? "page" : undefined}
                    className={`group block rounded-[24px] bg-surface p-2 shadow-card ring-2 transition-[transform,box-shadow,--tw-ring-color] duration-300 hover:-translate-y-1 ${
                      active ? "ring-brand" : "ring-transparent"
                    }`}
                  >
                    <div className="overflow-hidden rounded-[18px]">
                      <img
                        src={option.image}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-2 px-2.5 py-3">
                      <span className="truncate text-[13.5px] font-bold text-ink">{option.label}</span>
                      <span
                        className={`grid size-7 shrink-0 place-items-center rounded-full transition-colors ${
                          active ? "bg-deep text-brand" : "bg-soft text-ink group-hover:bg-deep group-hover:text-brand"
                        }`}
                      >
                        <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* recommended categories */}
      <section className="bg-canvas py-16 lg:py-24">
        <Container>
          <SectionHeading
            center
            eyebrow="Recommended equipment"
            title={`Popular categories ${s.label.toLowerCase()}`}
            link={{ label: "Browse all", to: "/equipment" }}
          />
          <div className="mt-10 grid grid-cols-2 gap-3.5 md:grid-cols-3 lg:gap-4">
            {cats.map((c, index) => (
              <Reveal key={c.slug} delay={index * 0.04}>
                <Link href={`/equipment?cat=${c.slug}`} className="group block" aria-label={c.name}>
                  <div className="r-tile overflow-hidden bg-surface shadow-card ring-1 ring-white/60 transition-[transform,box-shadow] duration-300 group-hover:-translate-y-1 group-hover:shadow-lift">
                    <img src={c.tile} alt={c.name} loading="lazy" decoding="async" className="block w-full" />
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-2 px-1">
                    <span className="truncate text-[13px] font-bold text-ink">{c.short}</span>
                    <span className="shrink-0 rounded-full bg-surface px-2 py-0.5 text-[10.5px] font-bold text-muted tnum">
                      {c.productCount}
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* signature equipment */}
      {picks.length > 0 && (
        <section className="bg-cream py-16 lg:py-24">
          <Container>
            <SectionHeading
              center
              eyebrow="Signature stations"
              title="Equipment for this space"
              link={{ label: "Browse equipment", to: `/equipment?cat=${s.cats[0]}` }}
            />
            <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              {picks.map((p) => (
                <ProductCard key={p.slug} p={p} />
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* what happens next */}
      <section className="bg-canvas py-16 lg:py-24">
        <Container>
          <SectionHeading
            center
            eyebrow="What happens next"
            title="Three steps from site visit to installed zone"
          />
          <div className="mt-10 grid gap-3.5 md:grid-cols-3 lg:gap-4">
            {[
              {
                title: "Free layout & quotation",
                text: "Tell us the site and the users — we plan the layout and send a detailed quotation.",
              },
              {
                title: "Manufactured in-house",
                text: "Powder-coated steel, checked for weld strength and weather resistance before dispatch.",
              },
              {
                title: "Delivered & installed",
                text: "Our team installs on site so the zone is ready for daily public use.",
              },
            ].map(({ title, text }, index) => (
              <div
                key={title}
                className="rounded-[22px] bg-surface p-6 shadow-[0_18px_40px_-32px_rgba(48,37,32,0.55)] ring-1 ring-white/60 sm:p-7"
              >
                <span className="text-[26px] font-extrabold leading-none tracking-[-0.03em] text-brand-600 tnum">
                  {pad(index + 1)}
                </span>
                <h3 className="mt-5 text-[15px] font-bold leading-snug text-ink">{title}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-muted">{text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* closing */}
      <section className="bg-cream pb-16 lg:pb-24">
        <Container>
          <div className="rounded-[32px] bg-surface px-6 py-12 text-center shadow-card ring-1 ring-white/60 sm:px-10 lg:py-16">
            <p className="eyebrow flex items-center justify-center gap-2">
              <span className="inline-block h-[3px] w-7 rounded-full bg-brand-600/70" />
              Next step
            </p>
            <h2 className="mx-auto mt-4 max-w-[24ch] text-[clamp(1.7rem,3.2vw,2.5rem)] font-extrabold leading-[1.12] tracking-[-0.03em]">
              Share your site and get a free equipment layout
            </h2>
            <p className="mx-auto mt-4 max-w-[48ch] text-[13.5px] leading-relaxed text-muted">
              A photo of the space and an idea of the users is enough to start. We recommend the equipment, plan the
              layout and send a detailed quotation.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button size="lg" onClick={() => setDrawer(true)}>
                Request a layout <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" to="/contact">
                Talk to our team
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
