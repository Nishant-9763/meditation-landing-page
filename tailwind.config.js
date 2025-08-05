/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        sage: {
          50: '#f6f7f6',
          100: '#e3e8e3',
          200: '#c7d2c7',
          300: '#a3b4a3',
          400: '#7d927d',
          500: '#5f7a5f',
          600: '#4a604a',
          700: '#3d4f3d',
          800: '#334033',
          900: '#2b352b',
        },
      },
      animation: {
        'fade-in': 'fadeIn 1s ease-in-out',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};