// tailwind.config.js
const defaultTheme = require('tailwindcss/defaultTheme');

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        arabic: ['"Scheherazade New"', 'Amiri', 'Lateef', 'serif'],
        display: ['"Cormorant Garamond"', 'serif'],
        sans: ['"Inter"', ...defaultTheme.fontFamily.sans],
      },
      colors: {
        primary: {
          50: '#ecfdf5',
          100: '#d1fae5',
          200: '#a7f3d0',
          300: '#6ee7b7',
          400: '#34d399',
          500: '#10b981',
          600: '#059669', // Premium Emerald
          700: '#047857',
          800: '#065f46',
          900: '#064e3b',
          950: '#022c22',
        },
        secondary: {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b', // Gold
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
        },
        quran: {
          midnight: '#0f172a', // Dark Navy for Dark Mode
          royal: '#1e40af',
          gold: '#d4af37',
          cream: '#fef3c7',
          emerald: '#047857',
          sand: '#f5f5f4',
        },
        dark: {
          bg: '#0f172a',
          surface: '#1e293b',
        }
      },
    },
  },
  plugins: [],
}