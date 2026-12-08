import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/* The site is built for www.thinkthings.es at the root. A preview build, such as the one
   on GitHub Pages, passes its own address and sub-path through SITE_URL and SITE_BASE. */
export default defineConfig({
  site: process.env.SITE_URL || 'https://www.thinkthings.es',
  base: process.env.SITE_BASE || '/',
  trailingSlash: 'always',
  integrations: [sitemap()],
  image: { responsiveStyles: false },
  devToolbar: { enabled: false },
});
