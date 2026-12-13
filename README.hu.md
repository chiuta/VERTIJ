# VERTIJ

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Hullámvasút tizenegy fraktálvilágon át, egyetlen HTML-fájlban.**

Verzió: 1.1.0 · Utolsó frissítés: 2026. december 12. · Állapot: kísérleti

![VERTIJ](assets/apollonian.jpg)

## Mi ez

A VERTIJ egy böngészőben futó 3D-s menet sugárléptetéssel rajzolt fraktálokon át: körönként 13,2 km, tizenegy világ, három sáv, kristályok, csapdák, hurkok és egy 729 számozott szobából álló kocka. Nem kell hozzá telepítés, fiók vagy szerver, és nincs benne reklám.

## Kipróbálás

- Online: nyisd meg a bemutatóoldalt, és nyomd meg az **Indulás** gombot. → <https://chiuta.github.io/VERTIJ/>
- Közvetlenül a játékba: <https://vertij.chiuta.ro/vertij.html>
- Kampány *Ecoul Stringurilor*: <https://vertij.chiuta.ro/vertij.html?ec=1>
- Hálózat nélkül: töltsd le a `vertij.html` fájlt, és nyisd meg egy friss böngészőben. Minden ebben az egy fájlban van.

## Mi van benne

- **Tizenegy világ**: Örök horizont, Apollóniosz-katedrális, Menger-város, Mandelbox-flotta, Sierpiński-templomok, A te kerted, Giroid zátony, Kockalabirintus, Mandelbulb-kert, Kvaternió-Julia, 4D hiperkocka.
- **A menet**: sávok, ugrások a hézagok fölött, siklás, csavart hurkok, Hilbert-kamrák, elágazások, 5 másodperces visszalépés.
- **A kaleidoszkóp**: három kristály egymás után 3, 6, 8 vagy 12 tükörbe hajtja a világot.
- **A kocka**: szobaszámok, amelyek számjegyösszegei koordináták; a prímek csapdát jelentenek; a perem a kijárat.
- **A műhely**: pályaszerkesztő, világok egy szóból, fényképből vagy dalból, megosztható világkódok.
- **A hang**: generált zene g-mollban, 85 BPM-mel, vagy a saját hangfájlod.
- **Kényelem**: kampány, pihentető mód, szédülésmentes mód, hallás utáni menet, fotómód, egymás melletti VR-nézet, 180°-os kupola.
- **Ecoul Stringurilor**: egy második kampány 79 pályával: minden dimenzióhoz egy, a 0D-től a Végső Szingularitásig. Az 1D–52D szakaszok az „Ecoul Stringurilor” című regény egy-egy fejezetét is hordozzák.
- **A motorháztető alatt**: minden világnak saját shaderprogramja van, amely a háttérben fordul le: a menet azonnal elindul egy könnyű fokozaton, és csak addig lép feljebb minőségben, amíg a képkockák gyorsak maradnak.

| | | |
|---|---|---|
| ![](assets/orizont.jpg) | ![](assets/menger.jpg) | ![](assets/camere.jpg) |
| ![](assets/mandelbulb.jpg) | ![](assets/hipercub.jpg) | ![](assets/shots/hu/joc.jpg) |

## Irányítás

Érintés: balra vagy jobbra koppintva sávot váltasz, húzással körülnézel. Billentyűzet: ← → sáv, ↑ ↓ sebesség, Enter ugrás, Szóköz szünet, a Q és az E a negyedik dimenziót forgatja.

## Ismert korlátok

- Ellenőrizve Chromiumban, Firefoxban és WebKitben, mindenhol szoftveres megjelenítéssel. Valódi telefonokon, valódi grafikus kártyákon és hanggal még nem volt kipróbálva.
- A felület románul és angolul érhető el (8-ból 2). A hosszú súgószövegek csak románul.
- A teremszavazás, a pilóta navigátorral és a zenekar az önálló fájlban is működik: az eszközök teremkóddal és egy ntfy-kompatibilis relével kapcsolódnak (alapértelmezés: ntfy.sh, amely egy címről naponta legfeljebb 250 üzenetet fogad), azonos hálózaton pedig közvetlen kapcsolatra válthatnak.
- A kép gyorsan mozog és lüktet. Aki érzékeny a villogó fényre vagy a mozgásbetegségre, használja a „Szédülés nélkül” módot, vagy kerülje az alkalmazást.

## Dokumentáció

[Útmutató (RO)](docs/GHID.md) · [Útmutató (EN)](docs/GUIDE.md) · [Műszaki jegyzet (RO)](docs/TEHNIC.md) · [Ellenőrzési állapot](docs/VERIFICARE.hu.md) · [Verziótörténet](CHANGELOG.md)

## Összeállítás

A `cd src && python3 build.py` egyetlen fájllá fűzi a `page.html`, a `scene.glsl` és az `app.js` fájlt.

## Licenc

Apache-2.0. © 2026 Alexandru-Ionuț Chiuță (Alexio). Személyes projekt, nem hivatalos szolgáltatás. [LICENSE](LICENSE) · [NOTICE](NOTICE)

## Támogatás

[Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings) · [chiuta.ro](https://chiuta.ro)

<!-- traducere: hu=automat -->
