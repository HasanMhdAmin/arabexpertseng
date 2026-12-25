/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#b3292e',
          'red-hover': '#961e23',
          'red-dark': '#7d151a',
          dark: '#323437',
          charcoal: '#222326',
          muted: '#5e5e5e',
          light: '#f8f9fa',
          surface: '#ffffff',
          border: '#e7e7e7',
        }
      },
      fontFamily: {
        sans: ['Roboto', 'system-ui', '-apple-system', 'sans-serif'],
        arabic: ['"Noto Sans Arabic"', '"Segoe UI"', 'Tahoma', 'Arial', 'sans-serif'],
        serif: ['"Roboto Slab"', 'Georgia', 'serif'],
      },
      boxShadow: {
        'card': '0 10px 30px -12px rgba(0, 0, 0, 0.12), 0 4px 25px 0 rgba(0, 0, 0, 0.08)',
        'btn': '0 4px 20px 0 rgba(179, 41, 46, 0.25)',
        'btn-hover': '0 14px 26px -12px rgba(179, 41, 46, 0.42), 0 4px 23px 0 rgba(0, 0, 0, 0.12)',
      }
    },
  },
  plugins: [],
}
