/**
 * Configuracao do Tailwind CSS.
 * Definimos uma paleta customizada ("brand") baseada no vermelho do design
 * de referencia (CINEPREMIUM), alem de uma cor de fundo bem escura para
 * reproduzir o clima "cinema a noite" do layout original.
 */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#E50914',
          redDark: '#B00710',
          bg: '#0a0a0a',
          surface: '#141414',
          surface2: '#1f1f1f',
        },
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'Impact', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
