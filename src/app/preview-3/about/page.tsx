import type { Metadata } from "next";
import { Photo } from "@/components/shared/Photo";
import { Reveal } from "@/components/shared/Reveal";
import { business, pages } from "@/content";
import { FeatureCard, InfoCard, StoryCard } from "@/previews/p3/Cards";
import { PHOTO, cap, homeFaq, pickReviews } from "@/previews/p3/data";
import { PageHero } from "@/previews/p3/Hero";
import { Difference, FaqSection } from "@/previews/p3/Sections";
import { Eyebrow, SectionHead } from "@/previews/p3/ui";

const about = pages["about-us"]!;

export const metadata: Metadata = {
  title: "About Us",
  description: about.metaDescription ?? "Bali Majesty Tour is a licensed tour company in Bali.",
};

export default function AboutPage() {
  const goal = about.sections.find((s) => s.heading === "Our Goal");
  const get = about.sections.find((s) => s.heading === "What You Get");
  const legit = about.sections.find((s) => s.heading.startsWith("Trusted"));
  const values = [
    ...(get?.items ?? []).map((x) => {
      const [t, ...r] = x.split(": ");
      return { title: t ?? x, text: cap(r.join(": ")) };
    }),
    ...(legit ? [{ title: "Trusted & Legit", text: legit.paragraphs[0] ?? "" }] : []),
  ];

  return (
    <>
      <PageHero
        image={PHOTO.couple}
        eyebrow="About us"
        title="A Local Team Making Bali Effortless."
        text={about.intro[0]}
      />

      {/* Who we are */}
      <section className="p3-sec p3-bg">
        <div className="p3-wrap p3-split">
          <Reveal y={40}>
            <div className="relative aspect-[576/520] overflow-hidden rounded-[24px]">
              <Photo src={PHOTO.about ?? PHOTO.tanahLot} className="p3-fill" sizes="(min-width:1200px) 576px, (min-width:810px) 50vw, 100vw" alt="" />
            </div>
          </Reveal>
          <Reveal y={40} className="flex flex-col items-start gap-[18px]">
            <Eyebrow>Who we are</Eyebrow>
            <h2 className="p3-h2">Your Friends on the Island of the Gods.</h2>
            {about.intro.slice(1).map((p) => (
              <p key={p.slice(0, 40)} className="p3-lg p3-muted">
                {p}
              </p>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Mission & vision → our goal */}
      {goal && (
        <section className="p3-sec p3-alt">
          <div className="p3-wrap">
            <Reveal y={40}>
              <SectionHead eyebrow="Our goal" title="What We Work Towards" />
            </Reveal>
            <div className="p3-grid2 p3-gap">
              {goal.paragraphs.map((p, i) => (
                <Reveal y={40} key={p.slice(0, 30)}>
                  <FeatureCard label={i === 0 ? "Mission" : "Commitment"} title={i === 0 ? "Effortless and extraordinary" : "A team that truly cares"} text={p} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Values */}
      <section className="p3-sec p3-bg">
        <div className="p3-wrap">
          <Reveal y={40}>
            <SectionHead eyebrow="What you get" title="The Values Behind Every Trip" />
          </Reveal>
          <div className="p3-grid4 p3-gap">
            {values.map((v, i) => (
              <Reveal y={40} key={v.title}>
                <FeatureCard n={i + 1} title={v.title} text={v.text} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team → company facts (white section, like the template's team block) */}
      <section className="p3-sec p3-white">
        <div className="p3-wrap">
          <Reveal y={40}>
            <SectionHead eyebrow="The company" title="Registered and Easy to Reach" text="The facts you'd want to know before you book." />
          </Reveal>
          <div className="p3-grid4 p3-gap">
            <Reveal y={40}>
              <InfoCard label="Company" value={business.legalName} note="A registered Indonesian company." />
            </Reveal>
            <Reveal y={40}>
              <InfoCard label="Licence" value={business.license} />
            </Reveal>
            <Reveal y={40}>
              <InfoCard label="Office" value={business.address.area} note={`${business.address.street}, ${business.address.region}`} href={business.mapsUrl} external />
            </Reveal>
            <Reveal y={40}>
              <InfoCard label="Support" value="24/7 on WhatsApp" note={business.phone} href={`https://wa.me/${business.whatsapp}`} external />
            </Reveal>
          </div>
        </div>
      </section>

      <Difference />

      {/* Guest stories */}
      <section className="p3-sec p3-bg">
        <div className="p3-wrap">
          <Reveal y={40}>
            <SectionHead eyebrow="Guest stories" title="Kind Words From Our Guests" />
          </Reveal>
          <div className="p3-grid3 p3-gap">
            {pickReviews(3, 3).map((r) => (
              <Reveal y={40} key={r.name + r.text.slice(0, 16)}>
                <StoryCard r={r} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FaqSection items={homeFaq} />
    </>
  );
}
