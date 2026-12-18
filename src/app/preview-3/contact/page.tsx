import type { Metadata } from "next";
import { Photo } from "@/components/shared/Photo";
import { Reveal } from "@/components/shared/Reveal";
import { business, whatsappLink } from "@/content";
import { InfoCard } from "@/previews/p3/Cards";
import { PHOTO, tourOptions } from "@/previews/p3/data";
import { EnquiryForm } from "@/previews/p3/EnquiryForm";
import { PageHero } from "@/previews/p3/Hero";
import { CtaBanner, Location } from "@/previews/p3/Sections";

export const metadata: Metadata = {
  title: "Contact & Booking",
  description: `Send Bali Majesty Tour an enquiry, or reach us on WhatsApp ${business.phone} (24/7) or ${business.email}.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        image={PHOTO.lempuyang}
        eyebrow="Contact"
        title="Let's Plan Your Bali Days."
        text="Send us your dates and the tour you have in mind. We reply on WhatsApp around the clock and confirm everything before you pay."
      />

      <section className="p3-bg px-5 pb-10 pt-[72px] min-[810px]:px-8 min-[810px]:pt-[100px] min-[1200px]:px-10">
        <div className="p3-wrap grid gap-4 min-[810px]:grid-cols-2 min-[1200px]:grid-cols-4">
          <Reveal y={40}>
            <InfoCard label="Email us" value={business.email} note="For bookings, quotes and questions." href={`mailto:${business.email}`} />
          </Reveal>
          <Reveal y={40}>
            <InfoCard label="WhatsApp / call" value={business.phone} note="The fastest way to reach us." href={whatsappLink()} external />
          </Reveal>
          <Reveal y={40}>
            <InfoCard
              label="Visit us"
              value={business.address.area}
              note={`${business.address.street}, ${business.address.region}`}
              href={business.mapsUrl}
              external
            />
          </Reveal>
          <Reveal y={40}>
            <InfoCard label="Hours" value="24/7" note={business.hours} />
          </Reveal>
        </div>
      </section>

      <section className="p3-bg px-5 pb-[72px] pt-10 min-[810px]:px-8 min-[810px]:pb-24 min-[1200px]:px-10 min-[1200px]:pb-[120px]">
        <div className="p3-wrap grid items-start gap-8 min-[810px]:grid-cols-2 min-[1200px]:grid-cols-[minmax(0,624px)_minmax(0,544px)] min-[1200px]:justify-between">
          <Reveal y={40}>
            <EnquiryForm tourOptions={tourOptions} title="Send Us a Message" eyebrow="Get in touch" />
          </Reveal>
          <Reveal y={40} className="hidden min-[810px]:block min-[810px]:h-full">
            <div className="relative h-full min-h-[640px] overflow-hidden rounded-[28px]">
              <Photo src={PHOTO.waterfall} className="p3-fill" sizes="(min-width:1200px) 544px, 50vw" alt="Banyumala twin waterfall in north Bali" />
            </div>
          </Reveal>
        </div>
      </section>

      <Location title="Find Your Way to Us" />
      <CtaBanner eyebrow="Ready when you are" title="Prefer to Chat? We're on WhatsApp." primaryLabel="Browse Tours" primaryHref="/tours" />
    </>
  );
}
