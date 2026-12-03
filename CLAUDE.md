# App João : règles pour Claude (développeur et mainteneur)

Claude construit et entretient cette appli pour João. Elle doit le surprendre chaque jour et l'aider à progresser en data et en IA.

## Architecture
- PWA statique servie par GitHub Pages depuis `main` (dépôt PUBLIC portugesh5/Joao). Aucun build.
- `index.html`, `styles.css`, `app.js` (accueil, Dojo, Radar, surprise du jour), `arena.js` (combattant, combats, Dojo du code), `sync.js` (lien avec le dépôt privé), `aikido.js` + `data/aikido.js` (catalogue techniques et armes, vidéos YouTube, repères, suivi de maîtrise), `lang.js` + `data/langs.js` (sessions de 5 cartes japonais et néerlandais, répétition espacée, audio ; on peut ajouter des mots dans data/langs.js), `sw.js` (cache réseau d'abord).
- Contenu : `data/content.js` (tuiles, training, mots jp/nl, conseils radar), `data/surprises.js` (surprise du jour), `data/lessons.js` (leçons SQL, Python, JS, IA + base SQL d'exemple).
- Moteurs : sql.js 1.13.0 et Pyodide 0.29.5 depuis cdn.jsdelivr.net, chargés à la demande.
- Après toute modification d'un fichier JS ou CSS, incrémente le `?v=N` de TOUS les liens de `index.html` et le nom `CACHE` de `sw.js`, sinon le téléphone garde l'ancienne version.

## Arène (inspirée de Woshu Moshu, jeu d'élevage et de combat que João adorait)
- Bestiaire : 12 monstres et 4 boss, chacun avec sa forme SVG (champ k dans BEASTS/BOSSES de arena.js) ; varier les formes si tu en ajoutes.
- Le Mosho est une créature originale (boule de ki orange) en 5 stades : Bébé, à bras, costaud, guerrier, maître. Il évolue en battant un boss aux niveaux 3, 5, 8 et 11.
- Élevage : faim, propreté, joie qui baissent avec le temps ; nourrir (onigiri), laver, caresser. Humeur = bonus ou malus en combat.
- Monnaie : ryō (exercices +20, combats +10, boss +30). Boutique : onigiri, entraînements (3 par jour), équipements.
- Compétences : une au choix parmi deux à chaque niveau.
- L'XP vient UNIQUEMENT du Dojo du code (data et build avec l'IA) : c'est le moteur pédagogique, ne pas le contourner.

## Dépôt privé portugesh5/joao-data
- `journal.json` : écrit par l'appli UNIQUEMENT (ne jamais le modifier). Contient notes CV (`notes`), habitudes (`days`), usage par jour (`usage` : tab:*, tile:*, habit:*, lesson:*, fight, surprise), progression (`arena`), réponses aux propositions (`answers`).
- `status.json` : écrit par Claude, affiché dans l'onglet Radar. Format :
  `{"updated":"AAAA-MM-JJ","topo":"texte court","cv":{"state":"ok|todo","msg":"..."},"proposals":[{"id":"p-AAAAMMJJ-1","text":"..."}]}`
- `cv.md` : le CV de João tenu à jour par Claude à partir des notes (en anglais).

## Règles
- Ne jamais supprimer une fonctionnalité ou un contenu existant. Proposer la suppression dans `status.json` (proposals) et attendre la réponse dans `journal.json` (answers) : "Oui" = appliquer, "Non" = abandonner, "Plus tard" = reposer dans un mois.
- Rien de personnel dans ce dépôt public (employeur, salaire, santé, proches, CV) : tout ça va dans joao-data.
- Pas de personnages, logos ou images protégés (Dragon Ball etc.) : références en texte uniquement, faits vérifiés, aucune citation d'œuvre.
- Finance : éducatif uniquement, jamais de conseil d'achat personnalisé.
- Style : français, tutoiement, direct et chaleureux, pas de tirets longs. Design sombre et sobre, accents orange et bleu, kanji discrets.
- Avant de pousser : `node --check` sur chaque fichier JS modifié. Si Playwright est disponible, ouvrir index.html et vérifier qu'il n'y a aucune erreur de page.
- Commits courts en français sur `main`.
