# VERTIJ

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Montagne-russe prin unsprezece lumi fractale, într-un singur fișier HTML.**

Versiune: 1.1.0 · Ultima actualizare: 12 decembrie 2026 · Stadiu: experimental

![VERTIJ](assets/apollonian.jpg)

## Ce este

VERTIJ este o cursă 3D prin fractali desenați cu raza, care merge în browser: 13,2 km pe tur, unsprezece lumi, trei benzi, cristale, capcane, bucle și un cub de 729 de camere numerotate. Nu cere instalare, cont sau server și nu are reclame.

## Încearcă

- Online: deschide pagina de prezentare și apasă **Pornește cursa**. → <https://vertij.chiuta.ro/>
- Joc direct: <https://vertij.chiuta.ro/vertij.html>
- Campania *Ecoul Stringurilor*: <https://vertij.chiuta.ro/vertij.html?ec=1>
- Fără rețea: descarcă `vertij.html` și deschide-l într-un browser recent. Totul e în acel fișier.

## Ce conține

- **Unsprezece lumi**: Orizontul etern, Catedrala Apollonian, Orașul Menger, Flota Mandelbox, Templele Sierpinski, Grădina ta, Reciful giroid, Labirintul de cuburi, Grădina Mandelbulb, Julia cuaternionic, Hipercubul 4D.
- **Cursa**: benzi, salturi peste goluri, planare, bucle elicoidale, camere Hilbert, bifurcații, întoarcere cu 5 secunde.
- **Caleidoscopul**: trei cristale la rând pliază lumea în 3, 6, 8 sau 12 oglinzi.
- **Cubul**: numere de cameră ale căror sume de cifre sunt coordonate; numerele prime înseamnă capcane; marginea e ieșirea.
- **Atelierul**: editor de traseu, lumi dintr-un cuvânt, o fotografie sau un cântec, coduri de lume de dat mai departe.
- **Sunetul**: coloană sonoră generată, în sol minor la 85 BPM, sau fișierul tău audio.
- **Confort**: campanie, mod de relaxare, mod fără amețeală, cursă pe auz, mod foto, VR alăturat, cupolă 180°.
- **Ecoul Stringurilor**: o a doua campanie, cu 79 de trasee: câte unul pentru fiecare dimensiune, de la 0D până la Singularitatea Finală. Stadiile 1D–52D poartă și câte un capitol din romanul „Ecoul Stringurilor”.
- **Sub capotă**: fiecare lume are propriul program de shader, compilat în fundal: cursa pornește imediat pe o treaptă ușoară și urcă în calitate doar cât timp cadrele rămân rapide.

| | | |
|---|---|---|
| ![](assets/orizont.jpg) | ![](assets/menger.jpg) | ![](assets/camere.jpg) |
| ![](assets/mandelbulb.jpg) | ![](assets/hipercub.jpg) | ![](assets/shots/ro/joc.jpg) |

## Comenzi

Tactil: atingi stânga sau dreapta ca să schimbi banda, tragi ca să privești în jur. Tastatură: ← → bandă, ↑ ↓ viteză, Enter salt, Spațiu pauză, Q și E rotesc a patra dimensiune.

## Limite cunoscute

- Verificat în Chromium, Firefox și WebKit, toate cu redare software. Telefoanele reale, plăcile grafice reale și sunetul n-au fost încă probate.
- Interfața, pagina de prezentare și ghidul utilizatorului există în 27 de limbi. Traducerile sunt făcute cu ajutorul IA și n-au fost revizuite de vorbitori nativi; cele 19 limbi de după primele opt au fost verificate cel mai puțin.
- Votul sălii, pilotul cu navigator și orchestra merg și în fișierul de sine stătător: dispozitivele se leagă printr-un cod de sală și un releu compatibil ntfy (implicit ntfy.sh, care primește cel mult 250 de mesaje pe zi de la o adresă), iar pe aceeași rețea pot trece pe o legătură directă.
- Imaginea se mișcă repede și pulsează. Cine e sensibil la lumini intermitente sau la rău de mișcare să folosească modul „Fără amețeală” sau să evite aplicația.

## Documentație

[Ghidul utilizatorului (RO)](docs/GHID.md) · [Ghid (EN)](docs/GUIDE.md) · [Notă tehnică (RO)](docs/TEHNIC.md) · [Starea verificării](docs/VERIFICARE.md) · [Istoric versiuni](CHANGELOG.md)

## Construire

`cd src && python3 build.py` unește `page.html`, `scene.glsl` și `app.js` într-un singur fișier.

## Licență

Apache-2.0. © 2026 Alexandru-Ionuț Chiuță (Alexio). Proiect personal, nu un serviciu oficial. [LICENSE](LICENSE) · [NOTICE](NOTICE)

## Susținere

[Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings) · [chiuta.ro](https://chiuta.ro)
