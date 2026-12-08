import type { APIRoute } from 'astro';
import { cases, shelves } from '../data/cases';
import { clients, packs, site } from '../data/site';
import { to } from '../data/paths';

/* A plain-text summary of the site for language models, built from the same data as the pages. */
export const GET: APIRoute = () => {
  const url = (path: string) => new URL(to(path), import.meta.env.SITE).href;
  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.tagline} ${site.description}`,
    '',
    `Contact: ${site.email}. Studio language for international clients: English.`,
    '',
    '## Services',
    '',
    `- [Report design](${url('/report-design/')}): annual reports, position papers, magazines and books, with infographics and an accessible PDF.`,
    `- [EU project communication kit](${url('/eu-project-kit/')}): identity, deliverable templates, poster, roll-up, brochure and a basic website for Horizon Europe, LIFE and Interreg consortia.`,
    `- [Start a brief](${url('/start/')}): how to commission the studio.`,
    '',
    '## Packages and prices',
    '',
    ...packs.map((p) => `- ${p.name} (${p.forWhom}): ${p.includes} ${p.price}${p.unit ? ' ' + p.unit : ''}.`),
    '- Every package includes two rounds of revisions.',
    '',
    '## Clients',
    '',
    `- Associations and institutes: ${clients.policy.join(', ')}.`,
    `- Brands: ${clients.brands.join(', ')}.`,
    '',
    '## Work',
    '',
    ...shelves.flatMap((shelf) => [
      `### ${shelf.name}`,
      '',
      ...cases
        .filter((c) => c.shelf === shelf.id)
        .map((c) => `- [${c.client}](${url(`/work/${c.slug}/`)}): ${c.kind}. ${c.lead}`),
      '',
    ]),
    '## Studio',
    '',
    `- [Studio](${url('/studio/')}): Eric Puig, art director and photographer, and Noelia Barreda, graphic designer specialised in editorial design. Based in ${site.cities.join(' and ')}, Spain.`,
    '',
  ];

  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
