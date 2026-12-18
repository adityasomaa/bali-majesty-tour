import type { Metadata } from "next";
import { categories, tours, toursIn } from "@/content";
import { P } from "@/previews/p2/data";
import { PageHero } from "@/previews/p2/PageHero";
import { TourRow } from "@/previews/p2/TourRow";
import { ToursBrowser } from "@/previews/p2/ToursBrowser";
import { Statement } from "@/previews/p2/ui";

export const metadata: Metadata = {
  title: "All Bali tours",
  description: `All ${tours.length} Bali Majesty tours: day tours, multi-day and honeymoon packages, Nusa Penida trips, activities, ATV rides and car hire with a driver.`,
};

export default function ToursPage() {
  // Car hire has its own page; list the tours first.
  const ordered = [...tours.filter((t) => t.categories[0] !== "car-hire"), ...tours.filter((t) => t.categories[0] === "car-hire")];
  const chips = categories.map((c) => ({ key: c.key, title: c.title, count: toursIn(c.key).length })).filter((c) => c.count > 0);
  return (
    <>
      <PageHero
        eyebrow="Our Tours"
        title="Bali Tours"
        text="Private day tours, island trips and holiday packages across Bali and Nusa Penida."
        image={P.waterfall}
      />
      <section className="p2-section p2-wrap">
        <Statement
          eyebrow="Experiences"
          as="h2"
          offset="near"
          text={`Choose from ${tours.length} temple tours, island trips, ATV rides and packages —`}
          tail="every one private, with your own car and English-speaking driver."
        />
        <div className="mt-[42px]">
          <ToursBrowser
            chips={chips}
            items={ordered.map((t, i) => ({ slug: t.slug, cats: t.categories, node: <TourRow tour={t} priority={i === 0} /> }))}
          />
        </div>
      </section>
    </>
  );
}
