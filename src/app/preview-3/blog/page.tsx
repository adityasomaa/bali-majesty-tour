import type { Metadata } from "next";
import { Reveal } from "@/components/shared/Reveal";
import { posts } from "@/content";
import { PostCard } from "@/previews/p3/Cards";
import { PHOTO } from "@/previews/p3/data";
import { PageHero } from "@/previews/p3/Hero";
import { CtaBanner } from "@/previews/p3/Sections";
import { SectionHead } from "@/previews/p3/ui";

export const metadata: Metadata = {
  title: "Blog",
  description: "Travel notes from Bali Majesty Tour: places worth visiting around Bali.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        image={PHOTO.waterfall}
        eyebrow="Blog"
        title="Stories and Guides From the Island of the Gods."
        text="Places worth the drive, and what to know before you go."
      />
      <section className="p3-sec p3-bg">
        <div className="p3-wrap">
          <Reveal y={40}>
            <SectionHead eyebrow="Latest articles" title="From Our Blog" />
          </Reveal>
          <div className="p3-grid3 mt-12">
            {posts.map((p) => (
              <Reveal y={40} key={p.slug}>
                <PostCard post={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CtaBanner eyebrow="Inspired?" title="Turn the Story Into Your Own Bali Day." secondary={false} primaryLabel="Explore Tours" primaryHref="/tours" />
    </>
  );
}
