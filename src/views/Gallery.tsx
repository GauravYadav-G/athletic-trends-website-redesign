import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { GALLERY, GALLERY_TAGS } from "../data/gallery";
import { Button, Container, PageHero } from "../components/ui";

export default function Gallery() {
  const [tag, setTag] = useState<string>("All");
  const [open, setOpen] = useState<number | null>(null);

  const items = useMemo(() => (tag === "All" ? GALLERY : GALLERY.filter((g) => g.tag === tag)), [tag]);

  const step = useCallback(
    (dir: number) => {
      setOpen((i) => (i === null ? i : (i + dir + items.length) % items.length));
    },
    [items.length],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, step]);

  const current = open === null ? null : items[open];

  return (
    <>
      <PageHero
        crumbs={[{ label: "Gallery" }]}
        title={
          <>
            Sites we planned, built and <span className="text-brand-700">installed</span>
          </>
        }
        text="Play areas, outdoor gyms, park furniture and workshop photographs from recent Athletic Trends projects."
      >
        <div className="mt-9 flex flex-wrap gap-2 border-t border-line/70 pt-7">
          {GALLERY_TAGS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => {
                setTag(t);
                setOpen(null);
              }}
              aria-pressed={tag === t}
              className={`h-10 rounded-full px-4 text-[13.5px] font-bold transition-colors ${
                tag === t ? "bg-deep text-white" : "bg-surface text-body ring-1 ring-line hover:text-ink"
              }`}
            >
              {t}
              <span className={`ml-1.5 text-[11.5px] tnum ${tag === t ? "text-white/60" : "text-muted"}`}>
                {t === "All" ? GALLERY.length : GALLERY.filter((g) => g.tag === t).length}
              </span>
            </button>
          ))}
        </div>
      </PageHero>

      <section className="bg-transparent py-12 lg:py-16">
        <Container>
          <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {items.map((item, i) => (
              <li key={item.src}>
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  className="group relative block h-full w-full overflow-hidden rounded-[22px] bg-soft text-left ring-1 ring-black/[0.05] transition-shadow duration-300 hover:shadow-lift"
                >
                  <span className="relative block aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      priority={i < 2}
                      quality={65}
                      sizes="(min-width: 1024px) 300px, 50vw"
                      className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.04]"
                    />
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-deep/75 via-deep/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                  <span className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="min-w-0">
                      <span className="block text-[9.5px] font-bold uppercase tracking-[0.16em] text-brand">
                        {item.tag}
                      </span>
                      <span className="mt-1 block truncate text-[13px] font-bold">{item.caption}</span>
                    </span>
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white/15 backdrop-blur-sm">
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>

          <div className="mt-14 flex flex-col items-center gap-4 rounded-[26px] border border-line/70 bg-surface/70 px-6 py-9 text-center">
            <p className="text-[clamp(1.3rem,2.4vw,1.8rem)] font-extrabold leading-tight tracking-[-0.03em]">
              Want a layout for your own site?
            </p>
            <p className="max-w-[46ch] text-[14px] leading-relaxed text-body">
              Send a photo and the rough dimensions. We will mark the equipment positions and send a quotation.
            </p>
            <div className="mt-1 flex flex-wrap justify-center gap-3">
              <Button to="/contact" variant="dark">
                Start your project
              </Button>
              <Button to="/equipment" variant="outline">
                Browse the catalogue
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {current && (
        <div className="fixed inset-0 z-[70] flex flex-col bg-deep/95 p-4 backdrop-blur-sm" role="dialog" aria-modal="true">
          <div className="flex items-center justify-between gap-4 text-white">
            <p className="min-w-0 text-[13px] font-semibold">
              <span className="text-brand">{current.tag}</span>
              <span className="mx-2 text-white/25">/</span>
              <span className="truncate">{current.caption}</span>
            </p>
            <button
              type="button"
              onClick={() => setOpen(null)}
              aria-label="Close image"
              className="grid size-10 shrink-0 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="relative flex flex-1 items-center justify-center py-4">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous image"
              className="absolute left-0 z-10 grid size-11 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:left-4"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <img
              src={current.src}
              alt={current.alt}
              className="max-h-full max-w-full rounded-[18px] object-contain"
            />
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next image"
              className="absolute right-0 z-10 grid size-11 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-4"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <Link
            href="/gallery"
            onClick={(e) => {
              e.preventDefault();
              setOpen(null);
            }}
            className="mx-auto inline-flex items-center gap-2 pb-2 text-[12.5px] font-bold uppercase tracking-[0.14em] text-white/60 hover:text-white"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            Back to gallery
          </Link>
        </div>
      )}
    </>
  );
}
