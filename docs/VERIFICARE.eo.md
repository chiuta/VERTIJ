# Stato de kontrolo

Versio 1.1.0, la 12-a de decembro 2026.

## Kio estis kontrolita

| Elemento | Kiel | Rezulto |
|---|---|---|
| fff-kit 1.8.2 (core, store, dialog, view, a11y, label, bundle) en la aplikaĵo kaj en la prezento | `node fff-kit/build.mjs check` | en ordo en ambaŭ paĝoj |
| Sekureca politiko (CSP): neniu ekstera peto, skriptoj nur el la dosiero | `check` kaj malfermo en Chromium | neniu eraro en la konzolo |
| Dialogo "Travidebleco" (versio, reto, konservitaj datenoj) | malfermita en Chromium, 360 px | malfermiĝas, sen troo |
| Menuo en 3 lingvoj (de, yi, hy), ĉiu butono premita | Chromium kun programara WebGL | neniu eraro, neniu romana teksto restis |
| La kampanjo Ecoul Stringurilor: komenco, nivelfolio, haltigo kaj daŭrigo | Chromium kun programara WebGL (ro, en, de, sr, yi) | neniu eraro, neniu romana teksto restis |
| Libera ludo kaj kampanjo en pluraj retumilaj motoroj | Chromium 158 · 110 · 102, Firefox 155 · 108, WebKit 26.6 (+ iPhone 14, Pixel 7) | ✓ |
| Salona voĉdono, orkestro, piloto kaj navigisto en la memstara dosiero | Chromium ↔ Firefox ↔ WebKit, ntfy.sh | ✓ |
| Prezenta paĝo en ĉiuj 27 lingvoj ĉe 360 px | Chromium | sen troo; jida de dekstre maldekstren |
| Relativaj ligiloj en la 27 README kaj en la gvidiloj | skripto | ĉiuj solviĝas |
| Reĝimo sen reto (PWA) | dua vizito, sen reto | funkcias |

## Kio ne estis kontrolita

- Nenio en reala telefono, kun reala GPU, aŭ kun aŭskultita sono.
- Viva stato de la ludo (poentaro, averto pri randoj de kubo, desegnita atlaso, lecionoj ludataj ĝis la fino).
- La tradukoj en la 25 lingvojn krom la rumana kaj la angla estas helpataj de AI kaj ne estis kontrolitaj de denaskaj parolantoj; plej malalta fido: romani, krimeatatara, rusina.
- La kopio en claude.ai (artefakto) restas nur rumana kaj angla, sen la kit.
- Funkciado en CI ĉe GitHub.

<!-- traducere: eo=automat -->
