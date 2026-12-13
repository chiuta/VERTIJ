# VERTIJ

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Montagne russe attraverso undici mondi frattali, in un solo file HTML.**

Versione: 1.1.0 · Ultimo aggiornamento: 12 dicembre 2026 · Stato: sperimentale

![VERTIJ](assets/apollonian.jpg)

## Che cos’è

VERTIJ è una corsa 3D attraverso frattali disegnati con il ray marching, che gira nel browser: 13,2 km per giro, undici mondi, tre corsie, cristalli, trappole, giri della morte e un cubo di 729 stanze numerate. Niente installazione, account, server o pubblicità.

## Provalo

- Online: apri la pagina di presentazione e premi **Avvia la corsa**. → <https://chiuta.github.io/VERTIJ/>
- Direttamente nel gioco: <https://vertij.chiuta.ro/vertij.html>
- Campagna *Ecoul Stringurilor*: <https://vertij.chiuta.ro/vertij.html?ec=1>
- Offline: scarica `vertij.html` e aprilo in un browser recente. È tutto in quel file.

## Che cosa contiene

- **Undici mondi**: Orizzonte eterno, Cattedrale di Apollonio, Città di Menger, Flotta Mandelbox, Templi di Sierpinski, Il tuo Giardino, Barriera giroide, Labirinto di cubi, Giardino Mandelbulb, Julia quaternionico, Ipercubo 4D.
- **La corsa**: corsie, salti sopra i vuoti, planate, giri elicoidali, camere di Hilbert, bivi, ritorno indietro di 5 secondi.
- **Il caleidoscopio**: tre cristalli di fila piegano il mondo in 3, 6, 8 o 12 specchi.
- **Il cubo**: numeri di stanza le cui somme delle cifre sono coordinate; i numeri primi indicano trappole; il bordo è l’uscita.
- **Il laboratorio**: editor del tracciato, mondi ricavati da una parola, una foto o una canzone, codici dei mondi da condividere.
- **Il suono**: colonna sonora generata in sol minore a 85 BPM, oppure il tuo file audio.
- **Comfort**: campagna, modalità rilassata, modalità senza vertigini, corsa a orecchio, modalità foto, VR affiancata, cupola a 180°.
- **Ecoul Stringurilor**: una seconda campagna con 79 tracciati: uno per ogni dimensione, da 0D fino alla Singolarità Finale. Gli stadi 1D–52D portano ciascuno un capitolo del romanzo «Ecoul Stringurilor».
- **Sotto il cofano**: ogni mondo ha il proprio programma di shader, compilato in background: la corsa parte subito su un livello leggero e sale di qualità solo finché i fotogrammi restano veloci.

| | | |
|---|---|---|
| ![](assets/orizont.jpg) | ![](assets/menger.jpg) | ![](assets/camere.jpg) |
| ![](assets/mandelbulb.jpg) | ![](assets/hipercub.jpg) | ![](assets/shots/it/joc.jpg) |

## Comandi

Touch: tocca a sinistra o a destra per cambiare corsia, trascina per guardarti intorno. Tastiera: ← → corsia, ↑ ↓ velocità, Invio salto, Spazio pausa, Q ed E ruotano la quarta dimensione.

## Limiti noti

- Verificato in Chromium, Firefox e WebKit, tutti con rendering software. Telefoni reali, schede grafiche reali e audio non sono ancora stati provati.
- L’interfaccia è in romeno e in inglese (2 su 8). I testi di aiuto lunghi sono solo in romeno.
- Il voto della sala, il pilota con navigatore e l’orchestra funzionano anche nel file autonomo: i dispositivi si collegano con un codice sala e un relè compatibile con ntfy (ntfy.sh per impostazione predefinita, che accetta al massimo 250 messaggi al giorno da un indirizzo) e, sulla stessa rete, possono passare a un collegamento diretto.
- L’immagine si muove in fretta e pulsa. Chi è sensibile alle luci intermittenti o alla chinetosi dovrebbe usare la modalità «Senza vertigini» o evitare l’applicazione.

## Documentazione

[Guida (RO)](docs/GHID.md) · [Guida (EN)](docs/GUIDE.md) · [Nota tecnica (RO)](docs/TEHNIC.md) · [Stato della verifica](docs/VERIFICARE.it.md) · [Cronologia](CHANGELOG.md)

## Compilazione

`cd src && python3 build.py` unisce `page.html`, `scene.glsl` e `app.js` in un solo file.

## Licenza

Apache-2.0. © 2026 Alexandru-Ionuț Chiuță (Alexio). Progetto personale, non un servizio ufficiale. [LICENSE](LICENSE) · [NOTICE](NOTICE)

## Sostegno

[Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings) · [chiuta.ro](https://chiuta.ro)

<!-- traducere: it=automat -->
