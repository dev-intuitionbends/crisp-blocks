import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 3333,
  },
  resolve: {
    alias: {
      '@intuition-bends/core-blocks': path.resolve(__dirname, '../core/src'),
      '@intuition-bends/community-blocks': path.resolve(__dirname, '../community/src'),
    },
  },
});
