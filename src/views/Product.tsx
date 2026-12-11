import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, ClipboardList, Minus, Phone, Plus, Users } from "lucide-react";
import { categoryBySlug, CONTACT, PRODUCTS, productBySlug, waLink } from "../data/catalog";
import { useInQuote, useStoreActions } from "../lib/store";
import { gsap, prefersReducedMotion } from "../lib/gsap";
import { PERKS, ProductCard } from "../components/Commerce";
import { Button, Container, SectionHeading, WhatsAppIcon } from "../components/ui";

export default function ProductPage({ slug }: { slug: string }) {
  const p = productBySlug(slug);
  const { add, notify, setDrawer } = useStoreActions();
  const inQuote = useInQuote(p?.slug ?? "");
  const [qty, setQty] = useState(1);
  const [photo, setPhoto] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setQty(1);
    setPhoto(0);
    const el = rootRef.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from("[data-prod-anim]", {
        opacity: 0,
        y: 22,
        duration: 0.72,
        stagger: 0.09,
        ease: "expo.out",
        clearProps: "transform,opacity",
      });
    }, el);
    return () => ctx.revert();
  }, [slug]);

  if (!p) {
    return (
      <Container className="py-24 text-center">
        <p className="text-[22px] font-extrabold text-ink">Product not found</p>
        <Button to="/equipment" className="mt-6">
          Back to shop
        </Button>
      </Container>
    );
  }

  const category = categoryBySlug(p.category)!;
  const related = PRODUCTS.filter(item => item.category === p.category && item.slug !== p.slug).slice(0, 4);
  const specs = [
    ["Reference", p.ref], ["Category", category.name], ["Area", p.area],
    ["Equipment dimensions", p.dimensions], ["Safe play area", p.safePlayArea], ["Training type", p.type],
    ["Users", p.users], ["Focus", p.focus], ["Price", "On request"],
  ].filter(([, value]) => value);

  return (
    <div ref={rootRef}>
      <div className="border-b border-line bg-surface">
        <Container className="flex flex-wrap items-center gap-1.5 py-4 text-[13px] font-medium text-muted">
          <Link href={"/"} className="hover:text-ink">
            Home
          </Link>
          <span className="opacity-50">/</span>
          <Link href={"/equipment"} className="hover:text-ink">
            Shop
          </Link>
          <span className="opacity-50">/</span>
          <Link href={`/equipment?cat=${p.category}`} className="hover:text-ink">
            {category.short}
          </Link>
          <span className="opacity-50">/</span>
          <span className="line-clamp-1 font-semibold text-ink">{p.title}</span>
        </Container>
      </div>

      <Container className="grid gap-10 py-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:py-14">
        <div data-prod-anim className="lg:sticky lg:top-[168px] lg:self-start">
          <div className="stage relative aspect-square overflow-hidden rounded-[32px] ring-1 ring-black/[0.045]">
            <Image
              key={p.photos?.[photo] ?? p.image}
              src={p.photos?.[photo] ?? p.image}
              alt={p.name}
              fill
              priority
              quality={65}
              sizes="(min-width: 1024px) 640px, 100vw"
              className="object-contain p-[9%] mix-blend-multiply"
            />
            <span className="absolute left-5 top-5 rounded-full border border-line/60 bg-surface/95 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-ink shadow-sm backdrop-blur-sm">
              {p.ref}
            </span>
            {p.users && (
              <span className="absolute bottom-5 left-5 inline-flex items-center gap-1.5 rounded-full bg-deep px-3 py-1.5 text-[12px] font-semibold text-white">
                <Users className="h-3.5 w-3.5" /> {p.users}
              </span>
            )}
          </div>
          {p.photos && p.photos.length > 1 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {p.photos.map((image, index) => (
                <button
                  key={image}
                  onClick={() => setPhoto(index)}
                  aria-pressed={photo === index}
                  aria-label={`View ${p.title} photo ${index + 1}`}
                  className="rounded-xl border border-line/80 bg-surface p-1 transition-[border-color,box-shadow] hover:border-brand-600/60 aria-pressed:border-deep aria-pressed:shadow-card aria-pressed:ring-1 aria-pressed:ring-deep"
                >
                  <Image src={image} alt="" width={56} height={56} quality={55} className="h-14 w-14 object-contain mix-blend-multiply" />
                </button>
              ))}
            </div>
          )}
          <div className="mt-4 grid grid-cols-3 gap-3">
            {PERKS.map(({ icon: I, text }) => (
              <div key={text} className="rounded-2xl border border-line/90 bg-surface p-3.5">
                <I aria-hidden="true" className="h-5 w-5 text-brand-700" />
                <p className="mt-2 text-[12px] font-semibold leading-snug text-ink">{text}</p>
              </div>
            ))}
          </div>
        </div>

        <div data-prod-anim>
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-brand-50 px-3 py-1 text-[12px] font-bold text-brand-800">{category.short}</span>
            {p.type && <span className="rounded-full bg-soft px-3 py-1 text-[12px] font-bold text-ink">{p.type}</span>}
          </div>
          <h1 className="mt-4 text-[clamp(1.9rem,3.4vw,2.75rem)] font-extrabold leading-[1.08] tracking-[-0.03em]">{p.title}</h1>
          {p.aka && <p className="mt-2 text-[15px] font-medium text-muted">Also known as {p.aka}</p>}
          <p className="mt-5 text-[15.5px] leading-relaxed text-body">{p.description}</p>

          <div className="mt-7 rounded-[24px] border border-line bg-soft/60 p-5">
            <div className="flex flex-wrap items-center gap-4">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-muted">Price</p>
                <p className="text-[20px] font-extrabold text-ink">On request</p>
              </div>
              <div className="ml-auto inline-flex items-center rounded-full border border-line bg-surface">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-11 w-11 items-center justify-center text-ink hover:text-brand-700"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-9 text-center text-[15px] font-bold text-ink tnum" aria-live="polite">
                  {qty}
                </span>
                <button
                  onClick={() => setQty((q) => Math.min(999, q + 1))}
                  aria-label="Increase quantity"
                  className="flex h-11 w-11 items-center justify-center text-ink hover:text-brand-700"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
              <Button
                size="lg"
                className="flex-1"
                onClick={() => {
                  add(p.slug, "product", qty);
                  notify(`${qty} × ${p.title} added to your quote list`);
                }}
              >
                {inQuote ? <Check className="h-4 w-4" /> : <ClipboardList className="h-4 w-4" />}
                {inQuote ? "Add more to quote" : "Add to quote list"}
              </Button>
              <Button
                size="lg"
                variant="wa"
                className="flex-1"
                external={waLink(`Hello Athletic Trends, please share a quotation for ${qty} × ${p.name} (${p.ref}).`)}
              >
                <WhatsAppIcon className="h-5 w-5" /> Enquire on WhatsApp
              </Button>
            </div>
            {inQuote && (
              <button onClick={() => setDrawer(true)} className="mt-3 text-[13px] font-bold text-brand-700 hover:underline">
                View quote list →
              </button>
            )}
          </div>

          <a href={CONTACT.phoneHref} className="mt-4 flex items-center gap-3 rounded-2xl p-2 text-[14px] text-body hover:bg-soft">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-50 text-brand-700">
              <Phone className="h-4 w-4" />
            </span>
            Speak to a product expert: <span className="font-bold text-ink tnum">{CONTACT.phoneDisplay}</span>
          </a>

          <div className="mt-8">
            <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-ink">Specifications</p>
            <dl className="mt-3 divide-y divide-line overflow-hidden rounded-[20px] border border-line">
              {specs.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[140px_1fr] gap-4 px-5 py-3.5 text-[14px] sm:grid-cols-[170px_1fr]">
                  <dt className="font-medium text-muted">{k}</dt>
                  <dd className="font-semibold text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>

      <section className="bg-soft py-16">
        <Container>
          <SectionHeading
            eyebrow="You may also like"
            title={`More ${category.short.toLowerCase()} products`}
            link={{ label: "View all products", to: "/equipment" }}
          />
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {related.map((r) => (
              <ProductCard key={r.slug} p={r} />
            ))}
          </div>
          <div className="mt-8 flex justify-center lg:hidden">
            <Link href={"/equipment"} className="inline-flex items-center gap-2 text-[14px] font-bold text-ink">
              Browse the full range <ArrowRight className="h-4 w-4 text-brand-700" />
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
