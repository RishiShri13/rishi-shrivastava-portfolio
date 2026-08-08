"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ensureScrollTrigger } from "@/lib/animations/scroll";
import SectionEyebrow from "@/components/UI/SectionEyebrow";
import ContactForm from "./ContactForm";

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    ensureScrollTrigger();
    if (!sectionRef.current) return;
    const targets = sectionRef.current.querySelectorAll("[data-reveal]");
    const tween = gsap.fromTo(
      targets,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
      }
    );
    return () => tween.scrollTrigger?.kill();
  }, []);

  return (
    <section id="contact" ref={sectionRef} className="px-[5vw] pt-[200px] text-center">
      <SectionEyebrow className="justify-center">Let&apos;s Get In Touch</SectionEyebrow>
      <h2
        data-reveal
        className="font-display font-medium text-[clamp(34px,6vw,84px)] leading-[1.05] max-w-[1100px] mx-auto"
      >
        Let&apos;s build something <em className="text-orange not-italic italic">intelligent.</em>
      </h2>
      <p data-reveal className="mt-7 text-off-white-dim text-base font-light">
        Open to AI/ML and software engineering internship opportunities.
      </p>

      <div data-reveal>
        <ContactForm />
      </div>
    </section>
  );
}
