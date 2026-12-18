"use client";

import { useEffect, useLayoutEffect, useState, type ReactNode } from "react";
import { clsx } from "@/lib/clsx";

const useIso = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * The template's hero "appear": children marked `.p3-ap` (with `--ap` delay)
 * fade up from y30 over 1s. It waits until the intro loader / page curtain has
 * started to clear, so the motion is actually seen.
 */
export function Appear({ children, className }: { children: ReactNode; className?: string }) {
  const [armed, setArmed] = useState(false);
  const [go, setGo] = useState(false);

  useIso(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setArmed(true);
  }, []);

  useEffect(() => {
    if (!armed) return;
    const t0 = performance.now();
    let raf = 0;
    const tick = () => {
      const intro = document.querySelector<HTMLElement>(".sw-intro");
      const curtain = document.querySelector<HTMLElement>("[data-curtain]");
      const introClear = !intro || intro.dataset.state === "out";
      const cs = curtain?.dataset.state;
      const curtainClear = !curtain || cs === "idle" || cs === "opening";
      if ((introClear && curtainClear) || performance.now() - t0 > 5000) {
        setGo(true);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [armed]);

  return (
    <div className={clsx("p3-appear", className)} data-armed={armed || undefined} data-go={go || undefined}>
      {children}
    </div>
  );
}
