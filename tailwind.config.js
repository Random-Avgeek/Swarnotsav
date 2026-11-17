/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: '#030303',
          900: '#050505',
          850: '#0a0805',
          800: '#140F07',
          700: '#1c160c',
          600: '#282013',
        },
        royalGold: {
          light: '#FCF6BA',
          base: '#D4AF37',
          metallic: '#BF953F',
          dark: '#B38728',
          deep: '#AA771C',
          antique: '#8A6014',
          glow: 'rgba(212, 175, 55, 0.25)',
        },
      },
      fontFamily: {
        display: ['"Cinzel Decorative"', 'serif'],
        cormorant: ['"Cormorant Garamond"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      backgroundImage: {
        'gold-metallic': 'linear-gradient(135deg, #BF953F 0%, #FCF6BA 25%, #B38728 50%, #FCF6BA 75%, #AA771C 100%)',
        'gold-metallic-soft': 'linear-gradient(135deg, rgba(191,149,63,0.3) 0%, rgba(252,246,186,0.5) 50%, rgba(170,119,28,0.3) 100%)',
        'gold-linear-bright': 'linear-gradient(90deg, #BF953F 0%, #FCF6BA 50%, #AA771C 100%)',
        'radial-gold-glow': 'radial-gradient(circle at 50% 50%, rgba(212, 175, 55, 0.15) 0%, rgba(5, 5, 5, 0) 70%)',
        'obsidian-gradient': 'linear-gradient(180deg, #050505 0%, #0d0a06 50%, #140F07 100%)',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        pulseGlow: {
          '0%, 100%': { filter: 'drop-shadow(0 0 8px rgba(212,175,55,0.4))' },
          '50%': { filter: 'drop-shadow(0 0 20px rgba(252,246,186,0.8))' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        ribbonWave1: {
          '0%': { transform: 'translate3d(0, 0, 0) rotate(0deg)' },
          '50%': { transform: 'translate3d(30px, -20px, 0) rotate(2deg)' },
          '100%': { transform: 'translate3d(0, 0, 0) rotate(0deg)' },
        },
        ribbonWave2: {
          '0%': { transform: 'translate3d(0, 0, 0) rotate(0deg)' },
          '50%': { transform: 'translate3d(-25px, 25px, 0) rotate(-2deg)' },
          '100%': { transform: 'translate3d(0, 0, 0) rotate(0deg)' },
        },
      },
      animation: {
        shimmer: 'shimmer 6s linear infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'float-slow': 'floatSlow 4s ease-in-out infinite',
        'ribbon-1': 'ribbonWave1 18s ease-in-out infinite',
        'ribbon-2': 'ribbonWave2 22s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
