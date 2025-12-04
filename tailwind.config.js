/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0f172a', // Slate 900 (Deep Navy)
          light: '#1e293b',   // Slate 800
          dark: '#020617',    // Slate 950
        },
        secondary: {
          DEFAULT: '#334155', // Slate 700
          light: '#475569',   // Slate 600
          dark: '#1e293b',    // Slate 800
        },
        accent: {
          DEFAULT: '#d4af37', // Metallic Gold
          light: '#fcd34d',   // Amber 300
          dark: '#b45309',    // Amber 700
        },
        silver: {
          DEFAULT: '#cbd5e1', // Slate 300
          light: '#e2e8f0',   // Slate 200
          dark: '#64748b',    // Slate 500
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
