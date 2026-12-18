import type { Metadata } from "next";
import { posts } from "@/content";
import { BlogCard } from "@/previews/p2/cards";
import { PageHero } from "@/previews/p2/PageHero";

export const metadata: Metadata = {
  title: "Blog",
  description: "Travel notes from Bali Majesty Tour: places to visit in Bali beyond the usual stops.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero eyebrow="Blog" title="Travel Notes" text="Places in Bali worth the drive, written by our team." />
      <section aria-label="Posts" className="p2-wrap py-[var(--p2-pad-y)]">
        <ul className="grid gap-2 md:grid-cols-2">
          {posts.map((p) => (
            <li key={p.slug}>
              <BlogCard post={p} big />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
