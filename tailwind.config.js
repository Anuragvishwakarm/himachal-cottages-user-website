/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        pine:    { DEFAULT: '#1a2e1a', 50: '#f0f4f0', 100: '#d6e4d6', 500: '#2d5a2d', 700: '#1a3a1a', 900: '#0d1f0d' },
        snow:    { DEFAULT: '#f8f6f2', 50: '#fdfcfa' },
        cedar:   { DEFAULT: '#8b6344', light: '#a67c56' },
        mist:    { DEFAULT: '#c9d8d8', dark: '#7a9090' },
        gold:    { DEFAULT: '#c9a84c', light: '#e8c97a', dark: '#9e7e30' },
        stone:   { DEFAULT: '#2a2420', light: '#3d332d' },
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        body:    ['var(--font-body)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
