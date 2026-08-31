/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./src/**/*.{html,js,svelte,ts}'],
  theme: {
    extend: {
      colors: {
        brutal: {
          yellow: '#FFE600',
          cyan: '#00FFC3',
          pink: '#FF0055',
          blue: '#0066FF',
          lime: '#52FF00',
          purple: '#7928CA',
          orange: '#FF5C00',
          dark: '#121212',
          cardDark: '#1E1E1E'
        }
      },
      boxShadow: {
        'brutal-sm': '3px 3px 0px 0px #000',
        'brutal': '5px 5px 0px 0px #000',
        'brutal-md': '6px 6px 0px 0px #000',
        'brutal-lg': '8px 8px 0px 0px #000',
        'brutal-xl': '12px 12px 0px 0px #000',
        'brutal-white': '6px 6px 0px 0px #fff',
        'brutal-pink': '6px 6px 0px 0px #FF0055',
        'brutal-yellow': '6px 6px 0px 0px #FFE600',
        'brutal-cyan': '6px 6px 0px 0px #00FFC3',
        'brutal-blue': '6px 6px 0px 0px #0066FF',
      }
    }
  },
  plugins: []
}

