"use client";

import { useState, type ReactNode } from "react";

/** Main photo + thumbnails. Photos arrive server-rendered; this only switches between them. */
export function TourGallery({ mains, thumbs, labels }: { mains: ReactNode[]; thumbs: ReactNode[]; labels: string[] }) {
  const [i, setI] = useState(0);
  return (
    <div>
      <div className="relative aspect-[841/450] overflow-hidden rounded-[24px] bg-[#fafafa] max-md:aspect-[350/240]">
        {mains.map((m, k) => (
          <div key={k} className={`absolute inset-0 transition-opacity duration-500 ${k === i ? "opacity-100" : "pointer-events-none opacity-0"}`} aria-hidden={k !== i}>
            {m}
          </div>
        ))}
      </div>
      {thumbs.length > 1 && (
        <ul className="p2-noscroll mt-2 flex gap-2 overflow-x-auto" aria-label="Tour photos">
          {thumbs.map((t, k) => (
            <li key={k} className="shrink-0">
              <button
                type="button"
                onClick={() => setI(k)}
                aria-label={labels[k] ?? `Photo ${k + 1}`}
                aria-pressed={k === i}
                className={`block size-[88px] cursor-pointer overflow-hidden rounded-[16px] transition-opacity max-md:size-[72px] ${k === i ? "opacity-100 ring-2 ring-gold ring-offset-2" : "opacity-70 hover:opacity-100"}`}
              >
                {t}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
