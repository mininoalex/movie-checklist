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
        // Complementarios y estados
        bgDark: '#0F172A',
        bgMid: '#1E293B',
        bgLight: '#334155',
        textMuted: '#94A3B8',
        textSoft: '#CBD5E1',
        textLight: '#F1F5F9',
        success: '#22C55E',
        warning: '#EAB308',
        danger: '#EF4444',
      },
    },
  },
  plugins: [],
}