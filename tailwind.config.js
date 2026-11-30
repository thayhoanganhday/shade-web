/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'sky-from': '#FFE9A8',
        'sky-to': '#FF8A1F',
        bark: '#4A3426',
        ink: '#5C4433',
        leaf: '#2E7D32',
        'leaf-soft': '#DCEDC1',
      },
      fontFamily: {
        sans: ['"Be Vietnam Pro"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
