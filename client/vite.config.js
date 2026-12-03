import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// En desarrollo, el frontend (5173) reenvía /api al servidor Node (4000).
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // Permite previews temporales mediante Cloudflare Quick Tunnel.
    // Sigue bloqueando cualquier otro host que no sea local o trycloudflare.com.
    allowedHosts: ['localhost', '192.168.1.12', '.trycloudflare.com'],
    proxy: {
      '/api': 'http://localhost:4000',
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
