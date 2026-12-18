import type { Metadata } from "next";
import { Photo } from "@/components/shared/Photo";
import { Reveal } from "@/components/shared/Reveal";
import { TLink } from "@/components/shared/Transition";
import { carHire } from "@/content";
import { FeatureCard } from "@/previews/p3/Cards";
import { BASE, PHOTO } from "@/previews/p3/data";
import { PageHero } from "@/previews/p3/Hero";
import { CtaBanner } from "@/previews/p3/Sections";
import { Btn, Check, Cross, Eyebrow, SectionHead } from "@/previews/p3/ui";

const extra = carHire as unknown as {
  metaDescription?: string;
  features?: { title: string; text: string }[];
  excluded?: string[];
  pickupAreas?: string;
};

export const metadata: Metadata = {
  title: "Car Hire with Driver",
  description: extra.metaDescription ?? "Hire a car with an English-speaking driver in Bali.",
};

export default function CarHirePage() {
  const [lead, ...rest] = carHire.intro;
  return (
    <>
      <PageHero
        image={PHOTO.cars}
        eyebrow="Car hire"
        title={carHire.title}
        text={lead}
      />

      {/* Intro split */}
      <section className="p3-sec p3-bg">
        <div className="p3-wrap p3-split !items-start">
          <Reveal y={40} className="flex flex-col items-start gap-[18px]">
            <Eyebrow>Your own driver</Eyebrow>
            <h2 className="p3-h2">Explore Bali on Your Own Terms.</h2>
          </Reveal>
          <Reveal y={40} className="flex flex-col gap-4">
            {rest.map((p) => (
              <p key={p.slice(0, 40)} className="p3-lg p3-muted">
                {p}
              </p>
            ))}
          </Reveal>
        </div>
        {extra.features && (
          <div className="p3-wrap p3-grid4 p3-gap">
            {extra.features.map((f, i) => (
              <Reveal y={40} key={f.title}>
                <FeatureCard n={i + 1} title={f.title} text={f.text} />
              </Reveal>
            ))}
          </div>
        )}
      </section>

      {/* Facilities grid → vehicles */}
      <section className="p3-sec p3-alt">
        <div className="p3-wrap">
          <Reveal y={40}>
            <SectionHead
              eyebrow="Our fleet"
              title="Choose Your Vehicle"
              text={`Rates are per car. ${extra.pickupAreas ? `Pick-up: ${extra.pickupAreas}` : ""}`}
            />
          </Reveal>
          <div className="p3-grid3 p3-gap">
            {carHire.vehicles.map((v, i) => (
              <Reveal y={40} key={v.name}>
                <article className="p3-card p3-card--pad h-full">
                  <div className="p3-media aspect-[364/280] !bg-white">
                    <Photo src={v.image} className="p3-fill p3-contain" sizes="(min-width:1200px) 364px, (min-width:810px) 50vw, 100vw" alt={v.name} />
                  </div>
                  <div className="flex flex-1 gap-4 px-3 pb-3 pt-5">
                    <span className="p3-h3 p3-muted">{String(i + 1).padStart(2, "0")}</span>
                    <div className="flex min-w-0 flex-1 flex-col gap-3">
                      <div>
                        <h3 className="p3-h3">{v.name}</h3>
                        {v.seats && <p className="p3-sm p3-muted">{typeof v.seats === "number" ? `${v.seats} seats` : v.seats}</p>}
                      </div>
                      <dl className="flex flex-col">
                        {v.rates.map((r) => (
                          <div key={r.label} className="flex items-baseline justify-between gap-3 border-t border-[var(--p3-hair2)] py-2">
                            <dt className="p3-sm p3-muted">{r.label}</dt>
                            <dd className="p3-sm whitespace-nowrap font-medium text-[var(--p3-ink)]">{r.price.replace(/ \/ car$/, "")}</dd>
                          </div>
                        ))}
                      </dl>
                      {v.tourSlug && (
                        <div className="mt-auto pt-1">
                          <TLink href={`${BASE}/tours/${v.tourSlug}`} className="p3-btn p3-btn--outline">
                            <span>View Details</span>
                            <span className="p3-dot" aria-hidden="true" />
                          </TLink>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Made for your comfort → inclusions */}
      <section className="p3-sec p3-bg">
        <div className="p3-wrap p3-split">
          <Reveal y={40} className="flex flex-col items-start gap-[18px]">
            <Eyebrow>What&apos;s included</Eyebrow>
            <h2 className="p3-h2">
              Made for Your
              <br />
              Comfort
            </h2>
            <ul className="flex flex-col gap-2.5">
              {(carHire.included ?? []).map((x) => (
                <li key={x} className="p3-body flex gap-2.5">
                  <span className="text-[var(--p3-gold-d)]">
                    <Check />
                  </span>
                  {x}
                </li>
              ))}
              {(extra.excluded ?? []).map((x) => (
                <li key={x} className="p3-body p3-muted flex gap-2.5">
                  <Cross />
                  Not included: {x.toLowerCase()}
                </li>
              ))}
            </ul>
            <div className="mt-2">
              <Btn href={`${BASE}/contact`}>Book a Car</Btn>
            </div>
          </Reveal>
          <Reveal y={40}>
            <div className="relative aspect-[576/480] overflow-hidden rounded-[24px]">
              <Photo src={PHOTO.lempuyang} className="p3-fill" sizes="(min-width:1200px) 576px, (min-width:810px) 50vw, 100vw" alt="" />
            </div>
          </Reveal>
        </div>
      </section>

      {carHire.terms && carHire.terms.length > 0 && (
        <section className="p3-sec p3-alt">
          <div className="p3-wrap">
            <Reveal y={40}>
              <SectionHead eyebrow="Good to know" title="Car Hire Terms" />
            </Reveal>
            <Reveal y={40} className="mx-auto mt-12 max-w-[820px]">
              <ol className="flex flex-col gap-3">
                {carHire.terms.map((t, i) => (
                  <li key={i} className="flex gap-4 rounded-[18px] border border-[var(--p3-hair)] bg-[var(--p3-card)] px-5 py-[18px] min-[810px]:px-6">
                    <span className="p3-chip p3-eye h-fit !bg-[var(--p3-alt)] !tracking-normal">{String(i + 1).padStart(2, "0")}</span>
                    <p className="p3-body p3-muted">{t}</p>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </section>
      )}

      <CtaBanner eyebrow="Car hire" title="Your Car and Driver, Ready When You Land." image={PHOTO.batur} />
    </>
  );
}
