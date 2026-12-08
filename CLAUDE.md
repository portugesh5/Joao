# App João : règles pour Claude (développeur et mainteneur)

Claude construit et entretient cette appli pour João. Depuis la refonte du 2026-12-08 (`REFONTE.md`, livrée), elle ne fait que deux choses : **s'informer** (2 min) et **s'entraîner** (10 à 20 min). L'appli décide du plan du jour, João exécute. La progression = de vraies preuves (grades, niveaux de voie, série de jours) : pas d'XP, pas de monnaie, pas de monstre.

## Architecture
- PWA statique servie par GitHub Pages depuis `main` (dépôt PUBLIC portugesh5/Joao). Aucun build.
- `index.html` (écran de démarrage, en-tête = série 気 + bouton 🎵, 3 onglets), `styles.css`, `sw.js` (cache réseau d'abord).
- `app.js` : les 3 onglets (`home`, `training`, `infos`), la surprise du jour, l'actu, la série souple, la navigation (`goTab`, `ALIAS`).
- `dojo.js` (`window.DOJO`, alias `window.ARENA` pour la transition) : moteur d'apprentissage. Voies, leçons, révisions espacées (`a.rev` : 1, 3 puis 7 jours, raté = demain), examens (`examQuiz`, `examWrite`), entraînement d'examen 🥋 (`examDrill`), défis infinis (`randomSql` à écrire, `randomPy` « qu'affiche ce code ? »), sql.js 1.13.0 et Pyodide 0.29.5 depuis cdn.jsdelivr.net, chargés à la demande. « En faire mon cap » dans la feuille d'une voie (`store.capPin`).
- `seance.js` (`window.SEANCE`) : séance du jour, cap, progression, langue du jour.
- `data/cap.js` : ordre des voies prioritaires `["py", "sql", "lake", "donnee"]`. La voie prioritaire = la première dont un grade QCM n'est pas encore réussi (ou celle épinglée).
- `sync.js` : lien avec le dépôt privé (`panel` = état de la connexion, `message` = topo et propositions).
- `aikido.js` + `data/aikido.js` (techniques et armes, vidéos, suivi de maîtrise, carnet), `lang.js` + `data/langs.js` (cartes de mots, répétition espacée, audio), `music.js` (musique japonaise générée en Web Audio, éteinte par défaut).
- Contenu : `data/content.js` (6 tuiles de lecture `home`), `data/surprises.js` (surprise du jour), `data/lessons.js` et `data/lessons-base.js` (anciens parcours, gardés pour l'historique, et `SQL_SEED`, `sql`/`pybase` servent aux défis infinis), `data/cursus-*.js` (les voies).
- Gardés dans le dépôt mais plus chargés ni liés : `data/boosts.js`, `vitrine.html`, `CV.html`. Les anciens fichiers (`arena.js`, `mosho.js`, `portrait.js`, `daily.js`, `data/arcs.js`, `data/interview.js`) sont dans l'historique git.
- Après toute modification d'un fichier JS ou CSS, incrémente le `?v=N` de TOUS les liens de `index.html` et le nom `CACHE` de `sw.js`, sinon le téléphone garde l'ancienne version.

## Les 3 onglets
- **今 Aujourd'hui** (`home`), dans cet ordre : surprise du jour (pop à l'ouverture, puis ligne « Revoir »), **séance du jour**, **langue du jour** (néerlandais lun, mar, jeu, ven ; japonais mer, sam ; dimanche libre ; un bouton ouvre directement la prochaine leçon), **cap** (« Objectif : grade Python Débutant · 30/30 leçons · examen prêt » ; un examen prêt d'une autre voie s'affiche en plus), **l'actu en 1 minute** (`brief` + 3 titres, lien vers Infos).
- **修 Training** (`training`) : ta progression (badges des grades, série, leçons réussies, révisions en attente avec « Les faire »), cap en grand (barre, bouton Continuer / examen / 🥋), toutes les voies (ordre py, sql, lake, donnee, js, outils, ia, agents, claude), langues (la voie, avec les cartes de mots et le « Néerlandais de réunion data » dans la même feuille), aïkido, défis infinis.
- **報 Infos** (`infos`) : actu du jour complète (`newsBox`, 4 volets, pastilles non lues, sources), lectures (les 6 tuiles de `C.home`), surprises passées (`store.seen`, la plus récente en haut, avec `more` et source), message de Claude (`topo` + `proposals` Oui / Non / Plus tard → `answers`), synchro (ligne repliable).
- Anciens noms d'onglets redirigés (`ALIAS`) : play, arena, voyage, me → training ; radar → infos.

## Séance du jour (`seance.js`)
- Une fois par jour (`store.daily` {d, cid, q:[{r, ref}], i, ok, done, score}). Refs : `l:<lessonId>` ou `d:<cid>:<gi>:<idx>` (question `drill`).
- Bloc 1 Révisions : questions ratées `a.dretry` puis révisions dues (`dueList`), 3 max. Bloc 2 Avancer : les 2 prochaines leçons du cap (ou une question inédite si le grade est fini). Bloc 3 Examen : 1 à 2 questions `drill` du grade visé.
- Correction immédiate, score x/N. Une erreur revient demain (révision ou `dretry`). Une fois faite, rejouable en entraînement sans effet.
- Usage suivi par `track()` : `tab:`, `lesson:`, `drill:`, `exam:`, `seance:` (start, done, practice), `lang:`, `aiki:`, `news:`, `surprise`, `voie:`, `cap:`, `rev:`, `answer:`.

## Voies du code et des langues
- 9 voies du code (`data/cursus-*.js`) : sql, py, js, donnee (migration, qualité, RGPD/NIS2/AI Act), ia, agents, claude (Claude et Claude Code), outils (ligne de commande, Git, regex, JSON/API, CSV, DuckDB), lake (Databricks, Delta, PySpark, Unity Catalog, expectations, MERGE, SCD2). Cahier des charges commun : `tools/VOIES.md`.
- 3 grades comme des passages de grade : Débutant = LIRE le code (QCM « qu'affiche ce code ? »), Intermédiaire = COMPLÉTER (code avec un trou ___, champ `want` = résultat attendu), Master = ÉCRIRE (starter + tests, Pyodide). Chaque grade : 10 niveaux de 3 leçons (`lv`), puis un examen de passage (`exam` : 10/12 pour les QCM, 3 scripts pour Master ; un essai QCM par jour). Grade suivant verrouillé tant que l'examen n'est pas réussi (`a.exams`, `needExam`). Diplôme final : 免許皆伝. Examen raté noté dans `a.examFail[key]` {d, s}.
- Entraînement d'examen 🥋 : dès que les 30 leçons d'un grade QCM sont réussies et tant que l'examen n'est pas passé, rejouable sans limite, avec correction ; il pioche d'abord dans `drill` du grade (12 QCM inédits générés et vérifiés).
- Chaque fichier `data/cursus-*.js` est GÉNÉRÉ par `tools/cursus_*.py`, qui exécute chaque code et vérifie que seule la bonne option donne le résultat : modifier le script puis le relancer, jamais le JS à la main. Une nouvelle voie = un nouveau générateur, même structure, vérifié (node pour JS).
- Voies de langue : `data/cursus-nl.js` et `data/cursus-jp.js` (tools/cursus_nl.py et cursus_jp.py, cahier des charges `tools/LANGUES.md`), 5 niveaux (≈ A1 → B1 en néerlandais de Belgique, ≈ débutant → JLPT N4 en japonais), 10 unités × 3 leçons (comprendre, grammaire, ORAL avec reconnaissance vocale `speak`), examen de 15 QCM (12 pour réussir). Les `words` des leçons réussies rejoignent les cartes de révision. Les mots ajoutés à `data/langs.js` ne doivent pas doublonner ceux des voies.
- Passage quotidien : si un examen a été raté ou si une voie bloque, renforce-la via son générateur (toutes les vérifications doivent passer) ; sinon ajoute 1 ou 2 modèles vérifiés aux défis infinis (`randomSql`, `randomPy` dans dojo.js). Les anciens parcours (pybase, jsbase, migration, secu, ia…) sont figés : n'y ajoute rien.
- Ajout de contenu : en Python et JS, rester au niveau débutant au grade Débutant, une seule notion à la fois. Vérifier chaque solution (SQL contre SQL_SEED, JS avec node, Python avec python3).

## Dépôt privé portugesh5/joao-data
- `journal.json` : écrit par l'appli UNIQUEMENT (ne jamais le modifier). Progression : `arena.done`, `arena.rev`, `arena.exams`, `arena.examTry`, `arena.examFail`, `arena.examW`, `arena.dretry`, `arena.rnd` ; `days` (série), `langs` (niveaux des mots), `aiki` (carnet : date, techniques, ressenti 0-4, remarque), `daily` (séance), `seen`, `surpriseIdx`, `surpriseDay`, `newsRead`, `newsTab`, `usage` (actions par jour), `answers` (réponses aux propositions), `capPin`.
- Les anciennes clés (`arena.xp`, `ryo`, `tokens`, `food`, `care`, `owned`, `eq`, `decors`, `col`, `notes`, `offers`, `interview`, `boostLog`, `cvweek`, `meTab`…) restent dans le journal et sont ignorées : ne pas les supprimer (retour en arrière possible).
- `status.json` : écrit par Claude. Affichés : `updated`, `topo`, `proposals` [{id: "p-AAAAMMJJ-n", text}] et `news`. Gardés mais plus affichés : `cv`, `market`, `portrait`, `proofs`, `interviewFeedback` (ne pas les supprimer).
- `news` {updated, brief, sections:[{id:"local"|"ia"|"3d"|"jp", label, k, items:[{d, tag, t, s, why, src, u}]}]} : mise à jour CHAQUE matin par le passage quotidien. `brief` = une phrase, l'info la plus utile pour João ce matin. 3 actus par volet (jp : 1 à 3), vérifiées et sourcées, résumées avec tes mots. local = Belgique et Brabant wallon (politique, fiscalité, mobilité, grèves, emploi) ; ia = IA reliée à son marché (data migration, data quality, IA en assurance/banque, AI Act) ; 3d = Bambu Lab, P2S, MakerWorld, business de l'impression 3D ; jp = une petite info du Japon. Privé car lié à sa région.
- `cv.md` : son CV, tenu par le Coach carrière (hors appli).

## Cap des mises à jour
- La carrière est suivie par la tâche « Coach carrière hebdo » (chaque lundi) : l'appli ne la double plus.
- Chaque passage apporte au moins un élément concret sur l'info ou le training : actu du jour, voie renforcée, nouveaux défis, nouvelles surprises (chaque surprise `fact` a un `more` de 2 à 4 paragraphes courts, le dernier relié à João, et une `src` {n, u}). Faits vérifiés par recherche web, sources citées.
- Point d'usage HEBDO (revue du dimanche) : analyser journal.json (usage par jour, séances faites et scores, leçons et voies réussies, examens tentés et réussis, révisions en retard, langues, abandons), puis ADAPTER l'appli (difficulté, ordre du cap, nouveaux exercices là où il bloque). Résumé en 3 à 5 lignes dans `status.json → topo`, avec les adaptations faites. Proposer au moins une amélioration via `proposals`.

## Règles
- Ne jamais supprimer une fonctionnalité ou un contenu existant. Proposer la suppression dans `status.json` (proposals) et attendre la réponse dans `journal.json` (answers) : "Oui" = appliquer, "Non" = abandonner, "Plus tard" = reposer dans un mois.
- Rien de personnel dans ce dépôt public (employeur, salaire, santé, proches, CV) : tout ça va dans joao-data.
- Pas de personnages, logos ou images protégés (Dragon Ball etc.) : références en texte uniquement, faits vérifiés, aucune citation d'œuvre.
- Finance : éducatif uniquement, jamais de conseil d'achat personnalisé.
- Style : français, tutoiement, direct et chaleureux, pas de tirets longs. Design sombre et sobre, accents orange et bleu, kanji discrets.
- Avant de pousser : `node --check` sur chaque fichier JS modifié. Si Playwright est disponible, ouvrir index.html et vérifier qu'il n'y a aucune erreur de page.
- Commits courts en français sur `main`.
