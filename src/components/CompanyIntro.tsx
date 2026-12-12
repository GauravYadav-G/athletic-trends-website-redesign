import { useRef } from "react";
import { useInView } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CalendarDays, DraftingCompass, HardHat, MapPin, Settings, Users, Wrench } from "lucide-react";
import { useStoreActions } from "../lib/store";
import { Button, Container } from "./ui";

const offerings = [
  {
    title: "Outdoor gyms",
    text: "Steel fitness stations built for daily use in parks, schools and housing societies.",
    image: "/at/about-park-gym.jpg",
    href: "/equipment?cat=outdoor-gym",
  },
  {
    title: "Playgrounds",
    text: "Slides, swings and climbing equipment planned around the ages and space at each site.",
    image: "/at/about-play-install.jpg",
    href: "/equipment?cat=playground-equipment",
    featured: true,
  },
  {
    title: "Surfacing and furniture",
    text: "Rubber flooring, benches and bins to complete the spaces around the equipment.",
    image: "/at/gallery-benches.jpg",
    href: "/solutions/parks",
  },
];

const workshopCards = [
  {
    title: "Site planning",
    icon: DraftingCompass,
    text: "We plan around the space you have, who will use it, and how they’ll move between activity areas.",
    detail: "For a quote, share your site dimensions and intended age groups.",
    image: "/at/about-photo-site.webp",
    alt: "Site plans and measuring tools for an outdoor recreation layout",
  },
  {
    title: "Workshop assembly",
    icon: Wrench,
    text: "Our Ghaziabad workshop builds steel outdoor fitness stations for parks, schools and housing societies.",
    detail: "Ask about equipment sizes and powder-coated finishes.",
    image: "/at/about-photo-assembly.webp",
    alt: "Outdoor fitness equipment being assembled at the Ghaziabad workshop",
  },
  {
    title: "On-site installation",
    icon: HardHat,
    text: "Our fitters assemble play structures and outdoor exercise stations on site.",
    detail: "Discuss site access and surfacing requirements before delivery.",
    image: "/at/about-photo-installation.webp",
    alt: "Playground equipment being fitted on site",
  },
  {
    title: "Replacement parts",
    icon: Settings,
    text: "Replacement seats, grips and moving parts can help keep existing outdoor gym stations in service.",
    detail: "Send the equipment model or a photo of the part you need.",
    image: "/at/about-photo-parts.webp",
    alt: "Replacement seat, grips, bearings and fasteners on a workbench",
  },
];

export default function CompanyIntro() {
  const reelRef = useRef<HTMLDivElement>(null);
  const reelInView = useInView(reelRef, { amount: 0.4 });
  const { setDrawer } = useStoreActions();

  return (
    <div className="overflow-hidden bg-surface text-ink">
      <section aria-labelledby="company-about-title" className="relative isolate overflow-hidden bg-[#faf6ef] bg-[radial-gradient(ellipse_at_70%_85%,#f5ebde,transparent_56%)] py-14 sm:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute right-0 top-0 -z-10 h-[clamp(9rem,23vw,24rem)] w-[min(46%,46rem)] rounded-tl-[72%_100%] bg-gradient-to-b from-[#f1e2ce] to-transparent" />
        <Container>
          <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,0.94fr)_minmax(0,2fr)] lg:gap-12">
            <div>
              <p className="eyebrow border-l-4 border-brand pl-3">About us</p>
              <h2 id="company-about-title" className="mt-4 text-[clamp(2rem,3.5vw,3.15rem)] font-extrabold leading-[1.02] tracking-[-0.045em]">
                Athletic Trends Industries
              </h2>
              <div aria-hidden="true" className="mt-4 h-1 w-16 rounded-full bg-brand" />
              <p className="mt-5 max-w-[48ch] text-base leading-7 text-body">
                We design and manufacture outdoor gym and playground equipment for school grounds, public parks and
                housing societies. Our team helps plan layouts, installs equipment on site and supplies replacement
                parts for existing stations.
              </p>

              <dl className="mt-6 grid grid-cols-2 gap-3">
                {([[CalendarDays, "Established", "2018"], [MapPin, "Based in", "Ghaziabad"]] as const).map(([Icon, label, value]) => (
                  <div key={label}>
                    <dt className="flex items-center gap-2.5 text-xs font-medium text-muted">
                      <span className="rounded-xl bg-brand-100 p-2 text-brand-800"><Icon aria-hidden="true" className="size-5" /></span>
                      {label}
                    </dt>
                    <dd className="mt-2 pl-11 text-lg font-bold text-ink">{value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-7 rounded-3xl bg-brand-100/65 p-5 sm:p-6">
                <p className="eyebrow">Company leadership</p>
                <div className="mt-4 flex items-center gap-4">
                  <span className="rounded-xl bg-deep p-3 text-white"><Users aria-hidden="true" className="size-5" /></span>
                  <div className="flex-1 border-l border-line pl-4">
                    <p className="text-base font-bold text-ink">Anshul Kumar</p>
                    <p className="text-xs text-body">CEO</p>
                    <p className="mt-2 border-t border-line pt-2 text-base font-bold text-ink">Mohammad Abbas Haider</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Button to="/about" variant="dark">
                  More about us <ArrowUpRight aria-hidden="true" className="size-4" />
                </Button>
                <Button onClick={() => setDrawer(true)} variant="outline">Request a quote</Button>
              </div>
            </div>

            <div ref={reelRef} aria-label="Our work" className="intro-reel min-w-0 overflow-hidden">
              <div className="intro-reel-track py-4 focus-within:[animation-play-state:paused]" data-playing={reelInView}>
                {[0, 1].map(copy => (
                  <div key={copy} aria-hidden={copy === 1} className="intro-reel-group">
                    {workshopCards.map(({ title, icon: Icon, image, alt, text, detail }) => (
                      <article key={title} className="flex flex-col overflow-hidden rounded-[24px] border-2 border-white bg-gradient-to-b from-white to-[#f8efe3] shadow-[0_14px_24px_-16px_#aa7a48]">
                        <div className="relative aspect-square w-full shrink-0 overflow-hidden rounded-[20px] bg-soft">
                          <Image src={image} alt={copy === 1 ? "" : alt} fill sizes="(min-width: 1024px) 24vw, (min-width: 640px) 48vw, 84vw" quality={65} className="object-cover" />
                        </div>
                        <div className="flex flex-1 flex-col p-4">
                          <div className="flex items-center gap-3">
                            <span className="rounded-xl bg-brand-100 p-2.5 text-brand-800"><Icon aria-hidden="true" className="size-5" /></span>
                            <h3 className="text-xl font-bold leading-tight tracking-tight">{title}</h3>
                          </div>
                          <p className="mb-4 mt-3 text-sm leading-6 text-body">{text}</p>
                          <button type="button" onClick={() => setDrawer(true)} tabIndex={copy === 1 ? -1 : undefined} aria-label={`Request a quote for ${title}`} title={detail} className="mt-auto grid size-10 place-items-center self-end rounded-full bg-deep text-white">
                            <ArrowRight aria-hidden="true" className="size-4" />
                          </button>
                        </div>
                      </article>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="company-intro-title" className="bg-brand-50 py-14 sm:py-20 lg:py-24">
        <Container>
          <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-12">
            <div>
              <p className="eyebrow inline-flex rounded-full bg-brand-100 px-3 py-1.5">Who we are</p>
              <h2
                id="company-intro-title"
                className="mt-4 max-w-[17ch] text-[clamp(2rem,4.25vw,3.5rem)] font-extrabold leading-[1.04] tracking-[-0.04em]"
              >
                We turn site plans into places people use
              </h2>
            </div>
            <p className="max-w-[42ch] text-base leading-7 text-body lg:justify-self-end">
              From the first sketch to installation day, one team handles the layout, fabrication and fitting of
              outdoor spaces built for everyday use.
            </p>
          </div>

          <ul className="mt-8 grid gap-3 md:grid-cols-3 lg:mt-11 lg:gap-4">
            {offerings.map(({ title, text, image, href, featured }) => (
              <li key={title}>
                <Link
                  href={href}
                  className={`group flex h-full flex-col overflow-hidden rounded-[17px] ${featured ? "bg-deep text-white" : "bg-brand-100 text-ink"}`}
                >
                  <div className="flex-1 px-5 pb-5 pt-5 lg:px-7 lg:pb-6 lg:pt-7">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-base font-bold leading-snug !text-inherit lg:text-lg">{title}</h3>
                      <ArrowUpRight aria-hidden="true" className="mt-0.5 size-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
                    </div>
                    <p className={`mt-4 max-w-[34ch] text-sm leading-6 lg:mt-5 ${featured ? "text-white/75" : "text-brand-800"}`}>
                      {text}
                    </p>
                  </div>
                  <div className="relative ml-5 aspect-[3/2] overflow-hidden rounded-tl-[15px] lg:ml-7">
                    <Image src={image} alt="" fill sizes="(min-width: 1320px) 390px, (min-width: 768px) 31vw, 100vw" quality={65} className="object-cover" />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </div>
  );
}
