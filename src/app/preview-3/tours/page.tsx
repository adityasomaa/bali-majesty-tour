import type { Metadata } from "next";
import { Reveal } from "@/components/shared/Reveal";
import { categories, tours } from "@/content";
import { TourPhotoCard } from "@/previews/p3/Cards";
import { PHOTO } from "@/previews/p3/data";
import { PageHero } from "@/previews/p3/Hero";
import { CtaBanner, Difference } from "@/previews/p3/Sections";
import { TourFilter } from "@/previews/p3/TourFilter";
import { SectionHead } from "@/previews/p3/ui";

export const metadata: Metadata = {
  title: "All Bali Tours",
  description: `All ${tours.length} Bali Majesty tours: day tours, multi-day packages, honeymoons, Nusa Penida trips, activities, ATV rides and car hire.`,
};

/** "All" leads with tours; car-hire-only products go last. */
const isCar = (t: (typeof tours)[number]) => t.categories.length === 1 && t.categories[0] === "car-hire";
const ordered = [...tours.filter((t) => !isCar(t)), ...tours.filter(isCar)];

export default function ToursPage() {
  return (
    <>
      <PageHero
        image={PHOTO.penida}
        eyebrow="All tours"
        title="Every Way to Explore Bali, in One Place."
        text="Day tours, island packages, honeymoons, Nusa Penida trips, ATV rides and car hire — choose a kind of trip to narrow the list."
      />
      <section className="p3-sec p3-bg">
        <div className="p3-wrap">
          <Reveal y={40}>
            <SectionHead eyebrow="Our tours" title="Find Your Trip" text="Tap a tour for the full itinerary, what's included, the price and how to book." />
          </Reveal>
          <div className="p3-gap">
            <TourFilter categories={categories} items={ordered.map((t) => ({ key: t.slug, cats: t.categories, node: <TourPhotoCard tour={t} /> }))} />
          </div>
        </div>
      </section>
      <Difference />
      <CtaBanner />
    </>
  );
}
