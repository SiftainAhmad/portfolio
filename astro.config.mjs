import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://siftainahmad.com',
  trailingSlash: 'never',
  // /work/wowmenu is built as work/wowmenu.html, so URLs have no trailing slash.
  build: { format: 'file', inlineStylesheets: 'never' },
  // Keep scripts in files, so the server can use a strict Content-Security-Policy.
  vite: { build: { assetsInlineLimit: 0 } },
  integrations: [sitemap()],
});
