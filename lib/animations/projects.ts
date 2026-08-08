"use client";

import { ensureScrollTrigger } from "./scroll";

type ProjectScrollerOptions = {
  section: HTMLElement;
  sticky: HTMLElement;
  slides: HTMLElement[];
  dots: HTMLElement[];
  onActiveChange?: (index: number) => void;
};

/**
 * Pins the project slider and cross-fades between slides using a
 * transform + blur transition (see the `.proj-slide` / `.exit` classes
 * in globals.css) instead of a flat opacity swap.
 *
 * Same rule as the tech-stack scroller: `section` must not have a fixed
 * CSS height. Let GSAP's pin spacer determine the actual scroll distance.
 */
export function createProjectScroller({
  section,
  sticky,
  slides,
  dots,
  onActiveChange,
}: ProjectScrollerOptions) {
  ensureScrollTrigger();

  let lastIdx = 0;

  const trigger = ScrollTriggerCreate(section, sticky, slides.length, (self) => {
    const idx = Math.min(slides.length - 1, Math.floor(self.progress * slides.length));
    if (idx !== lastIdx) {
      const prev = slides[lastIdx];
      prev.classList.add("exit");
      prev.classList.remove("active");
      setTimeout(() => prev.classList.remove("exit"), 900);
      lastIdx = idx;
    }
    slides.forEach((s, i) => s.classList.toggle("active", i === idx));
    dots.forEach((d, i) => d.classList.toggle("active", i === idx));
    onActiveChange?.(idx);
  });

  return () => trigger.kill();
}

function ScrollTriggerCreate(
  section: HTMLElement,
  sticky: HTMLElement,
  slideCount: number,
  onUpdate: (self: { progress: number }) => void
) {
  const ScrollTrigger = ensureScrollTrigger();
  return ScrollTrigger.create({
    trigger: section,
    start: "top top",
    end: () => "+=" + window.innerHeight * slideCount,
    pin: sticky,
    scrub: 0.6,
    invalidateOnRefresh: true,
    onUpdate,
  });
}
