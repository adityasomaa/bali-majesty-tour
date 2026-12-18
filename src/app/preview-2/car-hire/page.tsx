import type { Metadata } from "next";
import { Photo } from "@/components/shared/Photo";
import { carHire, getTour } from "@/content";
import { P } from "@/previews/p2/data";
import { Rise } from "@/previews/p2/motion";
import { PageHero } from "@/previews/p2/PageHero";
import { Btn, Divider, Eyebrow, Icon, SplitHeading, Statement, href } from "@/previews/p2/ui";

export const metadata: Metadata = {
  title: "Car hire with driver",
  description: "Car hire in Bali with an English-speaking driver: Avanza, APV, Innova, Hiace, buses and more, with full-day and half-day rates including fuel.",
};

export default function CarHirePage() {
  const [lead, ...rest] = carHire.intro;
  return (
    <>
      <PageHero eyebrow="Car Hire" title="Car Hire with Driver" text={lead} image={P.fleet} />
      <section aria-labelledby="p2-ch-intro" className="p2-wrap py-[var(--p2-pad-y)]">
        <Statement id="p2-ch-intro" as="h2" offset="near" eyebrow="Your own car" text="Choose your destinations for the day," tail="and we drive. Fuel and pick-up are included." />
        <div className="mt-8 grid gap-4 text-[16px] leading-[1.5] text-[#404040] md:ml-[calc(25%)] md:max-w-[760px]">
          {rest.map((p) => (
            <Rise as="p" key={p.slice(0, 30)}>
              {p}
            </Rise>
          ))}
        </div>
      </section>

      <section aria-labelledby="p2-fleet" className="p2-wrap pb-[var(--p2-pad-y)]">
        <SplitHeading id="p2-fleet" eyebrow="Fleet & rates" title="Our vehicles" tail={`${carHire.vehicles.length} options`} />
        <ul className="mt-12 grid gap-2 md:grid-cols-2 xl:grid-cols-3">
          {carHire.vehicles.map((v, i) => {
            const tour = v.tourSlug ? getTour(v.tourSlug) : undefined;
            return (
              <Rise as="li" key={v.name} delay={(i % 3) * 0.06} className="flex flex-col overflow-hidden rounded-[24px] bg-[#fafafa]">
                <div className="relative aspect-[16/10] bg-[#f2f2f2]">
                  {v.image ? (
                    <Photo src={v.image} alt={v.name} sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw" className="h-full w-full" />
                  ) : (
                    <span className="grid h-full place-items-center text-[#595959]">
                      <Icon name="car" className="size-10" />
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-[24px] leading-[1.15] tracking-[-0.04em] text-[#121212]">{v.name}</h3>
                  {v.seats && (
                    <p className="mt-2 flex items-center gap-2 text-[14px] text-[#404040]">
                      <Icon name="users" className="size-4" />
                      {typeof v.seats === "number" ? `${v.seats} seats` : v.seats}
                    </p>
                  )}
                  <table className="mt-5 w-full text-[14px]">
                    <tbody>
                      {v.rates.map((r) => (
                        <tr key={r.label} className="border-t border-[#ebebeb]">
                          <th scope="row" className="py-2.5 pr-3 text-left font-normal text-[#404040]">
                            {r.label}
                          </th>
                          <td className="whitespace-nowrap py-2.5 text-right text-[#121212]">{r.price}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {v.notes && v.notes.length > 1 && (
                    <ul className="mt-3 space-y-1 text-[13px] leading-[1.35] text-[#595959]">
                      {v.notes.slice(1).map((n) => (
                        <li key={n}>{n}</li>
                      ))}
                    </ul>
                  )}
                  <div className="mt-auto pt-6">
                    {tour ? (
                      <Btn to={href(`/tours/${tour.slug}`)} arrow="desktop">
                        Book this car
                      </Btn>
                    ) : (
                      <Btn to={href("/contact")} arrow="desktop">
                        Ask for this car
                      </Btn>
                    )}
                  </div>
                </div>
              </Rise>
            );
          })}
        </ul>
        <p className="mt-4 text-[14px] text-[#595959]">Full-day and half-day rates include the driver and fuel.</p>
      </section>

      <section aria-label="Included and terms" className="p2-wrap grid gap-2 pb-[var(--p2-pad-y)] lg:grid-cols-2">
        {carHire.included && (
          <Rise className="rounded-[24px] bg-[#fafafa] p-8">
            <Eyebrow>Included</Eyebrow>
            <h2 className="p2-h4 mt-6">Every hire includes</h2>
            <ul className="mt-6 space-y-3">
              {carHire.included.map((it) => (
                <li key={it} className="flex gap-3 text-[15px] leading-[1.4] text-[#121212]">
                  <Icon name="check" className="mt-0.5 size-4 shrink-0" />
                  {it}
                </li>
              ))}
            </ul>
          </Rise>
        )}
        {carHire.terms && (
          <Rise delay={0.08} className="rounded-[24px] bg-[#fafafa] p-8">
            <Eyebrow>Terms</Eyebrow>
            <h2 className="p2-h4 mt-6">Hire terms</h2>
            <Divider className="my-6" />
            <ol className="list-decimal space-y-2 pl-5 text-[14px] leading-[1.45] text-[#404040]">
              {carHire.terms.map((t) => (
                <li key={t}>{t.replace(/2 \S 24/g, "2 × 24").replace(/1 \S 24/g, "1 × 24")}</li>
              ))}
            </ol>
          </Rise>
        )}
      </section>
    </>
  );
}
