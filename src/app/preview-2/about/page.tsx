import type { Metadata } from "next";
import { Photo } from "@/components/shared/Photo";
import { business, pages, tours } from "@/content";
import { allReviews, P } from "@/previews/p2/data";
import { Rise, Words } from "@/previews/p2/motion";
import { PageHero } from "@/previews/p2/PageHero";
import { Btn, Divider, Eyebrow, Icon, type IconName, Statement, href } from "@/previews/p2/ui";

const copy = pages["about-us"];

export const metadata: Metadata = {
  title: "About us",
  description: copy?.metaDescription ?? "Bali Majesty Tour is a licensed local tour company in Denpasar, Bali.",
};

const valueIcons: IconName[] = ["globe", "leaf", "users"];

export default function AboutPage() {
  const [lead = "", ...more] = copy?.intro ?? [];
  const goal = copy?.sections.find((s) => s.heading === "Our Goal");
  const values = copy?.sections.find((s) => s.heading === "What You Get");
  const legit = copy?.sections.find((s) => s.heading.startsWith("Trusted"));
  const stats = [
    { n: String(tours.length), l: "tours and packages on this site" },
    { n: String(allReviews.length), l: "guest reviews on our tour pages" },
    { n: "24/7", l: "WhatsApp, every day" },
  ];
  return (
    <>
      <PageHero eyebrow="About Us" title="A local Bali team" text="Licensed tour company based in Denpasar." image={P.ricefield} />

      <section aria-labelledby="p2-ab-intro" className="p2-wrap py-[var(--p2-pad-y)]">
        <Statement id="p2-ab-intro" as="h2" offset="near" eyebrow="Who we are" text={lead} />
        <div className="mt-8 space-y-4 text-[16px] leading-[1.5] text-[#404040] md:ml-[25%] md:max-w-[760px]">
          {more.map((p) => (
            <Rise as="p" key={p.slice(0, 30)}>
              {p}
            </Rise>
          ))}
        </div>
        <ul className="mt-16 grid gap-2 md:grid-cols-3">
          {stats.map((s, i) => (
            <Rise as="li" key={s.l} delay={i * 0.08} className="rounded-[24px] bg-[#fafafa] p-8">
              <p className="text-[60px] leading-none tracking-[-0.06em] text-[#121212] max-md:text-[48px]">{s.n}</p>
              <p className="mt-4 text-[15px] text-[#404040]">{s.l}</p>
            </Rise>
          ))}
        </ul>
      </section>

      <section aria-label="Photos" className="p2-wrap grid grid-cols-3 gap-2 max-md:grid-cols-2">
        {[P.tirtaEmpul, P.kelingking, P.baturSunrise].map((src, i) => (
          <Rise key={src} delay={i * 0.08} className={`overflow-hidden rounded-[24px] ${i === 2 ? "max-md:hidden" : ""}`}>
            <Photo src={src} sizes="(min-width: 768px) 33vw, 50vw" className="aspect-[4/5] w-full" />
          </Rise>
        ))}
      </section>

      {goal && (
        <section aria-labelledby="p2-goal" className="p2-wrap py-[var(--p2-pad-y)]">
          <div className="grid gap-8 lg:grid-cols-[1fr_2fr]">
            <Eyebrow>Our Goal</Eyebrow>
            <div>
              <h2 id="p2-goal" className="sr-only">
                Our goal
              </h2>
              <Words as="p" text={goal.paragraphs[0] ?? ""} className="p2-h4" />
              {goal.paragraphs.slice(1).map((p) => (
                <Rise as="p" key={p.slice(0, 20)} className="mt-6 max-w-[640px] text-[16px] leading-[1.5] text-[#404040]">
                  {p}
                </Rise>
              ))}
            </div>
          </div>
        </section>
      )}

      {values?.items && (
        <section aria-labelledby="p2-values" className="p2-wrap pb-[var(--p2-pad-y)]">
          <h2 id="p2-values" className="p2-h3">
            What you get
          </h2>
          <ul className="mt-10 grid gap-2 md:grid-cols-3">
            {values.items.map((it, i) => {
              const [head, ...tail] = it.split(":");
              return (
                <Rise as="li" key={it} delay={i * 0.08} className="rounded-[24px] bg-[#fafafa] p-8">
                  <Icon name={valueIcons[i] ?? "check"} className="size-7" />
                  <h3 className="mt-10 text-[22px] tracking-[-0.04em] text-[#121212]">{head}</h3>
                  {tail.length > 0 && <p className="mt-3 text-[15px] leading-[1.45] text-[#404040]">{tail.join(":").trim()}</p>}
                </Rise>
              );
            })}
          </ul>
        </section>
      )}

      <section aria-labelledby="p2-legit" className="p2-wrap pb-[var(--p2-pad-y)]">
        <Rise className="grid gap-8 rounded-[24px] bg-[#fafafa] p-8 md:p-12 lg:grid-cols-2">
          <div>
            <Eyebrow grey>Registered company</Eyebrow>
            <h2 id="p2-legit" className="p2-h4 mt-6">
              {legit?.heading ?? "Trusted & Legit!"}
            </h2>
            <p className="mt-4 text-[16px] leading-[1.5] text-[#404040]">{legit?.paragraphs[0]}</p>
          </div>
          <div className="space-y-4 text-[15px] text-[#404040]">
            <p className="flex gap-3">
              <Icon name="shield" className="size-5 shrink-0" />
              {business.legalName} · Licence {business.license}
            </p>
            <Divider />
            <p className="flex gap-3">
              <Icon name="pin" className="size-5 shrink-0" />
              <span>
                {business.address.street}, {business.address.area}, {business.address.region}
              </span>
            </p>
            <Divider />
            <div className="pt-2">
              <Btn to={href("/contact")}>Contact Us</Btn>
            </div>
          </div>
        </Rise>
      </section>
    </>
  );
}
