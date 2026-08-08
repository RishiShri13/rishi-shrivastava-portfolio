"use client";

import { useEffect, useRef } from "react";
import { ensureScrollTrigger } from "@/lib/animations/scroll";

/**
 * Tracks scroll progress across the entire document (0 at top, 1 at bottom)
 * in a ref so consumers (like the Three.js background) can read it every
 * frame without triggering React re-renders.
 */
export function useScrollProgress() {
  const progressRef = useRef(0);

  useEffect(() => {
    const ScrollTrigger = ensureScrollTrigger();
    const trigger = ScrollTrigger.create({
      trigger: document.body,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        progressRef.current = self.progress;
      },
    });
    return () => trigger.kill();
  }, []);

  return progressRef;
}
