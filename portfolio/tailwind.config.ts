import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        "bg-soft": "var(--bg-soft)",
        panel: "var(--panel)",
        "panel-strong": "var(--panel-strong)",
        green: "var(--green)",
        "green-soft": "var(--green-soft)",
        text: "var(--text)",
        muted: "var(--muted)",
        "muted-dark": "var(--muted-dark)",
      },
      boxShadow: {
        neon: "0 0 30px rgba(91,255,74,0.12)",
        "neon-strong": "0 0 45px rgba(91,255,74,0.2)",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "hud-grid":
          "linear-gradient(rgba(91,255,74,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(91,255,74,0.07) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};

export default config;
