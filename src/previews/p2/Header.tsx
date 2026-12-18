"use client";

import { usePathname } from "next/navigation";
import type { CSSProperties } from "react";
import { TLink } from "@/components/shared/Transition";
import { useMobileMenu } from "@/components/shared/useMobileMenu";
import { mainNav, contactNav } from "@/content/nav";
import { BASE, Icon, href } from "./ui";

const links = [...mainNav, { label: "Gallery", path: "/gallery" }, contactNav];
const menuLinks = [{ label: "Home", path: "/" }, ...mainNav, { label: "Gallery", path: "/gallery" }, contactNav];

function Logo() {
  return (
    <TLink href={BASE} aria-label="Bali Majesty Tour, home" className="block shrink-0">
      <img src="/brand/logo-black.png" alt="" width={1436} height={428} className="h-[30px] w-auto" />
    </TLink>
  );
}

export function Header() {
  const pathname = usePathname();
  const { menuOpen, setMenuOpen, panelRef, toggleRef } = useMobileMenu();
  const isActive = (p: string) => {
    const full = href(p);
    if (p === "/tours") return pathname === full || (pathname.startsWith(`${full}/`) && !pathname.includes("/category/nusa-penida"));
    return pathname === full || pathname.startsWith(`${full}/`);
  };

  return (
    <>
      <header className="relative z-[5] bg-white/95">
        <div className="mx-auto flex h-[66px] max-w-[1520px] items-center justify-between gap-6 px-[var(--p2-pad-x)] max-lg:h-[61px]">
          <div className="flex-1">
            <Logo />
          </div>
          <p className="hidden shrink-0 text-[16px] tracking-[-0.03em] md:block">
            <span className="text-[#404040]">Based in:</span> <span className="font-normal text-[#121212]">Denpasar, Bali</span>
          </p>
          <nav aria-label="Main" className="flex flex-1 justify-end">
            <ul className="hidden items-center gap-5 min-[1200px]:flex">
              {links.map((l) => (
                <li key={l.path}>
                  <TLink
                    href={href(l.path)}
                    aria-current={isActive(l.path) ? "page" : undefined}
                    className="p2-nav-link text-[16px] font-normal tracking-[-0.03em] text-[#121212]"
                  >
                    {l.label}
                  </TLink>
                </li>
              ))}
            </ul>
            <button
              ref={toggleRef}
              type="button"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="p2-menu"
              onClick={() => setMenuOpen(true)}
              className="p2-burger grid h-10 w-[34px] content-center gap-[5px] min-[1200px]:hidden"
            >
              <span className="w-6" />
              <span className="w-[34px]" />
              <span className="w-6" />
            </button>
          </nav>
        </div>
      </header>

      <div
        ref={panelRef}
        id="p2-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        data-open={menuOpen ? "true" : "false"}
        inert={!menuOpen}
        className="p2-menu z-mobile-menu fixed inset-0 overflow-y-auto bg-[#fafafa]"
      >
        <div className="flex h-[61px] items-center justify-between px-[var(--p2-pad-x)]">
          <Logo />
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => {
              setMenuOpen(false);
              toggleRef.current?.focus();
            }}
            className="grid size-10 place-items-center text-[#121212]"
          >
            <Icon name="close" className="size-7" />
          </button>
        </div>
        <nav aria-label="Mobile">
          <ul className="flex flex-col items-center gap-7 pb-16 pt-6">
            {menuLinks.map((l, i) => (
              <li key={l.path} style={{ "--i": i } as CSSProperties}>
                <TLink
                  href={href(l.path)}
                  aria-current={pathname === href(l.path) ? "page" : undefined}
                  className="text-[22px] tracking-[-0.03em] text-[#121212] aria-[current=page]:underline aria-[current=page]:decoration-gold aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8"
                >
                  {l.label}
                </TLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
}
