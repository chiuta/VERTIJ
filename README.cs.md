# VERTIJ

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Horská dráha jedenácti fraktálními světy v jediném souboru HTML.**

Verze: 1.1.0 · Poslední aktualizace: 12. prosince 2026 · Stav: experimentální

![VERTIJ](assets/apollonian.jpg)

## Co to je

VERTIJ je 3D jízda raymarchovanými fraktály, která běží v prohlížeči: 13,2 km na kolo, jedenáct světů, tři pruhy, krystaly, pasti, smyčky a krychle o 729 očíslovaných místnostech. Nepotřebuje instalaci, účet ani server a nezobrazuje reklamy.

## Vyzkoušej

- Online: otevři prezentační stránku a stiskni **Spustit jízdu**. → <https://vertij.chiuta.ro/>
- Přímo do hry: <https://vertij.chiuta.ro/vertij.html>
- Kampaň *Ecoul Stringurilor*: <https://vertij.chiuta.ro/vertij.html?ec=1>
- Offline: stáhni `vertij.html` a otevři ho v aktuálním prohlížeči. Všechno je v tomto jediném souboru.

## Co je uvnitř

- **Jedenáct světů**: Věčný obzor, Katedrála Apollonian, Město Menger, Flotila Mandelbox, Chrámy Sierpinski, Tvoje zahrada, Gyroidový útes, Labyrint z krychlí, Zahrada Mandelbulb, Kvaternionová Julia, Hyperkrychle 4D.
- **Jízda**: pruhy, skoky přes mezery, plachtění, šroubovicové smyčky, Hilbertovy místnosti, výhybky, přetočení o 5 sekund zpět.
- **Kaleidoskop**: tři krystaly za sebou přeloží svět do 3, 6, 8 nebo 12 zrcadel.
- **Krychle**: čísla místností, jejichž ciferné součty jsou souřadnice; prvočísla znamenají pasti; okraj je východ.
- **Dílna**: editor trati, světy ze slova, fotografie nebo písně, kódy světů ke sdílení.
- **Zvuk**: generovaný soundtrack v g moll při 85 BPM, nebo tvůj vlastní zvukový soubor.
- **Pohodlí**: kampaň, relaxační režim, režim bez závratí, jízda jen poslechem, foto režim, VR vedle sebe, kopule 180°.
- **Ecoul Stringurilor**: druhá kampaň se 79 trasami: jedna pro každou dimenzi, od 0D po Konečnou singularitu. Stupně 1D–52D nesou také po jedné kapitole románu „Ecoul Stringurilor“.
- **Pod kapotou**: každý svět má vlastní shaderový program, který se kompiluje na pozadí: jízda začne hned na lehkém stupni a kvalitu zvyšuje jen do té doby, dokud snímky zůstávají rychlé.

| | | |
|---|---|---|
| ![](assets/orizont.jpg) | ![](assets/menger.jpg) | ![](assets/camere.jpg) |
| ![](assets/mandelbulb.jpg) | ![](assets/hipercub.jpg) | ![](assets/shots/cs/joc.jpg) |

## Ovládání

Dotyk: klepnutím vlevo nebo vpravo změníš pruh, tažením se rozhlédneš. Klávesnice: ← → pruh, ↑ ↓ rychlost, Enter skok, mezerník pauza, Q a E otáčejí čtvrtým rozměrem.

## Známá omezení

- Ověřeno v prohlížečích Chromium, Firefox a WebKit, všude se softwarovým vykreslováním. Skutečné telefony, skutečné grafické karty a zvuk zatím vyzkoušeny nebyly.
- Rozhraní, prezentační stránka a uživatelská příručka existují v 27 jazycích. Překlady vznikly s pomocí umělé inteligence a nezkontrolovali je rodilí mluvčí; 19 jazyků nad původních osm bylo kontrolováno nejméně.
- Hlasování sálu, pilot s navigátorem a orchestr fungují i v samostatném souboru: zařízení se propojují kódem sálu a relé kompatibilním s ntfy (výchozí ntfy.sh, které přijme nejvýše 250 zpráv denně z jedné adresy) a ve stejné síti mohou přejít na přímé spojení.
- Obraz se rychle pohybuje a pulzuje. Lidé citliví na blikající světla nebo na nevolnost z pohybu by měli použít režim „Bez závratí“ nebo aplikaci nepoužívat.

## Dokumentace

[Uživatelská příručka (RO)](docs/GHID.md) · [Uživatelská příručka (EN)](docs/GUIDE.md) · [Technická poznámka (RO)](docs/TEHNIC.md) · [Stav ověření](docs/VERIFICARE.cs.md) · [Seznam změn](CHANGELOG.md)

## Sestavení

`cd src && python3 build.py` spojí `page.html`, `scene.glsl` a `app.js` do jednoho souboru.

## Licence

Apache-2.0. © 2026 Alexandru-Ionuț Chiuță (Alexio). Osobní projekt, ne oficiální služba. [LICENSE](LICENSE) · [NOTICE](NOTICE)

## Podpora

[Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings) · [chiuta.ro](https://chiuta.ro)

<!-- traducere: cs=automat -->
