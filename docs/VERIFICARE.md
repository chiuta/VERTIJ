# Starea verificării

Versiunea 1.0.0, 11 decembrie 2026.

## Ce a fost verificat

| Lucru | Cum | Rezultat |
|---|---|---|
| Kitul fff-kit 1.8.2 (core, store, dialog, view, a11y, label, bundle) pe aplicație și pe prezentare | `node fff-kit/build.mjs check` | ok pe ambele pagini |
| Politica de securitate (CSP): nicio cerere externă, scripturi doar din fișier | `check` și deschidere în Chromium | fără erori în consolă |
| Dialogul „Transparență” (versiune, rețea, date stocate) | deschis în Chromium, 360 px | se deschide, fără depășiri |
| Meniul, în 3 limbi (de, yi, hy), toate butoanele apăsate | Chromium cu WebGL software | fără erori, fără text rămas în română |
| Campania Ecoul Stringurilor: pornire, fișa nivelului, oprire și reluare | Chromium cu WebGL software (ro, en, de, sr, yi) | fără erori, fără text rămas în română |
| Pagina de prezentare în toate cele 27 de limbi, la 360 px | Chromium | fără depășiri; idiș de la dreapta la stânga |
| Legăturile relative din cele 27 de README-uri și din ghiduri | script | toate duc undeva |
| Modul fără conexiune (PWA) | a doua vizită, fără rețea | merge |

## Ce nu a fost verificat

- Nimic pe un telefon real, cu GPU real și cu sunet ascultat.
- Starea jocului în mers (scor, avertismentul de margine a cubului, atlasul desenat, lecțiile până la capăt).
- Traducerile în cele 25 de limbi în afara românei și englezei sunt asistate de IA și nu au fost revăzute de vorbitori nativi; cea mai scăzută încredere: romani, tătară crimeeană, rusină.
- Copia din claude.ai (artefact) rămâne doar în română și engleză, fără kit.
- Execuția în CI pe GitHub.
