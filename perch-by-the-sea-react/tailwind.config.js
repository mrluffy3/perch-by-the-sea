/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sand: {
          50: '#FDFCF9',
          100: '#FAF7F2',
          200: '#F4EFE6',
          300: '#E7DDD0',
          400: '#D5C5B0',
        },
        teal: {
          DEFAULT: '#1B4D5C',
          50: '#F0F7F9',
          100: '#D9ECF0',
          600: '#1B4D5C',
          700: '#153E4A',
          800: '#0F2E37',
          900: '#0A1F25',
        },
        laterite: {
          DEFAULT: '#C86D51',
          50: '#FAF1ED',
          100: '#F5E2DA',
          500: '#C86D51',
          600: '#B3583D',
          700: '#96452D',
        },
        charcoal: {
          DEFAULT: '#2C2C2C',
          muted: '#5A5A5A',
          light: '#808080',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
