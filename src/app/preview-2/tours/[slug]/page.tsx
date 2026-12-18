import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Photo } from "@/components/shared/Photo";
import { getTour, img, priceLabel, relatedTours, tours } from "@/content";
import { TourCard, unitLabel } from "@/previews/p2/cards";
import { shortTitle } from "@/previews/p2/data";
import { EnquiryForm } from "@/previews/p2/EnquiryForm";
import { Faq } from "@/previews/p2/Faq";
import { Rise, Words } from "@/previews/p2/motion";
import { ReviewCard } from "@/previews/p2/Reviews";
import { TourGallery } from "@/previews/p2/TourGallery";
import { IconRow, SpecGrid, tourRows, tourSpecs } from "@/previews/p2/TourRow";
import { Divider, Icon, type IconName } from "@/previews/p2/ui";

export const dynamicParams = false;

export function generateStaticParams() {
  return tours.map((t) => ({ slug: t.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const t = getTour(slug);
  if (!t) return {};
  return { title: shortTitle(t), description: t.summary.slice(0, 160) };
}

const tileIcons: IconName[] = ["pin", "camera", "sun", "mountain", "leaf", "route"];

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Rise as="section" className="py-8 first:pt-10">
      <h2 className="p2-h5">{title}</h2>
      <div className="mt-4">{children}</div>
    </Rise>
  );
}

export default async function TourPage({ params }: Props) {
  const { slug } = await params;
  const tour = getTour(slug);
  if (!tour) notFound();

  const photos = [tour.image, ...tour.gallery].filter((s, i, a): s is string => !!s && a.indexOf(s) === i && !!img(s)).slice(0, 8);
  const related = relatedTours(tour, 2);
  const options = tours.map((t) => ({ value: t.title, label: shortTitle(t) }));
  const title = shortTitle(tour);

  const sections: ReactNode[] = [];
  if (tour.overview.length)
    sections.push(
      <Block key="o" title="Overview">
        <div className="space-y-3 text-[15px] leading-[1.45] text-[#404040]">
          {tour.overview.map((p) => (
            <p key={p.slice(0, 30)}>{p}</p>
          ))}
        </div>
      </Block>,
    );
  if (tour.itinerary.length)
    sections.push(
      <Block key="i" title="Tour Schedule">
        <ol className="space-y-3">
          {tour.itinerary.map((s, i) => (
            <li key={i} className="text-[15px] leading-[1.4]">
              <p className="text-[#121212]">
                {s.time ? `${s.time} — ` : `${String(i + 1).padStart(2, "0")} — `}
                {s.title}
              </p>
              {s.text && s.text !== s.title && <p className="mt-1 whitespace-pre-line text-[14px] text-[#404040]">{s.text}</p>}
            </li>
          ))}
        </ol>
      </Block>,
    );
  if (tour.highlights.length)
    sections.push(
      <Block key="h" title="Why Travellers Love It">
        <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {tour.highlights.map((h, i) => (
            <li key={h} className="flex flex-col items-center gap-3 rounded-[16px] bg-[#fafafa] px-5 py-6 text-center">
              <Icon name={tileIcons[i % tileIcons.length] ?? "pin"} className="size-6" />
              <p className="text-[14px] leading-[1.35] text-[#121212]">{h}</p>
            </li>
          ))}
        </ul>
      </Block>,
    );
  if (tour.price.table?.length)
    sections.push(
      <Block key="p" title="Prices">
        <table className="w-full text-left text-[15px]">
          <tbody>
            {tour.price.table.map((r) => (
              <tr key={r.label} className="border-b border-[#ebebeb] last:border-0">
                <th scope="row" className="py-3 pr-4 font-normal text-[#404040]">
                  {r.label}
                </th>
                <td className="py-3 text-right text-[#121212]">{r.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Block>,
    );
  if (tour.included.length || tour.excluded.length)
    sections.push(
      <Block key="ie" title="What's Included">
        <div className="grid gap-6 sm:grid-cols-2">
          {[
            { h: "Included", items: tour.included, icon: "check" as const },
            { h: "Not included", items: tour.excluded, icon: "close" as const },
          ]
            .filter((g) => g.items.length)
            .map((g) => (
              <div key={g.h}>
                <h3 className="text-[14px] text-[#595959]">{g.h}</h3>
                <ul className="mt-3 space-y-2">
                  {g.items.map((it) => (
                    <li key={it} className="flex gap-2 text-[14px] leading-[1.35] text-[#121212]">
                      <Icon name={g.icon} className={`mt-0.5 size-4 ${g.icon === "check" ? "" : "text-[#595959]"}`} />
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
        </div>
      </Block>,
    );
  if (tour.whatToBring.length || tour.notes.length || tour.pickup)
    sections.push(
      <Block key="a" title="Additional Info">
        <div className="space-y-5 text-[14px] leading-[1.4] text-[#404040]">
          {tour.pickup && (
            <div>
              <h3 className="text-[#121212]">Pick-up</h3>
              <p className="mt-1 whitespace-pre-line">{tour.pickup.replace(/::/g, ":")}</p>
            </div>
          )}
          {tour.whatToBring.length > 0 && (
            <div>
              <h3 className="text-[#121212]">What to bring</h3>
              <p className="mt-1">{tour.whatToBring.join(" · ")}</p>
            </div>
          )}
          {tour.notes.map((n) => (
            <div key={n.heading}>
              <h3 className="text-[#121212]">{n.heading}</h3>
              <ul className="mt-1 list-disc space-y-1 pl-5">
                {n.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Block>,
    );
  if (tour.faq.length)
    sections.push(
      <Block key="f" title="FAQ">
        <Faq items={tour.faq} />
      </Block>,
    );
  if (tour.reviews.length)
    sections.push(
      <Block key="r" title={`Reviews (${tour.reviews.length})`}>
        <ul className="grid gap-2 sm:grid-cols-2">
          {tour.reviews.map((r) => (
            <li key={r.name + r.text.slice(0, 10)}>
              <ReviewCard r={r} />
            </li>
          ))}
        </ul>
      </Block>,
    );

  return (
    <div className="p2-wrap pb-[var(--p2-pad-y)] pt-[var(--p2-pad-y)]">
      <Words as="h1" text={title} data-long={title.length > 26 || undefined} className="p2-h1 max-w-[1100px]" />

      <div className="mt-16 grid gap-10 max-md:mt-8 lg:grid-cols-[841fr_485fr] lg:items-start lg:gap-[42px]">
        <div className="min-w-0">
          <TourGallery
            labels={photos.map((_, i) => `Show photo ${i + 1} of ${photos.length}`)}
            mains={photos.map((p, i) => (
              <Photo key={p} src={p} priority={i === 0} sizes="(min-width: 1024px) 60vw, 100vw" className="h-full w-full" />
            ))}
            thumbs={photos.map((p) => (
              <Photo key={p} src={p} sizes="88px" className="h-full w-full" />
            ))}
          />
          {sections.map((s, i) => (
            <div key={i}>
              {i > 0 && <Divider />}
              {s}
            </div>
          ))}
        </div>

        <aside aria-label="Book this tour" className="rounded-[24px] bg-[#fafafa] p-6 md:p-8 lg:sticky lg:top-[15px]">
          <ul className="space-y-2">
            {tourRows(tour).map((r) => (
              <IconRow key={r.label} {...r} />
            ))}
          </ul>
          <Divider className="my-5" />
          <SpecGrid items={tourSpecs(tour)} />
          <Divider className="my-5" />
          <p className="flex items-baseline gap-1 text-[#121212]">
            <span className="text-[24px] tracking-[-0.04em]">{priceLabel(tour)}</span>
            <span className="text-[14px] text-[#404040]">{unitLabel(tour)}</span>
          </p>
          <div className="mt-6">
            <EnquiryForm tours={options} tour={tour.title} compact submitLabel="Book this tour" />
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="p2-more" className="mt-16 lg:w-[calc((100%-42px)*841/1326)]">
          <Divider className="mb-10" />
          <h2 id="p2-more" className="p2-h5 text-[24px]">
            More Experiences
          </h2>
          <ul className="mt-6 grid gap-2 sm:grid-cols-2">
            {related.map((t) => (
              <li key={t.slug}>
                <TourCard tour={t} className="aspect-[417/255]" sizes="(min-width: 640px) 30vw, 100vw" />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
