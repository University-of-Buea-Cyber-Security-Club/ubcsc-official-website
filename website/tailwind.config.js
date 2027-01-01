/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html", "./pages/**/*.html", "./assets/js/**/*.js"],
  theme: {
    extend: {
      colors: {
        ink: "#04070F",
        navy: {
          950: "#03060D",
          900: "#050A14",
          800: "#070E1C",
          700: "#0A1424",
          600: "#0E1B30",
        },
        brand: {
          50: "#EEF4FF",
          100: "#D9E6FF",
          200: "#B8D0FF",
          300: "#8AB1FF",
          400: "#5B8CFF",
          500: "#2F6BFF",
          600: "#1F55E8",
          700: "#1943BA",
          800: "#163993",
          900: "#152F73",
        },
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        display: ["Sora", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      maxWidth: {
        container: "1240px",
      },
      boxShadow: {
        glow: "0 0 70px -10px rgba(47,107,255,.45)",
        card: "0 24px 60px -32px rgba(4,7,15,.45)",
        pill: "0 12px 30px -12px rgba(47,107,255,.65)",
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(100deg,#5B8CFF 0%,#2F6BFF 45%,#1F55E8 100%)",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "none" },
        },
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        "fade-up": "fade-up .8s cubic-bezier(.16,1,.3,1) both",
      },
    },
  },
  plugins: [],
};
