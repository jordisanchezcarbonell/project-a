import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "rgb(var(--background) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        "surface-2": "rgb(var(--surface-2) / <alpha-value>)",
        foreground: "rgb(var(--foreground) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        border: "rgb(var(--border) / <alpha-value>)",
        primary: {
          DEFAULT: "rgb(var(--primary) / <alpha-value>)",
          foreground: "rgb(var(--primary-foreground) / <alpha-value>)",
        },
        aqua: {
          DEFAULT: "rgb(var(--aqua) / <alpha-value>)",
          foreground: "rgb(var(--aqua-foreground) / <alpha-value>)",
        },
        coral: {
          DEFAULT: "rgb(var(--coral) / <alpha-value>)",
          foreground: "rgb(var(--coral-foreground) / <alpha-value>)",
        },
        sand: "rgb(var(--sand) / <alpha-value>)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 0.35rem)",
        sm: "calc(var(--radius) - 0.6rem)",
      },
      boxShadow: {
        soft: "0 1px 2px rgb(23 42 51 / 0.04), 0 8px 24px rgb(23 42 51 / 0.06)",
        "soft-lg": "0 4px 12px rgb(23 42 51 / 0.06), 0 24px 48px rgb(23 42 51 / 0.10)",
      },
    },
  },
  plugins: [],
};

export default config;
