"use client";

import { useId, useState } from "react";
import { Icon } from "./ui";

/** Marwa's accordion: #FAFAFA rows, one open at a time, arrow turns 180°. */
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const base = useId();
  return (
    <ul className="flex flex-col gap-2">
      {items.map((item, i) => {
        const isOpen = open === i;
        const id = `${base}-${i}`;
        return (
          <li key={item.q} className="rounded-[16px]">
            <div className="rounded-[12px] bg-[#fafafa]">
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={id}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full cursor-pointer items-center justify-between gap-6 p-6 text-left text-[16px] leading-[1.3] tracking-[-0.03em] text-[#121212]"
                >
                  {item.q}
                  <span className={`transition-transform duration-500 ${isOpen ? "rotate-180" : ""}`}>
                    <Icon name="down" />
                  </span>
                </button>
              </h3>
              <div id={id} role="region" aria-label={item.q} className="p2-acc" data-open={isOpen ? "true" : "false"} inert={!isOpen}>
                <div>
                  <p className="whitespace-pre-line px-6 pb-6 text-[15px] leading-[1.45] tracking-[-0.02em] text-[#404040]">{item.a}</p>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
