// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// For now the site is served as a GitHub Pages project page at
// https://kmalzd.github.io/kishalozada.com/. Once kishalozada.com is bought:
// set site to 'https://kishalozada.com', remove `base`, and add public/CNAME
// containing kishalozada.com (see README → Deployment).
export default defineConfig({
  site: 'https://kmalzd.github.io',
  base: '/kishalozada.com/',
  integrations: [sitemap()],
});
