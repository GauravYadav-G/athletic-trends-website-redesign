import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Headphones, PackageSearch, X } from "lucide-react";
import { gsap, prefersReducedMotion } from "../lib/gsap";
import {
  CATEGORIES,
  CONTACT,
  GYM_TYPES,
  PRODUCTS,
  categoryBySlug,
  waLink,
} from "../data/catalog";
import { navigate, type Route } from "../lib/router";
import { ProductCard } from "../components/Commerce";
import { Button, Container, PageHero, WhatsAppIcon } from "../components/ui";

export default function Shop({ route }: { route: Route }) {
  const cat = route.query.get("cat") ?? "";
  const q = (route.query.get("q") ?? "").trim();
  const type = route.query.get("type") ?? "";
  const sort = route.query.get("sort") ?? "featured";
  const category = categoryBySlug(cat);

  const setParam = (k: string, v: string) => {
    const p = new URLSearchParams(route.query);
    if (v) p.set(k, v);
    else p.delete(k);
    if (k === "cat") {
      p.delete("type");
    }
    const qs = p.toString();
    navigate(`/equipment${qs ? `?${qs}` : ""}`);
  };

  const list = useMemo(() => {
    const needle = q.toLowerCase();
    let l = PRODUCTS.filter((p) => (!category || p.category === category.slug) && (!type || p.type === type)).filter(
      (p) => !needle || `${p.name} ${p.aka ?? ""} ${p.ref} ${p.focus} ${p.type} ${p.description}`.toLowerCase().includes(needle)
    );
    if (sort === "az") l = [...l].sort((a, b) => a.title.localeCompare(b.title));
    if (sort === "za") l = [...l].sort((a, b) => b.title.localeCompare(a.title));
    return l;
  }, [q, type, sort, category]);

  const BATCH = 24;
  const [visibleCount, setVisibleCount] = useState(BATCH);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setVisibleCount(BATCH);
  }, [cat, q, type, sort]);

  useEffect(() => {
    const el = gridRef.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const cards = el.querySelectorAll("[data-shop-card]");
      if (!cards.length) return;
      gsap.fromTo(
        cards,
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          stagger: 0.03,
          ease: "expo.out",
          clearProps: "transform,opacity",
        }
      );
    }, el);
    return () => ctx.revert();
  }, [cat, q, type, sort]);

  useEffect(() => {
    if (visibleCount >= list.length) return;
    const el = sentinelRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisibleCount((prev) => Math.min(list.length, prev + BATCH));
        }
      },
      { rootMargin: "400px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [visibleCount, list.length]);

  const visibleList = useMemo(() => list.slice(0, visibleCount), [list, visibleCount]);

  const title = category ? category.name : q ? `Results for “${q}”` : "Shop all equipment";
  const crumbs = category
    ? [{ label: "Equipment", to: "/equipment" }, { label: category.short }]
    : [{ label: "Shop" }];

  return (
    <>
      <PageHero
        crumbs={crumbs}
        title={title}
        text={
          category
            ? category.blurb
            : "Commercial-grade outdoor gym, playground and recreational equipment — manufactured in Ghaziabad and installed across India."
        }
      />

      <Container className="grid gap-8 py-10 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-10 lg:py-14">
        {/* sidebar */}
        <aside className="hidden lg:block">
          <div className="sticky top-[168px] space-y-5">
            <div className="rounded-[24px] border border-line p-3">
              <p className="px-3 pb-2 pt-2 text-[12.5px] font-bold uppercase tracking-[0.12em] text-ink">Categories</p>
              <ul className="space-y-0.5">
                <li>
                  <Link
                    href={"/equipment"}
                    className={`flex items-center justify-between rounded-xl px-3 py-2 text-[13.5px] font-semibold transition-colors ${
                      !category ? "bg-deep text-white" : "text-body hover:bg-soft hover:text-ink"
                    }`}
                  >
                    All products
                    <span className={`text-[12px] tnum ${!category ? "text-white/60" : "text-muted"}`}>{PRODUCTS.length}</span>
                  </Link>
                </li>
                {CATEGORIES.map((c) => {
                  const on = category?.slug === c.slug;
                  return (
                    <li key={c.slug}>
                      <Link
                        href={`/equipment?cat=${c.slug}`}
                        className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-[13.5px] font-semibold transition-colors ${
                          on ? "bg-deep text-white" : "text-body hover:bg-soft hover:text-ink"
                        }`}
                      >
                        <span className="h-2.5 w-2.5 shrink-0 rounded-full ring-1 ring-black/10" style={{ background: c.bg }} />
                        <span className="truncate">{c.short}</span>
                        <span className={`ml-auto text-[11.5px] tnum ${on ? "text-white/60" : "text-muted"}`}>
                          {c.productCount}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="rounded-[24px] bg-deep p-6 text-white">
              <Headphones className="h-7 w-7 text-brand" />
              <p className="mt-4 text-[17px] font-extrabold leading-snug">Need help choosing?</p>
              <p className="mt-1.5 text-[13px] leading-relaxed text-white/65">
                Our experts will suggest the right mix of equipment for your site and budget.
              </p>
              <a href={CONTACT.phoneHref} className="mt-4 block text-[16px] font-extrabold text-white tnum hover:text-brand">
                {CONTACT.phoneDisplay}
              </a>
              <Button variant="wa" size="sm" className="mt-4 w-full" external={waLink("Hello Athletic Trends, I need help choosing equipment.")}>
                <WhatsAppIcon className="h-4 w-4" /> Chat on WhatsApp
              </Button>
            </div>
          </div>
        </aside>

        <div className="min-w-0">
          {/* mobile categories */}
          <div className="no-scrollbar -mx-4 mb-6 flex gap-2 overflow-x-auto px-4 lg:hidden">
            <Link
              href={"/equipment"}
              className={`shrink-0 rounded-full border px-4 py-2 text-[13px] font-semibold ${
                !category ? "border-ink bg-deep text-white" : "border-line bg-surface text-ink"
              }`}
            >
              All
            </Link>
            {CATEGORIES.map((c) => (
              <Link
                key={c.slug}
                href={`/equipment?cat=${c.slug}`}
                className={`shrink-0 rounded-full border px-4 py-2 text-[13px] font-semibold ${
                  category?.slug === c.slug ? "border-ink bg-deep text-white" : "border-line bg-surface text-ink"
                }`}
              >
                {c.short}
              </Link>
            ))}
          </div>

              {/* toolbar */}
              <div className="flex flex-col gap-4 border-b border-line pb-5 xl:flex-row xl:items-center xl:justify-between">
                <div className="no-scrollbar -mx-4 flex gap-1.5 overflow-x-auto px-4 xl:mx-0 xl:px-0">
                  {(!category || category.slug === "outdoor-gym") && ["", ...GYM_TYPES].map((t) => (
                    <button
                      key={t || "all"}
                      onClick={() => setParam("type", t)}
                      aria-pressed={type === t}
                      className={`h-9 shrink-0 rounded-full px-4 text-[13px] font-bold transition-colors ${
                        type === t ? "bg-deep text-white" : "bg-soft text-body hover:text-ink"
                      }`}
                    >
                      {t || "All types"}
                    </button>
                  ))}
                </div>
                <div className="flex items-center justify-between gap-3 xl:justify-end">
                  <p className="text-[13.5px] text-muted">
                    <span className="font-bold text-ink tnum">{list.length}</span> product{list.length === 1 ? "" : "s"}
                  </p>
                  <label className="relative">
                    <span className="sr-only">Sort products</span>
                    <select
                      value={sort}
                      onChange={(e) => setParam("sort", e.target.value === "featured" ? "" : e.target.value)}
                      className="h-10 cursor-pointer appearance-none rounded-full border border-line bg-surface pl-4 pr-10 text-[13px] font-semibold text-ink focus:outline-none"
                    >
                      <option value="featured">Sort: Featured</option>
                      <option value="az">Name: A → Z</option>
                      <option value="za">Name: Z → A</option>
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                  </label>
                </div>
              </div>

              {q && (
                <div className="mt-4 flex items-center gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full bg-brand-50 py-1.5 pl-3.5 pr-1.5 text-[13px] font-semibold text-brand-800">
                    Search: {q}
                    <button
                      onClick={() => setParam("q", "")}
                      aria-label="Clear search"
                      className="flex h-6 w-6 items-center justify-center rounded-full bg-surface text-ink hover:bg-deep hover:text-white"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </span>
                </div>
              )}

              {list.length > 0 ? (
                <>
                  <h2 className="sr-only">Products</h2>
                  <div ref={gridRef} className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-3">
                    {visibleList.map((p) => (
                      <div key={p.slug} data-shop-card className="h-full">
                        <ProductCard p={p} />
                      </div>
                    ))}
                  </div>
                  {visibleCount < list.length && (
                    <div ref={sentinelRef} className="mt-8 flex justify-center">
                      <Button variant="outline" onClick={() => setVisibleCount((prev) => Math.min(list.length, prev + BATCH))}>
                        Load more ({list.length - visibleCount} remaining)
                      </Button>
                    </div>
                  )}
                </>
              ) : (
                <div className="mt-8 flex flex-col items-center rounded-[28px] border border-dashed border-line bg-soft/60 px-6 py-14 text-center">
                  <PackageSearch className="h-10 w-10 text-muted" />
                  <p className="mt-4 text-[18px] font-extrabold text-ink">No listed products match “{q}”</p>
                  <p className="mt-1.5 max-w-[46ch] text-[14px] text-muted">
                    We manufacture far more than we list online. Tell us what you need and we'll share options and prices.
                  </p>
                  <Button to="/contact" className="mt-6">
                    Ask our team <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              )}

        </div>
      </Container>
    </>
  );
}
