"use client";

import { useState, type ReactNode } from "react";

/** A 3-col grid that shows the first `initial` items, with a "show all" pill. */
export function ExpandGrid({ items, initial = 3, label }: { items: ReactNode[]; initial?: number; label: string }) {
  const [open, setOpen] = useState(false);
  const shown = open ? items : items.slice(0, initial);
  return (
    <>
      <div className="p3-grid3">{shown}</div>
      {items.length > initial && (
        <div className="mt-10 flex justify-center">
          <button type="button" className="p3-btn p3-btn--outline" aria-expanded={open} onClick={() => setOpen(!open)}>
            <span>{open ? "Show fewer" : `Show all ${items.length} ${label}`}</span>
            <span className="p3-dot" aria-hidden="true" />
          </button>
        </div>
      )}
    </>
  );
}
