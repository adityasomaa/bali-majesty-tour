"use client";

import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";
import { clsx } from "@/lib/clsx";

/**
 * True once the first-load intro and any page curtain have cleared, so the
 * template's on-load entrance plays where it can be seen, not behind a loader.
 */
export function useStageReady(): boolean {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let timer = 0;
    const started = performance.now();
    const check = () => {
      const intro = document.querySelector(".sw-intro");
      const curtain = document.querySelector("[data-curtain]")?.getAttribute("data-state");
      const introDone = !intro || intro.getAttribute("data-state") === "out";
      const curtainDone = !curtain || curtain === "idle" || curtain === "opening";
      if ((introDone && curtainDone) || performance.now() - started > 6000) {
        setReady(true);
        return;
      }
      timer = window.setTimeout(check, 60);
    };
    check();
    return () => window.clearTimeout(timer);
  }, []);
  return ready;
}

/** Hero wrapper: children marked `data-enter` rise in once the stage is clear. */
export function Stage({ children, className }: { children: ReactNode; className?: string }) {
  const ready = useStageReady();
  return (
    <div className={className} data-stage={ready ? "in" : "wait"}>
      {children}
    </div>
  );
}

/**
 * In-view reveal, once: opacity 0 -> 1, translateY(40px) -> 0 over 0.8s with
 * the template's ease. Hidden only after JS arms it, so a no-JS render shows.
 */
export function Reveal({
  children,
  as: Tag = "div",
  y = 40,
  className,
  id,
}: {
  children: ReactNode;
  as?: ElementType;
  y?: number;
  className?: string;
  id?: string;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [armed, setArmed] = useState(false);
  const [shown, setShown] = useState(false);
  const ready = useStageReady();

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    setArmed(true);
  }, []);

  useEffect(() => {
    const node = ref.current;
    if (!node || !armed || !ready) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0 },
    );
    io.observe(node);
    return () => io.disconnect();
  }, [armed, ready]);

  return (
    <Tag
      ref={ref}
      id={id}
      className={clsx("p1-reveal", className)}
      data-armed={armed ? "true" : "false"}
      data-shown={shown ? "true" : "false"}
      style={{ "--reveal-y": `${y}px` } as React.CSSProperties}
    >
      {children}
    </Tag>
  );
}
