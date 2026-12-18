"use client";

import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from "react";

/* =============================================================================
   Marwa's motion, without a motion library:
     Words  — word-by-word heading reveal (M4)
     Rise   — generic appear for cards, buttons, eyebrows (M3/M5)
     Stage  — hero load: image zoom-out + text rise (M1/M2)
   Hidden state lives in CSS (theme.css) so there is no flash on hydration, and
   `@media (scripting: none)` shows everything when JS never runs. Nothing plays
   while a loader curtain is covering the page.
   ========================================================================== */

function stageClear(): boolean {
  const intro = document.querySelector(".sw-intro");
  if (intro && intro.getAttribute("data-state") === "in") return false;
  const state = document.querySelector("[data-curtain]")?.getAttribute("data-state");
  return state !== "closing" && state !== "closed";
}

function whenClear(cb: () => void): () => void {
  let raf = 0;
  const tick = () => {
    if (stageClear()) cb();
    else raf = requestAnimationFrame(tick);
  };
  tick();
  return () => cancelAnimationFrame(raf);
}

function useInView<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    let cancel = () => {};
    const fire = () => {
      cancel = whenClear(() => setInView(true));
    };
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          fire();
        }
      },
      // The root reaches far above the viewport, so anything already scrolled
      // past counts as seen even if a fast scroll jumped right over it.
      { rootMargin: "100000px 0px -8% 0px", threshold: 0 },
    );
    io.observe(node);
    return () => {
      io.disconnect();
      cancel();
    };
  }, []);
  return [ref, inView] as const;
}

export function Words({
  as: Tag = "h2",
  text,
  tail,
  className,
  id,
  ...rest
}: {
  as?: ElementType;
  text: string;
  /** Continuation shown in the second tone (#404040). */
  tail?: string;
  className?: string;
  id?: string;
  "data-long"?: boolean;
}) {
  const [ref, inView] = useInView<HTMLElement>();
  const head = text.split(/\s+/).filter(Boolean);
  const rest2 = (tail ?? "").split(/\s+/).filter(Boolean);
  let i = 0;
  const word = (w: string, k: string) => (
    <span key={k} className="p2-word" style={{ "--i": i++ } as CSSProperties}>
      {w}
    </span>
  );
  const join = (ws: string[], prefix: string) =>
    ws.flatMap((w, n) => (n === 0 ? [word(w, `${prefix}${n}`)] : [" ", word(w, `${prefix}${n}`)]));
  return (
    <Tag ref={ref} id={id} className={className} data-in={inView ? "true" : "false"} {...rest}>
      {join(head, "a")}
      {rest2.length > 0 && (
        <>
          {" "}
          <span className="p2-tone2">{join(rest2, "b")}</span>
        </>
      )}
    </Tag>
  );
}

export function Rise({
  as: Tag = "div",
  delay = 0,
  y = 24,
  className,
  children,
  style,
}: {
  as?: ElementType;
  delay?: number;
  y?: number;
  className?: string;
  children: ReactNode;
  style?: CSSProperties;
}) {
  const [ref, inView] = useInView<HTMLElement>();
  return (
    <Tag
      ref={ref}
      className={`p2-rise ${className ?? ""}`}
      data-in={inView ? "true" : "false"}
      style={{ "--d": `${delay}ms`, "--rise": `${y}px`, ...style } as CSSProperties}
    >
      {children}
    </Tag>
  );
}

/** Hero container: flips `data-play` once the loaders have cleared. */
export function Stage({ className, children }: { className?: string; children: ReactNode }) {
  const [play, setPlay] = useState(false);
  useEffect(() => whenClear(() => setPlay(true)), []);
  return (
    <div className={className} data-play={play ? "true" : "false"}>
      {children}
    </div>
  );
}

/** Scroll-linked scale 1 → 1.1 while the element crosses the viewport (M8). */
export function ScrollZoom({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const host = node.parentElement;
      if (!host) return;
      const r = host.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      node.style.transform = `scale(${1 + p * 0.1})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div ref={ref} className={className} style={{ willChange: "transform" }}>
      {children}
    </div>
  );
}
