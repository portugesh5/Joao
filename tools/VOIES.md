# Cahier des charges des Voies du code (pour les générateurs tools/cursus_*.py)

Public : João, Business Analyst data (data migration, data quality, secteur assurance et banque), Belge francophone. Il maîtrise le SQL, part de zéro en Python et JavaScript, apprend vite et veut une maîtrise RÉELLE, utile au travail.

## Structure obligatoire (identique à data/cursus-py.js, généré par tools/cursus_py.py : c'est LE modèle à copier)
`window.CURSUS.<cid> = { name, kanji, color, stat, diploma: "免許皆伝", grades: [g1, g2, g3] }`
- `stat` : "data", "build" ou "ia". `color` : une variable CSS parmi --fin, --ai, --accent, --work, --kiz, --psy, --fun, --aiki, --jp.
- Chaque grade : `{ n, key, name, verb, kanji, color, levels: [10 titres], intro, lessons: [30], exam }`, + `runner` ("py" | "sql" | "js") pour un grade où il écrit.
- 10 niveaux × 3 leçons exactement, champ `lv` 1..10, ids uniques au format `<prefixe><lv sur 2 chiffres><a|b|c>` (le préfixe est imposé dans ta mission).
- Grade 1 (Débutant) = LIRE / COMPRENDRE : QCM `{id, lv, title, quiz: true, base, code?, q, options: [3], answer, explain}`.
- Grade 2 (Intermédiaire) = COMPLÉTER : QCM avec un trou `___` dans `code`, `want` = résultat attendu quand c'est exécutable, `q` = "Que mets-tu à la place de ___ ?" (ou une question adaptée), options = morceaux à insérer.
- Grade 3 (Master) = ÉCRIRE / CONSTRUIRE : exercices `{id, lv, title, base, task, starter, hint}` + selon le runner :
  - "py" : `tests` (asserts Python ; exécutés dans Pyodide : stdlib uniquement, sauf `pkgs: ["pandas"]` si indispensable) ;
  - "js" : `tests` (code JS exécuté via `new Function("eq", "console", code + "\n" + tests)` ; `eq(got, exp)` compare en JSON ; `throw` pour un échec) ;
  - "sql" : `solution` (requête de référence ; la requête de João doit renvoyer les mêmes lignes ; `ordered: true` si l'ordre compte) et `seed` (SQL SQLite qui crée et remplit ses propres tables, exécuté avant). Le tableau "Voir les tables" montre les tables créées par `seed`.
- Examens : grades 1 et 2 `exam: {kind: "quiz", pass: 10, items: [12 QCM INÉDITS, jamais vus dans les leçons]}` (items sans id ni explain) ; grade 3 `exam: {kind: "write", pass: 3, items: [3 exercices {id: "<prefixe>x1".., title, task, starter, tests|solution(+seed)}]}`, sans indice, de vrais petits scripts de travail.
- Le générateur écrit `data/cursus-<cid>.js` avec l'en-tête « GÉNÉRÉ par tools/cursus_<cid>.py ».

## Vérification (non négociable)
- Tout ce qui s'exécute est exécuté par le générateur : Python (`python3 -I`), JS (`node`), SQL (`sqlite3` de Python). Pour un QCM « qu'affiche/que renvoie », la bonne option doit être EXACTEMENT la sortie, aucune autre option ne doit l'être. Pour un trou, seule la bonne option doit produire `want`. Pour un exercice : la solution passe les tests, le starter ne les passe pas.
- Ce qui ne s'exécute pas (concepts, outils, produits) : faits vérifiés sur la documentation officielle ou une source fiable, récente. Dans le doute, on n'écrit pas la leçon.
- Le script s'arrête en erreur si une vérification échoue, et compte 30/12/30/12/30/3.

## Pédagogie et style
- Une seule notion par leçon. `base` = 1 à 3 phrases qui enseignent la notion. `explain` = pourquoi, + un pont vers le SQL ou son métier (migration, réconciliation, qualité des données, RGPD, assurance) quand c'est naturel.
- Progression réelle : du tout début jusqu'à l'autonomie sur des tâches de travail. Le grade 3 doit rendre João capable de le faire au boulot.
- Français, tutoiement, direct et chaleureux. JAMAIS de tiret long (—) ni demi-cadratin (–) dans les textes. Pas de noms d'employeurs ou clients réels, rien de personnel (dépôt public). Pas de personnages protégés.
- Les mauvaises options doivent être plausibles (erreurs typiques de débutant), pas absurdes.
