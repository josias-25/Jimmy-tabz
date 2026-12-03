import type { Config } from "tailwindcss";

/*
 * Palette adapted from the MotionSites "Verra Events" design: pure black,
 * hairline white frames, and a vortex that runs from deep magenta through
 * red to ember orange. The rose and violet scales are remapped onto that
 * range so every existing accent picks up the new look.
 */
const ember = {
  50: "#fff4ef",
  100: "#ffe6d6",
  200: "#ffcdb5",
  300: "#ffb48c",
  400: "#ff8f62",
  500: "#ff5a3c",
  600: "#e8402f",
  700: "#b8261e",
  800: "#861a16",
  900: "#5c120f",
  950: "#360907",
};

const magenta = {
  50: "#fff1f6",
  100: "#ffdbe8",
  200: "#ffb8d1",
  300: "#ff8fb9",
  400: "#ff5d96",
  500: "#e0346f",
  600: "#b01e50",
  700: "#8c1740",
  800: "#6b1231",
  900: "#4a0c22",
  950: "#2e0715",
};

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        night: "#000000",
        charcoal: "#070708",
        panel: "#0c0c0e",
        silver: "#c3c7d1",
        cream: "#fffaf6",
        rose: ember,
        violet: magenta,
        fuchsia: magenta,
      },
      fontFamily: {
        display: ["var(--font-body)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 40px -8px rgba(255, 110, 60, 0.55)",
        "glow-purple": "0 0 40px -8px rgba(224, 52, 111, 0.55)",
      },
    },
  },
  plugins: [],
};

export default config;
