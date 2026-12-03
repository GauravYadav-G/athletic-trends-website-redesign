import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ClipboardList,
  Eye,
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
  productBySlug,
  waLink,
  type Product,
} from "../data/catalog";
import { href } from "../lib/router";
import { useStore } from "../lib/store";
import { Button, EASE, WhatsAppIcon } from "./ui";

/* ============================================================ product card */
export function ProductCard({ p }: { p: Product }) {
  const { has, add, notify, setQuick, setDrawer } = useStore();
  const inQuote = has(p.slug);

  const onAdd = () => {
    if (inQuote) return setDrawer(true);
    add(p.slug, "product");
    notify(`${p.title} added to your quote list`);
  };

  return (
    <article className="group relative flex h-full flex-col rounded-[24px] border border-line bg-surface p-2 transition-all duration-300 hover:-translate-y-1 hover:border-transparent hover:shadow-lift">
      <div className="stage relative aspect-square overflow-hidden rounded-[18px]">
        <a href={href(`/product/${p.slug}`)} aria-label={p.name} className="absolute inset-0 z-[1]" />
        <img
          src={p.image}
          alt={p.name}
          loading="lazy"
          className="product-shadow absolute inset-0 h-full w-full object-contain p-[11%] transition-transform duration-500 ease-out group-hover:scale-[1.06]"
        />
        <span className="absolute left-3 top-3 z-[2] rounded-full bg-surface/95 px-2.5 py-1 text-[11px] font-bold text-ink shadow-sm">
          {p.type}
        </span>
        {p.users && (
          <span className="absolute bottom-3 left-3 z-[2] inline-flex items-center gap-1 rounded-full bg-deep/85 px-2.5 py-1 text-[11px] font-semibold text-white">
            <Users className="h-3 w-3" />
            {p.users}
          </span>
        )}
        <div className="absolute right-3 top-3 z-[2] flex flex-col gap-2 transition-all duration-300 lg:translate-x-3 lg:opacity-0 lg:group-hover:translate-x-0 lg:group-hover:opacity-100 lg:group-focus-within:translate-x-0 lg:group-focus-within:opacity-100">
          <button
            onClick={() => setQuick(p.slug)}
            aria-label={`Quick view: ${p.title}`}
            title="Quick view"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-surface text-ink shadow-card transition hover:bg-deep hover:text-white"
          >
            <Eye className="h-4 w-4" />
          </button>
          <a
            href={waLink(`Hello Athletic Trends, please share a quotation for the ${p.name} (${p.ref}).`)}
            target="_blank"
            rel="noreferrer"
            aria-label={`Enquire on WhatsApp: ${p.title}`}
            title="Enquire on WhatsApp"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-surface text-[#89dfac] shadow-card transition hover:bg-wa hover:text-white"
          >
            <WhatsAppIcon className="h-4 w-4" />
          </a>
        </div>
        <button
          onClick={() => setQuick(p.slug)}
          className="absolute inset-x-3 bottom-3 z-[2] hidden h-9 items-center justify-center gap-2 rounded-full bg-surface/95 text-[12.5px] font-bold text-ink opacity-0 shadow-card transition-all duration-300 hover:bg-deep hover:text-white lg:flex lg:translate-y-2 lg:group-hover:translate-y-0 lg:group-hover:opacity-100"
        >
          <Eye className="h-4 w-4" /> Quick view
        </button>
      </div>

      <div className="flex flex-1 flex-col px-2.5 pb-2.5 pt-4">
        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-brand-700">
          {p.ref}
          <span className="hidden sm:inline"> · Outdoor Gym</span>
        </p>
        <h3 className="mt-1.5 text-[15.5px] font-bold leading-snug text-ink">
          <a href={href(`/product/${p.slug}`)} className="transition-colors hover:text-brand-700">
            {p.title}
          </a>
        </h3>
        <p className="mt-1 line-clamp-1 text-[12.5px] text-muted">{p.aka ? `Also: ${p.aka}` : p.focus}</p>
        <div className="mt-auto flex flex-col items-stretch gap-2 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-[12px] font-semibold text-muted sm:text-[12.5px]">Price on request</span>
          <button
            onClick={onAdd}
            className={`inline-flex h-9 items-center justify-center gap-1.5 rounded-full px-3.5 text-[12.5px] font-bold transition-all ${
              inQuote ? "bg-mint text-[#89dfac] hover:bg-mint" : "bg-deep text-white hover:bg-accent"
            }`}
          >
            {inQuote ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
            {inQuote ? "Added" : "Add to quote"}
          </button>
        </div>
      </div>
    </article>
  );
}

/* ================================================================ perks */
export const PERKS = [
  { icon: ShieldCheck, text: "Powder-coated, weatherproof steel" },
  { icon: Wrench, text: "Multiple quality checks before dispatch" },
  { icon: Truck, text: "Supply & installation across India" },
];

/* ============================================================= quick view */
function QuickView() {
  const { quick, setQuick, add, has, notify, setDrawer } = useStore();
  const p = quick ? productBySlug(quick) : undefined;

  useEffect(() => {
    if (!quick) return;
    const on = (e: KeyboardEvent) => e.key === "Escape" && setQuick(null);
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, [quick, setQuick]);

  return (
    <AnimatePresence>
      {p && (
        <div className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6">
          <motion.div
            className="absolute inset-0 bg-deep/55 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setQuick(null)}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={p.name}
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.98 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="relative grid max-h-[92vh] w-full max-w-[980px] overflow-y-auto rounded-t-[28px] bg-surface shadow-pop sm:rounded-[28px] md:grid-cols-[1.05fr_1fr]"
          >
            <button
              onClick={() => setQuick(null)}
              autoFocus
              aria-label="Close quick view"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-surface text-ink shadow-card transition hover:bg-deep hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="stage relative aspect-[4/3] md:aspect-auto md:min-h-[540px]">
              <img
                src={p.image}
                alt={p.name}
                className="product-shadow absolute inset-0 h-full w-full object-contain p-[10%]"
              />
              <span className="absolute left-5 top-5 rounded-full bg-surface px-3 py-1.5 text-[11.5px] font-bold text-ink shadow-sm">
                Catalogue ref · {p.ref}
              </span>
            </div>
            <div className="flex flex-col p-6 sm:p-8">
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-brand-50 px-3 py-1 text-[12px] font-bold text-brand-800">Outdoor Gym</span>
                <span className="rounded-full bg-soft px-3 py-1 text-[12px] font-bold text-ink">{p.type}</span>
                {p.users && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-soft px-3 py-1 text-[12px] font-bold text-ink">
                    <Users className="h-3.5 w-3.5" /> {p.users}
                  </span>
                )}
              </div>
              <h2 className="mt-4 text-[clamp(1.4rem,2.4vw,1.9rem)] font-extrabold leading-tight">{p.title}</h2>
              {p.aka && <p className="mt-1.5 text-[14px] font-medium text-muted">Also known as {p.aka}</p>}
              <p className="mt-4 text-[14.5px] leading-relaxed text-body">{p.description}</p>
              <p className="mt-4 text-[13px] font-semibold text-ink">
                <span className="text-muted">Focus:</span> {p.focus}
              </p>
              <ul className="mt-5 space-y-2 border-t border-line pt-5">
                {PERKS.map(({ icon: I, text }) => (
                  <li key={text} className="flex items-center gap-2.5 text-[13.5px] text-ink">
                    <I className="h-4 w-4 text-brand-700" /> {text}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-col gap-2.5 pt-7 sm:flex-row">
                <Button
                  className="flex-1"
                  onClick={() => {
                    if (!has(p.slug)) {
                      add(p.slug, "product");
                      notify(`${p.title} added to your quote list`);
                    }
                    setQuick(null);
                    setDrawer(true);
                  }}
                >
                  <ClipboardList className="h-4 w-4" /> {has(p.slug) ? "View quote list" : "Add to quote"}
                </Button>
                <Button
                  variant="wa"
                  className="flex-1"
                  external={waLink(`Hello Athletic Trends, please share a quotation for the ${p.name} (${p.ref}).`)}
                >
                  <WhatsAppIcon className="h-4 w-4" /> WhatsApp
                </Button>
              </div>
              <a
                href={href(`/product/${p.slug}`)}
                onClick={() => setQuick(null)}
                className="group mt-4 inline-flex items-center gap-1.5 self-start text-[13.5px] font-bold text-ink"
              >
                View full details
                <ArrowRight className="h-4 w-4 text-brand-700 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </motion.div>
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
  const c = categoryBySlug(id);
  return c ? `• Catalogue & pricing: ${c.name}` : null;
}

function QuoteDrawer() {
  const { drawer, setDrawer, items, remove, setQty, clear } = useStore();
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

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSent({ name: f.name.split(" ")[0] || "there", lines });
    clear();
    setF({ name: "", phone: "", email: "", org: "", city: "", sector: "", note: "" });
  };

  const field =
    "mt-1.5 h-11 w-full rounded-xl border border-line bg-surface px-3.5 text-[14px] text-ink placeholder:text-muted/70 transition focus:border-ink/40 focus:outline-none focus:ring-4 focus:ring-brand/10";

  return (
    <AnimatePresence>
      {drawer && (
        <div className="fixed inset-0 z-[70]">
          <motion.div
            className="absolute inset-0 bg-deep/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDrawer(false)}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Quote list"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: EASE }}
            className="absolute inset-y-0 right-0 flex w-full max-w-[480px] flex-col bg-surface shadow-pop"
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
                className="flex h-10 w-10 items-center justify-center rounded-full bg-soft text-ink transition hover:bg-deep hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {sent ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-mint text-[#89dfac]">
                  <CheckCircle2 className="h-8 w-8" />
                </span>
                <p className="mt-5 text-[22px] font-extrabold text-ink">Thank you, {sent.name}!</p>
                <p className="mt-2 max-w-[34ch] text-[14.5px] leading-relaxed text-body">
                  Your enquiry{sent.lines.length ? ` for ${sent.lines.length} item${sent.lines.length > 1 ? "s" : ""}` : ""} has been
                  recorded. Our team will call you shortly with a layout and quotation.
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
              <form onSubmit={submit} className="flex min-h-0 flex-1 flex-col">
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
                        Add products from the shop — or simply describe your project below and we'll recommend equipment.
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {CATEGORIES.slice(0, 4).map((c) => (
                          <a
                            key={c.slug}
                            href={href(`/shop?cat=${c.slug}`)}
                            onClick={() => setDrawer(false)}
                            className="rounded-full border border-line bg-surface px-3 py-1.5 text-[12px] font-semibold text-ink hover:border-ink"
                          >
                            {c.short}
                          </a>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <ul className="mt-3 space-y-2.5">
                      {items.map((i) => {
                        const p = i.kind === "product" ? productBySlug(i.id) : undefined;
                        const c = i.kind === "category" ? categoryBySlug(i.id) : undefined;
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

                <div className="space-y-2 border-t border-line bg-surface px-5 py-4 sm:px-6">
                  <Button type="submit" size="lg" className="w-full">
                    Submit enquiry <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Button>
                  <Button variant="wa" size="md" className="w-full" external={waLink(waText)}>
                    <WhatsAppIcon className="h-4 w-4" /> Send list on WhatsApp
                  </Button>
                </div>
              </form>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

/* ============================================================ toast + FAB */
function Toast() {
  const { toast, setDrawer } = useStore();
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-[65] flex justify-center px-4 sm:justify-start sm:pl-6">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.3, ease: EASE }}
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
          </motion.div>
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
      <span className="pointer-events-none hidden translate-x-2 rounded-full bg-surface px-3.5 py-2 text-[13px] font-bold text-ink opacity-0 shadow-card transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:block">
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
