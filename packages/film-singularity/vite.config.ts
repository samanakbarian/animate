import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  server: { host: true, port: 5184 },
  preview: { port: 4184 },
  build: { target: 'es2022', chunkSizeWarningLimit: 2000 },
});
