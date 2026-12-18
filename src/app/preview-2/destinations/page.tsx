import type { Metadata } from "next";
import { getTour, pages, type Tour } from "@/content";
import { TourCard } from "@/previews/p2/cards";
import { P } from "@/previews/p2/data";
import { PageHero } from "@/previews/p2/PageHero";
import { Btn, SplitHeading, href } from "@/previews/p2/ui";

const copy = pages.destinations;

export const metadata: Metadata = {
  title: "Destinations",
  description: copy?.metaDescription ?? "Bali regions and islands we tour: Ubud, Tabanan, Badung, East Bali, Buleleng, Nusa Penida and Nusa Lembongan.",
};

export default function DestinationsPage() {
  const sections = (copy?.sections ?? []).map((s) => ({
    ...s,
    list: (s.tours ?? []).map(getTour).filter((t): t is Tour => !!t),
  }));
  return (
    <>
      <PageHero
        eyebrow="Destinations"
        title="Where we go"
        text="Regions of Bali and the islands next door, each with the tours that visit them."
        image={P.ulunDanu}
      />
      {sections.map((s, i) => (
        <section key={s.heading} aria-labelledby={`p2-d-${i}`} className="p2-wrap pt-[var(--p2-pad-y)] last:pb-[var(--p2-pad-y)]">
          <SplitHeading
            id={`p2-d-${i}`}
            eyebrow={`${String(i + 1).padStart(2, "0")} / ${String(sections.length).padStart(2, "0")}`}
            title={`${s.heading}:`}
            tail={`${s.list.length} ${s.list.length === 1 ? "tour" : "tours"}`}
            side={s.list.length > 4 ? <Btn to={href("/tours")}>All Tours</Btn> : undefined}
          />
          <ul className="p2-noscroll mt-10 flex snap-x gap-2 overflow-x-auto pb-1 max-md:-mx-[var(--p2-pad-x)] max-md:px-[var(--p2-pad-x)]">
            {s.list.map((t) => (
              <li key={t.slug} className="w-[min(80vw,330px)] shrink-0 snap-start">
                <TourCard tour={t} className="aspect-[330/420]" sizes="330px" />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
