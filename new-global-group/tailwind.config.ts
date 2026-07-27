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
        bg: {
          primary: "#05070B",
          secondary: "#0D1320",
        },
        gold: {
          DEFAULT: "#D6B04A",
          light: "#E8C96A",
          dark: "#B8942E",
          muted: "rgba(214,176,74,0.15)",
        },
        surface: "rgba(255,255,255,0.05)",
        "surface-hover": "rgba(255,255,255,0.08)",
        white: {
          DEFAULT: "#F7F7F7",
          muted: "#9EA7B3",
        },
      },
      fontFamily: {
        serif: ["Playfair Display", "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Cormorant Garamond", "Playfair Display", "serif"],
      },
      fontSize: {
        "display-xl": ["clamp(3rem, 8vw, 7rem)", { lineHeight: "1.0" }],
        "display-lg": ["clamp(2.5rem, 6vw, 5rem)", { lineHeight: "1.05" }],
        "display-md": ["clamp(2rem, 4vw, 3.5rem)", { lineHeight: "1.1" }],
      },
      spacing: {
        "section": "clamp(5rem, 10vw, 10rem)",
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "float-slow": "float 8s ease-in-out infinite",
        "float-fast": "float 4s ease-in-out infinite",
        "pulse-gold": "pulseGold 3s ease-in-out infinite",
        "spin-slow": "spin 20s linear infinite",
        "orbit": "orbit 15s linear infinite",
        "glow-pulse": "glowPulse 3s ease-in-out infinite",
        "gradient-shift": "gradientShift 8s ease infinite",
        "noise": "noise 0.5s steps(1) infinite",
        "shimmer": "shimmer 2.5s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        pulseGold: {
          "0%, 100%": { opacity: "0.4", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.05)" },
        },
        orbit: {
          "0%": { transform: "rotate(0deg) translateX(200px) rotate(0deg)" },
          "100%": { transform: "rotate(360deg) translateX(200px) rotate(-360deg)" },
        },
        glowPulse: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(214,176,74,0.3)" },
          "50%": { boxShadow: "0 0 60px rgba(214,176,74,0.8), 0 0 100px rgba(214,176,74,0.3)" },
        },
        gradientShift: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        noise: {
          "0%, 100%": { transform: "translate(0, 0)" },
          "10%": { transform: "translate(-2px, 2px)" },
          "20%": { transform: "translate(2px, -2px)" },
          "30%": { transform: "translate(-1px, -1px)" },
          "40%": { transform: "translate(2px, 1px)" },
          "50%": { transform: "translate(-1px, 2px)" },
          "60%": { transform: "translate(1px, -2px)" },
          "70%": { transform: "translate(2px, 2px)" },
          "80%": { transform: "translate(-2px, -1px)" },
          "90%": { transform: "translate(1px, 1px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "gold-shimmer": "linear-gradient(90deg, transparent 25%, rgba(214,176,74,0.4) 50%, transparent 75%)",
      },
      backdropBlur: {
        "xs": "2px",
        "glass": "20px",
        "heavy": "40px",
      },
      boxShadow: {
        "gold": "0 0 30px rgba(214,176,74,0.3), 0 0 60px rgba(214,176,74,0.1)",
        "gold-strong": "0 0 50px rgba(214,176,74,0.5), 0 0 100px rgba(214,176,74,0.2)",
        "glass": "0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1)",
        "glass-hover": "0 16px 64px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.15)",
        "card": "0 4px 24px rgba(0,0,0,0.3)",
        "card-hover": "0 20px 60px rgba(0,0,0,0.5)",
      },
      transitionTimingFunction: {
        "expo-out": "cubic-bezier(0.16, 1, 0.3, 1)",
        "spring": "cubic-bezier(0.34, 1.56, 0.64, 1)",
        "smooth": "cubic-bezier(0.4, 0, 0.2, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
