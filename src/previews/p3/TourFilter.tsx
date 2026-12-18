"use client";

import { useEffect, useState, type ReactNode } from "react";
import type { Category, CategoryKey } from "@/content";
import { BASE } from "./base";
import { Btn } from "./ui";

type Key = CategoryKey | "all";

export type FilterItem = { key: string; cats: CategoryKey[]; node: ReactNode };

/** All tours with the gallery-style chip row; filters in place and keeps ?category= in the URL. */
export function TourFilter({ items, categories }: { items: FilterItem[]; categories: Category[] }) {
  const [active, setActive] = useState<Key>("all");

  useEffect(() => {
    const c = new URLSearchParams(window.location.search).get("category");
    if (c && categories.some((x) => x.key === c)) setActive(c as CategoryKey);
  }, [categories]);

  const pick = (k: Key) => {
    setActive(k);
    const url = new URL(window.location.href);
    if (k === "all") url.searchParams.delete("category");
    else url.searchParams.set("category", k);
    window.history.replaceState(window.history.state, "", url);
  };

  const list = active === "all" ? items : items.filter((t) => t.cats.includes(active));
  const cat = categories.find((c) => c.key === active);

  return (
    <div className="flex flex-col gap-10">
      <div role="group" aria-label="Filter tours by type" className="flex flex-wrap justify-center gap-2.5">
        <button type="button" className="p3-filter p3-eye" aria-pressed={active === "all"} onClick={() => pick("all")}>
          All tours
        </button>
        {categories.map((c) => (
          <button key={c.key} type="button" className="p3-filter p3-eye" aria-pressed={active === c.key} onClick={() => pick(c.key)}>
            {c.title}
          </button>
        ))}
      </div>

      {cat && (
        <div className="flex flex-col items-center gap-4 text-center">
          <p className="p3-body p3-muted max-w-[560px]">
            {cat.blurb} <span className="text-[var(--p3-ink)]">{list.length} trips.</span>
          </p>
          <Btn href={`${BASE}/tours/category/${cat.key}`} variant="outline">
            Open the {cat.title} page
          </Btn>
        </div>
      )}

      <p className="sr-only" aria-live="polite">
        {list.length} tours shown
      </p>
      <div className="p3-grid3">
        {list.map((t) => (
          <div key={t.key}>{t.node}</div>
        ))}
      </div>
    </div>
  );
}
