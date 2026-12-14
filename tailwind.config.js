/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#061326',
          900: '#0B1F3A',
          800: '#122D52',
          700: '#1B3E6E',
          600: '#25528F',
        },
        gold: {
          300: '#F8DF7B',
          400: '#F2C94C',
          500: '#E5B225',
          600: '#C49212',
        },
        alabaster: '#FAFAF8',
        parchment: '#F3F1EC',
      },
      fontFamily: {
        serif: ['Newsreader', 'Georgia', 'serif'],
        sans: ['Plus Jakarta Sans', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        editorial: '0 20px 50px -15px rgba(11, 31, 58, 0.12)',
        card: '0 4px 24px -4px rgba(11, 31, 58, 0.08)',
      },
    },
  },
  plugins: [],
};
