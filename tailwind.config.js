/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        slate: {
          950: '#0a0e1a',
          900: '#0f1629',
          850: '#131b33',
          800: '#1a2240',
          700: '#263054',
        },
        cyan: {
          400: '#00E5FF',
          500: '#00bcd4',
        },
        lavender: {
          400: '#A78BFA',
          500: '#8B5CF6',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'mic-pulse': 'mic-pulse 1.5s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'ticker': 'ticker 0.3s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'fade-in': 'fadeIn 0.6s ease-out',
        'border-glow': 'borderGlow 3s ease-in-out infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(0,229,255,0.3), 0 0 60px rgba(0,229,255,0.1)' },
          '50%': { boxShadow: '0 0 40px rgba(0,229,255,0.6), 0 0 100px rgba(0,229,255,0.2)' },
        },
        'mic-pulse': {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.15)', opacity: '0.8' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'slideUp': {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'fadeIn': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'borderGlow': {
          '0%, 100%': { borderColor: 'rgba(0,229,255,0.4)' },
          '50%': { borderColor: 'rgba(0,229,255,0.9)' },
        },
      },
    },
  },
  plugins: [],
}
