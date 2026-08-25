/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0A1128",
          50: "#E6E8EE",
          100: "#C2C6D6",
          200: "#9BA1B8",
          300: "#6E7691",
          400: "#47536C",
          500: "#2A3350",
          600: "#1B2238",
          700: "#11182B",
          800: "#0A1128",
          900: "#060A1A",
        },
        brand: {
          DEFAULT: "#6C5CE7",
          50: "#F2F0FE",
          100: "#E4E0FD",
          200: "#C9C0FB",
          300: "#AD9FF9",
          400: "#927EF6",
          500: "#6C5CE7",
          600: "#5643D4",
          700: "#4233A8",
          800: "#2E2478",
          900: "#1B1549",
        },
        gold: {
          DEFAULT: "#FFD700",
          50: "#FFFBE6",
          100: "#FFF6CC",
          200: "#FFED99",
          300: "#FFE34D",
          400: "#FFD700",
          500: "#E6C200",
          600: "#B39800",
        },
        surface: "#F8F9FA",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "Segoe UI", "Roboto", "sans-serif"],
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
      boxShadow: {
        soft: "0 4px 20px -2px rgba(10, 17, 40, 0.08)",
        card: "0 10px 40px -12px rgba(10, 17, 40, 0.12)",
        glow: "0 0 40px -8px rgba(108, 92, 231, 0.45)",
        "glow-gold": "0 0 30px -6px rgba(255, 215, 0, 0.4)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.6" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.5s ease-out both",
        "pulse-soft": "pulse-soft 2.5s ease-in-out infinite",
        shimmer: "shimmer 3s linear infinite",
      },
    },
  },
  plugins: [],
};
