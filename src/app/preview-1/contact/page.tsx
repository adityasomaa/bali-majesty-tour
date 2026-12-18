import type { Metadata } from "next";
import type { ReactNode } from "react";
import { business } from "@/content";
import { CtaSection, InnerHero, u } from "@/previews/p1/ui";
import { Reveal } from "@/previews/p1/motion";
import { EnquiryForm } from "@/previews/p1/EnquiryForm";
import { CTA_IMG, pic } from "@/previews/p1/data";
import { IconClock, IconMail, IconPhone, IconPin, SocialIcon } from "@/previews/p1/Icons";
import { parseISODate } from "@/lib/format";

export const metadata: Metadata = {
  title: "Contact & Enquiry",
  description: `Plan your Bali trip with Bali Majesty Tour. WhatsApp ${business.phone}, email ${business.email}, or send an enquiry.`,
};

function InfoCard({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="flex items-start gap-[18px] rounded-[20px] bg-white p-6">
      <span className="grid size-12 shrink-0 place-items-center rounded-[14px] bg-[var(--p1-gold)] text-[var(--p1-ink)]">{icon}</span>
      <div className="min-w-0">
        <p className="p1-meta">{label}</p>
        <div className="mt-1 text-[15px] font-semibold leading-[1.45]">{children}</div>
      </div>
    </div>
  );
}

type SP = Promise<Record<string, string | string[] | undefined>>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

export default async function ContactPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const date = one(sp.date);
  const travelers = one(sp.travelers);
  const interest = one(sp.interest);
  const initial = {
    tour: one(sp.tour).slice(0, 160),
    date: parseISODate(date) ? date : "",
    travelers: /^(10\+|[1-9])$/.test(travelers) ? travelers : "",
    message: interest ? `I'm interested in: ${interest.slice(0, 80)}` : "",
  };

  return (
    <>
      <InnerHero
        image={pic("bali-honeymoon-5-days-4-nights", 2)}
        crumbs={[{ label: "Contact" }]}
        eyebrow="Get in touch"
        title="Tell Us Where You Want to Go in Bali."
        lead="Send a short enquiry, call, or message us on WhatsApp any time. We confirm availability and price before you pay anything."
      />
      <section id="enquiry" className="p1-sec p1-bg-alt scroll-mt-[var(--p1-header-h)]">
        <div className="p1-container grid grid-cols-[400px_minmax(0,1fr)] items-start gap-7 max-[1199px]:grid-cols-1">
          <Reveal className="flex flex-col gap-4">
            <InfoCard icon={<IconPhone size={22} />} label="Phone & WhatsApp">
              <a href={business.phoneHref} className="hover:underline">
                {business.phone}
              </a>
            </InfoCard>
            <InfoCard icon={<IconMail size={22} />} label="Email">
              <a href={`mailto:${business.email}`} className="break-all hover:underline">
                {business.email}
              </a>
            </InfoCard>
            <InfoCard icon={<IconPin size={22} />} label="Office">
              <a href={business.mapsUrl} target="_blank" rel="noopener" className="hover:underline">
                {business.address.street}, {business.address.area}, {business.address.region}
              </a>
              <span className="mt-1 block text-[13px] font-medium text-[var(--p1-muted)]">Open in Google Maps</span>
            </InfoCard>
            <InfoCard icon={<IconClock size={22} />} label="Hours">
              {business.hours}
            </InfoCard>
            <div className="rounded-[20px] bg-white p-6">
              <p className="p1-meta">Follow us</p>
              <ul className="mt-3 flex flex-wrap gap-2.5">
                {business.social.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener" aria-label={s.label} className="p1-social bg-[var(--p1-alt)]! text-[var(--p1-ink)]! hover:bg-[var(--p1-gold)]!">
                      <SocialIcon label={s.label} size={17} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal y={50}>
            <EnquiryForm initial={initial} />
          </Reveal>
        </div>
      </section>
      <CtaSection
        image={CTA_IMG}
        title="Prefer to Start With Ideas?"
        text="Browse our day tours, island packages and Nusa Penida trips first, then send us the ones you like."
        label="Explore Tours"
        href={u("/tours")}
      />
    </>
  );
}
