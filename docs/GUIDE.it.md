# VERTIJ: la guida per l’utente

Versione: 1.1.0 · Ultimo aggiornamento: 12 dicembre 2026 · [English](GUIDE.md) · [Română](GHID.md) · [Français](GUIDE.fr.md) · [Italiano](GUIDE.it.md) · [Español](GUIDE.es.md) · [Português](GUIDE.pt.md) · [Deutsch](GUIDE.de.md) · [Magyar](GUIDE.hu.md) · [Українська](GUIDE.uk.md) · [Romani čhib](GUIDE.rmy.md) · [Türkçe](GUIDE.tr.md) · [Qırımtatarca](GUIDE.crh.md) · [Русский](GUIDE.ru.md) · [Српски](GUIDE.sr.md) · [Slovenčina](GUIDE.sk.md) · [Български](GUIDE.bg.md) · [Hrvatski](GUIDE.hr.md) · [Ελληνικά](GUIDE.el.md) · [ייִדיש](GUIDE.yi.md) · [Čeština](GUIDE.cs.md) · [Polski](GUIDE.pl.md) · [Հայերեն](GUIDE.hy.md) · [Русиньскый язык](GUIDE.rue.md) · [Shqip](GUIDE.sq.md) · [Македонски](GUIDE.mk.md) · [Esperanto](GUIDE.eo.md) · [Latina](GUIDE.la.md)

## Prima di iniziare

L’immagine si muove veloce, ruota e pulsa. Se sei sensibile alle luci intermittenti o soffri il mal d’auto, premi **Senza vertigini** già nell’introduzione oppure non usare l’app. Fermati se avverti disagio.

Ti serve un browser recente con WebGL. Sui dispositivi poco potenti l’immagine passa da sola a una qualità più bassa e ti avvisa. Cambia la lingua dell’interfaccia da Menu → Impostazioni → Lingua (27 lingue).

## Lo schermo

- **In alto a sinistra**: il nome del mondo, i tre numeri della stanza, la scala, le coordinate nel cubo e, quando c’è, la missione o l’obiettivo del capitolo.
- **In alto a destra**: velocità, punteggio, catena di cristalli, vite, record e forza G.
- **In basso**: Freno, Salto, Turbo, Indietro 5 s, Pausa, Menu e il cursore 4D.

## Comandi

| Azione | Touch | Tastiera |
|---|---|---|
| Cambi corsia | tocchi a sinistra o a destra | ← → |
| Ti guardi intorno | trascini il dito | |
| Velocità | Freno, Turbo | ↓ ↑ |
| Salto | Salto | Invio |
| Pausa | Pausa | Spazio |
| Ruoti la quarta dimensione | cursore 4D | Q, E |
| In planata, sali o scendi | | ↑ ↓ |

## Come si gioca

1. **I cristalli** stanno su tre corsie e hanno tre colori. Tre di fila dello stesso colore avviano il **bonus caleidoscopio** per 12 secondi.
2. Durante il bonus il mondo si piega in 3, 6, 8 o 12 specchi (li scegli dal menu; più specchi, moltiplicatore più alto). Una sola fetta è vera; le altre mostrano le corsie spostate.
3. **I buchi** nel binario sono di due tipi: corti, che superi saltando, e lunghi, che superi planando.
4. **Gli scambi** ti spostano di un passo lungo uno degli assi del cubo.
5. **Gli anelli** e **le stanze di Hilbert** compaiono verso la fine di ogni mondo.
6. Alla fine del giro i mondi si rimescolano e la scala scende.

## Il cubo

Ogni stanza ha tre numeri. La somma delle cifre di ciascuno è una coordinata tra 10 e 18. Se uno dei numeri è **primo**, nella stanza c’è una trappola: cubo, laser o pareti. Le stanze le cui somme sono tutte divisibili per 3 sono sicure. Quando arrivi a 10 o a 18 su una coordinata, hai trovato l’uscita e il giro finisce prima, con un premio.

## Il menu

### La scheda Gioco

- **Campagna**: 11 capitoli che sbloccano le meccaniche una dopo l’altra. Finché un capitolo è in corso, il resto del menu è bloccato.
- **Ecoul Stringurilor**: una seconda campagna con 79 tracciati: uno per ogni dimensione, da 0D fino alla Singolarità Finale. Gli stadi 1D–52D portano ciascuno un capitolo del romanzo «Ecoul Stringurilor». Il pulsante nella scheda Gioco la avvia, la riprende o la ferma. Prima di ogni livello vedi la dimensione, il riassunto del capitolo e l’obiettivo. I progressi restano sul dispositivo e, quando fermi la campagna, torna il tuo tracciato di prima. Il mondo si costruisce gradino dopo gradino: a 0D vedi solo i cristalli, a 1D il binario appare come una linea sinuosa, a 2D la griglia, a 3D il reticolo di cubi e da 4D i mondi frattali. Da 1D, accanto al binario sta la creatura del capitolo: una linea, poi una figura piatta, poi un frattale che cresce con la dimensione. Da 5D sul binario compaiono porte con tanti lati quante sono le dimensioni dello stadio. Nei capitoli con un personaggio minaccioso, la creatura allunga un braccio sulla corsia dal suo lato: cambia corsia o salta. Lungo il binario vibrano delle stringhe: più alta è la dimensione, più sono numerose e più fitta è la loro onda.
- Sul telefono lo schermo resta acceso finché la corsa è in movimento; in pausa può spegnersi di nuovo.
- **Regista**: adatta il ritmo della corsa al tuo modo di giocare.
- **Modalità**: normale, relax, sfida, esperto.
- **Velocità**, **Zona successiva**, **Controllo** (tocco, volante, inclinazione), **Senza vertigini**, **Introduzione**.
- **Caleidoscopio** e **Simmetria bonus**: il tipo e il numero degli specchi.
- **Orario del cubo**: le trappole si spostano ogni 8 secondi.
- **Teoremi sul binario**: compiti con il crivello di Eratostene, Collatz e Fibonacci.
- **Tutto a tempo**: la velocità segue il ritmo della musica.
- **Duetto con il fantasma**: corri accanto al tuo giro migliore.
- **Cubo del giorno**: la stessa sfida per tutti, una volta al giorno.
- **Corsa a orecchio**: giochi solo con il suono.
- **Giro dimostrativo**: la corsa va avanti da sola.
- **Sala**: voto, pilota con navigatore e orchestra, per più dispositivi (vedi Limiti).

### La scheda Creazione

- **Editor del percorso**: disegni salite, curve e velocità a partire da armoniche; puoi ascoltarlo, allinearlo alle note, firmarlo o farlo passare per la **Prova dell’ingegnere**.
- **Mondi e codici**: scrivi il codice del tuo mondo, applichi quello di un altro, crei un mondo da una parola o da una foto, incroci due mondi, sposti il salvataggio su un altro dispositivo.
- **Lezione della zona**: quale frattale vedi e come si costruisce, con un cursore di iterazioni.
- **Modalità foto**, **Atlante della corsa**, **Storia del cammino**, **Mappa del cubo**, **Partitura degli echi**.
- **Libro sul binario**: incolli un testo o carichi un file .txt e lo ascolti letto durante la corsa.

### La scheda Impostazioni

- **Qualità**: auto, eco, ultra, cinema.
- **Vista VR affiancata**, **Cupola 180°**, **Schermo intero**, **Nascondi i comandi**.
- **Lingua**: 27 lingue, da scegliere da un elenco.
- **Suono e musica**, **Musica** («Orizzonte eterno» o «segue le colline»), **La tua musica da file**.
- **Tracce dei giri**, **Frattale iniziale**.
- **Registro di regolazione**: un riepilogo della tua corsa, che puoi copiare e inviare all’autore.

## I tuoi dati

Record, tracce e impostazioni restano sul dispositivo, nella memoria del browser. L’app non invia nulla da nessuna parte. Per spostarli usa **Scrivi il codice di salvataggio** e **Applica il salvataggio**.

## Limiti

- Verificato in Chromium, Firefox e WebKit, tutti con rendering software. Telefoni reali, schede grafiche reali e audio non sono ancora stati provati.
- Il voto della sala, il pilota con navigatore e l’orchestra funzionano anche nel file autonomo: i dispositivi si collegano con un codice sala e un relè compatibile con ntfy (ntfy.sh per impostazione predefinita, che accetta al massimo 250 messaggi al giorno da un indirizzo) e, sulla stessa rete, possono passare a un collegamento diretto.
- La variante d’immagine più semplice non ha le stanze di Hilbert né le tracce dei giri.
- Le traduzioni sono state fatte con l’aiuto dell’IA e non sono state riviste da madrelingua.

## Problemi e idee

<https://github.com/chiuta/VERTIJ/issues> oppure alexio@trom.tf. Aiuta molto se incolli anche il **Registro di regolazione**.

<!-- traducere: it=automat -->
