/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class', // 👈 important
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#000000', // solid black
          dark: '#000000',  // solid black
        },
        accent: {
          DEFAULT: '#00ff88', // neon green accent
          light: '#4aff9e',
          dark: '#007a47',
        },
      },
      backgroundImage: {
        'gradient-black': 'linear-gradient(135deg, #000000 0%, #000000 100%)', // solid black gradient
      },
    },
  },
  plugins: [],
}
