/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        plate: '#FFC72C', // the yellow of a Chennai auto and its number plate
        ink: '#17302A',
        leaf: '#0B6E4F',
        sea: '#EAF2EE',
        brick: '#B83A26',
      },
      fontFamily: {
        head: ['Catamaran', 'sans-serif'],
        body: ['"Mukta Malar"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
