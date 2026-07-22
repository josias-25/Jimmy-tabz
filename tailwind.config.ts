import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        night: "#08080a",
        charcoal: "#121216",
        panel: "#17171d",
        silver: "#c3c7d1",
        crimson: "#e11d48",
        ember: "#9f1239",
        royal: "#7c3aed",
        neon: "#22d3ee",
      },
      fontFamily: {
        display: ["var(--font-display)", "Impact", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 40px -8px rgba(225, 29, 72, 0.55)",
        "glow-purple": "0 0 40px -8px rgba(124, 58, 237, 0.55)",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
