"use client";

import { useSyncExternalStore } from "react";

const preference = "(prefers-reduced-motion: reduce)";
function subscribe(update: () => void) {
  const query = window.matchMedia(preference);
  query.addEventListener("change", update);
  return () => query.removeEventListener("change", update);
}

// Keep the first browser render identical to the static HTML.
export function useReducedMotion() {
  return useSyncExternalStore(subscribe, () => window.matchMedia(preference).matches, () => false);
}
