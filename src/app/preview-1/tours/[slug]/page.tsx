import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { Photo } from "@/components/shared/Photo";
import { getCategory, getTour, priceLabel, relatedTours, tours } from "@/content";
import { Btn, InnerHero, SectionHead, u } from "@/previews/p1/ui";
import { Reveal } from "@/previews/p1/motion";
import { ReviewCard, TourCard, tourDuration, tourPlace } from "@/previews/p1/cards";
import { FaqList } from "@/previews/p1/client";
import { EnquiryForm } from "@/previews/p1/EnquiryForm";
import { IconBag, IconCheck, IconClock, IconGlobe, IconInfo, IconMinus, IconPin, IconTicket, IconUsers, IconWallet } from "@/previews/p1/Icons";

export const dynamicParams = false;

export function generateStaticParams() {
  return tours.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const t = getTour(slug);
  if (!t) return {};
  return { title: t.title, description: t.summary.slice(0, 160) };
}

const MULTI = new Set(["bali-tour-packages", "multi-day", "honeymoon"]);

function Check({ dash }: { dash?: boolean }) {
  return <span className={dash ? "p1-check p1-dash" : "p1-check"}>{dash ? <IconMinus size={13} /> : <IconCheck size={13} />}</span>;
}

function ListCard({ title, items, dash, icon }: { title: string; items: string[]; dash?: boolean; icon?: ReactNode }) {
  return (
    <div className="h-full rounded-[20px] border border-[var(--p1-line)] bg-white p-7 max-[767px]:p-6">
      <h3 className="p1-h4 flex items-center gap-2.5">
        {icon}
        {title}
      </h3>
      <ul className="mt-5 flex flex-col gap-3.5">
        {items.map((it, i) => (
          <li key={i} className="flex gap-3 text-[15px] leading-[1.6] text-[var(--p1-body)]">
            <Check dash={dash} />
            <span className="whitespace-pre-line pt-0.5">{it}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function TourPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = getTour(slug);
  if (!t) notFound();

  const cat = getCategory(t.categories[0] ?? "day-tours");
  const multi = t.categories.some((c) => MULTI.has(c));
  const dur = tourDuration(t);
  const related = relatedTours(t, 3);
  const gallery = [t.image, ...t.gallery].filter((x, i, a): x is string => !!x && a.indexOf(x) === i).slice(0, 5);

  type Fact = { icon: ReactNode; label: string; value: string };
  const facts = ([
    { icon: <IconGlobe size={20} />, label: "Destination", value: tourPlace(t) },
    dur ? { icon: <IconClock size={20} />, label: "Duration", value: dur } : null,
    cat ? { icon: <IconTicket size={20} />, label: "Tour type", value: cat.title } : null,
    t.groupSize ? { icon: <IconUsers size={20} />, label: "Group size", value: t.groupSize } : null,
    t.minAge ? { icon: <IconUsers size={20} />, label: "Minimum age", value: t.minAge } : null,
    t.pickup ? { icon: <IconPin size={20} />, label: "Pick-up", value: t.pickup } : null,
    { icon: <IconWallet size={20} />, label: "Starting price", value: priceLabel(t) },
  ] as (Fact | null)[]).filter((f): f is Fact => typeof f === "object" && f !== null);
  // the template shows five fact cards; keep the first four and the price
  const shownFacts = facts.length > 5 ? [...facts.slice(0, 4), facts[facts.length - 1]!] : facts;

  const stepLabel = (i: number) => {
    const s = t.itinerary[i];
    if (s?.time) return s.time;
    return multi ? `Day ${i + 1}` : `Stop ${i + 1}`;
  };

  return (
    <>
      <InnerHero
        image={t.image ?? t.gallery[0]}
        crumbs={[
          { label: "Tours", href: u("/tours") },
          ...(cat ? [{ label: cat.title, href: u(`/tours/category/${cat.key}`) }] : []),
        ]}
        eyebrow="Tour overview"
        title={t.title}
        lead={t.summary}
      />

      {/* Facts */}
      <section className="p1-bg-alt py-10">
        <div className="p1-container">
          <Reveal className="grid grid-cols-5 gap-3.5 max-[1199px]:grid-cols-3 max-[767px]:grid-cols-2">
            {shownFacts.map((f) => (
              <div key={f.label} className="rounded-[20px] bg-white p-5">
                <span className="text-[var(--p1-gold-text)]">{f.icon}</span>
                <p className="p1-meta mt-3">{f.label}</p>
                <p className="mt-1 text-[15px] font-semibold leading-[1.4]">{f.value}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Overview + highlights + gallery */}
      <section className="p1-sec--detail">
        <div className="p1-container">
          <div className="p1-row-2 items-start! gap-7">
            <Reveal>
              <SectionHead eyebrow="Overview" title="What This Tour Is About." />
              <div className="mt-5 flex flex-col gap-4">
                {(t.overview.length ? t.overview : [t.summary]).map((p, i) => (
                  <p key={i} className="p1-body text-[16px]!">
                    {p}
                  </p>
                ))}
              </div>
              <Btn href="#enquiry" className="mt-8">
                Enquire About This Tour
              </Btn>
            </Reveal>
            {t.highlights.length > 0 && (
              <Reveal className="p1-on-dark rounded-[24px] bg-[var(--p1-ink)] p-9 text-white max-[767px]:p-7">
                <h3 className="p1-h3-22">Highlights</h3>
                <ul className="mt-5 flex flex-col gap-[18px]">
                  {t.highlights.map((h, i) => (
                    <li key={i} className="flex gap-3 text-[15px] leading-[1.6] text-white/80">
                      <Check />
                      <span className="pt-0.5">{h}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
          </div>

          {gallery.length >= 3 && (
            <div className="p1-gap-detail grid grid-cols-4 grid-rows-[220px_220px] gap-4 max-[1199px]:grid-cols-2 max-[1199px]:grid-rows-[280px_180px_180px] max-[767px]:grid-rows-[220px_130px_130px]">
              {gallery.map((g, i) => (
                <Reveal key={g} className={i === 0 ? "col-span-2 row-span-2 max-[1199px]:row-span-1" : ""}>
                  <div className="relative h-full overflow-hidden rounded-[16px]">
                    <Photo src={g} alt={`${t.title}, photo ${i + 1}`} sizes={i === 0 ? "(min-width: 1200px) 592px, 92vw" : "(min-width: 1200px) 288px, 46vw"} className="absolute! inset-0" />
                  </div>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Itinerary */}
      {t.itinerary.length > 0 && (
        <section className="p1-sec--detail p1-bg-alt">
          <div className="p1-container">
            <Reveal>
              <SectionHead
                eyebrow={multi ? "Day by day" : "Your day"}
                title={multi ? "Sample Itinerary." : "Tour Itinerary."}
                lead={multi ? "How the days usually run. Every package can be adjusted to what you want." : "The stops on the day, in order. Times depend on your pick-up point and traffic."}
              />
            </Reveal>
            <ol className="p1-gap-detail flex flex-col gap-3.5">
              {t.itinerary.map((s, i) => (
                <Reveal as="li" key={i} className="flex items-start gap-7 rounded-[20px] bg-white py-6 pl-6 pr-7 max-[767px]:flex-col max-[767px]:gap-4">
                  <span className="grid h-[38px] min-w-[88px] shrink-0 place-items-center rounded-[14px] bg-[var(--p1-ink)] px-3 text-[13px] font-bold text-white">
                    {stepLabel(i)}
                  </span>
                  <div>
                    <h3 className="p1-h4">{s.title}</h3>
                    {s.text && <p className="p1-body mt-1.5 whitespace-pre-line">{s.text}</p>}
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* Included */}
      {(t.included.length > 0 || t.excluded.length > 0 || t.whatToBring.length > 0 || t.notes.length > 0) && (
        <section className="p1-sec--detail">
          <div className="p1-container">
            <Reveal>
              <SectionHead eyebrow="Good to know" title="What's Included." />
            </Reveal>
            <div className="p1-grid-2 p1-gap-detail items-stretch">
              {t.included.length > 0 && (
                <Reveal>
                  <ListCard title="What's included" items={t.included} />
                </Reveal>
              )}
              {t.excluded.length > 0 && (
                <Reveal>
                  <ListCard title="Not included" items={t.excluded} dash />
                </Reveal>
              )}
              {t.whatToBring.length > 0 && (
                <Reveal>
                  <ListCard title="What to bring" items={t.whatToBring} icon={<IconBag size={20} className="text-[var(--p1-gold-text)]" />} />
                </Reveal>
              )}
              {t.notes.map((n) => (
                <Reveal key={n.heading}>
                  <ListCard title={n.heading} items={n.items} icon={<IconInfo size={20} className="text-[var(--p1-gold-text)]" />} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Reviews (only the real ones) */}
      {t.reviews.length > 0 && (
        <section className="p1-sec--detail p1-bg-alt">
          <div className="p1-container">
            <Reveal>
              <SectionHead center eyebrow="Traveller reviews" title="What Guests Say About This Tour." />
            </Reveal>
            <div className="p1-grid-3 p1-gap-detail">
              {t.reviews.map((r, i) => (
                <Reveal key={i}>
                  <div className="h-full rounded-[24px] shadow-[var(--p1-shadow-card)]">
                    <ReviewCard name={r.name} meta={r.date} text={r.text} rating={r.rating} />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Booking enquiry */}
      <section id="enquiry" className="p1-sec--detail p1-bg-dark p1-on-dark relative scroll-mt-[var(--p1-header-h)] overflow-hidden">
        <span className="p1-glow -bottom-[300px] -left-[200px]" aria-hidden="true" />
        <div className="p1-container relative p1-row-2 items-start! gap-[56px]">
          <Reveal>
            <SectionHead eyebrow="Price & booking" title="Book This Tour." lead="Send your date and party size. We confirm availability by WhatsApp or email; no payment is taken here." />
            <p className="mt-8 text-[15px] text-white/70">{t.price.amount != null && (t.price.table?.length ? "Prices from" : "Price")}</p>
            <p className="mt-1 flex flex-wrap items-baseline gap-x-2">
              <span className="text-[36px] font-extrabold leading-none tracking-[-0.02em] max-[767px]:text-[30px]">{priceLabel(t).replace(/^From /, "")}</span>
              {t.price.unit && <span className="text-[15px] text-white/70">{t.price.unit}</span>}
            </p>
            {t.price.table && t.price.table.length > 0 && (
              <table className="p1-table mt-8 text-white/85 [&_td]:border-white/10">
                <caption className="sr-only">Price options</caption>
                <tbody>
                  {t.price.table.map((r) => (
                    <tr key={r.label}>
                      <td>{r.label}</td>
                      <td className="text-white">{r.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </Reveal>
          <Reveal y={50}>
            <EnquiryForm compact initial={{ tour: t.title }} title="Enquire About This Tour" idPrefix="p1-tour" />
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      {t.faq.length > 0 && (
        <section className="p1-sec--detail">
          <div className="p1-container">
            <Reveal>
              <SectionHead center eyebrow="Questions" title="Frequently Asked Questions." />
            </Reveal>
            <Reveal className="p1-gap-detail">
              <FaqList items={t.faq.map((f) => ({ q: f.q, a: f.a }))} itemClassName="p1-faq-item--bordered" />
            </Reveal>
          </div>
        </section>
      )}

      {/* Related */}
      {related.length > 0 && (
        <section className="p1-sec--detail p1-bg-alt">
          <div className="p1-container">
            <Reveal>
              <SectionHead eyebrow="More to explore" title="You May Also Like." />
            </Reveal>
            <div className="p1-grid-3 p1-gap-detail">
              {related.map((r) => (
                <Reveal key={r.slug}>
                  <TourCard tour={r} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
