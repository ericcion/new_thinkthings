import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { fileURLToPath } from 'node:url';

const here = (path) => fileURLToPath(new URL(path, import.meta.url));

/* This repository holds three designs of the same website, one per folder in versions/.
   They share their content (shared/) and differ in everything a visitor sees.

   Built together, each one lands in its own sub-path: /v1/, /v2/, /v3/.
   SITE_ONLY=v2 builds that one alone at the root, which is how the chosen design goes live.

   The site is meant for www.thinkthings.es. A preview build, such as the one on GitHub Pages,
   passes its own address and sub-path through SITE_URL and SITE_BASE. */
export function version(name) {
  const alone = process.env.SITE_ONLY === name;
  const root = (process.env.SITE_BASE || '').replace(/\/+$/, '');

  return defineConfig({
    site: process.env.SITE_URL || 'https://www.thinkthings.es',
    base: alone ? `${root}/` : `${root}/${name}/`,
    outDir: here(alone ? './dist/' : `./dist/${name}/`),
    publicDir: here('./shared/public/'),
    cacheDir: here(`./node_modules/.astro-${name}/`),
    trailingSlash: 'always',
    integrations: [sitemap()],
    image: { responsiveStyles: false },
    devToolbar: { enabled: false },
    vite: {
      resolve: { alias: { '@shared': here('./shared') } },
      server: { fs: { allow: [here('.')] } },
    },
  });
}
