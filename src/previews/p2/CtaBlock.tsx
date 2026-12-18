import { Photo } from "@/components/shared/Photo";
import { Rise, Words } from "./motion";
import { Btn, Eyebrow, href } from "./ui";

const A = "https://balimajestytour.com/wp-content/uploads/2019/01/1200px-Mount_batur_and_lake.jpg";
const B = "https://balimajestytour.com/wp-content/uploads/2019/04/D869_81_151_1200.jpg";

export function CtaBlock() {
  return (
    <section aria-labelledby="p2-cta" className="p2-wrap pb-[var(--p2-pad-y)]">
      <div className="grid gap-10 rounded-[24px] bg-[#fafafa] px-8 py-12 md:grid-cols-2 md:gap-[42px] md:px-[42px] md:py-16 lg:py-24">
        <div className="flex flex-col justify-between gap-12 lg:max-w-[540px]">
          <div>
            <Eyebrow grey>Start now</Eyebrow>
            <Words id="p2-cta" as="h2" text="Plan your next" tail="perfect day in Bali" className="p2-h4 mt-6 max-w-[380px]" />
            <Rise as="p" delay={120} className="p2-body p2-ink2 mt-4 max-w-[320px]">
              Tell us where you want to go and when. We confirm every booking by WhatsApp or email.
            </Rise>
          </div>
          <Rise delay={200}>
            <Btn to={href("/contact")}>Plan Your Trip</Btn>
          </Rise>
        </div>
        <div className="flex items-start gap-2">
          <Photo src={A} sizes="(min-width: 768px) 25vw, 90vw" className="aspect-[347/378] flex-1 rounded-[24px]" />
          <Photo src={B} sizes="25vw" className="aspect-[347/315] flex-1 rounded-[24px] max-lg:hidden" />
        </div>
      </div>
    </section>
  );
}
