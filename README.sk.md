# VERTIJ

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Horská dráha jedenástimi fraktálovými svetmi v jedinom súbore HTML.**

Verzia: 1.1.0 · Posledná aktualizácia: 12. decembra 2026 · Stav: experimentálny

![VERTIJ](assets/apollonian.jpg)

## Čo to je

VERTIJ je 3D jazda raymarchovanými fraktálmi, ktorá beží v prehliadači: 13,2 km na kolo, jedenásť svetov, tri pruhy, kryštály, pasce, slučky a kocka s 729 očíslovanými miestnosťami. Nepotrebuje inštaláciu, účet ani server a nezobrazuje reklamy.

## Vyskúšaj

- Online: otvor prezentačnú stránku a stlač **Spustiť jazdu**. → <https://vertij.chiuta.ro/>
- Priamo do hry: <https://vertij.chiuta.ro/vertij.html>
- Kampaň *Ecoul Stringurilor*: <https://vertij.chiuta.ro/vertij.html?ec=1>
- Offline: stiahni `vertij.html` a otvor ho v aktuálnom prehliadači. Všetko je v tomto jedinom súbore.

## Čo je vnútri

- **Jedenásť svetov**: Večný obzor, Katedrála Apollonian, Mesto Menger, Flotila Mandelbox, Chrámy Sierpinski, Tvoja záhrada, Gyroidový útes, Labyrint z kociek, Záhrada Mandelbulb, Kvaterniónová Julia, Hyperkocka 4D.
- **Jazda**: pruhy, skoky cez medzery, plachtenie, skrutkovicové slučky, Hilbertove miestnosti, výhybky, pretočenie o 5 sekúnd späť.
- **Kaleidoskop**: tri kryštály za sebou preložia svet do 3, 6, 8 alebo 12 zrkadiel.
- **Kocka**: čísla miestností, ktorých ciferné súčty sú súradnice; prvočísla znamenajú pasce; okraj je východ.
- **Dielňa**: editor trate, svety zo slova, fotografie alebo piesne, kódy svetov na zdieľanie.
- **Zvuk**: generovaný soundtrack v g mol pri 85 BPM, alebo tvoj vlastný zvukový súbor.
- **Pohodlie**: kampaň, relaxačný režim, režim bez závratov, jazda len sluchom, fotorežim, VR vedľa seba, kupola 180°.
- **Ecoul Stringurilor**: druhá kampaň so 79 trasami: jedna pre každú dimenziu, od 0D po Konečnú singularitu. Stupne 1D–52D nesú aj po jednej kapitole románu „Ecoul Stringurilor“.
- **Pod kapotou**: každý svet má vlastný shaderový program, ktorý sa kompiluje na pozadí: jazda sa začne hneď na ľahkom stupni a kvalitu zvyšuje len dovtedy, kým snímky zostávajú rýchle.

| | | |
|---|---|---|
| ![](assets/orizont.jpg) | ![](assets/menger.jpg) | ![](assets/camere.jpg) |
| ![](assets/mandelbulb.jpg) | ![](assets/hipercub.jpg) | ![](assets/shots/sk/joc.jpg) |

## Ovládanie

Dotyk: klepnutím vľavo alebo vpravo zmeníš pruh, ťahaním sa poobzeráš. Klávesnica: ← → pruh, ↑ ↓ rýchlosť, Enter skok, medzerník pauza, Q a E otáčajú štvrtým rozmerom.

## Známe obmedzenia

- Overené v prehliadačoch Chromium, Firefox a WebKit, všade so softvérovým vykresľovaním. Skutočné telefóny, skutočné grafické karty a zvuk ešte neboli vyskúšané.
- Rozhranie, prezentačná stránka a používateľská príručka existujú v 27 jazykoch. Preklady vznikli s pomocou umelej inteligencie a neskontrolovali ich rodení hovoriaci; 19 jazykov nad pôvodných osem bolo kontrolovaných najmenej.
- Hlasovanie sály, pilot s navigátorom a orchester fungujú aj v samostatnom súbore: zariadenia sa spájajú kódom sály a relé kompatibilným s ntfy (predvolene ntfy.sh, ktoré prijme najviac 250 správ denne z jednej adresy) a v tej istej sieti môžu prejsť na priame spojenie.
- Obraz sa rýchlo pohybuje a pulzuje. Ľudia citliví na blikajúce svetlá alebo na nevoľnosť z pohybu by mali použiť režim „Bez závratov“ alebo aplikáciu nepoužívať.

## Dokumentácia

[Používateľská príručka (RO)](docs/GHID.md) · [Používateľská príručka (EN)](docs/GUIDE.md) · [Technická poznámka (RO)](docs/TEHNIC.md) · [Stav overenia](docs/VERIFICARE.sk.md) · [Zoznam zmien](CHANGELOG.md)

## Zostavenie

`cd src && python3 build.py` spojí `page.html`, `scene.glsl` a `app.js` do jedného súboru.

## Licencia

Apache-2.0. © 2026 Alexandru-Ionuț Chiuță (Alexio). Osobný projekt, nie oficiálna služba. [LICENSE](LICENSE) · [NOTICE](NOTICE)

## Podpora

[Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings) · [chiuta.ro](https://chiuta.ro)

<!-- traducere: sk=automat -->
