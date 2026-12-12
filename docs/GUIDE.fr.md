# VERTIJ : le guide de l’utilisateur

Version : 1.1.0 · Dernière mise à jour : 12 décembre 2026 · [English](GUIDE.md) · [Română](GHID.md) · [Français](GUIDE.fr.md) · [Italiano](GUIDE.it.md) · [Español](GUIDE.es.md) · [Português](GUIDE.pt.md) · [Deutsch](GUIDE.de.md) · [Magyar](GUIDE.hu.md) · [Українська](GUIDE.uk.md) · [Romani čhib](GUIDE.rmy.md) · [Türkçe](GUIDE.tr.md) · [Qırımtatarca](GUIDE.crh.md) · [Русский](GUIDE.ru.md) · [Српски](GUIDE.sr.md) · [Slovenčina](GUIDE.sk.md) · [Български](GUIDE.bg.md) · [Hrvatski](GUIDE.hr.md) · [Ελληνικά](GUIDE.el.md) · [ייִדיש](GUIDE.yi.md) · [Čeština](GUIDE.cs.md) · [Polski](GUIDE.pl.md) · [Հայերեն](GUIDE.hy.md) · [Русиньскый язык](GUIDE.rue.md) · [Shqip](GUIDE.sq.md) · [Македонски](GUIDE.mk.md) · [Esperanto](GUIDE.eo.md) · [Latina](GUIDE.la.md)

## Avant de commencer

L’image bouge vite, tourne et pulse. Si tu es sensible aux lumières clignotantes ou au mal des transports, appuie sur **Sans vertige** dès l’intro ou n’utilise pas l’application. Arrête-toi si tu ressens un malaise.

Il te faut un navigateur récent avec WebGL. Sur les appareils peu puissants, l’image passe d’elle-même à une qualité plus basse et te le signale. Change la langue de l’interface dans Menu → Réglages → Langue (27 langues).

## L’écran

- **En haut à gauche** : le nom du monde, les trois numéros de la pièce, l’échelle, les coordonnées dans le cube et, le cas échéant, la mission ou l’objectif du chapitre.
- **En haut à droite** : la vitesse, le score, la chaîne de cristaux, les vies, le record et la force G.
- **En bas** : Frein, Saut, Turbo, Retour 5 s, Pause, Menu et le curseur 4D.

## Commandes

| Action | Tactile | Clavier |
|---|---|---|
| Changer de voie | touche à gauche ou à droite | ← → |
| Regarder autour | glisse le doigt | |
| Vitesse | Frein, Turbo | ↓ ↑ |
| Saut | Saut | Entrée |
| Pause | Pause | Espace |
| Faire tourner la quatrième dimension | curseur 4D | Q, E |
| En vol plané, monter ou descendre | | ↑ ↓ |

## Comment jouer

1. **Les cristaux** sont posés sur trois voies et ont trois couleurs. Trois de la même couleur d’affilée lancent le **bonus kaléidoscope** pendant 12 secondes.
2. Pendant le bonus, le monde se plie en 3, 6, 8 ou 12 miroirs (à choisir dans le menu ; plus de miroirs, c’est un multiplicateur plus élevé). Une seule tranche est réelle ; les autres montrent les voies décalées.
3. **Les trous** dans le rail sont de deux sortes : courts, que tu franchis en sautant, et longs, que tu franchis en planant.
4. **Les aiguillages** te déplacent d’un pas le long d’un des axes du cube.
5. **Les boucles** et **les pièces de Hilbert** arrivent vers la fin de chaque monde.
6. À la fin du tour, les mondes se mélangent et l’échelle diminue.

## Le cube

Chaque pièce a trois numéros. La somme des chiffres de chacun est une coordonnée entre 10 et 18. Si l’un des numéros est **premier**, la pièce contient un piège : cube, laser ou murs. Les pièces dont les sommes sont toutes divisibles par 3 sont sûres. Quand tu atteins 10 ou 18 sur une coordonnée, tu as trouvé la sortie et le tour se termine plus tôt, avec une récompense.

## Le menu

### L’onglet Jeu

- **Campagne** : 11 chapitres qui débloquent les mécaniques une à une. Tant qu’un chapitre est en cours, le reste du menu est verrouillé.
- **Ecoul Stringurilor**: une deuxième campagne de 79 tracés : un pour chaque dimension, de 0D à la Singularité Finale. Les stades 1D–52D portent chacun un chapitre du roman « Ecoul Stringurilor ». Le bouton de l’onglet Jeu la lance, la reprend ou l’arrête. Avant chaque niveau, tu vois la dimension, le résumé du chapitre et l’objectif. La progression reste sur l’appareil et, quand tu arrêtes la campagne, ton tracé précédent revient. Le monde se construit palier par palier : à 0D tu ne vois que les cristaux, à 1D le rail apparaît comme une ligne sinueuse, à 2D la grille, à 3D le réseau de cubes, et à partir de 4D les mondes fractals. Dès 1D, la créature du chapitre se tient près du rail : une ligne, puis une figure plate, puis une fractale qui grandit avec la dimension. À partir de 5D, des portes apparaissent sur le rail, avec autant de côtés que le stade a de dimensions. Dans les chapitres où un personnage menace, la créature tend un bras au-dessus de la voie de son côté : change de voie ou saute. Des cordes vibrent le long du rail : plus la dimension est élevée, plus elles sont nombreuses et plus leur onde est serrée.
- Sur téléphone, l’écran reste allumé tant que la course tourne ; en pause, il peut de nouveau s’éteindre.
- **Régisseur** : adapte le rythme de la course à ta façon de jouer.
- **Mode** : normal, détente, défi, expert.
- **Vitesse**, **Zone suivante**, **Contrôle** (toucher, volant, inclinaison), **Sans vertige**, **Intro**.
- **Kaléidoscope** et **Symétrie bonus** : le type et le nombre de miroirs.
- **Horaire du cube** : les pièges bougent toutes les 8 secondes.
- **Théorèmes sur le rail** : des tâches avec le crible d’Ératosthène, Collatz et Fibonacci.
- **Tout en rythme** : la vitesse suit le rythme de la musique.
- **Duo avec le fantôme** : tu cours à côté de ton meilleur tour.
- **Cube du jour** : le même défi pour tout le monde, une fois par jour.
- **Course à l’oreille** : tu joues uniquement au son.
- **Visite de démo** : la course se joue toute seule.
- **Salle** : vote, pilote avec navigateur et orchestre, pour plusieurs appareils (voir Limites).

### L’onglet Création

- **Éditeur de tracé** : tu dessines les montées, les virages et la vitesse à partir d’harmoniques ; tu peux l’écouter, l’aligner sur les notes, le signer ou lui faire passer l’**Épreuve de l’ingénieur**.
- **Mondes et codes** : tu écris le code de ton monde, tu appliques celui de quelqu’un d’autre, tu crées un monde à partir d’un mot ou d’une photo, tu croises deux mondes, tu transfères ta sauvegarde sur un autre appareil.
- **Leçon de la zone** : quelle fractale tu vois et comment elle se construit, avec un curseur d’itérations.
- **Mode photo**, **Atlas de la course**, **Histoire du chemin**, **Carte du cube**, **Partition des échos**.
- **Livre sur le rail** : tu colles un texte ou tu charges un fichier .txt et tu l’écoutes lu pendant la course.

### L’onglet Réglages

- **Qualité** : auto, éco, ultra, cinéma.
- **Vue VR côte à côte**, **Dôme 180°**, **Plein écran**, **Masquer les commandes**.
- **Langue** : 27 langues, à choisir dans une liste.
- **Son et musique**, **Musique** (« Horizon éternel » ou « suit les collines »), **Ta musique depuis un fichier**.
- **Traces des tours**, **Fractale initiale**.
- **Journal de réglage** : un résumé de ta course, que tu peux copier et envoyer à l’auteur.

## Tes données

Les records, les traces et les réglages restent sur l’appareil, dans la mémoire du navigateur. L’application n’envoie rien nulle part. Pour les transférer, utilise **Écrire le code de sauvegarde** et **Appliquer la sauvegarde**.

## Limites

- Vérifié dans Chromium, Firefox et WebKit, tous en rendu logiciel. Les vrais téléphones, les vraies cartes graphiques et le son n’ont pas encore été essayés.
- Le vote de la salle, le pilote avec navigateur et l’orchestre fonctionnent aussi dans le fichier autonome : les appareils se relient par un code de salle et un relais compatible ntfy (ntfy.sh par défaut, qui accepte au plus 250 messages par jour depuis une adresse) et, sur le même réseau, peuvent passer à une liaison directe.
- La variante d’image la plus simple n’a ni pièces de Hilbert ni traces des tours.
- Les traductions ont été réalisées avec l’aide de l’IA et n’ont pas été relues par des locuteurs natifs.

## Problèmes et idées

<https://github.com/chiuta/VERTIJ/issues> ou alexio@trom.tf. Ça aide beaucoup si tu colles aussi le **Journal de réglage**.

<!-- traducere: fr=automat -->
