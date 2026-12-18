import type { Metadata } from "next";
import { Photo } from "@/components/shared/Photo";
import { business, tours } from "@/content";
import { P, shortTitle } from "@/previews/p2/data";
import { EnquiryForm } from "@/previews/p2/EnquiryForm";
import { Rise } from "@/previews/p2/motion";
import { PageHero } from "@/previews/p2/PageHero";
import { Icon, type IconName } from "@/previews/p2/ui";

export const metadata: Metadata = {
  title: "Contact us",
  description: "Plan a private Bali tour: send your dates and plans and Bali Majesty Tour confirms by WhatsApp or email. Phone, email and office address in Denpasar.",
};

function Info({ icon, title, children, i }: { icon: IconName; title: string; children: React.ReactNode; i: number }) {
  return (
    <Rise delay={i * 0.08} className="flex flex-col items-center text-center">
      <span className="grid size-16 place-items-center rounded-full bg-[#fafafa]">
        <Icon name={icon} className="size-6" />
      </span>
      <h2 className="mt-5 text-[20px] tracking-[-0.03em] text-[#121212]">{title}</h2>
      <div className="mt-3 space-y-1 text-[15px] text-[#404040]">{children}</div>
    </Rise>
  );
}

const link = "underline-offset-4 hover:text-[#121212] hover:underline";

export default function ContactPage() {
  const options = tours.map((t) => ({ value: t.title, label: shortTitle(t) }));
  return (
    <>
      <PageHero
        eyebrow="Plan Trip"
        title="Contact Us"
        text="Tell us when and where you would like to go. We confirm every booking by WhatsApp or email."
      />
      <section aria-label="Enquiry form" className="p2-wrap mt-16 grid gap-3 max-md:mt-8 lg:grid-cols-[920fr_436fr]">
        <Rise className="rounded-[24px] bg-[#fafafa] p-6 md:p-6">
          <EnquiryForm tours={options} />
        </Rise>
        <Rise delay={0.1} className="relative min-h-[360px] overflow-hidden rounded-[24px] max-lg:hidden">
          <Photo src={P.lempuyang} sizes="30vw" className="absolute inset-0 h-full w-full" />
          <span className="absolute right-6 top-6 rounded-full border border-white px-4 py-1.5 text-[14px] text-white">Your Journey</span>
        </Rise>
      </section>
      <section aria-label="Contact details" className="p2-wrap grid gap-12 py-[var(--p2-pad-y)] md:grid-cols-3">
        <Info i={0} icon="phone" title="Call & WhatsApp">
          <p>
            <a className={link} href={business.phoneHref}>
              {business.phone}
            </a>
          </p>
          <p>{business.hours}</p>
        </Info>
        <Info i={1} icon="pin" title="Our Office">
          <p>{business.address.street}</p>
          <p>
            {business.address.area}, {business.address.region}
          </p>
          <p>
            <a className={`${link} underline`} href={business.mapsUrl} target="_blank" rel="noopener noreferrer">
              Open in Google Maps
            </a>
          </p>
        </Info>
        <Info i={2} icon="mail" title="Write to Us">
          <p>
            <a className={link} href={`mailto:${business.email}`}>
              {business.email}
            </a>
          </p>
          <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1 pt-2">
            {business.social.map((s) => (
              <li key={s.label}>
                <a className={link} href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </Info>
      </section>
    </>
  );
}
