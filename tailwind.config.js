/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['"Sora"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        accent: { DEFAULT: '#2563eb', soft: '#3b82f6', deep: '#1d4ed8' },
        ok: { DEFAULT: '#16a34a', soft: '#22c55e', deep: '#15803d' },
        warn: { DEFAULT: '#d97706', soft: '#f59e0b', deep: '#b45309' },
        danger: { DEFAULT: '#dc2626', soft: '#ef4444', deep: '#b91c1c' },
        orange: { DEFAULT: '#ea580c', soft: '#f97316' },
      },
      boxShadow: {
        card: '0 1px 2px rgba(16,24,40,0.06), 0 1px 3px rgba(16,24,40,0.1)',
        glow: '0 0 0 1px rgba(37,99,235,0.2)',
      },
      borderRadius: { xl: '0.9rem', '2xl': '1.25rem' },
    },
  },
  plugins: [],
}
