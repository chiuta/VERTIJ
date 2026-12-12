# VERTIJ: notă tehnică

Versiune: 1.1.0 · Ultima actualizare: 12 decembrie 2026

## Fișiere

| Fișier | Rol |
|---|---|
| `vertij.html` | Aplicația, un singur fișier. Se construiește din `src/`. |
| `lang/*.js` | Pachetele de limbă ale aplicației (25 de limbi; româna și engleza sunt în fișier) și textele paginii de prezentare (`site-*.js`). |
| `index.html` | Pagina de prezentare, în 27 de limbi (8 în pagină, 19 în `lang/site-*.js`). |
| `src/page.html` | Scheletul HTML și CSS, shaderele de acumulare, estompare și compunere, plus blocul fff-kit (transparență, accesibilitate, copie de siguranță). |
| `src/scene.glsl` | Shaderul scenei: fractalii, șina, materialele, lumina. |
| `src/app.js` | Toată logica: joc, sunet, meniu, editor, coduri, campania Ecoul Stringurilor. |
| `src/build.py` | Înlocuiește `{{SCENE}}` și `{{JS}}` din `page.html`, scrie `vertij.html` și reface sigiliile: hash-ul CSP al scriptului principal, mărimea, `sha256`, `data-fff-hash` și `app.json`. |
| `sw.js`, `manifest.webmanifest` | Folosire fără rețea și instalare ca aplicație web. |

Construire: `python3 src/build.py`. Nu există dependențe și nici pas de împachetare. Rezultatul e identic, octet cu octet, cu fișierul publicat. Kitul fff-kit din `page.html` se actualizează cu unealta lui, care nu se află în acest depozit. Dacă schimbi scriptul din `index.html`, hash-ul lui din politica de securitate a paginii trebuie recalculat de mână.

## Imaginea

- WebGL 1, un singur triunghi pe tot ecranul. Scena e o funcție de distanță cu semn, parcursă cu raza.
- Traseul e o funcție `path(z)`: o sumă de sinusuri sau 12 armonice venite din editor. În jurul lui se sapă un tub cu raza 2,2, ca drumul să fie mereu liber.
- Un tur are 13 200 m: 11 zone de câte 1 200 m, cu o poartă la fiecare 40 m (330 de porți).
- Trecerile: scenă → acumulare între cadre → două treceri de estompare pentru strălucire → compunere (netezire a muchiilor, estompare de mișcare, aberație cromatică, adâncime de câmp în modul foto).
- Trepte de calitate: auto (rezoluție dinamică), eco, ultra, cinema (umbre, reflexii și refracții parcurse cu raza, lumină volumetrică).
- Fiecare lume are propriul program de shader (`#define ZONE`), în trei variante de complexitate. Programul se compilează fără să blocheze pagina (`KHR_parallel_shader_compile`, unde există), iar cel al lumii următoare se pregătește la 3 secunde după intrarea într-o lume.
- Pornirea: primele cadre se desenează la rezoluție mică; la prima vizită cursa începe pe varianta cea mai simplă și urcă o treaptă când cadrele sunt rapide; dacă în următoarele 120 de cadre unul trece de 48 ms, revine și nu mai încearcă. Reușita se ține minte în `vertij.tier0`.
- Pe „auto”, imaginea are un buget de 650 000 de pixeli. Rezoluția se judecă o dată la 24 de cadre, pe media timpului de cadru: sub 24 ms urcă cu 6–12 %, peste 36 ms coboară cu 8 %, iar un cadru de peste 90 ms o taie pe loc cu 20 %. Nu coboară sub 0,3; dacă nici așa nu ajunge, se schimbă treapta de shader.
- Cât timp cursa merge, pagina ține ecranul aprins cu `navigator.wakeLock` (Chrome 84+, Safari 16.4+, Firefox 126+); la pauză îl eliberează. Pe browsere fără această interfață redă în buclă un video de 2,5 KB, mut, pus în pagină ca `data:`; e metoda obișnuită pentru iOS vechi și nu a fost probată pe un aparat real.
- Dacă un cadru durează peste 45 ms timp de 3 secunde, aplicația trece pe eco, apoi pe varianta simplă. Varianta simplă nu are camerele Hilbert și urmele turelor.
- La pierderea contextului WebGL pagina se reîncarcă la rezoluție mică. Erorile de shader apar pe ecran, nu doar în consolă.
- O textură de date de 1024×4 ține starea cristalelor, stelele constelației și urmele turelor.
- O trecere de sondare redă 4 pixeli cu distanța până la fractal în jurul vagonetului; din ea vine contactul în timpul planării. Citirea ei se face înaintea desenării scenei, ca procesorul să nu aștepte tot cadrul.

## Regulile cubului

- Fiecare cameră are trei numere de câte trei cifre. Suma cifrelor fiecăruia e o coordonată între 10 și 18, deci cubul are 9 × 9 × 9 = 729 de camere.
- O capcană e anunțată de un număr prim (de la turul al doilea, și de o putere de număr prim).
- Sumele de cifre divizibile cu 3 nu pot da numere prime, așa că acele camere sunt sigure.
- O bifurcație schimbă o coordonată cu 1. La marginea 10 sau 18 e ieșirea din cub.

## Ecoul Stringurilor

- 79 de stadii: 0D–60D una câte una, apoi 18 trepte care cuprind intervale, de la 61–70D până la „Dincolo de Absolut-∞”, Singularitatea Finală. Numele și descrierile dimensiunilor vin de pe centrulstring.com; stadiile 1D–52D poartă și titlul și rezumatul capitolului corespunzător din roman.
- Fiecare stadiu își calculează traseul dintr-o sămânță fixă (numărul stadiului), deci e același pentru toată lumea: 0D și 1D sunt drepte, 2D cotește doar în plan, iar de la 3D în sus numărul de armonice crește. Cuvântul-cheie al stadiului alege lumea, nuanța și amplitudinea: mică pentru liniște, armonie și unitate, mare pentru paradox, furtună, fractură și umbră.
- Ce se desenează depinde de stadiu (`uEc`): la 0D funcția de distanță întoarce doar cristalele, pe cer negru; la 1D șina e o singură linie luminoasă, iar vagonetul un punct; la 2D se adaugă un plan cu grilă; la 3D o rețea de muchii cu pasul 28 și cerul cu stele; de la 4D în sus, lumile obișnuite.
- De la 5D, la fiecare 80 m e o poartă: un poligon regulat cu atâtea laturi câte dimensiuni are stadiul (cel mult 60), înscris în tunel, cu o rozetă `r = 1,45·(a + (1−a)·|cos(Nθ/2)|)` în mijloc, unde `a` depinde de stadiu.
- De la 5D, în jurul șinei sunt `uEcS` stringuri (3–10), la raza 1,98, deplasate radial cu o undă de număr `uEcW` pe lungime; se desenează doar pe treapta completă de shader.
- În 25 de capitole cu un personaj numit, făptura ia parametrii din `EKC` (pe numărul capitolului) în loc de `EK`. Tot acolo e și o amenințare (`ETH`): un braț, desenat ca o capsulă de la făptură la banda dinspre ea, iar `entPass` judecă la trecere dacă vagonetul era pe banda aceea fără să sară.
- Făptura capitolului e un IFS pliat (`ent` în shader), cu unghiuri, scară, formă de bază, nuanță și animație luate din tabelul `EK`, după cuvântul-cheie al stadiului. La 1D e o linie întreruptă, la 2D o secțiune plată, de la 3D un corp cu 2–5 iterații. Două făpturi sunt active deodată, la câte 160 m, alternativ pe stânga și pe dreapta; în lumile dense li se sapă o sală alungită de-a lungul șinei, iar făptura luminează suprafețele din jur cu culoarea ei. Nu intră în trecerea de sondare, deci nu ating vagonetul.
- Obiectivul e unul dintre cele 11 ale campaniei de bază, cu ținta mărită pe treptele de sus; viteza crește de la 0,9× la 1,6×.
- Stadiul curent se păstrează în `vertij.ec`, iar cel mai înalt atins în `vertij.ecMax`; fișa nivelului lasă alegerea oricărui stadiu până la acesta. La trecerea ultimului stadiu, `ecFinale` coboară `uEc` prin 3, 2, 1, 0 timp de 9 secunde și deschide fișa de încheiere.
- Stadiul curent se păstrează în `vertij.ec`. Traseul, lumile și reglajele de dinainte se țin deoparte și revin la oprire; traseul campaniei nu îl suprascrie pe cel salvat de utilizator.

## Sala în fișierul de sine stătător

- În artefactul Claude, sala folosește camera oferită de platformă. În afara lui, `mkRoom` oferă aceeași interfață (`on`, `emit`), deci restul codului nu știe diferența.
- Dispozitivele se găsesc printr-un releu compatibil ntfy: publică prin `POST <releu>/vertij-<COD>` și ascultă prin `EventSource` pe `.../sse`. Releul implicit e ntfy.sh; câmpul „Releu” primește orice server ntfy propriu, cu https. Mesajele pleacă cu `X-Cache: no`, ca releul să nu le păstreze.
- ntfy.sh primește cel mult 250 de mesaje pe zi de la o adresă. De aceea mesajele de același fel care încă așteaptă se înlocuiesc între ele, se trimite cel mult unul la 400 ms, iar pilotul își anunță starea la 5 secunde prin releu (la o secundă pe legătura directă). La răspunsul 429 se mai încearcă o dată, apoi apare mesajul despre limită.
- Legătura directă: spectatorul sau navigatorul trimite prin releu o ofertă WebRTC, gazda sau pilotul răspunde, iar după aceea mesajele merg pe un canal de date. Implicit nu se folosește niciun server STUN, deci legătura directă se face doar între dispozitive care se văd în aceeași rețea; altfel totul rămâne pe releu. Câmpul „STUN” din meniu (sau `stun=` în legătură) primește un server `stun:` propriu, pentru rețele diferite.
- Filele aceluiași browser se aud și prin `BroadcastChannel`. Fiecare mesaj are un identificator, ca dublurile să fie ignorate.
- Legătura de intrare e `vertij.html?sala=COD&rol=2` (spectator) sau `rol=4` (navigator), cu `releu=` dacă nu e cel implicit. Codul QR e generat în pagină (mod octet, nivel L, versiunile 1–5).
- Oricine știe codul sălii poate intra și poate trimite voturi. Codul nu e o parolă.

## Sunetul

Web Audio, fără fișiere: pad, bas, arpegiu și tobe în sol minor la 85 BPM, pe progresia Gm–Eb–Bb–F. Un fișier audio al utilizatorului poate înlocui muzica; un analizor îi extrage pulsul. Vocea folosește `speechSynthesis`.

## Date și confidențialitate

- Jocul nu face nicio cerere către vreun server, nici măcar pentru fonturi. Pachetele de limbă se încarcă din `lang/`.
- Singura legătură spre exterior e modul **Sală**, și numai după ce îl pornești: politica de securitate (CSP) are de aceea `connect-src 'self' https:`. Scripturile rămân blocate pe hash.
- Recordurile, urmele, fantomele și reglajele stau în `localStorage`, pe aparat.
- Codurile de lume și de salvare sunt JSON în base64, pe care utilizatorul le copiază singur.
- Fotografia și fișierul audio alese de utilizator sunt citite local și nu pleacă nicăieri.

## Ce merge doar ca artefact Claude

Votul sălii, pilotul cu navigator și orchestra folosesc un canal comun pus la dispoziție de pagina-gazdă (`window.claude`). În fișierul de sine stătător, canalul lipsește și aceste moduri rămân oprite. Salvarea fotografiei merge în ambele cazuri.

## Verificare

Aplicația are un cârlig de test, `window.__t({...})`, activ mereu; cu `?t=1` în adresă se sare peste introducere. Verificările de până acum au fost făcute în Chromium fără interfață, cu redare software, la rezoluții mici. Nu există încă măsurători pe telefoane.
