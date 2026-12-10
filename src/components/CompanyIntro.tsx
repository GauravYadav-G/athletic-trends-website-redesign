import { useRef } from "react";
import { useInView } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useStoreActions } from "../lib/store";
import { Button, Container } from "./ui";

const offerings = [
  {
    title: "Outdoor gyms",
    text: "Steel fitness stations built for daily use in parks, schools and housing societies.",
    image: "/at/about-park-gym.jpg",
    href: "/shop?cat=outdoor-gym",
  },
  {
    title: "Playgrounds",
    text: "Slides, swings and climbing equipment planned around the ages and space at each site.",
    image: "/at/about-play-install.jpg",
    href: "/shop?cat=playground-equipment",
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
    text: "We plan around the space you have, who will use it, and how they’ll move between activity areas.",
    detail: "For a quote, share your site dimensions and intended age groups.",
    image: "/at/about-photo-site.webp",
  },
  {
    title: "Workshop assembly",
    text: "Our Ghaziabad workshop builds steel outdoor fitness stations for parks, schools and housing societies.",
    detail: "Ask about equipment sizes and powder-coated finishes.",
    image: "/at/about-photo-assembly.webp",
  },
  {
    title: "On-site installation",
    text: "Our fitters assemble play structures and outdoor exercise stations on site.",
    detail: "Discuss site access and surfacing requirements before delivery.",
    image: "/at/about-photo-installation.webp",
  },
  {
    title: "Replacement parts",
    text: "Replacement seats, grips and moving parts can help keep existing outdoor gym stations in service.",
    detail: "Send the equipment model or a photo of the part you need.",
    image: "/at/about-photo-parts.webp",
  },
];

export default function CompanyIntro() {
  const reelRef = useRef<HTMLDivElement>(null);
  const reelInView = useInView(reelRef, { amount: 0.4 });
  const { setDrawer } = useStoreActions();

  return (
    <div className="overflow-hidden bg-surface text-ink">
      <section aria-labelledby="company-about-title" className="py-14 sm:py-20">
        <Container>
          <div className="grid items-center gap-8 lg:grid-cols-[0.85fr_2fr] lg:gap-12">
            <div>
              <p className="eyebrow">About us</p>
              <h2 id="company-about-title" className="mt-4 text-[clamp(2rem,3.5vw,3.15rem)] font-extrabold leading-[1.02] tracking-[-0.045em]">
                Athletic Trends Industries
              </h2>
              <p className="mt-5 max-w-[48ch] text-base leading-7 text-body">
                We design and manufacture outdoor gym and playground equipment for school grounds, public parks and
                housing societies. Our team helps plan layouts, installs equipment on site and supplies replacement
                parts for existing stations.
              </p>

              <dl className="mt-5 grid grid-cols-2 gap-3 border-y border-line/80 py-4">
                <div>
                  <dt className="text-xs font-medium text-muted">Established</dt>
                  <dd className="mt-1 text-lg font-bold text-ink">2018</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-muted">Based in</dt>
                  <dd className="mt-1 text-lg font-bold text-ink">Ghaziabad</dd>
                </div>
              </dl>

              <div className="mt-4 rounded-2xl bg-brand-50 px-4 py-3.5">
                <p className="eyebrow">Company leadership</p>
                <p className="mt-1 text-base font-bold text-ink">Anshul Kumar</p>
                <p className="text-xs text-body">Chief Executive Officer</p>
                <p className="mt-3 border-t border-brand-200/60 pt-3 text-base font-bold text-ink">
                  Mohammad Abbas Haider
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Button to="/about" variant="dark">
                  More about us <ArrowUpRight aria-hidden="true" className="size-4" />
                </Button>
                <Button onClick={() => setDrawer(true)} variant="outline">Request a quote</Button>
              </div>
            </div>

            <div ref={reelRef} className="intro-reel min-w-0 overflow-hidden" aria-label="Our work">
              <div className="intro-reel-track py-3" data-playing={reelInView}>
                {[0, 1].map(copy => (
                  <div key={copy} aria-hidden={copy === 1} className="intro-reel-group">
                    {workshopCards.map(card => (
                      <article key={card.title} className="intro-reel-card flex min-w-0 flex-col overflow-hidden rounded-[20px] border border-line/80">
                        <div className="intro-reel-photo relative aspect-square w-full shrink-0 bg-soft">
                          <Image
                            src={card.image}
                            alt=""
                            fill
                            loading="eager"
                            sizes="(min-width: 1320px) 330px, (min-width: 768px) 38vw, 76vw"
                            className="object-contain"
                          />
                        </div>
                        <div className="flex flex-1 flex-col px-4 py-5 sm:px-5">
                          <h3 className="text-xl font-bold leading-tight tracking-tight">{card.title}</h3>
                          <p className="mt-2 text-sm leading-6 text-body">{card.text}</p>
                          <p className="mt-auto pt-3 text-sm leading-5 text-muted">{card.detail}</p>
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
                    <Image src={image} alt="" fill sizes="(min-width: 1320px) 390px, (min-width: 768px) 31vw, 100vw" className="object-cover" />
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
