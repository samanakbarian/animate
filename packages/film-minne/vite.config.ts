import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  server: { host: true, port: 5183 },
  preview: { port: 4183 },
  build: { target: 'es2022', chunkSizeWarningLimit: 2000 },
});
