# VERTIJ

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Slitë ruse nëpër njëmbëdhjetë botë fraktale, në një skedar të vetëm HTML.**

Versioni: 1.1.0 · Përditësimi i fundit: 12 dhjetor 2026 · Gjendja: eksperimentale

![VERTIJ](assets/apollonian.jpg)

## Çfarë është

VERTIJ është një udhëtim 3D nëpër fraktale të vizatuara me raymarching, që funksionon në shfletues: 13,2 km për xhiro, njëmbëdhjetë botë, tri korsi, kristale, kurthe, laqe dhe një kub me 729 dhoma të numëruara. Nuk kërkon instalim, llogari apo server dhe nuk shfaq reklama.

## Provoje

- Online: hap faqen e prezantimit dhe shtyp **Nis udhëtimin**. → <https://vertij.chiuta.ro/>
- Drejtpërdrejt në lojë: <https://vertij.chiuta.ro/vertij.html>
- Fushata *Ecoul Stringurilor*: <https://vertij.chiuta.ro/vertij.html?ec=1>
- Offline: shkarko `vertij.html` dhe hape në një shfletues të ri. Gjithçka është në atë skedar të vetëm.

## Çfarë ka brenda

- **Njëmbëdhjetë botë**: Horizonti i përjetshëm, Katedralja Apollonian, Qyteti Menger, Flota Mandelbox, Tempujt Sierpinski, Kopshti yt, Shkëmbi koralor i xhiroidit, Labirinti i kubeve, Kopshti Mandelbulb, Julia kuaternionike, Hiperkubi 4D.
- **Udhëtimi**: korsi, kërcime mbi zbrazëti, rrëshqitje, laqe spirale, dhoma Hilbert, degëzime, kthim prapa 5 sekonda.
- **Kaleidoskopi**: tri kristale me radhë e palosin botën në 3, 6, 8 ose 12 pasqyra.
- **Kubi**: numra dhomash, shumat e shifrave të të cilëve janë koordinata; numrat e thjeshtë do të thotë kurthe; skaji është dalja.
- **Punishtja**: redaktor shtegu, botë nga një fjalë, një foto ose një këngë, kode botësh për t'i ndarë.
- **Zëri**: një ritëm zanor i gjeneruar në sol minor me 85 BPM, ose skedari yt audio.
- **Rehati**: fushatë, mënyrë çlodhjeje, mënyrë pa marramendje, udhëtim vetëm me vesh, modaliteti foto, VR krah për krah, kupolë 180°.
- **Ecoul Stringurilor**: një fushatë e dytë me 79 shtigje: nga një për çdo dimension, nga 0D deri te Singulariteti Përfundimtar. Stadet 1D–52D mbajnë edhe nga një kapitull të romanit “Ecoul Stringurilor”.
- **Nën kapuç**: çdo botë ka programin e vet të shader-it, të kompiluar në sfond: udhëtimi nis menjëherë në një shkallë të lehtë dhe e ngre cilësinë vetëm për sa kohë kuadrot mbeten të shpejta.

| | | |
|---|---|---|
| ![](assets/orizont.jpg) | ![](assets/menger.jpg) | ![](assets/camere.jpg) |
| ![](assets/mandelbulb.jpg) | ![](assets/hipercub.jpg) | ![](assets/shots/sq/joc.jpg) |

## Komandat

Prekje: prek majtas ose djathtas për të ndërruar korsinë, zvarrit për të parë përreth. Tastierë: ← → korsia, ↑ ↓ shpejtësia, Enter kërcim, Hapësira pauzë, Q dhe E rrotullojnë dimensionin e katërt.

## Kufizime të njohura

- Verifikuar në Chromium, Firefox dhe WebKit, kudo me paraqitje softuerike. Telefonat e vërtetë, kartat grafike të vërteta dhe zëri nuk janë provuar ende.
- Ndërfaqja, faqja e prezantimit dhe udhëzuesi i përdoruesit ekzistojnë në 27 gjuhë. Përkthimet janë bërë me ndihmën e IA-së dhe nuk janë shqyrtuar nga folës amtarë; 19 gjuhët përtej tetë të parave janë kontrolluar më pak.
- Votimi i sallës, piloti me navigator dhe orkestra punojnë edhe në skedarin e pavarur: pajisjet lidhen me një kod salle dhe një rele të përputhshme me ntfy (si parazgjedhje ntfy.sh, që pranon më së shumti 250 mesazhe në ditë nga një adresë) dhe, në të njëjtin rrjet, mund të kalojnë në lidhje të drejtpërdrejtë.
- Figura lëviz shpejt dhe pulson. Njerëzit e ndjeshëm ndaj dritave që vezullojnë ose me sëmundje udhëtimi duhet të përdorin mënyrën „Pa marramendje” ose ta shmangin aplikacionin.

## Dokumentacioni

[Udhëzuesi i përdoruesit (RO)](docs/GHID.md) · [Udhëzuesi i përdoruesit (EN)](docs/GUIDE.md) · [Shënim teknik (RO)](docs/TEHNIC.md) · [Gjendja e verifikimit](docs/VERIFICARE.sq.md) · [Historiku i versioneve](CHANGELOG.md)

## Ndërtimi

`cd src && python3 build.py` bashkon `page.html`, `scene.glsl` dhe `app.js` në një skedar të vetëm.

## Licenca

Apache-2.0. © 2026 Alexandru-Ionuț Chiuță (Alexio). Projekt personal, jo shërbim zyrtar. [LICENSE](LICENSE) · [NOTICE](NOTICE)

## Mbështetje

[Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings) · [chiuta.ro](https://chiuta.ro)

<!-- traducere: sq=automat -->
