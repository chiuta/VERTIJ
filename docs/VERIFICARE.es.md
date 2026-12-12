# Estado de la verificación

Versión 1.0.0, 11 de diciembre de 2026.

## Qué se verificó

| Elemento | Cómo | Resultado |
|---|---|---|
| fff-kit 1.8.2 (core, store, dialog, view, a11y, label, bundle) en la aplicación y la presentación | `node fff-kit/build.mjs check` | ok en ambas páginas |
| Política de seguridad (CSP): sin peticiones externas, scripts solo desde el archivo | `check` y apertura en Chromium | sin errores en la consola |
| Diálogo «Transparencia» (versión, red, datos almacenados) | abierto en Chromium, 360 px | se abre, sin desbordamiento |
| Menú en 3 idiomas (de, yi, hy), cada botón pulsado | Chromium con WebGL por software | sin errores, sin texto rumano restante |
| La campaña Ecoul Stringurilor: inicio, ficha del nivel, parada y reanudación | Chromium con WebGL por software (ro, en, de, sr, yi) | sin errores, sin texto rumano restante |
| Juego libre y campaña en varios motores de navegador | Chromium 158 · 110 · 102, Firefox 155 · 108, WebKit 26.6 (+ iPhone 14, Pixel 7) | ✓ |
| Voto de la sala, orquesta, piloto y navegante en el archivo independiente | Chromium ↔ Firefox ↔ WebKit, ntfy.sh | ✓ |
| Página de presentación en los 27 idiomas a 360 px | Chromium | sin desbordamiento; yidis de derecha a izquierda |
| Enlaces relativos en los 27 README y las guías | script | todos funcionan |
| Modo sin conexión (PWA) | segunda visita, sin red | funciona |

## Qué no se verificó

- Nada en un teléfono real, con una GPU real, ni escuchando el sonido.
- El estado del juego en vivo (puntuación, aviso de borde del cubo, atlas dibujado, lecciones jugadas hasta el final).
- Las traducciones a los 25 idiomas distintos del rumano y el inglés están asistidas por IA y no fueron revisadas por hablantes nativos; menor confianza: romaní, tártaro de Crimea, rusino.
- La copia de claude.ai (artefacto) sigue solo en rumano e inglés, sin el kit.
- La ejecución en CI en GitHub.

<!-- traducere: es=automat -->
