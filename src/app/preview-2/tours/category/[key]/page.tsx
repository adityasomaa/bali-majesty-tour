import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categories, getCategory, nusaHub, pages, toursIn, type CategoryKey } from "@/content";
import { categoryPage, nusaCount } from "@/previews/p2/data";
import { Rise, Words } from "@/previews/p2/motion";
import { PageHero } from "@/previews/p2/PageHero";
import { ReviewCard } from "@/previews/p2/Reviews";
import { TourRow } from "@/previews/p2/TourRow";
import { ToursBrowser } from "@/previews/p2/ToursBrowser";
import { Btn, Eyebrow, Icon, href } from "@/previews/p2/ui";

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((c) => ({ key: c.key }));
}

type Props = { params: Promise<{ key: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { key } = await params;
  const c = getCategory(key);
  if (!c) return {};
  const copy = key === "nusa-penida" ? null : pages[categoryPage[key] ?? ""];
  return { title: c.title, description: copy?.metaDescription ?? c.blurb };
}

export default async function CategoryPage({ params }: Props) {
  const { key } = await params;
  const cat = getCategory(key);
  if (!cat) notFound();
  const list = toursIn(cat.key as CategoryKey);
  const copy = cat.key === "nusa-penida" ? null : pages[categoryPage[cat.key] ?? ""];
  const intro = cat.key === "nusa-penida" ? nusaHub.intro : (copy?.intro ?? []);
  const banner = cat.key === "nusa-penida" ? (nusaHub.image ?? list[0]?.image) : (list.find((t) => t.image)?.image ?? null);
  const extra = copy?.sections.filter((s) => s.paragraphs.length > 0) ?? [];

  return (
    <>
      <PageHero eyebrow={`${list.length} ${list.length === 1 ? "tour" : "tours"}`} title={cat.title} text={cat.blurb} image={banner} />

      {intro.length > 0 && (
        <section className="p2-section p2-wrap">
          <div className="flex flex-col gap-6 md:flex-row md:gap-16">
            <Eyebrow className="self-start md:w-[110px]">Overview</Eyebrow>
            <div className="max-w-[830px] flex-1">
              {(intro[0]?.length ?? 0) <= 200 ? (
                <Words as="h2" text={intro[0] ?? ""} className="p2-h4" />
              ) : (
                <h2 className="sr-only">Overview</h2>
              )}
              {intro.slice((intro[0]?.length ?? 0) <= 200 ? 1 : 0).map((p) => (
                <Rise as="p" key={p.slice(0, 20)} className="p2-lead p2-ink2 mt-6">
                  {p}
                </Rise>
              ))}
              {extra.map((s) => (
                <Rise key={s.heading} className="mt-10">
                  <h3 className="p2-h5">{s.heading}</h3>
                  {s.paragraphs.map((p) => (
                    <p key={p.slice(0, 20)} className="p2-body p2-ink2 mt-3">
                      {p}
                    </p>
                  ))}
                </Rise>
              ))}
            </div>
          </div>
        </section>
      )}

      {cat.key === "nusa-penida" && (
        <section className="p2-wrap pb-[var(--p2-pad-y)]">
          <div className="grid gap-2 lg:grid-cols-2">
            {nusaHub.sections.map((s, i) => (
              <Rise key={s.heading} delay={i * 80} className="rounded-[24px] bg-[#fafafa] p-6 md:p-8">
                <h2 className="p2-h5">{s.heading}</h2>
                {s.paragraphs.map((p) => (
                  <p key={p.slice(0, 24)} className="mt-3 text-[15px] leading-[1.4] text-[#404040]">
                    {p}
                  </p>
                ))}
                {s.items && (
                  <ul className="mt-4 space-y-2">
                    {s.items.map((it) => (
                      <li key={it} className="flex gap-2 text-[14px] leading-[1.35] text-[#121212]">
                        <Icon name="check" className="mt-0.5 size-4" />
                        {it}
                      </li>
                    ))}
                  </ul>
                )}
              </Rise>
            ))}
          </div>
        </section>
      )}

      <section className="p2-wrap pb-[var(--p2-pad-y)]">
        <div className="mb-[42px] flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Words as="h2" text={`${cat.title}:`} tail={`${list.length} ${list.length === 1 ? "option" : "options"}`} className="p2-h2 md:pl-16" />
          <Btn to={href("/tours")} arrow="desktop">
            All Tours
          </Btn>
        </div>
        <ToursBrowser items={list.map((t, i) => ({ slug: t.slug, cats: t.categories, node: <TourRow tour={t} priority={i === 0 && !banner} /> }))} />
      </section>

      {cat.key === "nusa-penida" && nusaHub.reviews.length > 0 && (
        <section className="p2-wrap pb-[var(--p2-pad-y)]">
          <Eyebrow>Reviews</Eyebrow>
          <Words as="h2" text="What guests say about" tail={`our ${nusaCount} Nusa Penida trips`} className="p2-h2 mt-6 max-w-[760px] md:pl-16" />
          <ul className="mt-[42px] columns-1 gap-2 md:columns-2 lg:columns-3">
            {nusaHub.reviews.slice(0, 12).map((r) => (
              <li key={r.name + r.text.slice(0, 10)} className="mb-2 break-inside-avoid">
                <ReviewCard r={r} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
