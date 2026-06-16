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
        // Surfaces (dark stone theme)
        bg: "#1c1917",
        surface: "#292524",
        elevated: "#44403c",
        border: "#44403c",
        // Primary — crimson
        primary: {
          DEFAULT: "#b91c1c",
          hover: "#ef4444",
        },
        // Accent — amber/gold
        accent: {
          DEFAULT: "#b45309",
          text: "#fef3c7",
        },
        // Text scale
        text: {
          primary: "#ffffff",
          secondary: "#ededec",
          tertiary: "#cfcdca",
          muted: "#a7a4a0",
        },
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "system-ui", "sans-serif"],
        mono: ["var(--font-ibm-plex-mono)", "ui-monospace", "monospace"],
        serif: ["var(--font-libre-baskerville)", "Georgia", "serif"],
      },
      borderRadius: {
        // Tight, small radius as the project default
        md: "0.375rem",
      },
      boxShadow: {
        // Soft, neutral drop shadows only — no colored glows / gradients
        soft: "0 1px 2px rgba(0, 0, 0, 0.35), 0 6px 16px rgba(0, 0, 0, 0.28)",
        "soft-lg": "0 4px 10px rgba(0, 0, 0, 0.4), 0 18px 40px rgba(0, 0, 0, 0.32)",
      },
      keyframes: {
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        pulseDot: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.35" },
        },
        flow: {
          to: { strokeDashoffset: "-260" },
        },
      },
      animation: {
        blink: "blink 1s step-end infinite",
        pulseDot: "pulseDot 1.4s ease-in-out infinite",
        flow: "flow 3.4s linear infinite",
        "flow-fast": "flow 1.15s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
