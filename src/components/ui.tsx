import Link from "next/link";
import { Fragment, useEffect, useRef, type ReactNode } from "react";
import { ArrowRight, ChevronRight } from "lucide-react";
import { MOTION, gsap, prefersReducedMotion } from "../lib/gsap";

export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function PageHero({
  crumbs,
  title,
  text,
  children,
}: {
  crumbs: { label: string; to?: string }[];
  title: ReactNode;
  text?: string;
  children?: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const targets = el.querySelectorAll("[data-hero-anim]");
      if (!targets.length) return;
      gsap.from(targets, {
        opacity: 0,
        y: 20,
        duration: MOTION.duration,
        stagger: 0.08,
        ease: MOTION.ease,
        clearProps: "transform,opacity",
      });
    }, el);
    return () => ctx.revert();
  }, [title, text]);

  return (
    <section ref={ref} className="relative overflow-hidden border-b border-line bg-soft">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(222,185,121,0.16) 0%, rgba(222,185,121,0) 70%)" }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-1/4 h-80 w-80 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(26,143,216,0.11) 0%, rgba(26,143,216,0) 70%)" }}
      />
      <div className="relative mx-auto w-full max-w-[1320px] px-4 pb-10 pt-7 sm:px-6 lg:px-8 lg:pb-14 lg:pt-9">
        <nav
          data-hero-anim
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.16em] text-muted"
        >
          <Link href={"/"} className="transition-colors hover:text-ink">
            Home
          </Link>
          {crumbs.map((c) => (
            <Fragment key={c.label}>
              <ChevronRight aria-hidden="true" className="h-3 w-3 shrink-0 text-line" />
              {c.to ? (
                <Link href={c.to} className="transition-colors hover:text-ink">
                  {c.label}
                </Link>
              ) : (
                <span className="text-brand-700" aria-current="page">
                  {c.label}
                </span>
              )}
            </Fragment>
          ))}
        </nav>

        <div className="mt-7 grid gap-5 border-t border-line/70 pt-7 lg:grid-cols-[1.18fr_0.82fr] lg:items-end lg:gap-16">
          <h1
            data-hero-anim
            className="max-w-[19ch] text-[clamp(2rem,4.4vw,3.4rem)] font-extrabold leading-[1.01] tracking-[-0.04em]"
          >
            {title}
          </h1>
          {text && (
            <p data-hero-anim className="max-w-[54ch] text-[14.5px] leading-[1.72] text-body lg:pb-1.5">
              {text}
            </p>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>;
}

export function Reveal({
  children,
  delay = 0,
  y = 22,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const inView = el.getBoundingClientRect().top <= window.innerHeight * 0.92;
      if (inView) {
        gsap.from(el, {
          opacity: 0,
          y: Math.min(y, 18),
          duration: MOTION.duration,
          delay,
          ease: MOTION.ease,
          clearProps: "transform,opacity",
        });
      } else {
        gsap.from(el, {
          opacity: 0,
          y,
          duration: MOTION.duration,
          delay,
          ease: MOTION.ease,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 92%",
            once: true,
            fastScrollEnd: true,
            invalidateOnRefresh: true,
          },
        });
      }
    }, el);

    return () => ctx.revert();
  }, [delay, y]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  titleId,
  text,
  link,
  center = false,
  dark = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  titleId?: string;
  text?: string;
  link?: { label: string; to: string };
  center?: boolean;
  dark?: boolean;
}) {
  return (
    <div
      className={`flex flex-col gap-5 ${
        center ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"
      }`}
    >
      <div className={center ? "max-w-2xl" : "max-w-2xl"}>
        {eyebrow && (
          <p className={`eyebrow flex items-center gap-2 ${center ? "justify-center" : ""} ${dark ? "!text-brand" : ""}`}>
            <span className="inline-block h-[3px] w-5 rounded-full bg-brand" />
            {eyebrow}
          </p>
        )}
        <h2
          id={titleId}
          className={`mt-3 text-[clamp(1.75rem,3.2vw,2.6rem)] font-extrabold leading-[1.1] tracking-[-0.025em] ${
            dark ? "!text-white" : ""
          }`}
        >
          {title}
        </h2>
        {text && (
          <p className={`mt-3 text-[15.5px] leading-relaxed ${dark ? "text-white/70" : "text-body"}`}>{text}</p>
        )}
      </div>
      {link && (
        <Link
          href={link.to}
          className={`group inline-flex shrink-0 items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors ${
            dark
              ? "border-white/20 text-white hover:border-white hover:bg-surface hover:text-ink"
              : "border-line text-ink hover:border-ink hover:bg-deep hover:text-white"
          }`}
        >
          {link.label}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  );
}

type BtnProps = {
  children: ReactNode;
  to?: string;
  external?: string;
  onClick?: () => void;
  variant?: "primary" | "dark" | "outline" | "light" | "wa";
  size?: "md" | "lg" | "sm";
  className?: string;
  type?: "button" | "submit";
  ariaLabel?: string;
};

const VARIANTS = {
  primary: "bg-accent text-white hover:bg-[#60451d] shadow-[0_10px_24px_-10px_rgba(121,89,37,0.6)]",
  dark: "bg-deep text-white hover:bg-ink-2",
  outline: "border border-line bg-surface text-ink hover:border-ink",
  light: "bg-surface text-ink hover:bg-brand-50",
  wa: "bg-wa text-[#073b1d] hover:brightness-95",
};
const SIZES = {
  sm: "h-9 px-4 text-[13px]",
  md: "h-11 px-5 text-sm",
  lg: "h-[52px] px-7 text-[15px]",
};

export function Button({
  children,
  to,
  external,
  onClick,
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  ariaLabel,
}: BtnProps) {
  const cls = `group inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-[transform,background-color,border-color,color,box-shadow,filter] duration-200 ease-premium active:scale-[0.98] ${VARIANTS[variant]} ${SIZES[size]} ${className}`;
  if (to)
    return (
      <Link href={to} className={cls} aria-label={ariaLabel} onClick={onClick}>
        {children}
      </Link>
    );
  if (external)
    return (
      <a href={external} className={cls} aria-label={ariaLabel} target="_blank" rel="noreferrer">
        {children}
      </a>
    );
  return (
    <button type={type} onClick={onClick} className={cls} aria-label={ariaLabel}>
      {children}
    </button>
  );
}

export function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.93.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.24-9.43 9.44-9.43a9.38 9.38 0 0 1 9.43 9.44c0 5.2-4.24 9.43-9.44 9.43m8.03-17.46A11.27 11.27 0 0 0 12.05.72C5.8.72.7 5.8.7 12.06c0 2 .52 3.95 1.52 5.67L.6 23.6l6-1.57a11.3 11.3 0 0 0 5.43 1.38h.01c6.25 0 11.34-5.09 11.35-11.34 0-3.03-1.18-5.88-3.31-8.02" />
    </svg>
  );
}

export function SocialIcons({ className = "", light = false }: { className?: string; light?: boolean }) {
  const base = light
    ? "bg-white/10 text-white hover:bg-accent hover:text-white"
    : "bg-soft text-ink hover:bg-accent hover:text-white";
  const items = [
    {
      label: "Facebook",
      href: "https://www.facebook.com/",
      path: "M13.5 21v-7.5h2.53l.38-2.94H13.5V8.69c0-.85.24-1.43 1.46-1.43h1.56V4.63a20.8 20.8 0 0 0-2.27-.12c-2.25 0-3.79 1.37-3.79 3.9v2.16H7.92v2.94h2.54V21z",
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/",
      path: "M12 7.38a4.62 4.62 0 1 0 0 9.24 4.62 4.62 0 0 0 0-9.24m0 7.62a3 3 0 1 1 0-6 3 3 0 0 1 0 6m5.88-7.8a1.08 1.08 0 1 1-2.16 0 1.08 1.08 0 0 1 2.16 0M21.94 8.3c-.07-1.45-.4-2.73-1.46-3.79-1.06-1.05-2.33-1.38-3.78-1.46-1.49-.08-5.95-.08-7.44 0-1.45.07-2.73.4-3.79 1.46S2.1 6.84 2.03 8.3c-.08 1.48-.08 5.94 0 7.43.07 1.45.4 2.73 1.46 3.79s2.33 1.38 3.79 1.46c1.49.08 5.95.08 7.44 0 1.45-.07 2.73-.4 3.78-1.46 1.06-1.06 1.39-2.34 1.46-3.79.09-1.49.09-5.94 0-7.43",
    },
    {
      label: "YouTube",
      href: "https://www.youtube.com/",
      path: "M21.58 7.19a2.5 2.5 0 0 0-1.77-1.77C18.25 5 12 5 12 5s-6.25 0-7.81.42a2.5 2.5 0 0 0-1.77 1.77C2 8.75 2 12 2 12s0 3.25.42 4.81a2.5 2.5 0 0 0 1.77 1.77C5.75 19 12 19 12 19s6.25 0 7.81-.42a2.5 2.5 0 0 0 1.77-1.77C22 15.25 22 12 22 12s0-3.25-.42-4.81M10 15V9l5.2 3z",
    },
    {
      label: "X",
      href: "https://x.com/",
      path: "M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.84-6.32L5.46 21H2.38l7.17-8.2L2 3h6.33l4.37 5.78zm-1.08 16.18h1.7L7.4 4.73H5.58z",
    },
  ];
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {items.map((s) => (
        <a
          key={s.label}
          href={s.href}
          target="_blank"
          rel="noreferrer"
          aria-label={s.label}
          className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors ${base}`}
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
            <path d={s.path} />
          </svg>
        </a>
      ))}
    </div>
  );
}
