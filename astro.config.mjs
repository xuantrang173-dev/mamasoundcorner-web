import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://mamasoundcorner.com',
  trailingSlash: 'never',
  redirects: { '/trang': '/gioi-thieu' },
  build: { format: 'directory' },
});
