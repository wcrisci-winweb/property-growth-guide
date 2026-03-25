import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#050608",
        surface: "#0b0d10",
        gold: {
          DEFAULT: "#d4af37",
          soft: "#f1dd9b",
          muted: "#8c7a3b",
        },
        silver: {
          DEFAULT: "#c0c0c0",
          soft: "#e0e0e0",
          muted: "#9ca3af",
        },
      },
      boxShadow: {
        "glow-gold":
          "0 0 0 1px rgba(212, 175, 55, 0.35), 0 18px 45px rgba(0, 0, 0, 0.75)",
      },
      borderRadius: {
        xl: "1rem",
      },
    },
  },
  plugins: [],
};

export default config;

