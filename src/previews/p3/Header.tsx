"use client";

import { usePathname } from "next/navigation";
import { TLink } from "@/components/shared/Transition";
import { useMobileMenu } from "@/components/shared/useMobileMenu";
import { contactNav, mainNav } from "@/content/nav";
import { clsx } from "@/lib/clsx";
import { BASE } from "./base";

export const NAV = [...mainNav, { label: "Gallery", path: "/gallery" }, contactNav] as const;

function useActive() {
  const pathname = usePathname() ?? "";
  // Longest nav path that prefixes the current URL wins (Nusa Penida beats Tours).
  let best = "";
  for (const n of NAV) {
    const full = BASE + n.path;
    if ((pathname === full || pathname.startsWith(full + "/")) && full.length > best.length) best = full;
  }
  return best;
}

function Logo() {
  return (
    <TLink href={BASE} className="flex flex-none items-center" aria-label="Bali Majesty Tour — home">
      <img src="/brand/logo-white.png" alt="Bali Majesty Tour" width={1436} height={428} className="h-[34px] w-auto" />
    </TLink>
  );
}

function CTA({ className }: { className?: string }) {
  return (
    <TLink href={`${BASE}/contact`} className={clsx("p3-btn p3-btn--gold", className)}>
      <span>Book Your Tour</span>
      <span className="p3-dot" aria-hidden="true" />
    </TLink>
  );
}

export function Header() {
  const active = useActive();
  const { menuOpen, setMenuOpen, panelRef, toggleRef } = useMobileMenu();

  return (
    <>
      {menuOpen && (
        <button
          type="button"
          aria-label="Close menu"
          tabIndex={-1}
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 z-[299] cursor-default bg-transparent"
        />
      )}
      <header
        className={clsx("pointer-events-none fixed inset-x-0 top-0 px-3 pt-3 min-[810px]:px-6 min-[810px]:pt-4", menuOpen ? "z-mobile-menu" : "z-sticky-header")}
      >
        {/* Desktop pill */}
        <nav
          aria-label="Main"
          className="pointer-events-auto mx-auto hidden h-[61px] w-full max-w-[1120px] items-center justify-between rounded-full border border-white/12 bg-[var(--p3-dark)] py-2 pl-[26px] pr-2 min-[1200px]:flex"
        >
          <Logo />
          <ul className="flex items-center gap-[26px] text-[14px] leading-[1.55]">
            {NAV.map((n) => {
              const full = BASE + n.path;
              return (
                <li key={n.path}>
                  <TLink href={full} className="p3-navlink" aria-current={active === full ? "page" : undefined}>
                    {n.label}
                  </TLink>
                </li>
              );
            })}
          </ul>
          <CTA />
        </nav>

        {/* Tablet / phone pill: the dropdown grows inside the same dark card */}
        <div
          ref={panelRef}
          className="pointer-events-auto mx-auto w-full rounded-[26px] border border-white/12 bg-[var(--p3-dark)] min-[1200px]:hidden"
        >
          <div className="flex h-[60px] items-center justify-between pl-5 pr-4">
            <Logo />
            <button
              ref={toggleRef}
              type="button"
              aria-expanded={menuOpen}
              aria-controls="p3-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen(!menuOpen)}
              className="p3-burger grid h-10 w-10 place-content-center gap-[6px]"
            >
              <span />
              <span />
              <span />
            </button>
          </div>
          <div id="p3-menu" className="p3-menu" data-open={menuOpen} inert={!menuOpen}>
            <div>
              <nav aria-label="Main" className="p3-menu__inner px-5 pb-6 pt-1">
                <ul className="flex flex-col">
                  {NAV.map((n) => {
                    const full = BASE + n.path;
                    return (
                      <li key={n.path}>
                        <TLink
                          href={full}
                          className="p3-navlink block py-[9px] text-[15px]"
                          aria-current={active === full ? "page" : undefined}
                        >
                          {n.label}
                        </TLink>
                      </li>
                    );
                  })}
                </ul>
                <div className="mt-5">
                  <CTA />
                </div>
              </nav>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
