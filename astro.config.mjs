import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { sections } from './src/data/sections.mjs';

export default defineConfig({
  site: 'https://siftainahmad.com',
  trailingSlash: 'never',
  // /work/wowmenu is built as work/wowmenu.html, so URLs have no trailing slash.
  build: { format: 'file', inlineStylesheets: 'never' },
  // Keep scripts in files, so the server can use a strict Content-Security-Policy.
  vite: { build: { assetsInlineLimit: 0 } },
  // Section addresses repeat the home page, so they stay out of the sitemap.
  integrations: [sitemap({ filter: (page) => !sections.includes(new URL(page).pathname.slice(1)) })],
});
