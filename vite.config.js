/* eslint-disable no-undef */
import path from 'path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import Unfonts from 'unplugin-fonts/vite';
export default defineConfig({
  plugins: [
    react(),
    Unfonts({
      custom: {
        preload: false,
        families: [
          {
            name: 'SF-Pro-Text',
            local: 'SF-Pro-Text',
            src: './src/assets/fonts/san-francisco/*.woff2',
            display: 'swap',
          },
        ],
      },
    }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});
