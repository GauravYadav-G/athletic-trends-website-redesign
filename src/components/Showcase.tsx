import { Container, SectionHeading } from "./ui";

type Shot = { src: string; alt: string };

const ROW_A: Shot[] = [
  { src: "/at/showcase-1.jpg", alt: "Blue and yellow outdoor gym stations on rubber flooring in a park at sunrise" },
  { src: "/at/showcase-2.jpg", alt: "Society outdoor gym with blue machines on green rubber tiles and towers behind" },
  { src: "/at/showcase-3.jpg", alt: "School playground with multi-play tower, red slides and swings on red surfacing" },
  { src: "/at/showcase-4.jpg", alt: "Green and yellow outdoor gym machines on a grass corner beside a park walkway" },
  { src: "/at/showcase-5.jpg", alt: "Rooftop terrace gym with a blue cable machine and weights in an apartment complex" },
  { src: "/at/showcase-6.jpg", alt: "Blue slide and climbing net in a park play zone at sunset" },
];

const ROW_B: Shot[] = [
  { src: "/at/showcase-7.jpg", alt: "Blue steel pull-up bars and parallel bars in a park, two men training" },
  { src: "/at/showcase-8.jpg", alt: "Row of four swings with blue frames and yellow seats, children playing" },
  { src: "/at/showcase-9.jpg", alt: "Green outdoor gym station on stone paving in a hotel garden with palm trees" },
  { src: "/at/showcase-10.jpg", alt: "Yellow and blue gym stations on green tiles, two older men exercising" },
  { src: "/at/showcase-11.jpg", alt: "Blue climbing frame with rope net and spring riders in a school yard" },
  { src: "/at/showcase-12.jpg", alt: "Blue bench press and leg press machines in a Delhi park, group exercising" },
];

function Tile({ item }: { item: Shot }) {
  return (
    <figure className="group w-[260px] shrink-0 overflow-hidden rounded-[18px] bg-soft ring-1 ring-black/[0.06] transition-[box-shadow,transform] duration-500 ease-premium hover:-translate-y-1 hover:shadow-[0_28px_52px_-32px_rgba(38,29,25,0.55)] sm:w-[330px]">
      <img
        src={item.src}
        alt={item.alt}
        loading="lazy"
        decoding="async"
        className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-premium group-hover:scale-[1.05]"
      />
    </figure>
  );
}

export default function Showcase() {
  return (
    <section aria-labelledby="showcase-title" className="relative overflow-hidden py-16 lg:py-20">
      <Container>
        <SectionHeading
          eyebrow="Recent work"
          title="Spaces we have handed over"
          titleId="showcase-title"
          text="Parks, society grounds and school yards — planned, built and installed by one team."
          link={{ label: "Open gallery", to: "/gallery" }}
        />
      </Container>

      <div className="relative mt-10">
        <div className="show-row space-y-3.5">
          <div className="flex">
            <div className="show-track show-track--left">
              {[...ROW_A, ...ROW_A].map((item, k) => (
                <Tile key={`a-${k}`} item={item} />
              ))}
            </div>
          </div>
          <div className="flex">
            <div className="show-track show-track--right">
              {[...ROW_B, ...ROW_B].map((item, k) => (
                <Tile key={`b-${k}`} item={item} />
              ))}
            </div>
          </div>
        </div>

        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-linear-to-r from-canvas to-transparent sm:w-24"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-linear-to-l from-canvas to-transparent sm:w-24"
        />
      </div>
    </section>
  );
}
