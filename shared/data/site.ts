import { to } from './paths';

export const site = {
  name: 'Think Things',
  legalName: 'Think Things Studio',
  url: 'https://www.thinkthings.es',
  email: 'hola@thinkthings.es',
  cities: ['Barcelona', 'Zaragoza'],
  instagram: 'https://www.instagram.com/thinkthings_studio/',
  youtube: 'https://www.youtube.com/@thinkthings514',
  tagline: 'Reports and publications that make complex content clear.',
  /* The line beside the headline of every home page. */
  deck:
    'A small design studio that brings judgement, strategy and creativity to companies, brands and European organisations. You work directly with the designers, from the first call to the final file.',
  description:
    'Think Things is a small design studio that brings judgement, strategy and creativity to the communication of companies, brands and European organisations: reports and publications, brand and launch material, and communication kits for EU-funded projects.',
};

export interface Point {
  id: string;
  name: string;
  text: string;
  /** One real piece of work that shows it: the sentence around the client's name, which links to the case. */
  proof: { before: string; client: string; after: string; href: string };
}

/* What the studio brings besides the design, for communication teams that want a partner rather than a
   supplier of pieces. Said the same way in every version; each version lays it out in its own world. */
export const value = {
  heading: 'Judgement, strategy and creativity',
  lead:
    'A communication team with a budget can always find someone to produce the pieces. What is harder to find is a partner who asks what each piece is for, says plainly what will work, and brings the idea that makes it land. That is what we add to the design.',
  points: [
    {
      id: 'judgement',
      name: 'Judgement',
      text:
        'We tell you what we think, and why: what to lead with, what to cut, which format the content needs, and when a request will not get you the result you want. You get a point of view you can defend in front of your management, not a file waiting for instructions.',
      proof: { before: '', client: 'Hydrogen Europe', after: ' has published with us since 2018.', href: to('/work/hydrogen-europe/') },
    },
    {
      id: 'strategy',
      name: 'Strategy',
      text:
        'Before the first layout we work out what the piece has to achieve, for whom, and where it sits in your calendar and your brand. The design follows from that. Eric trained in the strategic planning of corporate communication and has taken campaigns from the plan to the last piece for more than twenty years.',
      proof: { before: 'For ', client: 'Ribaguifi', after: ', the plan was a campaign and a mock referendum in a village. Aragón TV covered it.', href: to('/work/ribaguifi/') },
    },
    {
      id: 'creativity',
      name: 'Creativity',
      text:
        'An idea of our own for every brief: the concept that gives a report a voice, a launch a story and a dense figure a shape you read at a glance. Never your logo dropped into a template.',
      proof: { before: 'For ', client: 'AliExpress', after: ' we joined the creative team at Ogilvy in Madrid, from the campaign proposals to the TV, online and print pieces.', href: to('/work/aliexpress/') },
    },
  ] as Point[],
  close:
    'For your team, that means a brief that gets sharper instead of longer, decisions you can explain, and pieces that do a job instead of filling a slot.',
};

export const nav = [
  { href: to('/work/'), label: 'Work' },
  { href: to('/report-design/'), label: 'Report design' },
  { href: to('/eu-project-kit/'), label: 'EU project kit' },
  { href: to('/studio/'), label: 'Studio' },
];

export interface Pack {
  id: string;
  name: string;
  short: string;
  forWhom: string;
  includes: string;
  price: string;
  unit?: string;
  href?: string;
}

/* Prices approved by the studio for publication. Change them here only. */
export const packs: Pack[] = [
  {
    id: 'flagship',
    name: 'Flagship report',
    short: 'flagship report',
    forWhom: 'Associations and companies',
    includes:
      'Concept, editorial system, 40 to 80 pages, infographics and icons, accessible PDF and web version.',
    price: 'from 8,000 €',
    href: to('/report-design/'),
  },
  {
    id: 'templates',
    name: 'Template system',
    short: 'template system',
    forWhom: 'Organisations that publish often',
    includes:
      'InDesign, Word and PowerPoint templates for briefings, position papers and presentations, with a usage guide.',
    price: 'from 4,500 €',
    href: to('/report-design/#templates'),
  },
  {
    id: 'eu-kit',
    name: 'EU project kit',
    short: 'EU project kit',
    forWhom: 'Horizon Europe, LIFE and Interreg consortia',
    includes:
      'Identity, deliverable templates, poster, roll-up, brochure and a basic website.',
    price: 'from 7,500 €',
    unit: 'plus annual fee',
    href: to('/eu-project-kit/'),
  },
  {
    id: 'accessible-pdf',
    name: 'Accessible PDF',
    short: 'accessible PDF',
    forWhom: 'Documents already designed, or new ones',
    includes: 'Tagging, reading order, alternative text and a PDF/UA check.',
    price: 'from 600 €',
    unit: 'per document',
    href: to('/report-design/#accessible-pdf'),
  },
  {
    id: 'retainer',
    name: 'Annual retainer',
    short: 'year of publications',
    forWhom: 'Clients who publish all year',
    includes: 'A monthly pool of work with priority and a fixed price.',
    price: '1,500 to 3,000 €',
    unit: 'per month',
    href: to('/report-design/#retainer'),
  },
];

export const timings = [
  { id: 'asap', label: 'as soon as possible' },
  { id: '1-2', label: 'in one or two months' },
  { id: '3-6', label: 'in three to six months' },
  { id: 'later', label: 'later, no date yet' },
];

export const clients = {
  policy: [
    'Hydrogen Europe',
    'SolarPower Europe',
    'smartEn',
    'Housing Europe',
    'APPLiA',
    'RE-Source',
    'Element Energy',
    'SINTEF',
  ],
  brands: ['Puig', 'Carolina Herrera', 'AliExpress', 'FC Barcelona', 'Abacus', 'Velcro'],
};
