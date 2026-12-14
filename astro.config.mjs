import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// SITE et BASE sont fournis par le workflow GitHub Pages (.github/workflows/deploy.yml).
// En local, les valeurs par défaut ci-dessous s'appliquent.
export default defineConfig({
  site: process.env.SITE || 'http://localhost:4321',
  base: process.env.BASE || '/',
  integrations: [sitemap({ filter: (p) => !/merci|mentions|confidentialite/.test(p) })],
});
