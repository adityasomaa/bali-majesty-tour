import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Photo } from "@/components/shared/Photo";
import { getPost, posts } from "@/content";
import { BlogCard, postDate } from "@/previews/p2/cards";
import { Rise, Stage, Words } from "@/previews/p2/motion";
import { Btn, Divider, Eyebrow, href } from "@/previews/p2/ui";

export const dynamicParams = false;
export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getPost((await params).slug);
  return p ? { title: p.title, description: p.excerpt.slice(0, 160) } : {};
}

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const others = posts.filter((p) => p.slug !== post.slug).slice(0, 2);
  return (
    <article className="p2-wrap py-[var(--p2-pad-y)]">
      <Eyebrow>Blog</Eyebrow>
      <Words as="h1" text={post.title} data-long={post.title.length > 26 || undefined} className="p2-h1 mt-6 max-w-[1100px] md:pl-16" />
      {post.image && (
        <Stage className="relative mt-16 aspect-[1368/560] overflow-hidden rounded-[24px] max-md:mt-8 max-md:aspect-[350/240]">
          <Photo src={post.image} priority sizes="100vw" className="p2-hero-img h-full w-full" />
        </Stage>
      )}
      <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_380px] lg:items-start">
        <Rise className="p2-prose max-w-[760px]">
          {post.body.map((b, i) => (b.startsWith("## ") ? <h2 key={i}>{b.slice(3)}</h2> : <p key={i}>{b}</p>))}
        </Rise>
        <aside aria-label="About this post" className="rounded-[24px] bg-[#fafafa] p-8 lg:sticky lg:top-[15px]">
          <p className="text-[14px] text-[#595959]">Published</p>
          <p className="mt-1 text-[18px] text-[#121212]">
            <time dateTime={post.date}>{postDate(post.date)}</time>
          </p>
          <Divider className="my-6" />
          <p className="text-[15px] leading-[1.45] text-[#404040]">Want to see it in person? We can build a private day around it.</p>
          <div className="mt-6">
            <Btn to={href("/contact")}>Plan Your Trip</Btn>
          </div>
        </aside>
      </div>
      {others.length > 0 && (
        <section aria-labelledby="p2-more-posts" className="mt-[var(--p2-pad-y)]">
          <h2 id="p2-more-posts" className="p2-h4">
            More from the blog
          </h2>
          <ul className="mt-8 grid gap-2 md:grid-cols-2">
            {others.map((p) => (
              <li key={p.slug}>
                <BlogCard post={p} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
