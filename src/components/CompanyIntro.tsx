import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { gsap, prefersReducedMotion, revealInView } from "../lib/gsap";
import { Button, Container } from "./ui";

const GOALS = [
  "Clear site layout before you commit",
  "Steel built for sun and rain",
  "Rounded edges and non-slip surfaces",
  "One team from drawing to installation",
  "Finish colours chosen for your project",
];

type Card = { label: string; value: string; caption: string; dark: boolean; compact?: boolean };

const CARDS: Card[] = [
  {
    label: "Years of experience",
    value: "8+",
    caption: "Manufacturing since 2018 in Ghaziabad.",
    dark: false,
  },
  {
    label: "Export countries",
    value: "8+",
    caption: "Parks and schools supplied across four continents.",
    dark: true,
  },
  {
    label: "Product categories",
    value: "14",
    caption: "Play, fitness, surfacing and site furniture.",
    dark: false,
  },
  {
    label: "Certified",
    value: "ISO 14001",
    caption: "Tested welds and weather-resistant finishes.",
    dark: false,
    compact: true,
  },
];

export default function CompanyIntro() {
  const ref = useRef<HTMLElement>(null);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      revealInView("[data-intro-head]", el, { y: 24, duration: 0.75, stagger: 0.08 });
      revealInView("[data-intro-body]", el, { y: 26, duration: 0.8, stagger: 0.08 });
      revealInView("[data-intro-card]", el, { y: 18, duration: 0.65, stagger: 0.06 });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      aria-labelledby="company-intro-title"
      className="relative isolate overflow-hidden bg-brand-50/60 py-16 lg:py-24"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-24 -z-10 h-[30rem] w-[30rem] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(222,185,121,0.28) 0%, rgba(222,185,121,0) 68%)" }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-32 -z-10 h-[28rem] w-[28rem] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(38,29,25,0.09) 0%, rgba(38,29,25,0) 70%)" }}
      />
      <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-line" />
      <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-line" />

      <Container>
        <div className="grid gap-6 lg:grid-cols-[1.35fr_0.65fr] lg:items-end lg:gap-16">
          <div data-intro-head>
            <p className="eyebrow flex items-center gap-2">
              <span className="inline-block h-[3px] w-6 rounded-full bg-brand" />
              Who we are
            </p>
            <h2
              id="company-intro-title"
              className="mt-3 max-w-2xl text-[clamp(1.75rem,3.2vw,2.6rem)] font-extrabold leading-[1.1] tracking-[-0.025em]"
            >
              Turning site plans into places people use
            </h2>
          </div>
          <p data-intro-head className="max-w-[44ch] border-l border-brand/40 pl-5 text-[15.5px] leading-relaxed text-body lg:pb-2">
            From the first site sketch to installation day, we make outdoor fitness and play spaces that stand up to
            daily use — and look good doing it.
          </p>
        </div>

        <div className="mt-10 lg:mt-12">
          <div
            data-intro-body
            className="relative h-[280px] overflow-hidden rounded-[28px] ring-1 ring-black/[0.06] sm:h-[360px] lg:h-[440px]"
          >
            <video
              className="absolute inset-0 h-full w-full object-cover"
              src="/at/park-drone-loop.mp4"
              poster="/at/park-drone-loop.jpg"
              autoPlay={!reduceMotion}
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Drone view of a park with playground, outdoor gym stations and rubber surfacing"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[28px] ring-1 ring-inset ring-black/10"
            />
          </div>
        </div>

        <div className="mt-10 grid gap-10 border-t border-line/70 pt-9 lg:mt-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:pt-10">
          <div data-intro-body>
            <p className="text-[0.75rem] font-bold uppercase leading-none tracking-[0.14em] text-brand-700">Our mission</p>
            <p className="mt-3 max-w-[42ch] text-[15.5px] leading-relaxed text-body">
              To plan, build and install outdoor gyms and playgrounds that hold up to public use. Design, fabrication and
              installation stay with one team, so every park, school and society ground is handed over complete.
            </p>
            <Button to="/about" className="mt-6 pl-6 pr-2">
              Meet our team
              <span className="flex size-8 items-center justify-center rounded-full bg-white/20 transition-transform duration-200 ease-premium group-hover:translate-x-0.5">
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </span>
            </Button>
          </div>

          <div data-intro-body>
            <p className="text-[0.75rem] font-bold uppercase leading-none tracking-[0.14em] text-muted">What we do</p>
            <ul className="mt-3 divide-y divide-line/70 border-t border-line/70">
              {[
                { title: "Outdoor gyms", text: "Steel stations for parks, societies and schools." },
                { title: "Playgrounds", text: "Slides, swings and climbers with rounded edges." },
                { title: "Surfacing and furniture", text: "Rubber flooring, benches and bins for the same site." },
              ].map((row) => (
                <li key={row.title} className="flex items-baseline justify-between gap-8 py-4 pr-2">
                  <p className="shrink-0 text-[15.5px] font-bold leading-snug text-ink">{row.title}</p>
                  <p className="max-w-[28ch] text-right text-[14px] leading-relaxed text-muted">{row.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 sm:mt-10 lg:mt-12">
          <p data-intro-body className="text-[0.75rem] font-bold uppercase leading-none tracking-[0.14em] text-muted">
            Our goal
          </p>
          <ul className="mt-4 grid gap-px overflow-hidden rounded-[20px] border border-line/70 bg-line/60 sm:grid-cols-2 lg:grid-cols-5">
            {GOALS.map((goal, i) => (
              <li
                key={goal}
                data-intro-body
                className="group flex flex-col gap-3 bg-surface p-5 transition-colors duration-300 hover:bg-brand-50/80"
              >
                <span className="flex items-center justify-between">
                  <span className="text-[10px] font-bold tracking-[0.16em] text-brand-700 tnum">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    aria-hidden="true"
                    className="flex size-6 items-center justify-center rounded-full bg-brand text-white transition-transform duration-300 ease-premium group-hover:scale-105"
                  >
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                </span>
                <span className="text-[15px] font-bold leading-snug tracking-[-0.01em] text-ink">{goal}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 border-t border-line/70 pt-8 sm:mt-14 sm:pt-10 lg:grid-cols-4 lg:gap-4">
          {CARDS.map((card) => (
            <div
              key={card.label}
              data-intro-card
              className={`group flex min-h-[168px] flex-col justify-between rounded-[22px] border p-5 transition-[transform,box-shadow] duration-300 ease-premium hover:-translate-y-1 sm:min-h-[180px] sm:p-6 ${
                card.dark
                  ? "border-deep bg-deep text-white shadow-[0_24px_50px_-30px_rgba(38,29,25,0.85)]"
                  : "border-line/70 bg-surface hover:shadow-[0_22px_44px_-32px_rgba(38,29,25,0.45)]"
              }`}
            >
              <p
                className={`flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] ${
                  card.dark ? "text-white/55" : "text-muted"
                }`}
              >
                <span aria-hidden="true" className="inline-block size-1.5 rounded-full bg-brand" />
                {card.label}
              </p>
              <div className="mt-7 flex items-end justify-between gap-3">
                <p
                  className={`font-extrabold tracking-[-0.045em] tnum ${
                    card.compact
                      ? "text-[clamp(1.15rem,1.7vw,1.4rem)] leading-none"
                      : "text-[clamp(1.85rem,3vw,2.45rem)] leading-[0.86]"
                  } ${card.dark ? "!text-white" : "text-ink"}`}
                >
                  {card.value}
                </p>
                <p
                  className={`max-w-[15ch] text-right text-[10.5px] leading-[1.5] ${
                    card.dark ? "text-white/55" : "text-muted"
                  }`}
                >
                  {card.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
