import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://mamasoundcorner.com',
  trailingSlash: 'never',
  build: { format: 'directory' },
});
