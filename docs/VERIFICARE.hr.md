# Stanje provjere

Verzija 1.1.0, 12. prosinca 2026.

## Što je provjereno

| Stavka | Kako | Rezultat |
|---|---|---|
| fff-kit 1.8.2 (core, store, dialog, view, a11y, label, bundle) u aplikaciji i u prezentaciji | `node fff-kit/build.mjs check` | u redu na obje stranice |
| Sigurnosna politika (CSP): bez vanjskih zahtjeva, skripte samo iz datoteke | `check` i otvaranje u Chromiumu | bez pogrešaka u konzoli |
| Dijalog „Transparentnost“ (verzija, mreža, pohranjeni podaci) | otvoren u Chromiumu, 360 px | otvara se, bez preljevanja |
| Izbornik na 3 jezika (de, yi, hy), pritisnut svaki gumb | Chromium sa softverskim WebGL-om | bez pogrešaka, nije ostao rumunjski tekst |
| Kampanja Ecoul Stringurilor: pokretanje, kartica razine, zaustavljanje i nastavak | Chromium sa softverskim WebGL-om (ro, en, de, sr, yi) | bez pogrešaka, nije ostao rumunjski tekst |
| Slobodna igra i kampanja na više preglednikovih pogona | Chromium 158 · 110 · 102, Firefox 155 · 108, WebKit 26.6 (+ iPhone 14, Pixel 7) | ✓ |
| Glasanje dvorane, orkestar, pilot i navigator u samostalnoj datoteci | Chromium ↔ Firefox ↔ WebKit, ntfy.sh | ✓ |
| Stranica prezentacije na svih 27 jezika pri 360 px | Chromium | bez preljevanja; jidiš zdesna nalijevo |
| Relativne veze u 27 README datoteka i u vodičima | skripta | sve rade |
| Rad izvan mreže (PWA) | drugi posjet, bez mreže | radi |

## Što nije provjereno

- Ništa na pravom telefonu, s pravim GPU-om ili uz preslušan zvuk.
- Živo stanje igre (rezultat, upozorenje o rubu kocke, nacrtani atlas, lekcije odigrane do kraja).
- Prijevodi na 25 jezika osim rumunjskog i engleskog napravljeni su uz pomoć umjetne inteligencije i nisu ih pregledali izvorni govornici; najmanja pouzdanost: romski, krimskotatarski, rusinski.
- Kopija na claude.ai (artefakt) ostaje samo na rumunjskom i engleskom, bez kompleta.
- Pokretanje u CI-ju na GitHubu.

<!-- traducere: hr=automat -->
