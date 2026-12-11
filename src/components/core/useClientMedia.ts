"use client";

import { useSyncExternalStore } from "react";

function subscribeMedia(query: string, callback: () => void) {
  const mql = window.matchMedia(query);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

export function useMediaQuery(query: string, serverFallback = false): boolean {
  return useSyncExternalStore(
    (callback) => subscribeMedia(query, callback),
    () => window.matchMedia(query).matches,
    () => serverFallback
  );
}

export function usePrefersReducedMotion(): boolean {
  return useMediaQuery("(prefers-reduced-motion: reduce)", false);
}

export function useIsMobile(): boolean {
  return useMediaQuery("(max-width: 767px)", false);
}

export function useHasFinePointer(): boolean {
  return useMediaQuery("(pointer: fine)", false);
}
