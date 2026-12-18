import type { ReactNode } from "react";
import { Photo } from "@/components/shared/Photo";
import { TLink } from "@/components/shared/Transition";
import type { Post, Tour } from "@/content";
import { clsx } from "@/lib/clsx";
import { BASE, fmtDate, placeChip, priceChip, readTime, shortTitle, type Review } from "./data";

/** Villa card → tour photo card: dark, full-bleed photo, glass chips, title at the bottom. */
export function TourPhotoCard({ tour, h = 480, sizes }: { tour: Tour; h?: number; sizes?: string }) {
  return (
    <TLink
      href={`${BASE}/tours/${tour.slug}`}
      className="p3-photo"
      style={{ minHeight: h }}
    >
      <Photo src={tour.image} className="p3-photo__img" sizes={sizes ?? "(min-width:1200px) 384px, (min-width:810px) 50vw, 100vw"} alt="" />
      <div className="flex flex-wrap items-start justify-between gap-2">
        <span className="p3-pill p3-pill--glass p3-eye max-w-full">
          <span className="p3-dot" aria-hidden="true" />
          <span className="truncate">{placeChip(tour)}</span>
        </span>
      </div>
      <div className="flex flex-col gap-2 pt-24">
        <h3 className="p3-h3 text-white">{shortTitle(tour)}</h3>
        <p className="p3-sm p3-clamp2 text-white/80">{tour.summary}</p>
        <p className="p3-eye mt-1 flex items-center gap-2 text-white">
          {priceChip(tour)}
          <span className="text-white/40" aria-hidden="true">
            /
          </span>
          View tour
          <span className="p3-dot bg-[var(--p3-gold)]" aria-hidden="true" />
        </p>
      </div>
    </TLink>
  );
}

/** Activity card: light, 10px inset, numbered media, outline button. */
export function NumberCard({
  n,
  image,
  title,
  text,
  href,
  cta = "View Details",
  meta,
  headingLevel = 3,
}: {
  n: number;
  image: string | null;
  title: string;
  text: string;
  href: string;
  cta?: string;
  meta?: string;
  headingLevel?: 2 | 3;
}) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <article className="p3-card p3-card--pad h-full">
      <div className="p3-media aspect-[364/250]">
        <Photo src={image} className="p3-fill" sizes="(min-width:1200px) 364px, (min-width:810px) 50vw, 100vw" alt="" />
        <span className="p3-chip p3-eye absolute left-[14px] top-[14px] !tracking-normal">{String(n).padStart(2, "0")}</span>
        {meta && <span className="p3-pill p3-pill--glass p3-eye absolute right-[14px] top-[14px] !py-[5px]">{meta}</span>}
      </div>
      <div className="flex flex-1 flex-col items-start gap-3 px-3 pb-3 pt-5">
        <H className="p3-h3">{title}</H>
        <p className="p3-sm p3-muted p3-clamp3">{text}</p>
        <div className="mt-auto pt-2">
          <TLink href={href} className="p3-btn p3-btn--outline">
            <span>{cta}</span>
            <span className="p3-dot" aria-hidden="true" />
          </TLink>
        </div>
      </div>
    </article>
  );
}

export function TourNumberCard({ tour, n }: { tour: Tour; n: number }) {
  return (
    <NumberCard
      n={n}
      image={tour.image}
      title={shortTitle(tour)}
      text={tour.summary}
      href={`${BASE}/tours/${tour.slug}`}
      meta={priceChip(tour)}
    />
  );
}

/** Journal card. */
export function PostCard({ post }: { post: Post }) {
  return (
    <TLink href={`${BASE}/blog/${post.slug}`} className="p3-card p3-card--pad p3-journal p3-zoomer h-full">
      <div className="p3-media p3-zoom aspect-[364/240]">
        <Photo src={post.image} className="p3-fill" sizes="(min-width:1200px) 364px, (min-width:810px) 50vw, 100vw" alt="" />
      </div>
      <div className="flex flex-col gap-3 px-3 pb-[14px] pt-[18px]">
        <div className="p3-sm p3-muted flex flex-wrap items-center gap-3">
          <span className="p3-chip p3-eye !bg-[var(--p3-alt)] !text-[var(--p3-muted)]">Travel guide</span>
          <span>{readTime(post.body).replace(" read", "")}</span>
          <span>{fmtDate(post.date)}</span>
        </div>
        <h3 className="p3-h3 p3-clamp2">{post.title}</h3>
        <p className="p3-sm p3-muted p3-clamp3">{post.excerpt}</p>
      </div>
    </TLink>
  );
}

/** Feature / value card (light or dark), numbered with a dot. */
export function FeatureCard({
  n,
  title,
  text,
  dark,
  label,
}: {
  n?: number;
  title: string;
  text: ReactNode;
  dark?: boolean;
  label?: string;
}) {
  return (
    <div
      className={clsx(
        "flex h-full flex-col gap-10 rounded-[22px] border p-7",
        dark ? "border-white/8 bg-[var(--p3-dark2)] text-white" : "border-[var(--p3-hair)] bg-[var(--p3-card)]",
      )}
    >
      <div className={clsx("p3-eye flex items-center gap-2", dark ? "text-white/50" : "p3-muted")}>
        <span className="h-2 w-2 rounded-full bg-[var(--p3-gold)]" aria-hidden="true" />
        {label ?? String(n ?? 1).padStart(2, "0")}
      </div>
      <div className="mt-auto flex flex-col gap-2">
        <h3 className="p3-h4">{title}</h3>
        <div className={clsx("p3-sm", dark ? "text-white/70" : "p3-muted")}>{text}</div>
      </div>
    </div>
  );
}

/** Testimonial card. Only real reviews. */
export function StoryCard({ r }: { r: Review }) {
  return (
    <figure className="flex h-full flex-col gap-7 rounded-[22px] border border-[var(--p3-hair)] bg-[var(--p3-card)] p-6 min-[810px]:p-8">
      <svg viewBox="0 0 30 30" className="h-[30px] w-[30px]" aria-hidden="true">
        <path
          d="M4 22.5V16c0-5.2 2.6-8.6 7.4-10l.9 1.9C9.6 9 8.3 11 8.2 13.6H12V22.5H4Zm14 0V16c0-5.2 2.6-8.6 7.4-10l.9 1.9c-2.7 1.1-4 3.1-4.1 5.7H26V22.5h-8Z"
          fill="var(--p3-gold)"
        />
      </svg>
      <blockquote className="text-[16px] leading-[1.6] text-[var(--p3-ink)] min-[810px]:text-[18px]">“{r.text.trim()}”</blockquote>
      <figcaption className="mt-auto flex flex-col gap-1 border-t border-[var(--p3-hair2)] pt-5">
        <span className="p3-h4">{r.name}</span>
        {r.date && <span className="p3-sm p3-muted">{r.date}</span>}
        {r.tour && <span className="p3-eye p3-muted mt-1">Travelled on {r.tour}</span>}
      </figcaption>
    </figure>
  );
}

/** Gallery tile: photo, glass chip, title + caption. */
export function GalleryTile({
  image,
  chip,
  title,
  caption,
  href,
  className,
  sizes,
}: {
  image: string | null;
  chip: string;
  title: string;
  caption?: string;
  href?: string;
  className?: string;
  sizes?: string;
}) {
  const body = (
    <>
      <Photo src={image} className="p3-photo__img" sizes={sizes ?? "(min-width:1200px) 387px, (min-width:810px) 50vw, 100vw"} alt="" />
      <span className="p3-pill p3-pill--glass p3-eye self-start">
        <span className="p3-dot" aria-hidden="true" />
        {chip}
      </span>
      <span className="flex flex-col gap-1">
        <span className="p3-h4 font-[family-name:var(--f-display)] font-medium text-white">{title}</span>
        {caption && <span className="p3-sm text-white/80">{caption}</span>}
      </span>
    </>
  );
  const cls = clsx("p3-photo p3-photo--g !p-5", className);
  return href ? (
    <TLink href={href} className={cls}>
      {body}
    </TLink>
  ) : (
    <div className={cls}>{body}</div>
  );
}

export function StatTile({ value, label }: { value: string | number; label: string }) {
  return (
    <div className="flex flex-col gap-1.5 rounded-[18px] border border-[var(--p3-hair)] bg-[var(--p3-card)] p-[22px]">
      <span className="p3-h2">{value}</span>
      <span className="p3-sm p3-muted">{label}</span>
    </div>
  );
}

export function FactTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1.5 rounded-[18px] border border-[var(--p3-hair)] bg-[var(--p3-card)] px-[22px] py-5">
      <span className="p3-eye p3-muted">{label}</span>
      <span className="p3-h4 font-[family-name:var(--f-display)] font-medium">{value}</span>
    </div>
  );
}

export function InfoCard({
  label,
  value,
  note,
  href,
  external,
}: {
  label: string;
  value: string;
  note?: string;
  href?: string;
  external?: boolean;
}) {
  const inner = (
    <>
      <span className="p3-eye p3-muted flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-[var(--p3-gold)]" aria-hidden="true" />
        {label}
      </span>
      <span className="p3-h4 break-words font-[family-name:var(--f-display)] font-medium">{value}</span>
      {note && <span className="p3-sm p3-muted">{note}</span>}
    </>
  );
  const cls = "p3-lift flex h-full flex-col gap-3.5 rounded-[22px] border border-[var(--p3-hair)] bg-[var(--p3-card)] p-7";
  if (!href) return <div className={cls}>{inner}</div>;
  return (
    <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {inner}
    </a>
  );
}
