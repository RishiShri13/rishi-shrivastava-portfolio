import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#0a0908",
        "bg-2": "#131110",
        charcoal: "#1a1815",
        "off-white": "#f3efe6",
        "off-white-dim": "#c9c4b7",
        orange: "#ff7a45",
        "orange-dim": "#c65a2e",
        cyan: "#5fd9df",
        muted: "#726c5e",
        line: "rgba(243,239,230,0.1)",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jbmono)", "monospace"],
      },
      keyframes: {
        pulse2: {
          "0%, 100%": { transform: "scale(1)", opacity: "1" },
          "50%": { transform: "scale(1.6)", opacity: "0.5" },
        },
        kenburns: {
          "0%": { transform: "scale(1.06) translate(0,0)" },
          "100%": { transform: "scale(1.13) translate(-1.2%,-1%)" },
        },
        scan: {
          "0%": { top: "-40%" },
          "50%": { top: "100%" },
          "100%": { top: "-40%" },
        },
        gridpan: {
          from: { backgroundPosition: "0 0" },
          to: { backgroundPosition: "58px 58px" },
        },
      },
      animation: {
        pulse2: "pulse2 1.4s ease-in-out infinite",
        kenburns: "kenburns 14s ease-in-out infinite alternate",
        scan: "scan 6s ease-in-out infinite",
        gridpan: "gridpan 34s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
