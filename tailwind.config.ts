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
        soft: '0 1px 2px 0 rgb(15 23 42 / 0.04), 0 4px 16px -4px rgb(15 23 42 / 0.06)',
        card: '0 1px 3px 0 rgb(15 23 42 / 0.05), 0 1px 2px -1px rgb(15 23 42 / 0.03)',
        glow: '0 0 0 1px rgb(79 70 229 / 0.15), 0 10px 30px -10px rgb(79 70 229 / 0.28)',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideInRight: {
          '0%': { opacity: '0.6', transform: 'translateX(100%)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95) translateY(6px)' },
          '100%': { opacity: '1', transform: 'scale(1) translateY(0)' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '18%': { transform: 'translateX(-6px)' },
          '36%': { transform: 'translateX(6px)' },
          '54%': { transform: 'translateX(-4px)' },
          '72%': { transform: 'translateX(4px)' },
        },
        flashEmerald: {
          '0%': { boxShadow: '0 0 0 0 rgba(16, 185, 129, 0.45)', backgroundColor: 'rgba(236, 253, 245, 0.9)' },
          '100%': { boxShadow: '0 0 0 12px rgba(16, 185, 129, 0)', backgroundColor: '#ffffff' },
        },
        flashIndigo: {
          '0%': { boxShadow: '0 0 0 0 rgba(79, 70, 229, 0.4)', backgroundColor: 'rgba(238, 242, 255, 0.9)' },
          '100%': { boxShadow: '0 0 0 12px rgba(79, 70, 229, 0)', backgroundColor: '#ffffff' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px) scale(1)' },
          '50%': { transform: 'translateY(-14px) scale(1.04)' },
        },
        toastIn: {
          '0%': { opacity: '0', transform: 'translateY(16px) scale(0.96)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        progressShrink: {
          '0%': { width: '100%' },
          '100%': { width: '0%' },
        },
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.35s cubic-bezier(0.16, 1, 0.3, 1) both',
        'fade-in': 'fadeIn 0.25s ease-out both',
        'slide-in-right': 'slideInRight 0.32s cubic-bezier(0.16, 1, 0.3, 1) both',
        'scale-in': 'scaleIn 0.28s cubic-bezier(0.16, 1, 0.3, 1) both',
        shake: 'shake 0.42s ease-in-out',
        'flash-emerald': 'flashEmerald 0.85s ease-out',
        'flash-indigo': 'flashIndigo 0.85s ease-out',
        shimmer: 'shimmer 2.8s linear infinite',
        float: 'float 7s ease-in-out infinite',
        'float-delayed': 'float 9s ease-in-out 2s infinite',
        'toast-in': 'toastIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) both',
        'progress-shrink': 'progressShrink 4s linear forwards',
      },
    },
  },
  plugins: [],
};

export default config;
