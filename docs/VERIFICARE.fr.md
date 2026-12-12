# État de la vérification

Version 1.1.0, 12 décembre 2026.

## Ce qui a été vérifié

| Élément | Comment | Résultat |
|---|---|---|
| fff-kit 1.8.2 (core, store, dialog, view, a11y, label, bundle) sur l'application et la présentation | `node fff-kit/build.mjs check` | ok sur les deux pages |
| Politique de sécurité (CSP) : aucune requête externe, scripts uniquement depuis le fichier | `check` et ouverture dans Chromium | aucune erreur dans la console |
| Boîte de dialogue « Transparence » (version, réseau, données stockées) | ouverte dans Chromium, 360 px | s'ouvre, sans débordement |
| Menu en 3 langues (de, yi, hy), chaque bouton actionné | Chromium avec WebGL logiciel | aucune erreur, plus aucun texte roumain |
| La campagne Ecoul Stringurilor : démarrage, fiche du niveau, arrêt et reprise | Chromium avec WebGL logiciel (ro, en, de, sr, yi) | aucune erreur, plus aucun texte roumain |
| Jeu libre et campagne sur plusieurs moteurs de navigateur | Chromium 158 · 110 · 102, Firefox 155 · 108, WebKit 26.6 (+ iPhone 14, Pixel 7) | ✓ |
| Vote de la salle, orchestre, pilote et navigateur dans le fichier autonome | Chromium ↔ Firefox ↔ WebKit, ntfy.sh | ✓ |
| Page de présentation dans les 27 langues à 360 px | Chromium | sans débordement ; yiddish de droite à gauche |
| Liens relatifs dans les 27 README et les guides | script | tous fonctionnent |
| Mode hors ligne (PWA) | seconde visite, sans réseau | fonctionne |

## Ce qui n'a pas été vérifié

- Rien sur un vrai téléphone, avec un vrai GPU, ni avec le son écouté.
- L'état du jeu en direct (score, avertissement de bord du cube, atlas dessiné, leçons jouées jusqu'au bout).
- Les traductions dans les 25 langues autres que le roumain et l'anglais sont assistées par IA et n'ont pas été relues par des locuteurs natifs ; confiance la plus faible : romani, tatar de Crimée, ruthène.
- La copie claude.ai (artefact) reste uniquement en roumain et en anglais, sans le kit.
- L'exécution en CI sur GitHub.

<!-- traducere: fr=automat -->
