// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // One small stylesheet (~15 KB gz): inlining it removes a render-blocking round trip (FCP/LCP on mobile).
  build: { inlineStylesheets: 'always' },
  site: 'https://tam-an.coop',
  trailingSlash: 'always',
  vite: { plugins: [tailwindcss()] },
  integrations: [sitemap({ filter: (page) => !page.includes('/search/') && !/\/page\/\d+\/$/.test(page) })],
});
