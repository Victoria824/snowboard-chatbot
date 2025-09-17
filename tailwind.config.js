/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'snow-blue': '#4A90E2',
        'snow-white': '#F8FAFC',
        'snow-gray': '#64748B',
      },
    },
  },
  plugins: [],
}
