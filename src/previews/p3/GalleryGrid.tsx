"use client";

import { useEffect, useState, type ReactNode } from "react";

export type GalleryItem = { key: string; cat: string; node: ReactNode };

const PAGE = 24;

/** The template's gallery: chip filter (?category=…) + 3-col photo tiles. */
export function GalleryGrid({ items, cats }: { items: GalleryItem[]; cats: { key: string; title: string }[] }) {
  const [active, setActive] = useState("all");
  const [limit, setLimit] = useState(PAGE);

  useEffect(() => {
    const c = new URLSearchParams(window.location.search).get("category");
    if (c && cats.some((x) => x.key === c)) setActive(c);
  }, [cats]);

  const pick = (k: string) => {
    setActive(k);
    setLimit(PAGE);
    const url = new URL(window.location.href);
    if (k === "all") url.searchParams.delete("category");
    else url.searchParams.set("category", k);
    window.history.replaceState(window.history.state, "", url);
  };

  const list = active === "all" ? items : items.filter((i) => i.cat === active);
  const shown = list.slice(0, limit);

  return (
    <div className="flex flex-col gap-10">
      <div role="group" aria-label="Filter photos" className="flex flex-wrap justify-center gap-2.5">
        <button type="button" className="p3-filter p3-eye" aria-pressed={active === "all"} onClick={() => pick("all")}>
          All photos
        </button>
        {cats.map((c) => (
          <button key={c.key} type="button" className="p3-filter p3-eye" aria-pressed={active === c.key} onClick={() => pick(c.key)}>
            {c.title}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {list.length} photos
      </p>
      <div className="grid grid-cols-1 gap-5 min-[600px]:grid-cols-2 min-[1200px]:grid-cols-3">
        {shown.map((i) => (
          <div key={i.key}>{i.node}</div>
        ))}
      </div>
      {list.length > limit && (
        <div className="flex justify-center">
          <button type="button" className="p3-btn p3-btn--outline" onClick={() => setLimit((n) => n + PAGE)}>
            <span>Show more photos ({list.length - limit} left)</span>
            <span className="p3-dot" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
