import Image from "next/image";
import Link from "next/link";
import { memo, useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, m } from "framer-motion";
import {
  ArrowRight,
  Bookmark,
  Check,
  CheckCircle2,
  ClipboardList,
  Eye,
  Maximize2,
  Minus,
  Plus,
  ShieldCheck,
  Trash2,
  Truck,
  Users,
  Wrench,
  X,
} from "lucide-react";
import {
  CATEGORIES,
  CONTACT,
  categoryBySlug,
  savedCategoryBySlug,
  productBySlug,
  waLink,
  type Product,
} from "../data/catalog";
import { useInQuote, useQuickState, useStore, useStoreActions, useToastState } from "../lib/store";
import { useEnquirySubmission } from "../lib/useEnquirySubmission";
import { Button, EASE, WhatsAppIcon } from "./ui";

/* ============================================================ product card */
export const ProductCard = memo(function ProductCard({ p }: { p: Product }) {
  const { add, notify, setQuick, setDrawer } = useStoreActions();
  const inQuote = useInQuote(p.slug);

  const onAdd = () => {
    if (inQuote) return setDrawer(true);
    add(p.slug, "product");
    notify(`${p.title} added to your quote list`);
  };

  const area = p.safePlayArea ?? p.area ?? p.dimensions;
  const areaLabel = p.safePlayArea ? "Safe play area" : p.area ? "Area" : "Dimensions";
  const iconButton = "grid size-9 place-items-center rounded-xl border border-line/60 bg-surface text-ink transition-colors hover:border-brand hover:bg-brand-50 sm:size-10";

  return (
    <article className="product-card relative flex h-full min-w-0 flex-col overflow-hidden rounded-[24px] border border-line/70 bg-white shadow-card transition-colors hover:border-brand-200 focus-within:border-brand-300">
      <div className="relative aspect-[1/1.04]">
        <Link href={`/product/${p.slug}`} aria-label={`View ${p.title}`} className="absolute inset-0 rounded-t-[24px]">
          <Image
            src={p.image}
            alt=""
            fill
            sizes="(min-width: 1280px) 310px, (min-width: 1024px) 35vw, 50vw"
            className="object-contain px-[5%] pb-[4%] pt-11 sm:pt-12"
          />
        </Link>

        <div className="absolute right-2 top-2 flex gap-1.5 sm:right-3 sm:top-3">
          <button
            type="button"
            onClick={onAdd}
            aria-label={inQuote ? `Open quote list for ${p.title}` : `Add ${p.title} to quote list`}
            title={inQuote ? "Open quote list" : "Add to quote list"}
            className={`${iconButton} ${inQuote ? "border-brand-200 bg-brand-50 text-brand-800" : ""}`}
          >
            {inQuote ? <Check aria-hidden="true" className="size-4" /> : <Bookmark aria-hidden="true" className="size-4" />}
          </button>
          <button
            type="button"
            onClick={() => setQuick(p.slug)}
            aria-label={`Quick view: ${p.title}`}
            title="Quick view"
            className={iconButton}
          >
            <Eye aria-hidden="true" className="size-4" />
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col px-3 pb-4 pt-3 sm:px-5 sm:pb-5">
        <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5 sm:flex-nowrap">
          <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-brand-700">
            {categoryBySlug(p.category)?.short}
          </p>
          <p className="shrink-0 text-[10.5px] font-medium uppercase tracking-[0.06em] text-muted tnum">{p.ref}</p>
        </div>
        <h3 className="mt-2 sm:min-h-[2lh] text-[15px] font-bold leading-[1.22] tracking-[-0.015em] text-ink sm:text-[17px]">
          <Link href={`/product/${p.slug}`} className="rounded-sm hover:text-brand-700 hover:underline">
            {p.title}
          </Link>
        </h3>
        <dl className="mt-2 grid grid-cols-1 gap-2 border-t border-line/70 pt-2 sm:grid-cols-2 sm:gap-x-3 sm:gap-y-1.5 sm:pt-3">
          {area && (
            <div className="min-w-0">
              <dt className="text-[9.5px] font-bold uppercase tracking-[0.12em] text-muted">{areaLabel}</dt>
              <dd className="mt-0.5 flex items-start gap-1 text-[11.5px] font-semibold leading-snug text-ink">
                <Maximize2 aria-hidden="true" className="mt-px size-3 shrink-0 text-brand-700" />
                <span className="min-w-0">{area}</span>
              </dd>
            </div>
          )}
          {p.users && (
            <div className="min-w-0">
              <dt className="text-[9.5px] font-bold uppercase tracking-[0.12em] text-muted">Capacity</dt>
              <dd className="mt-0.5 flex items-start gap-1 text-[11.5px] font-semibold leading-snug text-ink">
                <Users aria-hidden="true" className="mt-px size-3 shrink-0 text-brand-700" />
                <span className="min-w-0">{p.users}</span>
              </dd>
            </div>
          )}
          {!area && !p.users && (
            <div className="min-w-0">
              <dt className="text-[9.5px] font-bold uppercase tracking-[0.12em] text-muted">Type</dt>
              <dd className="mt-0.5 text-[11.5px] font-semibold leading-snug text-ink">{p.type ?? "Outdoor unit"}</dd>
            </div>
          )}
        </dl>
      </div>
    </article>
  );
});

/* ================================================================ perks */
export const PERKS = [
  { icon: ShieldCheck, text: "Powder-coated, weatherproof steel" },
  { icon: Wrench, text: "Multiple quality checks before dispatch" },
  { icon: Truck, text: "Supply & installation across India" },
];

/* ============================================================= quick view */
const MODAL_BACKDROP = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.22, ease: EASE },
};

const MODAL_PANEL = {
  initial: { opacity: 0, y: 16, scale: 0.975 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: 10, scale: 0.985 },
  transition: { duration: 0.28, ease: EASE },
};

function QuickView() {
  const [quick, setQuick] = useQuickState();
  const { add, notify, setDrawer } = useStoreActions();
  const inQuote = useInQuote(quick ?? "");
  const p = quick ? productBySlug(quick) : undefined;
  const [photo, setPhoto] = useState(0);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setPhoto(0);
    setQty(1);
  }, [quick]);

  useEffect(() => {
    if (!quick) return;
    const on = (e: KeyboardEvent) => e.key === "Escape" && setQuick(null);
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, [quick, setQuick]);

  const photos = p ? (p.photos?.length ? p.photos : [p.image]) : [];
  const activePhoto = photos[photo] ?? p?.image ?? "";
  const category = p ? categoryBySlug(p.category) : undefined;
  const summaryText = p
    ? p.description ||
      `Commercial outdoor unit fabricated in powder-coated mild steel for ${category?.short.toLowerCase() ?? "public park"} installations.`
    : "";
  const metaLine = [category?.short, p?.type, p?.users].filter(Boolean).join("  ·  ");

  return (
    <AnimatePresence>
      {p && (
        <div className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6 md:p-10">
          <m.div
            className="absolute inset-0 bg-deep/65 backdrop-blur-[4px]"
            {...MODAL_BACKDROP}
            onClick={() => setQuick(null)}
          />
          <m.div
            role="dialog"
            aria-modal="true"
            aria-label={p.name}
            data-testid="quickview-modal"
            {...MODAL_PANEL}
            className="relative grid max-h-[min(90vh,680px)] w-full max-w-[940px] overflow-hidden rounded-t-[24px] border border-line/70 bg-surface shadow-pop sm:rounded-[24px] md:grid-cols-[1.02fr_1fr]"
          >
            <button
              type="button"
              onClick={() => setQuick(null)}
              autoFocus
              aria-label="Close quick view"
              data-testid="quickview-close"
              className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface/95 text-ink transition hover:border-deep hover:bg-deep hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Gallery Stage (Left column) */}
            <div className="relative flex flex-col justify-between bg-gradient-to-b from-[#faf7f1] to-[#f1ebe0] p-6 sm:p-7 md:min-h-[520px]">
              <div className="flex items-center justify-between gap-3">
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted">
                  REF · {p.ref}
                </span>
                {photos.length > 1 && (
                  <span className="text-[11px] font-semibold tracking-[0.12em] text-muted tnum">
                    0{photo + 1} / 0{photos.length}
                  </span>
                )}
              </div>

              <div className="relative my-4 flex aspect-[4/3] w-full items-center justify-center md:flex-1">
                <m.img
                  key={activePhoto}
                  src={activePhoto}
                  alt={`${p.name} view ${photo + 1}`}
                  decoding="async"
                  initial={{ opacity: 0.35, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.24, ease: EASE }}
                  className="max-h-full max-w-full object-contain p-2 mix-blend-multiply transition-transform duration-500 hover:scale-[1.04] sm:p-4"
                />
              </div>

              {photos.length > 1 ? (
                <div className="flex items-center gap-2 pt-2">
                  {photos.map((src, idx) => (
                    <button
                      key={`${src}-${idx}`}
                      type="button"
                      onClick={() => setPhoto(idx)}
                      aria-label={`View angle ${idx + 1}`}
                      className={`relative h-12 w-12 overflow-hidden rounded-xl border bg-surface p-1 transition ${
                        photo === idx
                          ? "border-deep ring-1 ring-deep"
                          : "border-line/80 opacity-70 hover:opacity-100"
                      }`}
                    >
                      <img src={src} alt="" className="h-full w-full object-contain" />
                    </button>
                  ))}
                </div>
              ) : (
                <div className="flex items-center gap-2 text-[11px] font-medium tracking-[0.04em] text-muted">
                  <ShieldCheck className="h-3.5 w-3.5 text-brand-700" />
                  <span>Powder-coated steel · Commercial specification</span>
                </div>
              )}
            </div>

            {/* Editorial Specs & Actions (Right column) */}
            <div className="flex min-h-0 flex-col overflow-y-auto bg-surface p-6 sm:p-8">
              <p className="pr-8 text-[11px] font-bold uppercase tracking-[0.15em] text-brand-700">
                {metaLine}
              </p>

              <h2 className="mt-3 text-[clamp(1.4rem,2.1vw,1.82rem)] font-bold leading-[1.15] tracking-[-0.025em] text-ink">
                {p.title}
              </h2>
              {p.aka && (
                <p className="mt-1.5 text-[13px] font-medium text-muted">Also known as {p.aka}</p>
              )}

              <p className="mt-4 text-[14px] leading-[1.6] text-body">{summaryText}</p>

              <dl className="mt-6 divide-y divide-line/70 border-y border-line/80 text-[12.5px]">
                {p.area && (
                  <div className="flex items-baseline justify-between gap-4 py-2.5">
                    <dt className="font-medium text-muted">Area</dt>
                    <dd className="text-right font-semibold text-ink">{p.area}</dd>
                  </div>
                )}
                <div className="flex items-baseline justify-between gap-4 py-2.5">
                  <dt className="font-medium text-muted">Application</dt>
                  <dd className="text-right font-semibold text-ink">{p.focus || p.type || "Public parks & campuses"}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-2.5">
                  <dt className="font-medium text-muted">Dispatch</dt>
                  <dd className="text-right font-semibold text-ink">Pan-India & export</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-2.5">
                  <dt className="font-medium text-muted">Pricing</dt>
                  <dd className="text-right font-semibold text-ink">Factory direct on quote</dd>
                </div>
              </dl>

              <div className="mt-auto pt-6">
                <div className="flex items-center gap-2.5">
                  {!inQuote && (
                    <div
                      className="inline-flex h-12 shrink-0 items-center rounded-full border border-line bg-soft/60 px-1"
                      aria-label="Quantity"
                    >
                      <button
                        type="button"
                        onClick={() => setQty((n) => Math.max(1, n - 1))}
                        aria-label="Decrease quantity"
                        className="flex h-9 w-8 items-center justify-center rounded-full text-ink transition hover:bg-surface"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span data-testid="quickview-qty" className="w-7 text-center text-[13.5px] font-bold text-ink tnum">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQty((n) => Math.min(999, n + 1))}
                        aria-label="Increase quantity"
                        className="flex h-9 w-8 items-center justify-center rounded-full text-ink transition hover:bg-surface"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}

                  <button
                    type="button"
                    data-testid="quickview-add"
                    onClick={() => {
                      if (!inQuote) {
                        add(p.slug, "product", qty);
                        notify(`${qty} × ${p.title} added to your quote list`);
                      }
                      setQuick(null);
                      setDrawer(true);
                    }}
                    className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-deep px-5 text-[14px] font-semibold text-white transition hover:bg-ink-2 active:scale-[0.98]"
                  >
                    <ClipboardList className="h-4 w-4" />
                    <span>{inQuote ? "View quote list" : "Add to quote"}</span>
                  </button>
                </div>

                <div className="mt-3.5 flex items-center justify-between gap-3 border-t border-line/60 pt-3.5 text-[13px]">
                  <a
                    href={waLink(`Hello Athletic Trends, please share a quotation for ${qty} × ${p.name} (${p.ref}).`)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-ink transition hover:text-brand-700"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-wa" />
                    <span>WhatsApp quote</span>
                  </a>

                  <Link
                    href={`/product/${p.slug}`}
                    onClick={() => setQuick(null)}
                    className="group inline-flex items-center gap-1 font-semibold text-muted transition hover:text-ink"
                  >
                    <span>Full specifications</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </div>
          </m.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/* =========================================================== quote drawer */
const SECTORS = ["Public park / municipality", "School / play school", "Institution / campus", "Residential society / builder", "Gym / fitness centre", "Other"];

function lineFor(id: string, kind: "product" | "category", qty: number) {
  if (kind === "product") {
    const p = productBySlug(id);
    return p ? `• ${qty} × ${p.name} (${p.ref})` : null;
  }
  const c = savedCategoryBySlug(id);
  return c ? `• Catalogue & pricing: ${c.name}` : null;
}

function QuoteDrawer() {
  const { drawer, setDrawer, items, remove, setQty, clear } = useStore();
  const { send, isSending, error } = useEnquirySubmission();
  const [sent, setSent] = useState<null | { name: string; lines: string[] }>(null);
  const [f, setF] = useState({ name: "", phone: "", email: "", org: "", city: "", sector: "", note: "" });

  useEffect(() => {
    if (!drawer) return;
    const on = (e: KeyboardEvent) => e.key === "Escape" && setDrawer(false);
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, [drawer, setDrawer]);

  useEffect(() => {
    if (!drawer) setSent(null);
  }, [drawer]);

  const lines = items.map((i) => lineFor(i.id, i.kind, i.qty)).filter(Boolean) as string[];
  const waText = [
    "Hello Athletic Trends, I would like a quotation.",
    lines.length ? `\nItems:\n${lines.join("\n")}` : "",
    f.name ? `\nName: ${f.name}` : "",
    f.org ? `Organisation: ${f.org}` : "",
    f.city ? `City: ${f.city}` : "",
    f.sector ? `Project type: ${f.sector}` : "",
    f.note ? `Notes: ${f.note}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!(await send("quote", { ...f, items: lines.join("\n") }))) return;
    setSent({ name: f.name.split(" ")[0] || "there", lines });
    clear();
    setF({ name: "", phone: "", email: "", org: "", city: "", sector: "", note: "" });
  };

  const field =
    "mt-1.5 h-11 w-full rounded-xl border border-line bg-white px-3.5 text-[14px] text-ink placeholder:text-muted/70 transition focus:border-ink/40 focus:outline-none focus:ring-4 focus:ring-brand/10";

  return (
    <AnimatePresence>
      {drawer && (
        <div className="fixed inset-0 z-[70]">
          <m.div
            className="absolute inset-0 bg-ink/55"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setDrawer(false)}
          />
          <m.aside
            role="dialog"
            aria-modal="true"
            aria-label="Quote list"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 360, damping: 34 }}
            className="absolute inset-y-0 right-0 flex w-full max-w-[480px] flex-col bg-white shadow-pop"
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-4 sm:px-6">
              <div>
                <p className="text-[17px] font-extrabold text-ink">Request a quotation</p>
                <p className="mt-0.5 text-[12.5px] text-muted">Free layout support · reply within 1 business day</p>
              </div>
              <button
                onClick={() => setDrawer(false)}
                autoFocus
                aria-label="Close"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-soft text-ink transition hover:bg-ink hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {sent ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-mint text-[#11632a]">
                  <CheckCircle2 className="h-8 w-8" />
                </span>
                <p className="mt-5 text-[22px] font-extrabold text-ink">Thank you, {sent.name}!</p>
                <p className="mt-2 max-w-[34ch] text-[14.5px] leading-relaxed text-body">
                  Your enquiry{sent.lines.length ? ` for ${sent.lines.length} item${sent.lines.length > 1 ? "s" : ""}` : ""} has been
                  sent. Our team will call you shortly with a layout and quotation.
                </p>
                <p className="mt-4 text-[13px] text-muted">
                  Need it faster? Call{" "}
                  <a href={CONTACT.phoneHref} className="font-bold text-ink underline decoration-brand underline-offset-4">
                    {CONTACT.phoneDisplay}
                  </a>
                </p>
                <Button variant="dark" className="mt-7" onClick={() => setDrawer(false)}>
                  Continue browsing
                </Button>
              </div>
            ) : (
              <form onSubmit={submit} aria-busy={isSending} className="flex min-h-0 flex-1 flex-col">
                <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
                  <div className="flex items-center justify-between">
                    <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-ink">
                      Your list <span className="text-muted">({items.length})</span>
                    </p>
                    {items.length > 0 && (
                      <button type="button" onClick={clear} className="text-[12.5px] font-semibold text-muted hover:text-brand-700">
                        Clear all
                      </button>
                    )}
                  </div>

                  {items.length === 0 ? (
                    <div className="mt-3 rounded-2xl border border-dashed border-line bg-soft/60 p-5">
                      <p className="text-[14px] font-semibold text-ink">Your quote list is empty.</p>
                      <p className="mt-1 text-[13px] leading-relaxed text-muted">
                        Add equipment from the catalogue or describe your project below for equipment recommendations.
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {CATEGORIES.slice(0, 4).map((c) => (
                          <Link
                            key={c.slug}
                            href={`/equipment?cat=${c.slug}`}
                            onClick={() => setDrawer(false)}
                            className="rounded-full border border-line bg-white px-3 py-1.5 text-[12px] font-semibold text-ink hover:border-ink"
                          >
                            {c.short}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <ul className="mt-3 space-y-2.5">
                      {items.map((i) => {
                        const p = i.kind === "product" ? productBySlug(i.id) : undefined;
                        const c = i.kind === "category" ? savedCategoryBySlug(i.id) : undefined;
                        if (!p && !c) return null;
                        return (
                          <li key={i.id} className="flex items-center gap-3 rounded-2xl border border-line p-2.5">
                            <span
                              className={`relative h-16 w-16 shrink-0 overflow-hidden rounded-xl ${p ? "stage" : ""}`}
                              style={c ? { background: c.bg } : undefined}
                            >
                              <img
                                src={p ? p.image : c!.tile}
                                alt=""
                                className={
                                  p
                                    ? "absolute inset-0 h-full w-full object-contain p-1.5"
                                    : "absolute left-1/2 top-[-6%] h-[150%] w-auto max-w-none -translate-x-1/2"
                                }
                              />
                            </span>
                            <div className="min-w-0 flex-1">
                              <p className="line-clamp-2 text-[13.5px] font-bold leading-snug text-ink">
                                {p ? p.title : `${c!.name}`}
                              </p>
                              <p className="mt-0.5 text-[11.5px] font-medium text-muted">
                                {p ? p.ref : "Catalogue & pricing request"}
                              </p>
                              {p && (
                                <div className="mt-1.5 inline-flex items-center rounded-full border border-line">
                                  <button
                                    type="button"
                                    onClick={() => setQty(i.id, i.qty - 1)}
                                    aria-label="Decrease quantity"
                                    className="flex h-7 w-7 items-center justify-center text-ink hover:text-brand-700"
                                  >
                                    <Minus className="h-3.5 w-3.5" />
                                  </button>
                                  <span className="w-7 text-center text-[13px] font-bold text-ink tnum">{i.qty}</span>
                                  <button
                                    type="button"
                                    onClick={() => setQty(i.id, i.qty + 1)}
                                    aria-label="Increase quantity"
                                    className="flex h-7 w-7 items-center justify-center text-ink hover:text-brand-700"
                                  >
                                    <Plus className="h-3.5 w-3.5" />
                                  </button>
                                </div>
                              )}
                            </div>
                            <button
                              type="button"
                              onClick={() => remove(i.id)}
                              aria-label="Remove"
                              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-muted transition hover:bg-brand-50 hover:text-brand-700"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}

                  <p className="mt-7 text-[13px] font-bold uppercase tracking-[0.12em] text-ink">Your details</p>
                  <div className="mt-3 grid grid-cols-2 gap-3">
                    <label className="col-span-2 block text-[12.5px] font-semibold text-ink sm:col-span-1">
                      Full name *
                      <input required value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} className={field} placeholder="Your name" />
                    </label>
                    <label className="col-span-2 block text-[12.5px] font-semibold text-ink sm:col-span-1">
                      Phone *
                      <input
                        required
                        type="tel"
                        inputMode="tel"
                        pattern="[0-9+\s\-]{8,16}"
                        value={f.phone}
                        onChange={(e) => setF({ ...f, phone: e.target.value })}
                        className={field}
                        placeholder="+91"
                      />
                    </label>
                    <label className="col-span-2 block text-[12.5px] font-semibold text-ink">
                      Email
                      <input type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} className={field} placeholder="name@company.com" />
                    </label>
                    <label className="col-span-2 block text-[12.5px] font-semibold text-ink sm:col-span-1">
                      Organisation
                      <input value={f.org} onChange={(e) => setF({ ...f, org: e.target.value })} className={field} placeholder="School, society, firm…" />
                    </label>
                    <label className="col-span-2 block text-[12.5px] font-semibold text-ink sm:col-span-1">
                      City
                      <input value={f.city} onChange={(e) => setF({ ...f, city: e.target.value })} className={field} placeholder="Site location" />
                    </label>
                    <label className="col-span-2 block text-[12.5px] font-semibold text-ink">
                      Project type
                      <select value={f.sector} onChange={(e) => setF({ ...f, sector: e.target.value })} className={`${field} cursor-pointer`}>
                        <option value="">Select…</option>
                        {SECTORS.map((s) => (
                          <option key={s}>{s}</option>
                        ))}
                      </select>
                    </label>
                    <label className="col-span-2 block text-[12.5px] font-semibold text-ink">
                      Requirement / site details
                      <textarea
                        rows={3}
                        value={f.note}
                        onChange={(e) => setF({ ...f, note: e.target.value })}
                        className={`${field} h-auto resize-none py-2.5`}
                        placeholder="Area size, number of stations, colours, timeline…"
                      />
                    </label>
                  </div>
                </div>

                <div className="space-y-2 border-t border-line bg-white px-5 py-4 sm:px-6">
                  {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
                  <Button type="submit" disabled={isSending} size="lg" className="w-full">
                    {isSending ? "Sending…" : "Submit enquiry"} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Button>
                  <Button variant="wa" size="md" className="w-full" external={waLink(waText)}>
                    <WhatsAppIcon className="h-4 w-4" /> Send list on WhatsApp
                  </Button>
                </div>
              </form>
            )}
          </m.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

/* ============================================================ toast + FAB */
function Toast() {
  const toast = useToastState();
  const { setDrawer } = useStoreActions();
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-[65] flex justify-center px-4 sm:justify-start sm:pl-6">
      <AnimatePresence>
        {toast && (
          <m.div
            key={toast.id}
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: EASE }}
            className="pointer-events-auto flex max-w-[460px] items-center gap-3 rounded-full bg-deep py-2 pl-2 pr-2 text-white shadow-pop"
            role="status"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-wa text-[#073b1d]">
              <Check className="h-4 w-4" />
            </span>
            <span className="line-clamp-1 text-[13.5px] font-medium">{toast.msg}</span>
            <button
              onClick={() => setDrawer(true)}
              className="shrink-0 rounded-full bg-surface px-3.5 py-1.5 text-[12.5px] font-bold text-ink transition hover:bg-accent hover:text-white"
            >
              View list
            </button>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function WhatsAppFab() {
  return (
    <a
      href={waLink("Hello Athletic Trends, I would like to know more about your equipment.")}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-5 right-5 z-[60] flex items-center gap-2"
    >
      <span className="pointer-events-none hidden translate-x-2 rounded-full bg-surface px-3.5 py-2 text-[13px] font-bold text-ink opacity-0 shadow-card transition-[transform,opacity] duration-200 group-hover:translate-x-0 group-hover:opacity-100 sm:block">
        Chat with us
      </span>
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-wa text-white shadow-[0_14px_30px_-10px_rgba(37,211,102,0.8)] transition-transform group-hover:scale-105">
        <span className="ping-soft absolute inset-0 rounded-full bg-wa/50" />
        <WhatsAppIcon className="relative h-7 w-7" />
      </span>
    </a>
  );
}

export function Overlays() {
  return (
    <>
      <QuickView />
      <QuoteDrawer />
      <Toast />
      <WhatsAppFab />
    </>
  );
}
