import type { Metadata } from "next";
import { categories, tours, toursIn } from "@/content";
import { CtaSection, InnerHero, u } from "@/previews/p1/ui";
import { Reveal } from "@/previews/p1/motion";
import { TourCard } from "@/previews/p1/cards";
import { TourFilter } from "@/previews/p1/TourFilter";
import { CTA_IMG, pic } from "@/previews/p1/data";

export const metadata: Metadata = {
  title: "All Bali Tours",
  description: `All ${tours.length} Bali Majesty tours: day tours, multi-day and honeymoon packages, Nusa Penida trips, activities, ATV rides and car hire.`,
};

export default function ToursPage() {
  // car hire has its own page; list the tours first
  const ordered = [...tours.filter((t) => !t.categories.includes("car-hire")), ...tours.filter((t) => t.categories.includes("car-hire"))];
  const chips = categories.map((c) => ({ key: c.key, label: c.title, count: toursIn(c.key).length }));
  return (
    <>
      <InnerHero
        image={pic("jati-luwih-bedugul-and-tanah-lot", 0)}
        crumbs={[{ label: "Tours" }]}
        eyebrow="Our tours"
        title="Find Your Bali Tour."
        lead="Day tours, island packages, honeymoon trips, Nusa Penida, ATV rides and car hire. Every tour runs privately, with hotel pick-up and an English-speaking driver."
      />
      <section className="p1-sec p1-bg-alt">
        <Reveal className="p1-container">
          <TourFilter
            total={tours.length}
            chips={chips}
            items={ordered.map((t) => ({ key: t.slug, cats: t.categories, node: <TourCard tour={t} headingLevel={2} /> }))}
          />
        </Reveal>
      </section>
      <CtaSection
        image={CTA_IMG}
        title="Can't Find the Right Tour?"
        text="Tell us the places you want to see and how many days you have. We will put together a private itinerary and quote you the best price."
        label="Plan a Custom Trip"
        href={u("/contact")}
      />
    </>
  );
}
