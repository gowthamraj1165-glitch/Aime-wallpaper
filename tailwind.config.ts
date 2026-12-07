import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: { 950: "#0B0D1A", 900: "#11142A", 800: "#1A1E3B", 700: "#272C52" },
        sakura: { 300: "#FFB3CB", 400: "#FF8FB1", 500: "#F5628F" },
        paper: "#F3EFFA",
      },
      fontFamily: { sans: ["var(--font-sans)", "system-ui", "sans-serif"] },
      keyframes: {
        shimmer: { "100%": { transform: "translateX(100%)" } },
      },
      animation: { shimmer: "shimmer 1.6s infinite" },
    },
  },
  plugins: [],
};

export default config;
