"use client";

import { useEffect, useState, type RefObject } from "react";

// Load once, a little ahead of the scroll, and keep media mounted on return.
export function useNearViewport(ref: RefObject<Element | null>, immediate = false, margin = 360) {
  const [near, setNear] = useState(immediate);
  useEffect(() => {
    const node = ref.current;
    if (!node || near) return;
    if (!("IntersectionObserver" in window)) {
      setNear(true);
      return;
    }
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        setNear(true);
        observer.disconnect();
      }
    }, { rootMargin: `${margin}px 0px` });
    observer.observe(node);
    return () => observer.disconnect();
  }, [ref, near, margin]);
  return near;
}
