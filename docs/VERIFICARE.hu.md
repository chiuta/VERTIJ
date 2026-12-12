# Ellenőrzési állapot

1.1.0 verzió, 2026. december 12.

## Mit ellenőriztünk

| Elem | Hogyan | Eredmény |
|---|---|---|
| fff-kit 1.8.2 (core, store, dialog, view, a11y, label, bundle) az alkalmazáson és a bemutatón | `node fff-kit/build.mjs check` | rendben mindkét oldalon |
| Biztonsági szabályzat (CSP): nincs külső kérés, szkriptek csak a fájlból | `check` és megnyitás Chromiumban | nincs konzolhiba |
| „Átláthatóság” párbeszédablak (verzió, hálózat, tárolt adatok) | megnyitva Chromiumban, 360 px | megnyílik, nincs túlcsordulás |
| Menü 3 nyelven (de, yi, hy), minden gomb megnyomva | Chromium szoftveres WebGL-lel | nincs hiba, nem maradt román szöveg |
| Az Ecoul Stringurilor kampány: indítás, szintlap, leállítás és folytatás | Chromium szoftveres WebGL-lel (ro, en, de, sr, yi) | nincs hiba, nem maradt román szöveg |
| Szabad játék és kampány több böngészőmotoron | Chromium 158 · 110 · 102, Firefox 155 · 108, WebKit 26.6 (+ iPhone 14, Pixel 7) | ✓ |
| Teremszavazás, zenekar, pilóta és navigátor az önálló fájlban | Chromium ↔ Firefox ↔ WebKit, ntfy.sh | ✓ |
| Bemutatóoldal mind a 27 nyelven, 360 px-en | Chromium | nincs túlcsordulás; a jiddis jobbról balra |
| Relatív hivatkozások a 27 README-ben és az útmutatókban | szkript | mind működik |
| Offline mód (PWA) | második látogatás, hálózat nélkül | működik |

## Mit nem ellenőriztünk

- Semmit valódi telefonon, valódi GPU-val, illetve hangot végighallgatva.
- Az élő játékállapotot (pontszám, kockaél-figyelmeztetés, megrajzolt atlasz, végigjátszott leckék).
- A románon és angolon kívüli 25 nyelvre készült fordítások MI-támogatással készültek, anyanyelvi beszélők nem ellenőrizték őket; a legalacsonyabb megbízhatóság: romani, krími tatár, ruszin.
- A claude.ai (artifact) másolat csak román és angol nyelvű marad, a készlet nélkül.
- Futtatás CI-ben a GitHubon.

<!-- traducere: hu=automat -->
