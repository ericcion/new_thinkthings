import { to } from './paths';

export const site = {
  name: 'Think Things',
  legalName: 'Think Things Studio',
  url: 'https://www.thinkthings.es',
  email: 'hola@thinkthings.es',
  cities: ['Barcelona', 'Zaragoza'],
  instagram: 'https://www.instagram.com/thinkthings_studio/',
  youtube: 'https://www.youtube.com/@thinkthings514',
  tagline: 'Reports and publications that make complex energy and policy content clear.',
  description:
    'Think Things is a two-person design studio in Barcelona and Zaragoza. We design reports, magazines and books for European energy, climate and housing organisations, and communication kits for EU-funded projects.',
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
