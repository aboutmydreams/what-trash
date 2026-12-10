import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './',
  build: { outDir: 'build' },
  server: {
    proxy: { '/trash': 'http://127.0.0.1:1028' },
  },
  preview: {
    proxy: { '/trash': 'http://127.0.0.1:1028' },
  },
});
