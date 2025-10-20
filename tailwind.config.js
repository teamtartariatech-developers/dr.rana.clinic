/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        primary: '#D71212',
        secondary: '#613F75',
        dark: '#040403',
        light: '#FDFFFC',
      },
    },
  },
  plugins: [],
};
