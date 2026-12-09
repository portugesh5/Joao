> **ANNULÉE le 2026-12-09.** Livrée le 2026-12-08, puis retirée à la demande de João : l'appli dépouillée paraissait vide. Retour à la version précédente. Archive seulement, ne pas appliquer.

# Refonte « Infos + Training » (cahier des charges pour Claude Code)

Rédigé le 2026-12-08, demandé par João, qui a validé les retraits ci-dessous dans la conversation. Ce fichier est PRIORITAIRE sur tout CLAUDE.md jusqu'à la fin de la refonte. Une fois la refonte livrée, réécris CLAUDE.md pour décrire la nouvelle appli, puis passe ce fichier en « Livré le … » en tête.

## 1. Le constat (données réelles du 3 au 8/12, journal.json)

- Ce qui sert : les Voies (169 leçons réussies, grade IA Débutant à 12/12), la surprise du jour (ouverte chaque jour), l'actu (lue 4 jours sur 6), la carte « Ton prochain pas » (5 clics, elle l'a ramené au néerlandais).
- Ce qui ne sert pas : le Mosho et les combats (14, 10, 4, 0, 3 puis 1 par jour, 90 % de victoires), l'économie (144 jetons, 146 onigiri en stock), le Radar et le CV (0 note), le portrait et sa heatmap, les tuiles de l'accueil (ouvertes le premier jour seulement), les cercles d'habitudes.
- L'onglet 己 Moi est un fourre-tout : héros, Mosho, niveau de puissance, rival, portrait, carrière. João n'en veut plus.
- La carrière est déjà suivie ailleurs : la tâche planifiée « Coach carrière hebdo » lui envoie chaque lundi son action carrière. L'appli n'a pas à la doubler.

Décision de João : l'appli ne garde que ce qui l'intéresse, **l'info et le training**. Le reste part.

## 2. Principes de conception

1. **Une appli, deux métiers** : s'informer (2 min) et s'entraîner (10 à 20 min). Rien d'autre.
2. **L'appli décide, João exécute** : à l'ouverture, un seul plan du jour, déjà choisi. Le choix libre reste possible, mais il n'est jamais demandé.
3. **La progression = de vraies preuves** : grades obtenus, niveaux de voie, série de jours. Pas d'XP, pas de monnaie, pas de monstre.
4. **Court et rapide** : chaque écran se lit sur un téléphone sans faire défiler plus de 2 écrans. Tout ce qui est secondaire va dans un `<details>`.
5. **Garder le style** : sombre et sobre, accents orange et bleu, kanji discrets, la touche japonaise. Pas de dessin de personnage.

## 3. La nouvelle structure : 3 onglets

### 今 Aujourd'hui (l'écran d'ouverture)
Ordre exact, de haut en bas :
1. **En-tête** : série de jours (le bouton 気 actuel) + bouton musique 🎵. Rien d'autre.
2. **Surprise du jour** : garder telle quelle (pop à l'ouverture, `surprise()`), puis une ligne « Revoir la surprise » sur l'accueil.
3. **Séance du jour** (ex-Combat du jour de `daily.js`, SANS monstre, SANS Mosho, SANS points de vie) : 3 blocs de questions, avec correction immédiate et un score final x/N.
   - Bloc 1 « Révisions » : questions ratées (`a.dretry`) puis révisions dues (`dueList`), 3 questions max.
   - Bloc 2 « Avancer » : la prochaine leçon de la voie prioritaire (voir « Cap » plus bas).
   - Bloc 3 « Examen » : 1 à 2 questions de l'entraînement d'examen (`drill`) du grade visé.
   - Une fois par jour (`store.daily`), rejouable en mode entraînement sans effet.
4. **Langue du jour** : 1 leçon de la voie néerlandais (lundi, mardi, jeudi, vendredi) ou japonais (mercredi, samedi), dimanche libre. Un bouton qui ouvre directement la bonne leçon.
5. **Cap** : une ligne « Objectif : grade Python Débutant · 30/30 leçons · examen prêt », qui ouvre la voie. Remplace la bannière d'arc et la carte « Ton prochain pas » (reprendre sa logique : examen prêt ou raté d'abord).
6. **L'actu en 1 minute** : le `brief` + 3 titres (`newsLite()` actuel), et un lien vers l'onglet Infos.

### 修 Training
1. **Ta progression** (en tête, une carte) : grades obtenus (liste de badges kanji), série de jours, révisions en attente (avec un bouton « Les faire »).
2. **Cap** : la voie prioritaire en grand, avec sa barre de progression et le bouton d'examen ou d'entraînement 🥋.
3. **Toutes les voies** : la grille actuelle (`cursusCards`), en mode libre. Ordre : py, sql, lake, donnee, js, outils, ia, agents, claude.
4. **Langues** : néerlandais et japonais. Une seule entrée par langue, qui ouvre la voie ; les cartes de mots sont dans la même feuille (sous-section « Cartes »).
5. **Aïkido** : techniques et armes, comme aujourd'hui (`aikido.js`).
6. **Défis infinis** : `randomSql` et `randomPy`, sans jetons.

Cap (ordre des voies prioritaires, dans `data/cap.js`, remplace `data/arcs.js`) : `["py", "sql", "lake", "donnee"]`. La voie prioritaire = la première de la liste dont un grade QCM n'est pas encore réussi. Le grade visé = son grade courant. Pas de monstres, pas de dates d'arc, pas de règle spéciale. João peut épingler une autre voie depuis sa feuille (« En faire mon cap », `store.capPin`).

### 報 Infos
1. **Actu du jour** complète : la bulle actuelle (`newsBox`) avec ses 4 volets, pastilles non lues et sources.
2. **Lectures** : les 6 tuiles thématiques (`C.home` de data/content.js), en liste compacte.
3. **Surprises passées** : NOUVEAU, la liste des surprises déjà vues (`store.seen`), la plus récente en haut, chacune avec son développement `more` et sa source. João aime ces fun facts, aujourd'hui il ne peut pas les relire.
4. **Message de Claude** (en bas) : le `topo` de status.json et les `proposals` avec les boutons Oui, Non, Plus tard (même mécanisme qu'aujourd'hui, réponses dans `answers` de journal.json). C'est le seul canal pour valider les changements futurs : il doit rester.
5. **Sync** : l'état de la connexion au dépôt privé (aujourd'hui dans le Radar), en une ligne repliable.

## 4. Ce qui est retiré (validé par João le 2026-12-08)

| À retirer | Fichiers et code concernés |
| --- | --- |
| Mosho, héros, 10 compagnons, collection, élevage, garde-robe, décors, objets, effets manga | `mosho.js` (supprimer le fichier et sa balise script) |
| Combats, bestiaire, boss, évolution, compétences, rang d'arène, quête du jour XP ×2 | `arena.js` : `careNow`, `bossFoe`, `avatar`, `offer`, `foe`, `foeSvg`, `view`, `simulate`, `fight`, `quest`, et les appels `MOSHO.*` |
| XP, ryō, jetons, onigiri (gains et affichages) | `arena.js` (`gradeWon`, fin de leçon), `app.js`, `daily.js` |
| Arcs, niveau de puissance, rival, Pokédex | `daily.js` (garder seulement la séance), `data/arcs.js` |
| Onglet 己 Moi en entier | `me()` dans `app.js` |
| Portrait et heatmap | `portrait.js` (supprimer le fichier et sa balise script) |
| Carrière : notes CV, CV du vendredi, marché, signal de sécurité et offres, lien vitrine | `radar()`, `openCvWeek()`, `cvWeekCard()`, `marketBox()` dans `app.js` |
| Entretien en anglais | `interview()` de `daily.js`, `data/interview.js` (la carrière va au Coach carrière) |
| Boost du jour | `boostCard`, `openBoost` dans `app.js` (garder `data/boosts.js` dans le dépôt, il n'est plus chargé) |
| Training IA du jour (Claude Academy), cercles d'habitudes | `play()`, `habits`, `openHabit("ai")` dans `app.js` |

Conserver sans y toucher : `vitrine.html` et `CV.html` (pages publiques indépendantes, plus liées depuis l'appli), les anciens fichiers `data/lessons*.js` (historique), tous les générateurs `tools/cursus_*.py`.

## 5. Données : ne rien perdre

- `journal.json` est écrit par l'appli : la refonte ne doit RIEN effacer dedans. Les clés qui ne servent plus (`arena.xp`, `ryo`, `tokens`, `food`, `care`, `owned`, `eq`, `decors`, `col`, `notes`, `offers`, `interview`, `boostLog`…) restent telles quelles dans le store et sont simplement ignorées. Un retour en arrière doit rester possible.
- Les clés de progression restent à la même place et au même format : `arena.done`, `arena.rev`, `arena.exams`, `arena.examTry`, `arena.examFail`, `arena.examW`, `arena.dretry`, `arena.rnd`, `days`, `langs`, `aiki`, `daily`, `seen`, `surpriseIdx`, `surpriseDay`, `newsRead`, `newsTab`, `usage`, `answers`.
- Garder `track()` sur chaque action (préfixes `tab:`, `lesson:`, `drill:`, `exam:`, `seance:`, `lang:`, `aiki:`, `news:`, `surprise`), pour que la revue du dimanche continue à lire l'usage.
- Les anciens noms d'onglets (`play`, `arena`, `radar`, `me`, `voyage`) doivent rediriger vers le bon nouvel onglet (`ALIAS` dans `goTab`), car des cartes ou des surprises y renvoient.
- Côté joao-data, `status.json` garde ses champs (`portrait`, `market`, `cv` ne sont plus affichés, ne pas les supprimer).

## 6. Découpage du code conseillé

- `dojo.js` (nouveau, extrait d'`arena.js`) : tout le moteur d'apprentissage (`L`, `findLesson`, `dueList`, `randomSql`, `randomPy`, `cursusCards`, `openVoie`, `examDrill`, `examQuiz`, `examWrite`, `openLesson`, `openTrack`, `speakLesson`, `table`, chargement sql.js et Pyodide). Exposé en `window.DOJO`. Garder un alias `window.ARENA = window.DOJO` le temps de la transition (lang.js et des surprises l'appellent).
- `seance.js` (ex-`daily.js`) : la séance du jour, le cap, la progression.
- `app.js` : les 3 onglets, la surprise, l'actu, le message de Claude, la sync.
- Supprimer `arena.js`, `mosho.js`, `portrait.js`, `daily.js` une fois le code utile déplacé (l'historique git les garde).
- Nettoyer `styles.css` des règles qui ne servent plus (combat, mosho, arc, dex, segs, portrait, heat).

## 7. Les tâches planifiées à mettre à jour après la refonte

Les prompts des tâches planifiées parlent encore de l'Arène, du Mosho, du portrait et des anciens parcours. Ne les modifie pas toi-même : liste à João les changements à faire, il les fera valider dans claude.ai.
- « App João : contenu du jour » : retirer l'étape boost, la tuile qui tourne peut rester (Lectures), remplacer « ajoute UNE leçon à pybase/jsbase » par la règle actuelle de CLAUDE.md (renforcer une voie via son générateur, ou ajouter des modèles à randomSql/randomPy), retirer l'intégration des notes CV.
- « App João : revue de la semaine » : retirer marché, portrait, CV, combats, collection, propositions d'objets ou de décors. Garder le point d'usage, l'adaptation des voies, les propositions oui/non, la vérification Playwright.
- « Coach carrière hebdo » et « Néerlandais quotidien » : inchangés.

## 8. Vérifications avant de pousser

1. `node --check` sur chaque fichier JS modifié ou créé.
2. `grep -n "MOSHO\|PORTRAIT\|foeSvg\|ryo\|tokens" *.js` ne renvoie plus que des lectures inoffensives (ou rien).
3. Playwright (installé dans l'environnement, voir la note système) : charger `index.html` avec le vrai `journal.json` de joao-data injecté dans `localStorage` (clé `joao-app-v1`), en bloquant le réseau externe. Vérifier : aucune erreur de page ; les 3 onglets s'affichent ; la séance du jour se joue jusqu'au score ; une voie s'ouvre et une leçon se réussit ; l'entraînement d'examen 🥋 tourne ; la voie néerlandais s'ouvre ; une technique d'aïkido s'ouvre ; Infos affiche l'actu, les lectures et les surprises passées ; les grades déjà obtenus (`via1`) et les leçons faites sont toujours là.
4. Capture d'écran de chaque onglet à 390 px de large : rien ne dépasse, pas de défilement horizontal.
5. Incrémenter tous les `?v=N` d'`index.html` et le `CACHE` de `sw.js`, et retirer les fichiers supprimés de la liste du service worker s'il y en a une.
6. Réécrire CLAUDE.md : architecture, 3 onglets, données, règles (garder « Règles », « Dépôt privé », la partie Voies et Langues ; retirer Arène, portrait, boost, carrière).
7. Commit court en français sur `main`, après un `git pull --rebase` (la tâche du matin pousse aussi sur `main`).

## 9. Ce que João doit voir à la fin

Un message court : les 3 onglets en une ligne chacun, ce qui a été retiré, la preuve que sa progression est intacte (grades et nombre de leçons), et la liste des changements à faire dans ses tâches planifiées.
