import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  server: { host: true, port: 5176 },
  preview: { port: 4176 },
  build: { target: 'es2022', chunkSizeWarningLimit: 2000 },
});
