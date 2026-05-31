/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        abyss:  '#050f1a',
        deep:   '#0a1f33',
        tide:   '#103a52',
        shoal:  '#1c5a6e',
        foam:   '#83c8b8',
        gold:   '#c8a45c',
        gold2:  '#e6cd92',
        pearl:  '#f4ede1',
        sand:   '#d9cdb8',
      },
      fontFamily: {
        display: ['"Noto Serif Armenian"', '"Cormorant Garamond"', 'serif'],
        sans:    ['"Noto Sans Armenian"', '"Hanken Grotesk"', 'system-ui', 'sans-serif'],
        script:  ['"Pinyon Script"', 'cursive'],
      },
    },
  },
  plugins: [],
}
