import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx,mdx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
      },
      colors: {
        cream: {
          50: '#faf7f2',
          100: '#f3eee4',
          200: '#e6ddcc',
        },
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};

export default config;
