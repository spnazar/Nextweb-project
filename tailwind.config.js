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
      backgroundImage: {
        'grid-pattern':
          "linear-gradient(rgba(155,77,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(155,77,255,0.05) 1px, transparent 1px)",
      },
      backgroundSize: {
        'grid': '60px 60px',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%':     { transform: 'translateY(-18px)' },
        },
        floatB: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%':     { transform: 'translateY(-24px)' },
        },
        pulseRing: {
          '0%,100%': { transform: 'scale(1)', opacity: '0.5' },
          '50%':     { transform: 'scale(1.08)', opacity: '0.9' },
        },
        marquee: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        spinSlow: {
          from: { transform: 'rotate(0deg)' },
          to:   { transform: 'rotate(360deg)' },
        },
        glowPulse: {
          '0%,100%': { opacity: '0.4' },
          '50%':     { opacity: '0.85' },
        },
      },
      animation: {
        'float':       'float 7s ease-in-out infinite',
        'float-b':     'floatB 9s ease-in-out infinite',
        'pulse-ring':  'pulseRing 3s ease-in-out infinite',
        'marquee':     'marquee 28s linear infinite',
        'spin-slow':   'spinSlow 20s linear infinite',
        'glow-pulse':  'glowPulse 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
