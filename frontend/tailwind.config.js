/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'rush': {
          50: '#ecfdf5',
          100: '#d1fae5',
          200: '#a7f3d0',
          300: '#6ee7b7',
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
          800: '#065f46',
          900: '#064e3b',
          950: '#022c22',
        },
        'road': {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
          950: '#020617',
        },
        'danger': {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
          950: '#451a03',
        },
        'speed': {
          dark: '#0a1a14',
          darker: '#051210',
          light: '#f0fdf4',
          accent: '#f59e0b',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Orbitron', 'Inter', 'sans-serif'],
      },
      backgroundImage: {
        'road-pattern': "repeating-linear-gradient(90deg, #334155 0px, #334155 40px, #10b981 40px, #10b981 50px)",
        'speed-gradient': "linear-gradient(135deg, #10b981 0%, #059669 50%, #047857 100%)",
      },
      animation: {
        'speed-rush': 'speedRush 0.3s ease-out',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'dash': 'dash 1s linear infinite',
      },
      keyframes: {
        speedRush: {
          '0%': { transform: 'translateX(-10px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        dash: {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '50px 0' },
        },
      },
      boxShadow: {
        'rush': '0 4px 20px rgba(16, 185, 129, 0.3)',
        'rush-lg': '0 10px 40px rgba(16, 185, 129, 0.4)',
      },
    },
  },
  plugins: [],
};
