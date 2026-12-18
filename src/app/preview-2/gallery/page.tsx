import type { Metadata } from "next";
import { Photo } from "@/components/shared/Photo";
import { img, tours } from "@/content";
import { shortTitle } from "@/previews/p2/data";
import { Rise } from "@/previews/p2/motion";
import { PageHero } from "@/previews/p2/PageHero";
import { href } from "@/previews/p2/ui";
import { TLink } from "@/components/shared/Transition";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photos from Bali Majesty tours: temples, rice terraces, Nusa Penida cliffs, Mount Batur sunrises and more.",
};

export default function GalleryPage() {
  // One photo per tour, skipping car hire, so every tile links to a real trip.
  const seen = new Set<string>();
  const items = tours
    .filter((t) => t.categories[0] !== "car-hire")
    .flatMap((t) => {
      const src = [t.image, ...t.gallery].find((s): s is string => !!s && !seen.has(s) && !!img(s));
      if (!src) return [];
      seen.add(src);
      return [{ src, tour: t }];
    })
    .slice(0, 24);
  return (
    <>
      <PageHero eyebrow="Gallery" title="Moments in Bali" text="A look at the places our guests visit, from the tours you can book with us." />
      <section aria-label="Photos" className="p2-wrap py-[var(--p2-pad-y)]">
        <ul className="columns-1 gap-2 sm:columns-2 lg:columns-3">
          {items.map(({ src, tour }, i) => (
            <li key={src} className="mb-2 break-inside-avoid">
              <Rise delay={(i % 3) * 0.06}>
                <TLink href={href(`/tours/${tour.slug}`)} className="p2-zoom-host group relative block overflow-hidden rounded-[24px]">
                  <Photo
                    src={src}
                    alt={shortTitle(tour)}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className={`p2-zoom w-full ${i % 4 === 0 ? "aspect-[4/5]" : i % 4 === 2 ? "aspect-square" : "aspect-[4/3]"}`}
                  />
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-5 pt-12 text-[16px] tracking-[-0.03em] text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 max-md:opacity-100">
                    {shortTitle(tour)}
                  </span>
                </TLink>
              </Rise>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
