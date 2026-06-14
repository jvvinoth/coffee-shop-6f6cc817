/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#2C1810',
        secondary: '#8B6F47',
        accent: '#D4704B',
        background: '#FAF8F5',
        surface: '#F0EBE3',
        text: '#2C1810',
        'text-muted': '#6B5D52',
        border: '#E5DDD1',
        whatsapp: '#25D366',
      },
      fontFamily: {
        heading: ['Cormorant Garamond', 'serif'],
        body: ['DM Sans', 'sans-serif'],
      },
      letterSpacing: {
        tight: '-0.02em',
      },
      lineHeight: {
        tight: '1.1',
        relaxed: '1.7',
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.5rem',
      },
      boxShadow: {
        'md': '0 4px 6px -1px rgba(44, 24, 16, 0.1), 0 2px 4px -1px rgba(44, 24, 16, 0.06)',
        'lg': '0 10px 15px -3px rgba(44, 24, 16, 0.1), 0 4px 6px -2px rgba(44, 24, 16, 0.05)',
        'xl': '0 20px 25px -5px rgba(44, 24, 16, 0.1), 0 10px 10px -5px rgba(44, 24, 16, 0.04)',
        '2xl': '0 25px 50px -12px rgba(44, 24, 16, 0.25)',
      },
      aspectRatio: {
        '4/3': '4 / 3',
        '4/5': '4 / 5',
        '3/4': '3 / 4',
      },
      scale: {
        '102': '1.02',
      },
    },
  },
  plugins: [],
}
