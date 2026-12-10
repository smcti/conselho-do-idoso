/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{html,js}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Atkinson Hyperlegible"', 'Roboto', 'sans-serif'],
      },
      colors: {
        brand: { DEFAULT: '#0b6b7c', dark: '#084c59', light: '#e4f1f3' },
        accent: { DEFAULT: '#c2410c', dark: '#9a3412', light: '#fff0e6' },
        ink: '#1c2b30',
      },
    },
  },
  plugins: [require('@tailwindcss/aspect-ratio')],
}