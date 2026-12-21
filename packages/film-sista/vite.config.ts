import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  server: { host: true, port: 5179 },
  preview: { port: 4179 },
  build: { target: 'es2022', chunkSizeWarningLimit: 2000 },
});
