import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#F6F7F9",
        line: "#E5E7EB",
        "line-strong": "#D0D5DD",
        ink: "#0A0F1C",
        body: "#3D4757",
        muted: "#5F6B7C",
        brand: {
          DEFAULT: "#2F54EB",
          ink: "#1F3FC4",
          soft: "#EEF2FF",
          violet: "#6E56CF",
        },
        night: {
          DEFAULT: "#0A0F1C",
          2: "#111827",
          line: "rgba(255,255,255,0.10)",
          text: "#AEB8C7",
        },
        live: { DEFAULT: "#12805C", soft: "#E8F6F0" },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      maxWidth: { page: "78rem" },
      boxShadow: {
        card: "0 1px 2px rgba(10,15,28,0.04), 0 4px 16px -4px rgba(10,15,28,0.06)",
        lift: "0 2px 4px rgba(10,15,28,0.04), 0 24px 48px -16px rgba(10,15,28,0.18)",
        float: "0 1px 2px rgba(10,15,28,0.06), 0 12px 32px -8px rgba(10,15,28,0.20)",
        glow: "0 0 0 1px rgba(47,84,235,0.10), 0 12px 40px -12px rgba(47,84,235,0.45)",
      },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(14px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        pulse2: { "0%,100%": { opacity: "1" }, "50%": { opacity: "0.35" } },
      },
      animation: {
        marquee: "marquee 38s linear infinite",
        "fade-up": "fade-up 0.8s cubic-bezier(0.16,1,0.3,1) both",
        pulse2: "pulse2 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
