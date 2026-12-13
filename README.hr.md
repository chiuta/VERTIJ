# VERTIJ

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Tobogan kroz jedanaest fraktalnih svjetova, u jednoj HTML datoteci.**

Verzija: 1.1.0 · Zadnje ažuriranje: 12. prosinca 2026. · Stanje: eksperimentalno

![VERTIJ](assets/apollonian.jpg)

## Što je to

VERTIJ je 3D vožnja kroz fraktale iscrtane praćenjem zraka (raymarching), koja radi u pregledniku: 13,2 km po krugu, jedanaest svjetova, tri trake, kristali, zamke, petlje i kub od 729 numeriranih soba. Ne traži instalaciju, račun ni poslužitelj, i ne prikazuje reklame.

## Isprobaj

- Na mreži: otvori stranicu za predstavljanje i pritisni **Pokreni vožnju**. → <https://vertij.chiuta.ro/>
- Izravno u igru: <https://vertij.chiuta.ro/vertij.html>
- Kampanja *Ecoul Stringurilor*: <https://vertij.chiuta.ro/vertij.html?ec=1>
- Izvan mreže: preuzmi `vertij.html` i otvori je u novijem pregledniku. Sve je u toj jednoj datoteci.

## Što je unutra

- **Jedanaest svjetova**: Vječni obzor, Katedrala Apollonian, Grad Menger, Flota Mandelbox, Hramovi Sierpinski, Tvoj vrt, Giroidni greben, Labirint kocki, Vrt Mandelbulb, Kvaternionska Julia, 4D hiperkocka.
- **Vožnja**: trake, skokovi preko praznina, lebdenje, spiralne petlje, Hilbertove sobe, skretnice, premotavanje od 5 sekundi.
- **Kaleidoskop**: tri kristala zaredom savijaju svijet u 3, 6, 8 ili 12 zrcala.
- **Kub**: brojevi soba čiji su zbrojevi znamenki koordinate; prosti brojevi znače zamke; rub je izlaz.
- **Radionica**: uređivač trase, svjetovi od riječi, fotografije ili pjesme, kodovi svjetova za dijeljenje.
- **Zvuk**: generirana zvučna podloga u g-molu na 85 BPM, ili tvoja audiodatoteka.
- **Udobnost**: kampanja, način opuštanja, način bez vrtoglavice, vožnja po sluhu, foto-način, VR jedno pored drugog, kupola 180°.
- **Ecoul Stringurilor**: druga kampanja sa 79 trasa: po jedna za svaku dimenziju, od 0D do Konačne singularnosti. Stadiji 1D–52D nose i po jedno poglavlje romana „Ecoul Stringurilor“.
- **Ispod haube**: svaki svijet ima vlastiti shaderski program koji se prevodi u pozadini: vožnja počinje odmah na laganom stupnju i podiže kvalitetu samo dok sličice ostaju brze.

| | | |
|---|---|---|
| ![](assets/orizont.jpg) | ![](assets/menger.jpg) | ![](assets/camere.jpg) |
| ![](assets/mandelbulb.jpg) | ![](assets/hipercub.jpg) | ![](assets/shots/hr/joc.jpg) |

## Naredbe

Dodir: dodirni lijevo ili desno da promijeniš traku, povuci da se obazreš. Tipkovnica: ← → traka, ↑ ↓ brzina, Enter skok, razmaknica pauza, Q i E okreću četvrtu dimenziju.

## Poznata ograničenja

- Provjereno u Chromiumu, Firefoxu i WebKitu, svugdje sa softverskim iscrtavanjem. Pravi telefoni, prave grafičke kartice i zvuk još nisu isprobani.
- Sučelje, stranica za predstavljanje i vodič za korisnike postoje na 27 jezika. Prijevodi su nastali uz pomoć umjetne inteligencije i nisu ih pregledali izvorni govornici; 19 jezika izvan izvornih osam najmanje je provjeravano.
- Glasanje dvorane, pilot s navigatorom i orkestar rade i u samostalnoj datoteci: uređaji se povezuju kodom dvorane i relejem kompatibilnim s ntfy (zadano ntfy.sh, koji prima najviše 250 poruka dnevno s jedne adrese), a na istoj mreži mogu prijeći na izravnu vezu.
- Slika se brzo kreće i pulsira. Osobe osjetljive na treptava svjetla ili na mučninu od kretanja trebale bi koristiti način „Bez vrtoglavice“ ili izbjegavati aplikaciju.

## Dokumentacija

[Vodič za korisnike (RO)](docs/GHID.md) · [Vodič za korisnike (EN)](docs/GUIDE.md) · [Tehnička bilješka (RO)](docs/TEHNIC.md) · [Stanje provjere](docs/VERIFICARE.hr.md) · [Povijest promjena](CHANGELOG.md)

## Izgradnja

`cd src && python3 build.py` spaja `page.html`, `scene.glsl` i `app.js` u jednu datoteku.

## Licenca

Apache-2.0. © 2026 Alexandru-Ionuț Chiuță (Alexio). Osobni projekt, a ne službena usluga. [LICENSE](LICENSE) · [NOTICE](NOTICE)

## Podrška

[Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings) · [chiuta.ro](https://chiuta.ro)

<!-- traducere: hr=automat -->
