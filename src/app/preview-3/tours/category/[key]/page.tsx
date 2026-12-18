import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Photo } from "@/components/shared/Photo";
import { Reveal } from "@/components/shared/Reveal";
import { categories, getCategory, nusaHub, pages, toursIn, type CategoryKey } from "@/content";
import { FeatureCard, StoryCard, TourNumberCard } from "@/previews/p3/Cards";
import { BASE, cap, categoryImage, categoryPage, PHOTO } from "@/previews/p3/data";
import { PageHero } from "@/previews/p3/Hero";
import { CtaBanner } from "@/previews/p3/Sections";
import { Btn, Check, Eyebrow, SectionHead } from "@/previews/p3/ui";

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((c) => ({ key: c.key }));
}

export async function generateMetadata({ params }: { params: Promise<{ key: string }> }): Promise<Metadata> {
  const { key } = await params;
  const c = getCategory(key);
  if (!c) return {};
  return { title: c.title, description: `${c.blurb} ${toursIn(c.key).length} trips from Bali Majesty Tour.` };
}

const heroFor: Partial<Record<CategoryKey, string>> = {
  "nusa-penida": PHOTO.penida,
  honeymoon: PHOTO.couple,
  "car-hire": PHOTO.cars,
};

export default async function CategoryPage({ params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  const cat = getCategory(key);
  if (!cat) notFound();
  const list = toursIn(cat.key);
  const isPenida = cat.key === "nusa-penida";
  const copy = categoryPage[cat.key] ? pages[categoryPage[cat.key]!] : undefined;

  // Intro copy: the matching page on the current site (Nusa Penida has its own hub).
  const introParas = isPenida
    ? [...nusaHub.intro, ...(nusaHub.sections[0]?.paragraphs.slice(0, 2) ?? [])]
    : [...(copy?.intro ?? []), ...(copy?.sections.flatMap((s) => s.paragraphs) ?? [])];
  const introTitle = isPenida ? nusaHub.title : (copy?.title ?? cat.title);
  const why = isPenida ? nusaHub.sections.find((s) => s.heading === "Why choose us") : undefined;
  const closing = isPenida ? nusaHub.sections.find((s) => s.heading === "Nusa Penida tour packages") : undefined;
  const reviews = isPenida ? nusaHub.reviews.filter((r) => r.text.length >= 120 && r.text.length <= 420).slice(0, 6) : [];
  const second = list[1]?.image ?? list[0]?.image ?? null;

  return (
    <>
      <PageHero image={heroFor[cat.key] ?? categoryImage(cat.key)} eyebrow={`${list.length} trips`} title={cat.title} text={cat.blurb} />

      {/* Who-we-are style split: photo left, the category's own copy right */}
      <section className="p3-sec p3-bg">
        <div className="p3-wrap p3-split">
          <Reveal y={40}>
            <div className="relative aspect-[576/520] overflow-hidden rounded-[24px]">
              <Photo src={second} className="p3-fill" sizes="(min-width:1200px) 576px, (min-width:810px) 50vw, 100vw" alt="" />
            </div>
          </Reveal>
          <Reveal y={40} className="flex flex-col items-start gap-[18px]">
            <Eyebrow>{cat.title}</Eyebrow>
            <h2 className="p3-h2">{introTitle}</h2>
            <div className="flex flex-col gap-4">
              {introParas.map((p) => (
                <p key={p.slice(0, 40)} className="p3-lg p3-muted">
                  {p}
                </p>
              ))}
            </div>
            {cat.key === "car-hire" && (
              <Btn href={`${BASE}/car-hire`} variant="outline">
                See every vehicle and rate
              </Btn>
            )}
          </Reveal>
        </div>
      </section>

      {/* Activities grid */}
      <section className="p3-sec p3-alt">
        <div className="p3-wrap">
          <Reveal y={40}>
            <SectionHead eyebrow="Choose your trip" title={`${cat.title} We Offer`} text="Open a trip for the itinerary, what is included, the price and how to book." />
          </Reveal>
          <div className="p3-grid3 p3-gap">
            {list.map((t, i) => (
              <Reveal y={40} key={t.slug}>
                <TourNumberCard tour={t} n={i + 1} />
              </Reveal>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap justify-center gap-2.5">
            {categories
              .filter((c) => c.key !== cat.key)
              .map((c) => (
                <Btn key={c.key} href={`${BASE}/tours/category/${c.key}`} variant="outline">
                  {c.title}
                </Btn>
              ))}
          </div>
        </div>
      </section>

      {why && (
        <section className="p3-sec p3-bg">
          <div className="p3-wrap">
            <Reveal y={40}>
              <SectionHead eyebrow="Why choose us" title="What Every Nusa Penida Trip Includes" text={why.paragraphs[0]} />
            </Reveal>
            <div className="p3-grid3 p3-gap">
              {(why.items ?? []).map((item, i) => {
                const [t, ...rest] = item.split(": ");
                return (
                  <Reveal y={40} key={item}>
                    <FeatureCard n={i + 1} title={t ?? item} text={cap(rest.join(": "))} />
                  </Reveal>
                );
              })}
            </div>
            {closing && (
              <Reveal y={40} className="mx-auto mt-14 flex max-w-[760px] flex-col gap-4 text-center">
                {closing.paragraphs.map((p) => (
                  <p key={p.slice(0, 40)} className="p3-lg p3-muted">
                    {p}
                  </p>
                ))}
                {closing.items && (
                  <ul className="mx-auto mt-2 flex flex-col gap-2 text-left">
                    {closing.items.map((x) => (
                      <li key={x} className="p3-body flex gap-2">
                        <Check />
                        {x}
                      </li>
                    ))}
                  </ul>
                )}
              </Reveal>
            )}
          </div>
        </section>
      )}

      {reviews.length > 0 && (
        <section className="p3-sec p3-alt">
          <div className="p3-wrap">
            <Reveal y={40}>
              <SectionHead eyebrow="Guest stories" title="Reviews From Our Nusa Penida Guests" text={`${nusaHub.reviews.length} reviews on our Nusa Penida page — a few of them below.`} />
            </Reveal>
            <div className="p3-grid3 p3-gap">
              {reviews.map((r) => (
                <Reveal y={40} key={r.name + r.text.slice(0, 16)}>
                  <StoryCard r={{ ...r, tour: "Nusa Penida tour" }} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBanner eyebrow={cat.title} title={`Plan Your ${cat.title.replace(/ with Driver$/, "")} With Us.`} secondary />
    </>
  );
}
