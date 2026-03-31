/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#0f172a',
        'secondary': '#1a1f3a',
        'accent': '#00d9ff',
        'accent-dark': '#0aa8cc',
        'purple-accent': '#7c3aed',
        'pink-accent': '#ec4899',
      },
      backgroundImage: {
        'gradient-premium': 'linear-gradient(135deg, #0f172a 0%, #1a1f3a 50%, #0f172a 100%)',
        'gradient-accent': 'linear-gradient(135deg, #00d9ff 0%, #ec4899 100%)',
      },
      animation: {
        'pageEnter': 'pageEnter 0.4s ease-out',
        'fadeIn': 'fadeIn 0.3s ease-out',
        'slideInLeft': 'slideInLeft 0.5s ease-out',
        'slideInRight': 'slideInRight 0.5s ease-out',
        'slideInTop': 'slideInTop 0.4s ease-out',
        'glow': 'glow 2s ease-in-out infinite',
      },
      keyframes: {
        pageEnter: {
          'from': { opacity: '0', transform: 'translateY(20px)' },
          'to': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          'from': { opacity: '0' },
          'to': { opacity: '1' },
        },
        slideInLeft: {
          'from': { opacity: '0', transform: 'translateX(-30px)' },
          'to': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInRight: {
          'from': { opacity: '0', transform: 'translateX(30px)' },
          'to': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInTop: {
          'from': { opacity: '0', transform: 'translateY(-20px)' },
          'to': { opacity: '1', transform: 'translateY(0)' },
        },
        glow: {
          '0%, 100%': {
            textShadow: '0 0 5px rgba(0, 217, 255, 0.5)',
            boxShadow: '0 0 10px rgba(0, 217, 255, 0.3)',
          },
          '50%': {
            textShadow: '0 0 20px rgba(0, 217, 255, 0.8)',
            boxShadow: '0 0 20px rgba(0, 217, 255, 0.6)',
          },
        },
      },
    },
  },
  plugins: [],
  safelist: [
    'animate-pageEnter',
    'animate-fadeIn',
    'animate-slideInLeft',
    'animate-slideInRight',
    'animate-slideInTop',
    'animate-glow',
  ],
}
