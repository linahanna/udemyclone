/** @type { originality: '100%' } */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"SF Pro Display"', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        udemy: {
          purple: '#A435F0',
          dark: '#1C1D1F',
          gray: '#6A6F73',
        }
      }
    },
  },
  plugins: [],
}