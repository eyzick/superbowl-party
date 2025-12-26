/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        field: {
          dark: '#1a472a',
          DEFAULT: '#228B22',
          light: '#2d5a3d',
        },
        football: {
          DEFAULT: '#8B4513',
          light: '#A0522D',
        },
        gold: {
          DEFAULT: '#FFD700',
          dark: '#DAA520',
        },
        coral: '#FF6B35',
        teal: '#4ECDC4',
        cream: '#FFF8E7',
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'sans-serif'],
        body: ['"Outfit"', 'sans-serif'],
      },
      animation: {
        'float': 'float 4s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'slide-up': 'slide-up 0.5s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-20px) rotate(10deg)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(255, 215, 0, 0.5)' },
          '50%': { boxShadow: '0 0 40px rgba(255, 215, 0, 0.8)' },
        },
        'slide-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      backgroundImage: {
        'field-gradient': 'linear-gradient(180deg, #1a472a 0%, #228B22 50%, #1a472a 100%)',
        'gold-gradient': 'linear-gradient(135deg, #FFD700 0%, #DAA520 100%)',
      },
    },
  },
  plugins: [],
}

