/* The home shelf. Every spine is a real publication or project, with its real title. */
export type SpineTone = 'ink' | 'paper' | 'orange' | 'teal';

export interface Spine {
  id: string;
  title: string;
  client: string;
  kind: string;
  note: string;
  caseSlug: string;
  image: string;
  alt: string;
  tone: SpineTone;
  /** Long titles are set on two lines of the spine, broken here by hand. */
  lines?: [string, string];
  /** Height as a share of the shelf. */
  h: number;
  /** Title size in px on a 414px-high shelf (it scales with the shelf). The spine's width follows from it. */
  fs: number;
  /** 1 always shown, 2 from 1240px wide, 3 from 1560px. */
  tier: 1 | 2 | 3;
  open?: boolean;
  /** Leans on the book to its left until it is pulled out. Give it to one short book only. */
  lean?: boolean;
}

export const spines: Spine[] = [
  {
    id: 'heroes', title: 'Heroes of Hydrogen', client: 'Hydrogen Europe', kind: 'Photobook',
    note: 'A photographic documentary of the birth of the hydrogen economy.',
    caseSlug: 'hydrogen-europe', image: 'he-heroes-2022',
    alt: 'Four copies of the photobook Heroes of Hydrogen with aerial photographs on the cover.',
    tone: 'ink', h: 84, fs: 32, tier: 1,
  },
  {
    id: 'quarterly', title: 'The Hydrogen Europe Quarterly', client: 'Hydrogen Europe', kind: 'Magazine',
    note: 'The magazine of the hydrogen sector, issue after issue.',
    caseSlug: 'hydrogen-europe', image: 'he-quarterly-covers',
    alt: 'Many issues of The Hydrogen Europe Quarterly arranged in a diagonal grid of covers.',
    tone: 'paper', h: 78, fs: 17, tier: 1,
  },
  {
    id: 'philosophy', title: 'The Hydrogen Philosophy', client: 'Hydrogen Europe', kind: 'Book',
    note: 'Editorial design of the book by Hydrogen Europe’s CEO, Jorgo Chatzimarkakis.',
    caseSlug: 'hydrogen-europe', image: 'he-philosophy-stack',
    alt: 'A stack of copies of The Hydrogen Philosophy, a teal hardback, on a yellow background.',
    tone: 'teal', h: 93, fs: 28, tier: 1, open: true,
  },
  {
    id: 'ammonia', title: 'Clean Ammonia in the Future Energy System',
    lines: ['Clean Ammonia in the', 'Future Energy System'], client: 'Hydrogen Europe', kind: 'Report',
    note: 'A technical report with its own hexagon system for chapters and figures.',
    caseSlug: 'hydrogen-europe', image: 'he-clean-ammonia',
    alt: 'Cover and introduction spread of the report Clean Ammonia in the Future Energy System on a purple background.',
    tone: 'orange', h: 80, fs: 19, tier: 3,
  },
  {
    id: 'steel', title: 'Steel from Solar Energy', client: 'Hydrogen Europe', kind: 'Report',
    note: 'A techno-economic assessment, designed to be read.',
    caseSlug: 'hydrogen-europe', image: 'he-steel-from-solar',
    alt: 'Cover and an inside spread of the report Steel from Solar Energy.',
    tone: 'ink', h: 74, fs: 22, tier: 2,
  },
  {
    id: 'wonders', title: '7 Solar Wonders', client: 'SolarPower Europe', kind: 'Report',
    note: 'One wonder per spread, one figure you can read from across the table.',
    caseSlug: 'solarpower-europe', image: 'spe-solar-wonders-cover',
    alt: 'Three copies of 7 Solar Wonders, a landscape report with a diagonal grid of solar photographs on the cover.',
    tone: 'paper', h: 66, fs: 28, tier: 1, lean: true,
  },
  {
    id: 'housing', title: 'The State of Housing in Europe',
    lines: ['The State of', 'Housing in Europe'], client: 'Housing Europe', kind: 'Flagship report',
    note: 'The biennial publication of the Housing Europe Observatory, country by country.',
    caseSlug: 'housing-europe', image: 'hou-covers',
    alt: 'Two editions of The State of Housing in Europe with coral and teal covers over photographs of housing blocks.',
    tone: 'teal', h: 97, fs: 33, tier: 1,
  },
  {
    id: 'map', title: 'The smartEn Map', client: 'smartEn', kind: 'Report series',
    note: 'A recurring publication, with editions in 2019 and 2024.',
    caseSlug: 'smarten', image: 'sm-map-2019-covers',
    alt: 'Three copies of The smartEn Map 2019 with light trails over a city at dusk on the cover.',
    tone: 'orange', h: 81, fs: 30, tier: 1,
  },
  {
    id: 'laws', title: 'Implementing EU Laws', client: 'smartEn', kind: 'Guide',
    note: 'A guide to activate demand-side flexibility in the EU 27 Member States.',
    caseSlug: 'smarten', image: 'sm-implementing-eu-laws',
    alt: 'Cover of Implementing EU Laws, a blue report with a dotted map of Europe in gold.',
    tone: 'ink', h: 72, fs: 22, tier: 2,
  },
  {
    id: 'prosumers', title: 'Smart Energy Prosumers', client: 'smartEn', kind: 'Report',
    note: 'Isometric illustration and blue information panels for a market overview.',
    caseSlug: 'smarten', image: 'sm-prosumers-covers',
    alt: 'Two smartEn covers, including Smart Energy Prosumers, with isometric illustrations of buildings and solar panels.',
    tone: 'paper', h: 86, fs: 24, tier: 3,
  },
  {
    id: 'celine', title: 'CELINE', client: 'EU project', kind: 'Project identity kit',
    note: 'Logo, palette, iconography, brochures, roll-ups and website for a European project.',
    caseSlug: 'celine', image: 'ce-posters-street',
    alt: 'A wall of CELINE posters in a blue to yellow gradient with a passer-by walking in front.',
    tone: 'teal', h: 89, fs: 40, tier: 1,
  },
  {
    id: 'v2market', title: 'V2Market', client: 'EU project', kind: 'Project identity',
    note: 'A V and a 2 joined in one line, for vehicle-to-grid charging.',
    caseSlug: 'v2market', image: 'v2-branding',
    alt: 'V2Market stationery in white and turquoise with single-line illustrations.',
    tone: 'paper', h: 68, fs: 28, tier: 2,
  },
  {
    id: 'unicum', title: 'Unicum 19', client: 'ESCRBCC', kind: 'Magazine',
    note: 'The annual magazine of Catalonia’s school of conservation and restoration.',
    caseSlug: 'escrbcc', image: 'uni-spreads',
    alt: 'Several open copies of Unicum magazine laid diagonally, with green and ochre chapter openers.',
    tone: 'orange', h: 77, fs: 32, tier: 2,
  },
  {
    id: 'herrera', title: 'Carolina Herrera', client: 'Puig', kind: 'Training material',
    note: 'Presentations, sales sheets and events for every fragrance launch since 2016.',
    caseSlug: 'carolina-herrera', image: 'ch-slides',
    alt: 'A diagonal grid of Carolina Herrera training slides and a laptop, in red, white and black.',
    tone: 'ink', h: 91, fs: 32, tier: 1,
  },
];
