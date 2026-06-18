/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        neon: { cyan: '#00d4ff', purple: '#a855f7', green: '#39ff14' },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        glow: 'glow 2s ease-in-out infinite',
        'pulse-dot': 'pulseDot 2s ease-in-out infinite',
      },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
        glow: { '0%,100%': { boxShadow: '0 0 12px rgba(0,212,255,.3)' }, '50%': { boxShadow: '0 0 28px rgba(0,212,255,.7)' } },
        pulseDot: { '0%,100%': { opacity: 1 }, '50%': { opacity: .2 } },
      },
    },
  },
  plugins: [],
};
