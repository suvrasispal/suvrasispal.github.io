import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

// `vite build --mode preview` makes a version with no server: the same screens,
// with src/api/demo.ts standing in for the API. See README.
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  base: mode === 'preview' ? './' : '/',
  build:
    mode === 'preview'
      ? { outDir: 'dist-preview', minify: false, rollupOptions: { output: { entryFileNames: 'assets/[name].js', chunkFileNames: 'assets/[name].js', assetFileNames: 'assets/[name][extname]' } } }
      : { outDir: 'dist' },
  test: { include: ['tests/**/*.test.ts'] },
}));
