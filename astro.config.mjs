// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Tiene que coincidir con SITE.url (src/data/site.js)
  site: 'https://www.mediadesign.com.ar',
  integrations: [
    react(),
    // Sitemap automático (/sitemap-index.xml); el 404 queda afuera
    sitemap({ filter: (page) => !page.includes('/404') }),
  ],
  vite: {
    plugins: [tailwindcss()]
  }
});