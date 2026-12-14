import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    // Le contenu (server/data/*.json) est importé depuis le dossier parent
    fs: { allow: ['..'] },
    proxy: { '/api': 'http://localhost:3001' },
  },
});
