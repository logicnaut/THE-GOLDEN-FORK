/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          light: '#f1e2b0',
          DEFAULT: '#d4af37', // Classic Gold
          dark: '#aa8c2c',
        },
        charcoal: {
          light: '#2a2a2a',
          DEFAULT: '#121212',
          dark: '#0a0a0a',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'hero-pattern': "linear-gradient(to bottom, rgba(0,0,0,0.6), rgba(18,18,18,1)), url('https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=2070')",
      }
    },
  },
  plugins: [],
}
