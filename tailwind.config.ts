import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // 🎯 Brand Colors
        primary: "#14532D",     // Deep premium green
        accent: "#22C55E",      // Bright green

        // 🎨 UI Colors
        background: "#F8FAFC",  // Soft modern background
        surface: "#FFFFFF",     // Cards

        // 🧱 Borders & Text
        border: "#E2E8F0",
        text: "#0F172A",
        muted: "#64748B",

        // 🚨 States
        success: "#16A34A",
        danger: "#DC2626",
        warning: "#F59E0B",
      },

      // ✨ Modern Shadows
      boxShadow: {
        soft: "0 10px 30px rgba(0,0,0,0.05)",
        card: "0 4px 20px rgba(0,0,0,0.05)",
      },

      // 🧊 Glass Effect Blur
      backdropBlur: {
        xs: "2px",
      },

      // 🔤 Font (optional upgrade)
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;