/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        hanse: {
          red: '#e30613',
          ink: '#151515',
          blue: '#2f86c7',
          mist: '#f4f7f9',
          line: '#d8e1e7',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        focus: '0 0 0 3px rgba(47, 134, 199, 0.22)',
      },
    },
  },
  plugins: [],
};
