/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        black: '#0F0506',
        white: '#FCFCED',
        'dark-garnet': '#69140E',
        'rust-brown': '#A44200',
        bronze: '#D58936',
        foundation: {
          white: {
            50: '#FFFFFD',
            75: '#FEFEF8',
            100: '#FDFDF5',
            200: '#FDFDF0',
            300: '#FCFCED',
            400: '#B0B0A6',
            500: '#9A9A91',
          },
          neutral: {
            50: '#E7E6E6',
            75: '#9D9999',
            100: '#746E6F',
            200: '#383030',
            300: '#0F0506',
            400: '#0B0404',
            500: '#090304',
          },
          darkGarnet: {
            50: '#F0E8E7',
            75: '#C29F9C',
            100: '#A87773',
            200: '#833C37',
            300: '#69140E',
            400: '#4A0E0A',
            500: '#400C09',
          },
          rustBrown: {
            50: '#F6ECE6',
            75: '#DAB296',
            100: '#CA916B',
            200: '#B3622B',
            300: '#A44200',
            400: '#732E00',
            500: '#642800',
          },
          bronze: {
            50: '#FBF3EB',
            75: '#EECFAD',
            100: '#E7BB8A',
            200: '#DC9D58',
            300: '#D58936',
            400: '#956026',
            500: '#825421',
          }
        },
        heading: 'rgb(28, 25, 23)',
        muted: 'rgb(87, 83, 78)',
      },
      fontFamily: {
        mona: ['"Mona Sans Condensed"', 'sans-serif'],
        jost: ['"Jost"', 'sans-serif'],
        arimo: ['"Arimo"', 'sans-serif'],
      },
      borderRadius: {
        'frame': '32px',
        'card': '12px',
        'input': '8px',
        'badge': '4px',
      }
    },
  },
  plugins: [],
}

