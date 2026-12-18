import type { ReactNode } from "react";
import { Photo } from "@/components/shared/Photo";
import { TLink } from "@/components/shared/Transition";
import type { Tour } from "@/content";
import { Price } from "./cards";
import { categoryTitle, departureOf, durationOf, pickupOf, shortTitle, trimText } from "./data";
import { Btn, Icon, type IconName, href } from "./ui";

export function IconRow({ icon, label, value }: { icon: IconName; label: string; value: ReactNode }) {
  return (
    <li className="flex items-start gap-2 text-[14px] leading-[1.3] text-[#121212]">
      <Icon name={icon} className="mt-px size-4 text-[#595959]" />
      <span>
        <span className="text-[#404040]">{label}:</span> {value}
      </span>
    </li>
  );
}

export function SpecGrid({ items }: { items: [string, string][] }) {
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-4">
      {items.map(([k, v]) => (
        <div key={k}>
          <dt className="text-[12px] text-[#595959]">{k}</dt>
          <dd className="mt-1 text-[14px] text-[#121212]">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export function tourSpecs(t: Tour): [string, string][] {
  const out: [string, string][] = [["Tour type", categoryTitle(t)]];
  const dep = departureOf(t);
  if (dep) out.push(["Departure", dep]);
  out.push(["Destinations", t.destinations.slice(0, 2).join(", ") || (t.categories.includes("nusa-penida") ? "Nusa Penida" : "Bali")]);
  if (t.minAge) out.push(["Minimum age", t.minAge]);
  else out.push(["Price", t.price.unit ? `Per ${t.price.unit.replace(/^per /, "")}` : "On request"]);
  return out.slice(0, 4);
}

export function tourRows(t: Tour) {
  const rows: { icon: IconName; label: string; value: string }[] = [];
  const d = durationOf(t);
  if (d) rows.push({ icon: "clock", label: "Duration", value: d });
  const p = pickupOf(t);
  if (p) rows.push({ icon: "pin", label: "Meeting point", value: p });
  rows.push({ icon: "users", label: "Group", value: t.groupSize ?? "Private, just your party" });
  return rows;
}

/** Image | info card row of the /tours page. Sides alternate via data-flip on the wrapper. */
export function TourRow({ tour, priority = false }: { tour: Tour; priority?: boolean }) {
  const url = href(`/tours/${tour.slug}`);
  return (
    <article className="p2-row grid gap-2 md:grid-cols-2">
      <TLink href={url} tabIndex={-1} aria-hidden="true" className="p2-row__img p2-zoom-host relative block overflow-hidden rounded-[24px] max-md:aspect-[350/240] md:min-h-[480px]">
        <Photo src={tour.image} priority={priority} sizes="(min-width: 768px) 50vw, 100vw" className="p2-zoom !absolute inset-0" />
      </TLink>
      <div className="flex flex-col rounded-[24px] bg-[#fafafa] p-6 md:p-8">
        <div className="flex items-start justify-between gap-6">
          <h3 className="text-[30px] leading-[1.15] tracking-[-0.04em] max-md:text-[24px]">
            <TLink href={url} className="hover:underline hover:decoration-1 hover:underline-offset-4">
              {shortTitle(tour)}
            </TLink>
          </h3>
          <span className="p2-row__n pt-2 text-[14px] text-[#595959]" aria-hidden="true" />
        </div>
        <p className="mt-3 max-w-[460px] text-[14px] leading-[1.35] text-[#404040]">{trimText(tour.summary, 170)}</p>
        <ul className="mt-5 space-y-2">
          {tourRows(tour).map((r) => (
            <IconRow key={r.label} {...r} />
          ))}
        </ul>
        <hr className="my-6 border-[#ebebeb]" />
        <SpecGrid items={tourSpecs(tour)} />
        <hr className="my-6 border-[#ebebeb]" />
        <div className="mt-auto flex flex-wrap items-center justify-between gap-4">
          <Price tour={tour} className="text-[#121212]" />
          <Btn to={url}>Explore Tour</Btn>
        </div>
      </div>
    </article>
  );
}
