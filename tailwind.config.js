/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        midnight: '#0B0F0E',
        obsidian: '#0F1513',
        emeraldDeep: '#0F3D32',
        emeraldBright: '#185A4A',
        gold: '#D4A857',
        goldLight: '#E8C988',
        ivory: '#F4EFE6',
        mist: '#8A9490',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Manrope"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        editorial: '0.24em',
        widestPlus: '0.32em',
      },
      boxShadow: {
        goldGlow: '0 0 40px -10px rgba(212, 168, 87, 0.35)',
        glass: '0 24px 60px -15px rgba(0, 0, 0, 0.65)',
      },
    },
  },
  plugins: [],
};
