---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: []
---

# Surface brief: home and site shell, version 3 (`src/pages/index.astro`)

Scope: the whole of version 3 of the Think Things website: home, work index, the 21 case pages, report design, EU project kit, studio, start a brief, 404, and the shell they share. It is one of three complete designs of the same site (v1 the thought bubbles, v2 the poster wall, v3 this one) that share their content in `shared/` and must look and behave nothing alike. Visitor mode: Persuade.

Audience and job: the communication department of a mid-size or large company, brand or European association: a team with a budget, choosing a supplier that adds strategic value and not only the execution of pieces. They check whether this studio thinks as well as makes (judgement, strategy and creativity, each shown with named work), whether it has made work like theirs, what it costs and how to start. The deepest proof is with communications and publications officers at European energy, climate and housing associations, at a desk in Brussels. They read key-figures spreads for a living and commission them. Secondary: EU project coordinators.

Action: start a brief (a working form that composes an email to hola@thinkthings.es; behaviour in `shared/scripts/brief.ts`). Proof: the studio's real publications, named, with their real photographs. Content: the same as v1, read from `shared/data/`: packages with the published "from" prices, the five told cases, the clients, the accessible PDF checks, the two people.

Constraints: English only. Brand pinned by the studio: Anton (uppercase display), Epilogue (text), aqua #8ECFD3, teal #3F8287, orange #F07B00, black, white, the TT bubble logo unaltered. Every number on the site is computed at build time from `shared/data/` or is a fact the studio already publishes (prices, 40 to 80 pages, two rounds of revisions, two people, two cities, Eric's more than twenty years, the years clients say they started). No testimonials, results, awards, timelines, durations, percentages of satisfaction or any other figure invented, and no chart whose data is not real. WCAG 2.2 AA: no meaning carried by colour alone, every mark at 3:1 against its ground by fill or by outline, every chart readable as text. Nothing of v1's or v2's vocabulary: no bubbles, no aqua wall, no drenched sheets, no poster-scale headlines.

Chosen direction: THE KEY FIGURES, assigned by the second direction roll (candidate 4 of 7) after the studio asked for two more designs "completamente distintas". The hero copy follows v1's: no "energy and policy", no two designers and two cities in the first row of figures, and a deck on judgement, strategy and creativity for companies, brands and European organisations. The home page states what the studio adds, judgement, strategy and creativity, in a section of its own after the price chart, as ruled rows with the proof written beside each as an annotation, and no figure, because there is nothing there to count: a lead on why a communication team needs more than production, the three words spelt out, each with a proof from a named case (Hydrogen Europe since 2018, the Ribaguifi campaign, AliExpress with Ogilvy), and one closing sentence on what that means for the client's team. Memorable moment: finding that the price list is a bar chart you can read off, and that every figure on the page is the studio's own.

Unresolved: booking link for video calls; AI-use policy text; whether accessible PDF has past projects to show.

## Direction contract

THESIS: The studio's trade is making dense figures clear, so it does it to itself: the site is the key-figures spread of a report about Think Things. Whatever can be said as a number is said as one, drawn at scale; every chart is built from the studio's real data, its prices, the scope of its packages, its projects and its clients; and colour is never decoration, only a key. It refuses the studio default of a tagline over a thumbnail grid, and both siblings: v1's drifting objects and v2's shouted posters. This page argues with evidence.

OWN-WORLD: White paper and black ink, as a printed report's facts-and-figures spread. Headings in Epilogue, heavy, in sentence case; Anton is kept for the figures themselves, the big numerals and their short units. Data marks are flat shapes in the three brand colours with a fine ink outline, and each colour means one thing everywhere on the site, declared in a key the visitor can press: teal for energy, climate and housing; aqua for EU-funded projects; orange for brands and campaigns; ink for identities and handmade. Everything is a figure with its caption underneath: the prices are a bar chart on a shared axis, the portfolio a unit chart and a grid of small multiples, long relationships a timeline, the scope of a package a row of drawn pictograms, a process a flow diagram, a case a fact sheet with numbered plates. There are no cards, no boxes and no decorative rules: only axes, ticks, leader lines and white space. Controls are ink: plain rectangles in black, links as annotations.

STORY: The visitor reads the headline figures, sees what a report costs on a chart, checks the portfolio by the colour of their own sector, and starts a brief.

FIRST VIEWPORT: White paper. A plain top line: the black bubble logo at the left; the four links, the key (four pressable colour chips with their meanings) and a black "Start a brief" at the right. The headline in heavy Epilogue, sentence case, on about eight of twelve columns: "Reports and publications that make complex content clear." Under it the key figures in a row, each a giant Anton numeral with a short caption in Epilogue: Eric's years of experience (20+, one ink stroke a year), the projects in the portfolio, the clients named, the packages and the lowest "from" price. At the bottom edge the top of Figure 1 shows: the axis and first bars of the price chart.

FORM: the key-figures infographic page, candidate 4 of 7 on the second roll; seed:a970900d3378db36. Signature interaction: every chart can be read off, pointing at or focusing a mark draws its reading (a guide to the axis and an annotation with the exact value and what it includes), and pressing an entry of the key lights that series on every chart and filters the portfolio. Motion grammar: plotted, not animated. A figure draws itself once as it enters, axis first, then the marks growing from the axis, then the labels; nothing counts up, bounces or loops; readings appear at once. Under reduced motion every figure is simply there.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
