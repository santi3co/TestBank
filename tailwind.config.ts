import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#1B3A6B",
          50: "#e8edf5",
          100: "#c5d1e8",
          200: "#9fb3d8",
          300: "#7895c8",
          400: "#5c7ebc",
          500: "#1B3A6B",
          600: "#163060",
          700: "#112553",
          800: "#0c1b3d",
          900: "#070e25",
        },
        accent: {
          DEFAULT: "#2563EB",
          50: "#eff6ff",
          500: "#2563EB",
          600: "#1d4ed8",
        },
        success: "#059669",
        danger: "#DC2626",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "Inter", "sans-serif"],
      },
      borderRadius: {
        card: "12px",
      },
    },
  },
  plugins: [],
};

export default config;
