# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Casual visitors arriving from a shared link (a friend's post, a birthday message, Pi Day chatter). They have about thirty seconds of curiosity: pick a birthday, get the reveal, and screenshot or share what they got. Many will immediately try a friend's or family member's birthday next.

## Product Purpose

Birthday-Pi finds where a birthday (as `MMDD`) first appears in the first 100,000 digits of pi, counts how many times it echoes there, and assigns a Pi Sign from the digit at that first match, with traits, compatible signs, a sacred number, and an oracle reading.

Success: the reveal lands as a moment (like opening a fortune), the result is worth screenshotting and sharing, and looking up another date is effortless.

## Positioning

A horoscope that is actually computed from real pi digits. The position and echo count are true facts about the visitor's birthday inside pi; the sign and oracle are playful fiction built on that fact.

## Operating Context

- Mostly phones, opened from a messaging app or social feed; also desktop.
- One-screen interaction: choose month and day, reveal, maybe repeat for other people.
- The result is shared as a screenshot more often than as a link.

## Capabilities and Constraints

- Input: month + day selection, calendar-valid (February allows 29). Must stay.
- Search: first occurrence index (shown 1-based), non-overlapping occurrence count across the first 100,000 digits.
- Sign: anchor digit = the pi digit at the first-match position (always the first digit of the key). No-match fallback uses a deterministic hash digit.
- Data: `data/pi-100k.txt` (100,000 digits, digits only, starts `3141…`), `data/pi-signs.json` (10 signs keyed `0`-`9`).
- Delivery: static files served from GitHub Pages (`.nojekyll`), currently plain HTML/CSS/JS with no build step.

## Brand Commitments

- The 10 sign names, traits, compatibility lists, sacred numbers, and oracle readings in `data/pi-signs.json` stay verbatim.
- Product name is currently "Birthday-Pi" (not marked binding by the user).

## Evidence on Hand

- Real: the pi digits file and the sign data. Every position and echo count shown must be computed, never invented.
- None: no testimonials, user counts, press, or share statistics exist; do not fabricate them.

## Product Principles

1. The pi fact is real; the oracle is play. Never blur which is which.
2. The reveal is the product. Everything before it is a short, inviting runway.
3. A result must survive being screenshotted on a phone, with no context around it.
4. Trying the next birthday should cost one or two taps.
