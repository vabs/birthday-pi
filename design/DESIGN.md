---
name: Birthday-Pi
description: Find your birthday baked into the first 100,000 digits of pi, served as a pie in a teal patisserie box.
colors:
  box-floor: "#0e6b66"
  box-lid: "#127a74"
  box-ink: "#e2faf3"
  box-shade: "#02201e"
  stamp-ink: "#0e6b66"
  ganache: "#3a1a14"
  buttercream: "#fff1e0"
  flame: "#ffb21e"
  flame-deep: "#f09a00"
  slip: "#ffef94"
  slip-print: "#c8102e"
  carbon: "#1f3fb4"
  wax-teal: "#19b5a5"
  wax-cobalt: "#2e5bff"
  wax-red: "#e8322f"
  wax-violet: "#7b3fe4"
typography:
  display:
    fontFamily: "Leckerli One, Brush Script MT, cursive"
    fontSize: "clamp(2.6rem, 9.5vw, 4.6rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Leckerli One, Brush Script MT, cursive"
    fontSize: "clamp(2.5rem, 10vw, 3.5rem)"
    fontWeight: 400
    lineHeight: 1.05
  title:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    letterSpacing: "0.12em"
  body:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 500
    lineHeight: 1.4
  label:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 700
    letterSpacing: "0.1em"
  handwriting:
    fontFamily: "Patrick Hand, Segoe Print, Bradley Hand, cursive"
    fontSize: "clamp(1.6rem, 5.4vw, 2.1rem)"
    fontWeight: 400
    lineHeight: 1.1
  piped:
    fontFamily: "Baloo 2, ui-rounded, Arial Rounded MT Bold, sans-serif"
    fontSize: "22px"
    fontWeight: 800
    fontFeature: "tnum"
rounded:
  none: "0px"
  stamp: "6px"
  patch: "10px"
  button: "14px"
spacing:
  xs: "8px"
  sm: "14px"
  md: "18px"
  lg: "22px"
components:
  button-flame:
    backgroundColor: "{colors.flame}"
    textColor: "{colors.ganache}"
    typography: "{typography.piped}"
    rounded: "{rounded.button}"
    padding: "10px 22px"
    height: "54px"
  button-flame-hover:
    backgroundColor: "{colors.flame-deep}"
    textColor: "{colors.ganache}"
  button-choc:
    backgroundColor: "{colors.ganache}"
    textColor: "{colors.buttercream}"
    rounded: "{rounded.button}"
    padding: "10px 22px"
    height: "54px"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.carbon}"
    rounded: "{rounded.button}"
    padding: "10px 22px"
    height: "54px"
  select-fill-in:
    backgroundColor: "transparent"
    textColor: "{colors.carbon}"
    typography: "{typography.handwriting}"
    rounded: "{rounded.none}"
    padding: "4px 30px 2px 2px"
    height: "48px"
  order-slip:
    backgroundColor: "{colors.slip}"
    textColor: "{colors.carbon}"
    rounded: "{rounded.none}"
    padding: "22px 30px 18px"
  form-grid-cell:
    textColor: "{colors.carbon}"
    typography: "{typography.handwriting}"
    rounded: "{rounded.none}"
    padding: "8px 10px 6px"
  stamp:
    textColor: "{colors.stamp-ink}"
    rounded: "{rounded.stamp}"
    padding: "6px 16px 8px"
---

# Design System: Birthday-Pi

## Overview

**Creative North Star: "The Birthday Pie"**

Pi is a pie. The whole page is one open teal patisserie box seen from above: a box lid printed in a single pale mint ink, a chocolate pie with pi's digits piped in buttercream in a spiral from the centre 3, four striped wax number candles standing on the digits where the birthday lands, and a canary carbon-copy order slip tucked underneath where the result is written in by hand. Every surface is a physical thing from a bakery counter, and every colour belongs to one of those things.

On phones the page runs on one centred axis; from 960px the pie sits in the left column under the lid print and the order slip stands as a full-height card in the right column, with no page scroll. The box print is flat and one-colour, and it never runs behind text; the pie is the only fully modelled, shaded object; the slip is paper, printed in red and filled in with blue pen. Density stays low on the box and rises on the slip, where the facts live in ruled form cells.

Motion is one orchestrated sequence with an exponential ease-out: digits pipe in, the match locks, candles drop and light, sprinkles land on the crust ruler, the flames are blown out in smoke, the ticket tears off the pad and the oracle is written on. Reduced motion jumps straight to the locked state.

**Key Characteristics:**
- Three materials, three palettes: box (patisserie teal and mint print), pie (ganache, buttercream, gold crust, wax), slip (canary, red print, blue carbon).
- Four faces with fixed jobs: lettered script, piped rounded numerals, condensed printed form type, baker's handwriting.
- Flame orange is rationed to the found digits, the candle flames and the one button that lights them.
- Edges are die-cut, perforated or ruled, never generically rounded cards.

## Colors

A sweet-shop palette held together by material: every colour is something you could find in the box.

### Primary
- **Candle Flame** (`flame`): the one action colour. The "Light the candles" button, the candle flames, and the piped digits that match the birthday. Nothing else on the page is orange.
- **Deep Flame** (`flame-deep`): hover state of the flame button only.

### Secondary
- **Ganache** (`ganache`): the pie surface, the secondary "Bake another" button, the circled birthday digits, the Pi Sign name, focus outlines and text selection.
- **Buttercream** (`buttercream`): piped digits, piped shells, ruler ticks and the rosette on the pie; text on ganache.

### Tertiary
- **Wax Teal / Cobalt / Red / Violet** (`wax-teal`, `wax-cobalt`, `wax-red`, `wax-violet`): the four striped number candles, in that order, striped with off-white. The same four plus buttercream colour the sprinkles. They live on the pie only.

### Neutral
- **Patisserie Teal** (`box-floor`): the page background, carrying a faint repeating box print (a π mark and three sprinkle dashes on a 112px tile) in box ink at 9% opacity. The scrollbar is a darker teal (#0a4f4b) on the box floor. The pie caption sits on a patch of plain box floor so the print never shows through type.
- **Box Lid Teal** (`box-lid`): the die-cut lid flap behind the wordmark and hook; also the page overscroll colour and the `theme-color`.
- **Mint Box Print** (`box-ink`): all type and line work printed on the teal box (wordmark, hook, caption, crust ruler labels, dashed lid rule at 40%). Pale mint on teal, so the box reads as printed card, not a dark theme.
- **Stamp Teal** (`stamp-ink`): the box teal inked onto paper: the rubber stamp's border, outline and text on the slip, multiplied at 88% so it reads as ink. The same hue as the box floor, so the stamp visibly comes from the box.
- **Box Shade** (`box-shade`): a near-black teal kept in CSS as the rgb triplet `--box-shade: 2, 32, 30`, used only for shadows cast on the box (lid flap, slip lift).
- **Canary Slip** (`slip`): the order slip paper.
- **Slip Print Red** (`slip-print`): pre-printed form type, form rules, cell borders, the pen loop, error and fine print.
- **Carbon Blue** (`carbon`): everything filled in by hand on the slip, select chevrons, the outline button.

### Named Rules
**The Rationed Flame Rule.** Flame orange appears only on the four matched digits, the candle flames and the button that lights them. If it shows up anywhere else, it stops meaning "found". The flame is also rationed in time: once the candles are blown out, the lighting button stays hidden until the date changes or "Bake another" is pressed.

**The Material Ink Rule.** Ink colour follows the surface it is printed on: pale mint print on the teal box, red print and blue handwriting on the slip, buttercream on the pie. The one ink that crosses onto paper is the rubber stamp, which is the box teal itself (stamp ink), never the mint print. Do not carry any other ink across surfaces.

## Typography

**Display Font:** Leckerli One (with Brush Script MT, cursive)
**Piped Font:** Baloo 2 (with ui-rounded, Arial Rounded MT Bold)
**Print/Body Font:** Barlow Condensed 500/700 (with Arial Narrow)
**Handwriting Font:** Patrick Hand (with Segoe Print, Bradley Hand)

**Character:** A lettered bakery script for names, fat rounded numerals that read as piped icing and wax, a condensed printed form face, and a baker's ballpoint hand. Each face is tied to a material, and the pairing reads as a real order pad on a real box.

### Hierarchy
- **Display** (Leckerli One 400, clamp(2.6rem, 9.5vw, 4.6rem), 1): the "Birthday-Pi" wordmark printed on the lid.
- **Headline** (Leckerli One 400, clamp(2.5rem, 10vw, 3.5rem), 1.05): the Pi Sign name, in ganache, signed on the slip on one baseline-aligned line between the printed "Pi Sign" label and the handwritten "no. N" (Patrick Hand 1.6rem). Leckerli also sets the stamp name at 1.6rem.
- **Title** (Barlow Condensed 700, 1.125rem, 0.12em, uppercase): the printed slip heading ("Birthday order").
- **Body** (Barlow Condensed 500, 1.0625rem, 1.4): hook, pie caption (34 to 60ch), notes and fine print.
- **Label** (Barlow Condensed 700, 0.8125rem, 0.1em, uppercase, slip red): printed field and cell labels on the slip; form-cell labels are 0.8125rem (13px) on phones and 0.875rem (14px) from 720px, at 0.08em tracking. The stamp's host line uses the same face in stamp teal.
- **Ruler label** (Barlow Condensed 700, 26 SVG units on phones, 19 from 720px, 0.04em, box ink): the upright 0 / 25K / 50K / 75K marks printed beside the crust ruler, outside the pie: 0 above the back rim (y 62), 50K below the front rim (y 452), 25K and 75K at y 150 above the 3 and 9 o'clock ticks (x 598 end-anchored, x 2 start-anchored), clear of the cake board and crust. The pie viewBox is cropped to 0 44 600 418 around them.
- **Handwriting** (Patrick Hand 400, 1.3rem to 2.25rem): every filled-in value on the slip: selects (1.625rem), cell values, key, traits, oracle (1.3 to 1.5rem, 1.35, max 46ch).
- **Piped** (Baloo 2 800, 22px in the SVG): spiral digits; 78px for candle numerals; Baloo 2 600 with 0.14em tracking for the digit neighbourhood line; 800 for buttons.

### Named Rules
**The Who-Wrote-It Rule.** Choose the face by who put the text there: the box printer (Barlow on the box, Leckerli for the wordmark), the form printer (Barlow uppercase in red), the baker's pen (Patrick Hand in blue), the piping bag (Baloo 2).

**The Tabular Digits Rule.** Every digit that is a count, position or key uses tabular numerals so values line up and do not jitter while the search streams.

## Layout

**Phones (below 960px):** one centred column. The lid header spans the width; below it the box (flex: 1) stacks the pie stage and the order slip on the same axis, and the page scrolls. The pie width is `min(100%, 740px, max(300px, (100svh - 440px) * 1.435))` so the pie, the caption and the top of the slip (Month, Day and the flame button) fit in one phone screen. The slip is capped at 620px. When the ticket is served below 55% of the viewport, the page auto-scrolls to it.

**Desktop (960px and up):** two columns, pie left and slip right, no page scroll. The body is fixed at `100svh`. Four layout variables drive it: `--slip-w: clamp(480px, 42vw, 600px)`, `--lid-h: 104px`, `--col-gap: clamp(28px, 3vw, 56px)` and `--box-pad: clamp(20px, 3vw, 40px)`. The box is a grid of `minmax(0, 1fr) var(--slip-w)` with the column gap and box padding. The lid is `--lid-h` tall and its print (wordmark at clamp(2.4rem, 3.6vw, 3.4rem) and hook) is centred over the left column, its right padding reserving the slip column. The pie stage sizes to `min(100%, 760px, (100svh - lid - 150px) * 1.435)` and is centred in its column. The order slip is a full-height card in the right column that lies across the box and the lid flap: a negative top margin of `-12px - lid + 24px` pulls it up over the flap, z-index 2 puts it above the lid, and `max-height: 100svh - 24px` holds it in the viewport. It scrolls inside itself (contained overscroll, thin slip-red scrollbar) only as a fallback on short screens.

**The slip as a size container.** The slip is `container: slip / inline-size`, so its inner layout follows its own width, not the viewport. Below 420px of content width the order row is a 1.5fr / 1fr grid with the button on its own full-width row and the ticket actions are a two-column grid. At 420px and up: the order row becomes three columns (1.4fr 0.8fr auto, bottom-aligned) with the button at auto width; the stamp is placed absolutely beside the "Order for" title (top 10px, right 2px, rotated -5deg) with the ticket head reserving 180px for it; the key in the ticket head is hidden (it already shows in the slip head); "Pairs well with" items run inline separated by " · "; ticket spacing tightens (12 to 14px between sections, 6px 10px 4px cells); the sign name is 2.6rem, fact values 1.8rem, the oracle 1.3rem at 1.3 line height; ticket actions sit left-aligned at auto width.

**Short-screen tiers (desktop only).** At `max-height: 860px` the slip padding tightens (16px top, 12px bottom), selects drop to 42px / 1.45rem, buttons to 46px, the neighbourhood note is hidden, and ticket, sign, neighbourhood digits (1.35rem), traits (1.1rem) and oracle (1.2rem) tighten. At `max-height: 740px` fact values drop to 1.5rem, the sign name to 2.2rem, the stamp to 4px 12px 5px padding with a 1.35rem name, the oracle to 1.1rem and ticket buttons to 42px.

Spacing is small and slip-like: 8px, 14px, 18px and 22px carry almost every gap inside the slip; outer padding is fluid with clamp() on vh/vw. The pie caption is fixed at its measure, min(100%, 38ch) on phones and min(100%, 60ch) from 720px; form-cell labels and ruler labels also step at 720px. Below 380px the three-cell facts grid becomes 2 + 1 and the sign pair stacks.

## Elevation & Depth

Depth is physical and sparing. The box is flat print. The lid flap casts a short soft drop shadow onto the box floor. The slip lifts off the box with a two-layer dark-teal shadow. The pie is the only modelled object: SVG gradients for the foil board, the fluted wall and the crust, a blurred contact shadow, and a tight dark drop shadow under every piped element so icing sits proud of the ganache. Buttons carry a soft downward shadow tinted to their surface that deepens on hover.

### Shadow Vocabulary
- **Lid flap** (`drop-shadow(0 3px 4px rgba(var(--box-shade), 0.55))`): the scalloped lid edge over the box.
- **Slip lift** (`0 2px 3px rgba(var(--box-shade), 0.3), 0 18px 30px -16px rgba(var(--box-shade), 0.75)`): the order slip resting on the box.
- **Flame button** (`0 8px 16px -8px rgba(58, 26, 20, 0.6)`, hover `0 12px 20px -10px rgba(58, 26, 20, 0.7)`): ganache brown, because the button sits on the canary slip.
- **Chocolate button** (`0 8px 16px -8px rgba(58, 26, 20, 0.8)`).
- **Piped icing** (SVG `feDropShadow dx 0 dy 1.8 stdDeviation 0.9 #140603 at 0.8`): digits, shells, ruler ticks, rosette.

### Named Rules
**The Tinted Shadow Rule.** Shadows are tinted to the surface they fall on: dark teal (box shade) on the box, ganache brown on the slip and under chocolate; never neutral grey or black, and always soft and offset downward.

## Shapes

Edges come from paper and pastry, not from a radius scale. The lid flap has a die-cut scalloped bottom edge (12px circles every 24px, cut with a mask) with a 1.5px dashed box-ink rule at 40% printed along it, 20px above the edge. The slip has a perforated top edge (4.5px holes every 18px) as if torn off a pad, and square corners. Form cells are square with 2px red rules; the ticket is separated by a 2px dashed red tear line and sections by 2px solid red rules. Selects are square with a 2px dotted red underline that goes solid on hover and focus. The only rounded things are the buttons (14px), the rubber stamp (6px, double-ruled, rotated -3deg), the plain-floor patch under the pie caption (10px) and the pie itself.

## Components

### Buttons
Fat, piped and pressable.
- **Shape:** gently rounded (14px), 54px minimum height, Baloo 2 800 at 1.1875rem (1.0625rem in the ticket actions), optional 20px inline SVG icon at a 10px gap.
- **Order flow:** the slip's order row shows one action at a time: "Light the candles", then "Make a wish, blow them out". After blow-out both hide; the ticket's "Bake another" or a new date brings the lighting button back.
- **Flame (primary):** flame fill with ganache text; the single "Light the candles" action. Hover deepens to deep flame and lifts the shadow. Disabled is a pale gold (#f3c873) with ganache text at 75% and no shadow, while the digits load.
- **Chocolate (secondary):** ganache fill with buttercream text; "Blow them out" and "Bake another". Hover warms to #522519.
- **Line (tertiary):** transparent with a 2px inset carbon outline and carbon text; "Share my sign". Hover adds a 8% carbon wash.
- **Press:** all variants nudge down 1px and scale to 0.99 on active.

### Inputs / Fields
- **Style:** the Month and Day selects are handwritten fill-ins on the slip: transparent, square, Patrick Hand 1.625rem in carbon, 2px dotted slip-red underline, a carbon SVG chevron at right; red uppercase printed label above.
- **Focus:** 2px carbon outline at 2px offset, solid underline and a faint carbon wash.
- **Disabled:** 55% opacity with a progress cursor while data loads.
- **Error:** bold slip-red text under the row, announced as an alert.

### Cards / Containers
- **Order slip:** canary paper, perforated top, square corners, slip-lift shadow, padding 22px clamp(16px, 4vw, 30px) 18px. It is the only container on the page. On desktop it is the full-height right-column card lying across the lid flap (see Layout).
- **Form grid:** ruled cells with 2px red borders and dividers; red uppercase label over a blue handwritten value. Labels may wrap to different heights; the handwritten values in a row share one bottom baseline.
- **Caption patch:** the pie caption sits on plain box floor (2px 8px padding, 10px corners) so the repeating box print never runs behind it. The patch has a fixed width equal to its measure, `min(100%, 38ch)` on phones and `min(100%, 60ch)` from 720px, so a short caption (the search counter) clears the same plain patch as the result caption. Box-ink body text, never a card. "digit N" is held together with a non-breaking space so the position never wraps away from its word.

### Signature Components
- **The Pie:** an SVG pie in perspective (y scaled 0.58): foil cake board, fluted wall, golden crust that doubles as a 0 to 100,000 ruler (piped buttercream ticks every 5,000 digits, longer and heavier at the quarters, with upright box-ink labels 0 / 25K / 50K / 75K outside the pie, the side pair raised above the 3 and 9 o'clock ticks so they clear the board and crust), ganache top with buttercream digits piped in a spiral from the centre 3, a piped buttercream rosette (17-unit radius, caramel swirl) that travels the ruler during the search, sprinkles marking every echo.
- **Number candles:** four Baloo 2 800 numerals in striped wax (teal, cobalt, red, violet with darker edges), dropping in, lighting with a flickering flame and snuffing out in smoke.
- **The ticket:** tears off the pad (clip-path reveal), headed by a rotated stamp-teal rubber stamp (Leckerli name over the printed host) so a screenshot carries its source; a printed "Order for" label with the date written in by hand; the birthday digits in the neighbourhood line are circled by an authored SVG red pen loop (2.2px, round caps, non-scaling stroke) that overshoots its start like a real pen stroke; traits use red check boxes ticked in blue; the oracle is written on left to right; the fine print under it reads "The position and count are real π. The sign and oracle are just for fun."
- **The blank carbon form:** on the desktop layout the slip shows an unfilled copy of the order before the reveal, so the right column is never empty: the same stamp, "Order for" title, ruled fact cells and pair cells left empty, dotted blank lines (1.5px dotted slip red at 55%) for the date, the sign name, the neighbourhood line and three oracle lines, empty red tick boxes for the traits, and a handwritten carbon note below: "Pick a birthday and light the candles. Blow them out and the baker fills in this slip." It is aria-hidden. Phones hide it (nothing to read yet). On blow-out the blank is replaced by the served ticket and the values are written in.

## Do's and Don'ts

### Do:
- **Do** keep flame orange (#ffb21e) for the matched digits, the flames and the one lighting button.
- **Do** set every filled-in value in Patrick Hand carbon blue and every printed label in Barlow Condensed uppercase slip red.
- **Do** use Baloo 2 800 for anything that is piped icing, wax or a pressable button.
- **Do** tint shadows to the surface they fall on (rgba(2, 32, 30, ...) on the box, rgba(58, 26, 20, ...) on the slip and under chocolate).
- **Do** draw edges from the material: scallops for the lid, perforations for the slip, 2px rules for form cells.
- **Do** keep the pie, caption and the top of the order form inside one phone viewport.
- **Do** keep the desktop page to one screen: pie left, slip right, no page scroll; let the slip scroll inside itself only as a short-screen fallback.
- **Do** size slip internals with the `slip` container query, not viewport width.
- **Do** keep the box print out from behind text: set copy on the box on a patch of plain box floor.
- **Do** honour reduced motion by jumping to the locked, lit state.

### Don't:
- **Don't** use night-sky horoscope gradients, glowing glyph circles or a centred reading card; the reading is an order slip.
- **Don't** introduce grey or black neutrals; text is box ink, ganache, slip red or carbon blue depending on surface.
- **Don't** return to a pink or candy box ground; the earlier pink box with magenta ink was rejected by the user. The box is patisserie teal printed in mint.
- **Don't** use printed red uppercase labels off the slip or as decorative kickers above headlines; they only label a form field or form section.
- **Don't** put wax colours or sprinkles anywhere but on the pie.
- **Don't** round the slip or its cells; the only radii are buttons (14px) and the stamp (6px).
