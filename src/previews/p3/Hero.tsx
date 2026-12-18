import type { CSSProperties, ReactNode } from "react";
import { Photo } from "@/components/shared/Photo";
import { Appear } from "./Appear";
import { Eyebrow } from "./ui";

const d = (s: number) => ({ "--ap": `${s}s` }) as CSSProperties;

/** Inner-page hero: 640 tall, content bottom-aligned and centred. */
export function PageHero({ image, eyebrow, title, text }: { image: string | null; eyebrow: string; title: ReactNode; text?: ReactNode }) {
  return (
    <section className="p3-hero p3-hero--page">
      <Photo src={image} priority className="p3-hero__img" sizes="100vw" alt="" />
      <Appear className="mx-auto flex w-full max-w-[860px] flex-col items-center gap-[22px] text-center">
        <div className="p3-ap" style={d(0.1)}>
          <Eyebrow tone="glass">{eyebrow}</Eyebrow>
        </div>
        <h1 className="p3-h1 p3-ap" style={d(0.2)}>
          {title}
        </h1>
        {text && (
          <p className="p3-lg p3-onphoto p3-ap max-w-[680px]" style={d(0.35)}>
            {text}
          </p>
        )}
      </Appear>
    </section>
  );
}

/** Detail hero: 738 tall, content bottom-left in the 1200 container. */
export function DetailHero({
  image,
  chip,
  title,
  text,
  children,
}: {
  image: string | null;
  chip: string;
  title: ReactNode;
  text?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="p3-hero p3-hero--detail">
      <Photo src={image} priority className="p3-hero__img" sizes="100vw" alt="" />
      <Appear className="p3-wrap flex flex-col items-start gap-[22px]">
        <div className="p3-ap" style={d(0.1)}>
          <Eyebrow tone="glass">{chip}</Eyebrow>
        </div>
        <h1 className="p3-h1 p3-ap max-w-[820px]" style={d(0.2)}>
          {title}
        </h1>
        {text && (
          <p className="p3-lg p3-onphoto p3-ap max-w-[620px]" style={d(0.3)}>
            {text}
          </p>
        )}
        {children && (
          <div className="p3-ap" style={d(0.4)}>
            {children}
          </div>
        )}
      </Appear>
    </section>
  );
}

/** Article header (journal detail / legal): light ground, no photo. */
export function ArticleHead({ meta, title, text }: { meta?: ReactNode; title: ReactNode; text?: ReactNode }) {
  return (
    <section className="p3-alt px-5 pb-12 pt-[150px] min-[810px]:px-8 min-[810px]:pb-14 min-[810px]:pt-[180px] min-[1200px]:px-10">
      <Appear className="mx-auto flex max-w-[880px] flex-col items-center gap-[22px] text-center">
        {meta && (
          <div className="p3-ap p3-sm p3-muted flex flex-wrap items-center justify-center gap-3" style={d(0.1)}>
            {meta}
          </div>
        )}
        <h1 className="p3-h1 p3-ap" style={d(0.2)}>
          {title}
        </h1>
        {text && (
          <p className="p3-lg p3-muted p3-ap max-w-[640px]" style={d(0.3)}>
            {text}
          </p>
        )}
      </Appear>
    </section>
  );
}

export { d as apDelay };
