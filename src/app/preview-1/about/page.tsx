import type { Metadata } from "next";
import { Photo } from "@/components/shared/Photo";
import { business, carHire, pages, tours, toursIn } from "@/content";
import { Btn, CtaSection, InnerHero, SectionHead, u } from "@/previews/p1/ui";
import { Reveal } from "@/previews/p1/motion";
import { FeatureCard } from "@/previews/p1/cards";
import { BANNER, CTA_IMG, pic } from "@/previews/p1/data";
import { IconCompass, IconHeart, IconPin, IconShield, IconUsers, IconWallet } from "@/previews/p1/Icons";

const about = pages["about-us"]!;
const aboutImage = (about as unknown as { image?: string }).image;

export const metadata: Metadata = {
  title: "About Us",
  description: about.metaDescription ?? about.intro[0],
};

const section = (h: string) => about.sections.find((s) => s.heading === h);
const goal = section("Our Goal");
const get = section("What You Get");
const legit = section("Trusted & Legit!");
const valueIcons = [<IconCompass key="a" size={24} />, <IconHeart key="b" size={24} />, <IconUsers key="c" size={24} />];

export default function AboutPage() {
  return (
    <>
      <InnerHero
        size="tall"
        image={pic("jati-luwih-bedugul-and-tanah-lot", 2)}
        crumbs={[{ label: "About" }]}
        eyebrow="About us"
        title="A Licensed Bali Tour Company With Local Roots."
        lead={about.intro[0]}
      />

      {/* Who we are */}
      <section className="p1-sec">
        <div className="p1-container p1-row-2 gap-[56px]">
          <Reveal y={50}>
            <SectionHead eyebrow="Who we are" title="Your Holiday, Looked After From Start to Finish." />
            <p className="p1-body mt-5 text-[16px]!">{about.intro[1]}</p>
            <Btn href={u("/tours")} className="mt-8">
              Explore Our Tours
            </Btn>
          </Reveal>
          <Reveal y={50} className="grid grid-cols-2 gap-3">
            <div className="relative row-span-2 h-[560px] overflow-hidden rounded-[24px] max-[767px]:h-[400px]">
              <Photo src={aboutImage ?? pic("ubud-kintamani-tour", 4)} sizes="(min-width: 1200px) 274px, 46vw" className="absolute! inset-0" />
            </div>
            <div className="relative h-[274px] overflow-hidden rounded-[24px] max-[767px]:h-[194px]">
              <Photo src={pic("mount-batur-sunrise-trekking", 2)} sizes="(min-width: 1200px) 274px, 46vw" className="absolute! inset-0" />
            </div>
            <div className="relative h-[274px] overflow-hidden rounded-[24px] max-[767px]:h-[194px]">
              <Photo src={pic("west-nusa-penida-tour", 3)} sizes="(min-width: 1200px) 274px, 46vw" className="absolute! inset-0" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* What you get */}
      {get?.items && (
        <section className="p1-sec p1-bg-alt">
          <div className="p1-container">
            <Reveal>
              <SectionHead center eyebrow="Our philosophy" title="What You Get When You Travel With Us." lead={goal?.paragraphs[1]} />
            </Reveal>
            <div className="p1-grid-3 p1-gap">
              {get.items.map((it, i) => {
                const [title, ...rest] = it.split(": ");
                const t = title ?? it;
                return (
                  <Reveal key={it}>
                    <FeatureCard icon={valueIcons[i % valueIcons.length]} title={t.charAt(0).toUpperCase() + t.slice(1)} text={((x) => x.charAt(0).toUpperCase() + x.slice(1))(rest.join(": "))} />
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Banner */}
      <section className="relative isolate flex min-h-[520px] items-center px-10 py-[120px] text-center text-white max-[767px]:px-5 max-[767px]:py-20">
        <Photo src={BANNER} sizes="100vw" className="absolute! inset-0 -z-10" />
        <span className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(14,14,14,0.55),rgba(14,14,14,0.85))]" aria-hidden="true" />
        <Reveal className="mx-auto flex max-w-[820px] flex-col items-center gap-5">
          <p className="p1-eyebrow p1-eyebrow--light">Our goal</p>
          <h2 className="p1-h2">Effortless and Extraordinary, Every Single Trip.</h2>
          <p className="text-[17px] leading-[1.65] text-white/80">{goal?.paragraphs[0]}</p>
        </Reveal>
      </section>

      {/* Numbers */}
      <section className="p1-sec">
        <div className="p1-container">
          <Reveal>
            <SectionHead center eyebrow="In numbers" title="Bali Majesty Tour at a Glance." lead="Counted from our own tour list and fleet." />
          </Reveal>
          <div className="p1-grid-4 p1-gap">
            {[
              { n: "10+", l: "Years in Bali tourism" },
              { n: String(tours.length), l: "Tours & packages" },
              { n: String(toursIn("nusa-penida").length), l: "Nusa Penida trips" },
              { n: String(carHire.vehicles.length), l: "Vehicle types for hire" },
            ].map((s) => (
              <Reveal key={s.l}>
                <div className="rounded-[24px] border border-[var(--p1-line)] bg-white px-7 py-8">
                  <p className="text-[56px] font-bold leading-none tracking-[-0.03em] max-[1199px]:text-[46px] max-[767px]:text-[40px]">{s.n}</p>
                  <span className="p1-accent-bar mt-4" aria-hidden="true" />
                  <p className="p1-meta mt-3">{s.l}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted & legit */}
      <section className="p1-sec p1-bg-alt">
        <div className="p1-container">
          <Reveal>
            <SectionHead center eyebrow="Trusted & legit" title="A Registered Company You Can Check." lead={legit?.paragraphs[0]} />
          </Reveal>
          <div className="p1-grid-3 p1-gap">
            <Reveal>
              <FeatureCard icon={<IconShield size={24} />} title={business.legalName} text={`Company licence ${business.license}.`} />
            </Reveal>
            <Reveal>
              <FeatureCard
                icon={<IconPin size={24} />}
                title="Our office"
                text={`${business.address.street}, ${business.address.area}, ${business.address.region}.`}
              />
            </Reveal>
            <Reveal>
              <FeatureCard icon={<IconWallet size={24} />} title="Ways to pay" text={`${business.payment.join(", ")}.`} />
            </Reveal>
          </div>
        </div>
      </section>

      <CtaSection
        image={CTA_IMG}
        title="Let's Plan Your Bali Trip."
        text="Tell us your dates and what you would like to see. We are on WhatsApp 24/7, or send us an email."
        label="Contact Us"
        href={u("/contact")}
      />
    </>
  );
}
