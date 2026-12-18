"use client";

import { useId, useState, type ReactNode } from "react";
import { useConsent } from "@/components/shared/ConsentProvider";
import { clsx } from "@/lib/clsx";
import { IconPlus } from "./Icons";

export function CookieSettingsButton({ className, children }: { className?: string; children?: ReactNode }) {
  const { reopen } = useConsent();
  return (
    <button type="button" onClick={reopen} className={className}>
      {children ?? "Cookie settings"}
    </button>
  );
}

/** Template FAQ accordion: one item open at a time, + rotates to x on gold. */
export function FaqList({
  items,
  className,
  itemClassName,
  headingLevel = 3,
}: {
  items: { q: string; a: ReactNode }[];
  className?: string;
  itemClassName?: string;
  headingLevel?: 3 | 4;
}) {
  const [open, setOpen] = useState<number | null>(null);
  const base = useId();
  const H = headingLevel === 4 ? "h4" : "h3";
  return (
    <div className={clsx("p1-faq", className)}>
      {items.map((it, i) => {
        const isOpen = open === i;
        const id = `${base}-${i}`;
        return (
          <div key={i} className={clsx("p1-faq-item", itemClassName)}>
            <H className="m-0">
              <button
                type="button"
                id={`${id}-q`}
                className="p1-faq-q"
                aria-expanded={isOpen}
                aria-controls={id}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span className="p1-h4">{it.q}</span>
                <span className="p1-faq-toggle" aria-hidden="true">
                  <IconPlus size={16} />
                </span>
              </button>
            </H>
            <div id={id} role="region" aria-labelledby={`${id}-q`} hidden={!isOpen} className="p1-faq-a">
              {it.a}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/** Shows the first `initial` items, then all of them on request. */
export function ShowMore({
  items,
  initial,
  label,
  className,
  buttonClassName = "p1-btn p1-btn--outline",
}: {
  items: ReactNode[];
  initial: number;
  label: string;
  className?: string;
  buttonClassName?: string;
}) {
  const [all, setAll] = useState(false);
  const list = all ? items : items.slice(0, initial);
  return (
    <>
      <div className={className}>{list}</div>
      {!all && items.length > initial && (
        <div className="mt-12 flex justify-center">
          <button type="button" className={buttonClassName} onClick={() => setAll(true)}>
            {label} ({items.length - initial} more)
          </button>
        </div>
      )}
    </>
  );
}
