# Istoric versiuni · Changelog

## 1.2.1 — 2026-12-27

- Repară: «Fără amețeală» oprește flash-ul roșu și pulsul luminii
- fff-kit 1.8.5: bara de zoom nu mai acoperă controale; anularea importului și sincronizarea nu mai pierd date.

## 1.2.0 — 2026-12-26

- Actualizare automată v2: bara „Este disponibilă o versiune nouă” apare în cele 8 limbi ale interfeței, versiunea nouă se caută la deschidere și la revenirea în filă, iar orice republicare a paginii (nu doar schimbarea numărului de versiune) e detectată; pagina se reîncarcă doar după „Actualizează”.
- fff-kit 1.8.3 (sursa din hub, reinjectată): modulul quality — dialogul „Calitate și securitate” se deschide și la #/calitate, fără să încurce routerul aplicației; modulul bundle — copiile de siguranță salvate sub un slug cu majuscule (18–23 decembrie 2026) sunt recunoscute și aduse la slugul curent, fără suprascriere.
- Jocul (`vertij.html`) rămăsese la 1.1.0, cu bara veche: are acum versiunea 1.2.0, data 26.12.2026 și bara v2; cheia de cache din `sw.js` acoperă `index.html` și `vertij.html`; `src/build.py` ia versiunea și data din `index.html`, pune bara, scrie cheia și nu mai suprascrie `app.json`.


## 1.1.0 · 12.12.2026

### Îmbunătățiri după audit (portabilitate, accesibilitate, robustețe)

- Pe pauză, când imaginea s-a netezit, nu se mai desenează nimic până se schimbă ceva: mai puțină căldură și baterie consumată.
- Măsurarea cadrelor nu mai e păcălită de o filă ținută în fundal sau de o poticnire; la revenirea în filă scalarea pornește curat.
- Shaderul cere precizie medie pe GPU-urile fără precizie mare; ridicarea la pătrat nu mai folosește `pow` cu bază negativă; dacă o treaptă nu se leagă, aplicația trece singură pe una mai ușoară; contextul WebGL se cere și sub numele vechi.
- Tastatură: Escape închide fișele; cu o fișă deschisă, Enter și Spațiu merg la butonul focalizat, nu la joc.
- Ecran: marginile de siguranță pentru telefoanele cu decupaj, ținte de atingere de 44 px pe ecrane tactile, fișe utilizabile pe orizontală, contrast maxim la „contrast mai mare", mesajele de pe ecran sunt anunțate cititoarelor de ecran, iar fulgerul roșu e mult mai slab când ai cerut mișcare redusă.
- Sală: mesajele de la ceilalți participanți nu mai pot alege chei speciale de obiect, identificatorii au lungime limitată, voturile și orchestra au un plafon de 64 de participanți, iar starea primită de navigator e verificată.
- Salvările și codurile lipite sunt validate strict: recorduri doar numere finite, nume de traseu limitate, fantome doar șiruri de numere finite și crescătoare, lungime maximă pentru codul lipit.
- Uniformele neschimbate nu se mai retrimit la fiecare cadru; texturile mici se actualizează pe loc; la glisare, sonda de relief se citește la fiecare al doilea cadru; sunetul se ajustează de zece ori pe secundă, nu la fiecare cadru.
- GPU-urile fără compilare paralelă și cu nume cunoscut ca slab (Mali vechi, Adreno vechi, PowerVR, Intel HD vechi, redare software) pornesc direct pe treapta ușoară; după o urcare de treaptă, scalarea așteaptă ca poticnirea redimensionării să treacă.
- Reparat: pe un calculator foarte lent aplicația putea coborî de două ori de treaptă și cădea sub cea mai ușoară, ceea ce oprea desenul.
- Pe GPU-urile fără compilare paralelă și cu puține uniforme disponibile (sub 180) aplicația pornește direct pe treapta ușoară.
- Dâra luminoasă a turelor anterioare (galbenă, turcoaz, magenta) e ascunsă implicit în toate lumile; se poate porni din Meniu, la „Urma turelor”. Când e pornită, linia e mai subțire și mai slabă.
- Mod foto: nu mai ține ecranul aprins; citirea cu voce a cărții nu mai poate rămâne blocată; contextul grafic pierdut de mai multe ori nu mai reîncarcă pagina la nesfârșit.
- Închiderea timpurie a campaniei nu mai lasă un cronometru care sare la alt nivel; cererea dublă de ținere a ecranului aprins e evitată; alegerea rapidă a două limbi nu le mai amestecă.

### Capturi de ecran în 27 de limbi

- Capturile cu interfața (joc liber, treptele 0D–3D) sunt făcute separat pentru fiecare limbă, în `assets/shots/<limbă>/`; prezentarea le schimbă odată cu limba, iar fiecare README arată captura limbii lui.

### Personaje și pericole

- Personajele numite din roman au figura lor: Umbra, Vechii Creatori, Căzutul, Focul regenerării, Tăcerea, Fractura, Paradoxul Final, furtunile, Kael, Entropia Supremă, Ananke, Eon, Discordia, Enigma, Vortexia și celelalte, în 25 de capitole.
- În aceste capitole făptura e un pericol adevărat: întinde un braț peste banda dinspre ea. Dacă treci pe acolo fără să sari, pierzi 100 de puncte și lanțul; dacă o ocolești, primești 30. În modul relaxat brațul lipsește.
- Pilotul își trimite starea către navigator doar când se schimbă, cu un semn de viață la 15 secunde, ca să nu consume limita releului public.
- Din fișa nivelului poți merge cu ‹ și › la orice stadiu deja atins; cel mai înalt stadiu atins se ține minte separat de cel la care ai rămas.
- Final: după Singularitatea Finală lumea se strânge înapoi, de la rețeaua 3D la grilă, la linie și la punct, apoi apare fișa de încheiere. Înainte campania se oprea doar cu un mesaj.
- Fiecare poartă are în mijloc pecetea stadiului: o rozetă cu atâtea petale câte dimensiuni, cu adâncimea petalelor diferită de la un stadiu la altul.
- La 0D–2D dispar de pe ecran și rândurile despre camera din cub, scara și sfatul de început; rămân numele dimensiunii, obiectivul, viteza și scorul.
- De la 5D, pe lângă șină vibrează stringuri: între 3 și 10, după dimensiune, cu unda tot mai deasă. Pe treptele ușoare de shader lipsesc.
- Înaintea unei făpturi amenințătoare se aude un ton din partea ei; în „Cursa pe auz” partea e și rostită.
- Sala are un câmp opțional „STUN”, pentru legătura directă între rețele diferite. Gol, rămâne ca până acum, fără niciun server în plus.
- Cardul de pe chiuta.ro arată versiunea 1.1.0.
- Pe browserele fără Screen Wake Lock, ecranul e ținut aprins cu un video mic, mut, redat în buclă.

### Pe telefon

- Ecranul nu se mai stinge și nu se mai întunecă în timpul cursei: pagina cere sistemului să-l țină aprins (Screen Wake Lock) și îi dă drumul la pauză sau când pleci din pagină.
- Imaginea nu se mai estompează cu timpul. Rezoluția automată cobora cu 5 % la fiecare cadru lent și urca la loc doar peste 52 de cadre pe secundă, deci pe un telefon cald ajungea la o cincime și rămânea acolo. Acum se judecă o dată la 24 de cadre, coboară doar sub circa 28 de cadre pe secundă, urcă la loc peste 42 și nu mai coboară sub 0,3.

### Ecoul Stringurilor, mai departe

- De la 5D, pe șină apar porți cu atâtea laturi câte dimensiuni are stadiul (pentagon la 5D, hexagon la 6D și tot așa, până la 60).
- Făptura capitolului stă acum într-o sală lungă săpată lângă șină și luminează pereții cu culoarea ei, așa că se vede și în lumile dense; făpturile întunecate au contur luminos.
- Reparat: pornirea unui stadiu afișa titlul unui capitol din campania de bază și îi suprascria acesteia progresul salvat.

### Sala, și în afara lui Claude

- Votul sălii, pilotul cu navigator și orchestra merg acum și în fișierul de sine stătător. Alegi un cod de sală; celelalte telefoane intră prin legătură sau prin codul QR de pe ecranul mare.
- Dispozitivele se găsesc printr-un releu compatibil ntfy (implicit ntfy.sh, schimbabil din meniu) și, pe aceeași rețea, trec pe o legătură directă WebRTC. Releul public primește cel mult 250 de mesaje pe zi de la o adresă.
- Politica de securitate permite de acum legături https în afară, folosite doar de modul Sală; dialogul „Transparență” arată ntfy.sh.
- Am scos `upgrade-insecure-requests` din politica de securitate: pe un server local prin http, Firefox și WebKit nu mai puteau încărca pachetele de limbă.
- Dacă deschizi fișierul direct de pe disc, legătura și codul QR ale sălii duc la copia publică, ca telefoanele să poată intra.

### Verificare pe mai multe browsere

- Jocul liber și campania au fost pornite în Chromium 158, 110 și 102, Firefox 155 și 108, WebKit 26.6 și în emulări de iPhone 14 și Pixel 7, toate cu redare software; shaderele au trecut și printr-un compilator GLSL strict. Nu a ieșit nimic de reparat în desen.

## 1.0.0 · 11.12.2026

Prima versiune publică. Tot ce urmează a apărut în aceeași zi, sub același număr de versiune.

### Campania Ecoul Stringurilor

- 79 de trasee, câte unul pentru fiecare dimensiune de la 0D la Singularitatea Finală (după centrulstring.com); stadiile 1D–52D poartă și capitolul corespunzător din romanul „Ecoul Stringurilor”.
- Fiecare stadiu are traseul, lumea, nuanța, viteza și obiectivul lui; înaintea nivelului apare o fișă cu dimensiunea, rezumatul capitolului și obiectivul.
- Lumea se construiește pe trepte: la 0D se văd doar cristalele; la 1D apare șina, ca o linie șerpuită; la 2D grila; la 3D rețeaua de cuburi și vagonetul; de la 4D lumile fractale. Pe 0D–2D nu sunt capcane.
- De la 1D, lângă șină stă făptura capitolului: un fractal pliat ales după tema capitolului (timp, spațiu, umbră, fractură, foc, tăcere, paradox, furtună și celelalte), desenat ca linie la 1D, ca figură plată la 2D și ca un corp tot mai detaliat de la 3D în sus. Făpturile amenințătoare sunt întunecate, cu margine luminoasă. Sunt doar de privit, nu lovesc vagonetul.
- Stadiul la care ai ajuns se păstrează; la oprire revin traseul și lumile de dinainte.
- Butonul din secțiunea „Ecoul Stringurilor” a paginii de prezentare pornește direct campania (`vertij.html?ec=1`), după introducere la prima vizită.
- Dimensiunile, rezumatele și textele campaniei sunt traduse în 27 de limbi.

### Imagine și viteză

- Câte un program de shader pentru fiecare lume, compilat fără să blocheze pagina; cursa pornește pe o treaptă ușoară și urcă doar cât timp cadrele rămân rapide.
- Buget de pixeli, încălzire la rezoluție mică, refacere după pierderea contextului WebGL, erori de shader afișate pe ecran. Aceste schimbări repară blocarea de pe calculatoarele de birou.
- Citirea sondei de contact nu mai ține procesorul în loc un cadru întreg.

### Joc

- Zborul liber peste goluri rămâne în lățimea șinelor.
- Cubul: +150 de puncte pentru o cameră nouă, avertisment aproape de margine; la margine, macazul nu mai dublează camera și fotografia.
- Atlasul arată câte camere noi ai văzut în tur.

### Limbi

- Interfața, pagina de prezentare, README, ghidul și starea verificării în 27 de limbi (traduceri asistate de IA, nerevizuite de vorbitori nativi); nota tehnică și acest istoric rămân în română.
- Reparat: eticheta „Obiectiv:” și anunțurile „Nivel trecut” și „Capitol trecut” rămâneau în română; textele campaniei în sârbă erau în alfabet latin într-o interfață chirilică.

### Prezentare și construire

- Pagina de prezentare are o secțiune pentru Ecoul Stringurilor și cifrele la zi; imaginile din secțiunile pe două coloane nu mai apar întinse.
- `src/` e din nou la zi cu fișierul publicat, iar `src/build.py` îl reface identic, cu sigilii cu tot.
- fff-kit 1.8.2 pe aplicație și pe prezentare (dialogul „Transparență”, copie de siguranță, accesibilitate), `app.json`, politică de securitate fără cereri externe; fontul extern a fost scos.

### De la început

- Unsprezece lumi fractale pe un tur de 13,2 km, cu ordinea amestecată la fiecare tur.
- Cursa: trei benzi, cristale, goluri cu salt sau planare, bucle elicoidale, camere Hilbert, bifurcații, întoarcere cu 5 secunde.
- Caleidoscopul: bonus cu simetrie 3, 6, 8 sau 12.
- Cubul: 729 de camere, capcane anunțate de numere prime, hartă, orar, cubul zilei.
- Atelierul: editor de traseu, lumi din cuvânt, fotografie sau cântec, coduri de lume și de salvare.
- Sunet: coloană sonoră generată, muzică din fișier, viteză pe bătaie, cursă pe auz, carte citită pe șină.
- Campanie în 11 capitole, regizor, jurnal de reglaj, mod foto, atlas, VR alăturat, cupolă 180°.
- Instalabilă ca aplicație web, licență Apache-2.0.

Neverificat încă: telefoane reale, sunet, moduri cu mai multe dispozitive.
