import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter"', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Manrope"', '"Inter"', 'ui-sans-serif', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        base: '#06070b',
        surface: '#0b0e17',
        line: '#1c2130',
        ink: '#e9edf7',
        muted: '#99a1b6',
        faint: '#6d748a',
        accent: {
          DEFAULT: '#5b8cff',
          blue: '#5b8cff',
          violet: '#8b5cf6',
          cyan: '#22d3ee',
        },
      },
      letterSpacing: {
        tightest: '-0.045em',
        tighter: '-0.03em',
      },
      animation: {
        marquee: 'marquee 32s linear infinite',
        'spin-slow': 'spin 42s linear infinite',
        'spin-slower': 'spin-reverse 68s linear infinite',
        'float-slow': 'float-slow 12s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translate3d(0, 0, 0)' },
          '100%': { transform: 'translate3d(-50%, 0, 0)' },
        },
        'spin-reverse': {
          from: { transform: 'rotate(360deg)' },
          to: { transform: 'rotate(0deg)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(0, -18px, 0)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
