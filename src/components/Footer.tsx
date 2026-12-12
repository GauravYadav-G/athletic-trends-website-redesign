import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { CATEGORIES, CONTACT, SOLUTIONS } from "../data/catalog";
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

  return (
    <footer className="relative isolate overflow-hidden bg-deep text-white/65">
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-brand/50 to-transparent"
      />
      <Container>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-14 lg:grid-cols-[1.5fr_0.9fr_1.1fr_1fr_1.4fr] lg:gap-8">
          <div className="col-span-2 sm:col-span-1">
            <Logo light />
            <p className="mt-5 max-w-[36ch] text-[15px] leading-7">
              Designing and manufacturing durable outdoor gym and playground equipment for parks, schools and
              communities nationwide. <span className="text-white/90">Get Moving, Get Fit, Feel Great.</span>
            </p>
            <SocialIcons light className="mt-5" />
          </div>

          <Col title="Quick links">
            {[
              ["Home", "/"],
              ["Equipment", "/equipment"],
              ["Gallery", "/gallery"],
              ["Blog", "/blog"],
              ["Careers", "/careers"],
              ["About Us", "/about"],
              ["Contact Us", "/contact"],
            ].map(([l, to]) => (
              <li key={to}>
                <Link href={to} className={linkCls}>
                  {l}
                </Link>
              </li>
            ))}
            <li>
              <button onClick={() => setDrawer(true)} className={`${linkCls} font-semibold !text-brand`}>
                Request a quote <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </li>
          </Col>

          <Col title="Categories" className="hidden sm:block">
            {CATEGORIES.filter((category, index) => index < 6 || category.slug === "dustbins").map((c) => (
              <li key={c.slug}>
                <Link href={`/equipment?cat=${c.slug}`} className={linkCls}>
                  {c.short}
                </Link>
              </li>
            ))}
          </Col>

          <Col title="Solutions">
            {SOLUTIONS.map((s) => (
              <li key={s.slug}>
                <Link href={`/solutions/${s.slug}`} className={linkCls}>
                  {s.label}
                </Link>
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
          <p className="text-white/55">
            Designed and developed by{" "}
            <a
              href="http://arkatechnovation.com/"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-white/80 transition-colors hover:text-brand"
            >
              Arka Technovation Private Limited
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
}
