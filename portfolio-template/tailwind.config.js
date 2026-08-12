/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      animation: {
        'fade-in': 'fadeIn 1s ease-in-out',
        'fadeIn': 'fadeInModal 0.3s ease-out forwards',
        'fadeOut': 'fadeOutModal 0.3s ease-in forwards',
        'scaleIn': 'scaleInModal 0.3s ease-out forwards',
        'scaleOut': 'scaleOutModal 0.3s ease-in forwards',
        'bounce': 'bounce 2s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInModal: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeOutModal: {
          '0%': { opacity: '1' },
          '100%': { opacity: '0' },
        },
        scaleInModal: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        scaleOutModal: {
          '0%': { opacity: '1', transform: 'scale(1)' },
          '100%': { opacity: '0', transform: 'scale(0.95)' },
        },
      }
    },
  },
  plugins: [
    require('tailwindcss-animate'),
  ],
}