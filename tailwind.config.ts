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
        void: "#05070D",
        surface: "#0A0F1C",
        panel: "#0D1424",
        line: "#1B2740",
        cyan: {
          DEFAULT: "#4FE3FF",
          soft: "#8FF0FF",
          dim: "#1B4B57",
        },
        violet: {
          DEFAULT: "#8B6BFF",
          soft: "#B39CFF",
        },
        magenta: {
          DEFAULT: "#FF5FC1",
        },
        ink: {
          DEFAULT: "#EAF2FF",
          muted: "#8695B3",
          faint: "#4C5877",
        },
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
        mono: ["var(--font-mono)"],
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(to bottom, transparent, rgba(5,7,13,0.9) 85%), repeating-linear-gradient(0deg, rgba(79,227,255,0.06) 0px, rgba(79,227,255,0.06) 1px, transparent 1px, transparent 48px), repeating-linear-gradient(90deg, rgba(79,227,255,0.06) 0px, rgba(79,227,255,0.06) 1px, transparent 1px, transparent 48px)",
      },
      boxShadow: {
        glow: "0 0 40px rgba(79,227,255,0.25)",
        "glow-violet": "0 0 40px rgba(139,107,255,0.25)",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
