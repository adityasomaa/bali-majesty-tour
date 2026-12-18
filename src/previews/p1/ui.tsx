import type { ReactNode } from "react";
import { TLink } from "@/components/shared/Transition";
import { Photo } from "@/components/shared/Photo";
import { clsx } from "@/lib/clsx";
import { Reveal } from "./motion";
import { IconChevron } from "./Icons";

export const BASE = "/preview-1";
/** "/tours" -> "/preview-1/tours" (server components). */
export const u = (path: string) => (path === "/" ? BASE : `${BASE}${path}`);

type BtnVariant = "primary" | "dark" | "outline" | "outline-dark";

export function Btn({
  href,
  variant = "primary",
  size,
  block,
  className,
  children,
  external,
}: {
  href: string;
  variant?: BtnVariant;
  size?: "sm";
  block?: boolean;
  className?: string;
  children: ReactNode;
  external?: boolean;
}) {
  const cls = clsx("p1-btn", `p1-btn--${variant}`, size === "sm" && "p1-btn--sm", block && "p1-btn--block", className);
  if (external)
    return (
      <a href={href} target="_blank" rel="noopener" className={cls}>
        {children}
      </a>
    );
  return (
    <TLink href={href} className={cls}>
      {children}
    </TLink>
  );
}

export function SectionHead({
  eyebrow,
  title,
  lead,
  center,
  as: H = "h2",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  center?: boolean;
  as?: "h1" | "h2";
  className?: string;
}) {
  return (
    <div className={clsx("p1-head", center && "p1-head--center", className)}>
      {eyebrow && <p className="p1-eyebrow">{eyebrow}</p>}
      <H className="p1-h2">{title}</H>
      {lead && <p className="p1-lead">{lead}</p>}
    </div>
  );
}

/** Template "Header Row": header left, a button bottom-right. */
export function HeadRow({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <Reveal className="p1-head-row">
      {children}
      {action && <div className="shrink-0">{action}</div>}
    </Reveal>
  );
}

export type Crumb = { label: string; href?: string };

/** Inner-page hero: photo, black gradient, breadcrumb pill, eyebrow, H1, lead. */
export function InnerHero({
  image,
  crumbs,
  eyebrow,
  title,
  lead,
  size,
  children,
}: {
  image: string | null | undefined;
  crumbs: Crumb[];
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  size?: "tall" | "legal";
  children?: ReactNode;
}) {
  return (
    <section className={clsx("p1-ihero", size && `p1-ihero--${size}`)}>
      <Photo src={image} priority sizes="100vw" className="absolute! inset-0 -z-10" />
      <div className="p1-ihero__overlay absolute inset-0 -z-10" aria-hidden="true" />
      <div className="p1-container">
        <div className="flex max-w-[720px] flex-col items-start gap-5">
          <nav aria-label="Breadcrumb">
            <ol className="p1-crumb">
              <li>
                <TLink href={BASE}>Home</TLink>
              </li>
              {crumbs.map((c) => (
                <li key={c.label} className="flex items-center gap-2">
                  <IconChevron size={12} />
                  {c.href ? <TLink href={c.href}>{c.label}</TLink> : <span aria-current="page">{c.label}</span>}
                </li>
              ))}
            </ol>
          </nav>
          {eyebrow && <p className="p1-eyebrow p1-eyebrow--light">{eyebrow}</p>}
          <h1 className="p1-h1">{title}</h1>
          {lead && <p className="max-w-[620px] text-[16px] leading-[1.65] tracking-[-0.02em] text-white/80">{lead}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}

/** CTA Card: photo + black gradient, copy left, primary button right. */
export function CtaCard({
  image,
  title,
  text,
  label,
  href,
  external,
}: {
  image: string;
  title: ReactNode;
  text: ReactNode;
  label: string;
  href: string;
  external?: boolean;
}) {
  return (
    <Reveal y={50} className="p1-cta">
      <Photo src={image} sizes="(min-width: 1200px) 1200px, 100vw" className="absolute! inset-0 -z-10" />
      <div className="p1-cta__overlay absolute inset-0 -z-10" aria-hidden="true" />
      <div className="max-w-[560px]">
        <h2 className="p1-h2">{title}</h2>
        <p className="mt-4 text-[16px] leading-[1.6] text-white/75">{text}</p>
      </div>
      <Btn href={href} external={external}>
        {label}
      </Btn>
    </Reveal>
  );
}

/** A white section with a CTA card in it (the template's closing band). */
export function CtaSection(props: Parameters<typeof CtaCard>[0] & { alt?: boolean; tight?: boolean }) {
  const { alt, tight, ...card } = props;
  return (
    <section className={clsx(alt && "p1-bg-alt", tight ? "pb-[var(--p1-pad)]" : "p1-sec")}>
      <div className="p1-container">
        <CtaCard {...card} />
      </div>
    </section>
  );
}

export function Stars({ n = 5, className }: { n?: number; className?: string }) {
  return (
    <span className={clsx("flex gap-[3px] text-[var(--p1-gold)]", className)} role="img" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: n }, (_, i) => (
        <svg key={i} width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="currentColor" d="m12 2.8 2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8L12 2.8Z" />
        </svg>
      ))}
    </span>
  );
}
