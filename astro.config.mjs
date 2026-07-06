// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://converteonline.com.br',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/politica-de-privacidade'),
    }),
  ],
});