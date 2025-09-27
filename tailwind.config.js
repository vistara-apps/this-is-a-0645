/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: 'hsl(210, 80%, 95%)',
          100: 'hsl(210, 80%, 90%)',
          500: 'hsl(210, 80%, 55%)',
          600: 'hsl(210, 80%, 45%)',
          700: 'hsl(210, 80%, 35%)',
        },
        secondary: {
          500: 'hsl(160, 60%, 50%)',
          600: 'hsl(160, 60%, 40%)',
        },
        accent: {
          500: 'hsl(340, 70%, 60%)',
        },
        bg: 'hsl(210, 30%, 98%)',
        surface: 'hsl(0, 0%, 100%)',
        'text-primary': 'hsl(210, 30%, 15%)',
        'text-secondary': 'hsl(210, 30%, 35%)',
        border: 'hsl(210, 30%, 85%)',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 4px 16px hsla(210, 30%, 15%, 0.08)',
        'modal': '0 8px 32px hsla(210, 30%, 15%, 0.16)',
      },
      animation: {
        'fade-in': 'fadeIn 250ms cubic-bezier(0.22,1,0.36,1)',
        'slide-up': 'slideUp 250ms cubic-bezier(0.22,1,0.36,1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}