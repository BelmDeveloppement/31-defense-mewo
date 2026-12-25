# 31 - Défense périmétrique, PowerPoint MEWO

Jeu couplé aux trois PowerPoint « Défense périmétrique » (cours FM04, RNCP39611 BC03, 3 jours).

Le moteur commun est relié par sous-module Git (dossier `moteur/`). Ce dépôt ne contient que le contenu propre du jeu.

- `index.html` : accueil des étudiants. `livrables-31.html` (avec `app-31.js` et `style-31.css`) : écrans JOUEUR et TDC. `projection.html` : écran PROJECTION (pseudos seulement). `enseignant.html` : entrée de la tour.
- `questions-31.js` : énoncés, propositions et étiquettes de page, sans aucune clé.
- `banque-31.json` : banque publique du test final (énoncés, propositions, thèmes), sans clé ni explication.
- `donnees/` : trois fichiers CSV fictifs utilisés dans les exercices (jours 1 à 3). `modeles/` : modèles Word des livrables.
- `corriges-31.js`, `banque-31-cles.js` : clés et corrections chiffrées. `cles-tour.js` : clé publique de la tour et clé privée chiffrée, paire commune aux jeux 28 à 31. La tour demande deux codes (jeu et clés), qui ne sont jamais dans ce dépôt.

© 2026 SAS BELM DEVELOPPEMENT. Tous droits réservés.
