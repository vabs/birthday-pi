---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: ["styles.css","app.js"]
---

# Birthday-Pi home (index.html)

Scope: the single page. Visitor mode: Experience (the reveal is the work).
Audience: casual visitors from a shared link, mostly on phones; ~30 seconds of curiosity.
Job: pick month + day, watch the reveal, screenshot/share the result, try another birthday.
Proof: computed position, echo count and digit neighbourhood from data/pi-100k.txt; sign copy verbatim from data/pi-signs.json.
Constraints: static files on GitHub Pages; month/day input stays; sign copy verbatim.
Memorable moment: four wax number candles of your birthday land on your digits in the pie, light, and you blow them out to read your oracle.

## Direction contract

THESIS: Pi is a pie. The page is one open teal patisserie box seen from above: a chocolate pie with pi's digits piped in a spiral from a centre "3" outward, and four number candles spelling your MMDD standing on the exact digits where your birthday first appears. Refuses the category default: night-sky horoscope gradient, glowing glyph circle, centred reading card.

OWN-WORLD: Patisserie-teal box #0E6B66 (lid #127A74) with one-colour box print in pale mint #E2FAF3, and the teal inked as the stamp on paper (the earlier pink box was rejected by the user); chocolate ganache #3A1A14 pie with buttercream #FFF1E0 piped digits; golden fluted crust; striped wax number candles (teal #19B5A5, cobalt #2E5BFF, red #E8322F, violet #7B3FE4); flame #FFB21E rationed to the four found digits and the one action that lights them; canary carbon-copy order slip #FFEF94 with red printed form labels #C8102E and blue handwritten fill-ins #1F3FB4. Faces: Leckerli One (piped/lettered script), Baloo 2 (piped digits, wax numerals), Barlow Condensed (printed form and box print), Patrick Hand (baker's handwriting).

STORY: The visitor sees their birthday is really inside pi (position, echoes, the surrounding digits), believes it because the search visibly runs and the slip prints the neighbourhood, then reads their Pi Sign and oracle as play, screenshots the slip, and bakes another.

FIRST VIEWPORT: Phones (<960px) stack on one centred axis: box-print wordmark and hook, the tilted pie at about 92vw, the caption, then the order slip with Month/Day and the flame "Light the candles" button inside one screen; the served slip follows below. From 960px (user's call, replacing the centred desktop axis): the lid's print and the pie sit in the left column, and the order slip lies across the right of the box and flap as a full-height card; before the reveal it shows the blank carbon form, after blow-out the filled order, all visible without page scroll at 1366x768 and up.

FORM: The Birthday Pie, candidate 7 of 7 on my ordered list (bakery birthday cake, literal reading of the name). seed:0cf3dd8cca33bbcc. Signature interaction: digits stream round the spiral while a rosette travels the crust ruler, the match locks, candles drop and light, sprinkles mark every echo on the crust; "Blow out the candles" puts the flames out in smoke and writes the oracle onto the slip. Motion grammar: one orchestrated sequence, exponential ease-out, reduced-motion skips straight to the locked state. Raises: rationed flame (agit-train), single mirrored axis on phones (Versailles; desktop is two columns at the user's request), traceable digit neighbourhood (jacquard), measured crust ruler (oscilloscope), streamed search (BBS).

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
