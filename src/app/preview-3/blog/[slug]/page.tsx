import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Photo } from "@/components/shared/Photo";
import { Reveal } from "@/components/shared/Reveal";
import { TLink } from "@/components/shared/Transition";
import { getPost, posts } from "@/content";
import { PostCard } from "@/previews/p3/Cards";
import { BASE, fmtDate, readTime } from "@/previews/p3/data";
import { ArticleHead } from "@/previews/p3/Hero";
import { CtaBanner } from "@/previews/p3/Sections";
import { SectionHead } from "@/previews/p3/ui";

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  return p ? { title: p.title, description: p.excerpt } : {};
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const i = posts.findIndex((p) => p.slug === post.slug);
  const prev = posts[i - 1];
  const next = posts[i + 1];
  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <ArticleHead
        meta={
          <>
            <span className="p3-chip p3-eye !bg-[var(--p3-card)]">Travel guide</span>
            <span>{readTime(post.body)}</span>
            <span>{fmtDate(post.date)}</span>
          </>
        }
        title={post.title}
        text={post.excerpt}
      />

      <section className="p3-alt px-5 pb-[72px] min-[810px]:px-8 min-[810px]:pb-24 min-[1200px]:px-10 min-[1200px]:pb-[120px]">
        <div className="p3-wrap">
          <Reveal y={40}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] min-[810px]:aspect-[1200/560]">
              <Photo src={post.image} priority className="p3-fill" sizes="(min-width:1240px) 1200px, 100vw" alt="" />
            </div>
          </Reveal>
          <hr className="mt-12 border-[rgba(20,20,20,0.12)] min-[810px]:mt-16" />
          <div className="mx-auto max-w-[720px] pt-12 min-[810px]:pt-16">
            <article className="p3-article">
              {post.body.map((b, k) =>
                b.startsWith("## ") ? (
                  <h2 key={k} className="p3-h3">
                    {b.slice(3)}
                  </h2>
                ) : (
                  <p key={k}>{b}</p>
                ),
              )}
            </article>
            {(prev || next) && (
              <nav aria-label="More articles" className="mt-12 flex flex-col gap-3 border-t border-[var(--p3-hair2)] pt-8 min-[810px]:flex-row min-[810px]:justify-between">
                {prev ? (
                  <TLink href={`${BASE}/blog/${prev.slug}`} className="p3-link p3-body">
                    Previous: {prev.title}
                  </TLink>
                ) : (
                  <span />
                )}
                {next && (
                  <TLink href={`${BASE}/blog/${next.slug}`} className="p3-link p3-body min-[810px]:text-right">
                    Next: {next.title}
                  </TLink>
                )}
              </nav>
            )}
          </div>
        </div>
      </section>

      {more.length > 0 && (
        <section className="p3-sec p3-alt !pt-0">
          <div className="p3-wrap">
            <Reveal y={40}>
              <SectionHead eyebrow="Keep reading" title="More From the Blog" />
            </Reveal>
            <div className="p3-grid3 mt-12">
              {more.map((p) => (
                <Reveal y={40} key={p.slug}>
                  <PostCard post={p} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBanner eyebrow="Plan your trip" />
    </>
  );
}
