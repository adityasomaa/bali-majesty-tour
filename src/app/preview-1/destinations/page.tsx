import type { Metadata } from "next";
import { Photo } from "@/components/shared/Photo";
import { Btn, CtaSection, InnerHero, SectionHead, u } from "@/previews/p1/ui";
import { Reveal } from "@/previews/p1/motion";
import { DestinationCard, TourCard } from "@/previews/p1/cards";
import { CTA_IMG, destinationBlurb, destinations, pic } from "@/previews/p1/data";

export const metadata: Metadata = {
  title: "Destinations in Bali",
  description: `Where our tours go: ${destinations.map((d) => d.name).join(", ")}. Every destination with the tours that visit it.`,
};

export default function DestinationsPage() {
  const list = destinations.filter((d) => d.tours.length > 0);
  return (
    <>
      <InnerHero
        image={pic("ubud-water-fall-tour", 0)}
        crumbs={[{ label: "Destinations" }]}
        eyebrow="Explore the island"
        title="Places Worth Crossing the Island For."
        lead="From Ubud's art villages and rice terraces to the temples of Tabanan, the beaches of Badung and the cliffs of Nusa Penida: each area with the tours that take you there."
      />

      <section className="p1-sec p1-bg-alt">
        <div className="p1-container">
          <div className="p1-grid-3">
            {list.map((d) => (
              <Reveal key={d.slug}>
                <DestinationCard
                  title={d.name}
                  pill={`${d.tours.length} ${d.tours.length === 1 ? "tour" : "tours"}`}
                  text={destinationBlurb(d)}
                  image={d.image}
                  href={`#${d.slug}`}
                  cta="See the tours"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {list.map((d, i) => (
        <section key={d.slug} id={d.slug} className={`p1-sec--detail scroll-mt-[var(--p1-header-h)] ${i % 2 ? "p1-bg-alt" : ""}`}>
          <div className="p1-container">
            <div className="p1-row-2 gap-[56px]">
              <Reveal className={i % 2 ? "min-[1200px]:order-2" : ""}>
                <SectionHead
                  eyebrow="Destination"
                  title={d.name}
                  lead={`${d.tours.length} ${d.tours.length === 1 ? "tour visits" : "tours visit"} ${d.name}. ${destinationBlurb(d)}`}
                />
                <Btn href={`${u("/contact")}?interest=${encodeURIComponent(`A trip to ${d.name}`)}#enquiry`} className="mt-8">
                  Plan a Trip Here
                </Btn>
              </Reveal>
              <Reveal y={50}>
                <div className="relative aspect-[568/420] overflow-hidden rounded-[24px]">
                  <Photo src={d.image} sizes="(min-width: 1200px) 568px, 92vw" className="absolute! inset-0" />
                </div>
              </Reveal>
            </div>
            <div className="p1-grid-3 p1-gap-detail">
              {d.tours.slice(0, 3).map((t) => (
                <Reveal key={t.slug}>
                  <TourCard tour={t} />
                </Reveal>
              ))}
            </div>
            {d.tours.length > 3 && (
              <details className="group mt-7">
                <summary className="p1-btn p1-btn--outline-dark cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                  <span className="group-open:hidden">Show all {d.tours.length} tours in {d.name}</span>
                  <span className="hidden group-open:inline">Show fewer</span>
                </summary>
                <div className="p1-grid-3 mt-7">
                  {d.tours.slice(3).map((t) => (
                    <TourCard key={t.slug} tour={t} />
                  ))}
                </div>
              </details>
            )}
          </div>
        </section>
      ))}

      <CtaSection
        image={CTA_IMG}
        title="Want to Combine a Few Places?"
        text="Many of our day tours combine two or three areas. Tell us what you would like to see and we will plan the route."
        label="Plan My Route"
        href={u("/contact")}
        alt={list.length % 2 === 1}
      />
    </>
  );
}
