/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'brand-yellow': '#FFC300',
        'brand-black': '#000000',
        'dark-charcoal': '#1a1a1a',
        'medium-charcoal': '#2a2a2a',
        'light-charcoal': '#3a3a3a',
      },
      fontFamily: {
        'geometric': ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
