import { fileURLToPath, URL } from 'node:url';

import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vitest/config';

// Vite + Vitest configuration.
//
// React 19 via @vitejs/plugin-react, Tailwind v4 via its first-party Vite plugin (no
// PostCSS/JS config file — the theme lives in src/styles/global.css). `@` resolves to `src`
// for absolute imports. Tests run under jsdom with Testing Library; see vitest.setup.ts.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    restoreMocks: true,
    css: false,
    setupFiles: ['./vitest.setup.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
  },
});
