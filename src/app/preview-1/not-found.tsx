import { Photo } from "@/components/shared/Photo";
import { Btn, u } from "@/previews/p1/ui";
import { Stage } from "@/previews/p1/motion";
import { pic } from "@/previews/p1/data";

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[760px] items-center px-[var(--p1-side)] py-24 text-center text-white max-[767px]:min-h-[640px]">
      <Photo src={pic("mount-batur-sunrise-trekking", 0)} sizes="100vw" className="absolute! inset-0 -z-10" />
      <span className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(14,14,14,0.8),rgba(14,14,14,0.92))]" aria-hidden="true" />
      <Stage className="mx-auto w-full max-w-[720px]">
        <div data-enter style={{ "--enter-delay": "0.1s" } as React.CSSProperties} className="flex flex-col items-center">
          <p className="text-[120px] font-extrabold leading-none tracking-[-0.05em] text-[var(--p1-gold)] max-[767px]:text-[96px]" aria-hidden="true">
            404
          </p>
          <h1 className="p1-h2 mt-6">This Page Took a Wrong Turn Somewhere.</h1>
          <p className="mt-5 max-w-[560px] text-[17px] leading-[1.65] text-white/80">
            The page you are looking for has moved or no longer exists. Head back home, or browse our tours instead.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Btn href={u("/")}>Back to Home</Btn>
            <Btn href={u("/tours")} variant="outline">
              Explore Tours
            </Btn>
          </div>
        </div>
      </Stage>
    </section>
  );
}
