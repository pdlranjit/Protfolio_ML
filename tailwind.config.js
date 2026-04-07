/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'himalayan-blue': '#003366',
        'nepal-crimson': '#DC1F26',
        'sunset-gold': '#FFC107',
        'evergreen': '#2E8B57',
        'light-ivory': '#FAF9F6',
        'charcoal-gray': '#333333',
      },
    },
  },
  plugins: [],
};
