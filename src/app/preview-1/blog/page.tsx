import type { Metadata } from "next";
import { posts } from "@/content";
import { CtaSection, InnerHero, u } from "@/previews/p1/ui";
import { Reveal } from "@/previews/p1/motion";
import { JournalCard } from "@/previews/p1/cards";
import { CTA_IMG } from "@/previews/p1/data";

export const metadata: Metadata = {
  title: "Blog",
  description: "Travel notes from Bali Majesty Tour: quiet beaches and new places to see in Bali.",
};

export default function BlogPage() {
  return (
    <>
      <InnerHero
        image={posts[0]?.image}
        crumbs={[{ label: "Blog" }]}
        eyebrow="Notes from the road"
        title="Stories and Guides From Bali."
        lead="Places we love in Bali that most visitors never hear about, written by our team."
      />
      <section className="p1-sec p1-bg-alt">
        <div className="p1-container">
          <div className="p1-grid-3">
            {posts.map((p) => (
              <Reveal key={p.slug}>
                <JournalCard post={p} headingLevel={2} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CtaSection
        image={CTA_IMG}
        title="Inspired to See It for Yourself?"
        text="Our drivers know the island's quiet corners as well as its famous sights. Tell us where you would like to go."
        label="Plan Your Trip"
        href={u("/contact")}
      />
    </>
  );
}
