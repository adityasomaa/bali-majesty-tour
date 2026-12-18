import type { ReactNode } from "react";
import { TLink } from "@/components/shared/Transition";
import { clsx } from "@/lib/clsx";

export type BtnVariant = "primary" | "gold" | "glass" | "outline";

/** Every button in the template: a pill with a trailing dot that grows on hover. */
export function Btn({
  href,
  variant = "primary",
  children,
  className,
  external,
  onClick,
  type,
}: {
  href?: string;
  variant?: BtnVariant;
  children: ReactNode;
  className?: string;
  external?: boolean;
  onClick?: () => void;
  type?: "button" | "submit";
}) {
  const cls = clsx("p3-btn", `p3-btn--${variant}`, className);
  const inner = (
    <>
      <span>{children}</span>
      <span className="p3-dot" aria-hidden="true" />
    </>
  );
  if (!href) {
    return (
      <button type={type ?? "button"} className={cls} onClick={onClick}>
        {inner}
      </button>
    );
  }
  if (external) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {inner}
      </a>
    );
  }
  return (
    <TLink href={href} className={cls}>
      {inner}
    </TLink>
  );
}

export function Eyebrow({
  children,
  tone = "light",
  className,
}: {
  children: ReactNode;
  tone?: "light" | "glass" | "dark";
  className?: string;
}) {
  return (
    <span className={clsx("p3-pill p3-eye", tone === "glass" && "p3-pill--glass", tone === "dark" && "p3-pill--dark", className)}>
      <span className="p3-dot" aria-hidden="true" />
      {children}
    </span>
  );
}

/** Eyebrow pill → h2 → paragraph. */
export function SectionHead({
  eyebrow,
  title,
  text,
  left,
  dark,
  as: H = "h2",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  text?: ReactNode;
  left?: boolean;
  dark?: boolean;
  as?: "h1" | "h2";
  className?: string;
}) {
  return (
    <div className={clsx("p3-head", left && "p3-head--left", className)}>
      {eyebrow && <Eyebrow tone={dark ? "glass" : "light"}>{eyebrow}</Eyebrow>}
      <H className="p3-h2">{title}</H>
      {text && <p className={clsx("p3-lg", dark ? "text-white/80" : "p3-muted")}>{text}</p>}
    </div>
  );
}

export function Check() {
  return (
    <svg viewBox="0 0 16 16" className="mt-1 h-4 w-4 flex-none" aria-hidden="true">
      <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Cross() {
  return (
    <svg viewBox="0 0 16 16" className="mt-1 h-4 w-4 flex-none" aria-hidden="true">
      <path d="M4.5 4.5l7 7M11.5 4.5l-7 7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
