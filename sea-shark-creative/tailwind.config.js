/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        abyss: '#040B1A',
        deep: '#08142B',
        ocean: '#0B2D70',
        cobalt: '#14449E',
        sand: '#F5E8D6',
        'sand-muted': '#D7C7B2',
        charcoal: '#172033',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'abyss-gradient': 'radial-gradient(ellipse at 50% 0%, rgba(20, 68, 158, 0.28) 0%, rgba(8, 20, 43, 0.9) 55%, #040B1A 100%)',
      },
    },
  },
  plugins: [],
}
