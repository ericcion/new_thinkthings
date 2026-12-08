# Think Things

The website of Think Things, a two-person design studio in Barcelona and Zaragoza: reports and publications for European energy, climate and housing organisations, and communication kits for EU-funded projects.

Built with [Astro](https://astro.build). Static output, no server.

## Run it

```bash
npm install
```

```bash
npm run dev
```

The site opens at `http://localhost:4321`. To build the static files into `dist/`:

```bash
npm run build
```

## Publish it

Pushing to `main` (or to the working branch) runs `.github/workflows/pages.yml`, which builds the site and publishes it on GitHub Pages at `https://<owner>.github.io/new_thinkthings/`. For that to work, the repository's Settings, Pages, Source must be set to "GitHub Actions".

The site is built for `https://www.thinkthings.es` at the root of the domain. A preview such as the Pages one lives under a sub-path, so the workflow passes the address and the sub-path to the build as `SITE_URL` and `SITE_BASE`, and every internal link goes through `to()` in `src/data/paths.ts`. A preview build marks itself `noindex`, so it stays out of search results until the site is on its own domain.

## Where things live

| What | Where |
| --- | --- |
| Packages and prices, clients, contact details | `src/data/site.ts` |
| Cases (text, record rows, images) | `src/data/cases.ts` |
| The thought bubbles in the home hero | `src/data/thoughts.ts` |
| Photographs of the work | `src/assets/work/` |
| Colours, type scale, shared styles | `src/styles/global.css` |
| Pages | `src/pages/` |
| Internal links (sub-path aware) | `src/data/paths.ts` |

Prices are written once, in `src/data/site.ts`, and every page, the structured data and `llms.txt` read them from there.

## Design context

`PRODUCT.md` holds the product context and `DESIGN.md` the visual system. Both are read by the [Impeccable](https://github.com/pbakaus/impeccable) skill installed in `.claude/skills/impeccable/`.
