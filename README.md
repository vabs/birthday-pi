# Birthday-Pi

Birthday-Pi is a static web app that finds where your birthday appears inside the first 100,000 digits of pi, counts how many times it echoes, and reveals your Pi Sign with traits, compatibility, sacred number, and an oracle reading.

![Birthday-Pi App Screenshot](assets/screenshot.png)

## Features

- Month + day dropdown birthday input (converted internally to `MMDD`, shown live as the order "key")
- Pi is a pie: real pi digits are piped in a spiral across a chocolate pie, starting from the 3 in the middle
- The search plays out on the pie: digits stream round the spiral while a rosette travels the crust, which doubles as a 0–100,000 ruler
- Four striped number candles spelling your `MMDD` land on the exact digits where your birthday first appears, and light up
- Sprinkles on the crust mark every non-overlapping occurrence in the first 100,000 digits
- Blow out the candles to get your order slip: position, echo count, anchor digit, the surrounding digits, your Pi Sign, traits, compatibility, sacred number and oracle reading
- "Share my sign" uses the Web Share API, with a copy-to-clipboard fallback
- Handles no-match edge cases with a deterministic fallback sign
- Respects `prefers-reduced-motion` (the search and candle sequence resolve instantly)

## Tech stack

- Plain `HTML`, `CSS`, and `JavaScript`
- Static local data files:
  - `data/pi-100k.txt`
  - `data/pi-signs.json`
- No build step required

## Local development

From the project root, run any static server:

```bash
python3 -m http.server 8080
```

Then open:

- `http://localhost:8080`

## Project structure

- `index.html` – Page structure and the pie SVG scaffold
- `styles.css` – Visual design (bakery box, order slip), responsive layout, motion
- `app.js` – Dropdown logic, pie geometry, pi searching, candles, sign mapping, rendering
- `assets/fonts/` – Self-hosted WOFF2 faces (Leckerli One, Baloo 2, Barlow Condensed, Patrick Hand)
- `assets/favicon.svg` – Tab icon
- `design/DESIGN.md` – Design system notes
- `data/pi-100k.txt` – First 100,000 pi digits (digit-only)
- `data/pi-signs.json` – Sign metadata and oracle readings
- `assets/screenshot.png` – README preview image
- `.nojekyll` – Ensures GitHub Pages serves static files directly

## GitHub Pages deployment

1. Push this project to GitHub (branch: `main`).
2. Open repository **Settings** → **Pages**.
3. Under **Build and deployment**:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main` and `/ (root)`
4. Save and wait for GitHub Pages to publish.
5. Open the generated Pages URL and verify data loads correctly.

## Notes

- Birthday selection is calendar-valid by design (day list updates based on selected month).
- February allows 29 for leap-day birthdays.
- Occurrence counting is non-overlapping for deterministic results.
