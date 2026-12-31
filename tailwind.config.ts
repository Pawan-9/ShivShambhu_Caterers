import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        maroon: {
          DEFAULT: "#6B1D2B",
          dark: "#3D0F18",
          light: "#8A2B3C",
        },
        gold: {
          DEFAULT: "#C59B5F",
          light: "#E6CFA8",
          dark: "#A37B42",
        },
        cream: {
          DEFAULT: "#FAF6F0",
          dark: "#F1E9DD",
        },
        ink: "#1F1815",
      },
      fontFamily: {
        heading: ["var(--font-heading)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
