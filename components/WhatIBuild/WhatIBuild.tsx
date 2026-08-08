"use client";

import { useEffect, useRef } from "react";
import { techStack } from "@/data/techStack";
import StackCard from "@/components/TechStack/StackCard";
import SectionEyebrow from "@/components/UI/SectionEyebrow";
import { createHorizontalScroller } from "@/lib/animations/timeline";

// The current, real skillset — forward-looking trends live in CurrentlyExploring.
const currentStack = techStack.filter((c) => !c.upcoming);

export default function WhatIBuild() {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !stickyRef.current || !trackRef.current) return;

    const cards = Array.from(trackRef.current.querySelectorAll<HTMLElement>("[data-card]"));

    const destroy = createHorizontalScroller({
      section: sectionRef.current,
      sticky: stickyRef.current,
      track: trackRef.current,
      cards,
    });

    return destroy;
  }, []);

  return (
    <section id="stack" ref={sectionRef} className="relative">
      <div ref={stickyRef} className="relative h-screen overflow-hidden flex flex-col justify-center">
        <div className="px-[5vw] mb-12">
          <SectionEyebrow>My AI / Engineering Stack</SectionEyebrow>
          <h2 className="font-display font-medium text-[clamp(28px,3.6vw,46px)]">
            What I build with
          </h2>
        </div>
        <div ref={trackRef} className="stack-track">
          {currentStack.map((category) => (
            <StackCard key={category.id} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
}
