import { Photo } from "@/components/shared/Photo";
import { business } from "@/content/site";
import { AskForm, CookieLink, FooterLink } from "./FooterParts";
import { footerNav } from "@/content/nav";
import { BASE, PHOTO } from "./base";

/** "BALI MAJESTY" set in General Sans and stretched to the card width. */
function Wordmark() {
  return (
    <svg viewBox="0 0 1128 132" className="block h-auto w-full" role="img" aria-label="Bali Majesty">
      <text
        x="0"
        y="128"
        textLength="1128"
        lengthAdjust="spacingAndGlyphs"
        fill="var(--p3-word)"
        style={{ fontFamily: "var(--f-display)", fontWeight: 600, fontSize: 178, letterSpacing: "-0.02em" }}
      >
        BALI MAJESTY
      </text>
    </svg>
  );
}

function Col({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="min-w-[130px]">
      <h2 className="p3-eye text-white/50">{title}</h2>
      <ul className="mt-[14px] flex flex-col gap-[10px] text-[14px] leading-[1.55]">{children}</ul>
    </div>
  );
}

export function Footer() {
  const link = (label: string, path: string) => {
    const full = path === "/" ? BASE : BASE + path;
    return (
      <li key={path}>
        <FooterLink href={full}>{label}</FooterLink>
      </li>
    );
  };

  return (
    <footer className="p3-footer">
      <Photo src={PHOTO.footer} className="p3-footer__img" sizes="100vw" alt="" />
      <div className="mx-auto flex max-w-[1240px] flex-col gap-10 rounded-[24px] bg-[var(--p3-dark)] px-[22px] pb-6 pt-9 text-white min-[810px]:gap-14 min-[810px]:rounded-[28px] min-[810px]:px-14 min-[810px]:pb-8 min-[810px]:pt-14">
        <div className="flex flex-wrap justify-between gap-x-12 gap-y-10">
          <div className="w-full max-w-[400px]">
            <img src="/brand/logo-white.png" alt="Bali Majesty Tour" width={1436} height={428} className="h-10 w-auto" />
            <p className="p3-h4 mt-6 font-[family-name:var(--f-display)] font-medium">
              Questions about a tour? Ask us — we reply on WhatsApp, 24/7.
            </p>
            <AskForm />
          </div>

          <div className="flex flex-wrap gap-x-12 gap-y-8">
            <Col title="Tours">{footerNav.tours.map((l) => link(l.label, l.path))}</Col>
            <Col title="Company">
              {[...footerNav.company, { label: "Gallery", path: "/gallery" }, ...footerNav.legal].map((l) => link(l.label, l.path))}
              <li>
                <CookieLink />
              </li>
            </Col>
            <div className="min-w-[200px] max-w-[240px]">
              <h2 className="p3-eye text-white/50">Contact</h2>
              <ul className="mt-[14px] flex flex-col gap-[10px] text-[14px] leading-[1.55] text-white/70">
                <li>
                  <a href={`mailto:${business.email}`} className="p3-flink !text-white/70 hover:!text-white">
                    {business.email}
                  </a>
                </li>
                <li>
                  <a href={business.phoneHref} className="p3-flink !text-white/70 hover:!text-white">
                    {business.phone}
                  </a>
                </li>
                <li>
                  <a href={business.mapsUrl} target="_blank" rel="noopener noreferrer" className="p3-flink !text-white/70 hover:!text-white">
                    {business.address.street}, {business.address.area}, {business.address.region}
                  </a>
                </li>
                <li>{business.hours}</li>
              </ul>
            </div>
          </div>
        </div>

        <Wordmark />

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-[14px]">
          <p className="text-white/55">
            © {new Date().getFullYear()} {business.legalName}. Licence {business.license}.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {business.social.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="p3-flink">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
