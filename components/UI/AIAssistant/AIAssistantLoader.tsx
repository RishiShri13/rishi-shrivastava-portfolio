"use client";

import dynamic from "next/dynamic";

// AIAssistant is entirely client-only (chat UI + the local knowledge/search/
// conversation engine) and gates its own visibility behind a delayed event,
// so nothing it renders is needed for the initial server-rendered HTML.
// Splitting it into its own chunk keeps the whole assistant engine out of
// every page's first-load JS until it's actually about to appear.
const AIAssistant = dynamic(() => import("./AIAssistant"), { ssr: false });

export default AIAssistant;
