import type { Config } from "tailwindcss";
import defaultTheme from "tailwindcss/defaultTheme";

const withAlpha = (name: string) => `rgb(var(${name}) / <alpha-value>)`;

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    container: { center: true, padding: "1.5rem" },
    extend: {
      colors: {
        bg: withAlpha("--bg-rgb"),
        surface: withAlpha("--surface-rgb"),
        inner: withAlpha("--inner-rgb"),
        line: "var(--border)",
        "line-strong": "var(--line)",
        fg: withAlpha("--fg-rgb"),
        muted: "var(--muted)",
        subtle: "var(--subtle)",
        accent: withAlpha("--accent-rgb"),
        "accent-strong": "var(--accent-strong)",
        "accent-text": "var(--accent-text)",
        "on-accent": "var(--on-accent)",
        live: "#4ADE80",
      },
      fontFamily: {
        display: ["var(--font-display)", ...defaultTheme.fontFamily.sans],
        sans: ["var(--font-body)", ...defaultTheme.fontFamily.sans],
        mono: ["var(--font-mono)", ...defaultTheme.fontFamily.mono],
      },
      borderRadius: { tile: "1.375rem" },
      boxShadow: { glow: "var(--glow)" },
      maxWidth: { site: "75rem" },
      transitionTimingFunction: { out: "cubic-bezier(.2,.7,.2,1)" },
      keyframes: {
        pulse_dot: {
          "0%,100%": { boxShadow: "0 0 0 0 rgba(74,222,128,.45)" },
          "50%": { boxShadow: "0 0 0 6px rgba(74,222,128,0)" },
        },
      },
      animation: { "pulse-dot": "pulse_dot 2.4s ease-in-out infinite" },
    },
  },
  plugins: [],
};

export default config;
