/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#F4F2FD',
          100: '#EAE6FB',
          200: '#D5CDF7',
          300: '#B6A9F0',
          400: '#907EE7',
          500: '#6554D9',
          600: '#5746C8',
          700: '#4737B0',
          800: '#3A2D8E',
          900: '#302674',
          950: '#1D164A',
        },
        accent: {
          50: '#EBF9F6',
          100: '#D1F2EB',
          200: '#A3E4D7',
          300: '#6CD2BE',
          400: '#34B99F',
          500: '#159C82',
          600: '#11826C',
          700: '#0E6857',
          800: '#0B5346',
          900: '#083E35',
          950: '#042620',
        },
        warm: {
          50: '#F7F6F2',
          100: '#EFEEE9',
          200: '#E2E0D8',
          300: '#CECBC0',
          400: '#9EA1AA',
          500: '#737783',
          600: '#575B66',
          700: '#3E424D',
          800: '#2A2D35',
          900: '#20232B',
        },
        charcoal: {
          50: '#F4F5F7',
          100: '#E5E7EB',
          200: '#D1D5DB',
          300: '#9EA1AA',
          400: '#737783',
          500: '#575B66',
          600: '#3D4250',
          700: '#2E323D',
          800: '#262A33',
          900: '#1E2128',
          950: '#16181D',
        },
        amber: {
          50: '#FDF5E6',
          100: '#FAE7C5',
          200: '#F5D294',
          300: '#EEB85C',
          400: '#E5A63E',
          500: '#D99A35',
          600: '#BC8022',
          700: '#966418',
          800: '#784F14',
          900: '#5E3E11',
          950: '#3B2508',
        },
        crimson: {
          50: '#FBEFEF',
          100: '#F5D6D7',
          200: '#EBB0B2',
          300: '#DF8589',
          400: '#D85D62',
          500: '#D85D62',
          600: '#C2464B',
          700: '#9E3439',
          800: '#7F2A2E',
          900: '#632225',
          950: '#3D1315',
        },
      },
      fontFamily: {
        sans: [
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'sans-serif',
        ],
      },
      keyframes: {
        // Brand pulse
        brandPulse: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
        // Core entrances
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInDown: {
          from: { opacity: '0', transform: 'translateY(-24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        slideInLeft: {
          from: { opacity: '0', transform: 'translateX(-32px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        slideInRight: {
          from: { opacity: '0', transform: 'translateX(32px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        // Scale / pop
        scaleIn: {
          from: { opacity: '0', transform: 'scale(0.92)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
        pop: {
          '0%': { opacity: '0', transform: 'scale(0.8)' },
          '60%': { opacity: '1', transform: 'scale(1.04)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        // Playful / attention
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(0deg)' },
          '25%': { transform: 'rotate(-3deg)' },
          '75%': { transform: 'rotate(3deg)' },
        },
        shake: {
          '10%, 90%': { transform: 'translateX(-1px)' },
          '20%, 80%': { transform: 'translateX(2px)' },
          '30%, 50%, 70%': { transform: 'translateX(-4px)' },
          '40%, 60%': { transform: 'translateX(4px)' },
        },
        // Effects
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 12px rgba(59, 130, 246, 0.35)' },
          '50%': { boxShadow: '0 0 28px rgba(59, 130, 246, 0.65)' },
        },
        glowBrand: {
          '0%, 100%': { boxShadow: '0 0 10px rgba(79, 70, 229, 0.30)' },
          '50%': { boxShadow: '0 0 26px rgba(79, 70, 229, 0.60)' },
        },
        ripple: {
          '0%': { transform: 'scale(0.8)', opacity: '0.6' },
          '100%': { transform: 'scale(2.2)', opacity: '0' },
        },
        tada: {
          '0%': { transform: 'scale(1) rotate(0deg)' },
          '10%, 20%': { transform: 'scale(0.95) rotate(-3deg)' },
          '30%, 50%, 70%, 90%': { transform: 'scale(1.05) rotate(3deg)' },
          '40%, 60%, 80%': { transform: 'scale(1.05) rotate(-3deg)' },
          '100%': { transform: 'scale(1) rotate(0deg)' },
        },
        heartbeat: {
          '0%, 100%': { transform: 'scale(1)' },
          '14%': { transform: 'scale(1.15)' },
          '28%': { transform: 'scale(1)' },
          '42%': { transform: 'scale(1.15)' },
          '70%': { transform: 'scale(1)' },
        },
      },
      animation: {
        'spin-slow': 'spin 3s linear infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-slow': 'bounce 2s infinite',
        // Core entrance animations (already referenced across the app)
        fadeIn: 'fadeIn 0.4s ease-out both',
        slideUp: 'slideUp 0.45s cubic-bezier(0.16, 1, 0.3, 1) both',
        // Directional entrances
        fadeInUp: 'fadeInUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) both',
        fadeInDown: 'fadeInDown 0.5s cubic-bezier(0.16, 1, 0.3, 1) both',
        slideInLeft: 'slideInLeft 0.5s cubic-bezier(0.16, 1, 0.3, 1) both',
        slideInRight: 'slideInRight 0.5s cubic-bezier(0.16, 1, 0.3, 1) both',
        // Scale / pop
        scaleIn: 'scaleIn 0.35s cubic-bezier(0.34, 1.56, 0.64, 1) both',
        pop: 'pop 0.35s cubic-bezier(0.34, 1.56, 0.64, 1) both',
        // Playful / attention
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        wiggle: 'wiggle 0.6s ease-in-out',
        shake: 'shake 0.5s cubic-bezier(0.36, 0.07, 0.19, 0.97) both',
        // Effects
        shimmer: 'shimmer 2.5s linear infinite',
        gradient: 'gradient 6s ease infinite',
        glow: 'glow 2.4s ease-in-out infinite',
        'glow-brand': 'glowBrand 2.4s ease-in-out infinite',
        ripple: 'ripple 1.2s ease-out infinite',
        tada: 'tada 1s ease-in-out',
        heartbeat: 'heartbeat 1.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
