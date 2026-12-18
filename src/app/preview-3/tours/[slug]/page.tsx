import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Photo } from "@/components/shared/Photo";
import { Reveal } from "@/components/shared/Reveal";
import { getTour, priceLabel, relatedTours, tours, whatsappLink, business } from "@/content";
import { FactTile, InfoCard, StoryCard, TourPhotoCard } from "@/previews/p3/Cards";
import { catTitle, placeChip, shortTitle, tourOptions } from "@/previews/p3/data";
import { EnquiryForm } from "@/previews/p3/EnquiryForm";
import { FaqList } from "@/previews/p3/Faq";
import { DetailHero } from "@/previews/p3/Hero";
import { CtaBanner } from "@/previews/p3/Sections";
import { Check, Cross, SectionHead } from "@/previews/p3/ui";

export const dynamicParams = false;

export function generateStaticParams() {
  return tours.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const t = getTour(slug);
  if (!t) return {};
  return { title: shortTitle(t), description: t.summary.slice(0, 160) };
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-4">
      <h3 className="p3-h3">{title}</h3>
      {children}
    </div>
  );
}

export default async function TourPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = getTour(slug);
  if (!t) notFound();

  const price = priceLabel(t);
  const facts: { label: string; value: string }[] = [
    { label: "Price", value: t.price.unit && t.price.amount != null ? `${price} / ${t.price.unit.replace(/^per /, "")}` : price },
  ];
  if (t.duration) facts.push({ label: "Duration", value: t.duration });
  if (t.groupSize) facts.push({ label: "Group", value: t.groupSize });
  if (t.minAge && facts.length < 3) facts.push({ label: "Minimum age", value: t.minAge });
  if (facts.length < 3) facts.push({ label: "Trip type", value: catTitle(t.categories[0] ?? "day-tours") });

  const pickupLines = (t.pickup ?? "")
    .split("\n")
    .map((l) => l.replace(/::/g, ":").trim())
    .filter((l) => l && !/:\s*$/.test(l));
  const gallery = t.gallery.filter((g) => g !== t.image).slice(0, 6);
  const related = relatedTours(t, 3);
  const wa = whatsappLink(`Hi ${business.name}, I have a question about "${t.title}".`);

  return (
    <>
      <DetailHero image={t.image} chip={placeChip(t)} title={shortTitle(t)} text={t.summary} />

      <section className="p3-bg px-5 pb-[72px] pt-[72px] min-[810px]:px-8 min-[810px]:pb-24 min-[810px]:pt-24 min-[1200px]:px-10 min-[1200px]:pb-[120px]">
        <div className="p3-wrap grid gap-10 [grid-template-areas:'facts'_'aside'_'body'] min-[810px]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] min-[810px]:gap-8 min-[810px]:[grid-template-areas:'facts_aside'_'body_body'] min-[1200px]:grid-cols-[minmax(0,792px)_360px] min-[1200px]:justify-between min-[1200px]:gap-x-12 min-[1200px]:[grid-template-areas:'facts_aside'_'body_aside']">
          {/* Fact tiles */}
          <Reveal y={40} className="grid content-start gap-3 [grid-area:facts] min-[1200px]:grid-cols-3">
            {facts.slice(0, 3).map((f) => (
              <FactTile key={f.label} label={f.label} value={f.value} />
            ))}
          </Reveal>

          {/* Sticky reserve card */}
          <aside className="[grid-area:aside]">
            <div className="p3-sticky flex flex-col items-start gap-4 rounded-[28px] bg-[var(--p3-primary)] p-7 text-white min-[810px]:p-8">
              <span className="p3-eye text-white/60">Reserve this tour</span>
              <p className="p3-h3 font-[family-name:var(--f-display)] font-medium">
                {price}
                {t.price.unit && t.price.amount != null && <span className="text-white/60"> / {t.price.unit.replace(/^per /, "")}</span>}
              </p>
              <p className="p3-sm text-white/70">
                Share your date and group size and we&apos;ll confirm availability by WhatsApp or email. Pay a deposit or pay on arrival.
              </p>
              <div className="flex flex-col items-start gap-2.5">
                <a href="#book" className="p3-btn p3-btn--gold">
                  <span>Book This Tour</span>
                  <span className="p3-dot" aria-hidden="true" />
                </a>
                <a href={wa} target="_blank" rel="noopener noreferrer" className="p3-btn p3-btn--glass">
                  <span>Ask a Question</span>
                  <span className="p3-dot" aria-hidden="true" />
                </a>
              </div>
            </div>
          </aside>

          {/* Rich text */}
          <div className="flex min-w-0 flex-col gap-12 [grid-area:body]">
            <Reveal y={40} className="p3-rich flex flex-col gap-5">
              <h2 className="p3-h2 text-[var(--p3-ink)]">About the tour</h2>
              <div>
                {(t.overview.length ? t.overview : [t.summary]).map((p) => (
                  <p key={p.slice(0, 40)}>{p}</p>
                ))}
              </div>
            </Reveal>

            {t.highlights.length > 0 && (
              <Reveal y={40} className="p3-rich">
                <Block title="Highlights">
                  <ul className="p3-bul">
                    {t.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </Block>
              </Reveal>
            )}

            {t.itinerary.length > 0 && (
              <Reveal y={40}>
                <Block title="Itinerary">
                  <ol className="flex flex-col gap-3">
                    {t.itinerary.map((s, i) => (
                      <li key={s.title + i} className="flex gap-4 rounded-[18px] border border-[var(--p3-hair)] bg-[var(--p3-card)] p-5">
                        <span className="p3-chip p3-eye h-fit !bg-[var(--p3-alt)] !tracking-normal">{String(i + 1).padStart(2, "0")}</span>
                        <div className="flex min-w-0 flex-col gap-1">
                          <p className="p3-h4 font-[family-name:var(--f-display)] font-medium">
                            {s.title}
                            {s.time && <span className="p3-sm p3-muted font-[family-name:var(--f-body)]"> · {s.time}</span>}
                          </p>
                          {s.text && <p className="p3-sm p3-muted">{s.text}</p>}
                        </div>
                      </li>
                    ))}
                  </ol>
                </Block>
              </Reveal>
            )}

            {(t.included.length > 0 || t.excluded.length > 0) && (
              <Reveal y={40} className={`grid gap-4 ${t.included.length > 0 && t.excluded.length > 0 ? "min-[810px]:grid-cols-2" : ""}`}>
                {t.included.length > 0 && (
                  <div className="rounded-[22px] border border-[var(--p3-hair)] bg-[var(--p3-card)] p-6">
                    <h3 className="p3-h4">What&apos;s included</h3>
                    <ul className="mt-4 flex flex-col gap-2.5">
                      {t.included.map((x) => (
                        <li key={x} className="p3-sm flex gap-2.5 text-[var(--p3-ink)]">
                          <span className="text-[var(--p3-gold-d)]">
                            <Check />
                          </span>
                          {x}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {t.excluded.length > 0 && (
                  <div className="rounded-[22px] border border-[var(--p3-hair)] bg-[var(--p3-card)] p-6">
                    <h3 className="p3-h4">Not included</h3>
                    <ul className="mt-4 flex flex-col gap-2.5">
                      {t.excluded.map((x) => (
                        <li key={x} className="p3-sm p3-muted flex gap-2.5">
                          <Cross />
                          {x}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </Reveal>
            )}

            {t.price.table && t.price.table.length > 0 && (
              <Reveal y={40}>
                <Block title="Prices">
                  <dl className="overflow-hidden rounded-[22px] border border-[var(--p3-hair)] bg-[var(--p3-card)]">
                    {t.price.table.map((r, i) => (
                      <div key={r.label} className={`flex items-center justify-between gap-4 px-6 py-4 ${i ? "border-t border-[var(--p3-hair2)]" : ""}`}>
                        <dt className="p3-sm p3-muted">{r.label}</dt>
                        <dd className="p3-h4 font-[family-name:var(--f-display)] font-medium">{r.price}</dd>
                      </div>
                    ))}
                  </dl>
                </Block>
              </Reveal>
            )}

            {pickupLines.length > 0 && (
              <Reveal y={40} className="p3-rich">
                <Block title="Pick-up">
                  <div>
                    {pickupLines.map((l) => (
                      <p key={l}>{l}</p>
                    ))}
                  </div>
                </Block>
              </Reveal>
            )}

            {t.whatToBring.length > 0 && (
              <Reveal y={40} className="p3-rich">
                <Block title="What to bring">
                  <ul className="p3-bul">
                    {t.whatToBring.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </Block>
              </Reveal>
            )}

            {t.notes.map((n) => (
              <Reveal y={40} className="p3-rich" key={n.heading}>
                <Block title={n.heading.replace(/^Add Information$/, "Good to know")}>
                  <ul className="p3-bul">
                    {n.items.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </Block>
              </Reveal>
            ))}

            {gallery.length > 0 && (
              <Reveal y={40}>
                <Block title="Photos">
                  <div className="grid grid-cols-2 gap-3 min-[810px]:grid-cols-3">
                    {gallery.map((g) => (
                      <div key={g} className="relative aspect-[4/3] overflow-hidden rounded-[16px]">
                        <Photo src={g} className="p3-fill" sizes="(min-width:1200px) 256px, (min-width:810px) 33vw, 50vw" />
                      </div>
                    ))}
                  </div>
                </Block>
              </Reveal>
            )}

            {t.faq.length > 0 && (
              <div className="flex flex-col gap-4">
                <h3 className="p3-h3">Questions about this tour</h3>
                <FaqList items={t.faq} />
              </div>
            )}

            {t.reviews.length > 0 && (
              <div className="flex flex-col gap-4">
                <h3 className="p3-h3">Guest reviews</h3>
                <div className="grid gap-4 min-[810px]:grid-cols-2">
                  {t.reviews.map((r) => (
                    <Reveal y={40} key={r.name + r.text.slice(0, 12)}>
                      <StoryCard r={{ name: r.name, date: r.date, text: r.text }} />
                    </Reveal>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Booking form (the template's /booking layout) */}
      <section id="book" className="p3-sec p3-alt scroll-mt-24">
        <div className="p3-wrap grid gap-8 min-[810px]:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] min-[1200px]:grid-cols-[minmax(0,808px)_360px] min-[1200px]:justify-between">
          <Reveal y={40}>
            <EnquiryForm tourOptions={tourOptions} tour={t.title} eyebrow="Book this tour" title="Request Your Booking" />
          </Reveal>
          <Reveal y={40} className="flex flex-col gap-4">
            <div className="flex flex-col gap-3 rounded-[28px] bg-[var(--p3-primary)] p-7 text-white min-[810px]:p-8">
              <h3 className="p3-h3">Need Assistance?</h3>
              <p className="p3-sm text-white/70">
                Not sure which tour fits, or travelling with children or a big group? Message us and we&apos;ll help you plan the day.
              </p>
            </div>
            <InfoCard label="WhatsApp" value={business.phone} note="We reply 24/7." href={wa} external />
            <InfoCard label="Email us" value={business.email} href={`mailto:${business.email}`} />
            <div className="relative aspect-[360/280] overflow-hidden rounded-[28px]">
              <Photo src={gallery[0] ?? t.image} className="p3-fill" sizes="360px" alt="" />
            </div>
          </Reveal>
        </div>
      </section>

      {related.length > 0 && (
        <section className="p3-sec p3-bg">
          <div className="p3-wrap">
            <Reveal y={40}>
              <SectionHead eyebrow="Keep exploring" title="More Tours to Discover" />
            </Reveal>
            <div className="p3-grid3 p3-gap">
              {related.map((r) => (
                <Reveal y={40} key={r.slug}>
                  <TourPhotoCard tour={r} h={440} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBanner eyebrow="Plan your trip" />
    </>
  );
}

