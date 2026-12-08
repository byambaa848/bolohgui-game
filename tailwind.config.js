/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        felt: '#F7F3EA',
        terracotta: '#B83B2A',
        navy: '#1E2A3A',
        ochre: '#D49A2A',
        sage: '#B9C5A0',
        good: '#1D6F42',
        bad: '#B91C1C',
      },
      fontFamily: {
        sans: ['Manrope', 'Montserrat', 'system-ui', 'sans-serif'],
        display: ['Montserrat', 'Manrope', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
