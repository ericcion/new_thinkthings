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

## Where things live

| What | Where |
| --- | --- |
| Packages and prices, clients, contact details | `src/data/site.ts` |
| Cases (text, record rows, images) | `src/data/cases.ts` |
| The spines on the home shelf | `src/data/spines.ts` |
| Photographs of the work | `src/assets/work/` |
| Colours, type scale, shared styles | `src/styles/global.css` |
| Pages | `src/pages/` |

Prices are written once, in `src/data/site.ts`, and every page, the structured data and `llms.txt` read them from there.

## Design context

`PRODUCT.md` holds the product context and `DESIGN.md` the visual system. Both are read by the [Impeccable](https://github.com/pbakaus/impeccable) skill installed in `.claude/skills/impeccable/`.
