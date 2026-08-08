"use client";

import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ensureScrollTrigger } from "@/lib/animations/scroll";
import { hackathons } from "@/data/hackathons";
import SectionEyebrow from "@/components/UI/SectionEyebrow";

export default function HackathonJourney() {
  const sectionRef = useRef<HTMLElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const track = trackRef.current;
    const bar = barRef.current;
    if (!wrap || !track || !bar) return;

    const cards = Array.from(track.querySelectorAll<HTMLElement>("[data-hack-card]"));

    function updateInView() {
      if (!wrap || !track || !bar) return;
      const wrapRect = wrap.getBoundingClientRect();
      const center = wrapRect.left + wrapRect.width / 2;
      cards.forEach((c) => {
        const r = c.getBoundingClientRect();
        const cCenter = r.left + r.width / 2;
        c.classList.toggle("in-view", Math.abs(cCenter - center) < r.width * 0.8);
      });
      const maxScroll = track.scrollWidth - wrap.clientWidth;
      const pct = maxScroll > 0 ? wrap.scrollLeft / maxScroll : 0;
      bar.style.width = 25 + pct * 75 + "%";
    }
    updateInView();

    wrap.addEventListener("scroll", updateInView, { passive: true });
    window.addEventListener("resize", updateInView);

    let isDown = false;
    let startX = 0;
    let startScroll = 0;
    const onDown = (e: MouseEvent) => {
      isDown = true;
      wrap.classList.add("grabbing");
      startX = e.pageX;
      startScroll = wrap.scrollLeft;
    };
    const onUp = () => {
      isDown = false;
      wrap.classList.remove("grabbing");
    };
    const onMove = (e: MouseEvent) => {
      if (!isDown) return;
      e.preventDefault();
      wrap.scrollLeft = startScroll - (e.pageX - startX);
    };
    wrap.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    window.addEventListener("mousemove", onMove);

    const ScrollTrigger = ensureScrollTrigger();
    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current!,
      start: "top 85%",
      onEnter: updateInView,
    });

    return () => {
      wrap.removeEventListener("scroll", updateInView);
      window.removeEventListener("resize", updateInView);
      wrap.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("mousemove", onMove);
      trigger.kill();
    };
  }, []);

  const scrollBy = (amount: number) => {
    wrapRef.current?.scrollBy({ left: amount, behavior: "smooth" });
  };

  return (
    <section id="hackathons" ref={sectionRef} className="py-[160px]">
      <div className="px-[5vw] mb-12 flex items-end justify-between flex-wrap gap-5">
        <div>
          <SectionEyebrow>Competitive Arena</SectionEyebrow>
          <h2 className="font-display font-medium text-[clamp(28px,3.6vw,46px)]">
            Hackathon journey
          </h2>
        </div>
        <div className="flex gap-3">
          <button
            className="hack-arrow"
            data-cursor="Drag"
            aria-label="Scroll left"
            onClick={() => scrollBy(-420)}
          >
            <ChevronLeft size={16} />
          </button>
          <button
            className="hack-arrow"
            data-cursor="Drag"
            aria-label="Scroll right"
            onClick={() => scrollBy(420)}
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      <div ref={wrapRef} className="hack-track-wrap overflow-x-auto overflow-y-hidden px-[5vw] pb-8 no-scrollbar">
        <div ref={trackRef} className="hack-track">
          {hackathons.map((h) => (
            <div key={h.id} data-hack-card className="hack-card">
              <span className="hack-status">{h.status}</span>
              <h3 className="font-display font-medium text-[23px] mt-5 leading-[1.25]">
                {h.name}
              </h3>
              <div className="font-mono text-[11.5px] text-muted mt-2">{h.org}</div>
              <p className="text-[14px] leading-[1.75] text-off-white-dim mt-4 font-light">
                {h.description}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="hack-progress mx-[5vw] mt-1">
        <div ref={barRef} className="bar-fill" />
      </div>
    </section>
  );
}
