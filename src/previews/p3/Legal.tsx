import { Reveal } from "@/components/shared/Reveal";
import { getLegal } from "@/content";
import { fmtDate } from "./data";
import { ArticleHead } from "./Hero";
import { CookieButton } from "./CookieButton";

export function LegalPage({ slug }: { slug: "terms" | "privacy" }) {
  const doc = getLegal(slug);
  return (
    <>
      <ArticleHead
        meta={
          <>
            <span className="p3-chip p3-eye !bg-[var(--p3-card)]">Legal</span>
            <span>Last updated {/^\d{4}-\d{2}-\d{2}$/.test(doc.updated) ? fmtDate(doc.updated) : doc.updated}</span>
          </>
        }
        title={doc.title}
        text={doc.intro}
      />
      <section className="p3-alt px-5 pb-[72px] min-[810px]:px-8 min-[810px]:pb-24 min-[1200px]:px-10 min-[1200px]:pb-[120px]">
        <div className="mx-auto max-w-[720px] border-t border-[rgba(20,20,20,0.12)] pt-12 min-[810px]:pt-16">
          <div className="flex flex-col gap-10">
            {doc.sections.map((s) => (
              <Reveal y={40} key={s.heading} className="p3-article">
                <h2 className="p3-h3 !mt-0">{s.heading}</h2>
                {s.paragraphs.map((p) => (
                  <p key={p.slice(0, 40)}>{p}</p>
                ))}
                {s.items && (
                  <ul className="flex list-disc flex-col gap-2 pl-6 marker:text-[var(--p3-gold-d)]">
                    {s.items.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                )}
              </Reveal>
            ))}
            {slug === "privacy" && (
              <div className="flex flex-col items-start gap-4 rounded-[22px] border border-[var(--p3-hair)] bg-[var(--p3-card)] p-7">
                <h2 className="p3-h4">Your cookie choice</h2>
                <p className="p3-sm p3-muted">Change whether this site may remember your enquiry draft in this browser.</p>
                <CookieButton />
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
