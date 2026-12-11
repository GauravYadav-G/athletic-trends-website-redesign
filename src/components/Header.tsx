import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, m } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  ClipboardList,
  LayoutGrid,
  Mail,
  MapPin,
  Menu,
  Phone,
  Search,
  Sparkles,
  Truck,
  X,
} from "lucide-react";
import { CATEGORIES, CONTACT, LOGO, SOLUTIONS, waLink } from "../data/catalog";
import { navigate, type Route } from "../lib/router";
import { useQuoteCount, useStoreActions } from "../lib/store";
import { Button, Container, EASE, WhatsAppIcon } from "./ui";

/* ------------------------------------------------------------------ logo */
export function Logo({ light = false, compact = false }: { light?: boolean; compact?: boolean }) {
  return (
    <Link href={"/"} className="flex shrink-0 items-center gap-2.5 sm:gap-3">
      <img
        src={LOGO}
        alt=""
        width={48}
        height={48}
        className={`${compact ? "h-10 w-10" : "h-10 w-10 sm:h-12 sm:w-12"} shrink-0 object-contain`}
      />
      <span className="leading-none">
        <span
          className={`block whitespace-nowrap text-[15px] font-extrabold tracking-[-0.02em] sm:text-[17px] ${
            light ? "text-white" : "text-ink"
          }`}
        >
          Athletic Trends
        </span>
        <span
          className={`mt-1 block whitespace-nowrap text-[9px] font-bold uppercase tracking-[0.14em] sm:text-[10px] sm:tracking-[0.18em] ${
            light ? "text-white/55" : "text-muted"
          }`}
        >
          Industries · Est. 2018
        </span>
      </span>
    </Link>
  );
}

/* ---------------------------------------------------------------- search */
function SearchBar({ onDone, className = "" }: { onDone?: () => void; className?: string }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("");
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const p = new URLSearchParams();
    if (cat) p.set("cat", cat);
    if (q.trim()) p.set("q", q.trim());
    const qs = p.toString();
    navigate(`/equipment${qs ? `?${qs}` : ""}`);
    onDone?.();
  };
  return (
    <form
      onSubmit={submit}
      role="search"
      className={`flex h-12 items-center rounded-full border border-line bg-soft px-1.5 transition focus-within:border-ink/25 focus-within:bg-surface focus-within:shadow-card ${className}`}
    >
      <div className="relative hidden shrink-0 sm:block">
        <select
          value={cat}
          onChange={(e) => setCat(e.target.value)}
          aria-label="Search within category"
          className="h-9 max-w-[170px] cursor-pointer appearance-none truncate rounded-full bg-surface pl-4 pr-9 text-[13px] font-semibold text-ink shadow-[0_0_0_1px_var(--color-line)] focus:outline-none"
        >
          <option value="">All Categories</option>
          {CATEGORIES.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.short}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
      </div>
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        type="search"
        placeholder="Search outdoor gyms, swings, slides…"
        aria-label="Search products"
        className="h-full min-w-0 flex-1 bg-transparent px-4 text-[14px] text-ink placeholder:text-muted focus:outline-none"
      />
      <button
        type="submit"
        aria-label="Search"
        className="flex h-9 shrink-0 items-center justify-center gap-2 rounded-full bg-accent px-3 text-white transition hover:bg-[#60451d] sm:px-4"
      >
        <Search className="h-4 w-4" />
        <span className="hidden text-[13px] font-semibold sm:inline">Search</span>
      </button>
    </form>
  );
}

/* ----------------------------------------------------- hover dropdown util */
function useDismiss(open: boolean, close: () => void) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDoc);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDoc);
    };
  }, [open, close]);
  return ref;
}

function Panel({ children }: { children: ReactNode }) {
  return (
    <m.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.18, ease: EASE }}
      className="absolute left-0 top-full z-50 pt-3"
    >
      {children}
    </m.div>
  );
}

/* --------------------------------------------------------- categories mega */
function CategoriesMenu() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(CATEGORIES[0].slug);
  const ref = useDismiss(open, () => setOpen(false));
  const cat = CATEGORIES.find((c) => c.slug === active) ?? CATEGORIES[0];

  return (
    <div ref={ref} className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="true"
        className="flex h-11 items-center gap-2.5 rounded-full bg-deep pl-4 pr-4 text-[14px] font-semibold text-white transition hover:bg-ink-2"
      >
        <LayoutGrid className="h-4 w-4 text-brand" />
        All Categories
        <ChevronDown className={`h-4 w-4 opacity-70 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      <AnimatePresence>
        {open && (
          <Panel>
            <div className="grid w-[880px] grid-cols-[1fr_310px] overflow-hidden rounded-[28px] border border-line bg-surface shadow-pop">
              <ul className="grid grid-cols-2 content-start gap-x-1 gap-y-0.5 p-4">
                {CATEGORIES.map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={`/equipment?cat=${c.slug}`}
                      onMouseEnter={() => setActive(c.slug)}
                      onFocus={() => setActive(c.slug)}
                      onClick={() => setOpen(false)}
                      className={`group flex items-center gap-3 rounded-2xl px-2.5 py-2 text-[13.5px] font-semibold transition-colors ${
                        active === c.slug ? "bg-soft text-ink" : "text-body hover:text-ink"
                      }`}
                    >
                      <span
                        className="relative h-9 w-9 shrink-0 overflow-hidden rounded-xl ring-1 ring-black/5"
                        style={{ background: c.bg }}
                      >
                        <img
                          src={c.tile}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          className="absolute left-1/2 top-[-6%] h-[150%] w-auto max-w-none -translate-x-1/2"
                        />
                      </span>
                      <span className="leading-tight">{c.name}</span>
                      <ChevronRight
                        className={`ml-auto h-4 w-4 shrink-0 transition ${
                          active === c.slug ? "translate-x-0 text-brand-700 opacity-100" : "-translate-x-1 opacity-0"
                        }`}
                      />
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="flex flex-col p-5" style={{ background: cat.bg }}>
                <div className="r-tile overflow-hidden bg-surface shadow-card">
                  <img src={cat.tile} alt={cat.name} decoding="async" className="block w-full" />
                </div>
                <p className="mt-4 text-[13.5px] leading-relaxed text-ink/75">{cat.blurb}</p>
                <Link
                  href={`/equipment?cat=${cat.slug}`}
                  onClick={() => setOpen(false)}
                  className="group mt-auto inline-flex items-center gap-2 pt-4 text-[13.5px] font-bold text-ink"
                >
                  Explore {cat.short}
                  <ArrowRight className="h-4 w-4 text-brand-700 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </Panel>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------------------------------- solutions dropdown */
function SolutionsMenu({ active }: { active: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useDismiss(open, () => setOpen(false));
  return (
    <div ref={ref} className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="true"
        className={`flex h-11 items-center gap-1.5 px-3.5 text-[13.5px] font-semibold tracking-[-0.005em] transition-colors ${
          active ? "text-brand-700" : "text-ink hover:text-brand-700"
        }`}
      >
        Solutions
        <ChevronDown className={`h-4 w-4 opacity-60 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence>
        {open && (
          <Panel>
            <div className="grid w-[560px] grid-cols-2 gap-2 rounded-[24px] border border-line bg-surface p-3 shadow-pop">
              {SOLUTIONS.map((s) => (
                <Link
                  key={s.slug}
                  href={`/solutions/${s.slug}`}
                  onClick={() => setOpen(false)}
                  className="group flex items-center gap-3 rounded-2xl p-2 transition-colors hover:bg-soft"
                >
                  <img src={s.image} alt="" loading="lazy" className="h-14 w-20 shrink-0 rounded-xl object-cover" />
                  <span>
                    <span className="block text-[14px] font-bold text-ink group-hover:text-brand-700">{s.label}</span>
                    <span className="mt-0.5 block text-[12px] leading-snug text-muted">{s.points[0]?.title}</span>
                  </span>
                </Link>
              ))}
            </div>
          </Panel>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------------------------------------------------------------- header */
const LINKS = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Equipment", to: "/equipment" },
  { label: "Gallery", to: "/gallery" },
  { label: "Blog", to: "/blog" },
  { label: "Careers", to: "/careers" },
  { label: "Contact Us", to: "/contact" },
];

export default function Header({ route }: { route: Route }) {
  const count = useQuoteCount();
  const { setDrawer } = useStoreActions();
  const [scrolled, setScrolled] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [mSearch, setMSearch] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    setMobile(false);
    setMSearch(false);
  }, [route.path, route.query]);

  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobile]);

  const isActive = (to: string) => (to === "/" ? route.path === "/" : route.path.startsWith(to));

  const QuoteBtn = (
    <button
      onClick={() => setDrawer(true)}
      className="relative flex h-11 items-center gap-2 rounded-full border border-line/70 bg-soft/60 px-3 text-ink transition hover:border-ink hover:bg-surface xl:px-4"
      aria-label={`Open quote list, ${count} items`}
    >
      <ClipboardList className="h-5 w-5" />
      <span className="hidden text-[13.5px] font-semibold xl:inline">Quote list</span>
      <AnimatePresence>
        {count > 0 && (
          <m.span
            key={count}
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={{ type: "spring", stiffness: 500, damping: 28 }}
            className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[11px] font-bold text-white ring-2 ring-white tnum"
          >
            {count}
          </m.span>
        )}
      </AnimatePresence>
    </button>
  );

  return (
    <>
      {/* top bar */}
      <div data-site-header-row className="bg-deep text-white/75">
        <Container className="flex h-10 items-center justify-between gap-4 text-[12.5px] lg:h-8">
          <p className="flex min-w-0 items-center gap-2 truncate">
            <Truck className="h-4 w-4 shrink-0 text-brand" />
            <span className="truncate">
              <span className="font-semibold text-white">Manufacturer &amp; exporter</span>
              <span className="hidden sm:inline"> · Outdoor gym &amp; playground equipment · Supply &amp; installation across India</span>
            </span>
          </p>
          <div className="flex shrink-0 items-center gap-5">
            <a href={CONTACT.phoneHref} className="flex items-center gap-1.5 font-semibold text-white transition hover:text-brand">
              <Phone className="h-3.5 w-3.5" />
              <span className="tnum">{CONTACT.phoneDisplay}</span>
            </a>
            <a href={`mailto:${CONTACT.email}`} className="hidden items-center gap-1.5 transition hover:text-white md:flex">
              <Mail className="h-3.5 w-3.5" />
              {CONTACT.email}
            </a>
          </div>
        </Container>
      </div>

      {/* sticky header */}
      <header
        data-site-header-row
        className={`sticky top-0 z-40 bg-surface transition-shadow duration-300 ${
          scrolled ? "shadow-[0_8px_30px_-12px_rgba(19,19,22,0.18)]" : ""
        }`}
      >
        <Container className="flex h-[68px] items-center gap-3 lg:h-16 lg:gap-6">
          <Logo />
          <div className="hidden min-w-0 flex-1 lg:block">
            <SearchBar className="w-full" />
          </div>
          <div className="ml-auto flex items-center gap-2 sm:gap-2.5 lg:ml-0">
            <a href={CONTACT.phoneHref} className="hidden items-center gap-3 pr-2 xl:flex">
              <span className="relative flex h-11 w-11 items-center justify-center rounded-full bg-brand-50 text-brand-700">
                <span className="ping-soft absolute inset-0 rounded-full bg-brand/30" />
                <Phone className="relative h-[18px] w-[18px]" />
              </span>
              <span className="leading-tight">
                <span className="block text-[11.5px] font-medium text-muted">Call our experts</span>
                <span className="block text-[14.5px] font-bold text-ink tnum">{CONTACT.phoneDisplay}</span>
              </span>
            </a>
            <button
              onClick={() => setMSearch((s) => !s)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink lg:hidden"
              aria-label="Search"
              aria-expanded={mSearch}
            >
              <Search className="h-5 w-5" />
            </button>
            {QuoteBtn}
            <div className="hidden md:block">
              <Button
                onClick={() => setDrawer(true)}
                className="h-11 px-5 text-[13.5px] shadow-[0_12px_26px_-12px_rgba(121,89,37,0.75)]"
              >
                Request a quote
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Button>
            </div>
            <button
              onClick={() => setMobile(true)}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-deep text-white lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </Container>

        <AnimatePresence initial={false}>
          {mSearch && (
            <m.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: EASE }}
              className="overflow-hidden lg:hidden"
            >
              <Container className="pb-3">
                <SearchBar onDone={() => setMSearch(false)} />
              </Container>
            </m.div>
          )}
        </AnimatePresence>

        {/* nav row */}
        <div className="hidden border-t border-line lg:block">
          <Container className="flex h-[50px] items-center gap-2">
            <CategoriesMenu />
            <nav className="ml-1 flex items-center" aria-label="Primary">
              {LINKS.slice(0, 2).map((l) => (
                <Link
                  key={l.to}
                  href={l.to}
                  className={`group relative flex h-11 items-center px-3.5 text-[13.5px] font-semibold tracking-[-0.005em] transition-colors ${
                    isActive(l.to) ? "text-brand-800" : "text-ink hover:text-brand-800"
                  }`}
                >
                  {l.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-3.5 bottom-1 h-[2px] rounded-full bg-brand-600 transition-opacity duration-200 ${
                      isActive(l.to) ? "opacity-100" : "opacity-0 group-hover:opacity-40"
                    }`}
                  />
                </Link>
              ))}
              <SolutionsMenu active={route.path.startsWith("/solutions")} />
              {LINKS.slice(2).map((l) => (
                <Link
                  key={l.to}
                  href={l.to}
                  className={`group relative flex h-11 items-center px-3.5 text-[13.5px] font-semibold tracking-[-0.005em] transition-colors ${
                    isActive(l.to) ? "text-brand-800" : "text-ink hover:text-brand-800"
                  }`}
                >
                  {l.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-3.5 bottom-1 h-[2px] rounded-full bg-brand-600 transition-opacity duration-200 ${
                      isActive(l.to) ? "opacity-100" : "opacity-0 group-hover:opacity-40"
                    }`}
                  />
                </Link>
              ))}
            </nav>
            <button
              onClick={() => setDrawer(true)}
              className="group ml-auto flex items-center gap-2 rounded-full border border-brand-200/70 px-4 py-2 text-[12.5px] font-semibold text-brand-800 transition hover:border-brand-600 hover:bg-brand-50"
            >
              <Sparkles className="h-4 w-4" />
              Free site layout &amp; quotation
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </Container>
        </div>
      </header>

      {/* mobile drawer */}
      <AnimatePresence>
        {mobile && (
          <div className="fixed inset-0 z-[60] lg:hidden">
            <m.div
              className="absolute inset-0 bg-deep/60"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobile(false)}
            />
            <m.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 360, damping: 34 }}
              className="absolute inset-y-0 left-0 flex w-[88%] max-w-[380px] flex-col overflow-y-auto bg-surface"
            >
              <div className="flex items-center justify-between border-b border-line p-4">
                <Logo compact />
                <button
                  onClick={() => setMobile(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-soft text-ink"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="p-4">
                <SearchBar onDone={() => setMobile(false)} />
              </div>
              <nav className="px-2" aria-label="Mobile">
                {LINKS.map((l) => (
                  <Link
                    key={l.to}
                    href={l.to}
                    className={`flex items-center justify-between rounded-xl px-3 py-3 text-[15px] font-bold ${
                      isActive(l.to) ? "text-brand-700" : "text-ink"
                    }`}
                  >
                    {l.label}
                    <ChevronRight className="h-4 w-4 opacity-40" />
                  </Link>
                ))}
              </nav>
              <p className="eyebrow mt-4 px-5">Solutions</p>
              <div className="grid grid-cols-2 gap-2 p-4 pt-3">
                {SOLUTIONS.map((s) => (
                  <Link key={s.slug} href={`/solutions/${s.slug}`} className="overflow-hidden rounded-2xl bg-soft">
                    <img src={s.image} alt="" className="aspect-[3/2] w-full object-cover" loading="lazy" />
                    <span className="block px-3 py-2 text-[13px] font-bold text-ink">{s.label}</span>
                  </Link>
                ))}
              </div>
              <p className="eyebrow mt-2 px-5">Categories</p>
              <ul className="p-2">
                {CATEGORIES.map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={`/equipment?cat=${c.slug}`}
                      className="flex items-center gap-3 rounded-xl px-3 py-2 text-[14px] font-semibold text-body"
                    >
                      <span className="h-3 w-3 rounded-full ring-1 ring-black/10" style={{ background: c.bg }} />
                      {c.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-auto space-y-2 border-t border-line p-4">
                <Button external={waLink("Hello Athletic Trends, I would like a quotation.")} variant="wa" className="w-full">
                  <WhatsAppIcon className="h-5 w-5" /> Chat on WhatsApp
                </Button>
                <a href={CONTACT.phoneHref} className="flex items-center justify-center gap-2 py-2 text-[14px] font-bold text-ink">
                  <Phone className="h-4 w-4" /> {CONTACT.phoneDisplay}
                </a>
                <p className="flex items-start gap-2 text-[12px] leading-relaxed text-muted">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  {CONTACT.hq.join(", ")}
                </p>
              </div>
            </m.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
