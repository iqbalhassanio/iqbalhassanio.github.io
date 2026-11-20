import { defineConfig } from 'astro/config';

export default defineConfig({
  // Inline CSS so the built page is a single, portable HTML file.
  build: { inlineStylesheets: 'always' },
});
