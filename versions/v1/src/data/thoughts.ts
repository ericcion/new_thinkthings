/* The home hero's thoughts. Each one is a real publication or project, named as its case names it. */
export type ThoughtTone = 'ink' | 'paper' | 'orange' | 'teal';

export interface Thought {
  id: string;
  title: string;
  client: string;
  kind: string;
  caseSlug: string;
  image: string;
  tone: ThoughtTone;
  /** Diameter at rest, in px at the default text size. Keep them between 60 and 130. */
  size: number;
  /** 1 always shown, 2 from 900px wide, 3 from 1180px, 4 from 1400px. Keep them in this order in the list. */
  tier: 1 | 2 | 3 | 4;
}

export const thoughts: Thought[] = [
  { id: 'philosophy', title: 'The Hydrogen Philosophy', client: 'Hydrogen Europe', kind: 'Book', caseSlug: 'hydrogen-europe', image: 'he-philosophy-stack', tone: 'teal', size: 124, tier: 1 },
  { id: 'quarterly', title: 'The Hydrogen Europe Quarterly', client: 'Hydrogen Europe', kind: 'Magazine', caseSlug: 'hydrogen-europe', image: 'he-quarterly-covers', tone: 'paper', size: 84, tier: 1 },
  { id: 'heroes', title: 'Heroes of Hydrogen', client: 'Hydrogen Europe', kind: 'Photobook', caseSlug: 'hydrogen-europe', image: 'he-heroes-2022', tone: 'ink', size: 104, tier: 1 },
  { id: 'housing', title: 'The State of Housing in Europe', client: 'Housing Europe', kind: 'Flagship report', caseSlug: 'housing-europe', image: 'hou-covers', tone: 'teal', size: 112, tier: 1 },
  { id: 'wonders', title: '7 Solar Wonders', client: 'SolarPower Europe', kind: 'Report', caseSlug: 'solarpower-europe', image: 'spe-solar-wonders-cover', tone: 'paper', size: 92, tier: 1 },
  { id: 'map', title: 'The smartEn Map', client: 'smartEn', kind: 'Report series', caseSlug: 'smarten', image: 'sm-map-2019-covers', tone: 'orange', size: 76, tier: 1 },
  { id: 'celine', title: 'CELINE', client: 'EU project', kind: 'Project identity kit', caseSlug: 'celine', image: 'ce-posters-street', tone: 'orange', size: 118, tier: 1 },
  { id: 'herrera', title: 'Carolina Herrera', client: 'Puig', kind: 'Training material', caseSlug: 'carolina-herrera', image: 'ch-slides', tone: 'orange', size: 96, tier: 1 },
  { id: 'weee', title: 'The home appliance industry in figures', client: 'APPLiA', kind: 'Statistical reports', caseSlug: 'applia', image: 'ap-weee', tone: 'paper', size: 88, tier: 2 },
  { id: 'unicum', title: 'Unicum 19', client: 'ESCRBCC', kind: 'Magazine', caseSlug: 'escrbcc', image: 'uni-spreads', tone: 'ink', size: 100, tier: 2 },
  { id: 'steel', title: 'Steel from Solar Energy', client: 'Hydrogen Europe', kind: 'Report', caseSlug: 'hydrogen-europe', image: 'he-steel-from-solar', tone: 'ink', size: 72, tier: 3 },
  { id: 'prosumers', title: 'Smart Energy Prosumers', client: 'smartEn', kind: 'Report', caseSlug: 'smarten', image: 'sm-prosumers-covers', tone: 'paper', size: 66, tier: 3 },
  { id: 'v2market', title: 'V2Market', client: 'EU project', kind: 'Project identity', caseSlug: 'v2market', image: 'v2-branding', tone: 'teal', size: 70, tier: 3 },
  { id: 'ammonia', title: 'Clean Ammonia in the Future Energy System', client: 'Hydrogen Europe', kind: 'Report', caseSlug: 'hydrogen-europe', image: 'he-clean-ammonia', tone: 'orange', size: 80, tier: 4 },
  { id: 'laws', title: 'Implementing EU Laws', client: 'smartEn', kind: 'Guide', caseSlug: 'smarten', image: 'sm-implementing-eu-laws', tone: 'ink', size: 62, tier: 4 },
];
