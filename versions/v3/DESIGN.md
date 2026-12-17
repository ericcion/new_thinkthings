---
name: Think Things
description: "The key-figures spread of a report about the studio itself: white paper, black ink, and three brand colours that are only ever a data key."
colors:
  paper: "#ffffff"
  ink: "#0b0b0b"
  ink-2: "#4b4b4b"
  ink-3: "#6b6b6b"
  grid: "#d2d2d2"
  wash: "#f1f1f1"
  teal: "#3f8287"
  aqua: "#8ecfd3"
  orange: "#f07b00"
typography:
  display:
    fontFamily: "'Epilogue Variable', 'Epilogue', system-ui, sans-serif"
    fontSize: "clamp(2.15rem, 1.15rem + 3.3vw, 3.8rem)"
    fontWeight: 800
    lineHeight: 1.03
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "'Epilogue Variable', 'Epilogue', system-ui, sans-serif"
    fontSize: "clamp(1.85rem, 1.2rem + 2.3vw, 3.1rem)"
    fontWeight: 800
    lineHeight: 1.06
    letterSpacing: "-0.03em"
  title:
    fontFamily: "'Epilogue Variable', 'Epilogue', system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 1.1rem + 0.5vw, 1.5rem)"
    fontWeight: 750
    lineHeight: 1.15
    letterSpacing: "-0.018em"
  row-name:
    fontFamily: "'Epilogue Variable', 'Epilogue', system-ui, sans-serif"
    fontSize: "1.12rem"
    fontWeight: 780
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  lead:
    fontFamily: "'Epilogue Variable', 'Epilogue', system-ui, sans-serif"
    fontSize: "clamp(1.15rem, 1.05rem + 0.45vw, 1.35rem)"
    fontWeight: 460
    lineHeight: 1.42
  body:
    fontFamily: "'Epilogue Variable', 'Epilogue', system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 420
    lineHeight: 1.55
  caption:
    fontFamily: "'Epilogue Variable', 'Epilogue', system-ui, sans-serif"
    fontSize: "0.875rem"
    lineHeight: 1.45
  axis:
    fontFamily: "'Epilogue Variable', 'Epilogue', system-ui, sans-serif"
    fontSize: "0.8rem"
    lineHeight: 1
    fontFeature: "'tnum'"
  button:
    fontFamily: "'Epilogue Variable', 'Epilogue', system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.005em"
  nav:
    fontFamily: "'Epilogue Variable', 'Epilogue', system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 650
  chip:
    fontFamily: "'Epilogue Variable', 'Epilogue', system-ui, sans-serif"
    fontSize: "0.92rem"
    fontWeight: 620
    lineHeight: 1.1
  numeral-xl:
    fontFamily: "'Anton', 'Epilogue Variable', sans-serif"
    fontSize: "clamp(4.75rem, 2rem + 8.6vw, 9.6rem)"
    fontWeight: 400
    lineHeight: 0.84
    letterSpacing: "0.005em"
  numeral-l:
    fontFamily: "'Anton', 'Epilogue Variable', sans-serif"
    fontSize: "clamp(3.25rem, 2rem + 4vw, 5.5rem)"
    fontWeight: 400
    lineHeight: 0.9
    letterSpacing: "0.005em"
  numeral-m:
    fontFamily: "'Anton', 'Epilogue Variable', sans-serif"
    fontSize: "clamp(1.7rem, 1.4rem + 1vw, 2.35rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.005em"
  unit:
    fontFamily: "'Anton', 'Epilogue Variable', sans-serif"
    fontSize: "0.95rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.03em"
  unit-on-fill:
    fontFamily: "'Anton', 'Epilogue Variable', sans-serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.03em"
rounded:
  none: "0px"
  round: "50%"
spacing:
  margin: "clamp(1.25rem, 4.5vw, 4rem)"
  gap: "clamp(1rem, 2vw, 1.75rem)"
  section: "clamp(4.5rem, 9vw, 8.5rem)"
  wrap: "84rem"
  label-w: "clamp(11rem, 19vw, 16rem)"
  line: "1.5px"
  hairline: "1px"
  bar-h: "clamp(2.25rem, 1.6rem + 1.5vw, 3rem)"
  unit-mark: "clamp(2.6rem, 1.9rem + 2vw, 3.6rem)"
  unit-gap: "5px"
  swatch: "0.8em"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "0.7rem 1.15rem 0.65rem"
    height: "3rem"
  button-primary-hover:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  button-line:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "0.7rem 1.15rem 0.65rem"
    height: "3rem"
  button-line-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  button-small:
    padding: "0.5rem 0.85rem 0.45rem"
    height: "2.5rem"
  key-chip:
    textColor: "{colors.ink}"
    typography: "{typography.chip}"
    rounded: "{rounded.none}"
    padding: "0.3rem 0.6rem 0.25rem"
    height: "2.25rem"
  key-chip-hover:
    backgroundColor: "{colors.wash}"
  key-chip-pressed:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  swatch:
    rounded: "{rounded.none}"
    size: "{spacing.swatch}"
  mark-policy:
    backgroundColor: "{colors.teal}"
    textColor: "{colors.paper}"
    typography: "{typography.unit-on-fill}"
    rounded: "{rounded.none}"
  mark-eu:
    backgroundColor: "{colors.aqua}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
  mark-brand:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
  mark-local:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
  mark-put-out:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-3}"
  price-bar:
    rounded: "{rounded.none}"
    height: "{spacing.bar-h}"
  unit-square:
    rounded: "{rounded.none}"
    size: "{spacing.unit-mark}"
  flow-node:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.round}"
    size: "3.25rem"
  reading-flag:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.axis}"
    rounded: "{rounded.none}"
    padding: "0.2rem 0.45rem 0.15rem"
  row-read:
    backgroundColor: "{colors.wash}"
  field:
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.55rem 0 0.5rem"
  choice:
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.55rem 0.75rem 0.5rem 0.6rem"
    height: "3.25rem"
  choice-checked:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
---

# Design System: Think Things

## Overview

**Creative North Star: "The Key Figures"**

The studio's trade is making dense figures clear, so this version does it to the studio itself. The site reads as the facts-and-figures spread of a printed report about Think Things: white paper, black ink, a heavy sentence-case heading, then numbers drawn at scale. The price list is a bar chart on one euro axis. The portfolio is a unit chart of numbered squares. Long client relationships are a timeline, a process is a flow of numbered stations, the scope of a package is a row of drawn pictograms, and a case is a fact sheet with numbered plates. Every number is counted at build time from the shared price list and portfolio; none is typed in.

Colour is never decoration here. The three brand colours and ink are a key of four series, declared in a bar that stays at the top of the page, and each means one thing on every page. Because two of the colours are too light to stand on white by themselves, every mark carries a fine ink outline, a text label, and a list or table that says the same thing. The page holds no cards, no shadows and no tinted panels: structure comes from axes, hairline gridlines, ruled rows and white space. Controls are ink: a black rectangle for the action, links written as annotations with a leader line.

Movement is plotted, not animated. A figure draws itself once as it enters the view (axis, then marks growing from the axis, then labels) on one ease-out curve (cubic-bezier(0.16, 1, 0.3, 1)), and never again. Nothing counts up, bounces or loops. Readings on hover and focus appear at once. Under reduced motion, without scripts, or if the script is late by 2.5 seconds, every figure is simply there.

**Key Characteristics:**
- White paper and near-black ink; the only tints are two greys for rules and for the row being read.
- Teal, aqua, orange and ink are a data key of four series, the same on every page, and nothing else.
- Every mark has a 1.5px ink outline, a text label and a list or table equivalent.
- Headings in heavy sentence-case Epilogue; Anton only for numerals, their units and a few chart labels.
- Everything is a figure with a numbered caption underneath; photographs are numbered plates.
- A pressable key lights one series on every figure and filters the portfolio; marks can be read off on hover and focus.
- Flat and square: no shadows, no cards, no radius except the circle used as a mark.

## Colors

Paper and ink carry the whole interface; the three brand colours are held back for data, and each is always the same series.

### Primary
- **Ink** (`ink`): text, outlines, axes, the zero line, buttons, pressed states, focus rings, selection. Also a series in its own right: identities and handmade work.

### Secondary
- **Report Teal** (`teal`): the series "Energy, climate and housing", and every package made for that sector (flagship report, template system, accessible PDF, retainer). The only data colour that takes white text, and only at display size.
- **Consortium Aqua** (`aqua`): the series "EU-funded projects" and the EU project kit. Takes ink text.
- **Campaign Orange** (`orange`): the series "Brands and campaigns" and the brand clients. Takes ink text.

### Neutral
- **Paper** (`paper`): the ground of every page, the fill of a series the key has put out, the gaps in a hatch, and the patch behind words that sit over gridlines.
- **Second Ink** (`ink-2`): secondary text: captions, axis ticks, "for whom" lines, sources (8.7:1 on paper).
- **Put-out Ink** (`ink-3`): the text of a series the key has put out (5.3:1 on paper). Used for that state only.
- **Grid Grey** (`grid`): gridlines and the hairline between rows of a table or list. Never text.
- **Reading Wash** (`wash`): the ground of the row being pointed at or focused, of a hovered key entry or field, and of an image while it loads.

### Named Rules
**The Key Rule.** Teal, aqua and orange are data colours and nothing else. Teal is energy, climate and housing; aqua is EU-funded projects; orange is brands and campaigns; ink is identities and handmade. A colour never appears on a button, a heading, a background or an ornament, and never stands for a second meaning. A mark takes its fill from its series and the colour of the text set on it from the same series.

**The Outline Rule.** No meaning is carried by colour alone. Every mark, swatch and pictogram has a 1.5px ink outline, so aqua (1.75:1 on paper) and orange (2.8:1) still hold 3:1 by their edge; every mark has its name beside it; and every chart is also an ordered list, a table or a row of links that reads the same without the drawing.

**The Teal Text Rule.** No text under 24px on teal. White on teal is 4.4:1 and ink on teal is 4.5:1, so only large text holds there: numerals, and units set at 1.5rem (24px) in Anton. A word that would be smaller goes beside the mark, on paper, in ink. A review enforced this; it applies to any filled mark that might take the teal series.

**The Put-out Rule.** When a key entry is pressed, every other series keeps its outline and gives up its fill: the mark turns paper, its labels turn Put-out Ink, and the portfolio hides the groups that are not lit. The squares in the key itself never dim; they are the reference.

**The Hatch Rule.** A price that repeats (per document, per month) is drawn in its series colour hatched at 45 degrees against paper, so it never reads as a smaller project. The hatch is a second channel, with its own legend mark and caption. In the build no hatched bar is long enough to carry its value inside; values on a hatched bar sit beside it.

## Typography

**Display Font:** Epilogue Variable (with Epilogue, system-ui, sans-serif)
**Body Font:** Epilogue Variable (same stack)
**Label/Mono Font:** Anton (with Epilogue Variable, sans-serif), for figures only

**Character:** One family does the talking and a second does the counting. Epilogue runs from a quiet 420 for text to a tight, heavy 800 for headings in sentence case. Anton, in capitals, belongs to the numbers: the numeral, its short unit, and the label a chart reads its unit from.

### Hierarchy
- **Display** (`display`, 800, line-height 1.03, -0.035em): the h1 of a page, the name of a person on the studio page, the closing "Start a brief". Sentence case, about eight of twelve columns on the home page.
- **Headline** (`headline`, 800, 1.06, -0.03em): section headings, the client name of a told case, the closing line of the footer.
- **Title** (`title`, 750 to 780, 1.15, -0.018em): h3, questions of the questionnaire, group headings, scope names.
- **Row name** (`row-name`, 780, 1.15): the label of a chart row: a package, a series, a client. Its secondary line is 0.85rem in Second Ink.
- **Lead** (`lead`, 460, 1.42): the one paragraph beside a section heading; at most 50ch.
- **Body** (`body`, 420, 1.55): running text; prose is held to 62ch, captions to 68ch.
- **Caption** (`caption`, 1.45): figure captions, sources, small print, in Second Ink with the figure number in ink at 750.
- **Axis** (`axis`, tabular numerals): tick labels, reading flags (700), plate captions.
- **Numeral XL / L / M** (`numeral-xl`, `numeral-l`, `numeral-m`; Anton 400, capitals): the key figures and group counts; counts beside lists, question numbers and prices in text; values on and beside bars.
- **Unit** (`unit`, Anton 400, capitals, 0.03em): "from", "per month", "since", "Euros per project", the word "Key". On a filled mark it is `unit-on-fill` (1.5rem), never smaller.

### Named Rules
**The Numerals Rule.** Anton is kept for figures: a numeral, the unit that belongs to it, and the label a chart takes its unit from. It never sets a heading, a button, a link or a sentence. If it is not a number or the name of what the number is measured in, it is Epilogue.

**The Sentence Case Rule.** Headings are heavy Epilogue in sentence case with tight tracking (-0.03em and tighter), balanced over their lines. Capitals come only with Anton. There are no tracked uppercase labels in Epilogue anywhere.

**The Counted Rule.** Every numeral on the site is computed from the shared data when the site is built, or is a fact the studio already publishes. A figure that cannot be counted is not drawn; the timeline says in its caption which client it leaves out and why.

## Layout

A twelve-column grid (column gap `gap`) between two margins (`margin`), in a container of at most `wrap`. Sections are separated by white space alone (`section` above each); there are no bands, no alternating grounds and no section rules.

- **Section head.** The heading takes columns 1 to 6 and one lead paragraph takes 7 to 12, aligned on their first baselines; below 1000px both take the full width.
- **Label column.** Every chart keeps the same column for its row labels (`label-w`) and plots to the right of it, so the zero lines of the price chart, the unit chart and the timeline fall on one vertical. Below 760px (620px for the timeline) the label column collapses and the label sits above its bar on a paper patch, so gridlines show only behind the bars they measure.
- **Asymmetric pairs.** Text and plate split 7/5, 6/6 or 4/8 and alternate sides down a page (told cases, people). Sticky side columns hold a group's count or a page's intro while its list scrolls.
- **Top of the page.** The header scrolls away; the key bar under it is sticky and closes with a 1.5px ink rule, which is the top axis of the page. Start a brief and 404 carry no key.
- **First viewport of the home page.** Header, key, the headline with a short deck beside it, the five key figures in one row (2, 2, 2, 2 and 4 columns), and the top of Figure 1.
- **Narrow screens.** Key figures go two to a row with the price on its own line; a flow turns to run down the page; the unit chart loses its reading panel (the squares still link); the work split becomes one bar per group on a shared scale; the key shows the first word of each name and wraps to two lines at 360px; the navigation folds behind a Menu button at 860px.

### Named Rules
**The Figure Rule.** Whatever can be said as a number is drawn as a figure, and every figure carries its caption underneath: "Figure n." in ink, what it shows, how to read it, and its source. Figures are numbered per page; photographs are plates, numbered by case ("Plate 4.2").

**The Shared Axis Rule.** Marks that are compared share one scale. All prices sit on one euro axis from zero, grouped by what one price buys (a project, a document, a month); a range is a bar with two ends on a stem from zero; "from" is an arrow past the end of the bar. A mark's length is never scaled for effect.

## Elevation & Depth

Flat. There are no shadows, no blur, no gradients for depth and no layered surfaces. The page is one sheet of paper; the only things that sit above it are the sticky key bar (opaque paper, closed by its rule), the reading guide and its ink flag, and the "Start a brief" tab that appears on a price row being read. Depth is never used to group: rows are grouped by rules and columns.

### Named Rules
**The One Sheet Rule.** Nothing casts a shadow and nothing is boxed. If two things need separating, use white space, a 1px grid-grey hairline between rows, or a 1.5px ink rule at the head of a list or the foot of the key. A filled or bordered container around content is not part of this system.

## Shapes

Square and outlined. Corners are 0 everywhere: buttons, bars, squares, fields, plates. The one curve is the circle, and it is always a mark: a client dot in the key figures, a station of a flow, the drawn radio of a choice. One line weight runs through the whole site (`line`, 1.5px): the outline of every mark, the axis, the zero line, a leader line, the stroke of a pictogram and an arrow. Gridlines and row rules are the lighter weight (`hairline`, grid grey).

Pictograms are drawn for this site on one 48-unit grid: an ink line of that single weight with mitred joins, paper shapes, and at most one flat fill that takes the colour of the series it belongs to. Arrows are two strokes, no fill. Hatching is diagonal at 45 degrees, colour against paper.

### Named Rules
**The Ink Line Rule.** Every drawn thing is outlined in ink at one weight (1.5px), and that same weight is the axis. Emphasis is a heavier line of the same ink (3px for the current page, a focus ring, a hovered link), never a colour, a glow or a fill.

## Components

Everything is ink on paper until it is data. Controls are plain and quick; the figures are where the craft goes.

### Buttons
- **Shape:** a square-cornered rectangle (0 radius) with the 1.5px ink outline, at least 3rem tall (2.5rem small).
- **Primary:** ink ground, paper text, Epilogue 700, with the two-stroke arrow. One per view: "Start a brief", "Open the questionnaire", "Write the email".
- **Hover / Focus:** ground and text swap (paper ground, ink text) in 0.12s linear; the arrow moves 0.2em right on the ease-out curve; active drops 1px. Focus is a 3px ink outline offset 3px, as on every focusable thing.
- **Line:** the reverse at rest (paper ground, ink text), for a second action such as "Copy the brief".

### Annotation links
A link in running text is ink with a 1.5px underline that thickens to 3px on hover. A link that leads on ("Read the case", "Meet the studio") is an annotation: a 1.75rem leader line, then the words at 700 and the arrow; the leader grows to 2.75rem on hover.

### The key (signature)
A sticky bar under the header: the word "Key" in Anton, then one entry per series (a 0.8em outlined swatch and the series name, Epilogue 620) and "All", then a status line at the right that says what is showing. Entries are toggle buttons (`aria-pressed`): at rest they are plain text on paper, on hover they take the wash, pressed they are an ink rectangle with paper text and a paper outline round the swatch. Pressing one sets the series for the whole site until "All" or the same entry is pressed again; the choice follows the visitor from page to page. Until the script runs the entries are a plain legend that presses nothing.

### Marks
- **Swatch:** a 0.8em outlined square of the series colour beside a name, wherever a series is named in text.
- **Bar:** `bar-h` tall, outlined, filled with its series colour, growing from the zero line. A long bar (55% of the axis or more) carries its value inside, right-aligned, in the series' text colour; a short one sets it beside its end in ink. Repeating prices are hatched.
- **Unit square:** `unit-mark` square, outlined, filled, 5px apart, with its plate number in Anton at 1.5rem. Each is a link; hover, focus and the one being read take a 3px ink outline offset 2px.
- **Counting strips:** under a key figure, one small mark per thing counted (0.78rem squares, dots or tags; 1.9rem pictograms), in the colours of the key. Years are not a series, so the years of experience are a ruler of ink strokes, 3px wide and 1.2rem tall, 3px apart, one a year; the "+" of "20+" rides small at the head of the numeral.
- **Station:** a 3.25rem outlined circle with its number in Anton, joined to the next by an ink line that ends in an arrowhead.
- **Split bar:** on the work index, one bar the width of the page, each block as wide as its group's share, with the count inside.

### Readings (signature)
Pointing at a chart row, or focusing it, washes the plot side of the row and draws a guide: a 1.5px ink line from the end of the mark to the axis, with an ink flag at the axis giving the exact value (0.8rem, 700, tabular). On the unit chart a panel to the right of an ink rule shows the photograph, client and kind of the square being read. Readings appear at once and never on touch; the value is always in the row's own text as well.

### Fact tables and ruled lists
Facts are a two-column table: a 700 label at 38% and its value, a 1.5px ink rule above the first row and a 1px grid-grey rule above each later one. Lists that lead somewhere (routes, answers, choices, clients) are ruled the same way: ink rule on top, hairlines between, each row a link with a swatch, a 750 to 780 name, a quiet price or note, and an arrow that nudges 0.25rem on hover while the row takes the wash.

### Where we come in (stages chart)
How the studio works, drawn as a chart: Figure 2 of the home page and Figure 1 of How we work. The six stages stand along the top as the axis labels (the step number in Anton at `numeral-m`, the name as a row name, on the page what it means as a caption in Second Ink), over a 1.5px ink axis. Each row has its label in the chart's label column and a plot area with a grid-grey gridline at the start of every stage; a production supplier is an outlined paper bar under Design, Think Things an ink bar across all six with "From the objective to the next piece" in paper at 750. It is a diagram of a process, so its bars take no colour of the key. It draws itself like the other figures: axis, then bars, then labels. Under 640px the stages become a ruled numbered list and the plot keeps a strip of the six numbers.

On the home page it follows the price chart: the section head ("Think first. Then things." and the summary), the black "See how we work" button under the summary, then the figure. The How we work page opens with a bare page head (title in the left half, lead in the right, as a section head, when there is no photograph), then a fact table of what you ask for and what we ask back (the request as a 750 label at 38%, the question at lead size), the stages figure, what changes for your team as ruled rows (h3 in columns 1 to 5, text in 6 to 11), and who does the thinking: the clients who stay as a fact table and the cases as annotations with a 1.75rem ink leader.

### Plates
Photographs of the work are shown whole, in full colour, square-cornered, on the page with no frame. Underneath: "Plate n." in ink at 750 and what it shows, 0.8rem in Second Ink. Small multiples are 4:3 crops of one size with the swatch, the plate number, the client and the kind; the image scales to 1.03 on hover (not under reduced motion) and the client name underlines.

### Inputs / Fields (the questionnaire)
- **Style:** numbered questions, the number in Anton (`numeral-l`) in its own column, the question in Title weight. An answer is written on a line: no box, a 1.5px ink bottom border, text at 1.15rem.
- **Choices:** the first question is the key at the size of a form: ruled rows of at least 3.25rem with a drawn radio, the swatch, the package name and its price. The chosen row is ink with paper text.
- **Hover / Focus:** hover takes the wash; focus is the 3px ink outline.
- **Error:** ink, never colour: the bottom border thickens to 4px and a 750 message appears with a drawn ink square holding an exclamation mark.
- **Result:** the written brief is a sheet between two 1.5px ink rules, set as it will arrive, with a line button to copy it.

### Navigation
The bubble logo unaltered at the left; five links in Epilogue 650 (Work, Report design, EU project kit, How we work, Studio), never wrapped; the small primary button at the right. The current page and a hovered link are marked the way a chart marks a reading: a 3px ink tick under the label, drawn from the left. Below 900px the links fold into a ruled list behind an outlined "Menu" button that turns ink when open. The footer opens with a 1.5px ink rule, a headline-size closing line and the email address, then plain columns and a "Notes." paragraph, as a report closes.

## Do's and Don'ts

### Do:
- **Do** give every series its one colour from the key and use that colour only for data of that series.
- **Do** outline every mark, swatch and pictogram in ink at 1.5px, name it in text, and give every chart a list or table that reads the same.
- **Do** keep text on teal at 24px or larger (numerals, or Anton units at 1.5rem); put anything smaller beside the mark, on paper.
- **Do** set numerals and their units in Anton capitals and everything else in Epilogue, headings at 800 in sentence case.
- **Do** put a numbered caption under every figure, with how to read it and its source, and number photographs as plates.
- **Do** compare marks on one axis from zero, hatch a price that repeats, and draw "from" as an arrow past the bar.
- **Do** draw each figure once as it enters (axis, marks, labels) and show it complete under reduced motion or without scripts.
- **Do** show state in ink: a swap of ink and paper, the grey wash on the row being read, a 3px line or outline.
- **Do** count every number from the shared data at build time, and say in the caption what a figure leaves out.

### Don't:
- **Don't** use teal, aqua or orange for a button, a link, a heading, a background, a border or an ornament.
- **Don't** let colour carry a meaning by itself, or place aqua or orange on paper without the ink outline.
- **Don't** set small text on teal, in white or in ink.
- **Don't** set headings, buttons or sentences in Anton, or track Epilogue out in capitals.
- **Don't** add shadows, cards, boxed panels, tinted sections, rounded corners or gradients; the only fills are data marks, the ink of a control, and the grey wash of a reading.
- **Don't** draw a chart whose data is not in the shared data, or type a number in by hand.
- **Don't** count numerals up, loop, bounce or replay a figure; a figure plots once.
- **Don't** dim the squares of the key, or let a put-out series lose its outline.
- **Don't** make a reading the only place a value appears; it is always in the row's text too.
