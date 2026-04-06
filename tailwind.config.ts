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
        gold: {
          50: '#F9F4E8', 100: '#F0E6C8', 200: '#E6D4A5', 300: '#DCC182',
          400: '#D4AF5F', 500: '#C99F4D', 600: '#B58F45', 700: '#967639',
          800: '#7D6232', 900: '#68522B',
        },
        luxury: {
          dark: '#1A1A1A',
          gray: '#2D2D2D',
          light: '#F5F5F5',
        }
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'serif'],
        sans: ['var(--font-inter)', 'sans-serif'],
      },
      boxShadow: {
        'luxury': '0 10px 40px -10px rgba(0,0,0,0.1)',
        'gold': '0 4px 20px rgba(201, 159, 77, 0.3)',
      }
    },
  },
  plugins: [],
};
export default config;