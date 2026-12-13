# VERTIJ

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Des montagnes russes à travers onze mondes fractals, dans un seul fichier HTML.**

Version : 1.1.0 · Dernière mise à jour : 12 décembre 2026 · État : expérimental

![VERTIJ](assets/apollonian.jpg)

## De quoi il s’agit

VERTIJ est une course 3D à travers des fractales tracées par lancer de rayons, qui tourne dans le navigateur : 13,2 km par tour, onze mondes, trois voies, des cristaux, des pièges, des boucles et un cube de 729 salles numérotées. Ni installation, ni compte, ni serveur, ni publicité.

## Essayer

- En ligne : ouvrez la page de présentation et appuyez sur **Lancer la course**. → <https://chiuta.github.io/VERTIJ/>
- Directement dans le jeu: <https://vertij.chiuta.ro/vertij.html>
- Campagne *Ecoul Stringurilor*: <https://vertij.chiuta.ro/vertij.html?ec=1>
- Hors ligne : téléchargez `vertij.html` et ouvrez-le dans un navigateur récent. Tout est dans ce fichier.

## Ce qu’il contient

- **Onze mondes** : Horizon éternel, Cathédrale d’Apollonius, Ville de Menger, Flotte Mandelbox, Temples de Sierpinski, Ton Jardin, Récif gyroïde, Labyrinthe de cubes, Jardin Mandelbulb, Julia quaternionique, Hypercube 4D.
- **La course** : voies, sauts par-dessus les vides, vol plané, boucles hélicoïdales, chambres de Hilbert, bifurcations, retour de 5 secondes.
- **Le kaléidoscope** : trois cristaux d’affilée plient le monde en 3, 6, 8 ou 12 miroirs.
- **Le cube** : des numéros de salle dont les sommes de chiffres sont des coordonnées ; les nombres premiers signalent des pièges ; le bord est la sortie.
- **L’atelier** : éditeur de tracé, mondes tirés d’un mot, d’une photo ou d’une chanson, codes de monde à partager.
- **Le son** : bande-son générée en sol mineur à 85 BPM, ou votre fichier audio.
- **Confort** : campagne, mode détente, mode sans vertige, course à l’oreille, mode photo, VR côte à côte, dôme 180°.
- **Ecoul Stringurilor**: une deuxième campagne de 79 tracés : un pour chaque dimension, de 0D à la Singularité Finale. Les stades 1D–52D portent chacun un chapitre du roman « Ecoul Stringurilor ».
- **Sous le capot**: chaque monde a son propre programme de shader, compilé en arrière-plan : la course démarre aussitôt sur un palier léger et ne monte en qualité que tant que les images restent rapides.

| | | |
|---|---|---|
| ![](assets/orizont.jpg) | ![](assets/menger.jpg) | ![](assets/camere.jpg) |
| ![](assets/mandelbulb.jpg) | ![](assets/hipercub.jpg) | ![](assets/shots/fr/joc.jpg) |

## Commandes

Tactile : touchez à gauche ou à droite pour changer de voie, faites glisser pour regarder autour. Clavier : ← → voie, ↑ ↓ vitesse, Entrée saut, Espace pause, Q et E font tourner la quatrième dimension.

## Limites connues

- Vérifié dans Chromium, Firefox et WebKit, tous en rendu logiciel. Les vrais téléphones, les vraies cartes graphiques et le son n’ont pas encore été essayés.
- L’interface est en roumain et en anglais (2 sur 8). Les longs textes d’aide sont en roumain seulement.
- Le vote de la salle, le pilote avec navigateur et l’orchestre fonctionnent aussi dans le fichier autonome : les appareils se relient par un code de salle et un relais compatible ntfy (ntfy.sh par défaut, qui accepte au plus 250 messages par jour depuis une adresse) et, sur le même réseau, peuvent passer à une liaison directe.
- L’image bouge vite et pulse. Les personnes sensibles aux lumières clignotantes ou au mal des transports devraient utiliser le mode « Sans vertige » ou éviter l’application.

## Documentation

[Guide (RO)](docs/GHID.md) · [Guide (EN)](docs/GUIDE.md) · [Note technique (RO)](docs/TEHNIC.md) · [État de la vérification](docs/VERIFICARE.fr.md) · [Historique](CHANGELOG.md)

## Construction

`cd src && python3 build.py` réunit `page.html`, `scene.glsl` et `app.js` en un seul fichier.

## Licence

Apache-2.0. © 2026 Alexandru-Ionuț Chiuță (Alexio). Projet personnel, pas un service officiel. [LICENSE](LICENSE) · [NOTICE](NOTICE)

## Soutien

[Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings) · [chiuta.ro](https://chiuta.ro)

<!-- traducere: fr=automat -->
