# Stav overenia

Verzia 1.0.0, 11. decembra 2026.

## Čo bolo overené

| Položka | Ako | Výsledok |
|---|---|---|
| fff-kit 1.8.2 (core, store, dialog, view, a11y, label, bundle) v aplikácii a v prezentácii | `node fff-kit/build.mjs check` | v poriadku na oboch stránkach |
| Bezpečnostná politika (CSP): žiadne externé požiadavky, skripty iba zo súboru | `check` a otvorenie v Chromiume | žiadne chyby v konzole |
| Dialóg „Transparentnosť“ (verzia, sieť, uložené údaje) | otvorený v Chromiume, 360 px | otvorí sa, bez pretečenia |
| Ponuka v 3 jazykoch (de, yi, hy), stlačené každé tlačidlo | Chromium so softvérovým WebGL | žiadne chyby, nezostal rumunský text |
| Kampaň Ecoul Stringurilor: spustenie, karta úrovne, zastavenie a pokračovanie | Chromium so softvérovým WebGL (ro, en, de, sr, yi) | žiadne chyby, nezostal rumunský text |
| Voľná hra a kampaň na viacerých jadrách prehliadačov | Chromium 158 · 110 · 102, Firefox 155 · 108, WebKit 26.6 (+ iPhone 14, Pixel 7) | ✓ |
| Hlasovanie sály, orchester, pilot a navigátor v samostatnom súbore | Chromium ↔ Firefox ↔ WebKit, ntfy.sh | ✓ |
| Stránka prezentácie vo všetkých 27 jazykoch pri 360 px | Chromium | bez pretečenia; jidiš sprava doľava |
| Relatívne odkazy v 27 README a v príručkách | skript | všetky fungujú |
| Režim offline (PWA) | druhá návšteva, bez siete | funguje |

## Čo nebolo overené

- Nič na skutočnom telefóne, so skutočným GPU ani s vypočutým zvukom.
- Živý stav hry (skóre, upozornenie na hranu kocky, nakreslený atlas, lekcie odohrané do konca).
- Preklady do 25 jazykov okrem rumunčiny a angličtiny sú vytvorené s pomocou AI a rodení hovoriaci ich neskontrolovali; najnižšia istota: rómčina, krymská tatárčina, rusínčina.
- Kópia na claude.ai (artefakt) zostáva len v rumunčine a angličtine, bez súpravy.
- Spustenie v CI na GitHube.

<!-- traducere: sk=automat -->
