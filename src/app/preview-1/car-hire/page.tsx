import type { Metadata } from "next";
import { Photo } from "@/components/shared/Photo";
import { TLink } from "@/components/shared/Transition";
import { carHire, img } from "@/content";
import { Btn, CtaSection, HeadRow, InnerHero, SectionHead, u } from "@/previews/p1/ui";
import { Reveal } from "@/previews/p1/motion";
import { FeatureCard } from "@/previews/p1/cards";
import { CTA_IMG, pic } from "@/previews/p1/data";
import { IconCar, IconCheck, IconMinus, IconPin, IconShield, IconUsers, IconWallet } from "@/previews/p1/Icons";

const extra = carHire as unknown as { metaDescription?: string; image?: string; features?: { title: string; text: string }[]; excluded?: string[]; pickupAreas?: string };

export const metadata: Metadata = {
  title: "Car Hire with Driver",
  description: extra.metaDescription ?? "Hire a car with an English-speaking driver in Bali.",
};

const featureIcons = [<IconWallet key="a" size={24} />, <IconCar key="b" size={24} />, <IconUsers key="c" size={24} />, <IconShield key="d" size={24} />];

export default function CarHirePage() {
  return (
    <>
      <InnerHero
        image={extra.image ?? pic("bali-private-car-charter-with-english-speaking-driver", 0)}
        crumbs={[{ label: "Car Hire" }]}
        eyebrow="Car hire with driver"
        title={carHire.title}
        lead={carHire.intro[1]}
      />

      <section className="p1-sec">
        <div className="p1-container p1-row-2 items-start! gap-[56px]">
          <Reveal>
            <SectionHead eyebrow="Your car, your day" title="Explore Bali on Your Own Terms." />
            <div className="mt-5 flex flex-col gap-4">
              <p className="p1-lead">{carHire.intro[0]}</p>
              {carHire.intro.slice(2).map((p, i) => (
                <p key={i} className="p1-body">
                  {p}
                </p>
              ))}
            </div>
            <Btn href={`${u("/contact")}?interest=${encodeURIComponent("Car hire with driver")}#enquiry`} className="mt-8">
              Book a Car
            </Btn>
          </Reveal>
          <div className="p1-grid-2 gap-4!">
            {(extra.features ?? []).map((f, i) => (
              <Reveal key={f.title}>
                <FeatureCard icon={featureIcons[i % featureIcons.length]} title={f.title} text={f.text} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="p1-sec p1-bg-alt">
        <div className="p1-container">
          <HeadRow action={<Btn href={u("/contact")} variant="dark">Ask for a Quote</Btn>}>
            <SectionHead
              eyebrow="Vehicle rates"
              title={`${carHire.vehicles.length} Vehicles, From Small Cars to Buses.`}
              lead="Rates are per car, in Indonesian rupiah. Full-day and half-day rates include the driver and fuel."
            />
          </HeadRow>
          <div className="p1-grid-3 p1-gap">
            {carHire.vehicles.map((v) => {
              const hasImg = !!img(v.image);
              return (
                <Reveal key={v.name}>
                  <article className="p1-card flex h-full flex-col p-[10px]">
                    <div className="relative grid aspect-[361/220] place-items-center overflow-hidden rounded-[16px] bg-[var(--p1-alt)]">
                      {hasImg ? (
                        <Photo src={v.image} alt={v.name} sizes="(min-width: 1200px) 361px, (min-width: 768px) 45vw, 92vw" className="absolute! inset-4 bg-none!" imgClassName="object-contain!" />
                      ) : (
                        <IconCar size={64} className="text-[var(--p1-muted)]" />
                      )}
                      {v.seats && <span className="p1-chip absolute left-3 top-3">{v.seats}</span>}
                    </div>
                    <div className="flex flex-1 flex-col px-3 pb-3 pt-[18px]">
                      <h3 className="p1-h3-card p1-card-title">{v.name}</h3>
                      <table className="p1-table mt-3 text-[14px]">
                        <caption className="sr-only">Rates for {v.name}</caption>
                        <tbody>
                          {v.rates.map((r) => (
                            <tr key={r.label}>
                              <td className="text-[var(--p1-body)]">{r.label}</td>
                              <td>{r.price}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                      {v.notes && v.notes.length > 1 && (
                        <ul className="mt-3 flex flex-col gap-1.5">
                          {v.notes.slice(1).map((n) => (
                            <li key={n} className="p1-meta">
                              {n}
                            </li>
                          ))}
                        </ul>
                      )}
                      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
                        {v.tourSlug ? (
                          <TLink href={u(`/tours/${v.tourSlug}`)} className="p1-linkcta">
                            Private tour details
                          </TLink>
                        ) : (
                          <span />
                        )}
                        <Btn href={`${u("/contact")}?interest=${encodeURIComponent(`Car hire: ${v.name}`)}#enquiry`} size="sm">
                          Enquire
                        </Btn>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="p1-sec">
        <div className="p1-container">
          <Reveal>
            <SectionHead eyebrow="Good to know" title="What's Included." />
          </Reveal>
          <div className="p1-grid-3 p1-gap">
            <Reveal>
              <div className="h-full rounded-[20px] border border-[var(--p1-line)] p-7">
                <h3 className="p1-h4">Included</h3>
                <ul className="mt-5 flex flex-col gap-3.5">
                  {(carHire.included ?? []).map((it) => (
                    <li key={it} className="flex gap-3 text-[15px] leading-[1.6] text-[var(--p1-body)]">
                      <span className="p1-check">
                        <IconCheck size={13} />
                      </span>
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal>
              <div className="h-full rounded-[20px] border border-[var(--p1-line)] p-7">
                <h3 className="p1-h4">Not included</h3>
                <ul className="mt-5 flex flex-col gap-3.5">
                  {(extra.excluded ?? []).map((it) => (
                    <li key={it} className="flex gap-3 text-[15px] leading-[1.6] text-[var(--p1-body)]">
                      <span className="p1-check p1-dash">
                        <IconMinus size={13} />
                      </span>
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            {extra.pickupAreas && (
              <Reveal>
                <div className="h-full rounded-[24px] bg-[var(--p1-ink)] p-8 text-white">
                  <span className="p1-icon-tile bg-[var(--p1-gold)]! text-[var(--p1-ink)]!">
                    <IconPin size={22} />
                  </span>
                  <h3 className="p1-h3-22 mt-5">Pick-up areas</h3>
                  <p className="mt-3 text-[15px] leading-[1.6] text-white/75">{extra.pickupAreas}</p>
                </div>
              </Reveal>
            )}
          </div>
        </div>
      </section>

      {carHire.terms && carHire.terms.length > 0 && (
        <section className="p1-sec p1-bg-alt">
          <div className="p1-container">
            <Reveal>
              <SectionHead center eyebrow="Terms" title="Car Hire Terms & Conditions." />
            </Reveal>
            <Reveal className="p1-gap mx-auto max-w-[860px] rounded-[24px] bg-white p-10 max-[767px]:p-6">
              <ol className="flex flex-col gap-4">
                {carHire.terms.map((t, i) => (
                  <li key={i} className="flex gap-4 text-[15px] leading-[1.65] text-[var(--p1-body)]">
                    <span className="w-6 shrink-0 text-[15px] font-extrabold text-[var(--p1-gold-text)]">{String(i + 1).padStart(2, "0")}</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </section>
      )}

      <CtaSection
        image={CTA_IMG}
        title="Not Sure Which Car You Need?"
        text="Tell us how many of you are travelling and how much luggage you have. We will suggest the right vehicle and rate."
        label="Ask Us"
        href={u("/contact")}
      />
    </>
  );
}
