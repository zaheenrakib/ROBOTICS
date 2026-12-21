/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: '#0a0e20',
        'electric-blue': '#39ff14',
        'cyan': '#00ffff',
        'dark-bg': '#050813',
        'glass-bg': 'rgba(5, 8, 19, 0.6)',
        'glass-border': 'rgba(56, 184, 229, 0.2)',
      },
    },
  },
  plugins: [],
}