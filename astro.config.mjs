import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://isuvorov.com',
  trailingSlash: 'never',
  build: { format: 'file' },
});
