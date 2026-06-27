/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/client/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ['"Instrument Serif"', 'serif'],
        body: ['Barlow', 'sans-serif'],
      },
      colors: {
        bg: '#08111F',
        accent: '#5EEAD4',
        purple: '#A78BFA',
        blue: '#60A5FA',
        success: '#4ADE80',
      },
      borderRadius: {
        DEFAULT: '9999px',
        xl: '24px',
        '2xl': '32px',
      }
    }
  },
  plugins: [],
}
