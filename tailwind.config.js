/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: 'var(--bg-canvas)',
        surface: 'var(--bg-surface)',
        elevated: 'var(--bg-elevated)',
        subtle: 'var(--bg-subtle)',
        ink: 'var(--text-primary)',
        'ink-secondary': 'var(--text-secondary)',
        'ink-muted': 'var(--text-muted)',
        burgundy: {
          DEFAULT: 'var(--accent-burgundy)',
          soft: 'var(--accent-burgundy-soft)',
          hover: 'var(--accent-burgundy-hover)',
        },
        gold: {
          DEFAULT: 'var(--accent-gold)',
          soft: 'var(--accent-gold-soft)',
        },
        border: 'var(--border-color)',
        'border-strong': 'var(--border-strong)',
        redletter: 'var(--red-letter)',
      },
      fontFamily: {
        scripture: [
          '"Crimson Pro"',
          '"EB Garamond"',
          '"Noto Serif KR"',
          'Georgia',
          '"Times New Roman"',
          'serif',
        ],
        serif: [
          '"EB Garamond"',
          '"Crimson Pro"',
          '"Noto Serif KR"',
          'Georgia',
          'serif',
        ],
        sans: [
          '"Inter"',
          '"Noto Sans KR"',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'sans-serif',
        ],
      },
      boxShadow: {
        parchment: '0 2px 12px -2px var(--shadow-color)',
        elevated: '0 8px 30px -6px var(--shadow-color)',
      },
    },
  },
  plugins: [],
};
