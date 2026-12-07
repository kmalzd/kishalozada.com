// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// When you buy a custom domain: change `site` to it and add public/CNAME (see README).
export default defineConfig({
  site: 'https://kmalzd.github.io',
  integrations: [sitemap()],
});
