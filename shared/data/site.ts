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
    'A small design studio that works as a partner to communication teams: we help you decide what to make, then we make it better. You work directly with the designers, from the first call to the final file.',
  description:
    'Think Things is a small design studio that works as a partner to the communication teams of companies, brands and European organisations, from deciding what to make to the final file: reports and publications, brand and launch material, and communication kits for EU-funded projects.',
};

export interface Ask {
  request: string;
  question: string;
}

export interface Stage {
  id: string;
  name: string;
  text: string;
}

/* A link to a case inside a sentence: the words around the client's name, which links to the case. */
export interface Proof {
  before: string;
  client: string;
  after: string;
  href: string;
}

/* How the studio works with a communication team: the thinking first, then the pieces. The home page of
   every version carries the summary and a way to the page; the page carries the whole argument. Said the
   same way in every version; each version lays it out in its own world. */
export const approach = {
  title: 'How we work',
  href: to('/how-we-work/'),
  heading: 'Think first. Then things.',
  description:
    'How Think Things works with communication teams: we help you decide what to make, from the objective to the final file, then we design it. The questions we ask, where we come in, and what changes for your team.',
  /* The home page's summary. */
  summary:
    'Your team can always find someone to produce the pieces. What is harder to find is a partner who helps you decide what to make. We do that thinking with you, then we design the pieces, and they come out better for it. It is in our name.',
  lead:
    'Your team can always find someone to produce the pieces. What is harder to find is a partner who helps you decide what to make: what each piece has to achieve, what to say first, which format will work and which will not. We do that thinking with you, then we design the pieces, and they come out better because every decision has a reason. It is in our name.',
  asks: {
    heading: 'What you ask for, what we ask back',
    lead: 'Three requests we often get, and the question we answer each one with before we design anything.',
    items: [
      { request: 'An annual report.', question: 'Who has to act on it, and what should they know by page three?' },
      {
        request: 'Templates for the project’s deliverables.',
        question: 'Which partner will fill them in a hurry, and how do we make them hard to get wrong?',
      },
      {
        request: 'A brochure for the launch.',
        question: 'Who decides after reading it, and is a brochure what they will actually read?',
      },
    ] as Ask[],
  },
  stages: {
    heading: 'Where we come in',
    items: [
      { id: 'objective', name: 'Objective', text: 'What has to change, and for whom.' },
      { id: 'message', name: 'Message', text: 'What to lead with, and what to cut.' },
      { id: 'plan', name: 'Plan', text: 'Which pieces, in which channel, and when.' },
      { id: 'idea', name: 'Idea', text: 'The concept that makes it land.' },
      { id: 'design', name: 'Design', text: 'Layout, data, images and the files.' },
      { id: 'after', name: 'After', text: 'Accessible versions, templates and the next piece.' },
    ] as Stage[],
    /* Who covers which stages, counted from 1. */
    spans: [
      { who: 'A production supplier', from: 5, to: 5 },
      { who: 'Think Things', from: 1, to: 6 },
    ],
    caption:
      'A production supplier comes in at the design, with the brief already written, and leaves with the file. We come in at the objective and stay for the next piece.',
  },
  gains: {
    heading: 'What changes for your team',
    items: [
      {
        title: 'A brief that gets sharper, not longer',
        text: 'We help you settle what the piece is for before anyone lays out a page, so the work starts from the right question.',
      },
      {
        title: 'A reason for every decision',
        text: 'Each choice comes with its why, so you can defend it in front of your management.',
      },
      {
        title: 'No hand-off',
        text: 'The people who plan your piece are the people who design it. Nothing gets lost between a strategy document and a layout.',
      },
      {
        title: 'Pieces that build on each other',
        text: 'We keep your brand and your calendar in view, not only this job, so the next piece starts where this one ended.',
      },
    ],
  },
  people: {
    heading: 'Who does the thinking',
    text: 'The thinking and the making sit with the same two people. Eric trained in the strategic planning of corporate communication and has taken campaigns from the plan to the last piece for more than twenty years. Noelia has designed publications and identities in studios and agencies since 2010.',
    stays: [
      { client: 'Hydrogen Europe', since: 'since 2018', href: to('/work/hydrogen-europe/') },
      { client: 'Carolina Herrera', since: 'since 2016', href: to('/work/carolina-herrera/') },
      { client: 'UP Padel Club', since: 'for more than ten years', href: to('/work/up-padel-club/') },
    ],
    proofs: [
      {
        before: 'For ',
        client: 'Ribaguifi',
        after: ', the work began with the plan: a twofold campaign and a mock referendum in Artieda that Aragón TV covered.',
        href: to('/work/ribaguifi/'),
      },
      {
        before: 'For ',
        client: 'AliExpress',
        after: ', we joined the creative team at Ogilvy in Madrid, from the campaign proposals to the TV, online and print pieces.',
        href: to('/work/aliexpress/'),
      },
    ] as Proof[],
  },
  close: 'Bring us the problem, not only the piece.',
};

export const nav = [
  { href: to('/work/'), label: 'Work' },
  { href: to('/report-design/'), label: 'Report design' },
  { href: to('/eu-project-kit/'), label: 'EU project kit' },
  { href: to('/how-we-work/'), label: 'How we work' },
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
