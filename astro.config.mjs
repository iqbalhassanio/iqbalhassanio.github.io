import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://iqbalhassan-1.github.io',
  base: '/',
  // Preserve inline styles for the static portfolio.
  build: { inlineStylesheets: 'always' },
});

