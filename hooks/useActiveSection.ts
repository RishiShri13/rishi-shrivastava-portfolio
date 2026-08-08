"use client";

import { useEffect, useRef } from "react";

export type ActiveSection = "hero" | "projects" | "contact" | "default";

const WATCHED_IDS: ActiveSection[] = ["hero", "projects", "contact"];

/**
 * Tracks which named section is most in view, in a ref so consumers (the
 * Three.js background) can read it every animation frame without triggering
 * React re-renders. Resolves to "default" while scrolled through any other
 * section (About, Skills, Hackathons, Footer, etc.).
 */
export function useActiveSection() {
  const sectionRef = useRef<ActiveSection>("default");

  useEffect(() => {
    const targets = WATCHED_IDS.map((id) => ({ id, el: document.getElementById(id) })).filter(
      (t): t is { id: ActiveSection; el: HTMLElement } => t.el !== null
    );
    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        let bestId: ActiveSection | null = null;
        let bestRatio = 0;

        entries.forEach((entry) => {
          const match = targets.find((t) => t.el === entry.target);
          if (!match) return;
          if (entry.isIntersecting && entry.intersectionRatio > bestRatio) {
            bestId = match.id;
            bestRatio = entry.intersectionRatio;
          }
        });

        sectionRef.current = bestId ?? "default";
      },
      { threshold: [0, 0.25, 0.5, 0.75, 1] }
    );

    targets.forEach((t) => observer.observe(t.el));
    return () => observer.disconnect();
  }, []);

  return sectionRef;
}
