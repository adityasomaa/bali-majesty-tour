"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { useUI } from "@/components/shared/UIProvider";
import { Icon } from "./ui";

/**
 * The template's play button. The client has no video, so it opens a photo
 * slideshow of real tour photos instead of pretending to play one.
 */
/** `photos` are server-rendered <Photo> nodes, so image data never ships to the client. */
export function SlideshowButton({ photos, label = "Play photo slideshow" }: { photos: { node: ReactNode; caption: string }[]; label?: string }) {
  const [open, setOpen] = useState(false);
  const [i, setI] = useState(0);
  const { openOverlay, closeOverlay } = useUI();
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const n = photos.length;

  const close = useCallback(() => {
    setOpen(false);
    btnRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    openOverlay();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") setI((v) => (v + 1) % n);
      if (e.key === "ArrowLeft") setI((v) => (v - 1 + n) % n);
      if (e.key === "Tab") {
        const box = dialogRef.current;
        const f = box ? Array.from(box.querySelectorAll<HTMLElement>("button:not([tabindex='-1'])")) : [];
        const first = f[0];
        const last = f[f.length - 1];
        if (first && last && e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (first && last && !e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = reduced ? 0 : window.setInterval(() => setI((v) => (v + 1) % n), 3500);
    return () => {
      closeOverlay();
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
      window.clearInterval(timer);
    };
  }, [open, n, openOverlay, closeOverlay, close]);

  const cur = photos[i];

  return (
    <>
      <button
        ref={btnRef}
        type="button"
        aria-label={label}
        onClick={() => {
          setI(0);
          setOpen(true);
        }}
        className="relative grid size-[60px] cursor-pointer place-items-center rounded-full bg-white text-[#121212] shadow-[0_.6px_1.8px_-.8px_rgba(0,0,0,.1),0_2.3px_6.9px_-1.7px_rgba(0,0,0,.1),0_10px_30px_-2.5px_rgba(0,0,0,.1)] transition-transform hover:scale-105"
      >
        <span className="p2-pulse absolute inset-0 -z-0 rounded-full bg-white" aria-hidden="true" />
        <Icon name="play" className="relative size-6 translate-x-px" />
      </button>

      {open && cur && (
        <div ref={dialogRef} role="dialog" aria-modal="true" aria-label="Photo slideshow" className="z-overlay fixed inset-0 grid place-items-center bg-[#0a0a0a]/92 p-4 md:p-10">
          <button type="button" aria-label="Close slideshow" className="absolute inset-0 cursor-default" onClick={close} tabIndex={-1} />
          <figure className="relative w-full max-w-[1200px]">
            <div className="relative aspect-[3/2] w-full overflow-hidden rounded-[24px] bg-black">
              {photos.map((p, k) => (
                <div key={k} className={`absolute inset-0 transition-opacity duration-700 ${k === i ? "opacity-100" : "opacity-0"}`}>
                  {p.node}
                </div>
              ))}
            </div>
            <figcaption className="mt-4 flex items-center justify-between gap-4 text-[16px] text-white">
              <span aria-live="polite">{cur.caption}</span>
              <span className="shrink-0 text-white/60">
                {i + 1} / {n}
              </span>
            </figcaption>
            <div className="absolute right-3 top-3 flex gap-2">
              <button type="button" aria-label="Previous photo" onClick={() => setI((v) => (v - 1 + n) % n)} className="grid size-11 place-items-center rounded-full bg-white/15 text-white backdrop-blur-md hover:bg-white/25">
                <Icon name="arrow" className="size-5 -rotate-[135deg]" />
              </button>
              <button type="button" aria-label="Next photo" onClick={() => setI((v) => (v + 1) % n)} className="grid size-11 place-items-center rounded-full bg-white/15 text-white backdrop-blur-md hover:bg-white/25">
                <Icon name="arrow" className="size-5 rotate-45" />
              </button>
              <button ref={closeRef} type="button" aria-label="Close slideshow" onClick={close} className="grid size-11 place-items-center rounded-full bg-white text-[#121212]">
                <Icon name="close" className="size-5" />
              </button>
            </div>
          </figure>
        </div>
      )}
    </>
  );
}
