# Think Things

The website of Think Things, a two-person design studio in Barcelona and Zaragoza: reports and publications for European energy, climate and housing organisations, and communication kits for EU-funded projects.

Built with [Astro](https://astro.build). Static output, no server.

## Three designs, one content

The repository holds three complete designs of the same website, so they can be compared side by side:

| Version | Name | Folder |
| --- | --- | --- |
| v1 | The thought bubbles | `versions/v1/` |
| v2 | The poster wall | `versions/v2/` |
| v3 | The key figures | `versions/v3/` |

They share everything in `shared/` (cases, prices, clients, photographs, the brief form's behaviour) and differ in everything a visitor sees: each version has its own pages, components, styles and scripts in `versions/<version>/src/`.

## Run it

```bash
npm install
```

One version at a time, with live reload, at `http://localhost:4321/v1/` (or `/v2/`, `/v3/`):

```bash
npm run dev:v1
```

```bash
npm run dev:v2
```

```bash
npm run dev:v3
```

To build all three into `dist/`, with a page at the root that lists them:

```bash
npm run build
```

To look at that build as it will be published, at `http://localhost:4321/`:

```bash
npm run preview
```

## Go live with one of them

Once a design is chosen, this builds it alone at the root of `dist/`, without the other two and without the page that lists them:

```bash
npm run build -- v2
```

## Publish the preview

Pushing to `main` (or to the working branch) runs `.github/workflows/pages.yml`, which builds the three versions and publishes them on GitHub Pages at `https://<owner>.github.io/new_thinkthings/`, each under its own sub-path (`/v1/`, `/v2/`, `/v3/`). For that to work, the repository's Settings, Pages, Source must be set to "GitHub Actions".

The site is meant for `https://www.thinkthings.es`. A preview such as the Pages one lives at another address and under a sub-path, so the workflow passes both to the build as `SITE_URL` and `SITE_BASE`, and every internal link goes through `to()` in `shared/data/paths.ts`. A preview build marks itself `noindex`, so it stays out of search results until the site is on its own domain.

## Where things live

| What | Where |
| --- | --- |
| Packages and prices, clients, contact details | `shared/data/site.ts` |
| Cases (text, record rows, images) | `shared/data/cases.ts` |
| Photographs of the work, logo | `shared/assets/` |
| The brief form's behaviour (it writes an email) | `shared/scripts/brief.ts` |
| Internal links (sub-path aware) | `shared/data/paths.ts` |
| `llms.txt` and the structured data | `shared/data/llms.ts`, `shared/data/schema.ts` |
| Favicon, `robots.txt` | `shared/public/` |
| A version's pages, components, styles and scripts | `versions/<version>/src/` |
| The list of versions and the build | `scripts/versions.mjs`, `scripts/build.mjs`, `astro.shared.mjs` |

Prices are written once, in `shared/data/site.ts`, and every page of every version, the structured data and `llms.txt` read them from there.

## Design context

`PRODUCT.md` holds the product context, shared by the three versions. Each version records its own visual system in `versions/<version>/DESIGN.md`. Both are read by the [Impeccable](https://github.com/pbakaus/impeccable) skill installed in `.claude/skills/impeccable/`.
