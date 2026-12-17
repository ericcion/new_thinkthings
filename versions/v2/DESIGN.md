---
name: Think Things
description: "A paste-up wall of posters: one full-bleed sheet per idea, each in a single brand ink, its headline a stack of Anton capitals fitted to the sheet."
colors:
  orange: "#f07b00"
  teal: "#3f8287"
  aqua: "#8ecfd3"
  black: "#0b0b0b"
  white: "#ffffff"
  black-on-teal: "#000000"
typography:
  display:
    fontFamily: "'Anton', 'Haettenschweiler', 'Arial Narrow Bold', 'Arial Narrow', sans-serif"
    fontSize: "calc(100cqi / var(--w))"
    fontWeight: 400
    lineHeight: 0.859
    letterSpacing: "0em"
  numeral:
    fontFamily: "'Anton', 'Haettenschweiler', 'Arial Narrow Bold', 'Arial Narrow', sans-serif"
    fontSize: "clamp(4.5rem, 2rem + 8vw, 10rem)"
    fontWeight: 400
    lineHeight: 0.8
  price:
    fontFamily: "'Anton', 'Haettenschweiler', 'Arial Narrow Bold', 'Arial Narrow', sans-serif"
    fontSize: "clamp(2rem, 1.2rem + 3vw, 3.75rem)"
    fontWeight: 400
    lineHeight: 0.95
  go:
    fontFamily: "'Anton', 'Haettenschweiler', 'Arial Narrow Bold', 'Arial Narrow', sans-serif"
    fontSize: "clamp(1.35rem, 1.1rem + 0.9vw, 1.9rem)"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "0.01em"
  press:
    fontFamily: "'Anton', 'Haettenschweiler', 'Arial Narrow Bold', 'Arial Narrow', sans-serif"
    fontSize: "clamp(1.35rem, 1.1rem + 0.9vw, 1.75rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.01em"
  row-name:
    fontFamily: "'Anton', 'Haettenschweiler', 'Arial Narrow Bold', 'Arial Narrow', sans-serif"
    fontSize: "clamp(1.3rem, 1.05rem + 0.9vw, 1.75rem)"
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: "0.005em"
  tab-name:
    fontFamily: "'Anton', 'Haettenschweiler', 'Arial Narrow Bold', 'Arial Narrow', sans-serif"
    fontSize: "clamp(1.15rem, 0.8rem + 0.9vw, 1.6rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.005em"
  corner-label:
    fontFamily: "'Anton', 'Haettenschweiler', 'Arial Narrow Bold', 'Arial Narrow', sans-serif"
    fontSize: "1.15rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.02em"
  lead:
    fontFamily: "'Epilogue Variable', 'Helvetica Neue', Helvetica, Arial, sans-serif"
    fontSize: "clamp(1.2rem, 1.05rem + 0.7vw, 1.6rem)"
    fontWeight: 600
    lineHeight: 1.26
    letterSpacing: "-0.012em"
  say:
    fontFamily: "'Epilogue Variable', 'Helvetica Neue', Helvetica, Arial, sans-serif"
    fontSize: "clamp(1.35rem, 0.3rem + 2.3vw, 2.6rem)"
    fontWeight: 600
    lineHeight: 1.16
    letterSpacing: "-0.012em"
  statement:
    fontFamily: "'Epilogue Variable', 'Helvetica Neue', Helvetica, Arial, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.36
  body:
    fontFamily: "'Epilogue Variable', 'Helvetica Neue', Helvetica, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 500
    lineHeight: 1.45
  small:
    fontFamily: "'Epilogue Variable', 'Helvetica Neue', Helvetica, Arial, sans-serif"
    fontSize: "0.9375rem"
    lineHeight: 1.45
  top-line:
    fontFamily: "'Epilogue Variable', 'Helvetica Neue', Helvetica, Arial, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 700
    lineHeight: 1.2
  credit:
    fontFamily: "'Epilogue Variable', 'Helvetica Neue', Helvetica, Arial, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "0.05em"
rounded:
  none: "0px"
spacing:
  edge: "clamp(1rem, 3.2vw, 3rem)"
  gut: "clamp(0.75rem, 1.6vw, 1.5rem)"
  corner-w: "4.75rem"
  corner-h: "2.75rem"
  clear: "calc(2.75rem + 0.375rem + 0.75vw)"
  top-line: "3.75rem"
  hold: "28svh"
  tab: "10.5rem"
  rule: "0.14em"
  perforation: "0.16rem"
  focus: "0.2rem"
components:
  sheet-orange:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.black}"
    rounded: "{rounded.none}"
    padding: "{spacing.edge}"
  sheet-aqua:
    backgroundColor: "{colors.aqua}"
    textColor: "{colors.black}"
    rounded: "{rounded.none}"
    padding: "{spacing.edge}"
  sheet-white:
    backgroundColor: "{colors.white}"
    textColor: "{colors.black}"
    rounded: "{rounded.none}"
    padding: "{spacing.edge}"
  sheet-black:
    backgroundColor: "{colors.black}"
    textColor: "{colors.white}"
    rounded: "{rounded.none}"
    padding: "{spacing.edge}"
  sheet-teal:
    backgroundColor: "{colors.teal}"
    textColor: "{colors.black-on-teal}"
    rounded: "{rounded.none}"
    padding: "{spacing.edge}"
  fitted-stack-on-teal:
    backgroundColor: "{colors.teal}"
    textColor: "{colors.white}"
    typography: "{typography.display}"
  press:
    backgroundColor: "{colors.black}"
    textColor: "{colors.orange}"
    typography: "{typography.press}"
    rounded: "{rounded.none}"
    padding: "0.55em 1em 0.5em"
    height: "3.25rem"
  press-hover:
    backgroundColor: "{colors.white}"
    textColor: "{colors.black}"
  press-hover-on-white-or-black:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.black}"
  press-small:
    rounded: "{rounded.none}"
    height: "2.75rem"
  index-label:
    backgroundColor: "{colors.black}"
    textColor: "{colors.orange}"
    typography: "{typography.corner-label}"
    rounded: "{rounded.none}"
    width: "{spacing.corner-w}"
    height: "{spacing.corner-h}"
  index-label-hover:
    backgroundColor: "{colors.white}"
    textColor: "{colors.black}"
  index-close:
    backgroundColor: "{colors.white}"
    textColor: "{colors.black}"
    typography: "{typography.corner-label}"
    rounded: "{rounded.none}"
    width: "{spacing.corner-w}"
    height: "{spacing.corner-h}"
  index-close-hover:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.black}"
  tab:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.black}"
    typography: "{typography.tab-name}"
    rounded: "{rounded.none}"
    padding: "0.9rem 0.75rem 1.1rem"
    height: "{spacing.tab}"
  tab-hover:
    backgroundColor: "{colors.black}"
    textColor: "{colors.orange}"
  slip:
    backgroundColor: "{colors.white}"
    textColor: "{colors.black}"
    rounded: "{rounded.none}"
    padding: "0.7rem 0.9rem 0.6rem"
    height: "4rem"
  slip-hover:
    backgroundColor: "{colors.aqua}"
    textColor: "{colors.black}"
  slip-checked:
    backgroundColor: "{colors.black}"
    textColor: "{colors.white}"
  field:
    backgroundColor: "{colors.white}"
    textColor: "{colors.black}"
    rounded: "{rounded.none}"
    padding: "0.7rem 0.9rem"
    height: "3.1rem"
  poster-teal:
    backgroundColor: "{colors.teal}"
    textColor: "{colors.black-on-teal}"
    rounded: "{rounded.none}"
  poster-orange:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.black}"
    rounded: "{rounded.none}"
  poster-aqua:
    backgroundColor: "{colors.aqua}"
    textColor: "{colors.black}"
    rounded: "{rounded.none}"
---

# Design System: Think Things

## Overview

**Creative North Star: "The Poster Wall"**

The studio makes posters, roll-ups and covers for a living, so this version of its site is a wall of them. A page is a run of sheets, one idea to a sheet, each printed edge to edge in one ink of the brand: orange, teal, aqua, white or black. The message of a sheet is a stack of Anton capitals in which every line is scaled to fill the same measure, and the stack is sized to the box the sheet has left for it. Everything else is small print in Epilogue, set flush left on twelve columns like the credit lines of a poster.

Nothing on the wall is boxed, rounded, shaded or tinted. Structure is the sheet, the stack and the column. A photograph of the work is printed into its sheet as a duotone in that sheet's ink and comes back in full colour when it is pointed at, focused, or read on a touch screen; on a case page the plates hang in full colour in the A proportion. Controls are printed matter: a link is small print with a thick rule under it, the way on is a line of Anton with an arrow, a button is a block of ink, and the way into a brief is a strip of upright tabs to tear off the bottom edge of a sheet.

Movement is paper and ink. Paper moves: scrolling pastes each sheet over the one before it, the index drops over the page as one more sheet, and a new page is pasted up over the old one, all flat and square on one curve (cubic-bezier(0.16, 0.84, 0.24, 1)). Ink does not move: hover, focus and pressed states change at once, with no transition. Under reduced motion, and without scripts, the sheets simply follow one another down the page.

**Key Characteristics:**
- Full-bleed sheets in one ink each (orange, teal, aqua, white, black), never two alike in a row.
- Headlines are fitted stacks of uppercase Anton: every line fills the measure, sized from Anton's own glyph widths worked out at build time.
- Small print in Epilogue 500 to 800 on a twelve-column sheet; small text on teal is pure black, white on teal only at poster size.
- Photographs print as duotones in the sheet's ink and return to full colour on hover, focus and, on touch, while they stand in the middle of the window.
- Scrolling pastes each sheet over the last, after a hold; a sheet with a form on it is never covered.
- Every sheet carries an "INDEX" label in its top right corner that drops a full-screen index over the page.
- Flat and square: no radius, no blur, no gradient; the only line drawn is the dashed perforation of the tear-off tabs.

## Colors

Five inks, each able to be a whole sheet. Colour here is the paper, not an accent on it: a sheet sets its ground and the ink of its type, and everything printed on it takes its colours from the sheet.

### Primary
- **Poster Orange** (`orange`): the front sheet of the home and studio pages, the closing "Start a brief" sheet of every page, the sheet of a brand client. On black sheets it is the accent: step numerals, the email address in the imprint, "Start a brief" in the index. It is also the hover ground of a button on a white or black sheet. Type on it is black (7.07:1).

### Secondary
- **Sheet Teal** (`teal`): the sheets for policy clients, the EU project kit front, the brief. The one dark-mid ink: its fitted type is white, its small print is pure black (see The Black On Teal Rule). Also the mount behind a plate hung on a black sheet, and the numerals of "What happens next" on white.
- **Sheet Aqua** (`aqua`): the fronts of work, report design and 404, the price list, the default ink a photograph is printed in on a white sheet, the hover ground of a choice in the brief, the current page in the index and the headline of the accessible PDF sheet on black. Type on it is black (11.26:1).

### Neutral
- **Press Black** (`black`): the ink of all type on orange, aqua and white; a sheet in its own right (the imprint, the index, every second wall of a case); the ground of a button and of the corner label.
- **Paper White** (`white`): a sheet, the ink of type on black, the fitted type on teal, the ground of form fields and choices on any sheet, the hover ground of buttons on coloured sheets.
- **Black On Teal** (`black-on-teal`): pure black, used for one thing: small print, links, buttons and focus rings on teal, where Press Black falls just short.

### Contrast pairs
Measured from the token values. Small text needs 4.5:1; large type and non-text need 3:1.

| Ground | Ink | Ratio | Use |
|---|---|---|---|
| orange | black | 7.07:1 | all type |
| aqua | black | 11.26:1 | all type |
| white | black | 19.68:1 | all type |
| black | white | 19.68:1 | all type |
| black | orange | 7.07:1 | accent type, any size |
| black | aqua | 11.26:1 | accent type, any size |
| teal | black-on-teal | 4.75:1 | small print on teal |
| teal | black | 4.46:1 | large type only (brand names in the bill of clients) |
| teal | white | 4.42:1 | fitted stacks only |
| white | teal | 4.42:1 | large numerals only |
| white | orange | 2.79:1 | never type; hover grounds carry black type |
| white | aqua | 1.75:1 | never type; a duotone plate and a hover ground |

### Named Rules
**The One Ink Rule.** A sheet is one ground and one ink for its type, set by five classes: orange, aqua and white take black; black takes white; teal takes pure black for small print and white for fitted type. No sheet is followed by a sheet of the same ink, on any page, including the closing sheet (orange) and the imprint (black) that end every page. A new sheet picks from the five; there is no sixth ground, no tint and no gradient.

**The Black On Teal Rule.** Small text on teal is pure black (4.75:1). The studio's black is 4.46:1 there and white is 4.42:1, so neither sets small print. White on teal is for fitted stacks only. Type that stands on a block of ink on a teal sheet (a button, the corner label, a hovered link, a current tab) is white on pure black, never teal on black. A poster printed in teal on another sheet follows the same rule.

**The Overprint Rule.** State is shown by ink and ground changing places, at once. A hovered text link takes the sheet's ink as its ground and the sheet's ground as its colour, spread 0.18em beyond its box. A button and the corner label are already a block of ink, so pointed at they turn to white paper with black type; on a white or black sheet, where that would vanish or do nothing, they turn orange with black type. A poster pointed at is overprinted in the ink of the wall it hangs on.

**The Duotone Rule.** A photograph printed into a sheet is grey values multiplied into the sheet's plate colour (grayscale(1) contrast(1.12) brightness(1.06), mix-blend-mode multiply; on teal, contrast(1.05) brightness(1.3) so it does not sink). The plate is the sheet's own ground, except white sheets print in aqua and black sheets in orange, and a sheet may name another plate when a picture would be lost in its ink. It returns to full colour on hover, when it has keyboard focus (on a sheet that is not a wall of tiles, when anything on its sheet but the corner label has it), and, where nothing can point, while it stands in the middle band of the window. Plates hung on a case page are never duotoned.

## Typography

**Display Font:** Anton (with Haettenschweiler, Arial Narrow Bold, Arial Narrow, sans-serif)
**Body Font:** Epilogue Variable (with Helvetica Neue, Helvetica, Arial, sans-serif)

**Character:** Anton shouts and Epilogue credits. Anton is always capitals, always 400, either fitted to a measure at poster scale or set as a line of signage (a way on, a price, the name of a row). Epilogue is the small print: medium to extra bold, never light, flush left in narrow columns.

### Hierarchy
- **Fitted stack** (`display`, Anton 400, line box 0.859em, tracking 0, kerning and ligatures off): every h1 and h2, client names on posters and told cases, the bill of clients, the destinations of the index, the line in the imprint. It has no fixed size: each line is 100cqi divided by its own ink width in em, lines are 2% of the stack's width apart, and the stack is sized by its box in one of three ways (see The Fitted Stack Rule).
- **Numeral** (`numeral`, Anton, line-height 0.8): the numbers of steps; where a row of steps takes the height a sheet has left they grow to fill it.
- **Price** (`price`, Anton, 0.95): a price set large on an offer sheet, always on one line: at its own size where its column is wide enough, and measured to the column where it is not. The price list on the home page sets name and price on one line at clamp(1.9rem, 1.1rem + 2.6vw, 3.6rem).
- **Way on** (`go`, Anton, 1.1, 0.01em): a link that leads on, with a 0.12em rule and the arrow.
- **Button** (`press`, Anton, 1, 0.01em): the label of a block-of-ink button; 1.15rem when small.
- **Row name** (`row-name`, Anton, 1.02, 0.005em): the name of a specification row or a step. Other Anton labels use the same line (0.95 to 1.02, 0.005em) at sizes local to their sheet.
- **Tab** (`tab-name`, Anton, 1): the name on a tear-off tab, upright; 1.35rem when the tabs lie down below 900px.
- **Corner label** (`corner-label`, Anton, 0.02em): "INDEX" and "CLOSE".
- **Lead** (`lead`, Epilogue 600, 1.26, -0.012em): the one paragraph beside a headline.
- **Say** (`say`, Epilogue 600, 1.16, -0.012em): the lead set at the scale of the sheet, from 900px, where it stands under a headline with a list or a price beside it: what a flagship report includes, and the three package sheets.
- **Statement** (`statement`, Epilogue 600, 1.36): the lead of a told case and the text of a numbered step.
- **Body** (`body`, Epilogue 500, 1.45): running text. Prose is held to 62ch.
- **Small** (`small`, 1.45): the second line of a row, facts, the imprint, notes under a button.
- **Top line** (`top-line`, Epilogue 700): the line of links across the top of a page's first sheet.
- **Credit** (`credit`, Epilogue 700, 0.05em, uppercase): who, what, for whom, under a name or a photograph; the label of a fact (800) and of a form field.

### Named Rules
**The Fitted Stack Rule.** A headline is not given a size; it is given a box. Each line is cut by hand or by the build to lines of even width, and each fills the full measure of the stack, flush to both margins. The stack then takes one of three sizes: the full width of its column; the width at which its height fits a stated allowance (`--avail`, for stacks that share a sheet with other things); or whatever height its grid row has left, measured by the browser, never below a stated share of the measure (62% by default), at which point the sheet grows instead. Below 900px a stack simply takes the measure, and a stack may carry a second cut of more, shorter lines for sheets under 600px so the type keeps poster scale.

**The Measured Anton Rule.** Fitting depends on Anton's real widths. Line widths, left bearings and the room for accents and tails come from a table of Anton's glyphs computed at build time, so Anton is loaded with `font-display: block` and preloaded, kerning and ligatures are off in fitted type, and each line is clipped to its own ink so its oversized line box does not take its neighbours' clicks. A character missing from the table is measured as an N. No fitted stack is ever set in a fallback face by design, and no other face is ever fitted.

**The Capitals Rule.** Anton is always uppercase and never tracked beyond 0.02em. Epilogue is sentence case, except the credit line, which is the one tracked uppercase style (0.05em at 0.8125rem) and stays small print: it follows a name or labels a fact or a field.

## Layout

A sheet is a twelve-column grid (column gap `gut`) inside one margin (`edge`) on every side, with no container: the sheet is the full width of the window and its ground bleeds off every edge.

- **Sheet height.** From 900px up a sheet is at least the height of the window but never taller than a landscape sheet of 16 to 10 (min(100svh, 62.5vw)), so in a tall window the next sheet shows beneath it. A sheet with more on it is as long as it needs. Below 900px a sheet is as long as what is printed on it.
- **The usual poster.** Headline across the top in the row that stretches, small print along the foot: lead in columns 1 to 5, body from column 7. Variants put a photograph bleeding off one side (7 columns) with the text standing at the foot of the other 5, alternating sides down a page.
- **The front sheet.** The top line (logo left, five links and "Start a brief" right, `top-line` tall), then the h1 stack in columns 1 to 8 (1 to 7 with a photograph), the deck and a printed photograph to its right running off the corner, and an optional foot: the tabs on the home page, the facts of a case, the four categories on the work index.
- **Walls of tiles.** A sheet may be cut into smaller sheets in the A proportion with no margin and no gap, some carrying type and some a poster or a plate: walls of posters are four across (two below 900px), walls of a case's plates two across (one below 900px). The tile of words at its head fills what the posters leave of the first row, so every row is full.
- **The corner.** The top right corner of every sheet (`corner-w` by `corner-h`) belongs to its index label. A sheet without the top line starts printing below it (`clear`); a photograph that is a link gives up that corner by a clip so the label is never over a link.
- **Narrow sheets.** Below 900px everything takes all twelve columns in reading order, photographs go to 4:3 or 3:2 across the full width, the tabs lie down one under another, and steps become a numeral beside its text. Below 860px the top line keeps only the logo and "Start a brief"; the rest is behind the index label. Smaller steps exist at 599px, 559px, 479px and 359px for single components.
- **Print.** Nothing sticks, labels are hidden, sheets avoid breaking across pages.

### Named Rules
**The Paste Rule.** With scripts on and motion allowed, each sheet is sticky at the top of the window and the next slides over it. A sheet taller than the window scrolls to its own end first (its measured height sets the offset), and every sheet is given a hold of 28svh on its own before the next begins to cover it, so what stands at its foot can be read and pressed. The last sheet has no hold. A sheet with a form on it is loose: it is never covered and leaves the window the ordinary way. Focus moving into a covered sheet, and a link to a part of the page, scroll to where that sheet is the one on top.

**The Clear Corner Rule.** Nothing is printed, and nothing can be pressed, under the index label. The sheet's top margin, a wall's first tile and a linked photograph's clip all make room for it; the top line stops short of it below 860px.

**The Fallback Rule.** Pasting and the index are added by the script and need it. Without scripts, and under reduced motion, sheets follow one another in the ordinary flow; without scripts there are no corner labels and the top line shows all its links, wrapping under the logo on a narrow screen. Nothing is hidden waiting for a script.

## Elevation & Depth

Flat. There is no blur, no drop shadow, no gradient and no translucency anywhere. Depth is only ever one opaque sheet covering another: the next sheet over the last, the index (fixed, z-index 50) over the page, the corner label on its sheet. `box-shadow` appears in the source only with zero blur, as ink: the spread that widens a hovered link by 0.18em, the inner ring of a focused corner label, the rule under a category link, and the 0.4rem bar of black under a field that needs fixing.

### Named Rules
**The Paper And Ink Rule.** Paper moves; ink does not. Three things move, all by translation on `cubic-bezier(0.16, 0.84, 0.24, 1)`, flat and square with no fade, tilt or scale: a sheet pasted over another by scrolling, the index dropping from above the window (0.36s), and a new page pasted up from below over the old one (0.42s, a cross-document view transition; the old page does not animate). Two small displacements are instant: a pressed button drops 2px and a hovered tab hangs 0.4rem lower. Every colour change is immediate. Under reduced motion the index appears and leaves at once, the page transition is off and nothing sticks.

## Shapes

Square-cut paper. Every corner is 0: sheets, buttons, labels, fields, choices, photographs. Nothing has a border or an outline at rest. The one drawn line is the perforation of the tear-off strip: a 0.16rem dashed line in the sheet's ink across the top of the strip and between tabs. The one recurring proportion is the A sheet, 1 to 1.4142: posters are upright A sheets, hung plates are landscape A sheets (upright for a tall picture), and a picture that would lose more than 13% to the crop is mounted whole on the sheet's mount colour. The corner notch cut from a linked photograph is a rectangle, the size of the label.

Rules under links are thick and square: 0.14em under small print (0.3em under the current page in the top line), 0.12em under a way on. Focus is a 0.2rem solid outline in the sheet's ink, 0.2rem off the element; on blocks of ink it is drawn inside with a second ring in the ground, and on a poster as a white ring with a black inner ring so it shows on any picture. The single icon is an arrow: one square-capped stroke of 2.6 on a 20-unit grid, sized 0.95em, drawn to sit on Anton's cap height.

### Named Rules
**The Square Cut Rule.** Radius is 0 and nothing is boxed. A new element is a block of flat ink, a piece of white paper, or type on the sheet. The dashed perforation belongs to things that tear off and to nothing else.

## Components

Printed matter. Each control looks like something a printer could make: a rule, a block of ink, a slip of paper, a tab.

### Buttons
- **Shape:** a square block of ink, at least 3.25rem tall (2.75rem small), no border.
- **Primary:** the sheet's ink as ground, the sheet's ground as type (white type on teal), Anton capitals, usually with the arrow. Used for "Write the email", "Send us a PDF", "See the whole portfolio"; small for "Copy the brief".
- **Hover / Focus:** white paper with black type; orange with black type on white and black sheets. Active drops 2px. Focus is the 0.2rem outline in the sheet's ink.

### Links
- **Text link:** inherits the colour of its text, with a 0.14em rule 0.22em below that does not skip descenders. Hover overprints it (ink ground, ground-coloured type, 0.18em spread, rule gone); active swaps back. A link standing alone in small print gets 0.3rem of padding above and below.
- **Way on:** Anton capitals with a 0.12em rule and the arrow ("Read the case", "The whole portfolio"). Same overprint on hover.
- **Bare link:** a link that carries a photograph or a poster takes no overprint.

### Top line and navigation
The bubble logo unaltered at the left (7rem to 8.75rem wide, 5.75rem under 360px), the five links (Work, Report design, EU project kit, How we work, Studio) and "Start a brief" at the right in Epilogue 700, all in the sheet's ink with the link rule; the current page has a 0.3em rule. It is part of a page's first sheet and scrolls away with it. Below 860px the links are replaced by the corner label; without scripts they wrap under the logo. A skip link, white on black, lands on the first sheet.

### Index label and index (signature)
The script hangs a label reading "INDEX" in the top right corner of every sheet: a block of the sheet's ink, `corner-w` by `corner-h`, flush with the paper's corner, moving with its sheet. Only the first is in the tab order; the rest repeat it for the eye and the hand, and keep their name because focus returns to them. From 860px, where the top line shows its links, the first sheet's label is not shown. Pressing a label drops the index: a black sheet fixed over the whole window, a modal dialog with the wall behind it held still. The four destinations and "Start a brief" are one fitted stack of links in the left eight columns (white, the current page aqua, "Start a brief" orange; hover overprints in white or orange; focus is a 0.25rem orange outline), with the front page, the email address, the cities and the social links as small print at the lower right. "CLOSE" stands in white where the label stood. Focus is kept on the sheet, Escape closes it, and focus returns to the label that opened it.

### Tear-off tabs (signature)
Along the bottom edge of the home page's front sheet and of every closing sheet, bleeding off three sides: "TAKE ONE" in Anton in the first two columns, then six upright tabs, one per package plus "not sure yet", each `tab` tall with its name in Anton and its price in Epilogue 700 at 0.8125rem, reading from the bottom edge up. A dashed perforation runs above the strip and between tabs. A hovered tab is printed solid in the sheet's ink and hangs 0.4rem lower; the tab for the package a page has been about is already inked. Each leads to the brief with that need chosen. Below 900px the tabs lie down as rows at least 3rem tall, name left and price right, and a hovered row moves 0.4rem right.

### Printed photograph, poster and plate
- **Print:** see The Duotone Rule. Fills its box by cover; usually bleeds off an edge of its sheet.
- **Poster:** a case as a small sheet in the A proportion on a wall: its photograph printed in teal, orange or aqua in turn, the client's name as a fitted stack beneath, and the kind of work as a credit line. Hover and focus return the photograph to colour and overprint the poster in the wall's ink.
- **Told case:** one sheet for one client: the photograph over seven columns bleeding off one side, and at the foot of the other five the name as a fitted stack, the credit, a statement, two or three facts and the way on. Sides alternate.
- **Hung plate:** a figure in full colour in the A proportion on a wall of a case page, on the mount colour (aqua on white, teal on black).

### Facts, rows and steps
- **Facts:** label over value in columns at least 9.5rem wide: the label a credit at 800, the value small.
- **Rows:** a specification as name and meaning side by side (5 and 7 parts), the name in Anton; stacked below 560px. On a list sheet the names share one column as wide as the longest.
- **Package sheet:** one sheet for one package: its name as a fitted stack that takes the height the foot leaves, in the left eight columns (six when the name is short), what the package holds as rows in the column that is left, and at the foot what it is for, said at sheet scale, with the price and the way on in the last four columns.
- **Steps:** an ordered list in equal columns: an Anton numeral in the sheet's accent (the ink; orange on black; teal on the white "What happens next" sheet), then a name or a statement. From 900px a row of steps can take the height the sheet has left, the numerals growing to fill it.

### Where we come in (stages)
How the studio works, printed on an aqua sheet: on the home page straight after the front sheet, and again on How we work. Six numbered steps in equal columns (the numeral in Anton at the `price` step in the sheet's accent, the name in Anton, what it means in small print on the page), and under them two bands with a credit-line label at the left: a piece of white paper under Design for a production supplier, a block of black across all six for Think Things, carrying "From the objective to the next piece" in the ground's aqua. Nothing is ruled or boxed: the bands stand under the columns they cover. Under 720px the steps are a list and the bands run along a strip of the six numbers. On the home sheet, THINK FIRST. / THEN THINGS. is a fitted stack in the left seven columns, the summary and a "See how we work" button stand in the last five, and the stages run along the foot.

The How we work page is a run of posters: an orange front sheet cut THINK / FIRST. / THEN / THINGS. with the lead beside it; a white sheet of the three requests and the questions we ask back (credit labels, the request in Anton, the question at lead size 700); the aqua stages sheet; a black sheet of what changes for the team (aqua stack, four orange Anton names at the foot); a teal sheet on who does the thinking (the clients who stay as Anton links with their years in credit lines, the cases in small print); then the closing sheet.

### Inputs / Fields (the brief)
- **Sheet:** teal, loose (never pasted over), the "Start a brief" stack and lead in columns 1 to 4, the form from column 6.
- **Choices:** the need is a grid of slips of white paper two across (one under 480px), each at least 4rem tall with the package in Anton at 1.3rem and its price beneath. Hover turns the slip aqua; the chosen slip is printed solid black with white type.
- **Fields:** white paper, no border, at least 3.1rem tall, Epilogue 600 in black, a credit label above with "optional" in sentence case. The select carries the square-stroke chevron.
- **Focus:** the 0.2rem black outline 0.2rem off; on the chosen slip it is white, drawn inside.
- **Error:** in ink, not colour: a 0.4rem bar of black under the field and a message in Epilogue 800 beneath it.
- **Result:** the written brief on a white sheet in small print, with the small button to copy it. The form writes an email in the visitor's own mail app; nothing is stored.

### Closing sheet and imprint
Every page but the home page, start and 404 ends with an orange closing sheet: "START A BRIEF" fitted in eight columns, a lead and the email address beside it, and the tabs along its foot. Every page ends on the black imprint: the line "We think, design and think again until everything fits." as a fitted stack, the email address in orange Anton, the links, the cities and the social links as small print, and a credit paragraph.

## Do's and Don'ts

### Do:
- **Do** give every idea its own sheet in one of the five inks, and check the sheet before and after it: never two alike in a row.
- **Do** set every headline as a fitted stack through the FitStack component, and choose how it is sized: full measure, capped by `--avail`, or filling the row the sheet has left.
- **Do** set small print on teal in pure black and keep white on teal for fitted stacks.
- **Do** take colours from the sheet's own variables (ground, ink, loud, plate, mount, accent, over) so a component works on any of the five sheets.
- **Do** print a photograph into its sheet as a duotone in the sheet's plate, and let hover, focus and the touch reading band return it to colour; hang case plates in full colour in the A proportion.
- **Do** show state by overprinting, at once: ink and ground change places; a block of ink turns to white paper, or to orange on white and black sheets.
- **Do** keep the top right corner of every sheet clear for the index label, and cut the notch from any linked photograph that reaches it.
- **Do** mark a sheet that carries a form as loose so it is never pasted over.
- **Do** keep every sheet readable in ordinary flow: pasting, the corner labels and the touch colour are added by the script, and reduced motion turns pasting, the index drop and the page transition off.
- **Do** keep the bubble logo as supplied, in the top line of the first sheet.

### Don't:
- **Don't** add a sixth ground, a tint, a gradient or a translucent layer; a sheet is one flat ink.
- **Don't** set white or the studio's black as small text on teal, or teal type on black; white on teal is 4.42:1 and black on teal 4.46:1.
- **Don't** give a headline a font size, set a fitted stack in any face but Anton, or turn kerning or ligatures on in one; the fit is computed from Anton's widths.
- **Don't** set Anton in lower case or Epilogue in tracked capitals outside the credit line.
- **Don't** round a corner, draw a border or a box around content, or add a blurred or offset shadow; `box-shadow` is used only with zero blur, as ink.
- **Don't** use the dashed perforation for anything that does not tear off.
- **Don't** ease, fade, tilt or scale anything; paper moves by translation on the one curve and ink changes at once.
- **Don't** put text or a link under the corner label, or paste a sheet over a form.
- **Don't** duotone a plate on a case page, or leave a printed photograph with no way back to full colour.
- **Don't** use orange or aqua as type on white; on white they are hover grounds and plates, with black type on them.
