import { Photo } from "@/components/shared/Photo";
import { Appear } from "@/previews/p3/Appear";
import { BASE, PHOTO } from "@/previews/p3/data";
import { apDelay as d } from "@/previews/p3/Hero";
import { Btn, Eyebrow } from "@/previews/p3/ui";
import { business } from "@/content";

export default function NotFound() {
  return (
    <section className="p3-hero p3-hero--404">
      <Photo src={PHOTO.batur} className="p3-hero__img" sizes="100vw" alt="" />
      <Appear className="mx-auto flex max-w-[760px] flex-col items-center gap-5 text-center">
        <div className="p3-ap" style={d(0.1)}>
          <Eyebrow tone="glass">Error 404</Eyebrow>
        </div>
        <p className="p3-404 p3-ap" style={d(0.2)} aria-hidden="true">
          404
        </p>
        <h1 className="p3-h2 p3-ap" style={d(0.3)}>
          This Path Doesn&apos;t Lead Anywhere — Yet.
        </h1>
        <p className="p3-lg p3-onphoto p3-ap" style={d(0.4)}>
          The page you were looking for has moved or never existed. Head back home, or browse our tours and find somewhere far more
          worth getting lost in.
        </p>
        <div className="p3-ap flex flex-wrap justify-center gap-3" style={d(0.5)}>
          <Btn href={BASE} variant="gold">
            Back to Homepage
          </Btn>
          <Btn href={`${BASE}/tours`} variant="glass">
            Explore Our Tours
          </Btn>
        </div>
        <p className="p3-sm p3-ap text-white/70" style={d(0.6)}>
          Need help? WhatsApp us on {business.phone}.
        </p>
      </Appear>
    </section>
  );
}
