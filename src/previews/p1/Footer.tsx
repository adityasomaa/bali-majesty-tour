import { TLink } from "@/components/shared/Transition";
import { footerNav } from "@/content/nav";
import { business } from "@/content/site";
import { u } from "./ui";
import { Reveal } from "./motion";
import { CookieSettingsButton } from "./client";
import { IconMail, IconPhone, IconPin, SocialIcon } from "./Icons";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="p1-footer">
      <Reveal className="p1-container">
        <div className="p1-footer-grid">
          <div>
            <TLink href={u("/")} aria-label={`${business.name}, home`} className="inline-block">
              <img src="/brand/logo-white.png" alt="" width={1436} height={428} className="h-[46px] w-auto" loading="lazy" />
            </TLink>
            <p className="mt-6 text-[15px] leading-[1.6] text-white/70">
              Private Bali tours, honeymoon packages, Nusa Penida trips and car hire with an English-speaking driver.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {business.social.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener" aria-label={s.label} className="p1-social">
                    <SocialIcon label={s.label} size={17} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="p1-fhead">Tours</h2>
            <ul className="mt-6 flex flex-col gap-3.5">
              {footerNav.tours.map((l) => (
                <li key={l.path}>
                  <TLink href={u(l.path)} className="p1-flink">
                    {l.label}
                  </TLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="p1-fhead">Explore</h2>
            <ul className="mt-6 flex flex-col gap-3.5">
              {footerNav.company.map((l) => (
                <li key={l.path}>
                  <TLink href={u(l.path)} className="p1-flink">
                    {l.label}
                  </TLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="p1-fhead">Contact</h2>
            <ul className="mt-6 flex flex-col gap-4">
              <li>
                <a href={business.mapsUrl} target="_blank" rel="noopener" className="p1-flink flex gap-3">
                  <IconPin size={18} className="mt-0.5 shrink-0 text-[var(--p1-gold)]" />
                  <span>
                    {business.address.street}, {business.address.area}, {business.address.region}
                  </span>
                </a>
              </li>
              <li>
                <a href={`mailto:${business.email}`} className="p1-flink flex gap-3">
                  <IconMail size={18} className="mt-0.5 shrink-0 text-[var(--p1-gold)]" />
                  <span className="break-all">{business.email}</span>
                </a>
              </li>
              <li>
                <a href={business.phoneHref} className="p1-flink flex gap-3">
                  <IconPhone size={18} className="mt-0.5 shrink-0 text-[var(--p1-gold)]" />
                  <span>{business.phone} (WhatsApp)</span>
                </a>
              </li>
              <li className="pl-[30px] text-[13px] leading-[1.5] text-white/55">Licence {business.license}</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-white/10 py-7 max-[767px]:flex-col max-[767px]:items-start">
          <p className="text-[14px] font-medium text-white/55">
            © {year} {business.legalName}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {footerNav.legal.map((l) => (
              <li key={l.path}>
                <TLink href={u(l.path)} className="p1-flink text-[14px]">
                  {l.label}
                </TLink>
              </li>
            ))}
            <li>
              <CookieSettingsButton className="p1-flink text-[14px]" />
            </li>
          </ul>
        </div>
      </Reveal>
    </footer>
  );
}
