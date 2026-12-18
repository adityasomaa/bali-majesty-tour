import type { ReactNode } from "react";
import { Photo } from "@/components/shared/Photo";
import { Stage } from "./motion";
import { SidePara, SplitHeading } from "./ui";

/** Inner-page hero: eyebrow + indented H1 + side para, then a wide banner that zooms out on load. */
export function PageHero({
  eyebrow,
  title,
  text,
  image,
  ratio = "aspect-[1368/500]",
  children,
}: {
  eyebrow: string;
  title: string;
  text?: ReactNode;
  image?: string | null;
  ratio?: string;
  children?: ReactNode;
}) {
  return (
    <section className="p2-wrap pt-[var(--p2-pad-y)]">
      <SplitHeading as="h1" eyebrow={eyebrow} title={title} long={title.length > 26} side={text ? <SidePara>{text}</SidePara> : undefined} />
      {image && (
        <Stage className={`relative mt-16 overflow-hidden rounded-[24px] bg-[#fafafa] max-md:mt-8 max-md:aspect-[350/240] ${ratio}`}>
          <Photo src={image} priority sizes="100vw" className="p2-hero-img h-full w-full" />
        </Stage>
      )}
      {children}
    </section>
  );
}
