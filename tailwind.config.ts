import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#FAF9F6",
        ink: "#1A1A1A",
        terracotta: "#B4654A",
        "terracotta-soft": "#C67F66",
        muted: "#6B6862",
        hairline: "#E4E1DA",
        hotpink: "#FF69B4",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        label: "0.18em",
      },
      transitionTimingFunction: {
        heavy: "cubic-bezier(0.16, 1, 0.3, 1)",
        "heavy-in": "cubic-bezier(0.7, 0, 0.84, 0)",
      },
      maxWidth: {
        editorial: "78rem",
      },
    },
  },
  plugins: [],
};

export default config;
