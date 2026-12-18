import type { Metadata } from "next";
import { categories, img, tours } from "@/content";
import { GalleryTile } from "@/previews/p3/Cards";
import { BASE, catTitle, PHOTO, shortTitle } from "@/previews/p3/data";
import { GalleryGrid, type GalleryItem } from "@/previews/p3/GalleryGrid";
import { PageHero } from "@/previews/p3/Hero";
import { CtaBanner } from "@/previews/p3/Sections";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photos from Bali Majesty tours: temples, rice terraces, waterfalls, Nusa Penida, activities and more.",
};

function build(): GalleryItem[] {
  const seen = new Set<string>();
  const out: GalleryItem[] = [];
  // Car photos stay on the car hire page; the rest are interleaved tour by tour
  // (every tour's cover first, then every tour's second photo, …) so "All" reads as a mix.
  const list = tours.filter((t) => !t.categories.includes("car-hire"));
  const sets = list.map((t) => [t.image, ...t.gallery]);
  const max = Math.max(...sets.map((x) => x.length));
  for (let k = 0; k < max; k++) {
    list.forEach((t, j) => {
      const src = sets[j]?.[k];
      if (!src || seen.has(src) || /\.png$/i.test(src) || !img(src)) return;
      seen.add(src);
      const cat = t.categories[0] ?? "day-tours";
      out.push({
        key: src,
        cat,
        node: (
          <GalleryTile
            image={src}
            chip={catTitle(cat)}
            title={shortTitle(t)}
            caption={t.destinations.slice(0, 2).join(", ") || catTitle(cat)}
            href={`${BASE}/tours/${t.slug}`}
            className="aspect-[387/420]"
          />
        ),
      });
    });
  }
  return out;
}

export default function GalleryPage() {
  const items = build();
  const cats = categories.filter((c) => items.some((i) => i.cat === c.key)).map((c) => ({ key: c.key, title: c.title }));
  return (
    <>
      <PageHero
        image={PHOTO.lempuyang}
        eyebrow="Gallery"
        title="A Glimpse of Bali Through Our Tours."
        text={`${items.length} photos from our tours. Tap one to see the trip it comes from.`}
      />
      <section className="p3-bg px-5 pb-[72px] pt-[72px] min-[810px]:px-8 min-[810px]:pb-24 min-[810px]:pt-[100px] min-[1200px]:px-10 min-[1200px]:pb-[120px]">
        <div className="p3-wrap">
          <GalleryGrid items={items} cats={cats} />
        </div>
      </section>
      <CtaBanner eyebrow="See it yourself" title="Seen Enough? Come Along." secondary={false} primaryLabel="Explore Tours" primaryHref="/tours" />
    </>
  );
}
