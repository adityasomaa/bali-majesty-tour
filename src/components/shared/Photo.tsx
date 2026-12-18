import { img } from "@/content";
import { clsx } from "@/lib/clsx";

/**
 * A photograph from the current site, served as local WebP at two widths with
 * a blurred placeholder. `src` is the ORIGINAL balimajestytour.com URL (that
 * is how content refers to images); it is resolved through images.json.
 * The <img> fills its parent: size and crop come from the wrapper.
 */
export function Photo({
  src,
  alt,
  sizes = "100vw",
  priority = false,
  className,
  imgClassName,
}: {
  src: string | null | undefined;
  alt?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
}) {
  const i = img(src, alt);
  if (!i) return <span className={clsx("block bg-raised", className)} aria-hidden="true" />;
  return (
    <span
      className={clsx("relative block overflow-hidden", className)}
      style={{ backgroundImage: `url(${i.blur})`, backgroundSize: "cover", backgroundPosition: "center" }}
    >
      <img
        src={i.src}
        srcSet={i.srcSet}
        sizes={sizes}
        alt={i.alt}
        width={i.w}
        height={i.h}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
        className={clsx("absolute inset-0 h-full w-full object-cover", imgClassName)}
      />
    </span>
  );
}
