import { copyFile, mkdir, readdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';

const trailingSlashCopies = {
  name: 'trailing-slash-copies',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const root = fileURLToPath(dir);
      const pages = (await readdir(root, { recursive: true })).filter(
        (file) => file.endsWith('.html') && !file.startsWith('_astro') && !/(^|\/)(index|404)\.html$/.test(file),
      );
      for (const page of pages) {
        const target = join(root, page.slice(0, -'.html'.length), 'index.html');
        await mkdir(dirname(target), { recursive: true });
        await copyFile(join(root, page), target);
      }
    },
  },
};

export default defineConfig({
  site: 'https://isuvorov.com',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [trailingSlashCopies],
});
