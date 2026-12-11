# Istoric versiuni · Changelog

## 1.0.0 · 11.12.2026

Prima versiune publică. Tot ce urmează a apărut în aceeași zi, sub același număr de versiune.

### Campania Ecoul Stringurilor

- 79 de trasee, câte unul pentru fiecare dimensiune de la 0D la Singularitatea Finală (după centrulstring.com); stadiile 1D–52D poartă și capitolul corespunzător din romanul „Ecoul Stringurilor”.
- Fiecare stadiu are traseul, lumea, nuanța, viteza și obiectivul lui; înaintea nivelului apare o fișă cu dimensiunea, rezumatul capitolului și obiectivul.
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
