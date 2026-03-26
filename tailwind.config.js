/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body:    ['DM Sans', 'sans-serif'],
        mono:    ['Space Mono', 'monospace'],
      },
      colors: {
        brand: {
          pink:   '#FF2D78',
          violet: '#9B4DFF',
          cyan:   '#00E5FF',
          dark:   '#050510',
          card:   '#0D0D1F',
        },
      },
      keyframes: {
        marquee: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        spinSlow: {
          from: { transform: 'rotate(0deg)' },
          to:   { transform: 'rotate(360deg)' },
        },
        spinSlowR: {
          from: { transform: 'rotate(0deg)' },
          to:   { transform: 'rotate(-360deg)' },
        },
        glowPulse: {
          '0%,100%': { opacity: '0.4' },
          '50%':     { opacity: '0.85' },
        },
        pulseRing: {
          '0%,100%': { transform: 'scale(1)', opacity: '0.5' },
          '50%':     { transform: 'scale(1.1)', opacity: '1' },
        },
        countUp: {
          from: { opacity: '0', transform: 'translateY(10px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'marquee':      'marquee 30s linear infinite',
        'spin-slow':    'spinSlow 22s linear infinite',
        'spin-slow-r':  'spinSlowR 30s linear infinite',
        'glow-pulse':   'glowPulse 3s ease-in-out infinite',
        'pulse-ring':   'pulseRing 2.5s ease-in-out infinite',
        'count-up':     'countUp 0.6s ease forwards',
      },
    },
  },
  plugins: [],
}
