import { packs, site } from './site';

/* What the studio is and sells, as structured data for search engines. The same in every version. */
export const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: site.name,
  alternateName: site.legalName,
  url: site.url,
  email: site.email,
  description: site.description,
  slogan: site.tagline,
  areaServed: 'Europe',
  address: site.cities.map((city) => ({
    '@type': 'PostalAddress',
    addressLocality: city,
    addressCountry: 'ES',
  })),
  sameAs: [site.instagram, site.youtube],
  knowsAbout: [
    'Report design',
    'Editorial design',
    'Annual reports',
    'Infographics',
    'Accessible PDF (PDF/UA)',
    'EU project communication and dissemination',
    'Energy policy publications',
  ],
  makesOffer: packs.map((p) => ({
    '@type': 'Offer',
    name: p.name,
    description: `${p.includes} ${p.price}${p.unit ? ' ' + p.unit : ''}.`,
  })),
};
