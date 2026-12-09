export type GroupId = 'policy' | 'eu' | 'brand' | 'local';

export interface CaseImage {
  file: string;
  alt: string;
}

export interface CaseSection {
  heading: string;
  body: string[];
  list?: string[];
}

export interface Case {
  slug: string;
  client: string;
  /** Page headline, set in the display face. */
  title: string;
  group: GroupId;
  /** One line for lists: what kind of work. */
  kind: string;
  lead: string;
  record: [string, string][];
  sections: CaseSection[];
  images: CaseImage[];
  /** Told at length on the home page. */
  featured?: boolean;
}

export const groups: { id: GroupId; name: string; note: string }[] = [
  {
    id: 'policy',
    name: 'Energy, climate and housing',
    note: 'Reports, magazines and books for European associations.',
  },
  {
    id: 'eu',
    name: 'EU-funded projects',
    note: 'Identities and dissemination kits for consortia.',
  },
  {
    id: 'brand',
    name: 'Brands and campaigns',
    note: 'Art direction, training and launch material.',
  },
  {
    id: 'local',
    name: 'Identities and handmade',
    note: 'Smaller brands, built from the name up.',
  },
];

export const cases: Case[] = [
  {
    slug: 'hydrogen-europe',
    client: 'Hydrogen Europe',
    title: 'Reports, a quarterly and two books for Hydrogen Europe',
    group: 'policy',
    kind: 'Reports, magazine, photobook, book',
    featured: true,
    lead: 'For several years we have designed Hydrogen Europe’s publications: the reports that argue for a European hydrogen industry, the sector’s magazine, a photobook and the CEO’s own book.',
    record: [
      ['Client', 'Hydrogen Europe, Brussels'],
      ['Sector', 'Energy, hydrogen'],
      ['Working together since', '2018'],
      ['Formats', 'Reports, magazine, photobook, book, flyers'],
      ['Language', 'English'],
    ],
    sections: [
      {
        heading: 'The brief',
        body: [
          'Hydrogen Europe’s reports promote carbon neutrality by accelerating the European hydrogen industry. They are long, technical and full of data, and they are read by people who decide policy.',
          'Our job is the same on every one: a visual style that keeps the reader going, and a family resemblance from one publication to the next.',
        ],
      },
      {
        heading: 'What we made',
        body: [
          'A collection that keeps growing. Each title has its own format and its own icon and chart language, and all of them are recognisably from the same house.',
        ],
        list: [
          'Reports: Annual Report 2018, Clean Ammonia in the Future Energy System, Steel from Solar Energy.',
          'The Hydrogen Europe Quarterly, the magazine of the hydrogen sector.',
          'Heroes of Hydrogen, a photographic documentary of the birth of the hydrogen economy.',
          'The Hydrogen Philosophy. Hydrogen Europe’s CEO, Jorgo Chatzimarkakis, asked us to take care of the editorial design of his book.',
        ],
      },
    ],
    images: [
      { file: 'he-philosophy-stack', alt: 'A stack of copies of The Hydrogen Philosophy, a teal hardback, on a yellow background.' },
      { file: 'he-philosophy-spreads', alt: 'Cover and eight inside pages of The Hydrogen Philosophy laid out in a grid, set in teal and white.' },
      { file: 'he-heroes-2022', alt: 'Four copies of the photobook Heroes of Hydrogen, showing aerial photographs on the cover and inside spreads.' },
      { file: 'he-heroes-2023', alt: 'Open spreads of Heroes of Hydrogen with full-page industrial photography and large captions.' },
      { file: 'he-quarterly-covers', alt: 'Many issues of The Hydrogen Europe Quarterly arranged in a diagonal grid of covers.' },
      { file: 'he-quarterly-inside', alt: 'An open issue of The Hydrogen Europe Quarterly with a letter from the CEO beside the cover.' },
      { file: 'he-clean-ammonia', alt: 'Cover and introduction spread of the report Clean Ammonia in the Future Energy System on a purple background.' },
      { file: 'he-steel-from-solar', alt: 'Cover and an inside spread of the report Steel from Solar Energy.' },
      { file: 'he-annual-report-2018', alt: 'Three copies of Hydrogen Europe’s Annual Report 2018 with a cover built from green and blue pictograms.' },
      { file: 'he-report-2018-inner', alt: 'An inside spread of the Annual Report 2018 with a map, figures and photographs.' },
    ],
  },
  {
    slug: 'housing-europe',
    client: 'Housing Europe',
    title: 'The State of Housing in Europe',
    group: 'policy',
    kind: 'Flagship report',
    featured: true,
    lead: 'The flagship biennial publication of the Housing Europe Observatory. The 2021 edition, which we designed, analyses the impact of the COVID-19 crisis on public, cooperative and social housing in more than 20 countries.',
    record: [
      ['Client', 'Housing Europe, Brussels'],
      ['Sector', 'Public, cooperative and social housing'],
      ['Publication', 'The State of Housing in Europe'],
      ['Edition', '2021'],
      ['Language', 'English'],
    ],
    sections: [
      {
        heading: 'The brief',
        body: [
          'Housing Europe is the European Federation of Public, Cooperative and Social Housing. Established in 1988, it is a network of 46 national and regional federations which together represent around 43,000 housing providers in 25 countries. In total they manage some 25 million homes.',
          'Every two years its Observatory publishes one report that the whole sector quotes. It has to hold a continent of data and still read country by country.',
        ],
      },
      {
        heading: 'What we made',
        body: [
          'An editorial system with a profile for each country: the same structure and the same chart language on every spread, so a reader can jump from Austria to Denmark and find the figure in the same place.',
        ],
      },
    ],
    images: [
      { file: 'hou-covers', alt: 'Two editions of The State of Housing in Europe, 2021 and 2023, with coral and teal covers over photographs of housing blocks.' },
      { file: 'hou-austria', alt: 'The magazine folded open to the Austria country profile, with a coral header, a building photograph and key figures in teal.' },
      { file: 'hou-denmark', alt: 'The Denmark country profile spread, with a red brick housing block, a data table and annotated text.' },
      { file: 'hou-pages-a', alt: 'A spread with portraits and pull quotes in coral and teal panels.' },
      { file: 'hou-pages-b', alt: 'A text spread with a highlighted figure in a coral outline and teal column rules.' },
    ],
  },
  {
    slug: 'smarten',
    client: 'smartEn',
    title: 'Years of publications and a new identity for smartEn',
    group: 'policy',
    kind: 'Reports, identity, brochures',
    featured: true,
    lead: 'smartEn is the association that brings consumer-driven solutions into the clean energy transition. After several years of brochures, print ads and their website, we accompanied the brand through the renewal of its visual identity.',
    record: [
      ['Client', 'smartEn, Smart Energy Europe, Brussels'],
      ['Sector', 'Energy, demand-side flexibility'],
      ['Formats', 'Reports, guides, brochures, identity, video'],
      ['Language', 'English'],
    ],
    sections: [
      {
        heading: 'The publications',
        body: [
          'We have been turning smartEn’s data and text into visual messages for years, making their publications easier to read and to understand.',
        ],
        list: [
          'The smartEn Map, a recurring publication, with editions in 2019 and 2024.',
          'Smart Energy Prosumers.',
          'Implementing EU Laws: a guide to activate demand-side flexibility in the EU 27 Member States.',
          'Why Flexible Consumers Matter, a contribution to the EU elections 2024.',
        ],
      },
      {
        heading: 'The identity',
        body: [
          'Our goal in creating the new logo was to reflect the innovation and connectivity that define smartEn. The result is a visual identity that conveys dynamism and a forward-looking approach, representing the essential connections in the energy sector.',
        ],
      },
      {
        heading: 'The videos',
        body: [
          'To raise awareness of electric cars, and especially of vehicle-to-building and vehicle-to-grid charging as ways to secure the energy transition, smartEn commissioned several videos aimed at the European authorities. We handled production, editing and art direction.',
        ],
      },
    ],
    images: [
      { file: 'sm-map-2019-covers', alt: 'Three copies of The smartEn Map 2019, a landscape report with light trails over a city at dusk on the cover.' },
      { file: 'sm-map-2024', alt: 'The smartEn Map 2024 on wholesale electricity markets, open to a spread with a colour-coded map of Europe.' },
      { file: 'sm-implementing-eu-laws', alt: 'Cover of Implementing EU Laws, a blue report with a dotted map of Europe in gold.' },
      { file: 'sm-prosumers-covers', alt: 'Two covers of smartEn publications, including Smart Energy Prosumers, with isometric illustrations of buildings and solar panels.' },
      { file: 'sm-prosumers-spread', alt: 'An inside spread of Smart Energy Prosumers with photographs, an overview of models and blue information panels.' },
      { file: 'sm-flexible-consumers', alt: 'Cover and inside spread of Why Flexible Consumers Matter, with an illustrated character at a signpost.' },
      { file: 'sm-branding-2024', alt: 'The renewed smartEn identity applied to a folder, a position paper, business cards and a phone screen.' },
      { file: 'sm-new-branding', alt: 'A sheet with smartEn’s isometric city illustration curling to reveal the new logo.' },
      { file: 'sm-map-europe', alt: 'A spread of The smartEn Map with a map of Europe in orange tones.' },
    ],
  },
  {
    slug: 'solarpower-europe',
    client: 'SolarPower Europe',
    title: '7 Solar Wonders',
    group: 'policy',
    kind: 'Report',
    lead: 'A landscape report for SolarPower Europe. Each wonder gets its own spread, one headline figure and one photograph.',
    record: [
      ['Client', 'SolarPower Europe, Brussels'],
      ['Sector', 'Energy, solar'],
      ['Format', 'Landscape report'],
      ['Language', 'English'],
    ],
    sections: [
      {
        heading: 'What we made',
        body: [
          'A report built to be quoted. The cover cuts seven photographs into one diagonal grid; inside, every argument is reduced to a number you can read from across the table.',
        ],
      },
    ],
    images: [
      { file: 'spe-solar-wonders-cover', alt: 'Three copies of 7 Solar Wonders, a landscape report with a diagonal grid of solar photographs on the cover, on a yellow background.' },
      { file: 'spe-solar-wonders-inner', alt: 'The report open to Wonders 4 and 5, with a solar installer, large figures in blue and sheep grazing between solar panels.' },
      { file: 'spe-solar-wonders-inner-2', alt: 'Another spread of 7 Solar Wonders with a dark blue text page and a portrait photograph.' },
    ],
  },
  {
    slug: 'applia',
    client: 'APPLiA',
    title: 'The home appliance industry in figures',
    group: 'policy',
    kind: 'Statistical reports',
    lead: 'Data-led reports for APPLiA, Home Appliance Europe, and for its predecessor CECED: maps, charts and tables on energy efficiency, e-waste collection and innovation.',
    record: [
      ['Client', 'APPLiA, Brussels'],
      ['Sector', 'Home appliances'],
      ['Format', 'Landscape statistical reports'],
      ['Language', 'English'],
    ],
    sections: [
      {
        heading: 'What we made',
        body: [
          'Reports where the chart is the page. Chapters are colour-coded as pillars, and every spread answers one question: how much e-waste is collected in the EU, how many patents the sector files, how efficient its appliances have become.',
        ],
      },
    ],
    images: [
      { file: 'ap-weee', alt: 'An APPLiA report open to a spread asking how much WEEE is collected in the EU, with a dotted map of Europe and bar charts.' },
      { file: 'ap-environment', alt: 'The Environment chapter opener of an APPLiA report, with a teal panel over a photograph of a green building.' },
      { file: 'ap-ceced-efficiency', alt: 'A CECED report spread on energy efficiency with green figures, an energy label and a dense column chart.' },
      { file: 'ap-ceced-innovation', alt: 'A CECED report spread on research and innovation with a patents timeline and a line chart.' },
      { file: 'ap-ceced-data', alt: 'A CECED report spread with a colour-coded data table and bar charts.' },
    ],
  },
  {
    slug: 'celine',
    client: 'CELINE project',
    title: 'CELINE: an EU project identity, from logo to roll-up',
    group: 'eu',
    kind: 'Project identity and dissemination kit',
    featured: true,
    lead: 'We designed the branding for the CELINE project, a European initiative in which our client smartEn takes part: the complete identity and its main printed and digital applications.',
    record: [
      ['Project', 'CELINE, EU-funded project'],
      ['Through', 'smartEn, consortium partner'],
      ['Sector', 'Energy management software'],
      ['Kit', 'Logo, palette, typography, iconography, photographic style, brochures, roll-ups, website'],
    ],
    sections: [
      {
        heading: 'The brief',
        body: [
          'A project identity has to be ready before there is much to show, and it has to survive years of deliverables made by a dozen partners.',
        ],
      },
      {
        heading: 'What we made',
        body: [
          'Starting from a solid, versatile visual concept, we built a graphic identity that reflects the project’s values: software, energy management, innovation and sustainability.',
          'We defined the key elements of the visual system, logo, colour palette, typography, iconography and photographic style, so that communication stays consistent, professional and easy to recognise across all channels.',
        ],
        list: [
          'Printed materials: brochures and roll-ups for events and outreach.',
          'Design and layout of the project’s website.',
          'A system built so that partners can adapt it without breaking it.',
        ],
      },
    ],
    images: [
      { file: 'ce-posters-street', alt: 'A wall of CELINE posters in a blue to yellow gradient with a passer-by walking in front.' },
      { file: 'ce-rollups', alt: 'Three CELINE roll-up banners with the gradient identity and circular photographs.' },
      { file: 'ce-trifold', alt: 'The CELINE trifold brochure, open and closed, on a grey background.' },
      { file: 'ce-cards', alt: 'A grid of CELINE business cards in the blue to yellow gradient.' },
      { file: 'ce-web', alt: 'Screens of the CELINE project website floating on a yellow and blue gradient.' },
      { file: 'ce-poster-held', alt: 'A person holding the CELINE poster in front of their face beside a plant.' },
    ],
  },
  {
    slug: 'v2market',
    client: 'V2Market',
    title: 'V2Market: one line for a two-way charge',
    group: 'eu',
    kind: 'Project identity and website',
    lead: 'V2Market brings electric vehicle batteries into the power grid, using their storage capacity and flexibility through vehicle-to-grid and vehicle-to-building technologies.',
    record: [
      ['Project', 'V2Market'],
      ['Sector', 'Electric mobility, V2G and V2B'],
      ['Kit', 'Logo, stationery, infographic, website'],
    ],
    sections: [
      {
        heading: 'What we made',
        body: [
          'We wanted to represent the connection and the two-way use of the electricity stored in electric car batteries. The V and the 2 are joined into one mark, and every image is drawn from a single stroke.',
        ],
      },
    ],
    images: [
      { file: 'v2-branding', alt: 'V2Market stationery: letterhead, notebook, cards and pencil, in white and turquoise with single-line illustrations.' },
      { file: 'v2-logo', alt: 'The V2Market logo in white on a turquoise gradient, a V and a 2 joined by a plug.' },
      { file: 'v2-infographic', alt: 'A V2Market infographic explaining the daily cycle of vehicle-to-grid and vehicle-to-building charging.' },
      { file: 'v2-web-laptop', alt: 'The V2Market website on a laptop in an office.' },
      { file: 'v2-web-devices', alt: 'The V2Market website shown on three screens.' },
    ],
  },
  {
    slug: 'carolina-herrera',
    client: 'Carolina Herrera',
    title: 'Training a sales network for every Carolina Herrera launch',
    group: 'brand',
    kind: 'Training and launch material',
    featured: true,
    lead: 'Since 2016 we have worked for the fragrance division of Carolina Herrera, mainly for its training department. Puig, the company that owns the brand, invests heavily in communicating its brand values to the people who sell them.',
    record: [
      ['Client', 'Carolina Herrera, Puig'],
      ['Sector', 'Fragrance and beauty'],
      ['Working together since', '2016'],
      ['Work', 'Presentations, sales sheets, event materials, interactive pieces, illustration, video'],
    ],
    sections: [
      {
        heading: 'The brief',
        body: [
          'Carolina Herrera launches new fragrances every year, and champions the Beauty Assistant at the point of sale. Each launch has to reach the sales network as something they can learn quickly and explain well.',
        ],
      },
      {
        heading: 'What we made',
        body: [
          'Over the years we have developed all kinds of materials for the campaigns behind each launch.',
        ],
        list: [
          'Presentations and dossiers that put all the information in a clear order.',
          'Sales sheets: one sheet per product or line, in the format that best suits the brand’s values.',
          'A fragrance profiling app that finds your olfactory profile by taste and time of day.',
          'Activities for training events, to present new launches in a more practical way.',
          'Training videos, some from Carolina Herrera’s own marketing material and others developed entirely by us.',
        ],
      },
    ],
    images: [
      { file: 'ch-slides', alt: 'A diagonal grid of Carolina Herrera training slides and a laptop, in red, white and black.' },
      { file: 'ch-interactive', alt: 'Three phones showing interactive Carolina Herrera training screens in blue, pink and red.' },
      { file: 'ch-sales-sheet', alt: 'Sales sheets for the fragrance 212 Men Heroes on a dark grey background.' },
      { file: 'ch-event', alt: 'A round table set for a Carolina Herrera training event, with red folders, coloured pencils and white tote bags.' },
      { file: 'ch-app', alt: 'A tablet showing the fragrance profiling app with a grid of colourful images.' },
    ],
  },
  {
    slug: 'aliexpress',
    client: 'AliExpress',
    title: 'A year of art direction for AliExpress in Spain',
    group: 'brand',
    kind: 'Art direction, advertising',
    lead: 'For almost a whole year we handled art direction for AliExpress’s communication in Spain, working with the Madrid office of the advertising agency Ogilvy.',
    record: [
      ['Client', 'AliExpress'],
      ['With', 'Ogilvy, Madrid'],
      ['Work', 'Campaign proposals, TV, online, print and outdoor pieces'],
    ],
    sections: [
      {
        heading: 'What we made',
        body: [
          'We joined the creative team and took part both in creating the campaign proposals and in producing all the online, TV and print pieces.',
        ],
        list: [
          '“Todos sois P***E”: unlike its well-known competitor, you don’t need a subscription to get better shopping conditions. TV spot, sponsorships, online, social media and print.',
          '“To Pa Ti”: the summer sales campaign across outdoor and digital.',
          '“11.11”: art direction for Singles’ Day, China’s biggest shopping day.',
        ],
      },
    ],
    images: [
      { file: 'ali-euromomentazos', alt: 'AliExpress campaign graphic reading “topati Euromomentazos” in white on pink with orange and mint shapes.' },
      { file: 'ali-tooodos', alt: 'AliExpress press ad reading “Para AliExpress, tooodos” in white on red.' },
      { file: 'ali-diari', alt: 'A newspaper with a full-page AliExpress ad on the cover.' },
      { file: 'ali-column', alt: 'A street advertising column with an AliExpress summer sales poster.' },
      { file: 'ali-escalator', alt: 'A large AliExpress digital screen above the escalators of a station.' },
      { file: 'ali-airport', alt: 'An AliExpress banner above the baggage reclaim of an airport.' },
      { file: 'ali-1111', alt: 'The AliExpress 11.11 campaign key visual with a rabbit mascot on a dark background.' },
      { file: 'ali-1111-street', alt: 'An outdoor screen with the red AliExpress 11.11 poster on a city street.' },
    ],
  },
  {
    slug: 'up-padel-club',
    client: 'UP Padel Club',
    title: 'Ten years, four clubs and hundreds of posters for UP',
    group: 'brand',
    kind: 'Identity, web, posters, signage',
    lead: 'Since its beginnings we have worked closely with this padel club: its visual identity, its website, the posters for its tournaments and the signage inside the venues. We have watched it grow into four clubs.',
    record: [
      ['Client', 'UP Padel Club'],
      ['Working together for', 'More than 10 years'],
      ['Work', 'Identity, stationery, dossiers, posters, signage, website, social media'],
    ],
    sections: [
      {
        heading: 'What we made',
        body: [
          'We developed and evolved the UP brand identity so that it applies the same way to a business card, a sponsorship dossier and a photocall.',
          'In more than ten years we have designed and produced hundreds of posters, each one made to grab attention, carry a clear message and still look like UP.',
        ],
      },
    ],
    images: [
      { file: 'up-logo', alt: 'A padel player in blue smoke hitting a yellow ball that carries the UP Club logo.' },
      { file: 'up-posters', alt: 'A grid of ten UP Padel Club tournament posters in black and yellow with illustrated themes.' },
      { file: 'up-dossier', alt: 'The UP sponsorship dossier open to yellow and blue spreads.' },
      { file: 'up-stationery', alt: 'UP Padel Club stationery: letterhead, tablet, cards and phone in yellow and white.' },
      { file: 'up-photocall', alt: 'A photocall banner for UP reading “L’univers de la raqueta”.' },
      { file: 'up-social', alt: 'A phone showing UP social media posts on a yellow background.' },
    ],
  },
  {
    slug: 'instituto-altium',
    client: 'Instituto Altium',
    title: 'A clinic brand built from the name up',
    group: 'local',
    kind: 'Naming, identity, web, campaign',
    lead: 'We built the brand of the aesthetic clinic Instituto Altium from the foundations: positioning, naming, visual identity, website, social media content and advertising campaigns.',
    record: [
      ['Client', 'Instituto Altium'],
      ['Sector', 'Aesthetic medicine'],
      ['Work', 'Positioning, naming, identity, website, campaign'],
    ],
    sections: [
      {
        heading: 'The idea',
        body: [
          'We set out to position the brand away from unrealistic beauty standards, and around elevating each patient to their full potential. Hence the name. At Altium naturalness is key.',
          'For the K-Laser campaign we associated a non-surgical treatment with magic: the handle of the laser looks like a wand, so we treated it as one.',
        ],
      },
    ],
    images: [
      { file: 'alt-logo', alt: 'The Altium Instituto de la Belleza logo printed in grey-green on textured white paper.' },
      { file: 'alt-web', alt: 'The Instituto Altium website on a laptop and a long page below, in soft teal and beige.' },
      { file: 'alt-klaser', alt: 'A billboard for Altium’s K-Laser campaign on the corner of a city building.' },
      { file: 'alt-feed', alt: 'A phone and a grid of Instituto Altium social media posts in muted teal.' },
    ],
  },
  {
    slug: 'nordend',
    client: 'Nordend',
    title: 'Nordend: where signage meets technology',
    group: 'local',
    kind: 'Identity and web design',
    lead: 'Nordend isn’t just a Swiss mountain. It is the inspiration behind a geolocation and mapping technology company, and its branding is born from the union of signage systems and technology.',
    record: [
      ['Client', 'Nordend'],
      ['Sector', 'Geolocation and mapping technology'],
      ['Work', 'Identity, stationery, flyers, website'],
    ],
    sections: [
      {
        heading: 'What we made',
        body: [
          'A mark that is a letter N, a mountain and a navigation arrow at once, in a palette of teal and violet, applied from the business card to the website.',
        ],
      },
    ],
    images: [
      { file: 'nor-logo', alt: 'The Nordend logo on a white sign hanging against a teal to violet gradient.' },
      { file: 'nor-concepts', alt: 'The concepts behind the Nordend mark: compass, mountain, navigation arrow, letter N and technology.' },
      { file: 'nor-card', alt: 'A Nordend business card resting on a teal and violet diagonal.' },
      { file: 'nor-flyers', alt: 'Two Nordend flyers with black and white mountain photography on a teal background.' },
      { file: 'nor-web', alt: 'The Nordend website on a desktop screen and phone beside a branded mug.' },
    ],
  },
  {
    slug: 'sectres',
    client: 'Sectres',
    title: 'Sectres: a cement brand that looks like its material',
    group: 'local',
    kind: 'Identity and packaging',
    lead: 'When we rolled up our sleeves, quite literally, to create the new brand image for the cement manufacturer Sectres, we wanted to break away from industry standards.',
    record: [
      ['Client', 'Sectres'],
      ['Sector', 'Cement manufacturing'],
      ['Work', 'Identity, packaging, technical sheets'],
    ],
    sections: [
      {
        heading: 'What we made',
        body: [
          'Patterns of geometric cement constructions applied to the different divisions, and a typographic system that varies according to the hardness of each material.',
        ],
      },
    ],
    images: [
      { file: 'sec-home', alt: 'The Sectres logo in white and yellow over a black and white photograph of a concrete bridge.' },
      { file: 'sec-sack', alt: 'A yellow Sectres cement sack labelled Hormigón HS-25 with a pattern of concrete blocks.' },
      { file: 'sec-sacks', alt: 'Four Sectres sacks in yellow, each with a different geometric pattern.' },
      { file: 'sec-concepts', alt: 'The elements of the Sectres packaging system: yellow, concrete textures and geometric line shapes.' },
      { file: 'sec-sheet', alt: 'A Sectres technical sheet in yellow and dark grey with a curling corner.' },
    ],
  },
  {
    slug: 'larimar',
    client: 'Larimar',
    title: 'Larimar: a lighthouse for a psychology centre',
    group: 'local',
    kind: 'Naming, identity, signage',
    lead: 'The psychological therapy sector is blue, for peace, calm and patience. So we chose the name Larimar, a blue semi-precious stone, and then looked for a concept: guidance, drawn as a lighthouse.',
    record: [
      ['Client', 'Larimar'],
      ['Sector', 'Psychology centre'],
      ['Work', 'Naming, identity, stationery, handmade signage'],
    ],
    sections: [
      {
        heading: 'What we made',
        body: [
          'An identity built on the lighthouse, the great guide for every sailor, lighting the way through the darkness.',
          'We also handcrafted the signage for the rooms of the centre, using wood, a few spray cans and a lot of patience.',
        ],
      },
    ],
    images: [
      { file: 'lar-logo', alt: 'The Larimar logo with a small lighthouse inside the outline of a head made of white thread on a turquoise ground.' },
      { file: 'lar-identity', alt: 'Larimar stationery: letterhead, tablet, cards and phone on a pink background.' },
      { file: 'lar-signs', alt: 'Four round handmade door signs with a lighthouse drawing and a turquoise beam.' },
      { file: 'lar-signs-2', alt: 'The door signs lined up on a black table, one reading “sala de grupo”.' },
      { file: 'lar-sign-detail', alt: 'A close view of a wooden lighthouse sign with its turquoise beam.' },
    ],
  },
  {
    slug: 'ribaguifi',
    client: 'Ribaguifi',
    title: 'Our village, our internet',
    group: 'local',
    kind: 'Campaign and identity',
    lead: 'Ribaguifi brings internet access to places that, because of their small population or remote location, lack quality connections. It does so by bringing the residents of a village together to run their own network.',
    record: [
      ['Client', 'Ribaguifi'],
      ['Sector', 'Rural internet access'],
      ['Work', 'Identity, website, campaign, ambient action'],
    ],
    sections: [
      {
        heading: 'The challenge',
        body: [
          'Ribaguifi asked us to raise its profile in rural areas: to strengthen its corporate presence and to tell its target audience what it offers.',
        ],
      },
      {
        heading: 'The strategy',
        body: [
          'A twofold campaign built on the idea of empowering villages. On one side, a graphic campaign around the line “Our village, our internet”. On the other, a mock referendum in the village of Artieda, in Zaragoza, to generate awareness and reach other villages in the same situation.',
        ],
      },
      {
        heading: 'What happened',
        body: [
          'The referendum didn’t need to be much of a simulation, as the residents of Artieda already organise themselves through an assembly. It was covered by Aragón TV, Aragon’s public television, and by newspapers and radio.',
        ],
      },
    ],
    images: [
      { file: 'rib-banner', alt: 'A banner reading “Nuestro pueblo. Nuestro internet.” hanging across a stone village street.' },
      { file: 'rib-poster', alt: 'The Ribaguifi campaign poster showing the banner in the village street.' },
      { file: 'rib-referendum', alt: 'A transparent ballot box with voting papers on a table, with a sign reading “Internet”.' },
    ],
  },
  {
    slug: 'barca-fans',
    client: 'Barça Fans',
    title: 'Daily graphics for 120 million Barça fans',
    group: 'brand',
    kind: 'Graphic design for web and video',
    lead: 'Barça Fans is the multimedia content site for supporters of FC Barcelona. We handled the project’s graphic design for the advertising agency Aftershare.',
    record: [
      ['Client', 'FC Barcelona'],
      ['With', 'Aftershare'],
      ['Work', 'Graphic content for web and video'],
    ],
    sections: [
      {
        heading: 'What we made',
        body: [
          'All kinds of graphic content for the web and for video, which Barça fans, more than 120 million worldwide, found every day on their tablets, phones and the web.',
        ],
      },
    ],
    images: [
      { file: 'bf-home', alt: 'The Barça Fans crest in yellow and blue over a blurred stadium.' },
      { file: 'bf-what-is', alt: 'A curved wall of Barça Fans content thumbnails with a red banner reading “What is Barça Fans?”.' },
    ],
  },
  {
    slug: 'escrbcc',
    client: 'ESCRBCC',
    title: 'Unicum 19 and a school between art and science',
    group: 'local',
    kind: 'Magazine, brochures, corporate materials',
    lead: 'The Escola Superior de Conservació i Restauració de Béns Culturals de Catalunya asked us to rebrand the corporate materials for its degree and master’s programmes, and to design the 19th edition of its annual magazine, Unicum.',
    record: [
      ['Client', 'ESCRBCC, Barcelona'],
      ['Sector', 'Higher education, conservation and restoration'],
      ['Publication', 'Unicum, number 19'],
      ['Work', 'Magazine, brochures, student folder, roll-ups'],
    ],
    sections: [
      {
        heading: 'The school',
        body: [
          'The aim was to refresh the school’s image and bring it closer to its students without losing sight of the essence of conservation and restoration techniques. We developed roll-up banners, several brochures and the student folder.',
        ],
      },
      {
        heading: 'Unicum',
        body: [
          'Beyond training, the school shares activities and research through a periodical that is an open space for collaboration. That is Unicum, an annual publication we had the pleasure of working on for its 19th edition.',
        ],
      },
    ],
    images: [
      { file: 'uni-spreads', alt: 'Several open copies of Unicum magazine laid diagonally, with green and ochre chapter openers and photographs of restoration work.' },
      { file: 'uni-cover-held', alt: 'A person reading Unicum, holding the magazine open so the cover with a restored mural shows.' },
      { file: 'uni-mockup', alt: 'A grid of Unicum inside spreads in ochre, green and white.' },
      { file: 'uni-table', alt: 'A copy of Unicum on a round side table beside two clocks.' },
      { file: 'esc-folder', alt: 'The ESCRBCC student folder in dark blue with a classical sculpture on the cover.' },
      { file: 'esc-leaflet', alt: 'The inside of the ESCRBCC leaflet with a torn-paper edge and four columns of information.' },
    ],
  },
  {
    slug: 'abacus',
    client: 'Abacus',
    title: 'A summer unplugged from screens, made by hand',
    group: 'brand',
    kind: 'Handmade illustration and art direction',
    lead: 'Under the line #SOMELQUEFEM, the Abacus cooperative opted for a campaign in which all the communication was made entirely from materials sold in its own shops.',
    record: [
      ['Client', 'Abacus cooperativa'],
      ['With', 'Verano, who created the concept'],
      ['Work', 'Handcrafted sets, art direction'],
    ],
    sections: [
      {
        heading: 'What we made',
        body: [
          'The agency Verano came up with the creative concept and asked us to handcraft the sets: lettering cut, painted and built from the things Abacus sells, then photographed.',
        ],
      },
    ],
    images: [
      { file: 'aba-ping-pong', alt: 'A blue ping-pong table seen from above with hand-painted lettering reading “Més pales i menys pantalles” on a red background.' },
      { file: 'aba-tablet', alt: 'A handmade tablet with painted lettering reading “Més platja i menys tablet” on pink.' },
      { file: 'aba-jocs', alt: 'Board game pieces spelling “jocs de taula” under the words “Menys tablets i més” on green.' },
      { file: 'aba-door', alt: 'The entrance of an Abacus shop with the campaign on round red window stickers.' },
      { file: 'aba-catalogue', alt: 'The campaign catalogue on a white desk with glasses, pens and a cup of coffee.' },
    ],
  },
  {
    slug: 'stikgo',
    client: 'STIKGO',
    title: 'A magnetic relationship with STIKGO',
    group: 'brand',
    kind: 'Photo and content for digital marketing',
    lead: 'Our relationship with Stikgo, a mobile accessories brand, could be described as magnetic. We put all our senses into images and videos that explain how the products work.',
    record: [
      ['Client', 'STIKGO'],
      ['With', 'Woodenfilms'],
      ['Work', 'Creative line, photo and video shoots, post-production'],
    ],
    sections: [
      {
        heading: 'What we made',
        body: [
          'From creative concept to technical execution: photo and video shoots designed to capture the message of each campaign, and post-production to keep everything consistent across platforms. Together with Woodenfilms we produced the visual content for its social media and digital marketing campaigns.',
        ],
      },
    ],
    images: [
      { file: 'sti-sea', alt: 'A hand holding a phone in a clear case in front of the sea.' },
      { file: 'sti-characters', alt: 'Two phone cases dressed up as a panda and a bat with paper cut-outs.' },
      { file: 'sti-feed', alt: 'A phone and four Stikgo product posts on a blue background.' },
      { file: 'sti-map', alt: 'Two red phone cases on a wooden table with a camera, car keys and a road map.' },
    ],
  },
  {
    slug: 'misskits',
    client: 'Misskits',
    title: 'Like a kitten surrounded by balls of yarn',
    group: 'local',
    kind: 'Photography, editorial and social content',
    lead: 'Our passion for handmade things and photography made our relationship with Miss Kits love at first sight. Creating images for this crochet kit brand became a game.',
    record: [
      ['Client', 'Misskits'],
      ['Sector', 'Crochet kits'],
      ['Work', 'Photography, catalogues, labels, tutorials, banners, newsletters, social media'],
    ],
    sections: [
      {
        heading: 'What we made',
        body: [
          'Offline: design and layout of catalogues, labels and tutorials. Online: banners, product images and newsletters. And the images and content for its social media, shot by us.',
        ],
      },
    ],
    images: [
      { file: 'mis-jump', alt: 'A woman in a crochet top jumping in a wheat field under a blue sky.' },
      { file: 'mis-cactus', alt: 'A crochet cactus wearing an orange knitted hat in a terracotta pot.' },
      { file: 'mis-apple', alt: 'A red ball of yarn made to look like an apple, with a leaf and a paper label, on a wooden table.' },
      { file: 'mis-feed', alt: 'A phone showing the Misskits Instagram feed over a grid of product photographs.' },
      { file: 'mis-shelf', alt: 'Balls of yarn in many colours arranged in a wooden shelf against a brick wall.' },
      { file: 'mis-brochure', alt: 'A Misskits catalogue open on a dark wooden table with hand lettering reading “Algodón”.' },
    ],
  },
  {
    slug: 'bagues-masriera',
    client: 'Bagués-Masriera',
    title: 'Paper flowers on Passeig de Gràcia',
    group: 'local',
    kind: 'Handmade window displays',
    lead: 'Bagués-Masriera is a jewellery house with a long family tradition, in the Modernista Casa Amatller on Passeig de Gràcia. They trusted our craftsmanship to decorate their display windows one spring.',
    record: [
      ['Client', 'Bagués-Masriera, Barcelona'],
      ['Sector', 'Jewellery'],
      ['Work', 'Handmade window displays'],
    ],
    sections: [
      {
        heading: 'What we made',
        body: [
          'We looked for an elegant, simple way to enhance the jewellery and catch the eye of passers-by: handmade paper flowers, in a colour palette in tune with the colours of Bagués’ pieces.',
        ],
      },
    ],
    images: [
      { file: 'bag-red', alt: 'A jewellery window in red with a necklace on a white bust and large red paper flowers.' },
      { file: 'bag-blue', alt: 'A jewellery window in deep blue with a necklace display framed by cut-paper patterns.' },
      { file: 'bag-front', alt: 'The stone façade of Casa Amatller with the row of Bagués-Masriera display windows.' },
      { file: 'bag-valentine', alt: 'A single window in a stone wall with a dark display and red paper details.' },
    ],
  },
];

export const caseBySlug = (slug: string) => cases.find((c) => c.slug === slug)!;
