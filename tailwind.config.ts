import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './data/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'sans-serif'],
        serif: ['var(--font-fraunces)', 'Fraunces', 'Georgia', 'serif'],
        mono: ['var(--font-jb-mono)', 'JetBrains Mono', 'monospace'],
      },
      colors: {
        ink: { DEFAULT: '#141311', raise: '#1d1b18' },
        paper: { DEFAULT: '#ece8e1', dim: '#b5afa5', faint: '#8a847c' },
        line: { DEFAULT: '#2a2724', soft: '#211f1d' },
        accent: { DEFAULT: '#e07a5f', bright: '#f0916f', deep: '#c4623f' },
      },
    },
  },
  plugins: [],
}

export default config
