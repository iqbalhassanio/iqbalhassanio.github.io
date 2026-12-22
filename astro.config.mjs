import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://iqbalhassanio.github.io',
  base: '/',
  // Preserve inline styles for the static portfolio.
  build: { inlineStylesheets: 'always' },
});

