import type { Config } from "tailwindcss";

// Color tokens are CSS variables (RGB channels) so they can switch with the
// light/dark theme while still supporting Tailwind's /alpha modifiers.
const withVar = (v: string) => `rgb(var(${v}) / <alpha-value>)`;

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: withVar("--c-bg"),
        surface: withVar("--c-surface"),
        elevated: withVar("--c-elevated"),
        border: withVar("--c-border"),
        primary: {
          DEFAULT: withVar("--c-primary"),
          hover: withVar("--c-primary-hover"),
        },
        accent: {
          DEFAULT: withVar("--c-accent"),
          text: withVar("--c-accent-text"),
        },
        text: {
          primary: withVar("--c-text-primary"),
          secondary: withVar("--c-text-secondary"),
          tertiary: withVar("--c-text-tertiary"),
          muted: withVar("--c-text-muted"),
        },
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "system-ui", "sans-serif"],
        mono: ["var(--font-ibm-plex-mono)", "ui-monospace", "monospace"],
        serif: ["var(--font-libre-baskerville)", "Georgia", "serif"],
      },
      borderRadius: {
        md: "0.375rem",
      },
      boxShadow: {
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
