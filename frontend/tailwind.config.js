/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50:  '#f0f9f5',
          100: '#dcf0e8',
          200: '#a7dac2',
          300: '#8dbfa8',
          400: '#6ec49a',
          500: '#5eb08b',
          600: '#4a8a6e',
          700: '#3a6e57',
          800: '#2d5443',
          900: '#1e3a2e',
        },
        dark: {
          DEFAULT: '#303432',
          50:  '#f5f5f4',
          800: '#303432',
          900: '#1e201f',
        },
        surface: {
          DEFAULT: '#cbcaca',
          50:  '#fafafa',
          100: '#f5f5f5',
          200: '#ebebeb',
          300: '#d9d9d9',
          400: '#cbcaca',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glass': '0 8px 32px rgba(94, 176, 139, 0.08)',
        'card':  '0 2px 16px rgba(48, 52, 50, 0.07)',
        'card-hover': '0 8px 32px rgba(48, 52, 50, 0.12)',
        'glow':  '0 0 24px rgba(94, 176, 139, 0.20)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'fade-in':    'fadeIn 0.3s ease-out',
        'slide-up':   'slideUp 0.4s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
        'shimmer':    'shimmer 1.5s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%':   { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%':   { opacity: '0', transform: 'translateY(-8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%':      { opacity: '0.6' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
}
