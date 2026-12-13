# VERTIJ

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Eine Achterbahn durch elf fraktale Welten, in einer einzigen HTML-Datei.**

Version: 1.1.0 · Zuletzt aktualisiert: 12. Dezember 2026 · Stand: experimentell

![VERTIJ](assets/apollonian.jpg)

## Was es ist

VERTIJ ist eine 3D-Fahrt durch per Raymarching gezeichnete Fraktale, die im Browser läuft: 13,2 km pro Runde, elf Welten, drei Spuren, Kristalle, Fallen, Loopings und ein Würfel aus 729 nummerierten Räumen. Keine Installation, kein Konto, kein Server, keine Werbung.

## Ausprobieren

- Online: die Präsentationsseite öffnen und **Fahrt starten** drücken. → <https://chiuta.github.io/VERTIJ/>
- Direkt ins Spiel: <https://vertij.chiuta.ro/vertij.html>
- Kampagne *Ecoul Stringurilor*: <https://vertij.chiuta.ro/vertij.html?ec=1>
- Offline: `vertij.html` herunterladen und in einem aktuellen Browser öffnen. Alles steckt in dieser einen Datei.

## Was drin ist

- **Elf Welten**: Ewiger Horizont, Apollonische Kathedrale, Menger-Stadt, Mandelbox-Flotte, Sierpinski-Tempel, Dein Garten, Gyroid-Riff, Würfellabyrinth, Mandelbulb-Garten, Quaternionen-Julia, 4D-Hyperwürfel.
- **Die Fahrt**: Spuren, Sprünge über Lücken, Gleiten, Schraubenloopings, Hilbert-Kammern, Abzweigungen, 5 Sekunden zurück.
- **Das Kaleidoskop**: drei Kristalle in Folge falten die Welt in 3, 6, 8 oder 12 Spiegel.
- **Der Würfel**: Raumnummern, deren Quersummen Koordinaten sind; Primzahlen bedeuten Fallen; der Rand ist der Ausgang.
- **Die Werkstatt**: Streckeneditor, Welten aus einem Wort, einem Foto oder einem Lied, Weltcodes zum Weitergeben.
- **Der Klang**: erzeugter Soundtrack in g-Moll bei 85 BPM oder die eigene Audiodatei.
- **Komfort**: Kampagne, Entspannungsmodus, Modus ohne Schwindel, Fahrt nach Gehör, Fotomodus, VR nebeneinander, 180°-Kuppel.
- **Ecoul Stringurilor**: eine zweite Kampagne mit 79 Strecken: eine für jede Dimension, von 0D bis zur letzten Singularität. Die Stufen 1D–52D tragen außerdem je ein Kapitel des Romans „Ecoul Stringurilor“.
- **Unter der Haube**: jede Welt hat ihr eigenes Shader-Programm, das im Hintergrund kompiliert wird: Die Fahrt beginnt sofort auf einer leichten Stufe und steigt nur in der Qualität, solange die Bilder schnell bleiben.

| | | |
|---|---|---|
| ![](assets/orizont.jpg) | ![](assets/menger.jpg) | ![](assets/camere.jpg) |
| ![](assets/mandelbulb.jpg) | ![](assets/hipercub.jpg) | ![](assets/shots/de/joc.jpg) |

## Steuerung

Touch: links oder rechts tippen wechselt die Spur, Ziehen dreht den Blick. Tastatur: ← → Spur, ↑ ↓ Tempo, Eingabe Sprung, Leertaste Pause, Q und E drehen die vierte Dimension.

## Bekannte Grenzen

- Geprüft in Chromium, Firefox und WebKit, jeweils mit Software-Rendering. Echte Handys, echte Grafikkarten und der Ton wurden noch nicht ausprobiert.
- Die Oberfläche gibt es auf Rumänisch und Englisch (2 von 8). Lange Hilfetexte nur auf Rumänisch.
- Saalabstimmung, Pilot mit Navigator und Orchester funktionieren auch in der eigenständigen Datei: Die Geräte verbinden sich über einen Saalcode und ein ntfy-kompatibles Relais (standardmäßig ntfy.sh, das höchstens 250 Nachrichten pro Tag von einer Adresse annimmt) und können im selben Netz auf eine direkte Verbindung wechseln.
- Das Bild bewegt sich schnell und pulsiert. Wer empfindlich auf Flackerlicht oder Bewegungsübelkeit reagiert, sollte den Modus „Ohne Schwindel“ nutzen oder die App meiden.

## Dokumentation

[Handbuch (RO)](docs/GHID.md) · [Handbuch (EN)](docs/GUIDE.md) · [Technische Notiz (RO)](docs/TEHNIC.md) · [Prüfstatus](docs/VERIFICARE.de.md) · [Versionsverlauf](CHANGELOG.md)

## Bauen

`cd src && python3 build.py` fügt `page.html`, `scene.glsl` und `app.js` zu einer Datei zusammen.

## Lizenz

Apache-2.0. © 2026 Alexandru-Ionuț Chiuță (Alexio). Ein persönliches Projekt, kein offizieller Dienst. [LICENSE](LICENSE) · [NOTICE](NOTICE)

## Unterstützung

[Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings) · [chiuta.ro](https://chiuta.ro)

<!-- traducere: de=automat -->
