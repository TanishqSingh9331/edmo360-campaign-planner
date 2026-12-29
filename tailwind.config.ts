import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#4f46e5',
          600: '#3730a3',
          700: '#1e3a8a',
          800: '#172554',
          900: '#0f172a',
        },
      },
      boxShadow: {
        soft: '0 4px 14px -2px rgb(15 23 42 / 0.08), 0 12px 28px -8px rgb(79 70 229 / 0.14)',
        card: '0 1px 3px 0 rgb(15 23 42 / 0.06), 0 1px 2px -1px rgb(15 23 42 / 0.04)',
        glow: '0 0 0 2px rgb(79 70 229 / 0.18), 0 10px 28px -6px rgb(79 70 229 / 0.35)',
        'glow-emerald': '0 0 0 2px rgb(16 185 129 / 0.2), 0 10px 28px -6px rgb(16 185 129 / 0.35)',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(22px) scale(0.985)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideInRight: {
          '0%': { opacity: '0.4', transform: 'translateX(100%)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.9) translateY(10px)' },
          '100%': { opacity: '1', transform: 'scale(1) translateY(0)' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '15%': { transform: 'translateX(-8px)' },
          '30%': { transform: 'translateX(8px)' },
          '45%': { transform: 'translateX(-6px)' },
          '60%': { transform: 'translateX(6px)' },
          '75%': { transform: 'translateX(-3px)' },
          '90%': { transform: 'translateX(3px)' },
        },
        flashEmerald: {
          '0%': { boxShadow: '0 0 0 0 rgba(16, 185, 129, 0.6)', transform: 'scale(1.012)' },
          '50%': { boxShadow: '0 0 0 10px rgba(16, 185, 129, 0.18)', transform: 'scale(1.004)' },
          '100%': { boxShadow: '0 0 0 18px rgba(16, 185, 129, 0)', transform: 'scale(1)' },
        },
        flashIndigo: {
          '0%': { boxShadow: '0 0 0 0 rgba(79, 70, 229, 0.55)', transform: 'scale(1.01)' },
          '50%': { boxShadow: '0 0 0 10px rgba(79, 70, 229, 0.15)', transform: 'scale(1.003)' },
          '100%': { boxShadow: '0 0 0 18px rgba(79, 70, 229, 0)', transform: 'scale(1)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        gradientShift: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        float: {
          '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(16px, -22px) scale(1.08)' },
          '66%': { transform: 'translate(-12px, -10px) scale(0.95)' },
        },
        bob: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-3px)' },
        },
        toastIn: {
          '0%': { opacity: '0', transform: 'translateY(28px) scale(0.92)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        progressShrink: {
          '0%': { width: '100%' },
          '100%': { width: '0%' },
        },
        confettiFall: {
          '0%': { opacity: '1', transform: 'translateY(-10vh) rotate(0deg)' },
          '85%': { opacity: '1' },
          '100%': { opacity: '0', transform: 'translateY(105vh) rotate(720deg)' },
        },
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.55s cubic-bezier(0.16, 1, 0.3, 1) both',
        'fade-in': 'fadeIn 0.35s ease-out both',
        'slide-in-right': 'slideInRight 0.4s cubic-bezier(0.16, 1, 0.3, 1) both',
        'scale-in': 'scaleIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) both',
        shake: 'shake 0.5s ease-in-out',
        'flash-emerald': 'flashEmerald 0.9s ease-out',
        'flash-indigo': 'flashIndigo 0.9s ease-out',
        shimmer: 'shimmer 2.2s linear infinite',
        'gradient-shift': 'gradientShift 10s ease infinite',
        float: 'float 6s ease-in-out infinite',
        'float-delayed': 'float 8s ease-in-out 1.5s infinite',
        bob: 'bob 2.8s ease-in-out infinite',
        'toast-in': 'toastIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) both',
        'progress-shrink': 'progressShrink 4s linear forwards',
        'confetti-fall': 'confettiFall 2.4s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards',
      },
    },
  },
  plugins: [],
};

export default config;
