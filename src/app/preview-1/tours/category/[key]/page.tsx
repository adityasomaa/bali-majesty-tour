import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Photo } from "@/components/shared/Photo";
import { TLink } from "@/components/shared/Transition";
import { categories, getCategory, nusaHub, pages, toursIn, type CategoryKey } from "@/content";
import { Btn, CtaSection, HeadRow, InnerHero, SectionHead, u } from "@/previews/p1/ui";
import { Reveal } from "@/previews/p1/motion";
import { FeatureCard, ReviewCard, TourCard } from "@/previews/p1/cards";
import { ShowMore } from "@/previews/p1/client";
import { CTA_IMG, pic } from "@/previews/p1/data";
import { IconCar, IconChat, IconCheck, IconHeart, IconShield, IconUsers, IconWallet } from "@/previews/p1/Icons";

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((c) => ({ key: c.key }));
}

/** Which page of the current site carries the copy for each category. */
const pageFor: Partial<Record<CategoryKey, string>> = {
  "bali-tour-packages": "bali-tour-packages",
  "multi-day": "multi-day-tour-tickets",
  honeymoon: "bali-honeymoon-tour-packages",
  activities: "bali-activity",
  atv: "best-atv-adventure-in-bali",
  "day-tours": "popular-tour-in-bali",
  "car-hire": "rates-vehicles",
};

/** A photo per category, from its own tours. */
const imageFor: Record<CategoryKey, string | null> = {
  "bali-tour-packages": pic("bali-tour-package-5days-4nights", 0),
  "multi-day": pic("bali-tour-package-4-days", 0),
  honeymoon: pic("bali-honeymoon-6-days-5-nights", 0),
  "nusa-penida": pic("west-nusa-penida-tour", 0),
  activities: pic("bali-rafting-activities", 0),
  atv: pic("bali-atv-ride", 3),
  "day-tours": pic("ubud-kintamani-tour", 0),
  "car-hire": pic("bali-private-car-charter-with-english-speaking-driver", 0),
};

export async function generateMetadata({ params }: { params: Promise<{ key: string }> }): Promise<Metadata> {
  const { key } = await params;
  const c = getCategory(key);
  if (!c) return {};
  return { title: c.title, description: `${c.blurb} ${toursIn(c.key).length} trips from Bali Majesty Tour.` };
}

const whyIcons = [<IconWallet key="w" size={24} />, <IconHeart key="h" size={24} />, <IconCheck key="c" size={24} />, <IconUsers key="u" size={24} />, <IconChat key="ch" size={24} />, <IconShield key="s" size={24} />];

export default async function CategoryPage({ params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  const cat = getCategory(key);
  if (!cat) notFound();
  const list = toursIn(cat.key);
  const copy = pageFor[cat.key] ? pages[pageFor[cat.key]!] : undefined;
  const isNusa = cat.key === "nusa-penida";

  const intro: string[] = isNusa
    ? [...nusaHub.intro, ...(nusaHub.sections[0]?.paragraphs.slice(0, 2) ?? [])]
    : [...(copy?.intro ?? []), ...(copy?.sections.flatMap((s) => s.paragraphs) ?? [])];
  const h2 = isNusa ? nusaHub.title : copy?.title && copy.title !== cat.title ? copy.title : `About our ${cat.title.toLowerCase()}`;
  const why = isNusa ? nusaHub.sections.find((s) => s.heading.toLowerCase().startsWith("why")) : undefined;
  const reviews = isNusa
    ? [
        ...list.flatMap((t) => t.reviews.map((r) => ({ name: r.name, meta: [t.title, r.date].filter(Boolean).join(" · "), text: r.text, rating: r.rating }))),
        ...nusaHub.reviews.map((r) => ({ name: r.name, meta: ["Nusa Penida tour", r.date].filter(Boolean).join(" · "), text: r.text, rating: undefined })),
      ]
    : [];

  return (
    <>
      <InnerHero
        image={imageFor[cat.key]}
        crumbs={[{ label: "Tours", href: u("/tours") }, { label: cat.title }]}
        eyebrow={`${list.length} ${list.length === 1 ? "trip" : "trips"}`}
        title={cat.title}
        lead={cat.blurb}
      />

      {/* Overview */}
      <section className="p1-sec">
        <div className="p1-container p1-row-2 gap-[56px]">
          <Reveal>
            <SectionHead eyebrow="Overview" title={h2} />
            <div className="mt-5 flex flex-col gap-4">
              {intro.slice(0, 4).map((p, i) => (
                <p key={i} className={i === 0 ? "p1-lead" : "p1-body"}>
                  {p}
                </p>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Btn href={`${u("/contact")}?interest=${encodeURIComponent(cat.title)}#enquiry`}>Enquire Now</Btn>
              {cat.key === "car-hire" && (
                <Btn href={u("/car-hire")} variant="outline-dark">
                  See all vehicle rates
                </Btn>
              )}
            </div>
          </Reveal>
          <Reveal y={50}>
            <div className="relative aspect-[568/520] overflow-hidden rounded-[24px]">
              <Photo src={list[0]?.gallery[1] ?? imageFor[cat.key]} sizes="(min-width: 1200px) 568px, 92vw" className="absolute! inset-0" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Tours */}
      <section className="p1-sec p1-bg-alt">
        <div className="p1-container">
          <HeadRow action={<Btn href={u("/tours")} variant="dark">View All Tours</Btn>}>
            <SectionHead eyebrow={cat.title} title={`${list.length} ${list.length === 1 ? "Trip" : "Trips"} to Choose From.`} lead="Prices are starting prices in Indonesian rupiah, with the unit shown on each tour." />
          </HeadRow>
          <nav aria-label="Tour categories" className="mt-8">
            <ul className="flex flex-wrap gap-2.5">
              {categories.map((c) => (
                <li key={c.key}>
                  <TLink
                    href={u(`/tours/category/${c.key}`)}
                    className="p1-filter-chip"
                    aria-current={c.key === cat.key ? "page" : undefined}
                  >
                    {c.title} <span className="p1-count">{toursIn(c.key).length}</span>
                  </TLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="p1-grid-3 mt-10">
            {list.map((t) => (
              <Reveal key={t.slug}>
                <TourCard tour={t} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {why?.items && (
        <section className="p1-sec">
          <div className="p1-container">
            <Reveal>
              <SectionHead center eyebrow="Why choose us" title="Why Travel to Nusa Penida With Us." lead={why.paragraphs[0]} />
            </Reveal>
            <div className="p1-grid-3 p1-gap">
              {why.items.map((it, i) => {
                const [title, ...rest] = it.split(": ");
                return (
                  <Reveal key={it}>
                    <FeatureCard icon={whyIcons[i % whyIcons.length]} title={title ?? it} text={rest.join(": ")} />
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {reviews.length > 0 && (
        <section id="reviews" className="p1-sec p1-bg-dark p1-on-dark relative scroll-mt-[var(--p1-header-h)] overflow-hidden">
          <span className="p1-glow -right-[200px] -top-[200px]" aria-hidden="true" />
          <div className="p1-container relative">
            <Reveal>
              <SectionHead center eyebrow="Traveller reviews" title="What Our Nusa Penida Guests Say." lead={`${reviews.length} reviews, exactly as our guests wrote them.`} />
            </Reveal>
            <div className="p1-gap">
              <ShowMore
                className="p1-grid-3"
                initial={6}
                label="Show all reviews"
                items={reviews.map((r, i) => (
                  <ReviewCard key={`${r.name}-${i}`} name={r.name} meta={r.meta} text={r.text} rating={r.rating} />
                ))}
              />
            </div>
          </div>
        </section>
      )}

      {cat.key === "car-hire" && (
        <section className="p1-sec">
          <div className="p1-container">
            <Reveal className="p1-head-row">
              <SectionHead eyebrow="Car hire" title="Need a Car for More Than a Day?" lead="See every vehicle, from small cars to 45-seat buses, with full-day, half-day and self-drive rates." />
              <Btn href={u("/car-hire")} variant="dark">
                <IconCar size={18} /> Vehicle Rates
              </Btn>
            </Reveal>
          </div>
        </section>
      )}

      <CtaSection
        image={CTA_IMG}
        title="Want Something a Little Different?"
        text="Every trip can be adjusted. Tell us what you would like to see and we will quote you the best price."
        label="Ask for a Custom Trip"
        href={u("/contact")}
        tight={cat.key === "car-hire"}
      />
    </>
  );
}
