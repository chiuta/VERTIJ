# Stav ověření

Verze 1.0.0, 11. prosince 2026.

## Co bylo ověřeno

| Položka | Jak | Výsledek |
|---|---|---|
| fff-kit 1.8.2 (core, store, dialog, view, a11y, label, bundle) v aplikaci a v prezentaci | `node fff-kit/build.mjs check` | ok na obou stránkách |
| Bezpečnostní politika (CSP): žádné externí požadavky, skripty jen ze souboru | `check` a otevření v Chromiu | žádné chyby v konzoli |
| Dialog „Transparentnost" (verze, síť, uložená data) | otevřen v Chromiu, 360 px | otevře se, bez přetečení |
| Nabídka ve 3 jazycích (de, yi, hy), stisknuto každé tlačítko | Chromium se softwarovým WebGL | žádné chyby, žádný rumunský text nezůstal |
| Kampaň Ecoul Stringurilor: spuštění, karta úrovně, zastavení a pokračování | Chromium se softwarovým WebGL (ro, en, de, sr, yi) | žádné chyby, žádný rumunský text nezůstal |
| Volná hra a kampaň na několika jádrech prohlížečů | Chromium 158 · 110 · 102, Firefox 155 · 108, WebKit 26.6 (+ iPhone 14, Pixel 7) | ✓ |
| Hlasování sálu, orchestr, pilot a navigátor v samostatném souboru | Chromium ↔ Firefox ↔ WebKit, ntfy.sh | ✓ |
| Prezentační stránka ve všech 27 jazycích při 360 px | Chromium | bez přetečení; jidiš zprava doleva |
| Relativní odkazy ve 27 souborech README a v příručkách | skript | všechny se vyřeší |
| Režim offline (PWA) | druhá návštěva, bez sítě | funguje |

## Co nebylo ověřeno

- Nic na skutečném telefonu, se skutečným GPU ani s poslechem zvuku.
- Živý stav hry (skóre, varování před hranou krychle, nakreslený atlas, lekce dohrané do konce).
- Překlady do 25 jazyků kromě rumunštiny a angličtiny jsou pořízeny s pomocí AI a nebyly zkontrolovány rodilými mluvčími; nejnižší důvěra: romština, krymská tatarština, rusínština.
- Kopie na claude.ai (artifact) zůstává jen v rumunštině a angličtině, bez kitu.
- Běh v CI na GitHubu.

<!-- traducere: cs=automat -->
