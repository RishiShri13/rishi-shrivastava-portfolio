"use client";

import gsap from "gsap";

export type HeroRefs = {
  kicker: HTMLElement | null;
  titleLines: HTMLElement[];
  desc: HTMLElement | null;
  cta: HTMLElement | null;
  socials: HTMLElement | null;
  frame: HTMLElement | null;
  image: HTMLElement | null;
  tag: HTMLElement | null;
  badge: HTMLElement | null;
  status: HTMLElement | null;
  scrollCue: HTMLElement | null;
};

/** Plays the cinematic "AI system coming online" hero reveal once the loader clears. */
export function playHeroIntro(refs: HeroRefs) {
  const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

  if (refs.kicker) tl.to(refs.kicker, { opacity: 1, y: 0, duration: 0.8 }, 0.1);
  if (refs.titleLines.length)
    tl.to(refs.titleLines, { y: "0%", opacity: 1, duration: 1.1, stagger: 0.12 }, 0.25);
  if (refs.desc) tl.to(refs.desc, { opacity: 1, duration: 0.9 }, 0.75);
  if (refs.cta) tl.to(refs.cta, { opacity: 1, duration: 0.8 }, 0.95);
  if (refs.socials) tl.to(refs.socials, { opacity: 1, duration: 0.8 }, 1.1);
  if (refs.frame)
    tl.to(refs.frame, { clipPath: "inset(0 0 0% 0)", duration: 1.3, ease: "power3.inOut" }, 0.3);
  if (refs.image)
    tl.fromTo(
      refs.image,
      { scale: 1.15 },
      { scale: 1, duration: 1.6, ease: "power2.out" },
      0.3
    );
  if (refs.status) tl.to(refs.status, { opacity: 1, duration: 0.6 }, 1.2);
  if (refs.badge) tl.to(refs.badge, { opacity: 1, duration: 0.6 }, 1.3);
  if (refs.tag) tl.to(refs.tag, { opacity: 1, duration: 0.6 }, 1.4);
  if (refs.scrollCue) tl.to(refs.scrollCue, { opacity: 1, duration: 0.6 }, 1.5);

  return tl;
}
