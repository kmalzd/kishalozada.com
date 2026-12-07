// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Served from the custom domain in public/CNAME (see README → Deployment).
export default defineConfig({
  site: 'https://kishalozada.com',
  integrations: [sitemap()],
});
