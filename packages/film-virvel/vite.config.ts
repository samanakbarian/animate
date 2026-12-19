import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  server: { host: true, port: 5177 },
  preview: { port: 4177 },
  build: { target: 'es2022', chunkSizeWarningLimit: 2000 },
});
