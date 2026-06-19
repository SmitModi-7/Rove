import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0a0a0a",
        surface: {
          DEFAULT: "#18181b",
          elevated: "#1c1c1f",
        },
        border: {
          DEFAULT: "#27272a",
          hover: "#3f3f46",
        },
        accent: {
          DEFAULT: "#f59e0b",
          hover: "#d97706",
          muted: "rgba(245, 158, 11, 0.12)",
        },
        foreground: {
          DEFAULT: "#fafafa",
          muted: "#a1a1aa",
          subtle: "#52525b",
        },
      },
      boxShadow: {
        card: "0 0 0 1px rgba(255,255,255,0.04), 0 8px 24px rgba(0,0,0,0.4)",
        "card-hover":
          "0 0 0 1px rgba(245,158,11,0.15), 0 12px 32px rgba(0,0,0,0.5)",
        glow: "0 0 0 3px rgba(245, 158, 11, 0.25)",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        shimmer: "shimmer 1.5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
