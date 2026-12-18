import { getLegal } from "@/content";
import { CookieLink } from "./CookieLink";
import { Rise } from "./motion";
import { PageHero } from "./PageHero";

export function LegalPage({ slug }: { slug: "terms" | "privacy" }) {
  const doc = getLegal(slug);
  return (
    <>
      <PageHero eyebrow="Legal" title={doc.title} text={`Last updated ${doc.updated}`} />
      <section aria-label={doc.title} className="p2-wrap py-[var(--p2-pad-y)]">
        <Rise className="p2-prose max-w-[760px] md:ml-16">
          <p>{doc.intro}</p>
          {doc.sections.map((s) => (
            <div key={s.heading}>
              <h2>{s.heading}</h2>
              {s.paragraphs.map((p) => (
                <p key={p.slice(0, 40)} className="mt-4">
                  {p}
                </p>
              ))}
              {s.items && (
                <ul className="mt-4">
                  {s.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
          {slug === "privacy" && (
            <div className="pt-6">
              <CookieLink className="rounded-full bg-[#121212] px-6 py-3 text-[16px] !text-white no-underline" />
            </div>
          )}
        </Rise>
      </section>
    </>
  );
}
