import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Built into dist/ (uploaded to the web host by .github/workflows/deploy.yml).
export default defineConfig({
  plugins: [react()],
  base: '/',
  build: { outDir: 'dist', sourcemap: false, assetsInlineLimit: 2048 },
  ssr: { noExternal: ['react-router-dom', 'react-router'] },
  server: { port: 3000, host: '0.0.0.0' },
});
