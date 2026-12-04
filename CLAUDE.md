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
- Le Mosho est une créature originale (boule de ki orange) en 7 stades : Bébé, à bras, costaud, guerrier, maître, sage, légendaire. Il évolue en battant un boss aux niveaux 3, 5, 8, 11, 15 et 20 (EVOLVE_AT, BOSSES dans arena.js).
- `mosho.js` : dessin du Mosho avec équipements VISIBLES (6 emplacements : tête, tenue, mains, arme, dos, aura ; ITEMS avec prix, prérequis et petits bonus), garde-robe (acheter/équiper en un geste), 8 décors (DECORS, débloqués par niveau, stade, rang ou ryō) affichés derrière le Mosho et en combat, effets manga (`MOSHO.fx` : niveau gagné, évolution, victoire, boss, équipement ; onomatopées sur les coups critiques). Ajouter des objets/décors y est le bon moyen de garder le jeu vivant.
- Collection (mosho.js, SPECIES/ORDER) : 10 compagnons originaux (Mosho Feu, Mizuko Eau, Iwamo Roc, Kazemo Vent, Raiko Foudre, Kagemo Ombre, Yukimo Glace, Morimo Nature, Hikari Lumière, Hoshimo Cosmos), chacun avec un passif. Le suivant se débloque quand le partenaire actif est légendaire ET niveau 25 (`checkUnlock`). Chaque compagnon garde xp, stade, compétences, tenue (`a.col`) ; ryō, objets, décors, rang et leçons sont partagés.
- Élevage : faim, propreté, joie qui baissent avec le temps ; nourrir (onigiri), laver, caresser. Humeur = bonus ou malus en combat.
- Monnaie : ryō (exercices +20, combats +10, boss +30). Boutique : onigiri, entraînements (3 par jour), équipements.
- Compétences : une au choix parmi deux à chaque niveau.
- Combats adaptatifs : `foe()` simule des combats contre une référence (le Mosho sans entraînement ni objets, humeur neutre) pour viser ~70 % de victoires au début et ~45 % aux rangs élevés. Rang d'arène (`rp`) : victoire +25, défaite −15, 100 points par rang (10e kyu → 5e dan).
- Révisions espacées : chaque leçon réussie revient après 1, 3 puis 7 jours (`a.rev`), raté = retour le lendemain. Défis infinis : `randomSql` (écriture) et `randomPy` (lecture « que va afficher ce code ? », réponses vérifiées contre Python).
- Quête du jour : la prochaine leçon dans la stat la plus faible, XP ×2. Défis SQL aléatoires infinis (`randomSql`, ajoute des modèles si besoin), 3 jetons max par jour via les défis.
- Dojo du code : sql (écrire des requêtes, il maîtrise), puis dans `data/lessons-base.js` : pybase « Python pas à pas », pyguide « Python guidé » (le code marche, il modifie UNE ligne, exécution Pyodide ; débloque py) et jsbase « JavaScript pas à pas » (João part de ZÉRO en Python et JS : on LIT du code et on devine ce qu'il fait, QCM avec `code`, ponts vers le SQL), migration « Cas de migration » (décisions de BA data), secu « Sécurité des données » (RGPD, NIS2, AI Act, bonnes pratiques), iawork « IA au travail (data) », iacode « Construire avec l'IA » (prompter, relire, tester le code généré), ia. Les parcours où il écrit lui-même (py, js, proj) sont verrouillés (`requires`) tant que pybase/jsbase ne sont pas finis.
- Voies du code (demandé par João, carte en tête du Dojo) : `data/cursus-py.js` « Voie du Python », 3 grades comme des passages de grade : Débutant = LIRE le code (QCM « qu'affiche ce code ? »), Intermédiaire = COMPLÉTER (code avec un trou ___, champ `want` = résultat attendu, options = morceaux de code), Master = ÉCRIRE (starter + tests, Pyodide, `pkgs: ["pandas"]` au niveau 10). Chaque grade : 10 niveaux de 3 leçons (`lv`), puis un examen de passage (`exam` : 10/12 pour les QCM, 3 scripts pour Master ; un essai QCM par jour). Le grade suivant est verrouillé tant que l'examen n'est pas réussi (`a.exams`, `needExam`). Diplôme final : 免許皆伝. Le fichier JS est GÉNÉRÉ par `tools/cursus_py.py`, qui exécute chaque code et vérifie que seule la bonne option donne le résultat : modifier le script puis le relancer, jamais le JS à la main. Une nouvelle voie (ex. JavaScript) = un nouveau `data/cursus-xx.js` avec la même structure, généré et vérifié de la même façon (node pour JS).
- Ajout de leçons : en Python et JS, rester au niveau débutant, format lecture/QCM, une seule notion à la fois. En SQL, exercices à écrire. Vérifier chaque solution (SQL contre SQL_SEED, JS avec node). Une leçon par jour au maximum (les Voies du code sont construites en bloc, à la demande de João).
- L'XP vient UNIQUEMENT du Dojo du code (data et build avec l'IA) : c'est le moteur pédagogique, ne pas le contourner.

## Dépôt privé portugesh5/joao-data
- `journal.json` : écrit par l'appli UNIQUEMENT (ne jamais le modifier). Contient notes CV (`notes`), habitudes (`days`), usage par jour (`usage` : tab:*, tile:*, habit:*, lesson:*, fight, surprise), progression (`arena`), réponses aux propositions (`answers`).
- Autres champs de journal.json : `aiki.log` (carnet d'aïkido : date, techniques, ressenti 0-4, remarque), `langs` (niveaux des mots), `cvweek` (bilan CV hebdo fait).
- `status.json` : écrit par Claude, affiché dans l'onglet Radar. Format :
  `{"updated":"AAAA-MM-JJ","topo":"texte court","cv":{"state":"ok|todo","msg":"..."},"proposals":[{"id":"p-AAAAMMJJ-1","text":"..."}],"market":{"updated":"AAAA-MM-JJ","source":"...","items":[{"skill":"...","have":true,"why":"..."}]}}`
  `market` (section « Mon marché » du Radar) : rempli par la revue du dimanche, 5 à 8 compétences demandées pour un Data Migration / Data Quality Lead avec couche IA, `have` = João l'a déjà. Un manque = une leçon à ajouter.
- `offers` dans journal.json : propositions reçues sans les chercher (signal de sécurité d'emploi), saisies par João dans le Radar.
- `cv.md` : le CV de João tenu à jour par Claude à partir des notes (en anglais).

## Cap des mises à jour (demandé par João)
- Chaque passage (quotidien et hebdo) doit apporter au moins un élément concret qui le fait avancer sur un de ces 3 axes, en tournant : CARRIÈRE (data migration, data quality, couche IA : compétences demandées, CV, visibilité), IA (savoir utiliser et construire avec l'IA), SÉCURITÉ (sécurité d'emploi et valeur sur le marché, et cybersécurité des données : RGPD, NIS2, AI Act, bonnes pratiques). Faits vérifiés par recherche web, sources citées.
- Dans la revue du dimanche, proposer au moins une amélioration de l'appli sur ces axes.

- Onglet 己 João (`portrait.js`) : fiche de personnage. Le portrait (classe, stats RPG, heatmap 0-5 par domaine avec une note par case, forces, faiblesses, passifs, combo, boss, quête) est PRIVÉ, dans `status.json` → `portrait` de joao-data ; le fichier public n'a que l'affichage et une ligne « En direct de l'appli » calculée depuis le Dojo, les langues et l'aïkido. Revu chaque dimanche : ajuster les niveaux selon ses progrès réels et ce qu'il a dit, sans flatterie, chaque faiblesse avec un « contre ».
- Actu du jour (accueil, `newsBox` dans app.js, bulle avec « L'essentiel », onglets défilants, pastilles non lues) : `status.json` → `news` {updated, brief, sections:[{id:"local"|"ia"|"3d"|"jp", label, k, items:[{d, tag, t, s, why, src, u}]}]}. `brief` = une phrase, l'info la plus utile pour João ce matin. Mise à jour CHAQUE matin par le passage quotidien : 3 actus par volet (jp : 1 à 3), vérifiées et sourcées, résumées avec tes mots. local = ce qui se passe autour de lui en Belgique et dans le Brabant wallon (politique, fiscalité, mobilité, grèves, emploi) ; ia = actu IA reliée à son marché (data migration, data quality, IA en assurance/banque, AI Act) ; 3d = Bambu Lab, P2S, MakerWorld, business de l'impression 3D ; jp = une petite info du Japon (culture, société, tech, aïkido, manga, saison). Privé car lié à sa région.
- Fun facts : chaque surprise `fact` et chaque item de la tuile Fun fact a un développement (`more`), 2 à 4 paragraphes courts, le dernier relié à João, avec `src` {n, u} pour les surprises.
- `vitrine.html` (public, en anglais) : portfolio de ce que João construit avec l'IA, lié depuis le Radar. Aucune info privée (pas d'employeur actuel, client, salaire).

## Règles
- Ne jamais supprimer une fonctionnalité ou un contenu existant. Proposer la suppression dans `status.json` (proposals) et attendre la réponse dans `journal.json` (answers) : "Oui" = appliquer, "Non" = abandonner, "Plus tard" = reposer dans un mois.
- Rien de personnel dans ce dépôt public (employeur, salaire, santé, proches, CV) : tout ça va dans joao-data.
- Pas de personnages, logos ou images protégés (Dragon Ball etc.) : références en texte uniquement, faits vérifiés, aucune citation d'œuvre.
- Finance : éducatif uniquement, jamais de conseil d'achat personnalisé.
- Style : français, tutoiement, direct et chaleureux, pas de tirets longs. Design sombre et sobre, accents orange et bleu, kanji discrets.
- Avant de pousser : `node --check` sur chaque fichier JS modifié. Si Playwright est disponible, ouvrir index.html et vérifier qu'il n'y a aucune erreur de page.
- Commits courts en français sur `main`.
