/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {},
  },
  plugins: [
    // small phones, or browser bars taking space: screens tighten up so nothing scrolls
    ({ addVariant }) => addVariant('short', '@media (max-height: 740px)'),
  ],
};
