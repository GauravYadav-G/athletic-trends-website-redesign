import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { POSTS, formatDate } from "../data/blog";
import { Button, Container, PageHero, Reveal } from "../components/ui";

export default function Blog() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Blog" }]}
        title={
          <>
            Notes on planning, building and <span className="text-brand-700">maintaining</span> outdoor spaces
          </>
        }
        text="Practical guides from our planning and workshop teams — written for park committees, school boards and builders."
      />

      <section className="bg-transparent py-12 lg:py-16">
        <Container>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {POSTS.map((post, i) => (
              <Reveal key={post.slug} delay={i * 0.04}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-[26px] border border-line/70 bg-surface/70 transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:shadow-lift"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-soft">
                    <Image
                      src={post.image}
                      alt=""
                      fill
                      priority={i === 0}
                      quality={65}
                      sizes="(min-width: 1024px) 400px, (min-width: 640px) 46vw, 88vw"
                      className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-brand-700">
                      {post.category}
                      <span className="text-line">·</span>
                      <span className="normal-case tracking-normal text-muted">{post.readTime}</span>
                    </p>
                    <h2 className="mt-2.5 text-[16.5px] font-bold leading-snug text-ink transition-colors group-hover:text-brand-800">
                      {post.title}
                    </h2>
                    <p className="mt-2 line-clamp-3 text-[13px] leading-relaxed text-muted">{post.excerpt}</p>
                    <p className="mt-auto flex items-center justify-between gap-3 border-t border-line/60 pt-4 text-[12px] font-semibold text-muted">
                      {formatDate(post.date)}
                      <ArrowRight
                        aria-hidden="true"
                        className="h-4 w-4 text-brand-700 transition-transform group-hover:translate-x-0.5"
                      />
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-center gap-4 rounded-[26px] bg-deep px-6 py-10 text-center text-white">
            <p className="text-[clamp(1.3rem,2.4vw,1.8rem)] font-extrabold leading-tight tracking-[-0.03em] !text-white">
              Planning a site this season?
            </p>
            <p className="max-w-[46ch] text-[14px] leading-relaxed text-white/60">
              Our team can mark out the layout and send a detailed quotation, at no cost.
            </p>
            <Button to="/contact" size="lg" className="mt-1">
              Talk to our team
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
