"use client";

import { useEffect, useState } from "react";
import { HERO_INTRO_EVENT } from "@/components/Hero/Hero";
import { scheduleScrollRefresh } from "@/lib/animations/scroll";

export default function Loader() {
  const [visible, setVisible] = useState(true);
  const [label, setLabel] = useState("Initializing");

  useEffect(() => {
    let finished = false;

    const swap = setTimeout(() => {
      setLabel("Intelligence Loaded");
    }, 700);

    const finish = () => {
      if (finished) return;
      finished = true;

      // Hide loader
      setVisible(false);

      // Give the loader a moment to disappear,
      // then trigger the Hero + AI Assistant animations.
      setTimeout(() => {
        window.dispatchEvent(new Event(HERO_INTRO_EVENT));
        scheduleScrollRefresh();
      }, 250);
    };

    const onLoad = () => {
      setTimeout(finish, 1000);
    };

    window.addEventListener("load", onLoad);

    // Fallback in case the load event doesn't fire quickly
    const fallback = setTimeout(finish, 3500);

    return () => {
      clearTimeout(swap);
      clearTimeout(fallback);
      window.removeEventListener("load", onLoad);
    };
  }, []);

  if (!visible) return null;

  return (
    <div id="loader">
      <div className="mark animate-pulse2" />
      <div className="txt">{label}</div>
    </div>
  );
}