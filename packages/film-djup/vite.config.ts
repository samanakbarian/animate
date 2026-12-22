import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  server: { host: true, port: 5182 },
  preview: { port: 4182 },
  build: { target: 'es2022', chunkSizeWarningLimit: 2000 },
});
