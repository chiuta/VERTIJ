# Prüfstatus

Version 1.1.0, 12. Dezember 2026.

## Was geprüft wurde

| Punkt | Wie | Ergebnis |
|---|---|---|
| fff-kit 1.8.2 (core, store, dialog, view, a11y, label, bundle) in der App und der Präsentation | `node fff-kit/build.mjs check` | ok auf beiden Seiten |
| Sicherheitsrichtlinie (CSP): keine externen Anfragen, Skripte nur aus der Datei | `check` und Öffnen in Chromium | keine Konsolenfehler |
| Dialog „Transparenz“ (Version, Netzwerk, gespeicherte Daten) | in Chromium geöffnet, 360 px | öffnet sich, kein Überlaufen |
| Menü in 3 Sprachen (de, yi, hy), jede Schaltfläche gedrückt | Chromium mit Software-WebGL | keine Fehler, kein rumänischer Text mehr |
| Die Kampagne Ecoul Stringurilor: Start, Levelblatt, Stopp und Fortsetzen | Chromium mit Software-WebGL (ro, en, de, sr, yi) | keine Fehler, kein rumänischer Text mehr |
| Freies Spiel und Kampagne auf mehreren Browser-Engines | Chromium 158 · 110 · 102, Firefox 155 · 108, WebKit 26.6 (+ iPhone 14, Pixel 7) | ✓ |
| Saalabstimmung, Orchester, Pilot und Navigator in der eigenständigen Datei | Chromium ↔ Firefox ↔ WebKit, ntfy.sh | ✓ |
| Präsentationsseite in allen 27 Sprachen bei 360 px | Chromium | kein Überlaufen; Jiddisch von rechts nach links |
| Relative Links in den 27 READMEs und den Anleitungen | Skript | alle funktionieren |
| Offline-Modus (PWA) | zweiter Besuch, ohne Netzwerk | funktioniert |

## Was nicht geprüft wurde

- Nichts auf einem echten Telefon, mit einer echten GPU oder mit angehörtem Ton.
- Der Live-Spielstand (Punktestand, Warnung vor der Würfelkante, gezeichneter Atlas, bis zum Ende gespielte Lektionen).
- Die Übersetzungen in die 25 Sprachen außer Rumänisch und Englisch sind KI-gestützt und wurden nicht von Muttersprachlern geprüft; geringste Zuverlässigkeit: Romani, Krimtatarisch, Russinisch.
- Die Kopie auf claude.ai (Artefakt) bleibt nur Rumänisch und Englisch, ohne das Kit.
- Der Lauf in der CI auf GitHub.

<!-- traducere: de=automat -->
