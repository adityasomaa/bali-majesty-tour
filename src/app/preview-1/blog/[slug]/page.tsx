import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Photo } from "@/components/shared/Photo";
import { getPost, posts } from "@/content";
import { Btn, SectionHead, u } from "@/previews/p1/ui";
import { Reveal } from "@/previews/p1/motion";
import { JournalCard } from "@/previews/p1/cards";
import { IconCalendar, IconClock, IconUsers, IconChevron } from "@/previews/p1/Icons";
import { TLink } from "@/components/shared/Transition";

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  return { title: p.title, description: p.excerpt.slice(0, 160) };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();
  const others = posts.filter((x) => x.slug !== p.slug);
  const words = p.body.join(" ").split(/\s+/).length;
  const date = new Date(`${p.date}T00:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

  return (
    <article>
      <header className="p1-bg-alt px-[var(--p1-side)] pb-12 pt-[88px] max-[767px]:pt-16">
        <div className="mx-auto flex max-w-[820px] flex-col items-center gap-5 text-center">
          <nav aria-label="Breadcrumb" className="p1-meta flex items-center gap-2">
            <TLink href={u("/")} className="hover:text-[var(--p1-ink)]">Home</TLink>
            <IconChevron size={12} />
            <TLink href={u("/blog")} className="hover:text-[var(--p1-ink)]">Blog</TLink>
          </nav>
          <span className="rounded-full bg-[var(--p1-gold-tint)] px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.08em] text-[var(--p1-gold-text)]">
            Destination guide
          </span>
          <h1 className="p1-h1">{p.title}</h1>
          <p className="p1-lead max-w-[680px]">{p.excerpt}</p>
          <ul className="p1-meta flex flex-wrap justify-center gap-x-6 gap-y-2">
            <li className="inline-flex items-center gap-1.5">
              <IconUsers size={15} className="text-[var(--p1-gold-text)]" /> Bali Majesty Tour
            </li>
            <li className="inline-flex items-center gap-1.5">
              <IconCalendar size={15} className="text-[var(--p1-gold-text)]" /> <time dateTime={p.date}>{date}</time>
            </li>
            <li className="inline-flex items-center gap-1.5">
              <IconClock size={15} className="text-[var(--p1-gold-text)]" /> {Math.max(1, Math.round(words / 220))} min read
            </li>
          </ul>
        </div>
      </header>

      {p.image && (
        <div className="bg-[linear-gradient(var(--p1-alt)_50%,#fff_50%)] px-[var(--p1-side)]">
          <Reveal y={50} className="mx-auto max-w-[1040px]">
            <div className="relative aspect-[1040/560] overflow-hidden rounded-[24px]">
              <Photo src={p.image} priority sizes="(min-width: 1120px) 1040px, 92vw" className="absolute! inset-0" />
            </div>
          </Reveal>
        </div>
      )}

      <div className="px-[var(--p1-side)] pb-24 pt-16 max-[767px]:pb-16 max-[767px]:pt-10">
        <div className="p1-prose mx-auto max-w-[720px]">
          {p.body.map((b, i) =>
            b.startsWith("## ") ? <h2 key={i}>{b.slice(3)}</h2> : <p key={i}>{b}</p>,
          )}
        </div>
        <div className="mx-auto max-w-[720px]">
          <div className="mt-12 flex flex-wrap items-center justify-between gap-5 rounded-[16px] bg-[var(--p1-ink)] px-6 py-5 text-white">
            <div>
              <p className="text-[18px] font-semibold">Inspired to go?</p>
              <p className="mt-1 text-[14px] text-white/70">Our drivers can take you there on a private day tour.</p>
            </div>
            <Btn href={u("/tours")}>Explore Tours</Btn>
          </div>
        </div>
      </div>

      {others.length > 0 && (
        <section className="p1-sec p1-bg-alt">
          <div className="p1-container">
            <Reveal>
              <SectionHead eyebrow="Keep reading" title="More Articles." />
            </Reveal>
            <div className="p1-grid-3 p1-gap">
              {others.slice(0, 3).map((o) => (
                <Reveal key={o.slug}>
                  <JournalCard post={o} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
