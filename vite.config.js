// Configuracao do Vite: usamos o plugin oficial do React (suporte a JSX/Fast
// Refresh) e criamos um proxy para "/api" apontando para o backend Express,
// assim o frontend chama sempre caminhos relativos (ex: fetch('/api/movies/home'))
// sem se preocupar com a porta do backend nem com CORS em desenvolvimento.
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:4000',
        changeOrigin: true,
      },
    },
  },
});
