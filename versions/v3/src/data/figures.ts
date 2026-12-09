/* The numbers behind every figure of this version. Nothing here is typed in by hand:
   it is counted or parsed from the shared data when the site is built, so a figure
   can never say something the price list or the portfolio does not. */
import { cases, groups, type Case, type GroupId } from '@shared/data/cases';
import { clients, packs, site, type Pack } from '@shared/data/site';

/* The key. One colour, one meaning, on every page. */
export interface Series {
  id: GroupId;
  name: string;
  /** The first words of the name, shown alone where the key is narrow. */
  head: string;
  tail: string;
  note: string;
  count: number;
}

const heads: Record<GroupId, string> = {
  policy: 'Energy',
  eu: 'EU-funded',
  brand: 'Brands',
  local: 'Identities',
};

export const series: Series[] = groups.map((g) => {
  const head = heads[g.id];
  if (!g.name.startsWith(head)) throw new Error(`The key's short name for "${g.name}" must be how the name begins.`);
  return {
    id: g.id,
    name: g.name,
    head,
    tail: g.name.slice(head.length),
    note: g.note,
    count: cases.filter((c) => c.group === g.id).length,
  };
});

export const seriesById = (id: GroupId) => series.find((s) => s.id === id)!;

/* A package takes the colour of whom it is for. */
const packSeries: Record<string, GroupId> = {
  flagship: 'policy',
  templates: 'policy',
  'eu-kit': 'eu',
  'accessible-pdf': 'policy',
  retainer: 'policy',
};

const number = new Intl.NumberFormat('en-GB');
export const fmt = (n: number) => number.format(n);

/** A small count written out, for a heading: 5 gives "five". */
const words = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
export const word = (n: number) => words[n] ?? String(n);
export const Word = (n: number) => word(n).replace(/^./, (c) => c.toUpperCase());

/** Every amount written in a price, in euros: "from 8,000 €" gives [8000], "1,500 to 3,000 €" gives [1500, 3000]. */
export function euros(price: string): number[] {
  return (price.match(/\d[\d,]*/g) ?? []).map((d) => Number(d.replace(/,/g, '')));
}

export interface Priced extends Pack {
  series: GroupId;
  low: number;
  /** Set when the price is a range. */
  high?: number;
  /** A "from" price: the bar ends where the price starts. */
  open: boolean;
  /** What one price buys: a whole project unless the price list says "per document" or "per month". */
  per: string;
  /** A note the price list adds to the price that is not its unit, such as "plus annual fee". */
  plus?: string;
}

export const priced: Priced[] = packs.map((p) => {
  const [low, high] = euros(p.price);
  if (!Number.isFinite(low)) throw new Error(`No amount found in the price of "${p.name}".`);
  if (!packSeries[p.id]) throw new Error(`The package "${p.id}" has no colour in the key.`);
  const per = p.unit?.match(/^per\s+(.+)$/i)?.[1];
  return {
    ...p,
    series: packSeries[p.id],
    low,
    high,
    open: /^from\b/i.test(p.price),
    per: per ?? 'project',
    plus: per ? undefined : p.unit,
  };
});

/** A price as it must always be printed: with whatever the price list attaches to it. */
export const fullPrice = (p: Pack) => (p.unit ? `${p.price} ${p.unit}` : p.price);

/* The price list by unit, in the order the list first names each: euros per project, per document, per month.
   A price per month is not a smaller price than a project's, so the two are never drawn as one run of bars. */
export const priceUnits = [...new Set(priced.map((p) => p.per))];

export const pricedById = (id: string) => priced.find((p) => p.id === id)!;

/* The euro axis all prices share: round steps, one past the highest price so its value fits beside the bar. */
const step = 2000;
export const priceAxis = (() => {
  const top = Math.max(...priced.map((p) => p.high ?? p.low));
  const max = (Math.ceil(top / step) + 1) * step;
  const ticks: number[] = [];
  for (let v = 0; v <= max; v += step) ticks.push(v);
  return { max, ticks };
})();

/* The flagship's page range, read from its own description. */
export const pages = (() => {
  const found = pricedById('flagship').includes.match(/(\d+) to (\d+) pages/);
  if (!found) throw new Error('The flagship report no longer states its page range.');
  return { low: Number(found[1]), high: Number(found[2]) };
})();

/** What a package's description lists, one entry per thing. */
export function listed(includes: string): string[] {
  return includes
    .replace(/\.$/, '')
    .split(/,\s*|\s+and\s+/)
    .map((part) => part.replace(/^(a|an)\s+/i, '').trim())
    .filter(Boolean);
}

/* Relationships whose first year the case itself states. */
export interface Since {
  item: Case;
  year: number;
}

export const since: Since[] = cases
  .map((item) => {
    const row = item.record.find(([k]) => k === 'Working together since');
    return row ? { item, year: Number(row[1]) } : null;
  })
  .filter((s): s is Since => s !== null && Number.isFinite(s.year));

/* Relationships stated as a length of time, with no first year. Named beside the timeline, never drawn on it. */
export const forSome = cases
  .map((item) => {
    const row = item.record.find(([k]) => k === 'Working together for');
    return row ? { item, length: row[1] } : null;
  })
  .filter((s): s is { item: Case; length: string } => s !== null);

export const lowest = priced.reduce((a, b) => (b.low < a.low ? b : a));

export const counts = {
  cases: cases.length,
  clients: clients.policy.length + clients.brands.length,
  associations: clients.policy.length,
  brands: clients.brands.length,
  packs: packs.length,
  cities: site.cities.length,
  plates: cases.reduce((n, c) => n + c.images.length, 0),
};

/* The portfolio in the order it is shown: group by group, each in the order the data lists it. */
export const portfolio: Case[] = groups.flatMap((g) => cases.filter((c) => c.group === g.id));

/** A case's place in the portfolio, counted from one: the number of its plate. */
export const plateOf = (slug: string) => portfolio.findIndex((c) => c.slug === slug) + 1;

/** The plate number of a photograph that belongs to a case, and that case: "1.4" is the fourth photograph of plate 1. */
export function plateFor(file: string) {
  const item = portfolio.find((c) => c.images.some((i) => i.file === file));
  if (!item) return undefined;
  return { no: `${plateOf(item.slug)}.${item.images.findIndex((i) => i.file === file) + 1}`, item };
}
