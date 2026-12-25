import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  server: { host: true, port: 5185 },
  preview: { port: 4185 },
  build: { target: 'es2022', chunkSizeWarningLimit: 2000 },
});
