#!/usr/bin/env node
/* Builds the site.

   npm run build         every version, each in its own folder (dist/v1/, dist/v2/, dist/v3/),
                         plus a page at dist/ that lists them
   npm run build -- v2   that version alone, at the root of dist/, ready to go live

   SITE_URL and SITE_BASE set the address and the sub-path of a preview (see astro.shared.mjs). */
import { spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { versions } from './versions.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const require = createRequire(import.meta.url);
const astro = join(dirname(require.resolve('astro/package.json')), 'bin', 'astro.mjs');

const only = process.argv[2];
const present = versions.filter((v) => existsSync(join(root, 'versions', v.id, 'astro.config.mjs')));
const wanted = only ? present.filter((v) => v.id === only) : present;

if (!wanted.length) {
  console.error(only ? `There is no version "${only}" in versions/.` : 'There is nothing to build in versions/.');
  process.exit(1);
}

rmSync(dist, { recursive: true, force: true });

for (const v of wanted) {
  console.log(`\n${v.id}  ${v.name}`);
  const run = spawnSync(process.execPath, [astro, 'build', '--root', join('versions', v.id)], {
    cwd: root,
    stdio: 'inherit',
    env: { ...process.env, SITE_ONLY: only ?? '' },
  });
  if (run.status !== 0) process.exit(run.status ?? 1);
}

if (!only) {
  /* The page that lists the versions. It stands outside the three designs and borrows only the brand:
     the two typefaces and the aqua. */
  const fonts = join(dist, '_fonts');
  mkdirSync(fonts, { recursive: true });
  const anton = 'anton-latin-400-normal.woff2';
  const epilogue = 'epilogue-latin-wght-normal.woff2';
  copyFileSync(join(dirname(require.resolve('@fontsource/anton/package.json')), 'files', anton), join(fonts, anton));
  copyFileSync(
    join(dirname(require.resolve('@fontsource-variable/epilogue/package.json')), 'files', epilogue),
    join(fonts, epilogue),
  );

  const base = (process.env.SITE_BASE || '').replace(/\/+$/, '');
  const page = ({ title, heading, lead }) => `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="noindex" />
    <title>${title}</title>
    <link rel="icon" type="image/png" href="${base}/${wanted[0].id}/favicon.png" />
    <style>
      @font-face { font-family: Anton; src: url(${base}/_fonts/${anton}) format('woff2'); font-display: swap; }
      @font-face { font-family: Epilogue; src: url(${base}/_fonts/${epilogue}) format('woff2'); font-weight: 100 900; font-display: swap; }
      * { box-sizing: border-box; margin: 0; }
      html { font: 400 1.0625rem/1.5 Epilogue, system-ui, sans-serif; color: #0b0b0b; background: #8ecfd3; }
      body { min-height: 100svh; display: grid; align-content: center; padding: clamp(1.5rem, 5vw, 5rem); }
      main { width: min(100%, 72rem); margin-inline: auto; display: grid; gap: clamp(1.5rem, 4vw, 3rem); }
      h1 { font: 400 clamp(2.6rem, 8vw, 6.5rem)/0.95 Anton, Impact, sans-serif; text-transform: uppercase; max-width: 11em; text-wrap: balance; }
      .lead { max-width: 34em; font-size: 1.15rem; }
      ol { list-style: none; padding: 0; display: grid; gap: 0.75rem; grid-template-columns: repeat(auto-fit, minmax(min(100%, 19rem), 1fr)); }
      a { display: grid; gap: 0.6rem; align-content: start; height: 100%; padding: 1.4rem 1.5rem 1.6rem; color: #fff; background: #0b0b0b; text-decoration: none; transition: background-color 0.2s, color 0.2s; }
      a:hover { background: #fff; color: #0b0b0b; }
      a:focus-visible { outline: 3px solid #0b0b0b; outline-offset: 4px; }
      .id { font: 400 3.4rem/1 Anton, Impact, sans-serif; text-transform: uppercase; }
      .name { font-weight: 700; font-size: 1.15rem; }
      .note { font-size: 0.95rem; }
    </style>
  </head>
  <body>
    <main>
      <h1>${heading}</h1>
      <p class="lead">${lead}</p>
      <ol>
${wanted
  .map(
    (v) => `        <li>
          <a href="${base}/${v.id}/">
            <span class="id">${v.id}</span>
            <span class="name">${v.name}</span>
            <span class="note">${v.note}</span>
          </a>
        </li>`,
  )
  .join('\n')}
      </ol>
    </main>
  </body>
</html>
`;

  const count = ['One design', 'Two designs', 'Three designs'][wanted.length - 1] ?? `${wanted.length} designs`;
  writeFileSync(
    join(dist, 'index.html'),
    page({
      title: 'Think Things, new website: the designs',
      heading: `${count} of the same website`,
      lead: 'Same studio, same content, same prices and the same projects. Only the design changes. Open each one and compare.',
    }),
  );
  writeFileSync(
    join(dist, '404.html'),
    page({
      title: 'Page not found | Think Things',
      heading: 'This page does not exist',
      lead: 'Pick one of the designs of the new Think Things website and carry on from there.',
    }),
  );
  console.log(`\nBuilt ${wanted.map((v) => v.id).join(', ')} and the page that lists them.`);
}
