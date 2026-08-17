/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        neon: {
          blue: '#00f3ff',
          pink: '#ff00ff',
          purple: '#bd00ff',
        },
        glass: 'rgba(255, 255, 255, 0.08)',
      },
      boxShadow: {
        neonBlue: '0 0 10px #00f3ff, 0 0 20px #00f3ff',
        neonPink: '0 0 10px #ff00ff, 0 0 20px #ff00ff',
        neonPurple: '0 0 10px #bd00ff, 0 0 20px #bd00ff',
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};