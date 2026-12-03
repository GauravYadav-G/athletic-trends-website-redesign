import { useMemo } from "react";
import { ArrowRight, Check, ChevronDown, Headphones, PackageSearch, Ruler, ShieldCheck, Truck, X } from "lucide-react";
import {
  CATEGORIES,
  CONTACT,
  GYM_TYPES,
  PRODUCTS,
  categoryBySlug,
  waLink,
  type Category,
} from "../data/catalog";
import { href, navigate, type Route } from "../lib/router";
import { useStore } from "../lib/store";
import { ProductCard } from "../components/Commerce";
import { Button, Container, PageHero, WhatsAppIcon } from "../components/ui";

function CategoryShowcase({ c }: { c: Category }) {
  const { has, add, notify, setDrawer } = useStore();
  const requested = has(c.slug);
  const request = () => {
    if (!requested) {
      add(c.slug, "category");
      notify(`${c.short} catalogue added to your quote list`);
    } else setDrawer(true);
  };
  return (
    <div className="overflow-hidden rounded-[28px] border border-line bg-surface">
      <div className="grid md:grid-cols-[1.1fr_1fr]" style={{ background: c.bg }}>
        <div className="flex items-center p-5 sm:p-8">
          <div className="r-tile w-full overflow-hidden bg-surface shadow-lift">
            <img src={c.tile} alt={c.name} className="block w-full" />
          </div>
        </div>
        <div className="flex flex-col p-6 sm:p-8 md:pl-2">
          <span className="w-fit rounded-full bg-surface px-3 py-1 text-[11.5px] font-bold uppercase tracking-[0.1em] text-ink">
            Catalogue on request
          </span>
          <h2 className="mt-4 text-[clamp(1.5rem,2.6vw,2.1rem)] font-extrabold leading-tight">{c.name}</h2>
          <p className="mt-2.5 text-[15px] leading-relaxed text-ink/75">{c.blurb}</p>
          <p className="mt-6 text-[12.5px] font-bold uppercase tracking-[0.12em] text-ink">Popular in this range</p>
          <ul className="mt-3 space-y-2">
            {c.items.map((it) => (
              <li key={it} className="flex items-center gap-2.5 text-[14.5px] font-medium text-ink">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-surface">
                  <Check className="h-3 w-3 text-brand-700" />
                </span>
                {it}
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-col gap-2.5 pt-8 sm:flex-row">
            <Button onClick={request} className="flex-1">
              {requested ? "View quote list" : "Request catalogue & prices"}
            </Button>
            <Button variant="wa" className="flex-1" external={waLink(`Hello Athletic Trends, please share your ${c.name} catalogue and prices.`)}>
              <WhatsAppIcon className="h-4 w-4" /> WhatsApp
            </Button>
          </div>
        </div>
      </div>
      <div className="grid divide-y divide-line border-t border-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {[
          { i: Ruler, t: "Custom sizes & colours", d: "Built to your site and palette" },
          { i: ShieldCheck, t: "Quality checked", d: "Weld strength & weather resistance" },
          { i: Truck, t: "Delivery & installation", d: "Handled end to end by our team" },
        ].map(({ i: I, t, d }) => (
          <div key={t} className="flex items-center gap-3 p-5">
            <I className="h-5 w-5 shrink-0 text-brand-700" />
            <span>
              <span className="block text-[13.5px] font-bold text-ink">{t}</span>
              <span className="block text-[12.5px] text-muted">{d}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function MiniTiles({ list, title }: { list: Category[]; title: string }) {
  return (
    <div className="mt-14">
      <p className="text-[18px] font-extrabold text-ink">{title}</p>
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
        {list.map((c) => (
          <a key={c.slug} href={href(`/shop?cat=${c.slug}`)} className="group block" aria-label={c.name}>
            <div className="r-tile overflow-hidden bg-surface transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-lift">
              <img src={c.tile} alt={c.name} loading="lazy" className="block w-full" />
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

export default function Shop({ route }: { route: Route }) {
  const cat = route.query.get("cat") ?? "";
  const q = (route.query.get("q") ?? "").trim();
  const type = route.query.get("type") ?? "";
  const sort = route.query.get("sort") ?? "featured";
  const category = categoryBySlug(cat);
  const showProducts = !category || category.hasProducts;

  const setParam = (k: string, v: string) => {
    const p = new URLSearchParams(route.query);
    if (v) p.set(k, v);
    else p.delete(k);
    if (k === "cat") {
      p.delete("type");
    }
    const qs = p.toString();
    navigate(`/shop${qs ? `?${qs}` : ""}`);
  };

  const list = useMemo(() => {
    const needle = q.toLowerCase();
    let l = PRODUCTS.filter((p) => !type || p.type === type).filter(
      (p) => !needle || `${p.name} ${p.focus} ${p.type} ${p.description}`.toLowerCase().includes(needle)
    );
    if (sort === "az") l = [...l].sort((a, b) => a.title.localeCompare(b.title));
    if (sort === "za") l = [...l].sort((a, b) => b.title.localeCompare(a.title));
    return l;
  }, [q, type, sort]);

  const catMatches = useMemo(() => {
    if (!q) return [];
    const needle = q.toLowerCase();
    return CATEGORIES.filter((c) => !c.hasProducts && `${c.name} ${c.items.join(" ")} ${c.blurb}`.toLowerCase().includes(needle));
  }, [q]);

  const title = category ? category.name : q ? `Results for “${q}”` : "Shop all equipment";
  const crumbs = category
    ? [{ label: "Shop", to: "/shop" }, { label: category.short }]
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
                  <a
                    href={href("/shop")}
                    className={`flex items-center justify-between rounded-xl px-3 py-2 text-[13.5px] font-semibold transition-colors ${
                      !category ? "bg-deep text-white" : "text-body hover:bg-soft hover:text-ink"
                    }`}
                  >
                    All products
                    <span className={`text-[12px] tnum ${!category ? "text-white/60" : "text-muted"}`}>{PRODUCTS.length}</span>
                  </a>
                </li>
                {CATEGORIES.map((c) => {
                  const on = category?.slug === c.slug;
                  return (
                    <li key={c.slug}>
                      <a
                        href={href(`/shop?cat=${c.slug}`)}
                        className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-[13.5px] font-semibold transition-colors ${
                          on ? "bg-deep text-white" : "text-body hover:bg-soft hover:text-ink"
                        }`}
                      >
                        <span className="h-2.5 w-2.5 shrink-0 rounded-full ring-1 ring-black/10" style={{ background: c.bg }} />
                        <span className="truncate">{c.short}</span>
                        <span className={`ml-auto text-[11.5px] tnum ${on ? "text-white/60" : "text-muted"}`}>
                          {c.hasProducts ? PRODUCTS.length : "Catalogue"}
                        </span>
                      </a>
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
            <a
              href={href("/shop")}
              className={`shrink-0 rounded-full border px-4 py-2 text-[13px] font-semibold ${
                !category ? "border-ink bg-deep text-white" : "border-line bg-surface text-ink"
              }`}
            >
              All
            </a>
            {CATEGORIES.map((c) => (
              <a
                key={c.slug}
                href={href(`/shop?cat=${c.slug}`)}
                className={`shrink-0 rounded-full border px-4 py-2 text-[13px] font-semibold ${
                  category?.slug === c.slug ? "border-ink bg-deep text-white" : "border-line bg-surface text-ink"
                }`}
              >
                {c.short}
              </a>
            ))}
          </div>

          {!showProducts && category ? (
            <>
              <CategoryShowcase c={category} />
              <MiniTiles title="Explore more categories" list={CATEGORIES.filter((c) => c.slug !== category.slug).slice(0, 8)} />
            </>
          ) : (
            <>
              {/* toolbar */}
              <div className="flex flex-col gap-4 border-b border-line pb-5 xl:flex-row xl:items-center xl:justify-between">
                <div className="no-scrollbar -mx-4 flex gap-1.5 overflow-x-auto px-4 xl:mx-0 xl:px-0">
                  {["", ...GYM_TYPES].map((t) => (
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
                <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-3">
                  {list.map((p) => (
                    <ProductCard key={p.slug} p={p} />
                  ))}
                </div>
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

              {catMatches.length > 0 && <MiniTiles title="Matching categories" list={catMatches} />}
              {!q && !category && (
                <MiniTiles title="More categories — catalogue on request" list={CATEGORIES.filter((c) => !c.hasProducts).slice(0, 8)} />
              )}
            </>
          )}
        </div>
      </Container>
    </>
  );
}
