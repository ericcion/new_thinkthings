import { cases, groups } from './cases';
import { approach, clients, packs, site } from './site';
import { to } from './paths';

/* A plain-text summary of the site for language models, built from the same data as the pages.
   Every version serves it at /llms.txt. */
export function llms(): string {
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
    `- [${approach.title}](${url('/how-we-work/')}): ${approach.description}`,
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
    ...groups.flatMap((group) => [
      `### ${group.name}`,
      '',
      ...cases
        .filter((c) => c.group === group.id)
        .map((c) => `- [${c.client}](${url(`/work/${c.slug}/`)}): ${c.kind}. ${c.lead}`),
      '',
    ]),
    '## Studio',
    '',
    `- [Studio](${url('/studio/')}): Eric Puig, art director and photographer, and Noelia Barreda, graphic designer specialised in editorial design. Based in ${site.cities.join(' and ')}, Spain.`,
    '',
  ];

  return lines.join('\n');
}
