# VERTIJ: notă tehnică

Versiune: 1.0.0 · Ultima actualizare: 11 decembrie 2026

## Fișiere

| Fișier | Rol |
|---|---|
| `vertij.html` | Aplicația, un singur fișier. Se construiește din `src/`. |
| `index.html` | Pagina de prezentare, în 8 limbi. |
| `src/page.html` | Scheletul HTML și CSS, plus shaderele de acumulare, estompare și compunere. |
| `src/scene.glsl` | Shaderul scenei: fractalii, șina, materialele, lumina. |
| `src/app.js` | Toată logica: joc, sunet, meniu, editor, coduri. |
| `src/build.py` | Înlocuiește `{{SCENE}}` și `{{JS}}` din `page.html` și scrie `vertij.html`. |
| `sw.js`, `manifest.webmanifest` | Folosire fără rețea și instalare ca aplicație web. |

Construire: `python3 src/build.py`. Nu există dependențe și nici pas de împachetare.

## Imaginea

- WebGL 1, un singur triunghi pe tot ecranul. Scena e o funcție de distanță cu semn, parcursă cu raza.
- Traseul e o funcție `path(z)`: o sumă de sinusuri sau 12 armonice venite din editor. În jurul lui se sapă un tub cu raza 2,2, ca drumul să fie mereu liber.
- Un tur are 13 200 m: 11 zone de câte 1 200 m, cu o poartă la fiecare 40 m (330 de porți).
- Trecerile: scenă → acumulare între cadre → două treceri de estompare pentru strălucire → compunere (netezire a muchiilor, estompare de mișcare, aberație cromatică, adâncime de câmp în modul foto).
- Trepte de calitate: auto (rezoluție dinamică), eco, ultra, cinema (umbre, reflexii și refracții parcurse cu raza, lumină volumetrică).
- Trei variante de shader. Dacă un cadru durează peste 45 ms timp de 3 secunde, aplicația trece pe eco, apoi pe varianta simplă. Varianta simplă nu are camerele Hilbert și urmele turelor.
- O textură de date de 1024×4 ține starea cristalelor, stelele constelației și urmele turelor.
- O trecere de sondare redă 4 pixeli cu distanța până la fractal în jurul vagonetului; din ea vine contactul în timpul planării.

## Regulile cubului

- Fiecare cameră are trei numere de câte trei cifre. Suma cifrelor fiecăruia e o coordonată între 10 și 18, deci cubul are 9 × 9 × 9 = 729 de camere.
- O capcană e anunțată de un număr prim (de la turul al doilea, și de o putere de număr prim).
- Sumele de cifre divizibile cu 3 nu pot da numere prime, așa că acele camere sunt sigure.
- O bifurcație schimbă o coordonată cu 1. La marginea 10 sau 18 e ieșirea din cub.

## Sunetul

Web Audio, fără fișiere: pad, bas, arpegiu și tobe în sol minor la 85 BPM, pe progresia Gm–Eb–Bb–F. Un fișier audio al utilizatorului poate înlocui muzica; un analizor îi extrage pulsul. Vocea folosește `speechSynthesis`.

## Date și confidențialitate

- Nicio cerere către vreun server al aplicației. Singura resursă externă e fontul Unbounded de la Google Fonts; fără rețea se folosește fontul sistemului.
- Recordurile, urmele, fantomele și reglajele stau în `localStorage`, pe aparat.
- Codurile de lume și de salvare sunt JSON în base64, pe care utilizatorul le copiază singur.
- Fotografia și fișierul audio alese de utilizator sunt citite local și nu pleacă nicăieri.

## Ce merge doar ca artefact Claude

Votul sălii, pilotul cu navigator și orchestra folosesc un canal comun pus la dispoziție de pagina-gazdă (`window.claude`). În fișierul de sine stătător, canalul lipsește și aceste moduri rămân oprite. Salvarea fotografiei merge în ambele cazuri.

## Verificare

Aplicația are un cârlig de test, `window.__t({...})`, activ mereu; cu `?t=1` în adresă se sare peste introducere. Verificările de până acum au fost făcute în Chromium fără interfață, cu redare software, la rezoluții mici. Nu există încă măsurători pe telefoane.
