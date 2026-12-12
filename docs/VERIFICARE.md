# Starea verificării

Versiunea 1.1.0, 12 decembrie 2026.

## Ce a fost verificat

| Lucru | Cum | Rezultat |
|---|---|---|
| Kitul fff-kit 1.8.2 (core, store, dialog, view, a11y, label, bundle) pe aplicație și pe prezentare | `node fff-kit/build.mjs check` | ok pe ambele pagini |
| Politica de securitate (CSP): scripturi doar din fișier; legături în afară doar pentru modul Sală | deschidere în Chromium, Firefox și WebKit | fără erori în consolă |
| Dialogul „Transparență” (versiune, rețea, date stocate) | deschis în Chromium, 360 px | se deschide, fără depășiri |
| Meniul, în 3 limbi (de, yi, hy), toate butoanele apăsate | Chromium cu WebGL software | fără erori, fără text rămas în română |
| Campania Ecoul Stringurilor: pornire, fișa nivelului, oprire și reluare | Chromium cu WebGL software (ro, en, de, sr, yi) | fără erori, fără text rămas în română |
| Joc liber și campanie (0D, 2D, 3D, 7D) pe mai multe motoare de browser, cu toate cele trei trepte de shader | Chromium 158, 110 și 102; Firefox 155 și 108; WebKit 26.6; emulare iPhone 14 (WebKit) și Pixel 7 (Chromium); toate cu redare software | se desenează, fără erori de shader sau de script |
| Toate cele 10 shadere, cu un compilator GLSL strict | `glslangValidator` | fără erori sau avertismente |
| Sintaxa scripturilor | analiză cu acorn | aplicația și kitul sunt ES5; un singur rând folosește `import()` și e izolat |
| Votul sălii, orchestra, pilot și navigator în fișierul de sine stătător | gazdă în Chromium, spectatori în Firefox și WebKit, apoi pilot în Firefox și navigator în Chromium, prin ntfy.sh | voturile, straturile de muzică, ramura, avertismentul și rotirea 4D ajung |
| Legătura directă (WebRTC) | trei ferestre Chromium | se face; în Firefox, în mediul de test, a rămas pe releu |
| Codul QR al sălii | citit cu `zbarimg`, versiunile 1, 4 și 5 | textul citit e identic |
| Pagina de prezentare în toate cele 27 de limbi, la 360 px | Chromium | fără depășiri; idiș de la dreapta la stânga |
| Legăturile relative din cele 27 de README-uri și din ghiduri | script | toate duc undeva |
| Modul fără conexiune (PWA) | a doua vizită, fără rețea | merge |
| Ecranul ținut aprins | Chromium, cu `navigator.wakeLock` înlocuit de un martor | cerut la pornire, eliberat la pauză, cerut din nou la reluare |
| Texte rămase netraduse, în 26 de limbi | parcurgere automată a introducerii, meniului și a tuturor foilor | doar cuvinte identice în limba respectivă și eticheta kitului |

## Ce nu a fost verificat

- Noua regulă de rezoluție și ținerea ecranului aprins nu au fost văzute pe un telefon real: aici imaginea a stat tot timpul la rezoluția minimă, pentru că redarea software e lentă.
- Nimic pe un telefon real, cu GPU real și cu sunet ascultat. Toate motoarele de mai sus au rulat pe Linux, cu redare software; Safari pe iOS și macOS nu e același lucru cu WebKit pe Linux.
- Firefox 99 și WebKit 16.4 au pornit pagina fără erori de script, dar în mediul de test nu au avut WebGL, deci acolo desenul nu a fost văzut.
- Sala între dispozitive aflate cu adevărat în rețele diferite, o sală cu multe telefoane și un releu propriu.
- La un moment dat, releul public a răspuns cu 429 (prea multe cereri) unuia dintre browsere, pentru că toate ieșeau prin aceeași adresă; votul acela nu a plecat și pagina a spus asta.
- Starea jocului în mers (scor, avertismentul de margine a cubului, atlasul desenat, lecțiile până la capăt).
- Traducerile în cele 25 de limbi în afara românei și englezei sunt asistate de IA și nu au fost revăzute de vorbitori nativi; cea mai scăzută încredere: romani, tătară crimeeană, rusină.
- Copia din claude.ai (artefact) rămâne doar în română și engleză, fără kit.
- Execuția în CI pe GitHub.
