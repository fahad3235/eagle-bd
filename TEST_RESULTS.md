# Test results — eagle-bd (run #621, 2026-12-13)

- Unit: `node tests/run-tests.js` → **16/16 passed** (species/facts integrity, search + filters, identify ranking incl. Pallas's/white-bellied/booted first-place cases, density maths 53/4150 ≈ 1.28 + validation, Bengali digits, sighting validation incl. impossible + future dates, strict import, quiz scoring, i18n key parity).
- Smoke: `node tests/smoke.mjs` → **28/28 passed** (14 @1280 + 14 @390, raw CDP, headless_shell-1187, file://): title, 6 tabs, 11 size bars, fact 53, no horizontal overflow, 11 species cards, search pallas → 1, identify → Pallas's first, density 1.28, sighting persisted, quiz 8 questions, Bangla toggle (ঈগল, lang=bn), 0 page errors, 0 http(s) network requests.
- Repairs: 1 test-expectation fix (তিলা matches 3 species incl. spotted eagles; test now searches সাপখেকো). No app-logic bugs. Resident count aligned to Banglapedia's 6 (short-toed snake eagle counted resident).
