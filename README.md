# VERTIJ

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**A roller coaster through eleven fractal worlds, in a single HTML file.**

Version: 1.1.0 · Last updated: 12 December 2026 · Status: experimental

![VERTIJ](assets/apollonian.jpg)

## What it is

VERTIJ is a 3D ride through raymarched fractals that runs in the browser: 13.2 km per lap, eleven worlds, three lanes, crystals, traps, loops and a cube of 729 numbered rooms. It needs no install, no account and no server, and it shows no ads.

## Try it

- Online: open the presentation page and press **Start the ride**. → <https://vertij.chiuta.ro/>
- Straight into the game: <https://vertij.chiuta.ro/vertij.html>
- Campaign *Ecoul Stringurilor*: <https://vertij.chiuta.ro/vertij.html?ec=1>
- Offline: download `vertij.html` and open it in a recent browser. Everything is in that one file.

## What is inside

- **Eleven worlds**: Eternal Horizon, Apollonian Cathedral, Menger City, Mandelbox Fleet, Sierpinski Temples, Your Garden, Gyroid Reef, Cube Maze, Mandelbulb Garden, Quaternion Julia, 4D Hypercube.
- **The ride**: lanes, jumps over gaps, gliding, helical loops, Hilbert chambers, forks, a 5-second rewind.
- **The kaleidoscope**: three crystals in a row fold the world into 3, 6, 8 or 12 mirrors.
- **The cube**: room numbers whose digit sums are coordinates; primes mean traps; the edge is the exit.
- **The workshop**: a track editor, worlds from a word, a photo or a song, world codes to share.
- **Sound**: a generated soundtrack in G minor at 85 BPM, or your own audio file.
- **Comfort**: campaign, relaxed mode, no-dizziness mode, audio-only ride, photo mode, VR side-by-side, 180° dome.
- **Ecoul Stringurilor**: a second campaign with 79 routes: one for every dimension, from 0D to the Final Singularity. Stages 1D–52D each carry a chapter of the novel “Ecoul Stringurilor”.
- **Under the hood**: each world has its own shader program, compiled in the background: the ride starts at once on a light tier and steps up in quality only while frames stay fast.

| | | |
|---|---|---|
| ![](assets/orizont.jpg) | ![](assets/menger.jpg) | ![](assets/camere.jpg) |
| ![](assets/mandelbulb.jpg) | ![](assets/hipercub.jpg) | ![](assets/shots/en/joc.jpg) |

## Controls

Touch: tap left or right to change lane, drag to look around. Keyboard: ← → lane, ↑ ↓ speed, Enter jump, Space pause, Q and E rotate the fourth dimension.

## Known limits

- Checked in Chromium, Firefox and WebKit, all with software rendering. Real phones, real graphics cards and sound have not been tried yet.
- The interface, the presentation page and the user guide exist in 27 languages. The translations are AI-assisted and have not been reviewed by native speakers; the 19 languages beyond the original eight have had the least checking.
- The hall vote, pilot and navigator, and the orchestra also work in the standalone file: devices link through a hall code and an ntfy-compatible relay (ntfy.sh by default, which accepts at most 250 messages a day from one address), and on the same network they can switch to a direct link.
- The picture moves fast and pulses. People sensitive to flashing lights or motion sickness should use “No dizziness” mode or avoid the app.

## Documentation

[User guide (RO)](docs/GHID.md) · [User guide (EN)](docs/GUIDE.md) · [Technical note (RO)](docs/TEHNIC.md) · [Verification status](docs/VERIFICARE.en.md) · [Changelog](CHANGELOG.md)

## Build

`cd src && python3 build.py` joins `page.html`, `scene.glsl` and `app.js` into one file.

## Licence

Apache-2.0. © 2026 Alexandru-Ionuț Chiuță (Alexio). A personal project, not an official service. [LICENSE](LICENSE) · [NOTICE](NOTICE)

## Support

[Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings) · [chiuta.ro](https://chiuta.ro)
