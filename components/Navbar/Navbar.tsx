"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#about", label: "About" },
  { href: "#stack", label: "Stack" },
  { href: "#projects", label: "Projects" },
  { href: "/Rishi_Shrivastava_Resume.pdf", label: "Resume" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = (
  e: React.MouseEvent<HTMLAnchorElement>,
  href: string
) => {
  // Only smooth-scroll for section links
  if (href.startsWith("#")) {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({
      behavior: "smooth",
    });
  }

  // If it's not a section link (like the PDF),
  // let the browser handle it normally.
};

  return (
    <nav className={`site-nav${scrolled ? " scrolled" : ""}`}>
      <div className="logo">
         <span className="text-orange">RISHI SHRIVASTAVA</span>
      </div>
      <div className="nav-links">
        {links.map((l) => (
          <a
  key={l.href}
  href={l.href}
  onClick={(e) => handleClick(e, l.href)}
  target={l.label === "Resume" ? "_blank" : undefined}
  rel={l.label === "Resume" ? "noopener noreferrer" : undefined}
>
  {l.label}
</a>
        ))}
      </div>
    </nav>
  );
}
