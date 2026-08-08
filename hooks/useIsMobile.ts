"use client";

import { useEffect, useState } from "react";

/** Returns true when the viewport is narrower than 760px. Updates on resize. */
export function useIsMobile(breakpoint = 760) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < breakpoint);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, [breakpoint]);

  return isMobile;
}
