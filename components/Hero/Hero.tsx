"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { Github, Linkedin, FileText, Code2 } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { playHeroIntro } from "@/lib/animations/hero";
import MagneticButton from "@/components/UI/MagneticButton";

/** Dispatched by app/loading-controller once the loader clears, telling Hero to play its intro. */
export const HERO_INTRO_EVENT = "hero:play-intro";

const socialLinks = [
  { key: "github" as const, label: "GitHub", icon: Github },
  { key: "linkedin" as const, label: "LinkedIn", icon: Linkedin },
  { key: "leetcode" as const, label: "LeetCode", icon: Code2 },
];

export default function Hero() {
  const kickerRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const socialsRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const tagRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);

  // Play the cinematic "AI system coming online" intro once the loader clears.
  useEffect(() => {
    const play = () =>
      playHeroIntro({
        kicker: kickerRef.current,
        titleLines: [line1Ref.current, line2Ref.current].filter(Boolean) as HTMLElement[],
        desc: descRef.current,
        cta: ctaRef.current,
        socials: socialsRef.current,
        frame: frameRef.current,
        image: imageRef.current,
        tag: tagRef.current,
        badge: badgeRef.current,
        status: statusRef.current,
        scrollCue: scrollCueRef.current,
      });

    window.addEventListener(HERO_INTRO_EVENT, play);
    return () => window.removeEventListener(HERO_INTRO_EVENT, play);
  }, []);

  // Subtle mouse-parallax tilt on the portrait. GPU-accelerated (transform only),
  // skipped on touch devices and when the user prefers reduced motion — same
  // guards the custom cursor already uses in lib/animations/cursor.ts.
  useEffect(() => {
    const card = cardRef.current;
    const tilt = tiltRef.current;
    if (!card || !tilt) return;

    const isTouch = window.matchMedia("(hover: none)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isTouch || reduceMotion) return;

    const setRotateX = gsap.quickTo(tilt, "rotateX", { duration: 0.6, ease: "power3.out" });
    const setRotateY = gsap.quickTo(tilt, "rotateY", { duration: 0.6, ease: "power3.out" });

    const onMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      setRotateY(px * 9);
      setRotateX(py * -9);
    };

    const onLeave = () => {
      setRotateX(0);
      setRotateY(0);
    };

    card.addEventListener("mousemove", onMove);
    card.addEventListener("mouseleave", onLeave);

    return () => {
      card.removeEventListener("mousemove", onMove);
      card.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <section id="hero" className="min-h-screen flex items-center relative px-[5vw] pt-32 pb-16">
      <div className="grid md:grid-cols-[1.15fr_0.85fr] gap-10 items-center w-full">
        {/* ---------------- LEFT SIDE ---------------- */}
        <div>
          <div
            ref={kickerRef}
            className="font-mono text-[13px] tracking-[0.35em] text-cyan uppercase mb-7 opacity-0"
          >
            {portfolio.role}
          </div>

          <h1 data-cursor-type="text" className="font-display font-semibold leading-[0.92] tracking-tight">
            <div className="hero-title">
              <div className="line">
                <span ref={line1Ref}>{portfolio.name.first}</span>
              </div>
              <div className="line">
                <span ref={line2Ref}>{portfolio.name.last}</span>
              </div>
            </div>
          </h1>

          <p
            ref={descRef}
            className="mt-8 max-w-[440px] text-[16.5px] leading-[1.7] text-off-white-dim font-light opacity-0"
          >
            {portfolio.heroDescription}
          </p>

          <div ref={ctaRef} className="mt-11 opacity-0">
            <MagneticButton href="#contact" cursorLabel="Scroll to contact">
              Connect with me
            </MagneticButton>
          </div>

          <div
            ref={socialsRef}
            className="hero-socials opacity-0"
            aria-label="Social and professional links"
          >
            {socialLinks.map(({ key, label, icon: Icon }) => (
              <a
                key={key}
                href={portfolio.social[key]}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social"
                data-cursor={label}
                aria-label={label}
              >
                <Icon size={16} strokeWidth={1.75} aria-hidden="true" />
                <span>{label}</span>
              </a>
            ))}
            <a
              href={portfolio.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social"
              data-cursor="Resume"
              aria-label="Resume"
            >
              <FileText size={16} strokeWidth={1.75} aria-hidden="true" />
              <span>Resume</span>
            </a>
          </div>
        </div>

        {/* ---------------- RIGHT SIDE ---------------- */}
        <div className="hero-visual relative flex justify-center items-center min-h-[700px]">
          <div ref={cardRef} className="hero-card">
            <div
              ref={statusRef}
              className="hero-status opacity-0"
              role="status"
              aria-label="Open to opportunities"
            >
              <span className="hero-status-dot" aria-hidden="true" />
              Open to opportunities
            </div>

            <div ref={badgeRef} className="hero-ai-badge opacity-0" aria-hidden="true">
              AI • ML Engineer
            </div>

            <div ref={tiltRef} className="hero-image-tilt">
              <div ref={frameRef} className="hero-image">
                <div ref={imageRef} className="w-full h-full animate-kenburns">
                  <Image
                    src={portfolio.images.hero}
                    alt={portfolio.name.full}
                    width={2048}
                    height={2748}
                    priority
                    quality={100}
                    sizes="(max-width:768px) 90vw, 460px"
                    className="w-full h-auto object-contain select-none"
                  />
                </div>
                <div className="scanline animate-scan" aria-hidden="true" />
              </div>
            </div>

            <div ref={tagRef} className="hero-tag opacity-0">
              {portfolio.heroTag}
            </div>
          </div>

          <div className="orbit-dot" aria-hidden="true" />
          <div className="orbit-dot two" aria-hidden="true" />
          <div
            className="glow-pulse absolute -bottom-10 left-1/2 -translate-x-1/2 w-4/5 h-[120px] bg-[radial-gradient(ellipse_at_center,rgba(255,122,69,0.35),transparent_70%)] blur-2xl -z-10"
            aria-hidden="true"
          />
        </div>
      </div>

      <div
        ref={scrollCueRef}
        className="scroll-cue absolute bottom-10 left-[5vw] flex items-center gap-3 font-mono text-[10.5px] tracking-[0.2em] text-muted uppercase opacity-0"
      >
        <div className="bar" />
        Scroll
      </div>
    </section>
  );
}
