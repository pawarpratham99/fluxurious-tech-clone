export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: { bg: '#090D16', panel: '#0F1523', line: '#1E293B', ink: '#F8FAFC', muted: '#94A3B8', cyan: '#06B6D4', blue: '#3B82F6' },
      fontFamily: { head: ['"Space Grotesk"', 'sans-serif'], sans: ['Inter', 'sans-serif'] },
    },
  },
  plugins: [],
}