# Stato della verifica

Versione 1.0.0, 11 dicembre 2026.

## Cosa è stato verificato

| Elemento | Come | Risultato |
|---|---|---|
| fff-kit 1.8.2 (core, store, dialog, view, a11y, label, bundle) sull'app e sulla presentazione | `node fff-kit/build.mjs check` | ok su entrambe le pagine |
| Criterio di sicurezza (CSP): nessuna richiesta esterna, script solo dal file | `check` e apertura in Chromium | nessun errore in console |
| Finestra «Trasparenza» (versione, rete, dati memorizzati) | aperta in Chromium, 360 px | si apre, senza overflow |
| Menu in 3 lingue (de, yi, hy), ogni pulsante premuto | Chromium con WebGL software | nessun errore, nessun testo rumeno rimasto |
| La campagna Ecoul Stringurilor: avvio, scheda del livello, arresto e ripresa | Chromium con WebGL software (ro, en, de, sr, yi) | nessun errore, nessun testo rumeno rimasto |
| Gioco libero e campagna su più motori di browser | Chromium 158 · 110 · 102, Firefox 155 · 108, WebKit 26.6 (+ iPhone 14, Pixel 7) | ✓ |
| Voto della sala, orchestra, pilota e navigatore nel file autonomo | Chromium ↔ Firefox ↔ WebKit, ntfy.sh | ✓ |
| Pagina di presentazione in tutte le 27 lingue a 360 px | Chromium | nessun overflow; yiddish da destra a sinistra |
| Link relativi nei 27 README e nelle guide | script | tutti funzionano |
| Modalità offline (PWA) | seconda visita, senza rete | funziona |

## Cosa non è stato verificato

- Niente su un telefono reale, con una GPU reale, né con l'audio ascoltato.
- Lo stato di gioco in tempo reale (punteggio, avviso del bordo del cubo, atlante disegnato, lezioni giocate fino in fondo).
- Le traduzioni nelle 25 lingue diverse dal rumeno e dall'inglese sono assistite dall'IA e non sono state riviste da madrelingua; affidabilità minore: romani, tataro di Crimea, ruteno.
- La copia su claude.ai (artefatto) resta solo in rumeno e inglese, senza il kit.
- L'esecuzione in CI su GitHub.

<!-- traducere: it=automat -->
