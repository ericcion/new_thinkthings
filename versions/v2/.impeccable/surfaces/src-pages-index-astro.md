---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: []
---

# Surface brief: home and site shell, version 2 (`src/pages/index.astro`)

Scope: the whole of version 2 of the Think Things website: home, work index, the 21 case pages, report design, EU project kit, studio, start a brief, 404, and the shell they share. It is one of three complete designs of the same site (v1 the thought bubbles, v2 this one, v3 the key figures) that share their content in `shared/` and must look and behave nothing alike. Visitor mode: Persuade.

Audience and job: the communication department of a mid-size or large company, brand or European association: a team with a budget, choosing a supplier that adds strategic value and not only the execution of pieces. They check whether this studio thinks as well as makes (that it helps decide what to make before it makes it, shown with named work), whether it has made work like theirs, what it costs and how to start. The deepest proof is with communications and publications officers at European energy, climate and housing associations, at a desk in Brussels. Secondary: EU project coordinators.

Action: start a brief (a working form that composes an email to hola@thinkthings.es; behaviour in `shared/scripts/brief.ts`). Proof: the studio's real publications, named, with their real photographs. Content: the same as v1, read from `shared/data/`: packages with the published "from" prices, the five told cases, the clients, the accessible PDF checks, the two people.

Constraints: English only. Brand pinned by the studio: Anton (uppercase display), Epilogue (text), aqua #8ECFD3, teal #3F8287, orange #F07B00, black, white, the TT bubble logo unaltered. No testimonials, results, awards, counts, timelines, addresses or policies invented. WCAG 2.2 AA. Nothing of v1's vocabulary: no bubbles, no aqua wall with a black board, no catalogue records, price list on black, order slip or colophon.

Chosen direction: THE POSTER WALL, assigned by the direction roll (candidate 6 of 7) after the studio asked for two more designs "completamente distintas". The hero copy follows v1's: no "energy and policy", and a deck that positions the studio as a partner to communication teams: it helps decide what to make, then makes it better. On an aqua sheet straight after the front sheet, the home page summarises how the studio works under "Think first. Then things.": the studio's name read as its method, think being the strategy and judgement, things the pieces. A short lead (a team can always find someone to produce the pieces; what is harder to find is a partner who helps decide what to make), a button "See how we work" to the How we work page (`src/pages/how-we-work.astro`, in the menu), and the stages figure: six stages of a piece of communication (objective, message, plan, idea, design, after), a production supplier covering the design alone, Think Things all six. The headline is a fitted stack, the stages are bands of white paper and black under six numbered columns. Memorable moment: the next sheet pasting itself over the one being read, its headline filling the sheet from edge to edge.

Unresolved: booking link for video calls; AI-use policy text; whether accessible PDF has past projects to show.

## Direction contract

THESIS: The studio makes posters, roll-ups and covers for a living, so its site is a wall of them. One sheet per idea, each drenched in a single brand colour, its message set in Anton at the scale of a street poster with every line fitted to the full width of the sheet. Scrolling pastes the next sheet over the last. It refuses the studio default of a tagline over a thumbnail grid and a logo row, and it refuses v1: nothing here is small, round or adrift.

OWN-WORLD: A paste-up wall in the International Typographic Style. Sheets, not sections: full-bleed fields of orange, teal, aqua, white and black, never two alike in a row, with no borders, boxes, cards, shadows, gradients or rounded corners anywhere. Type does the structure: Anton capitals in fitted stacks (each line scaled to fill the measure, kerning off, tight leading), and Epilogue small print set flush left in narrow columns on a twelve-unit grid, like the credit lines of a poster. Photographs of the work are printed into the sheet as a duotone in the sheet's own ink and return to full colour when pointed at or focused; on the case pages they hang in full colour as sheets of their own, in the A-series proportion. Controls are printed matter: a link is small print with a thick rule under it, and the way into a brief is a row of tear-off tabs along the bottom edge of a sheet, one per kind of job.

STORY: The visitor is stopped by a poster that says what the studio does, then by one that says it thinks first and then makes the things (and leads to How we work), walks the wall of work it has made for organisations they know, reads what a report costs, and tears off a tab to start a brief.

FIRST VIEWPORT: One orange sheet, edge to edge. A single line of small print across the top: the black bubble logo at the left, the five links and "Start a brief" at the right, all in black. Below it the headline as a fitted stack of three lines of black Anton, flush to both margins: REPORTS AND PUBLICATIONS / THAT MAKE COMPLEX / CONTENT CLEAR (four lines on a phone, the first cut in two). The stack is sized by the height left over, so on a wide screen it stops short of the right edge and leaves a column for the deck in small print and one photograph of the work printed black on the orange, bleeding off the edge. Along the bottom edge, the tear-off strip: "Take one" and six upright tabs, one per package plus "not sure yet".

FORM: the International-style poster wall, candidate 6 of 7; seed:a970900d3378db36. Signature interaction: scrolling pastes each sheet over the one before it, and every headline is a stack of lines fitted to the sheet; the tabs along a sheet's bottom edge tear off into the brief. Motion grammar: paper and ink. Sheets slide up and cover, flat and square, with no fade, tilt or shadow; ink changes are near instant, because print does not ease; the index opens as one more sheet dropped over the page; a page change pastes the new page over the old. Under reduced motion the sheets simply follow one another down the page.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
