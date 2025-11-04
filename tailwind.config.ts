import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#001f3f',
          50: '#bed1f0',
          100: '#a8c4ed',
          200: '#92b7ea',
          300: '#7caae7',
          400: '#669de4',
          500: '#5090e1',
          600: '#3a83de',
          700: '#2476db',
          800: '#1e69c8',
          900: '#001f3f',
        },
      },
    },
  },
  plugins: [],
};

export default config;
