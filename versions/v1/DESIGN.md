---
name: Think Things
description: "The studio's bookshelf: every publication stands on it as a spine, on an aqua wall and a black board."
colors:
  aqua: "#8ecfd3"
  orange: "#f07b00"
  teal: "#3f8287"
  teal-deep: "#24575b"
  ink: "#0a0a0a"
  paper: "#ffffff"
  aqua-pale: "#e4f3f4"
  rule: "rgb(10 10 10 / 0.16)"
typography:
  display:
    fontFamily: "'Anton', 'Arial Narrow', 'Helvetica Neue', sans-serif"
    fontSize: "clamp(2.5rem, 5.5vw + 0.4rem, 5.6rem)"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "0.006em"
  headline:
    fontFamily: "'Anton', 'Arial Narrow', 'Helvetica Neue', sans-serif"
    fontSize: "clamp(2.1rem, 3.6vw + 0.6rem, 4rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.006em"
  title:
    fontFamily: "'Anton', 'Arial Narrow', 'Helvetica Neue', sans-serif"
    fontSize: "clamp(1.5rem, 1.5vw + 0.9rem, 2.25rem)"
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: "0.006em"
  lead:
    fontFamily: "'Epilogue Variable', 'Epilogue', 'Helvetica Neue', Arial, sans-serif"
    fontSize: "clamp(1.15rem, 0.7vw + 0.95rem, 1.5rem)"
    fontWeight: 450
    lineHeight: 1.38
  body:
    fontFamily: "'Epilogue Variable', 'Epilogue', 'Helvetica Neue', Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  small:
    fontFamily: "'Epilogue Variable', 'Epilogue', 'Helvetica Neue', Arial, sans-serif"
    fontSize: "0.875rem"
    lineHeight: 1.5
  label:
    fontFamily: "'Epilogue Variable', 'Epilogue', 'Helvetica Neue', Arial, sans-serif"
    fontSize: "0.78rem"
    fontWeight: 650
    lineHeight: 1.3
    letterSpacing: "0.07em"
  button:
    fontFamily: "'Anton', 'Arial Narrow', 'Helvetica Neue', sans-serif"
    fontSize: "1.2rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.03em"
rounded:
  none: "0px"
spacing:
  pad: "clamp(1.25rem, 4vw, 3.5rem)"
  gap: "clamp(1rem, 2vw, 2rem)"
  space-section: "clamp(4.5rem, 9vw, 9rem)"
  wrap: "90rem"
  board: "14px"
components:
  button-primary:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "0.55rem 1.3rem 0.5rem"
    height: "3.25rem"
  button-primary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  button-primary-hover-on-dark:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "0.55rem 1.3rem 0.5rem"
    height: "3.25rem"
  button-ink-hover:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  button-small:
    padding: "0.55rem 1rem 0.5rem"
    height: "2.75rem"
  spine-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  spine-paper:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  spine-orange:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.ink}"
  spine-teal:
    backgroundColor: "{colors.teal-deep}"
    textColor: "{colors.paper}"
  cover-plate-ink:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  brief-starter:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  brief-starter-select:
    textColor: "{colors.aqua}"
  record-row:
    padding: "0.7rem 0 0.65rem"
  price-list:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  price-go:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    size: "3.25rem"
  price-go-hover:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  order-slip:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.ink}"
  slip-field:
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.5rem 0 0.45rem"
  need-row:
    textColor: "{colors.ink}"
    padding: "0.7rem 0.6rem 0.65rem"
  need-row-checked:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  case-row-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  plate:
    backgroundColor: "{colors.aqua-pale}"
    rounded: "{rounded.none}"
---

# Design System: Think Things

## Overview

**Creative North Star: "The Publisher's Backlist"**

The site is the studio's bookshelf. Every publication Think Things designed stands on it as a spine with its real title and its real client, on an aqua wall, on a thick black board. Pull a spine and the report comes out face-out, with its photograph, its title and a way into the case. The work is the first thing a visitor meets, and it is always named.

The rest of the site borrows from the same trade. Dense facts are a catalogue record: ruled rows of label and value. Prices are a publisher's price list on black. The form is an order slip on orange. The page closes on a colophon. Surfaces are flat and square, lettering is loud, text is quiet. The brand is the studio's existing one, taken from thinkthings.es and left as it is: Anton in capitals, Epilogue for text, aqua, teal, orange, black and white, and the speech bubble as the only curve.

Things move like weight on a board. One ease-out curve (cubic-bezier(0.16, 1, 0.3, 1)) drives everything. Books settle once when the page loads, a book lifts under the pointer, and a pulled book rises to full height while the others close up. A page change carries the plate across from its thumbnail or cover to the case. This world refuses the studio default of a tagline over a thumbnail grid and a row of client logos.

**Key Characteristics:**
- Work shown as named spines, named rows and told cases, never as anonymous thumbnails.
- Whole grounds of flat colour: aqua wall, paper, pale aqua, board ink, deep teal, slip orange.
- A 14px ink board under everything that stands on aqua.
- Anton in capitals for anything that is a title, a price or an action. Epilogue for everything read as a sentence.
- Square corners, no shadows. The bubble is the logo's shape and nobody else's.
- Ruled lists: a 2px rule to open, hairlines between rows, rows that invert to ink under the pointer.
- One arrow, one easing curve, one settle on load.

## Colors

Five brand colours used as whole grounds, plus two tones derived from them so that text and quiet surfaces keep their contrast.

### Primary
- **Aqua Wall** (#8ecfd3): the wall the shelf hangs on. The header, the home opening, every page head and the footer stand on it, with ink text (11.3:1). On ink and deep teal it becomes the soft second voice: select text in the brief starter, client names on spines, record labels, "for whom" lines in the price list.

### Secondary
- **Slip Orange** (#f07b00): the colour of the brief. The primary button, the go square in the price list, prices set on ink (7.1:1) and the whole order slip. It is also one of the four book colours on the shelf. Text on orange is always ink (7.1:1).

### Tertiary
- **Deep Teal** (#24575b): derived from the brand teal so it can carry text. Teal books and their covers, the two full bands that make a case (the accessible PDF band, the proposal band), and the second ink on light grounds: kind lines under titles, step numerals, hovered titles, the current page in the folded menu. Paper on it reads 8.1:1, aqua on it 4.6:1.
- **Brand Teal** (#3f8287): the studio's own teal, kept for display lettering only. In the build it colours the brand names in the client run on paper (4.4:1, large type).

### Neutral
- **Board Ink** (#0a0a0a): the shelf board, the brief starter, the price list, ink books, all text on light grounds, every strong rule.
- **Paper** (#ffffff): the default page ground, paper books, text on ink and deep teal, the sheet that shows the written brief.
- **Pale Aqua** (#e4f3f4): the quiet ground between paper sections, and the backing behind every photograph while it loads.
- **Hairline** (rgb(10 10 10 / 0.16)): the rule between rows on paper, pale aqua and the aqua wall. Each dark or saturated ground re-tints it (see Shapes).

Selected text is orange with ink lettering, aqua on ink and deep teal, ink on orange. The text caret is orange.

### Named Rules
**The Whole Ground Rule.** Colour arrives as a whole ground, edge to edge. A section stands on exactly one of six: aqua wall, paper, pale aqua, board ink, deep teal or slip orange. The ground sets its own text, rule and focus colours, and components inherit them.

**The Orange Is The Brief Rule.** Off the shelf, orange marks the way to a brief: the button, the go square, the price on ink, the slip. Orange lettering sits on ink and nowhere else. Lettering on orange is ink.

**The Brand Teal Rule.** Brand teal (#3f8287) is for display lettering only. Grounds, books and anything smaller than a title use deep teal.

## Typography

**Display Font:** Anton (with Arial Narrow, Helvetica Neue, sans-serif)
**Body Font:** Epilogue Variable (with Epilogue, Helvetica Neue, Arial, sans-serif)

**Character:** A condensed poster face set in capitals, as on a book spine, against a warm geometric text face with a variable weight. Anton shouts the title, Epilogue explains it in a sentence.

### Hierarchy
- **Display** (Anton 400, clamp(2.5rem, 5.5vw + 0.4rem, 5.6rem), line-height 0.98, uppercase, 0.006em): page titles and the few statements a page is built around. On the home page it is capped at 9.2svh so the shelf and the brief starter stay in the first viewport. Lines are balanced.
- **Headline** (Anton 400, clamp(2.1rem, 3.6vw + 0.6rem, 4rem), line-height 1, uppercase): section headings, client names in told cases, the three routes.
- **Title** (Anton 400, clamp(1.5rem, 1.5vw + 0.9rem, 2.25rem), line-height 1.04, uppercase): package names, prices, client names in rows, step names, headings inside a case.
- **Lead** (Epilogue 450, clamp(1.15rem, 0.7vw + 0.95rem, 1.5rem), line-height 1.38): the first paragraph under a title, at most 34em wide.
- **Body** (Epilogue 400, 1.0625rem, line-height 1.55): running text, at most 68ch wide, with pretty wrapping. Values in records and short standalone statements step up to 500.
- **Small** (Epilogue, 0.875rem, line-height 1.5): units under prices, notes beside actions, the colophon.
- **Label** (Epilogue 650, 0.78rem, 0.07em, uppercase, line-height 1.3): field labels, record terms, the kind line under a title. Links with an arrow share its weight (650).
- **Button** (Anton 400, 1.2rem, 0.03em, uppercase, line-height 1): actions. The small button is 1.05rem.
- **Spine lettering** (Anton, uppercase, 0.012em, line-height 1.02): sized per book, from 17px to 40px on a 414px shelf, and scaled with the shelf's height. The client line under it is Epilogue 650 at 0.08em, never smaller than 0.6875rem. That floor belongs to spines only; everywhere else the smallest text is the label.

### Named Rules
**The Spine Lettering Rule.** Anton is always capitals, weight 400, with a line-height at or near 1, and it never runs as a sentence of body text. The one exception is the email address in the colophon, which keeps its real case.

**The Kind Line Rule.** A label names a field or a record row, or sits under a title to say what kind of thing it is. It is never stacked above a headline to announce it.

**The Real Order Rule.** Big numerals appear only where the order is the content, as in the steps from manuscript to final files. Prices and counts use tabular lining figures.

## Layout

A centred column 90rem wide with a fluid side margin (clamp(1.25rem, 4vw, 3.5rem)) holds a 12-column grid with a fluid gutter (clamp(1rem, 2vw, 2rem)). Sections are separated by generous block padding (clamp(4.5rem, 9vw, 9rem)) and, more often than not, by a change of ground. The shelf alone breaks the column: it runs wall to wall, up to 120rem, and its row of spines runs off both edges.

Two-column sections are uneven on purpose: 7 and 5 for a title beside a plate, 5 and 7 for a heading beside a record or the slip, 4 and 8 for a shelf name beside its rows. A told case gives its plate 6 to 8 columns, leaves one column empty, and swaps sides on every other entry. Where a plate and text share a row, the text sits at the plate's foot, as things do on a shelf. Where a short heading sits beside a long list, the heading sticks 1.5rem to 2rem from the top while the list scrolls. Type ranges left. Only prices in the price list range right.

On the home page the headline takes nine of the twelve columns with a short deck in the last three, the shelf stands below at about 43% of the viewport height (never under 260px or over 500px), and the board under it is the top edge of the brief starter.

Layouts change where their content needs it:
- From 1560px the shelf holds 14 spines, from 1240px 12, below that 8.
- Under 1100px the home headline takes the full width with the deck under it, told cases stack, five steps go two across.
- Under 960px the shelf becomes a stack of reports lying flat.
- Under 900px two-column sections become one and sticky headings let go.
- Under 860px the header links fold into a menu, and price rows and the slip stack.
- Under 720px the brief starter stacks and the footer goes to two columns.
- Under 560px steps go single file. Under 480px the slip's paired fields do too.

### Named Rules
**The Board Rule.** Whatever stands on the aqua wall stands on a board: a 14px ink edge closes every aqua opening (the home shelf, each page head, the case head) and opens the footer. Plates and books are aligned to it at the foot.

## Elevation & Depth

The system is flat. There are no shadows, no blur and no colour gradients anywhere in the build. Depth is physical and literal: a ground meets the next ground at a hard edge, books stand in front of the wall on a board, a book lifts (1.6% of the shelf's height) under the pointer, one short book leans 6 degrees on its neighbour, and a pulled book grows to the full height of the shelf. State is shown by inversion, not by lift: a row fills with ink and its text turns paper, a button swaps its ground and its lettering. Photographs scale a little (1.025 to 1.05) inside their own frame on hover and never leave it.

### Named Rules
**The No Shadow Rule.** Nothing casts a shadow and nothing glows. If a surface needs to stand out, it changes ground or it moves on the board.

## Shapes

Every corner is square (0px), including the form controls a browser would round. The only curve on the site is the speech bubble: the logo, and the small imprint redrawn at the foot of each spine. Buttons, fields, plates and tags do not borrow it.

Lines do the structural work. A list opens with a 2px rule in the ground's strong colour (ink on light grounds, paper on ink and deep teal) and separates its rows with a 1px hairline: ink at 16% on paper, pale aqua and aqua, ink at 28% on orange, paper at 22% on ink, paper at 26% on deep teal. A 3px line belongs to controls: the underline and chevron of a select in the brief starter, the underline that grows under a header link, the two bars of the menu button, the focus outline. Fields on the slip are a 2px ink underline, and the one multi-line field is a full 2px ink box. The 14px line is the board.

Photographs are plates: square, backed with pale aqua, cropped to a fixed proportion in lists (3:2 for work, 4:3 in page heads, 4:5 for portraits, 16:9 inside the stacked shelf). On a case page plates keep their natural proportions and are never cropped.

### Named Rules
**The Bubble Rule.** The bubble shape stays with the logo and its imprint. Everything else is a rectangle.

**The Two Rules Rule.** A list is opened by 2px and divided by 1px. 3px is for controls and focus, 14px is the board. No other line weights.

## Components

### Buttons
A shelf label, squared: flat, loud, one line.
- **Shape:** square (0px), at least 3.25rem tall, padding 0.55rem 1.3rem 0.5rem, Anton capitals at 1.2rem with the arrow (1.15em) after the words.
- **Primary:** slip orange with ink lettering. On the order slip, where the ground is already orange, the same button turns ink with paper lettering.
- **Hover / Focus:** the ground and lettering swap in 0.25s: to ink and paper on light grounds, to paper and ink on ink, deep teal and orange. The arrow slides right a quarter em. Pressing moves the button down 1px. Focus is a 3px outline, 3px off the edge, in the ground's focus colour (ink on light grounds, aqua on ink and deep teal); the focused element takes a 1px radius so the outline's corner stays clean.
- **Small:** 2.75rem tall at 1.05rem, for the header action and secondary actions such as copying the brief.
- **Text link with arrow:** for "read on" moves. Epilogue 650, underlined, with the same arrow sliding right on hover. Plain links are underlined (0.08em, thickening to 0.16em on hover).
- **The arrow:** one drawing for the whole site, on a 24 unit box with a 2.6 stroke, square caps and mitred joins, in the current text colour.

### The shelf of spines (signature)
The home page's first sight and the system's one invention.
- **A book** is a flat block in one of four tones: ink (paper title, aqua client), paper (ink title, deep teal client), orange (ink title and client) or deep teal (paper title, aqua client). Heights are staggered by hand between 66% and 97% of the shelf. A spine is exactly as wide as what is printed on it: one or two lines of title, the client line and a margin either side. Books stand 1.2% of the shelf's height apart.
- **A spine** reads top to bottom: the title in Anton capitals, long titles broken into two lines by hand, the client beside it in small tracked capitals, and the bubble imprint at the foot, drawn in the spine's text colour with the monogram knocked out.
- **Pulling a book:** one book is always out. Choosing another spine brings it to full height and gives it all the free width in 0.75s, while the one that was out closes up. For the length of the move both covers keep their resting widths, so a cover is revealed like a card and its lettering never re-wraps on the way. Each spine is a button inside a heading; arrow keys, Home and End move along the shelf; a closed cover is inert. Focus is drawn inside the spine in its own text colour.
- **The cover, face-out:** the photograph fills the top of the open book, set in from its top and right edges by the book's own colour. Under it a plate in the book's colour carries the title (Anton, clamp(1.75rem, 10.5% of shelf height, 3.25rem)), the kind and client as a label, one sentence, and a link to the case. A short shelf (360px or less) or a narrow cover (under 33rem) drops the sentence and keeps the photograph. An ink cover would vanish into the board, so ink books open onto a paper plate.
- **A shelf in use:** closed books lift under the pointer. One short book leans 6 degrees on its left neighbour and stands up when pulled. On load each book settles from 14% of its own height below, 30ms after the one before, once.
- **Narrow screens (under 960px):** the shelf becomes a stack of reports lying flat. Each is a bar at least 3.25rem tall, 4px from the next, its length staggered from the same height value. The open one takes the full width and unfolds its photograph (16:9) and plate below. The bar already carries the title, so the cover does not repeat it.

### Brief starter
The black band the shelf stands on, and the close of almost every page: one sentence you finish, then one action.
- **Style:** board ink, paper text in Epilogue 500 at clamp(1.1rem, 1vw + 0.85rem, 1.6rem). "We need" is followed by two selects set as part of the sentence.
- **Selects:** aqua lettering at 650, a 3px aqua underline, a chevron drawn from two 3px strokes. Hover turns all three paper.
- **Action:** the primary button at the right edge. Under 720px the band stacks and the button spans the width with its arrow at the far end.

### Catalogue record
Dense facts, set like an entry in a publisher's catalogue.
- **Style:** a 2px strong rule on top, then rows of two columns (a term column of at least 7.5rem, a value column) with 0.7rem above and 0.65rem below and a hairline under each.
- **Type:** the term in label style, the value in Epilogue 500 at line-height 1.4. On deep teal the terms take aqua.
- **Use:** what a package includes, the facts of a case, a person's training, the four checks of an accessible PDF.

### Price list
A publisher's price list on black.
- **Style:** board ink ground. A 2px paper rule opens the list; hairlines divide it. Each row has four parts: the package name in title size with who it is for in small aqua under it, what it includes (at most 44ch), the price, and a go square.
- **Price:** title-size Anton in orange with tabular figures, ranged right, its unit under it in small paper text.
- **Go square:** 3.25rem, orange with an ink arrow; hover turns it paper and nudges the arrow.
- **Narrow:** under 860px name and contents take the full width and the price ranges left beside the square.

### Inputs / Fields (the order slip)
A form you fill in with a pen: lines to write on, boxes to tick.
- **Ground:** slip orange, ink text. The heading and a lead sit in five columns and stick while the form scrolls in seven.
- **Text fields and select:** no fill, no corners, a 2px ink underline, text at 1.15rem and 500, the label above in label style with "optional" in lower case beside it. The one multi-line field is a 2px ink box.
- **Choice rows:** what you need is a ruled list. Each row has a square 1.25rem box with a 2px edge, the package name in Anton at 1.35rem and its price in small text at the right. The chosen row turns ink with paper text and its box fills orange.
- **Hover:** a faint ink wash (7% on fields, 9% on rows).
- **Focus:** a 3px ink outline 3px off the field, and a 30% paper wash inside it.
- **Error:** the underline thickens to 4px, the field takes a 35% paper wash, a sentence in small bold text names what to add, and an ink bar with paper text below the form says how many things are missing. Error is never colour alone.
- **After sending:** the written brief appears on a paper sheet in small ink text, with a small button to copy it.

### Rows and told cases
How work and choices are listed.
- **Case row:** a thumbnail plate (3:2), the client in title size with the kind of work under it at 500, and an arrow at the right, between hairlines. The home page's three routes are the same row without a plate, with the name in headline size.
- **Hover:** the whole row fills with ink, its text turns paper, it slides in from the left by its own padding, the arrow turns orange and nudges right, and the thumbnail scales to 1.05.
- **Told case:** a 3:2 plate beside a text column: the client in headline size, the kind line in deep teal under it, a lead, a short catalogue record and a link to the case. A hairline separates one case from the next.
- **Steps:** a real sequence is a row of columns, each opened by a 2px ink rule, a numeral in Anton (clamp(3rem, 5vw, 5rem)) in deep teal, a title-size name and a short text.

### Page head
- **Style:** aqua wall. A display title, a lead, and where there is something to buy, the primary button with the price beside it in title size. A 4:3 plate stands in the last five columns, rising 3rem into place in 0.9s on load. The board closes it.
- **Case head:** the title across ten columns, the lead in six, the full catalogue record in the last five.

### Navigation
- **Header:** on the aqua wall. The logo at the left (it tilts 3 degrees on hover), four links in Epilogue 600 at 1rem, and the small primary button at the right. A 3px line in the text colour grows from the left under a link on hover and stays under the current page.
- **Folded (under 860px):** a "Menu" button with two 3px bars that close into one. The links drop under the bar as ruled rows in Anton capitals at 1.75rem; the current page is deep teal. The button to start a brief stays in the bar.
- **Shelf index:** on the work page, the jump links to each shelf are ink tags with paper text and the count in aqua; hover turns them paper.
- **Footer and colophon:** aqua wall, opened by the board. A closing line in headline size, the email address in Anton at clamp(1.6rem, 4.6vw, 4rem) that inverts to ink and aqua on hover, four columns under a 2px ink rule, and a colophon in small text over a hairline.

## Do's and Don'ts

### Do:
- **Do** stand every section on one whole ground (aqua wall, paper, pale aqua, board ink, deep teal or slip orange) and let the ground set the text, rule and focus colours.
- **Do** close an aqua opening with the 14px board and align whatever stands on it at the foot.
- **Do** name every piece of work: its title or client, and what it is, beside every plate.
- **Do** set dense facts as a catalogue record: a 2px rule, then hairline rows of label and value.
- **Do** set a price in title-size Anton with tabular figures, its unit in small text beside or under it, next to the action it belongs to.
- **Do** keep every corner square (0px) and every surface flat.
- **Do** use the one arrow for every "go", and let it nudge right on hover.
- **Do** move things with the one ease-out curve (cubic-bezier(0.16, 1, 0.3, 1)), and drop entrances and transitions when reduced motion is asked for.
- **Do** keep text pairs at 4.5:1 or better and every button at least 2.75rem tall (3.25rem for the primary).

### Don't:
- **Don't** round corners or borrow the bubble for buttons, fields, plates or tags. The bubble belongs to the logo and its imprint.
- **Don't** add shadows, glows, blur or colour gradients.
- **Don't** set Anton in lower case or as running text. The email address in the colophon is the one exception.
- **Don't** set orange lettering on paper, pale aqua, aqua or deep teal. Orange lettering sits on ink; lettering on orange is ink.
- **Don't** use brand teal (#3f8287) for a ground or for text below display size. Use deep teal (#24575b).
- **Don't** stack a label above a headline to announce it. A label names a field or a record row, or sits under a title as its kind line.
- **Don't** set text over a photograph. A title sits on a plate beside or under it.
- **Don't** dress photographs: no rounded corners, no shadows, no overlays, no caption bars. On a case page, don't crop them.
- **Don't** show work as an anonymous thumbnail grid or clients as a row of logos. Work is a named spine, a named row or a told case; clients are set as names.
- **Don't** number things that have no order. Big numerals are for steps.
- **Don't** add a hue. The palette is the five brand colours and the two tones derived from them.
- **Don't** bounce, spring or loop. A book settles once.
