---
name: Think Things
description: "The studio's work arrives as thought bubbles adrift on an aqua wall above a black board; the rest of the site is a publisher's backlist."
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
  client-run:
    fontFamily: "'Anton', 'Arial Narrow', 'Helvetica Neue', sans-serif"
    fontSize: "clamp(2rem, 4.6vw + 0.4rem, 5.25rem)"
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: "0.006em"
  numeral:
    fontFamily: "'Anton', 'Arial Narrow', 'Helvetica Neue', sans-serif"
    fontSize: "clamp(3rem, 5vw, 5rem)"
    fontWeight: 400
    lineHeight: 0.9
  colophon-address:
    fontFamily: "'Anton', 'Arial Narrow', 'Helvetica Neue', sans-serif"
    fontSize: "clamp(1.6rem, 4.6vw, 4rem)"
    fontWeight: 400
    lineHeight: 1
  menu-link:
    fontFamily: "'Anton', 'Arial Narrow', 'Helvetica Neue', sans-serif"
    fontSize: "1.75rem"
    fontWeight: 400
  choice:
    fontFamily: "'Anton', 'Arial Narrow', 'Helvetica Neue', sans-serif"
    fontSize: "1.35rem"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "0.015em"
  starter:
    fontFamily: "'Epilogue Variable', 'Epilogue', 'Helvetica Neue', Arial, sans-serif"
    fontSize: "clamp(1.1rem, 1vw + 0.85rem, 1.6rem)"
    fontWeight: 500
    lineHeight: 1.3
  nav:
    fontFamily: "'Epilogue Variable', 'Epilogue', 'Helvetica Neue', Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
  thought-title:
    fontFamily: "'Anton', 'Arial Narrow', 'Helvetica Neue', sans-serif"
    fontSize: "1.4rem"
    fontWeight: 400
    lineHeight: 1.03
    letterSpacing: "0.006em"
  thought-title-narrow:
    fontFamily: "'Anton', 'Arial Narrow', 'Helvetica Neue', sans-serif"
    fontSize: "1.15rem"
    fontWeight: 400
    lineHeight: 1.03
  thought-meta:
    fontFamily: "'Epilogue Variable', 'Epilogue', 'Helvetica Neue', Arial, sans-serif"
    fontSize: "0.7rem"
    fontWeight: 650
    lineHeight: 1.3
    letterSpacing: "0.07em"
  thought-meta-narrow:
    fontFamily: "'Epilogue Variable', 'Epilogue', 'Helvetica Neue', Arial, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 650
    lineHeight: 1.3
    letterSpacing: "0.07em"
  thought-more:
    fontFamily: "'Epilogue Variable', 'Epilogue', 'Helvetica Neue', Arial, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 650
rounded:
  none: "0px"
  focus: "1px"
  thought: "50%"
  thought-open: "6.75rem"
  thought-open-narrow: "4.625rem"
  thought-open-compact: "3.9375rem"
spacing:
  pad: "clamp(1.25rem, 4vw, 3.5rem)"
  gap: "clamp(1rem, 2vw, 2rem)"
  space-section: "clamp(4.5rem, 9vw, 9rem)"
  wrap: "90rem"
  board: "14px"
  thought-ring: "0.5rem"
  thought-ring-narrow: "0.4rem"
  thought-min: "108px"
  thought-max: "176px"
  thought-dot: "17.8%"
  thought-dot-small: "9.7%"
  field-height: "clamp(20rem, 43svh, 30rem)"
  field-height-narrow: "19rem"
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
  thought-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.thought}"
  thought-paper:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.thought}"
  thought-orange:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.ink}"
    rounded: "{rounded.thought}"
  thought-teal:
    backgroundColor: "{colors.teal-deep}"
    textColor: "{colors.paper}"
    rounded: "{rounded.thought}"
  thought-open:
    typography: "{typography.thought-title}"
    rounded: "{rounded.thought-open}"
    padding: "{spacing.thought-ring}"
    height: "13.5rem"
    width: "30rem"
  thought-open-narrow:
    typography: "{typography.thought-title-narrow}"
    rounded: "{rounded.thought-open-narrow}"
    padding: "{spacing.thought-ring-narrow}"
    height: "9.25rem"
    width: "min(21.5rem, 100vw - 2.25rem)"
  thought-open-compact:
    rounded: "{rounded.thought-open-compact}"
    height: "7.875rem"
  thought-photo:
    backgroundColor: "{colors.aqua-pale}"
    rounded: "{rounded.thought}"
    size: "10rem"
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

**Creative North Star: "The Thought Bubbles"**

The studio is called Think Things and its mark is a thought bubble, so the work arrives as thoughts. The home page opens on a close-packed field of round bubbles adrift on an aqua wall, above a thick black board. Each one holds the photograph of a real project, ringed in one of the brand tones, and they come in several sizes that they trade among themselves as they drift. Nothing is captioned at rest. Rest on a bubble, focus it or tap it, and it grows into the logo's own bubble, the two dots of the logo's tail hanging from its left end, and names itself: the title, the kind of work and the client, and a way into the case.

Off the hero the site is a publisher's backlist. Dense facts are a catalogue record: ruled rows of label and value. Prices are a publisher's price list on black. The form is an order slip on orange. The page closes on a colophon. Surfaces are flat and square, lettering is loud, text is quiet. The brand is the studio's existing one, taken from thinkthings.es and left as it is: Anton in capitals, Epilogue for text, aqua, teal, orange, black and white, and the bubble as the only curve.

Two kinds of movement live here. The field drifts like things suspended in water: slow, heavily damped, stirred by the pointer as it passes, calm where it rests, and still under reduced motion. Everything else moves once and comes to rest on one ease-out curve (cubic-bezier(0.16, 1, 0.3, 1)): a thought opening, a button swapping its ground, a plate rising onto the board. A page change carries the photograph across from its thought or thumbnail to the case. This world refuses the studio default of a tagline over a thumbnail grid and a row of client logos.

The site lives in `versions/v1/` and reads its cases, images and site facts from `shared/`. The thoughts themselves are listed in `versions/v1/src/data/thoughts.ts`.

**Key Characteristics:**
- Work arrives as thoughts that name themselves when rested on, then as named rows and told cases. Never as a captionless thumbnail grid.
- Whole grounds of flat colour: aqua wall, paper, pale aqua, board ink, deep teal, slip orange.
- A 14px ink board under everything that stands on aqua.
- Anton in capitals for anything that is a title, a price or an action. Epilogue for everything read as a sentence.
- Square corners, no shadows. The bubble belongs to the logo and to the thoughts of the home hero, and to nothing else.
- Ruled lists: a 2px rule to open, hairlines between rows, rows that invert to ink under the pointer.
- One arrow, one easing curve, one drift.

## Colors

Five brand colours used as whole grounds, plus two tones derived from them so that text and quiet surfaces keep their contrast.

### Primary
- **Aqua Wall** (#8ecfd3): the wall the thoughts drift on. The header, the home opening, every page head and the footer stand on it, with ink text (11.3:1). On ink and deep teal it becomes the soft second voice: select text in the brief starter, the meta line of an open ink or teal thought, record labels, "for whom" lines in the price list.

### Secondary
- **Slip Orange** (#f07b00): the colour of the brief. The primary button, the go square in the price list, prices set on ink (7.1:1) and the whole order slip. It is also one of the four thought tones. Text on orange is always ink (7.1:1).

### Tertiary
- **Deep Teal** (#24575b): derived from the brand teal so it can carry text. Teal thoughts, the two full bands that make a case (the accessible PDF band, the proposal band), and the second ink on light grounds: kind lines under titles, the meta line of an open paper thought, step numerals, hovered titles, the current page in the folded menu. Paper on it reads 8.1:1, aqua on it 4.6:1.
- **Brand Teal** (#3f8287): the studio's own teal, kept for display lettering only. In the build it colours the brand names in the client run on paper (4.4:1, large type).

### Neutral
- **Board Ink** (#0a0a0a): the board, the brief starter, the price list, ink thoughts, all text on light grounds, every strong rule.
- **Paper** (#ffffff): the default page ground, paper thoughts, text on ink and deep teal, the sheet that shows the written brief.
- **Pale Aqua** (#e4f3f4): the quiet ground between paper sections, and the backing behind every photograph while it loads.
- **Hairline** (rgb(10 10 10 / 0.16)): the rule between rows on paper, pale aqua and the aqua wall. Each dark or saturated ground re-tints it (see Shapes).

Selected text is orange with ink lettering, aqua on ink and deep teal, ink on orange. The text caret is orange.

### Named Rules
**The Whole Ground Rule.** Colour arrives as a whole ground, edge to edge. A section stands on exactly one of six: aqua wall, paper, pale aqua, board ink, deep teal or slip orange. The ground sets its own text, rule and focus colours, and components inherit them.

**The Four Tones Rule.** A thought is ink, paper, orange or deep teal, and its tone is both its ring at rest and its whole ground when open. Ink and teal thoughts carry paper lettering with an aqua meta line; paper carries ink with a deep teal meta line; orange carries ink throughout.

**The Orange Is The Brief Rule.** Off the field, orange marks the way to a brief: the button, the go square, the price on ink, the slip. Orange lettering sits on ink and nowhere else. Lettering on orange is ink.

**The Brand Teal Rule.** Brand teal (#3f8287) is for display lettering only. Grounds, thoughts and anything smaller than a title use deep teal.

## Typography

**Display Font:** Anton (with Arial Narrow, Helvetica Neue, sans-serif)
**Body Font:** Epilogue Variable (with Epilogue, Helvetica Neue, Arial, sans-serif)

**Character:** A condensed poster face set in capitals, as on a book spine, against a warm geometric text face with a variable weight. Anton shouts the title, Epilogue explains it in a sentence.

### Hierarchy
- **Display** (Anton 400, clamp(2.5rem, 5.5vw + 0.4rem, 5.6rem), line-height 0.98, uppercase, 0.006em): page titles and the few statements a page is built around. On the home page it is capped at 9.2svh so the field and the brief starter stay in the first viewport, and under 560px it steps down to fit a phone. Lines are balanced.
- **Headline** (Anton 400, clamp(2.1rem, 3.6vw + 0.6rem, 4rem), line-height 1, uppercase): section headings, client names in told cases, the three routes.
- **Title** (Anton 400, clamp(1.5rem, 1.5vw + 0.9rem, 2.25rem), line-height 1.04, uppercase): package names, prices, client names in rows, step names, headings inside a case.
- **Client run** (Anton 400, clamp(2rem, 4.6vw + 0.4rem, 5.25rem), line-height 1.04, uppercase): the run of client names on the home page, set like a backlist.
- **Numeral** (Anton 400, clamp(3rem, 5vw, 5rem), line-height 0.9): the numerals of a real sequence, in deep teal.
- **Lead** (Epilogue 450, clamp(1.15rem, 0.7vw + 0.95rem, 1.5rem), line-height 1.38): the first paragraph under a title, at most 34em wide.
- **Body** (Epilogue 400, 1.0625rem, line-height 1.55): running text, at most 68ch wide, with pretty wrapping. Values in records and short standalone statements step up to 500. The deck beside the home headline is body size at 550.
- **Small** (Epilogue, 0.875rem, line-height 1.5): units under prices, notes beside actions, the colophon.
- **Label** (Epilogue 650, 0.78rem, 0.07em, uppercase, line-height 1.3): field labels, record terms, the kind line under a title. Links with an arrow share its weight (650).
- **Button** (Anton 400, 1.2rem, 0.03em, uppercase, line-height 1): actions. The small button is 1.05rem.
- **Component lettering:** the sentence of the brief starter (Epilogue 500, clamp(1.1rem, 1vw + 0.85rem, 1.6rem)), header links (Epilogue 600, 1rem), the folded menu's links (Anton, 1.75rem), choice names on the slip (Anton, 1.35rem) and the email address in the colophon (Anton, clamp(1.6rem, 4.6vw, 4rem)).
- **Thought lettering** (open thoughts only): the title in Anton capitals at 1.4rem and line-height 1.03, stepping to 1.15rem under 560px and 1.05rem under 380px; the meta line in label style at 0.7rem, 0.6875rem under 560px; "Read the case" in Epilogue 650 at 0.9rem, 0.85rem under 560px.

### Named Rules
**The Capitals Rule.** Anton is always capitals, weight 400, with a line-height at or near 1, and it never runs as a sentence of body text. The one exception is the email address in the colophon, which keeps its real case.

**The Kind Line Rule.** A label names a field or a record row, or sits under a title to say what kind of thing it is. It is never stacked above a headline to announce it.

**The Real Order Rule.** Big numerals appear only where the order is the content, as in the steps from manuscript to final files. Prices and counts use tabular lining figures.

**The Small Voice Rule.** Type below the label (0.78rem) exists only inside an open thought, always at weight 650, tracked and in capitals, and never below 0.6875rem. Everywhere else the smallest text is the label.

## Layout

A centred column 90rem wide with a fluid side margin (clamp(1.25rem, 4vw, 3.5rem)) holds a 12-column grid with a fluid gutter (clamp(1rem, 2vw, 2rem)). Sections are separated by generous block padding (clamp(4.5rem, 9vw, 9rem)) and, more often than not, by a change of ground. The field of thoughts alone breaks the column: it runs wall to wall.

Two-column sections are uneven on purpose: 7 and 5 for a title beside a plate, 5 and 7 for a heading beside a record or the slip, 4 and 8 for a category name beside its rows. A told case gives its plate 6 to 8 columns, leaves one column empty, and swaps sides on every other entry. Where a plate and text share a row, the text sits at the plate's foot. Where a short heading sits beside a long list, the heading sticks 1.5rem to 2rem from the top while the list scrolls. Type ranges left. Only prices in the price list range right.

On the home page the headline takes nine of the twelve columns with a short deck in the last three. The field lies below at 43% of the viewport height (never under 20rem or over 30rem), and the board under it is the top edge of the brief starter. Inside the field every thought keeps 18px from the side walls, 10px from the top and 6px from the board, and 14px from its neighbours.

Layouts change where their content needs it:
- From 1400px the field holds 15 thoughts, from 1180px 13, from 900px 10, below that 8.
- Under 1100px the home headline takes the full width with the deck under it, told cases stack, five steps go two across.
- Under 900px two-column sections become one and sticky headings let go.
- Under 900px the header links fold into a menu; under 860px route rows, price rows and the slip stack.
- Under 760px the thoughts rest at 60% of their size (54% under 380px) and the field is 19rem tall.
- Under 720px the brief starter stacks and the footer goes to two columns.
- Under 560px an open thought is 9.25rem high and at most 21.5rem wide, and steps go single file. Under 480px the slip's paired fields do too. Under 380px an open thought is 7.875rem high.

### Named Rules
**The Board Rule.** Whatever stands on the aqua wall stands on a board: a 14px ink edge closes every aqua opening (the home field, each page head, the case head) and opens the footer. Plates are aligned to it at the foot, and the dots of a thought never touch it.

## Elevation & Depth

The system is flat. There are no shadows, no blur and no colour gradients anywhere in the build. Depth is literal: a ground meets the next ground at a hard edge, and the thoughts float in front of the wall above a board. An open thought comes forward by size and order alone: it grows to full height and the rest draw back to 60% of their size and make room around it. None is hidden, dimmed or blurred behind it. Elsewhere state is shown by inversion, not by lift: a row fills with ink and its text turns paper, a button swaps its ground and its lettering. Photographs scale a little (1.025 to 1.05) inside their own frame on hover and never leave it.

### Named Rules
**The No Shadow Rule.** Nothing casts a shadow and nothing glows. If a surface needs to stand out, it changes ground, changes size or moves.

## Shapes

Every corner is square (0px), including the form controls a browser would round. The only curve on the site is the thought bubble: the logo, and the thoughts of the home hero. A thought at rest is a circle (50%), 62px to 124px across, with a circular photograph inside a ring of its tone (0.5rem on the open bubble, 0.4rem under 560px). Open, it is a pill whose ends are half its height (5.5rem on an 11rem bubble, 4.625rem on 9.25rem, 3.9375rem on 7.875rem). Its tail is the logo's: two dots below the round end, 28.8% and 15.6% of the bubble's diameter, in the same places as on the mark. Buttons, fields, plates and tags do not borrow any of this. The one other radius is 1px on a focused element, so the outline's corner stays clean.

Lines do the structural work. A list opens with a 2px rule in the ground's strong colour (ink on light grounds, paper on ink and deep teal) and separates its rows with a 1px hairline: ink at 16% on paper, pale aqua and aqua, ink at 28% on orange, paper at 22% on ink, paper at 26% on deep teal. A 3px line belongs to controls: the underline and chevron of a select in the brief starter, the underline that grows under a header link, the two bars of the menu button, the focus outline. Fields on the slip are a 2px ink underline, and the one multi-line field is a full 2px ink box. The 14px line is the board.

Photographs outside the field are plates: square, backed with pale aqua, cropped to a fixed proportion in lists (3:2 for work, 4:3 in page heads, 4:5 for portraits). On a case page plates keep their natural proportions and are never cropped.

### Named Rules
**The Bubble Rule.** The bubble shape stays with the logo and the thoughts of the home hero. Everything else is a rectangle.

**The Two Rules Rule.** A list is opened by 2px and divided by 1px. 3px is for controls and focus, 14px is the board. No other line weights.

## Components

### Buttons
A printed label, squared: flat, loud, one line.
- **Shape:** square (0px), at least 3.25rem tall, padding 0.55rem 1.3rem 0.5rem, Anton capitals at 1.2rem with the arrow (1.15em) after the words.
- **Primary:** slip orange with ink lettering. On the order slip, where the ground is already orange, the same button turns ink with paper lettering.
- **Hover / Focus:** the ground and lettering swap in 0.25s: to ink and paper on light grounds, to paper and ink on ink, deep teal and orange. The arrow slides right a quarter em. Pressing moves the button down 1px. Focus is a 3px outline, 3px off the edge, in the ground's focus colour (ink on light grounds, aqua on ink and deep teal); the focused element takes a 1px radius so the outline's corner stays clean.
- **Small:** 2.75rem tall at 1.05rem, for the header action and secondary actions such as copying the brief.
- **Text link with arrow:** for "read on" moves. Epilogue 650, underlined, with the same arrow sliding right on hover. Plain links are underlined (0.08em, thickening to 0.16em on hover).
- **The arrow:** one drawing for the whole site, on a 24 unit box with a 2.6 stroke, square caps and mitred joins, in the current text colour.

### The field of thoughts (signature)
The home page's first sight and the system's one invention. Source: `src/components/Thoughts.astro`, `initThoughts()` in `src/scripts/site.ts`, `src/scripts/scatter.ts`, `src/data/thoughts.ts`.
- **A thought at rest** is a round photograph of one project inside a ring of its tone, with no dots and no text. The sizes are set by hand per thought, between 108px and 176px, and the thoughts trade them (see Trading sizes): a size belongs to the field, not to a thought. Each is a link to its case, named by its title for assistive technology; the photograph carries no alternative text there because the case page describes it.
- **The field** holds 15 thoughts on a wide screen and fewer on narrower ones (see Layout). They are packed close, a little over a third of the field covered on a laptop, placed so none touch, and the same places are written into the page so the field is complete before the script runs.
- **Trading sizes:** every 2.4 to 4 seconds one thought trades sizes with its nearest neighbour of a clearly different size (18px or more apart): one grows as the other shrinks, over about two seconds, and the field makes room from where everything already stands, so nothing travels further than it must. Nothing trades while a thought is open or under the pointer, while the field is out of sight, or under reduced motion.
- **Sizes by screen:** thoughts rest at their own size on a laptop, at 90% where the field is between 900px and 1179px wide or shorter than 761px, at 115% from 1600px wide (where the open bubble grows to 250px by 35rem), at 60% under 760px and at 54% under 380px.
- **The drift:** each thought wanders around its place on four slow waves of its own (periods between 7 and 23 seconds, about 33px across and 21px up and down at most). The pointer stirs the thoughts near it as it passes and never chases one away from under itself. Movement is heavily damped: a stirred thought glides back, it does not bounce. The drift stops while the field is off screen or the tab is hidden.
- **Opening:** a pointer resting on a thought for 110ms, keyboard focus, or a tap opens it. It holds still, grows in 0.55s into a pill in its own tone (13.5rem high, 30rem wide) and shows its words: the title in Anton capitals, the kind and client as a meta line, and "Read the case" with the arrow. The photograph stays where it was, at the round end. It opens to the right where there is room, to the left where there is not, and where both sides have room, towards the side with fewer thoughts in the way; opened to the left, the photograph sits at the right end. The open bubble moves just enough to fit inside the field and never out from under the pointer. The logo's two dots come out of its left end, whichever way it opened, once it has grown (from 40% of their size, after 0.18s), and go first when it closes: the larger one 17.8% of the bubble's height across, its top 94% of the height down and 11% in from the left; the smaller 9.7% across, 110.6% down and 2.4% in.
- **Making room:** while one is open the others shrink to 60% of their size in 0.4s and are placed around it from where they stand: one under it leaves by the shortest way that stays in the field (up, down, left, right, or out past the dots), and all keep 14px clear of it, of its dots, of the walls and of each other. One that still cannot fit shrinks again, by 15% at a time and never below 30% of its size; none is ever hidden. They glide to their places in about half a second (at most 520px a second), and while one is open the drift all but stops (12% of its sway) so they keep to the room they were given. When it closes they grow back to their own size in 0.4s and glide home, and the next trade of sizes waits until they are there. The same holds on every screen, phones included.
- **Closing:** 130ms after the pointer leaves it (also when it leaves across another thought on its way out), on blur, on Escape, or on a press anywhere else. It shrinks in 0.4s, the words leaving first, and holds its place and its room until it has shrunk.
- **Touch:** the first tap opens a thought, the second follows it to the case.
- **Focus:** a 3px ink outline 4px off the bubble: around the round end at rest, around the whole pill when open.
- **No pause control:** the studio asked for the drift without one. Under reduced motion the field is still, and it stops on its own off screen and in a hidden tab, but a visitor without that setting has no way to stop it (WCAG 2.2.2, Pause, Stop, Hide).
- **Entrance:** each thought comes up once from 40% of its size in 0.7s, 45ms after the one before.
- **Reduced motion:** nothing drifts and no sizes are traded. A thought opens where it is in one step, the others are placed straight where they would have glided to, already shrunk, and straight back when it closes; the words still fade in over 0.16s.
- **Without the script:** hover and focus open a thought by CSS alone, and the others draw back to 60% where they are while one is open.
- **Narrow screens:** under 760px thoughts rest at 60% of their size (65px to 106px), under 380px at 54% (58px to 95px), well above the 44px touch floor.

### Brief starter
The black band the field floats above, and the close of almost every page: one sentence you finish, then one action.
- **Style:** board ink, paper text in Epilogue 500 at clamp(1.1rem, 1vw + 0.85rem, 1.6rem). "We need" is followed by two selects set as part of the sentence. Its top edge is the board.
- **Selects:** aqua lettering at 650, a 3px aqua underline, a chevron drawn from two 3px strokes. Hover turns all three paper.
- **Action:** the primary button at the right edge. Under 720px the band stacks and the button spans the width with its arrow at the far end.

### Catalogue record
Dense facts, set like an entry in a publisher's catalogue.
- **Style:** a 2px strong rule on top, then rows of two columns (a term column of at least 7.5rem, a value column) with 0.7rem above and 0.65rem below and a hairline under each.
- **Type:** the term in label style, the value in Epilogue 500 at line-height 1.4. On deep teal the terms take aqua.
- **Use:** what a package includes, the facts of a case, a person's training, the four checks of an accessible PDF.

### Where we come in (stages)
The diagram of how the studio works, on the home page after the brief starter and again on How we work.
- **Stages:** six columns under a 2px strong rule: the step number in Anton at d2 in deep teal, the name in Anton at d4, and on the page what it means in small type.
- **Spans:** one row each, a label column (8 to 11rem, Epilogue 650) beside a track of the six columns in a 6% ink tint. A production supplier is a paper block with a 2px ink outline under Design; Think Things is an ink block across all six, carrying "From the objective to the next piece" in aqua Anton. Each block names its reach for screen readers.
- **Narrow:** under 720px the stages become a numbered ruled list and the tracks keep a strip of the six step numbers above them.
- **Home module:** on pale aqua, "Think first. Then things." at d1 in the left half, the summary and the primary button "See how we work" in the right half, the diagram across the width under them.
- **How we work page:** page head on aqua; "What you ask for, what we ask back" as a ruled table, the request in Anton at d3 and the question at lead size 500; the diagram on pale aqua; "What changes for your team" as a catalogue record on the black board with aqua Anton terms; who does the thinking, with the clients who stay as ruled Anton links and the cases as prose; the brief starter.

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
- **Header:** on the aqua wall. The logo at the left (it tilts 3 degrees on hover), five links in Epilogue 600 at 1rem (Work, Report design, EU project kit, How we work, Studio), never wrapped, and the small primary button at the right. Under 900px they fold behind the menu button. A 3px line in the text colour grows from the left under a link on hover and stays under the current page.
- **Folded (under 900px):** a "Menu" button with two 3px bars that close into one. The links drop under the bar as ruled rows in Anton capitals at 1.75rem; the current page is deep teal. The button to start a brief stays in the bar.
- **Category index:** on the work page ("The whole portfolio"), the jump links to each category are ink tags with paper text and the count in aqua; hover turns them paper.
- **Footer and colophon:** aqua wall, opened by the board. A closing line in headline size, the email address in Anton at clamp(1.6rem, 4.6vw, 4rem) that inverts to ink and aqua on hover, four columns under a 2px ink rule, and a colophon in small text over a hairline.

## Do's and Don'ts

### Do:
- **Do** stand every section on one whole ground (aqua wall, paper, pale aqua, board ink, deep teal or slip orange) and let the ground set the text, rule and focus colours.
- **Do** close an aqua opening with the 14px board and align whatever stands on it at the foot.
- **Do** name every piece of work: its title or client, and what it is, beside every plate. A thought names itself when it opens and is named for assistive technology all along.
- **Do** set dense facts as a catalogue record: a 2px rule, then hairline rows of label and value.
- **Do** set a price in title-size Anton with tabular figures, its unit in small text beside or under it, next to the action it belongs to.
- **Do** keep every corner square (0px) and every surface flat, outside the logo and the thoughts.
- **Do** use the one arrow for every "go", and let it nudge right on hover.
- **Do** move things with the one ease-out curve (cubic-bezier(0.16, 1, 0.3, 1)), and drop entrances and transitions when reduced motion is asked for.
- **Do** keep the drift slow and damped: stillness under reduced motion, and no movement while the field is out of sight.
- **Do** keep text pairs at 4.5:1 or better and every button at least 2.75rem tall (3.25rem for the primary).

### Don't:
- **Don't** round corners or borrow the bubble for buttons, fields, plates or tags. The bubble belongs to the logo and the thoughts of the home hero.
- **Don't** add shadows, glows, blur or colour gradients.
- **Don't** set Anton in lower case or as running text. The email address in the colophon is the one exception.
- **Don't** set orange lettering on paper, pale aqua, aqua or deep teal. Orange lettering sits on ink; lettering on orange is ink.
- **Don't** use brand teal (#3f8287) for a ground or for text below display size. Use deep teal (#24575b).
- **Don't** stack a label above a headline to announce it. A label names a field or a record row, or sits under a title as its kind line.
- **Don't** set text over a photograph. A title sits on a plate beside or under it, or beside the photograph inside an open thought.
- **Don't** dress photographs: no shadows, no overlays, no caption bars, and no rounded corners outside a thought. On a case page, don't crop them.
- **Don't** show work as a captionless thumbnail grid or clients as a row of logos. Outside the field, work is a named row or a told case; clients are set as names.
- **Don't** number things that have no order. Big numerals are for steps.
- **Don't** add a hue. The palette is the five brand colours and the two tones derived from them.
- **Don't** bounce or spring, and don't loop anything but the drift and its trading of sizes. A thought glides and settles.
- **Don't** use type below the label (0.78rem) outside an open thought.
