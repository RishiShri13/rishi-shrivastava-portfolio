"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ensureScrollTrigger } from "@/lib/animations/scroll";
import { portfolio } from "@/data/portfolio";
import SectionEyebrow from "@/components/UI/SectionEyebrow";

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    ensureScrollTrigger();
    if (!sectionRef.current) return;

    const targets = sectionRef.current.querySelectorAll("[data-reveal]");
    const tweens = Array.from(targets).map((el) =>
      gsap.fromTo(
        el,
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
        }
      )
    );

    return () => tweens.forEach((t) => t.scrollTrigger?.kill());
  }, []);

  return (
    <section id="about" ref={sectionRef} className="px-[5vw] py-[180px]">
      <SectionEyebrow>About</SectionEyebrow>
      <div className="grid md:grid-cols-[0.9fr_1.1fr] gap-14">
        <div>
          <h2
            data-reveal
            className="font-display font-medium text-[clamp(30px,3.6vw,48px)] leading-[1.28]"
          >
            Turning <em className="text-orange not-italic italic">data</em> into systems that
            think, decide, and automate.
          </h2>
        </div>
        <div>
          {portfolio.about.paragraphs.map((p, i) => (
            <p
              key={i}
              data-reveal
              className="text-[16px] leading-[1.85] text-off-white-dim font-light mt-6 first:mt-0"
            >
              {p}
            </p>
          ))}
          <div
            data-reveal
            className="mt-14 grid grid-cols-3 gap-6 border-t border-line pt-8"
          >
            {portfolio.about.stats.map((s) => (
              <div key={s.label}>
                <b className="font-display text-[38px] font-medium block">{s.value}</b>
                <span className="font-mono text-[11px] tracking-[0.1em] text-muted uppercase">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
