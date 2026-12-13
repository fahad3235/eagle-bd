# Eagle BD — ঈগল

Offline bilingual (EN/বাংলা) field guide to the eagles of Bangladesh.

**Live:** https://fahad3235.github.io/eagle-bd/ · **Repo:** https://github.com/fahad3235/eagle-bd
**Status:** MUSE Project Factory Ω run #621 (2026-12-13, 12:00 Asia/Dhaka slot). PUBLISHED_AND_VERIFIED (see TEST_RESULTS.md).

## Problem
Bangladesh's north-east haors may hold the world's largest population of the Endangered Pallas's fish eagle, yet most people cannot tell the country's eagles apart — or know that felling one nest tree can erase a breeding pair. Eagle BD puts the sourced facts, an identification shortlist helper, and a personal sightings log in one offline page.

## Features
- **Overview** — 6 source-labelled facts; typical-length comparison bars for 11 eagles
- **Species** — 11 eagles (6 resident, 5 migratory in this guide) with EN/বাংলা/scientific/local names, habitat + resident/migrant filters, IUCN status tags, favourites
- **Identify** — habitat + strongest clue + optional length → ranked shortlist (explicitly not a certain ID)
- **Haor Stronghold** — the Chowdhury et al. (Oryx 2022) survey story plus a nest-density calculator (pairs ÷ area × 100) with validation
- **My Sightings** — validated localStorage log (real dates only, no future dates, place required), JSON export / strict import, typed-DELETE erase
- **Quiz** — 8 bilingual questions from the guide's facts, explanations, persisted best score
- EN/বাংলা toggle persisted, Bengali digits, 390px mobile layout, zero network requests

## Honest data notes
- Banglapedia records **15** eagle species in Bangladesh (6 resident, 9 migratory). The *Encyclopedia of Flora and Fauna of Bangladesh* (via The Daily Star) counts 10 within their normal range and 5 as vagrants. This guide profiles the 11 named normal-range/resident eagles; the other recorded species are not profiled rather than guessed at.
- The survey's reported mean density is **1.2 nests/100 km²**; the raw 53 ÷ 4,150 km² arithmetic gives 1.28 — the app shows the reported mean and lets the calculator do raw maths, so both numbers are visible.
- Length ranges are typical published lengths for comparison, not measurements of Bangladeshi birds. IUCN tags are global statuses.
- No nest locations, prices, or contact numbers anywhere. Never share an exact nest location publicly.

## Stack
Vanilla HTML/CSS/JS, no dependencies, no build step. `js/app.js` holds data + pure logic (also loadable in Node for tests) + UI.

## Prerequisites / install / dev
Any modern browser. Clone and open `index.html`, or serve the folder:
```bash
python3 -m http.server 8000
```
No environment variables, no secrets, no API keys.

## Testing
```bash
node tests/run-tests.js   # 16 unit tests
node tests/smoke.mjs      # 28 headless-Chrome checks @1280 + @390 (needs Playwright chromium_headless_shell cache)
```
Real results in `TEST_RESULTS.md`.

## Deployment
GitHub Pages, `main` branch, root folder. Any static host works — it is three text files plus tests/docs.

## Limitations
Identification is a shortlist helper, not expert ID; juveniles mislead. Species coverage is 11 of the 15 recorded. Sightings live only in your browser's localStorage — export JSON to keep them.

## Sources (checked 2026-12-13)
- Banglapedia, "Eagle" — 15 species, 6 resident / 9 migratory, local names, distributions
- The Daily Star, "Our Eagles" (2014) — 10 normal-range + 5 vagrants, most-common pair, white tail band
- Chowdhury, Foysal & Khan, Oryx 2022 — 955 interviews, 4,150 km², 53 pairs, 1.2/100 km² mean, 3.7–4.8 priority, 62.2% nest-tree figure, threats
- IUCN / BirdLife — Pallas's fish eagle Endangered since 2017, <2,500 mature individuals
