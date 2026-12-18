import type { ReactNode } from "react";
import type { LegalDoc } from "@/content";
import { InnerHero } from "./ui";
import { Reveal } from "./motion";

export function Legal({ doc, image, children }: { doc: LegalDoc; image: string | null; children?: ReactNode }) {
  const updated = new Date(`${doc.updated}T00:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  return (
    <>
      <InnerHero size="legal" image={image} crumbs={[{ label: doc.title }]} eyebrow={`Updated ${updated}`} title={doc.title} />
      <section className="p1-sec p1-bg-alt">
        <div className="p1-container">
          <Reveal className="mx-auto max-w-[860px] rounded-[24px] bg-white p-12 max-[1199px]:p-10 max-[767px]:p-6">
            <p className="text-[17px] leading-[1.75] text-[var(--p1-body)]">{doc.intro}</p>
            {doc.sections.map((s) => (
              <div key={s.heading} className="mt-10">
                <h2 className="p1-h3-22">{s.heading}</h2>
                {s.paragraphs.map((p, i) => (
                  <p key={i} className="mt-3 text-[16px] leading-[1.75] text-[var(--p1-body)]">
                    {p}
                  </p>
                ))}
                {s.items && (
                  <ul className="mt-4 flex flex-col gap-2.5">
                    {s.items.map((it, i) => (
                      <li key={i} className="flex gap-3 text-[16px] leading-[1.7] text-[var(--p1-body)]">
                        <span className="mt-[11px] size-1.5 shrink-0 rounded-full bg-[var(--p1-gold)]" aria-hidden="true" />
                        {it}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
            {children}
          </Reveal>
        </div>
      </section>
    </>
  );
}
