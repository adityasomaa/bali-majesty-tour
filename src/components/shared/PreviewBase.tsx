"use client";

import { createContext, useContext, type ReactNode } from "react";

/** "/preview-1" etc. Every internal link inside a preview goes through `useHref`. */
const BaseCtx = createContext<string>("");

export function PreviewBaseProvider({ base, children }: { base: string; children: ReactNode }) {
  return <BaseCtx.Provider value={base}>{children}</BaseCtx.Provider>;
}

export function usePreviewBase(): string {
  return useContext(BaseCtx);
}

/** `useHref()("/tours")` → "/preview-2/tours". */
export function useHref(): (path: string) => string {
  const base = useContext(BaseCtx);
  return (path: string) => (path === "/" ? base : `${base}${path}`);
}
