"use client";

import { useId, useState } from "react";
import { Reveal } from "@/components/shared/Reveal";

/** Independent toggles (several rows can be open), "+" rotates to "×". */
export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="mx-auto flex max-w-[820px] flex-col gap-3">
      {items.map((it) => (
        <Reveal y={40} key={it.q}>
          <Row q={it.q} a={it.a} />
        </Reveal>
      ))}
    </div>
  );
}

function Row({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className="p3-faq rounded-[18px] border border-[var(--p3-hair)] bg-[var(--p3-card)]" data-open={open}>
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-a`}
          id={`${id}-q`}
          onClick={() => setOpen(!open)}
          className="flex w-full items-center justify-between gap-4 rounded-[18px] px-5 py-[22px] text-left min-[810px]:px-6"
        >
          <span className="p3-h4 font-[family-name:var(--f-display)] font-medium">{q}</span>
          <span className="p3-faq-icon" aria-hidden="true">
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5">
              <path d="M8 2v12M2 8h12" stroke="var(--p3-primary)" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </span>
        </button>
      </h3>
      <div className="p3-faq-body" id={`${id}-a`} role="region" aria-labelledby={`${id}-q`}>
        <div inert={!open}>
          <p className="p3-body p3-muted px-5 pb-[22px] min-[810px]:px-6">{a}</p>
        </div>
      </div>
    </div>
  );
}
