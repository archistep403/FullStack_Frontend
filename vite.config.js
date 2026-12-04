import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// En desarrollo, las llamadas a /api se redirigen a la API de Spring Boot (puerto API_PORT de .env, 8080 por defecto).
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react()],
    server: {
      proxy: {
        '/api': { target: `http://localhost:${env.API_PORT || 8080}`, changeOrigin: true }
      }
    }
  };
});
