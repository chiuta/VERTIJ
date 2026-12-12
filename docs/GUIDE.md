# VERTIJ: user guide

Version: 1.1.0 · Last updated: 12 December 2026 · [English](GUIDE.md) · [Română](GHID.md) · [Français](GUIDE.fr.md) · [Italiano](GUIDE.it.md) · [Español](GUIDE.es.md) · [Português](GUIDE.pt.md) · [Deutsch](GUIDE.de.md) · [Magyar](GUIDE.hu.md) · [Українська](GUIDE.uk.md) · [Romani čhib](GUIDE.rmy.md) · [Türkçe](GUIDE.tr.md) · [Qırımtatarca](GUIDE.crh.md) · [Русский](GUIDE.ru.md) · [Српски](GUIDE.sr.md) · [Slovenčina](GUIDE.sk.md) · [Български](GUIDE.bg.md) · [Hrvatski](GUIDE.hr.md) · [Ελληνικά](GUIDE.el.md) · [ייִדיש](GUIDE.yi.md) · [Čeština](GUIDE.cs.md) · [Polski](GUIDE.pl.md) · [Հայերեն](GUIDE.hy.md) · [Русиньскый язык](GUIDE.rue.md) · [Shqip](GUIDE.sq.md) · [Македонски](GUIDE.mk.md) · [Esperanto](GUIDE.eo.md) · [Latina](GUIDE.la.md)

## Before you start

The picture moves fast, rolls and pulses. If you are sensitive to flashing lights or motion sickness, press **No dizziness** in the intro or do not use the app. Stop if you feel unwell.

You need a recent browser with WebGL. On weak devices the picture drops to a lower quality by itself and tells you so. Change the interface language in Menu → Settings → Language (27 languages).

## The screen

- **Top left**: world name, the room's three numbers, scale, cube coordinates and, when active, the mission or chapter goal.
- **Top right**: speed, score, crystal chain, lives, record and G-force.
- **Bottom**: Brake, Jump, Turbo, Back 5 s, Pause, Menu and the 4D slider.

## Controls

| Action | Touch | Keyboard |
|---|---|---|
| Change lane | tap left or right | ← → |
| Look around | drag | |
| Speed | Brake, Turbo | ↓ ↑ |
| Jump | Jump | Enter |
| Pause | Pause | Space |
| Rotate the fourth dimension | 4D slider | Q, E |
| Climb or dive while gliding | | ↑ ↓ |

## How to play

1. **Crystals** sit on three lanes and come in three colours. Three of one colour in a row start the **kaleidoscope bonus** for 12 seconds.
2. During the bonus the world folds into 3, 6, 8 or 12 mirrors (your choice in the menu; more mirrors, higher multiplier). Only one wedge is real; the others show shifted lanes.
3. **Gaps** in the rail are short (jump) or long (glide).
4. **Forks** move you one step along one axis of the cube.
5. **Loops** and **Hilbert chambers** come near the end of each world.
6. At the end of a lap the worlds are reshuffled and the scale drops.

## The cube

Every room has three numbers. The digit sum of each is a coordinate between 10 and 18. If one of the numbers is **prime**, the room holds a trap: a cube, a laser or walls. Rooms whose sums are all divisible by 3 are safe. Reach 10 or 18 on any coordinate and you have found the exit: the lap ends early, with a prize.

## The menu

**Game**: Campaign (11 chapters; the rest of the menu is locked while a chapter runs), Director, Mode (normal, relaxed, challenge, expert), Speed, Next zone, Control, No dizziness, Intro, Kaleidoscope and Bonus symmetry, Cube schedule (traps move every 8 seconds), Theorems on the rail, Everything on the beat, Duet with the ghost, Daily cube, Audio-only ride, Demo tour, Hall.

**Ecoul Stringurilor**: a second campaign with 79 routes: one for every dimension, from 0D to the Final Singularity. Stages 1D–52D each carry a chapter of the novel “Ecoul Stringurilor”. The button in the Game tab starts, resumes or stops it. Before each level you see the dimension, the chapter summary and the objective. Progress stays on your device, and when you stop the campaign your previous track comes back. The world is built step by step: at 0D you see only the crystals, at 1D the rail appears as a winding line, at 2D the grid, at 3D the lattice of cubes, and from 4D the fractal worlds. From 1D on, the chapter’s creature stands beside the rail: a line, then a flat figure, then a fractal that grows with the dimension. From 5D on, gates appear on the rail with as many sides as the stage has dimensions. In chapters with a threatening character, the creature stretches an arm across the lane on its side: move to another lane or jump. Strings vibrate alongside the rail: the higher the dimension, the more of them there are and the tighter their wave.

On a phone, the screen stays on while the ride is running; when paused it can turn off again.

**Create**: Track editor, Worlds and codes (share a world, build one from a word or a photo, cross two worlds, move your save), Zone lesson, Photo mode, Ride atlas, Story of the road, Cube map, Echo score, Book on the rail.

**Settings**: Quality (auto, eco, ultra, cinema), VR side-by-side, 180° dome, Full screen, Hide controls, Language (27, from a list), Sound and music, Your music from a file, Lap trails, Tuning log.

## Your data

Records, trails and settings stay on the device, in browser storage. The app sends nothing anywhere. To move them, use the save code in Worlds and codes.

## Limits

- Checked in Chromium, Firefox and WebKit, all with software rendering. Real phones, real graphics cards and sound have not been tried yet.
- The hall vote, pilot and navigator, and the orchestra also work in the standalone file: devices link through a hall code and an ntfy-compatible relay (ntfy.sh by default, which accepts at most 250 messages a day from one address), and on the same network they can switch to a direct link.
- The simplest picture variant has no Hilbert chambers and no lap trails.
- The translations are AI-assisted and have not been reviewed by native speakers.

## Problems and ideas

<https://github.com/chiuta/VERTIJ/issues> or alexio@trom.tf. Pasting the **Tuning log** helps a lot.
