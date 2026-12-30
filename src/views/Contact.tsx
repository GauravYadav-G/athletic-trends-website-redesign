import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, Building2, CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import { CONTACT, waLink } from "../data/catalog";
import { useEnquirySubmission } from "../lib/useEnquirySubmission";
import { gsap, prefersReducedMotion } from "../lib/gsap";
import { Button, Container, PageHero, SocialIcons, WhatsAppIcon } from "../components/ui";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const { send, isSending, error } = useEnquirySubmission();
  const gridRef = useRef<HTMLDivElement>(null);
  const field =
    "mt-1.5 h-12 w-full rounded-xl border border-line bg-surface px-4 text-[14.5px] text-ink placeholder:text-muted/70 transition focus:border-ink/40 focus:outline-none focus:ring-4 focus:ring-brand/10";

  useEffect(() => {
    const el = gridRef.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from("[data-contact-anim]", {
        opacity: 0,
        y: 22,
        duration: 0.72,
        stagger: 0.07,
        ease: "expo.out",
        clearProps: "transform,opacity",
      });
    }, el);
    return () => ctx.revert();
  }, []);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fields = Object.fromEntries(Array.from(new FormData(form), ([name, value]) => [name, String(value)]));
    if (await send("contact", fields)) {
      form.reset();
      setSent(true);
    }
  };

  const cards = [
    {
      icon: MapPin,
      title: "Athletic Trends headquarters",
      body: CONTACT.hq.join(", "),
      link: { label: "Get directions", href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.mapQuery)}` },
    },
    { icon: Phone, title: "Call us", body: CONTACT.phoneDisplay, link: { label: "Call now", href: CONTACT.phoneHref } },
    {
      icon: Mail,
      title: "Email us",
      body: `${CONTACT.email} · ${CONTACT.supportEmail}`,
      link: { label: "Write to us", href: `mailto:${CONTACT.email}` },
    },
    { icon: Building2, title: "Registered office", body: CONTACT.registered.join(", ") },
  ];

  return (
    <>
      <PageHero
        crumbs={[{ label: "Contact" }]}
        title="Let's plan your project"
        text="Questions about products, pricing or installation? Send us a message — or call and speak directly to our team."
      />

      <div ref={gridRef}>
      <Container className="grid gap-8 py-12 lg:grid-cols-[1fr_1.15fr] lg:gap-12 lg:py-16">
        <div className="space-y-3">
          {cards.map(({ icon: I, title, body, link }) => (
            <div
              key={title}
              data-contact-anim
              className="flex gap-4 rounded-[22px] border border-line/90 bg-surface p-5 transition-[border-color,box-shadow] hover:border-brand-600/35 hover:shadow-card"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-brand-100 bg-brand-50 text-brand-800">
                <I aria-hidden="true" className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-[14.5px] font-bold text-ink">{title}</p>
                <p className="mt-1 break-words text-[13.5px] leading-relaxed text-body">{body}</p>
                {link && (
                  <a
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-[13px] font-bold text-brand-700 hover:underline"
                  >
                    {link.label} <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          ))}
          <div data-contact-anim className="flex flex-wrap items-center justify-between gap-4 rounded-[22px] bg-deep p-5">
            <div>
              <p className="text-[15px] font-bold text-white">Prefer WhatsApp?</p>
              <p className="text-[13px] text-white/60">Share photos of your site for a faster quote.</p>
            </div>
            <Button variant="wa" external={waLink("Hello Athletic Trends, I'd like to discuss a project.")}>
              <WhatsAppIcon className="h-4 w-4" /> Chat now
            </Button>
          </div>
          <div className="flex items-center gap-4 px-1 pt-2">
            <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-ink">Follow us</p>
            <SocialIcons />
          </div>
        </div>

        <div data-contact-anim className="rounded-[28px] border border-line bg-surface p-6 shadow-card sm:p-8">
          {sent ? (
            <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-mint text-[#286343]">
                <CheckCircle2 className="h-8 w-8" />
              </span>
              <p className="mt-5 text-[24px] font-extrabold text-ink">Message sent</p>
              <p className="mt-2 max-w-[38ch] text-[15px] leading-relaxed text-body">
                Thank you for reaching out. A member of our team will get back to you shortly.
              </p>
              <Button variant="dark" className="mt-7" onClick={() => setSent(false)}>
                Send another message
              </Button>
            </div>
          ) : (
            <form onSubmit={submit} aria-busy={isSending}>
              <p className="text-[22px] font-extrabold text-ink">Send us a message</p>
              <p className="mt-1 text-[14px] text-muted">We usually respond within one business day.</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <label className="block text-[13px] font-semibold text-ink">
                  First name *
                  <input required name="first" className={field} placeholder="First name" autoComplete="given-name" />
                </label>
                <label className="block text-[13px] font-semibold text-ink">
                  Last name *
                  <input required name="last" className={field} placeholder="Last name" autoComplete="family-name" />
                </label>
                <label className="block text-[13px] font-semibold text-ink">
                  Email *
                  <input required type="email" name="email" className={field} placeholder="name@company.com" autoComplete="email" />
                </label>
                <label className="block text-[13px] font-semibold text-ink">
                  Phone
                  <input type="tel" name="phone" className={field} placeholder="+91" autoComplete="tel" />
                </label>
                <label className="block text-[13px] font-semibold text-ink sm:col-span-2">
                  I'm interested in
                  <select name="topic" className={`${field} cursor-pointer`} defaultValue="">
                    <option value="" disabled>
                      Select a topic…
                    </option>
                    <option>Outdoor gym equipment</option>
                    <option>Playground & multi play stations</option>
                    <option>Specially abled / inclusive equipment</option>
                    <option>CrossFit rigs & climbing walls</option>
                    <option>Flooring, benches & dustbins</option>
                    <option>Distributorship / export enquiry</option>
                  </select>
                </label>
                <label className="block text-[13px] font-semibold text-ink sm:col-span-2">
                  Message *
                  <textarea
                    required
                    name="message"
                    rows={5}
                    className={`${field} h-auto resize-none py-3`}
                    placeholder="Tell us about your site, quantities and timeline…"
                  />
                </label>
              </div>
              {error && <p role="alert" className="mt-4 text-sm text-red-700">{error}</p>}
              <Button type="submit" disabled={isSending} size="lg" className="mt-6 w-full sm:w-auto">
                {isSending ? "Sending…" : "Submit message"} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </form>
          )}
        </div>
      </Container>

      <Container className="pb-16">
        <div className="overflow-hidden rounded-[28px] border border-line/90 shadow-card ring-1 ring-black/[0.03]">
          <iframe
            title="Athletic Trends headquarters map"
            src={`https://www.google.com/maps?q=${encodeURIComponent(CONTACT.mapQuery)}&output=embed`}
            className="block h-[380px] w-full grayscale-[0.2]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </Container>
      </div>
    </>
  );
}
