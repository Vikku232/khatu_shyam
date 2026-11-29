/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Noto Sans Devanagari"', '"Space Grotesk"', 'Inter', 'sans-serif'],
        display: ['"Syne"', '"Noto Sans Devanagari"', '"Outfit"', 'sans-serif'],
        hindi: ['"Noto Sans Devanagari"', '"Tiro Devanagari Hindi"', 'sans-serif'],
        serifHindi: ['"Tiro Devanagari Hindi"', '"Noto Sans Devanagari"', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        bgLight: '#FBF7F0',
        bgDark: '#0A0507',
        cardDark: '#16080D',
        accentGold: '#E5A93C',
        accentYellow: '#FFD166',
        accentRed: '#9E1F30',
      },
      animation: {
        'spin-slow': 'spin 20s linear infinite',
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
