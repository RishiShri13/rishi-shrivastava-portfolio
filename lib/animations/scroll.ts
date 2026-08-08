"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

/** Registers the ScrollTrigger plugin exactly once (safe to call from every component). */
export function ensureScrollTrigger() {
  if (!registered && typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
    registered = true;
  }
  return ScrollTrigger;
}

/**
 * Refreshes ScrollTrigger's cached measurements once the page is fully
 * laid out. Web fonts and images loading asynchronously can shift layout
 * after the first paint, which would otherwise leave pinned sections
 * mismeasured (a common cause of sections overlapping while scrolling).
 */
export function scheduleScrollRefresh() {
  if (typeof window === "undefined") return;
  const ST = ensureScrollTrigger();

  ST.refresh();

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => ST.refresh());
  }

  window.addEventListener("load", () => {
    setTimeout(() => ST.refresh(), 200);
  });
}

export function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
