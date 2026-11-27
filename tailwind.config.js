/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        river: {
          50: '#eef7f7',
          100: '#d7ecec',
          200: '#aed9da',
          300: '#7dbfc2',
          400: '#4a9fa5',
          500: '#2b828a',
          600: '#1c6a73',
          700: '#15565f',
          800: '#0f454f',
          900: '#0a3540',
          950: '#06222b',
        },
        aqua: '#1fb6a6',
        sand: '#f6ecd9',
        sanddark: '#e9dcc0',
        ink: '#122a33',
        amberalert: '#e8a33d',
        danger: '#d64541',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        body: ['Manrope', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(10,53,64,0.08), 0 8px 24px -12px rgba(10,53,64,0.18)',
        lift: '0 2px 4px rgba(10,53,64,0.1), 0 16px 32px -16px rgba(10,53,64,0.28)',
      },
    },
  },
  plugins: [],
};
