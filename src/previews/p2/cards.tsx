import type { ReactNode } from "react";
import { Photo } from "@/components/shared/Photo";
import { TLink } from "@/components/shared/Transition";
import { priceShort, type Post, type Tour } from "@/content";
import { clsx } from "@/lib/clsx";
import { DotArrow, href } from "./ui";
import { shortTitle } from "./data";

export function unitLabel(t: Tour): string {
  return t.price.unit ? `/ ${t.price.unit}` : "";
}

/** "IDR 750K / per person" with the template's three sizes. */
export function Price({ tour, onPhoto = false, className }: { tour: Tour; onPhoto?: boolean; className?: string }) {
  if (tour.price.amount == null) return <span className={clsx("text-[14px]", className)}>Price on request</span>;
  return (
    <span className={clsx("inline-flex items-baseline gap-1 font-normal", className)}>
      <span className="text-[14px]">{tour.price.table?.length ? "From IDR" : "IDR"}</span>
      <span className={clsx("text-[18px] leading-[23px]", onPhoto && "text-gold")}>{priceShort(tour)}</span>
      <span className="text-[14px]">{unitLabel(tour)}</span>
    </span>
  );
}

const shade = "absolute inset-0 bg-[linear-gradient(180deg,rgba(84,84,84,0)_16%,rgba(0,0,0,0.65)_100%)]";

/** Image tour card: arrow top-right, title + price bottom-left, zooms on hover. */
export function TourCard({
  tour,
  className,
  sizes = "(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 100vw",
}: {
  tour: Tour;
  className?: string;
  sizes?: string;
}) {
  return (
    <TLink
      href={href(`/tours/${tour.slug}`)}
      className={clsx(
        "p2-zoom-host relative isolate flex flex-col justify-between overflow-hidden rounded-[24px] bg-[#121212] p-6 text-white",
        className,
      )}
    >
      <span className="absolute inset-0 -z-10" aria-hidden="true">
        <Photo src={tour.image} sizes={sizes} className="p2-zoom h-full w-full" />
        <span className={shade} />
      </span>
      <DotArrow className="self-end" />
      <span className="block">
        <span className="line-clamp-2 block text-[20px] leading-[24px] tracking-[-0.04em] max-md:text-[22px] max-md:leading-[26px]">
          {shortTitle(tour)}
        </span>
        <Price tour={tour} onPhoto className="mt-1.5" />
      </span>
    </TLink>
  );
}

/** Photo card with a caption bottom-left and the white arrow bottom-right. */
export function ImageCard({
  src,
  to,
  title,
  text,
  className,
  sizes = "(min-width: 768px) 33vw, 100vw",
  external = false,
  blur = false,
}: {
  src: string | null | undefined;
  to: string;
  title: ReactNode;
  text?: string;
  className?: string;
  sizes?: string;
  external?: boolean;
  blur?: boolean;
}) {
  const body = (
    <>
      <span className="absolute inset-0 -z-10" aria-hidden="true">
        <Photo src={src} sizes={sizes} className="p2-zoom h-full w-full" />
        {blur ? <span className="p2-blur-strip" /> : <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0)_45%,rgba(0,0,0,0.55)_100%)]" />}
      </span>
      <span className="flex items-end justify-between gap-4">
        <span className="block max-w-[300px]">
          <span className="block text-[20px] leading-[24px] tracking-[-0.04em] max-md:text-[22px]">{title}</span>
          {text && <span className="mt-2 block text-[14px] leading-[1.3] text-white/85">{text}</span>}
        </span>
        <DotArrow />
      </span>
    </>
  );
  const cls = clsx(
    "p2-zoom-host relative isolate flex flex-col justify-end overflow-hidden rounded-[24px] bg-[#121212] p-6 text-white",
    className,
  );
  return external ? (
    <a href={to} target="_blank" rel="noopener" className={cls}>
      {body}
    </a>
  ) : (
    <TLink href={to} className={cls}>
      {body}
    </TLink>
  );
}

export function postDate(iso: string): string {
  const d = new Date(`${iso}T00:00:00`);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export function BlogCard({
  post,
  big = false,
  className,
  sizes = "(min-width: 768px) 50vw, 100vw",
}: {
  post: Post;
  big?: boolean;
  className?: string;
  sizes?: string;
}) {
  return (
    <TLink
      href={href(`/blog/${post.slug}`)}
      className={clsx("p2-zoom-host relative isolate flex flex-col justify-end overflow-hidden rounded-[24px] bg-[#121212] text-white", className)}
    >
      <span className="absolute inset-0 -z-10" aria-hidden="true">
        <Photo src={post.image} sizes={sizes} className="p2-zoom h-full w-full" />
      </span>
      <span className="block bg-[linear-gradient(rgba(10,10,10,0)_0%,rgba(10,10,10,0.95)_100%)] px-8 pb-7 pt-24 max-md:px-6">
        <span className="block text-[14px]">{postDate(post.date)}</span>
        <span
          className={clsx(
            "mt-2 block tracking-[-0.05em]",
            big ? "text-[40px] leading-[1.1] max-lg:text-[30px] max-md:text-[24px]" : "text-[26px] leading-[1.15] max-lg:text-[22px]",
          )}
        >
          {post.title}
        </span>
      </span>
    </TLink>
  );
}
