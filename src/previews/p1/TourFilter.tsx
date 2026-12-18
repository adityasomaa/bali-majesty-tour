"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useHref } from "@/components/shared/PreviewBase";
import { TLink } from "@/components/shared/Transition";

type Chip = { key: string; label: string; count: number };

/**
 * Client-side filter over server-rendered tour cards. Each chip is a real link
 * to its category page (middle-click, no-JS and crawlers get the page); a
 * plain click filters in place instead.
 */
export function TourFilter({
  chips,
  items,
  total,
}: {
  chips: Chip[];
  items: { key: string; cats: string[]; node: ReactNode }[];
  total: number;
}) {
  const href = useHref();
  const [active, setActive] = useState<string>("all");

  useEffect(() => {
    const k = window.location.hash.replace("#", "");
    if (k && chips.some((c) => c.key === k)) setActive(k);
  }, [chips]);

  const shown = active === "all" ? items : items.filter((i) => i.cats.includes(active));
  const current = chips.find((c) => c.key === active);

  const pick = (key: string) => (e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    setActive(key);
    history.replaceState(null, "", key === "all" ? window.location.pathname : `#${key}`);
  };

  return (
    <>
      <div className="flex flex-wrap gap-2.5" role="group" aria-label="Filter tours by kind">
        <a href={href("/tours")} onClick={pick("all")} className="p1-filter-chip" aria-pressed={active === "all"}>
          All tours <span className="p1-count">{total}</span>
        </a>
        {chips.map((c) => (
          <a
            key={c.key}
            href={href(c.key === "car-hire" ? "/car-hire" : `/tours/category/${c.key}`)}
            onClick={pick(c.key)}
            className="p1-filter-chip"
            aria-pressed={active === c.key}
          >
            {c.label} <span className="p1-count">{c.count}</span>
          </a>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3" aria-live="polite">
        <p className="p1-meta">
          Showing {shown.length} of {total} tours{current ? ` in ${current.label}` : ""}
        </p>
        {current && (
          <TLink
            href={href(current.key === "car-hire" ? "/car-hire" : `/tours/category/${current.key}`)}
            className="p1-linkcta"
          >
            Open the {current.label} page
          </TLink>
        )}
      </div>

      <div className="p1-grid-3 mt-8">
        {shown.map((i) => (
          <div key={i.key} className="h-full">
            {i.node}
          </div>
        ))}
      </div>
    </>
  );
}
