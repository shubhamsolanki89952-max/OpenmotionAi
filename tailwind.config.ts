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
        gold: {
          50: "#FFF9E6",
          100: "#FFF0B3",
          200: "#FFE066",
          300: "#FFD700",
          400: "#F5C800",
          500: "#D4AF37",
          600: "#B8860B",
          700: "#9A6F00",
          800: "#7A5800",
          900: "#5C4200",
        },
        dark: {
          50: "#2A2A2A",
          100: "#222222",
          200: "#1A1A1A",
          300: "#141414",
          400: "#0F0F0F",
          500: "#0A0A0A",
          600: "#050505",
          700: "#000000",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #D4AF37 0%, #FFD700 50%, #B8860B 100%)",
        "dark-gradient": "linear-gradient(180deg, #0A0A0A 0%, #141414 100%)",
        "card-gradient": "linear-gradient(145deg, #1A1A1A 0%, #111111 100%)",
      },
      boxShadow: {
        gold: "0 0 20px rgba(212, 175, 55, 0.3)",
        "gold-sm": "0 0 10px rgba(212, 175, 55, 0.2)",
        "gold-lg": "0 0 40px rgba(212, 175, 55, 0.4)",
        dark: "0 4px 24px rgba(0, 0, 0, 0.8)",
      },
      animation: {
        "pulse-gold": "pulse-gold 2s ease-in-out infinite",
        shimmer: "shimmer 2s linear infinite",
        "spin-slow": "spin 3s linear infinite",
      },
      keyframes: {
        "pulse-gold": {
          "0%, 100%": { boxShadow: "0 0 10px rgba(212, 175, 55, 0.2)" },
          "50%": { boxShadow: "0 0 30px rgba(212, 175, 55, 0.6)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
