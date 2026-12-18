import type { ReactNode } from "react";
import { TLink } from "@/components/shared/Transition";
import { Photo } from "@/components/shared/Photo";
import { getCategory, type Post, type Tour } from "@/content";
import { clsx } from "@/lib/clsx";
import { u, Stars } from "./ui";
import { IconClock, IconGlobe, IconQuote } from "./Icons";

/* ------------------------------------------------------------ tour helpers */

export function tourPlace(t: Tour): string {
  if (t.destinations.includes("Nusa Lembongan")) return "Nusa Lembongan";
  if (t.categories.includes("nusa-penida") || t.destinations.includes("Nusa Penida")) return "Nusa Penida";
  return "Bali";
}

/** The duration the site gives, or the day count of a multi-day itinerary. */
export function tourDuration(t: Tour): string | null {
  if (t.duration) return t.duration.replace(/\s*\(.*\)$/, "").replace(/\bHours\b/, "hours");
  const multi = t.categories.some((c) => c === "bali-tour-packages" || c === "multi-day" || c === "honeymoon");
  const days = t.itinerary.length;
  if (multi && days > 1) return `${days} days / ${days - 1} night${days - 1 === 1 ? "" : "s"}`;
  return null;
}

export function priceParts(t: Tour): { amount: string; unit: string | null } {
  if (t.price.amount == null) return { amount: "On request", unit: null };
  return { amount: `IDR ${t.price.amount.toLocaleString("en-US")}`, unit: t.price.unit ? `/ ${t.price.unit.replace(/^per /, "")}` : null };
}

/* ------------------------------------------------------------ tour card */

export function TourCard({ tour, headingLevel = 3 }: { tour: Tour; headingLevel?: 2 | 3 }) {
  const cat = getCategory(tour.categories[0] ?? "day-tours");
  const dur = tourDuration(tour);
  const price = priceParts(tour);
  const H = headingLevel === 2 ? "h2" : "h3";
  const href = u(`/tours/${tour.slug}`);
  return (
    <article className="p1-card relative flex h-full flex-col p-[10px]">
      <div className="relative aspect-[361/250] overflow-hidden rounded-[16px]">
        <Photo src={tour.image ?? tour.gallery[0]} sizes="(min-width: 1200px) 361px, (min-width: 768px) 45vw, 92vw" className="absolute! inset-0" />
        {cat && <span className="p1-chip absolute left-3 top-3">{cat.title}</span>}
      </div>
      <div className="flex flex-1 flex-col px-3 pb-2 pt-[18px]">
        <p className="p1-meta flex flex-wrap items-center gap-x-[18px] gap-y-1">
          <span className="inline-flex items-center gap-1.5">
            <IconGlobe size={15} className="text-[var(--p1-gold-text)]" />
            {tourPlace(tour)}
          </span>
          {dur && (
            <span className="inline-flex items-center gap-1.5">
              <IconClock size={15} className="text-[var(--p1-gold-text)]" />
              {dur}
            </span>
          )}
        </p>
        <H className="p1-h3-card p1-card-title p1-clamp-2 mt-2.5">
          <TLink href={href} className="after:absolute after:inset-0 after:content-['']">
            {tour.title}
          </TLink>
        </H>
        <p className="p1-body p1-clamp-2 mt-2">{tour.summary}</p>
        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between gap-3 border-t border-[var(--p1-line)] pt-4">
            <div className="min-w-0">
              <p className="p1-meta">From</p>
              <p className="mt-1 flex flex-wrap items-baseline gap-x-1">
                <span className="text-[20px] font-extrabold leading-none tracking-[-0.02em] text-[var(--p1-ink)]">{price.amount}</span>
                {price.unit && <span className="p1-meta">{price.unit}</span>}
              </p>
            </div>
            <span className="p1-btn p1-btn--primary p1-btn--sm relative z-[1] shrink-0" aria-hidden="true">
              View Tour
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------ image cards */

export function DestinationCard({
  title,
  pill,
  text,
  image,
  href,
  cta = "Explore Destination",
  className,
}: {
  title: string;
  pill?: string;
  text?: string;
  image: string | null | undefined;
  href: string;
  cta?: string;
  className?: string;
}) {
  return (
    <TLink href={href} className={clsx("p1-imgcard p1-grow flex aspect-[381/460] flex-col justify-between p-5", className)}>
      <Photo src={image} sizes="(min-width: 1200px) 381px, (min-width: 768px) 45vw, 92vw" className="absolute! inset-0 -z-10" />
      <span className="p1-shade absolute inset-0 -z-10" aria-hidden="true" />
      <span>{pill && <span className="p1-pill-glass">{pill}</span>}</span>
      <span className="flex flex-col gap-2.5">
        <span className="block text-[28px] font-bold leading-[1.2] tracking-[-0.02em]">{title}</span>
        {text && <span className="p1-small p1-clamp-2 block text-white/80">{text}</span>}
        <span className="p1-linkcta p1-linkcta--light mt-2">{cta}</span>
      </span>
    </TLink>
  );
}

export function CategoryCard({ title, text, image, href }: { title: string; text: string; image: string | null | undefined; href: string }) {
  return (
    <TLink href={href} className="p1-imgcard p1-grow flex h-[380px] flex-col justify-end p-7 max-[767px]:h-[320px]">
      <Photo src={image} sizes="(min-width: 1200px) 224px, (min-width: 768px) 30vw, 92vw" className="absolute! inset-0 -z-10" />
      <span className="p1-shade absolute inset-0 -z-10" aria-hidden="true" />
      <span className="block text-[22px] font-bold leading-[1.3] tracking-[-0.01em] max-[1199px]:text-[21px] max-[767px]:text-[20px]">{title}</span>
      <span className="p1-small p1-clamp-3 mt-2 block text-white/80">{text}</span>
      <span className="p1-accent-bar mt-3.5" aria-hidden="true" />
    </TLink>
  );
}

/* ------------------------------------------------------------ journal card */

export function JournalCard({ post, headingLevel = 3 }: { post: Post; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  const words = post.body.join(" ").split(/\s+/).length;
  const mins = Math.max(1, Math.round(words / 220));
  const date = new Date(`${post.date}T00:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  return (
    <article className="p1-card p1-grow relative flex h-full flex-col p-[10px]">
      <div className="relative aspect-[361/230] overflow-hidden rounded-[16px]">
        <Photo src={post.image} sizes="(min-width: 1200px) 361px, (min-width: 768px) 45vw, 92vw" className="absolute! inset-0" />
      </div>
      <div className="flex flex-1 flex-col px-3 pb-4 pt-[18px]">
        <p className="flex items-center gap-2.5">
          <span className="text-[12px] font-bold uppercase tracking-[0.08em] text-[var(--p1-gold-text)]">{date}</span>
          <span className="size-1 rounded-full bg-[var(--p1-muted)]" aria-hidden="true" />
          <span className="p1-meta">{mins} min read</span>
        </p>
        <H className="p1-h3-card p1-card-title p1-clamp-2 mt-2.5">
          <TLink href={u(`/blog/${post.slug}`)} className="after:absolute after:inset-0 after:content-['']">
            {post.title}
          </TLink>
        </H>
        <p className="p1-body p1-clamp-2 mt-2">{post.excerpt}</p>
        <span className="p1-linkcta mt-4" aria-hidden="true">
          Read Article
        </span>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------ feature + review */

export function FeatureCard({ icon, title, text, className }: { icon: ReactNode; title: string; text: string; className?: string }) {
  return (
    <div className={clsx("p1-card h-full p-7", className)}>
      <span className="p1-icon-badge">{icon}</span>
      <h3 className="p1-h4 mt-5">{title}</h3>
      <p className="p1-body mt-2">{text}</p>
    </div>
  );
}

export function ReviewCard({
  name,
  meta,
  text,
  rating,
}: {
  name: string;
  meta?: string;
  text: string;
  rating?: number;
}) {
  const initials = name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return (
    <figure className="flex h-full flex-col rounded-[24px] bg-white p-8 text-[var(--p1-ink)] transition-shadow duration-300 hover:shadow-[0_30px_50px_-24px_rgba(0,0,0,0.35)] max-[767px]:p-6">
      <div className="flex items-center justify-between">
        {rating ? <Stars n={rating} /> : <span />}
        <span className="text-[var(--p1-gold)] opacity-70">
          <IconQuote />
        </span>
      </div>
      <blockquote className="mt-5 flex-1 text-[17px] font-medium leading-[1.65] tracking-[-0.02em]">
        <p className="p1-clamp-6">&ldquo;{text.replace(/\s+/g, " ").trim()}&rdquo;</p>
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-3 border-t border-[var(--p1-line)] pt-5">
        <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[var(--p1-ink)] text-[15px] font-bold text-[var(--p1-gold)]" aria-hidden="true">
          {initials}
        </span>
        <span>
          <span className="block text-[15px] font-semibold">{name}</span>
          {meta && <span className="p1-meta block">{meta}</span>}
        </span>
      </figcaption>
    </figure>
  );
}
