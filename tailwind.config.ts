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
        forest: {
          50:  "#f2f8f2",
          100: "#e0f0e0",
          200: "#bfe0bf",
          300: "#8ec88e",
          400: "#5aaa5a",
          500: "#3a8a3a",
          600: "#2d6e2d",
          700: "#245724",
          800: "#1e451e",
          900: "#183818",
        },
        sand: {
          50:  "#fdfaf4",
          100: "#f9f3e3",
          200: "#f2e4c1",
          300: "#e8ce90",
          400: "#dbb25a",
          500: "#cc9a35",
          600: "#b07d28",
          700: "#8f6121",
          800: "#754f1e",
          900: "#61411c",
        },
        cream: "#fdfaf4",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        serif: ["Lora", "Georgia", "serif"],
      },
      borderRadius: {
        "4xl": "2rem",
      },
    },
  },
  plugins: [],
};

export default config;
