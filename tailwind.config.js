/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(210 30% 15%)',
        accent: 'hsl(160 60% 50%)',
        primary: 'hsl(210 40% 45%)',
        surface: 'hsl(210 30% 20%)',
        textPrimary: 'hsl(0 0% 90%)',
        textSecondary: 'hsl(0 0% 70%)',
      },
      borderRadius: {
        'lg': '16px',
        'md': '10px',
        'sm': '6px',
      },
      spacing: {
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(0 0% 0% / 0.12)',
        'modal': '0 12px 36px hsla(0 0% 0% / 0.20)',
      },
      animation: {
        'fadeIn': 'fadeIn 250ms cubic-bezier(0.22,1,0.36,1)',
        'slideUp': 'slideUp 400ms cubic-bezier(0.22,1,0.36,1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}