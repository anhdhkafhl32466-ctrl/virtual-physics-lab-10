/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Be Vietnam Pro"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        lab: {
          navy: '#0B1220',
          panel: '#111A2E',
          card: '#16223A',
          blue: '#2563EB',
          cyan: '#22D3EE',
          emerald: '#10B981',
        },
      },
      boxShadow: {
        'cyan-glow': '0 0 25px -5px rgba(34, 211, 238, 0.35)',
        'blue-glow': '0 0 30px -5px rgba(37, 99, 235, 0.4)',
      },
    },
  },
  plugins: [],
};
