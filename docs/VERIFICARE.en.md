# Verification status

Version 1.1.0, 12 December 2026.

## What was verified

| Item | How | Result |
|---|---|---|
| fff-kit 1.8.2 (core, store, dialog, view, a11y, label, bundle) on the app and the presentation | `node fff-kit/build.mjs check` | ok on both pages |
| Security policy (CSP): no external requests, scripts only from the file | `check` and opening in Chromium | no console errors |
| "Transparency" dialog (version, network, stored data) | opened in Chromium, 360 px | opens, no overflow |
| Menu in 3 languages (de, yi, hy), every button pressed | Chromium with software WebGL | no errors, no Romanian text left |
| The Ecoul Stringurilor campaign: start, level sheet, stop and resume | Chromium with software WebGL (ro, en, de, sr, yi) | no errors, no Romanian text left |
| Free play and campaign on several browser engines | Chromium 158 · 110 · 102, Firefox 155 · 108, WebKit 26.6 (+ iPhone 14, Pixel 7) | ✓ |
| Hall vote, orchestra, pilot and navigator in the standalone file | Chromium ↔ Firefox ↔ WebKit, ntfy.sh | ✓ |
| Presentation page in all 27 languages at 360 px | Chromium | no overflow; Yiddish right-to-left |
| Relative links in the 27 READMEs and the guides | script | all resolve |
| Offline mode (PWA) | second visit, no network | works |

## What was not verified

- Nothing on a real phone, with a real GPU, or with sound listened to.
- Live game state (score, cube-edge warning, drawn atlas, lessons played to the end).
- The translations into the 25 languages other than Romanian and English are AI-assisted and were not reviewed by native speakers; lowest confidence: Romani, Crimean Tatar, Rusyn.
- The claude.ai (artifact) copy stays Romanian and English only, without the kit.
- Running in CI on GitHub.
