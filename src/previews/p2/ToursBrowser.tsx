"use client";

import { useMemo, useState, type ReactNode } from "react";
import { TLink } from "@/components/shared/Transition";
import { useHref } from "@/components/shared/PreviewBase";
import { Icon } from "./ui";

type Item = { slug: string; cats: string[]; node: ReactNode };
type Chip = { key: string; title: string; count: number };

const PAGE = 8;

/**
 * Rows are rendered on the server; this only decides which are shown. Sides
 * alternate and the "01" index counts with CSS, so they follow the filter.
 */
export function ToursBrowser({ items, chips }: { items: Item[]; chips?: Chip[] }) {
  const [active, setActive] = useState<string>("all");
  const [limit, setLimit] = useState(PAGE);
  const to = useHref();

  const visible = useMemo(() => items.filter((i) => active === "all" || i.cats.includes(active)), [items, active]);
  const order = new Map(visible.slice(0, limit).map((i, n) => [i.slug, n]));
  const activeChip = chips?.find((c) => c.key === active);

  return (
    <div>
      {chips && (
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap gap-2" aria-label="Filter tours by category">
            {[{ key: "all", title: "All tours", count: items.length }, ...chips].map((c) => (
              <li key={c.key}>
                <button
                  type="button"
                  aria-pressed={active === c.key}
                  onClick={() => {
                    setActive(c.key);
                    setLimit(PAGE);
                  }}
                  className={`flex h-[41px] cursor-pointer items-center gap-2 rounded-full px-4 text-[14px] transition-colors ${
                    active === c.key ? "bg-[#121212] text-white" : "bg-[#fafafa] text-[#121212] hover:bg-[#f0f0f0]"
                  }`}
                >
                  {c.title}
                  <span className={active === c.key ? "text-gold" : "text-[#595959]"}>{c.count}</span>
                </button>
              </li>
            ))}
          </ul>
          {activeChip && (
            <TLink href={to(`/tours/category/${activeChip.key}`)} className="flex shrink-0 items-center gap-1 text-[16px] text-[#121212] underline decoration-gold decoration-2 underline-offset-4">
              Open the {activeChip.title} page
              <Icon name="arrow" />
            </TLink>
          )}
        </div>
      )}
      <p className="sr-only" aria-live="polite">
        {visible.length} tours shown
      </p>
      <ol className="p2-rows flex flex-col gap-[42px] max-md:gap-6">
        {items.map((i) => (
          <li key={i.slug} hidden={!order.has(i.slug)} data-flip={(order.get(i.slug) ?? 0) % 2 === 1 ? "true" : "false"}>
            {i.node}
          </li>
        ))}
      </ol>
      {visible.length > limit && (
        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={() => setLimit((l) => l + PAGE)}
            className="h-[50px] cursor-pointer rounded-full bg-[#fafafa] px-7 text-[16px] text-[#121212] transition-colors hover:bg-gold"
          >
            Show more tours ({visible.length - limit} left)
          </button>
        </div>
      )}
    </div>
  );
}
