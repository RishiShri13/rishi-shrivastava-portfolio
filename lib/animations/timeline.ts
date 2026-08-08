"use client";

import gsap from "gsap";
import { ensureScrollTrigger } from "./scroll";

type HorizontalScrollerOptions = {
  section: HTMLElement;
  sticky: HTMLElement;
  track: HTMLElement;
  cards: HTMLElement[];
  onActiveChange?: (index: number) => void;
};

/**
 * Pins `sticky` for the duration of a horizontal scroll through `track`.
 * Used by the "What I Build" tech stack section.
 *
 * Important: the outer `section` must NOT have a fixed CSS height (e.g. 400vh).
 * Let it size itself naturally — this function's GSAP-generated pin spacer
 * determines the actual scroll distance. A hardcoded height that doesn't
 * match that distance is what causes pinned sections to overlap the one
 * that follows them.
 */
export function createHorizontalScroller({
  section,
  sticky,
  track,
  cards,
  onActiveChange,
}: HorizontalScrollerOptions) {
  ensureScrollTrigger();

  const getScrollAmount = () => -(track.scrollWidth - window.innerWidth + window.innerWidth * 0.05);

  const tween = gsap.to(track, {
    x: getScrollAmount,
    ease: "none",
    scrollTrigger: {
      trigger: section,
      start: "top top",
      end: () => "+=" + track.scrollWidth,
      scrub: 0.6,
      pin: sticky,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        const activeIdx = Math.min(
          cards.length - 1,
          Math.floor(self.progress * cards.length + 0.3)
        );
        cards.forEach((c, i) => c.classList.toggle("active", i === activeIdx));
        onActiveChange?.(activeIdx);
      },
    },
  });

  return () => {
    tween.scrollTrigger?.kill();
    tween.kill();
  };
}
