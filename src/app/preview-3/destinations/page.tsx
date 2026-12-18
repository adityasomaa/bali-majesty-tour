import type { Metadata } from "next";
import { Reveal } from "@/components/shared/Reveal";
import { getTour, pages, type Tour } from "@/content";
import { GalleryTile, TourPhotoCard } from "@/previews/p3/Cards";
import { PHOTO } from "@/previews/p3/data";
import { ExpandGrid } from "@/previews/p3/ExpandGrid";
import { PageHero } from "@/previews/p3/Hero";
import { CtaBanner } from "@/previews/p3/Sections";
import { Eyebrow } from "@/previews/p3/ui";

export const metadata: Metadata = {
  title: "Destinations",
  description: "Where our Bali tours go: Ubud, Tabanan, Nusa Penida, Nusa Lembongan, East Bali, Buleleng and Badung.",
};

const slugify = (s: string) => s.toLowerCase().replace(/\s+/g, "-");

export default function DestinationsPage() {
  const sections = (pages.destinations?.sections ?? []).map((s) => {
    const list = (s.tours ?? []).map((x) => getTour(x)).filter((t): t is Tour => !!t);
    return { ...s, list, cover: s.image ?? list[0]?.image ?? null };
  });

  return (
    <>
      <PageHero
        image={PHOTO.stairs}
        eyebrow="Destinations"
        title="Where in Bali Would You Like to Go?"
        text="From the rice terraces of Ubud to the cliffs of Nusa Penida — every region we visit, and the tours that take you there."
      />

      {/* Overview tiles */}
      <section className="p3-sec p3-bg">
        <div className="p3-wrap grid grid-cols-1 gap-4 min-[600px]:grid-cols-2 min-[1200px]:grid-cols-4">
          {sections.map((s) => (
            <Reveal y={40} key={s.heading}>
              <GalleryTile
                image={s.cover}
                chip={`${s.list.length} ${s.list.length === 1 ? "tour" : "tours"}`}
                title={s.heading}
                href={`#${slugify(s.heading)}`}
                className="aspect-[287/300]"
                sizes="(min-width:1200px) 287px, (min-width:600px) 50vw, 100vw"
              />
            </Reveal>
          ))}
        </div>
      </section>

      {sections.map((s, i) => (
        <section key={s.heading} id={slugify(s.heading)} className={`p3-sec scroll-mt-20 ${i % 2 === 0 ? "p3-alt" : "p3-bg"}`}>
          <div className="p3-wrap">
            <Reveal y={40} className="flex flex-col items-start gap-[18px] min-[810px]:flex-row min-[810px]:items-end min-[810px]:justify-between">
              <div className="flex flex-col items-start gap-[18px]">
                <Eyebrow>{`${s.list.length} ${s.list.length === 1 ? "tour" : "tours"}`}</Eyebrow>
                <h2 className="p3-h2">{s.heading}</h2>
              </div>
              {s.paragraphs[0] && <p className="p3-lg p3-muted max-w-[480px]">{s.paragraphs[0]}</p>}
            </Reveal>
            <div className="mt-12">
              <ExpandGrid label="tours" items={s.list.map((t) => <TourPhotoCard key={t.slug} tour={t} h={440} />)} />
            </div>
          </div>
        </section>
      ))}

      <CtaBanner eyebrow="Can't decide?" title="Tell Us What You Love. We'll Plan the Route." />
    </>
  );
}
