import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  server: { host: true, port: 5174 },
  preview: { port: 4174 },
  build: { target: 'es2022', chunkSizeWarningLimit: 2000 },
});
