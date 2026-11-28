import path from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';

// La URL del backend y el puerto del frontend salen de frontend/.env (ver .env.example): nada va fijo aquí.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, __dirname, 'VITE_');
  const apiUrl = env.VITE_API_URL;
  const puerto = Number(env.VITE_PORT);
  if (!apiUrl || !puerto) {
    throw new Error('Faltan VITE_API_URL y/o VITE_PORT. Copia frontend/.env.example a frontend/.env.');
  }

  return {
    plugins: [react(), tailwindcss()],
    resolve: { alias: { '@': path.resolve(__dirname, 'src') } },
    server: {
      port: puerto,
      strictPort: true,
      // Evita CORS en desarrollo: /api -> backend NestJS
      proxy: { '/api': apiUrl },
    },
  };
});
