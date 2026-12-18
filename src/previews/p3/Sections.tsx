import type { ReactNode } from "react";
import { Reveal } from "@/components/shared/Reveal";
import { Photo } from "@/components/shared/Photo";
import { business } from "@/content";
import { BASE, PHOTO } from "./data";
import { FeatureCard } from "./Cards";
import { Btn, Eyebrow, SectionHead } from "./ui";
import { FaqList } from "./Faq";

/** Rounded photo banner with a flat overlay, before the footer. */
export function CtaBanner({
  eyebrow = "Plan your trip",
  title = "Your Next Great Bali Day Starts Here.",
  text = "Tell us your dates and the places you'd like to see, and we'll plan the day around you — with an English-speaking driver and hotel pick-up.",
  image = PHOTO.cta,
  secondary = true,
  primaryLabel = "Book Your Tour",
  primaryHref = "/contact",
}: {
  eyebrow?: string;
  title?: ReactNode;
  text?: ReactNode;
  image?: string | null;
  secondary?: boolean;
  primaryLabel?: string;
  primaryHref?: string;
}) {
  return (
    <section className="px-3 pt-10 min-[810px]:px-6">
      <div className="relative isolate mx-auto max-w-[1240px] overflow-hidden rounded-[28px] px-5 py-20 text-white min-[810px]:px-10 min-[810px]:py-[120px]">
        <Photo src={image} className="p3-fill -z-20" sizes="(min-width:1240px) 1240px, 100vw" alt="" />
        <div className="absolute inset-0 -z-10 bg-black/50" aria-hidden="true" />
        <Reveal y={40} className="mx-auto flex max-w-[720px] flex-col items-center gap-[22px] text-center">
          <Eyebrow tone="glass">{eyebrow}</Eyebrow>
          <h2 className="p3-h2">{title}</h2>
          <p className="p3-lg text-white/85">{text}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Btn href={`${BASE}${primaryHref}`} variant="gold">
              {primaryLabel}
            </Btn>
            {secondary && (
              <Btn href={`https://wa.me/${business.whatsapp}`} variant="glass" external>
                Chat on WhatsApp
              </Btn>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** The dark "difference" section: four reasons, all taken from the current site. */
export const reasons = [
  {
    title: "Adjusted to You",
    text: "For your comfort every trip can be adjusted to what you want, and we can help plan your itinerary.",
  },
  {
    title: "English-Speaking Drivers",
    text: "Drivers are chosen carefully: they speak English, know the island and are reliable, honest and experienced.",
  },
  {
    title: "Fair, Honest Prices",
    text: "The price we quote is the price you pay. It won't go up after booking, and there are no extra charges on the day.",
  },
  {
    title: "Easy Payment",
    text: "Pay a 30% deposit or book now and pay when you arrive — cash, bank transfer, PayPal or card.",
  },
];

export function Difference({ title = "Thoughtfully Planned for the Way You Want to Travel." }: { title?: string }) {
  return (
    <section className="p3-sec p3-darkbg">
      <div className="p3-wrap">
        <Reveal y={40}>
          <SectionHead dark eyebrow="The Bali Majesty difference" title={title} />
        </Reveal>
        <div className="p3-grid4 p3-gap">
          {reasons.map((r, i) => (
            <Reveal y={40} key={r.title}>
              <FeatureCard dark n={i + 1} title={r.title} text={r.text} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/** "Find Your Escape" → our office, with directions. */
export function Location({
  title = "Find Our Office",
  text = "Our office is in Pedungan, Denpasar, in the south of Bali. Most tours begin with a pick-up at your hotel, but you're always welcome to visit us.",
  image = PHOTO.tanahLot,
  alt = true,
}: {
  title?: string;
  text?: string;
  image?: string;
  alt?: boolean;
}) {
  return (
    <section className={`p3-sec ${alt ? "p3-alt" : "p3-bg"}`}>
      <div className="p3-wrap p3-split">
        <Reveal y={40} className="flex flex-col items-start gap-[18px]">
          <Eyebrow>Location</Eyebrow>
          <h2 className="p3-h2">{title}</h2>
          <p className="p3-lg p3-muted">{text}</p>
          <div className="mt-2 w-full rounded-[18px] border border-[var(--p3-hair)] bg-[var(--p3-card)] px-[22px] py-5">
            <p className="p3-eye p3-muted flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[var(--p3-gold)]" aria-hidden="true" />
              Visit us
            </p>
            <p className="p3-h4 mt-1.5 font-[family-name:var(--f-display)] font-medium">
              {business.address.street}, {business.address.area}, {business.address.region}
            </p>
          </div>
          <div className="mt-2">
            <Btn href={business.mapsUrl} external>
              Get Directions
            </Btn>
          </div>
        </Reveal>
        <Reveal y={40}>
          <div className="relative aspect-[576/460] overflow-hidden rounded-[24px]">
            <Photo src={image} className="p3-fill" sizes="(min-width:1200px) 576px, (min-width:810px) 50vw, 100vw" alt="" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function FaqSection({
  items,
  title = "Questions, Answered",
  alt = true,
}: {
  items: { q: string; a: string }[];
  title?: string;
  alt?: boolean;
}) {
  return (
    <section className={`p3-sec ${alt ? "p3-alt" : "p3-bg"}`}>
      <div className="p3-wrap">
        <Reveal y={40}>
          <SectionHead eyebrow="FAQ" title={title} />
        </Reveal>
        <div className="mt-12">
          <FaqList items={items} />
        </div>
        <Reveal y={40} className="mt-12 flex flex-col items-center gap-4 text-center">
          <p className="p3-h4 font-[family-name:var(--f-display)] font-medium">Have More Questions?</p>
          <Btn href={`${BASE}/contact`}>Contact Us</Btn>
        </Reveal>
      </div>
    </section>
  );
}
