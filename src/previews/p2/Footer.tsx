import { TLink } from "@/components/shared/Transition";
import { Photo } from "@/components/shared/Photo";
import { business } from "@/content";
import { footerNav } from "@/content/nav";
import { CookieLink } from "./CookieLink";
import { BASE, href } from "./ui";

const FOOTER_PHOTO = "https://balimajestytour.com/wp-content/uploads/2019/04/amanecer-batur.jpg";

const linkCls = "text-[20px] leading-[24px] text-white transition-opacity hover:opacity-70";

export function Footer() {
  const cols = [
    { label: "Tours", links: footerNav.tours },
    { label: "Company", links: footerNav.company },
  ];
  return (
    <footer>
      <div className="px-2">
        <div className="relative overflow-hidden rounded-[24px] bg-[#0a0a0a] text-white">
          <Photo src={FOOTER_PHOTO} alt="" sizes="100vw" className="!absolute inset-0" />
          <div className="absolute inset-0 bg-[#0a0a0a]/80" aria-hidden="true" />
          <div className="relative mx-auto flex max-w-[1520px] flex-col gap-14 px-5 pb-16 pt-20 md:px-10 lg:flex-row lg:justify-between lg:pb-24 lg:pt-[120px]">
            <div className="max-w-[420px]">
              <TLink href={BASE} aria-label="Bali Majesty Tour, home" className="inline-block">
                <img src="/brand/logo-white.png" alt="" width={1436} height={428} className="h-[52px] w-auto" />
              </TLink>
              <div className="mt-10 h-px w-[54px] bg-[#fafafa]/90" aria-hidden="true" />
              <p className="mt-12 max-w-[360px] text-[16px] leading-[1.3] tracking-[-0.03em] text-white">
                <span className="inline-block w-[42px]" aria-hidden="true" />
                Private tours, island trips and a driver of your own, from a licensed local team in Denpasar.
              </p>
              <ul className="mt-6 space-y-1 text-[14px] text-white/60">
                <li>
                  <a href={business.phoneHref} className="hover:text-white">
                    {business.phone}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${business.email}`} className="hover:text-white">
                    {business.email}
                  </a>
                </li>
              </ul>
            </div>

            <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-3 lg:w-[680px]">
              {cols.map((c) => (
                <div key={c.label}>
                  <p className="text-[14px] text-[#fafafa]/60">{c.label}</p>
                  <ul className="mt-3 space-y-2">
                    {c.links.map((l) => (
                      <li key={l.path}>
                        <TLink href={href(l.path)} className={linkCls}>
                          {l.label}
                        </TLink>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <div>
                <p className="text-[14px] text-[#fafafa]/60">Legal</p>
                <ul className="mt-3 space-y-2">
                  {footerNav.legal.map((l) => (
                    <li key={l.path}>
                      <TLink href={href(l.path)} className={linkCls}>
                        {l.label}
                      </TLink>
                    </li>
                  ))}
                  <li>
                    <CookieLink className={linkCls} />
                  </li>
                </ul>
                <p className="mt-10 text-[14px] text-[#fafafa]/60">Follow</p>
                <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
                  {business.social.map((s) => (
                    <li key={s.label}>
                      <a href={s.href} target="_blank" rel="noopener" className="text-[16px] text-white hover:opacity-70">
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </nav>
          </div>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1520px] flex-col gap-2 px-[var(--p2-pad-x)] py-8 text-[16px] tracking-[-0.03em] text-[#121212] lg:flex-row lg:items-center lg:justify-between">
        <p>© 2026 {business.name}. All rights reserved.</p>
        <p className="flex flex-wrap items-center gap-2 text-[#404040]">
          {business.legalName}
          <span className="size-1 rounded-full bg-[#a6a6a6]" aria-hidden="true" />
          Licence {business.license}
        </p>
      </div>
    </footer>
  );
}
