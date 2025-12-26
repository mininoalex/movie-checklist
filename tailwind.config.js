/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#8B5CF6',    // Violeta
        secondary: '#F59E0B',   // Dorado
        accent: '#10B981',      // Verde
      },
    },
  },
  plugins: [],
}