"use client";

import { useEffect, useRef, useState } from "react";
import { Github, Linkedin, Code2, Mail, MapPin, Clock, Download, ArrowUp } from "lucide-react";
import { portfolio } from "@/data/portfolio";

export default function Footer() {
  const signatureRef = useRef<SVGSVGElement>(null);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const el = signatureRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("in-view");
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 800);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative px-[5vw] pt-24 pb-10 mt-32">
      <div className="footer-glass rounded-2xl border border-line px-[5vw] py-16 sm:px-14">
        <div className="flex flex-wrap items-start justify-between gap-12">
          {/* Identity + animated signature */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-orange/30 bg-orange/10 px-4 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-orange">
              <span className="h-1.5 w-1.5 rounded-full bg-orange animate-pulse2" />
              Open to Opportunities
            </span>

            <div className="mt-6 font-display italic text-[clamp(30px,3.4vw,44px)] text-off-white">
              {portfolio.name.full}
            </div>

            <svg
              ref={signatureRef}
              className="footer-signature mt-1 h-6 w-[220px]"
              viewBox="0 0 220 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M2 16C14 6 22 20 34 12C46 4 54 18 66 10C78 2 86 16 98 14C110 12 118 4 130 10C142 16 150 6 162 12C174 18 182 8 194 10C202 11.5 210 14 218 12"
                stroke="var(--orange)"
                strokeWidth="2"
                strokeLinecap="round"
                pathLength={1}
              />
            </svg>

            <p className="mt-4 max-w-[340px] font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              {portfolio.role}
            </p>
          </div>

          {/* Availability / timezone / location */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            <FooterInfo icon={<Clock size={15} />} label="Timezone" value={portfolio.contact.timezone} />
            <FooterInfo icon={<MapPin size={15} />} label="Location" value={portfolio.contact.location} />
            <FooterInfo
              icon={<Mail size={15} />}
              label="Email"
              value={portfolio.contact.email}
              href={`mailto:${portfolio.contact.email}`}
            />
          </div>
        </div>

        <p className="mt-10 max-w-md text-sm leading-6 text-off-white-dim font-light">
          {portfolio.contact.availability}
        </p>

        {/* Social + resume links */}
        <div className="mt-10 flex flex-wrap gap-3 border-t border-line pt-10">
          <FooterLink href={portfolio.social.github} label="GitHub" icon={<Github size={15} />} cursorLabel="Open GitHub" />
          <FooterLink href={portfolio.social.linkedin} label="LinkedIn" icon={<Linkedin size={15} />} cursorLabel="Open LinkedIn" />
          <FooterLink href={portfolio.social.leetcode} label="LeetCode" icon={<Code2 size={15} />} cursorLabel="Open LeetCode" />
          <FooterLink href={portfolio.resumeUrl} label="Resume" icon={<Download size={15} />} cursorLabel="Download resume" />
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] tracking-[0.08em] text-muted">
        <span>
          © {new Date().getFullYear()} {portfolio.name.full}. Built with Next.js, GSAP &amp; Three.js.
        </span>

        <button
          onClick={scrollToTop}
          data-cursor="Back to top"
          data-magnetic
          aria-label="Back to top"
          className={`back-to-top inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-off-white-dim transition ${
            showTop ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        >
          <ArrowUp size={13} /> Back to Top
        </button>
      </div>
    </footer>
  );
}

function FooterInfo({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <>
      <span className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-orange">
        {icon}
        {label}
      </span>
      <span className="mt-2 block text-sm text-off-white-dim font-light">{value}</span>
    </>
  );

  if (href) {
    return (
      <a href={href} data-cursor={`Email ${value}`} className="block transition hover:opacity-80">
        {content}
      </a>
    );
  }

  return <div>{content}</div>;
}

function FooterLink({
  href,
  label,
  icon,
  cursorLabel,
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
  cursorLabel: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor={cursorLabel}
      className="footer-pill inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 font-mono text-xs tracking-[0.1em] uppercase text-off-white-dim"
    >
      {icon}
      {label}
    </a>
  );
}
