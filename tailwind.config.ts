import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/content/**/*.{js,ts,jsx,tsx,mdx,md}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0B0C0B",
          2: "#121412",
          3: "#191C19",
        },
        bone: {
          DEFAULT: "#EAE6DB",
          dim: "#C3C0B6",
        },
        muted: "#8A8B80",
        faint: "#5F6159",
        mint: {
          DEFAULT: "#9ED1C1",
          deep: "#12463A",
        },
        line: "rgba(234,230,219,.10)",
        "line-soft": "rgba(234,230,219,.055)",
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', "Helvetica Neue", "Arial", "sans-serif"],
        prose: ["Newsreader", "Georgia", "Times New Roman", "serif"],
        mono: ['"IBM Plex Mono"', "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      fontSize: {
        "hero-title": ["clamp(2.6rem, 8.2vw, 7.4rem)", { lineHeight: "0.98", letterSpacing: "-0.035em", fontWeight: "200" }],
        "hero-lede": ["clamp(1rem, 1.5vw, 1.2rem)", { lineHeight: "1.65" }],
        "section-title": ["clamp(1.7rem, 3.6vw, 2.9rem)", { lineHeight: "1.05", letterSpacing: "-0.03em", fontWeight: "200" }],
        "project-title": ["clamp(1.6rem, 3.4vw, 2.6rem)", { lineHeight: "1.06", letterSpacing: "-0.03em", fontWeight: "200" }],
        "body-lg": ["clamp(1.02rem, 1.4vw, 1.18rem)", { lineHeight: "1.6" }],
        "body-md": ["clamp(0.98rem, 1.3vw, 1.12rem)", { lineHeight: "1.7" }],
        "body-sm": ["0.94rem", { lineHeight: "1.6" }],
        "detail": ["0.98rem", { lineHeight: "1.72" }],
        "label": ["11px", { letterSpacing: "0.16em", fontWeight: "400" }],
        "label-sm": ["10px", { letterSpacing: "0.12em" }],
        "mono-sm": ["11px", { letterSpacing: "0.14em" }],
        "mono-xs": ["10px", { letterSpacing: "0.16em" }],
        "fact": ["11px", { letterSpacing: "0.06em" }],
      },
      spacing: {
        "pad": "clamp(20px, 5vw, 72px)",
        "section-y": "clamp(70px, 11vh, 130px)",
        "section-y-sm": "clamp(56px, 9vh, 110px)",
      },
      maxWidth: {
        "content": "1240px",
      },
      borderRadius: {
        "card": "6px",
        "card-lg": "8px",
        "btn": "2px",
      },
      boxShadow: {
        "pulse-mint": "0 0 0 0 rgba(158, 209, 193, 0.55)",
        "pulse-mint-end": "0 0 0 9px rgba(158, 209, 193, 0)",
      },
      transitionDuration: {
        "smooth": "500ms",
        "fast": "250ms",
        "slow": "900ms",
      },
      transitionTimingFunction: {
        "ease-out-expo": "cubic-bezier(0.2, 0.7, 0.3, 1)",
      },
      animation: {
        "pulse-mint": "pulse-mint 2.8s ease-out infinite",
        "reveal": "reveal 0.9s cubic-bezier(0.2, 0.7, 0.3, 1) forwards",
      },
      keyframes: {
        "pulse-mint": {
          "0%": { boxShadow: "0 0 0 0 rgba(158, 209, 193, 0.5)" },
          "70%": { boxShadow: "0 0 0 9px rgba(158, 209, 193, 0)" },
          "100%": { boxShadow: "0 0 0 0 rgba(158, 209, 193, 0)" },
        },
        reveal: {
          "0%": { opacity: "0", transform: "translateY(22px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [
    require("@tailwindcss/typography"),
  ],
};

export default config;