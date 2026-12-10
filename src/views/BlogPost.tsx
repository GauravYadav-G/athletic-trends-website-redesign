import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { POSTS, formatDate, postBySlug } from "../data/blog";
import { Button, Container, PageHero } from "../components/ui";

export default function BlogPost({ slug }: { slug: string }) {
  const post = postBySlug(slug);
  if (!post) return null;

  const related = POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <PageHero
        crumbs={[{ label: "Blog", to: "/blog" }, { label: post.title }]}
        title={post.title}
        text={post.excerpt}
      >
        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line/70 pt-6 text-[11.5px] font-bold uppercase tracking-[0.14em] text-muted">
          <span className="text-brand-700">{post.category}</span>
          <span>{post.author}</span>
          <span>{formatDate(post.date)}</span>
          <span>{post.readTime}</span>
        </div>
      </PageHero>

      <article className="bg-transparent py-12 lg:py-16">
        <Container>
          <div className="overflow-hidden rounded-[26px] bg-soft">
            <img
              src={post.image}
              alt=""
              width={1600}
              height={800}
              className="h-[240px] w-full object-cover sm:h-[360px] lg:h-[440px]"
            />
          </div>

          <div className="mt-10 grid gap-9 lg:grid-cols-[0.72fr_1.28fr] lg:gap-14">
            <aside className="lg:sticky lg:top-28 lg:self-start">
              <p className="eyebrow">In this note</p>
              <p className="mt-3 max-w-[30ch] text-[13px] leading-[1.72] text-muted">
                Written by the Athletic Trends team. Ask us anything about this topic — we answer by phone, WhatsApp or
                email.
              </p>
              <div className="mt-5 flex flex-col gap-2">
                <Button to="/contact" variant="dark" size="sm" className="w-fit">
                  Ask a question
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Button>
                <Link
                  href="/blog"
                  className="group inline-flex w-fit items-center gap-2 py-1.5 text-[12.5px] font-bold uppercase tracking-[0.14em] text-brand-700"
                >
                  <ArrowLeft aria-hidden="true" className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
                  All articles
                </Link>
              </div>
            </aside>

            <div className="max-w-[68ch]">
              {post.body.map((para, i) => (
                <p
                  key={i}
                  className={`text-[15px] leading-[1.85] text-body ${i === 0 ? "text-[16.5px] leading-[1.8] text-ink" : "mt-5"}`}
                >
                  {para}
                </p>
              ))}

              <div className="mt-10 rounded-[24px] border border-line/70 bg-surface/70 p-6">
                <p className="text-[15px] font-extrabold leading-snug tracking-[-0.01em]">
                  Need a layout for your site?
                </p>
                <p className="mt-2 max-w-[46ch] text-[13.5px] leading-relaxed text-muted">
                  Send the site dimensions and a photo. We plan the equipment positions and send a quotation at no cost.
                </p>
                <Button to="/contact" className="mt-4">
                  Request a free layout
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          <div className="mt-16 border-t border-line/70 pt-8">
            <div className="flex items-end justify-between gap-4">
              <p className="eyebrow">More notes</p>
              <Link
                href="/blog"
                className="group inline-flex items-center gap-1.5 text-[12.5px] font-bold text-ink hover:text-brand-700"
              >
                View all
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {related.map((p) => (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="group flex flex-col overflow-hidden rounded-[22px] border border-line/70 bg-surface/70 transition-shadow hover:shadow-lift"
                >
                  <img
                    src={p.image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
                  />
                  <div className="p-4">
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-brand-700">{p.category}</p>
                    <h3 className="mt-2 text-[14.5px] font-bold leading-snug text-ink">{p.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </article>
    </>
  );
}
