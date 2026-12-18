import type { CSSProperties } from "react";
import { Icon } from "./ui";
import type { Review } from "./data";
import { trimText } from "./data";

export function Stars({ n = 5 }: { n?: number }) {
  return (
    <span className="flex gap-0.5 text-[#121212]" role="img" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: n }, (_, i) => (
        <Icon key={i} name="star" className="size-4" />
      ))}
    </span>
  );
}

export function Avatar({ name }: { name: string }) {
  return (
    <span aria-hidden="true" className="grid size-[45px] shrink-0 place-items-center rounded-full bg-gold text-[16px] text-[#121212]">
      {name.trim().charAt(0).toUpperCase()}
    </span>
  );
}

export function ReviewCard({ r }: { r: Review }) {
  return (
    <figure className="rounded-[18px] bg-[#fafafa] p-6">
      {r.rating ? <Stars n={r.rating} /> : null}
      <blockquote className={`${r.rating ? "mt-4" : ""} text-[15px] leading-[1.35] tracking-[-0.02em] text-[#121212]`}>
        “{trimText(r.text, 220)}”
      </blockquote>
      <figcaption className="mt-5 flex items-center gap-3">
        <Avatar name={r.name} />
        <span className="block">
          <span className="block text-[16px] text-[#121212]">— {r.name}</span>
          <span className="block text-[14px] text-[#404040]">{[r.tour, r.date].filter(Boolean).join(", ")}</span>
        </span>
      </figcaption>
    </figure>
  );
}

/** Vertical ticker: the list twice, moving down at ~25px/s, seamless (M6). */
export function ReviewTicker({ reviews, className }: { reviews: Review[]; className?: string }) {
  const dur = `${reviews.length * 9}s`;
  return (
    <div className={`p2-ticker-host relative overflow-hidden rounded-[10px] ${className ?? ""}`}>
      <ul className="sr-only">
        {reviews.map((r) => (
          <li key={r.name + r.text.slice(0, 12)}>
            {r.name}: {r.text}
          </li>
        ))}
      </ul>
      <div className="p2-ticker flex flex-col" style={{ "--dur": dur } as CSSProperties} aria-hidden="true">
        {[...reviews, ...reviews].map((r, i) => (
          <div key={i} className="pb-2">
            <ReviewCard r={r} />
          </div>
        ))}
      </div>
    </div>
  );
}
