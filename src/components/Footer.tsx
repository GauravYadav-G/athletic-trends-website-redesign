import { useState, type FormEvent, type ReactNode } from "react";
import { ArrowRight, Check, Mail, MapPin, Phone, Send } from "lucide-react";
import { CATEGORIES, CONTACT, SOLUTIONS } from "../data/catalog";
import { href } from "../lib/router";
import { useStore } from "../lib/store";
import { Logo } from "./Header";
import { Container, SocialIcons } from "./ui";

function Col({ title, children, className = "" }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-white">{title}</p>
      <ul className="mt-5 space-y-3 text-[14px]">{children}</ul>
    </div>
  );
}

const linkCls = "inline-flex items-center gap-1.5 text-white/65 transition-colors hover:text-white";

export default function Footer() {
  const { setDrawer } = useStore();
  const [email, setEmail] = useState("");
  const [ok, setOk] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setOk(true);
    setEmail("");
  };

  return (
    <footer className="bg-deep text-white/65">
      <Container className="pt-14 lg:pt-16">
        {/* newsletter */}
        <div className="relative overflow-hidden rounded-[28px] bg-accent px-6 py-8 sm:px-10 sm:py-10">
          <span className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full bg-white/15" />
          <span className="pointer-events-none absolute -bottom-28 right-40 h-56 w-56 rounded-full bg-white/10" />
          <div className="relative grid items-center gap-6 lg:grid-cols-[1fr_minmax(0,480px)]">
            <div>
              <h2 className="text-[clamp(1.5rem,2.6vw,2.1rem)] font-extrabold leading-tight !text-white">
                Subscribe to our newsletter
              </h2>
              <p className="mt-1.5 text-[15px] font-semibold text-ink/85">
                Get the latest product launches, project stories and offers.
              </p>
            </div>
            {ok ? (
              <p className="flex h-14 items-center gap-3 rounded-full bg-surface px-5 text-[14.5px] font-bold text-ink">
                <Check className="h-5 w-5 text-[#89dfac]" /> You're subscribed — thank you!
              </p>
            ) : (
              <form onSubmit={submit} className="flex h-14 items-center rounded-full bg-surface p-1.5 shadow-[0_18px_40px_-18px_rgba(19,19,22,0.5)]">
                <Mail className="ml-3 h-5 w-5 shrink-0 text-muted" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  aria-label="Email address"
                  className="h-full min-w-0 flex-1 bg-transparent px-3 text-[14.5px] text-ink placeholder:text-muted focus:outline-none"
                />
                <button
                  type="submit"
                  className="flex h-full shrink-0 items-center gap-2 rounded-full bg-deep px-5 text-[14px] font-bold text-white transition hover:bg-ink-2"
                >
                  <span className="hidden sm:inline">Subscribe</span>
                  <Send className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* columns */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-14 lg:grid-cols-[1.5fr_0.9fr_1.1fr_1fr_1.4fr] lg:gap-8">
          <div className="col-span-2 sm:col-span-1">
            <Logo light />
            <p className="mt-5 max-w-[34ch] text-[14px] leading-relaxed">
              Designing and manufacturing durable outdoor gym and playground equipment for parks, schools and
              communities nationwide. <span className="text-white/90">Get Moving, Get Fit, Feel Great.</span>
            </p>
            <SocialIcons light className="mt-6" />
          </div>

          <Col title="Quick links">
            {[
              ["Home", "/"],
              ["Shop", "/shop"],
              ["About Us", "/about"],
              ["Contact Us", "/contact"],
            ].map(([l, to]) => (
              <li key={to}>
                <a href={href(to)} className={linkCls}>
                  {l}
                </a>
              </li>
            ))}
            <li>
              <button onClick={() => setDrawer(true)} className={`${linkCls} font-semibold !text-brand`}>
                Request a quote <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </li>
          </Col>

          <Col title="Categories" className="hidden sm:block">
            {CATEGORIES.slice(0, 6).map((c) => (
              <li key={c.slug}>
                <a href={href(`/shop?cat=${c.slug}`)} className={linkCls}>
                  {c.short}
                </a>
              </li>
            ))}
          </Col>

          <Col title="Solutions">
            {SOLUTIONS.map((s) => (
              <li key={s.slug}>
                <a href={href(`/solutions/${s.slug}`)} className={linkCls}>
                  {s.label}
                </a>
              </li>
            ))}
          </Col>

          <Col title="Contact us" className="col-span-2 sm:col-span-1">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <span className="leading-relaxed">{CONTACT.hq.join(", ")}</span>
            </li>
            <li>
              <a href={CONTACT.phoneHref} className={`${linkCls} gap-3 font-semibold !text-white`}>
                <Phone className="h-4 w-4 text-brand" />
                <span className="tnum">{CONTACT.phoneDisplay}</span>
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT.email}`} className={`${linkCls} gap-3`}>
                <Mail className="h-4 w-4 text-brand" />
                {CONTACT.email}
              </a>
            </li>
          </Col>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/10 py-6 text-[12.5px] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Athletic Trends Industries. All rights reserved.</p>
          <p className="tnum text-white/50">
            GSTIN {CONTACT.gst} · IEC {CONTACT.iec}
          </p>
        </div>
      </Container>
    </footer>
  );
}
