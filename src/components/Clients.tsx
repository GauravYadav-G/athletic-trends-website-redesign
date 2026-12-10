import { Container } from "./ui";

type Client = { name: string; src: string };

const COLUMN_A: Client[] = [
  { name: "Reserve Bank of India", src: "/company/home-clients/rbi.webp" },
  { name: "Indian Air Force", src: "/company/home-clients/air-force.webp" },
  { name: "Comptroller and Auditor General of India", src: "/company/home-clients/cag.webp" },
  { name: "Taj Hotels", src: "/company/home-clients/taj.webp" },
  { name: "GMDA", src: "/company/home-clients/gmda.webp" },
];

const COLUMN_B: Client[] = [
  { name: "Indian Army", src: "/company/home-clients/army.webp" },
  { name: "Indian Navy", src: "/company/home-clients/navy.webp" },
  { name: "Municipal Corporation of Delhi", src: "/company/home-clients/mcd.webp" },
  { name: "Gaur Homes", src: "/company/home-clients/gaur.webp" },
  { name: "Development Authorities", src: "/company/home-clients/development-authorities.webp" },
];

function Column({ items, direction }: { items: Client[]; direction: "up" | "down" }) {
  return (
    <div className="client-column relative h-[380px] overflow-hidden sm:h-[460px] lg:h-[560px]">
      <div className={`client-track client-track--${direction}`}>
        {[0, 1].map((copy) => (
          <div key={copy} className="flex flex-col gap-3.5 pb-3.5" aria-hidden={copy === 1}>
            {items.map((client) => (
              <div
                key={`${copy}-${client.name}`}
                className="grid h-[158px] place-items-center rounded-[16px] border border-white/10 bg-white px-4 sm:h-[184px]"
              >
                <img
                  src={client.src}
                  alt={client.name}
                  width={480}
                  height={360}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full max-w-[144px] scale-110 sm:max-w-[176px]"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-deep via-deep/70 to-transparent"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-deep via-deep/70 to-transparent"
      />
    </div>
  );
}

export default function Clients() {
  return (
    <section
      id="clients"
      aria-labelledby="clients-title"
      className="relative isolate scroll-mt-28 overflow-hidden bg-deep py-16 text-white lg:py-24"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-0 -z-10 size-[38rem] rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(222,185,121,0.16) 0%, rgba(222,185,121,0.04) 42%, rgba(222,185,121,0) 70%)",
        }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-brand/40 to-transparent"
      />

      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-14">
          <div>
            <p className="eyebrow flex items-center gap-2 !text-brand">
              <span className="inline-block h-[3px] w-6 rounded-full bg-brand" />
              Our clients
            </p>
            <h2
              id="clients-title"
              className="mt-3 max-w-2xl text-[clamp(1.75rem,3.2vw,2.6rem)] font-extrabold leading-[1.1] tracking-[-0.025em] !text-white"
            >
              Your ground, our craft
            </h2>
            <p className="mt-3 max-w-[48ch] text-[15.5px] leading-relaxed text-white/70">
              We plan every layout around the people who will use it — the morning walker, the school child, the family
              that arrives at dusk.
            </p>
            <p className="mt-3 max-w-[48ch] text-[15.5px] leading-relaxed text-white/70">
              Government offices, defence campuses, municipal parks and hotel groups have trusted that approach. Each
              site is measured, fabricated and installed by one team.
            </p>

            <dl className="mt-9 flex flex-wrap items-start gap-x-10 gap-y-6 border-t border-white/12 pt-7">
              <div>
                <dd className="text-[clamp(1.5rem,2.4vw,2rem)] font-extrabold leading-none tracking-[-0.04em] text-brand tnum">
                  10
                </dd>
                <dt className="mt-2 text-[10px] font-bold uppercase tracking-[0.16em] text-white/40">
                  Organisations served
                </dt>
              </div>
              <div>
                <dd className="text-[clamp(1.5rem,2.4vw,2rem)] font-extrabold leading-none tracking-[-0.04em] text-brand tnum">
                  8+
                </dd>
                <dt className="mt-2 text-[10px] font-bold uppercase tracking-[0.16em] text-white/40">
                  Countries shipped to
                </dt>
              </div>
            </dl>
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            <Column items={COLUMN_A} direction="up" />
            <Column items={COLUMN_B} direction="down" />
          </div>
        </div>
      </Container>
    </section>
  );
}
