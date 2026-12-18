"use client";

import { usePathname } from "next/navigation";
import { TLink } from "@/components/shared/Transition";
import { useHref } from "@/components/shared/PreviewBase";
import { useMobileMenu } from "@/components/shared/useMobileMenu";
import { contactNav, mainNav } from "@/content/nav";
import { business } from "@/content/site";
import { IconClock, IconMail, IconPhone } from "./Icons";

const links = [...mainNav, contactNav];

export function Header() {
  const href = useHref();
  const pathname = usePathname();
  const { menuOpen, setMenuOpen, panelRef, toggleRef } = useMobileMenu();

  // "Tours" stays active on tour pages, but not on the Nusa Penida category,
  // which has its own menu item.
  const isActive = (path: string) => {
    const full = href(path);
    if (path === "/tours") return pathname.startsWith(full) && !pathname.startsWith(href("/tours/category/nusa-penida"));
    return pathname === full || pathname.startsWith(`${full}/`);
  };

  return (
    <header className="p1-header">
      <div className="p1-topbar hidden min-[1200px]:block">
        <div className="flex h-full items-center justify-between px-10">
          <div className="flex items-center gap-6">
            <a href={`mailto:${business.email}`} className="inline-flex items-center gap-2">
              <IconMail size={14} />
              {business.email}
            </a>
            <a href={business.phoneHref} className="inline-flex items-center gap-2">
              <IconPhone size={14} />
              {business.phone}
            </a>
          </div>
          <p className="inline-flex items-center gap-2">
            <IconClock size={14} />
            {business.hours}
          </p>
        </div>
      </div>

      <div className="p1-nav">
        <div className="flex h-full items-center justify-between gap-6 px-10 max-[1199px]:px-8 max-[767px]:px-5">
          <TLink href={href("/")} className="shrink-0" aria-label={`${business.name}, home`}>
            <img src="/brand/logo-black.png" alt="" width={1436} height={428} className="h-[42px] w-auto max-[767px]:h-[38px]" />
          </TLink>

          <nav aria-label="Main" className="hidden min-[1200px]:block">
            <ul className="flex items-center gap-[34px]">
              {links.map((l) => (
                <li key={l.path}>
                  <TLink href={href(l.path)} className="p1-navlink" aria-current={isActive(l.path) ? "page" : undefined}>
                    {l.label}
                  </TLink>
                </li>
              ))}
            </ul>
          </nav>

          <TLink href={href("/contact")} className="p1-btn p1-btn--primary hidden min-[1200px]:inline-flex">
            Plan Your Trip
          </TLink>

          <button
            ref={toggleRef}
            type="button"
            className="p1-menu-btn min-[1200px]:hidden"
            aria-expanded={menuOpen}
            aria-controls="p1-mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className="p1-burger" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>

        <div
          id="p1-mobile-menu"
          ref={panelRef}
          className="p1-mpanel min-[1200px]:hidden"
          data-open={menuOpen ? "true" : "false"}
          inert={!menuOpen}
        >
          <div>
            <nav aria-label="Mobile" className="px-8 pb-7 max-[767px]:px-5">
              <ul className="pt-1">
                {[{ label: "Home", path: "/" }, ...links].map((l) => (
                  <li key={l.path}>
                    <TLink
                      href={href(l.path)}
                      className="p1-mlink"
                      aria-current={(l.path === "/" ? pathname === href("/") : isActive(l.path)) ? "page" : undefined}
                    >
                      {l.label}
                    </TLink>
                  </li>
                ))}
              </ul>
              <TLink href={href("/contact")} className="p1-btn p1-btn--primary p1-btn--block mt-3">
                Plan Your Trip
              </TLink>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
