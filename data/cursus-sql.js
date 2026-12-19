// Voie du SQL : 3 grades (lire, compléter, écrire), 10 niveaux de 3 leçons, un examen de passage par grade.
// GÉNÉRÉ par tools/cursus_sql.py (toutes les réponses y sont vérifiées avec sqlite3). Modifier le script, pas ce fichier.
window.CURSUS = window.CURSUS || {};
window.CURSUS.sql = {
 "name": "Voie du SQL",
 "kanji": "表",
 "color": "--work",
 "stat": "data",
 "diploma": "免許皆伝",
 "grades": [
  {
   "n": 1,
   "key": "vsql1",
   "name": "Débutant",
   "verb": "Lire la requête",
   "kanji": "初",
   "color": "--work",
   "levels": [
    "NULL et ses pièges",
    "Jointures externes et doublons",
    "GROUP BY et HAVING",
    "Sous-requêtes",
    "CASE",
    "CTE avec WITH",
    "Fenêtres : classer",
    "Fenêtres : cumuls et LAG",
    "Dates et textes",
    "Ensembles et réconciliation"
   ],
   "intro": "Tu lis une requête sur un petit jeu de données et tu prédis ce qu'elle renvoie : une ligne de résultat par ligne, colonnes séparées par |, NULL écrit NULL. Les pièges qui faussent les contrôles de migration, une notion par leçon. À la fin : l'examen de passage, 12 questions jamais vues, 10 bonnes réponses pour obtenir le grade.",
   "lessons": [
    {
     "id": "vsr01a",
     "lv": 1,
     "title": "COUNT(*) ou COUNT(colonne)",
     "quiz": true,
     "base": "COUNT(*) compte les lignes. COUNT(colonne) ne compte que les valeurs non NULL. Un texte vide '' n'est pas NULL.",
     "code": "CREATE TABLE clients(id INT, email TEXT);\nINSERT INTO clients VALUES (1,'a@x.be'),(2,NULL),(3,''),(4,NULL);\n\nSELECT COUNT(*), COUNT(email) FROM clients;",
     "q": "Que renvoie cette requête ?",
     "options": [
      "4 | 2",
      "4 | 4",
      "4 | 1"
     ],
     "answer": 0,
     "explain": "4 lignes, et 2 emails non NULL : 'a@x.be' et ''. Le vide compte ! En contrôle de complétude, il faut traiter NULL ET '' (NULLIF(TRIM(email), ''))."
    },
    {
     "id": "vsr01b",
     "lv": 1,
     "title": "NULL = NULL",
     "quiz": true,
     "base": "NULL veut dire « inconnu ». Toute comparaison avec NULL (=, <>, >) donne NULL, donc jamais vrai. Pour tester, il faut IS NULL.",
     "code": "CREATE TABLE clients(id INT, email TEXT);\nINSERT INTO clients VALUES (1,'a@x.be'),(2,NULL),(3,NULL);\n\nSELECT COUNT(*) FROM clients WHERE email = NULL;",
     "q": "Que renvoie cette requête ?",
     "options": [
      "0",
      "2",
      "Une erreur"
     ],
     "answer": 0,
     "explain": "email = NULL n'est jamais vrai, même pour les NULL : 0 ligne, sans erreur. C'est le bug silencieux le plus fréquent dans un contrôle de qualité. Écris WHERE email IS NULL."
    },
    {
     "id": "vsr01c",
     "lv": 1,
     "title": "COALESCE, la première valeur connue",
     "quiz": true,
     "base": "COALESCE(a, b, c) renvoie la première valeur non NULL de la liste.",
     "code": "CREATE TABLE contacts(id INT, tel TEXT, email TEXT);\nINSERT INTO contacts VALUES (1,'0470',NULL),(2,NULL,'b@x.be'),(3,NULL,NULL);\n\nSELECT id, COALESCE(tel, email, 'aucun') FROM contacts ORDER BY id;",
     "q": "Que renvoie cette requête ?",
     "options": [
      "1 | 0470\n2 | b@x.be\n3 | aucun",
      "1 | 0470\n2 | NULL\n3 | aucun",
      "1 | 0470\n2 | b@x.be\n3 | NULL"
     ],
     "answer": 0,
     "explain": "Pour 2, tel est NULL donc on prend email. Pour 3, tout est NULL jusqu'à 'aucun'. Parfait pour une valeur par défaut en migration."
    },
    {
     "id": "vsr02a",
     "lv": 2,
     "title": "LEFT JOIN garde toute la gauche",
     "quiz": true,
     "base": "LEFT JOIN garde chaque ligne de la table de gauche. Sans correspondance à droite, les colonnes de droite valent NULL.",
     "code": "CREATE TABLE clients(id INT, nom TEXT);\nCREATE TABLE polices(id INT, client_id INT);\nINSERT INTO clients VALUES (1,'Ana'),(2,'Bob'),(3,'Cleo');\nINSERT INTO polices VALUES (10,1),(11,1),(12,3);\n\nSELECT c.nom, p.id\nFROM clients c LEFT JOIN polices p ON p.client_id = c.id\nORDER BY c.nom, p.id;",
     "q": "Que renvoie cette requête ?",
     "options": [
      "Ana | 10\nAna | 11\nBob | NULL\nCleo | 12",
      "Ana | 10\nAna | 11\nCleo | 12",
      "Ana | 10\nBob | NULL\nCleo | 12"
     ],
     "answer": 0,
     "explain": "Ana a deux polices donc deux lignes, Bob aucune donc une ligne avec NULL. Un JOIN simple aurait perdu Bob."
    },
    {
     "id": "vsr02b",
     "lv": 2,
     "title": "L'anti-jointure",
     "quiz": true,
     "base": "LEFT JOIN puis WHERE droite.id IS NULL : on garde ce qui n'a PAS de correspondance. C'est le contrôle des manquants.",
     "code": "CREATE TABLE clients(id INT, nom TEXT);\nCREATE TABLE polices(id INT, client_id INT);\nINSERT INTO clients VALUES (1,'Ana'),(2,'Bob'),(3,'Cleo');\nINSERT INTO polices VALUES (10,1),(11,1),(12,3);\n\nSELECT c.nom\nFROM clients c LEFT JOIN polices p ON p.client_id = c.id\nWHERE p.id IS NULL;",
     "q": "Que renvoie cette requête ?",
     "options": [
      "Bob",
      "Ana\nCleo",
      "Aucune ligne"
     ],
     "answer": 0,
     "explain": "Seul Bob n'a pas de police. Le même motif trouve les clients de la source absents de la cible après une migration."
    },
    {
     "id": "vsr02c",
     "lv": 2,
     "title": "Les doublons de jointure",
     "quiz": true,
     "base": "Si une clé apparaît plusieurs fois des deux côtés, la jointure multiplie les lignes : 2 contrats × 2 adresses = 4 lignes.",
     "code": "CREATE TABLE contrats(client_id INT, prime INT);\nCREATE TABLE adresses(client_id INT, ville TEXT);\nINSERT INTO contrats VALUES (1,100),(1,200),(2,50);\nINSERT INTO adresses VALUES (1,'Wavre'),(1,'Namur'),(2,'Gand');\n\nSELECT SUM(k.prime)\nFROM contrats k JOIN adresses a ON a.client_id = k.client_id;",
     "q": "Que renvoie cette requête ?",
     "options": [
      "650",
      "350",
      "700"
     ],
     "answer": 0,
     "explain": "Le client 1 a 2 contrats et 2 adresses : chaque prime est comptée deux fois (600), plus 50. Le vrai total est 350. Un total gonflé après jointure, c'est souvent ça."
    },
    {
     "id": "vsr03a",
     "lv": 3,
     "title": "Compter par groupe",
     "quiz": true,
     "base": "GROUP BY fait un paquet par valeur. COUNT(*) compte les lignes de chaque paquet.",
     "code": "CREATE TABLE sinistres(id INT, type TEXT);\nINSERT INTO sinistres VALUES (1,'auto'),(2,'auto'),(3,'habitation'),(4,'vie');\n\nSELECT type, COUNT(*) FROM sinistres GROUP BY type ORDER BY type;",
     "q": "Que renvoie cette requête ?",
     "options": [
      "auto | 2\nhabitation | 1\nvie | 1",
      "auto | 2\nhabitation | 1",
      "auto | 1\nauto | 1\nhabitation | 1\nvie | 1"
     ],
     "answer": 0,
     "explain": "Un paquet par type, une ligne par paquet."
    },
    {
     "id": "vsr03b",
     "lv": 3,
     "title": "HAVING filtre les groupes",
     "quiz": true,
     "base": "WHERE filtre les lignes AVANT le regroupement. HAVING filtre les groupes APRÈS, sur un agrégat.",
     "code": "CREATE TABLE sinistres(id INT, type TEXT, montant INT);\nINSERT INTO sinistres VALUES (1,'auto',500),(2,'auto',700),(3,'habitation',800),(4,'habitation',100),(5,'vie',1500);\n\nSELECT type FROM sinistres\nGROUP BY type\nHAVING SUM(montant) > 1000\nORDER BY type;",
     "q": "Que renvoie cette requête ?",
     "options": [
      "auto\nvie",
      "vie",
      "auto\nhabitation\nvie"
     ],
     "answer": 0,
     "explain": "Sommes : auto 1200, habitation 900, vie 1500. Aucun sinistre auto ne dépasse 1000 seul, mais leur somme oui."
    },
    {
     "id": "vsr03c",
     "lv": 3,
     "title": "AVG ignore les NULL",
     "quiz": true,
     "base": "AVG, SUM, MIN et MAX ignorent les NULL. AVG divise par le nombre de valeurs connues, pas par le nombre de lignes.",
     "code": "CREATE TABLE t(montant INT);\nINSERT INTO t VALUES (100),(200),(NULL),(300);\n\nSELECT AVG(montant) FROM t;",
     "q": "Que renvoie cette requête ?",
     "options": [
      "200.0",
      "150.0",
      "NULL"
     ],
     "answer": 0,
     "explain": "(100 + 200 + 300) / 3 = 200. Si le NULL voulait dire 0, il faut COALESCE(montant, 0) : la moyenne tomberait à 150. C'est une décision métier à documenter."
    },
    {
     "id": "vsr04a",
     "lv": 4,
     "title": "Comparer à la moyenne",
     "quiz": true,
     "base": "Une sous-requête entre parenthèses peut renvoyer une seule valeur, utilisable dans un WHERE.",
     "code": "CREATE TABLE polices(id INT, prime INT);\nINSERT INTO polices VALUES (1,100),(2,200),(3,600);\n\nSELECT id FROM polices WHERE prime > (SELECT AVG(prime) FROM polices);",
     "q": "Que renvoie cette requête ?",
     "options": [
      "3",
      "2\n3",
      "1\n2"
     ],
     "answer": 0,
     "explain": "La moyenne vaut 300 : seule la police 3 la dépasse."
    },
    {
     "id": "vsr04b",
     "lv": 4,
     "title": "IN avec une sous-requête",
     "quiz": true,
     "base": "x IN (SELECT ...) est vrai si x apparaît au moins une fois dans la liste. Les doublons de la liste ne multiplient rien.",
     "code": "CREATE TABLE clients(id INT);\nCREATE TABLE sinistres(client_id INT);\nINSERT INTO clients VALUES (1),(2),(3);\nINSERT INTO sinistres VALUES (1),(1),(3);\n\nSELECT COUNT(*) FROM clients WHERE id IN (SELECT client_id FROM sinistres);",
     "q": "Que renvoie cette requête ?",
     "options": [
      "2",
      "3",
      "1"
     ],
     "answer": 0,
     "explain": "Clients 1 et 3. Contrairement à une jointure, IN ne duplique pas le client 1."
    },
    {
     "id": "vsr04c",
     "lv": 4,
     "title": "Le piège du NOT IN",
     "quiz": true,
     "base": "Si la liste d'un NOT IN contient un NULL, le test n'est jamais vrai : la requête ne renvoie rien.",
     "code": "CREATE TABLE clients(id INT);\nCREATE TABLE resilies(client_id INT);\nINSERT INTO clients VALUES (1),(2),(3);\nINSERT INTO resilies VALUES (1),(NULL);\n\nSELECT COUNT(*) FROM clients WHERE id NOT IN (SELECT client_id FROM resilies);",
     "q": "Que renvoie cette requête ?",
     "options": [
      "0",
      "2",
      "1"
     ],
     "answer": 0,
     "explain": "2 NOT IN (1, NULL) revient à 2 <> 1 AND 2 <> NULL, et 2 <> NULL est inconnu. Résultat : 0. Préfère NOT EXISTS ou un anti-join."
    },
    {
     "id": "vsr05a",
     "lv": 5,
     "title": "Classer avec CASE",
     "quiz": true,
     "base": "CASE teste les WHEN dans l'ordre et s'arrête au premier vrai.",
     "code": "CREATE TABLE polices(id INT, prime INT);\nINSERT INTO polices VALUES (1,600),(2,200),(3,50);\n\nSELECT id,\n  CASE WHEN prime >= 500 THEN 'haut'\n       WHEN prime >= 200 THEN 'moyen'\n       ELSE 'bas' END\nFROM polices ORDER BY id;",
     "q": "Que renvoie cette requête ?",
     "options": [
      "1 | haut\n2 | moyen\n3 | bas",
      "1 | haut\n2 | bas\n3 | bas",
      "1 | moyen\n2 | moyen\n3 | bas"
     ],
     "answer": 0,
     "explain": "600 tombe dans le premier WHEN, 200 dans le second (>= inclut 200), 50 dans le ELSE."
    },
    {
     "id": "vsr05b",
     "lv": 5,
     "title": "CASE sans ELSE",
     "quiz": true,
     "base": "Sans ELSE, une ligne qui ne correspond à aucun WHEN reçoit NULL.",
     "code": "CREATE TABLE polices(id INT, statut TEXT);\nINSERT INTO polices VALUES (1,'A'),(2,'X'),(3,'R');\n\nSELECT id,\n  CASE WHEN statut = 'A' THEN 'actif'\n       WHEN statut = 'R' THEN 'résilié' END\nFROM polices ORDER BY id;",
     "q": "Que renvoie cette requête ?",
     "options": [
      "1 | actif\n2 | NULL\n3 | résilié",
      "1 | actif\n2 | X\n3 | résilié",
      "1 | actif\n3 | résilié"
     ],
     "answer": 0,
     "explain": "Le code X n'est pas prévu : NULL, et la ligne reste. En migration, un ELSE 'INCONNU' rend ces codes visibles au lieu de les cacher."
    },
    {
     "id": "vsr05c",
     "lv": 5,
     "title": "Compter avec CASE",
     "quiz": true,
     "base": "SUM(CASE WHEN condition THEN 1 ELSE 0 END) compte les lignes qui respectent la condition, à côté d'autres agrégats.",
     "code": "CREATE TABLE clients(id INT, email TEXT);\nINSERT INTO clients VALUES (1,'a@x.be'),(2,NULL),(3,'c@x.be'),(4,NULL),(5,'e@x.be');\n\nSELECT SUM(CASE WHEN email IS NULL THEN 1 ELSE 0 END), COUNT(*) FROM clients;",
     "q": "Que renvoie cette requête ?",
     "options": [
      "2 | 5",
      "3 | 5",
      "2 | 3"
     ],
     "answer": 0,
     "explain": "2 emails NULL sur 5 lignes, en une seule lecture de la table. La base de tout rapport de qualité."
    },
    {
     "id": "vsr06a",
     "lv": 6,
     "title": "Nommer une étape",
     "quiz": true,
     "base": "WITH nom AS (SELECT ...) crée une table temporaire nommée, utilisable dans la requête qui suit.",
     "code": "CREATE TABLE sinistres(id INT, montant INT);\nINSERT INTO sinistres VALUES (1,500),(2,1200),(3,3000),(4,1000);\n\nWITH gros AS (\n  SELECT * FROM sinistres WHERE montant > 1000\n)\nSELECT COUNT(*) FROM gros;",
     "q": "Que renvoie cette requête ?",
     "options": [
      "2",
      "3",
      "4"
     ],
     "answer": 0,
     "explain": "1200 et 3000. 1000 n'est pas strictement supérieur à 1000."
    },
    {
     "id": "vsr06b",
     "lv": 6,
     "title": "Agréger puis filtrer",
     "quiz": true,
     "base": "Une CTE peut agréger ; la requête finale filtre sur le résultat comme sur une vraie table.",
     "code": "CREATE TABLE sinistres(client_id INT, montant INT);\nINSERT INTO sinistres VALUES (1,800),(1,400),(2,900),(3,1500);\n\nWITH tot AS (\n  SELECT client_id, SUM(montant) AS s FROM sinistres GROUP BY client_id\n)\nSELECT client_id, s FROM tot WHERE s > 1000 ORDER BY client_id;",
     "q": "Que renvoie cette requête ?",
     "options": [
      "1 | 1200\n3 | 1500",
      "3 | 1500",
      "1 | 1200\n2 | 900\n3 | 1500"
     ],
     "answer": 0,
     "explain": "Le client 1 totalise 1200. C'est l'équivalent lisible d'un HAVING, et on peut continuer à enchaîner les étapes."
    },
    {
     "id": "vsr06c",
     "lv": 6,
     "title": "Plusieurs CTE",
     "quiz": true,
     "base": "On enchaîne plusieurs CTE séparées par des virgules. Chacune peut utiliser les précédentes.",
     "code": "CREATE TABLE src(id INT);\nCREATE TABLE cible(id INT);\nINSERT INTO src VALUES (1),(2),(3),(4);\nINSERT INTO cible VALUES (1),(2),(5);\n\nWITH a AS (SELECT id FROM src),\n     b AS (SELECT id FROM cible)\nSELECT (SELECT COUNT(*) FROM a),\n       (SELECT COUNT(*) FROM b),\n       (SELECT COUNT(*) FROM a WHERE id NOT IN (SELECT id FROM b));",
     "q": "Que renvoie cette requête ?",
     "options": [
      "4 | 3 | 2",
      "4 | 3 | 1",
      "4 | 3 | 3"
     ],
     "answer": 0,
     "explain": "4 en source, 3 en cible, mais 2 manquants (3 et 4) : la cible contient un 5 en trop. Une différence de comptage de 1 cachait 2 manquants et 1 intrus."
    },
    {
     "id": "vsr07a",
     "lv": 7,
     "title": "ROW_NUMBER",
     "quiz": true,
     "base": "ROW_NUMBER() OVER (ORDER BY ...) numérote les lignes 1, 2, 3 selon un ordre, sans regrouper.",
     "code": "CREATE TABLE polices(nom TEXT, prime INT);\nINSERT INTO polices VALUES ('Ana',300),('Bob',500),('Cleo',100);\n\nSELECT nom, ROW_NUMBER() OVER (ORDER BY prime DESC) AS rn\nFROM polices ORDER BY rn;",
     "q": "Que renvoie cette requête ?",
     "options": [
      "Bob | 1\nAna | 2\nCleo | 3",
      "Ana | 1\nBob | 2\nCleo | 3",
      "Cleo | 1\nAna | 2\nBob | 3"
     ],
     "answer": 0,
     "explain": "Prime la plus haute = 1. Une fonction de fenêtre garde toutes les lignes, contrairement à GROUP BY."
    },
    {
     "id": "vsr07b",
     "lv": 7,
     "title": "RANK et les ex aequo",
     "quiz": true,
     "base": "RANK() donne le même rang aux ex aequo puis saute des places. DENSE_RANK() ne saute pas.",
     "code": "CREATE TABLE scores(nom TEXT, score INT);\nINSERT INTO scores VALUES ('Ana',90),('Bob',90),('Cleo',80);\n\nSELECT nom, RANK() OVER (ORDER BY score DESC)\nFROM scores ORDER BY nom;",
     "q": "Que renvoie cette requête ?",
     "options": [
      "Ana | 1\nBob | 1\nCleo | 3",
      "Ana | 1\nBob | 1\nCleo | 2",
      "Ana | 1\nBob | 2\nCleo | 3"
     ],
     "answer": 0,
     "explain": "Deux premiers ex aequo, donc Cleo est 3e. Avec DENSE_RANK elle serait 2e, avec ROW_NUMBER Bob serait 2e."
    },
    {
     "id": "vsr07c",
     "lv": 7,
     "title": "PARTITION BY : la dernière version",
     "quiz": true,
     "base": "PARTITION BY recommence la numérotation pour chaque valeur. rn = 1 avec ORDER BY ... DESC garde la plus récente par clé.",
     "code": "CREATE TABLE versions(client_id INT, version INT, ville TEXT);\nINSERT INTO versions VALUES (1,1,'Wavre'),(1,2,'Namur'),(2,1,'Gand');\n\nSELECT client_id, ville FROM (\n  SELECT *, ROW_NUMBER() OVER (\n    PARTITION BY client_id ORDER BY version DESC) AS rn\n  FROM versions)\nWHERE rn = 1 ORDER BY client_id;",
     "q": "Que renvoie cette requête ?",
     "options": [
      "1 | Namur\n2 | Gand",
      "1 | Wavre\n2 | Gand",
      "1 | Namur"
     ],
     "answer": 0,
     "explain": "Pour le client 1, la version 2 (Namur) reçoit rn = 1. C'est LE motif de dédoublonnage en migration."
    },
    {
     "id": "vsr08a",
     "lv": 8,
     "title": "Le cumul avec SUM OVER",
     "quiz": true,
     "base": "SUM(x) OVER (ORDER BY ...) fait un total cumulé : chaque ligne additionne toutes les précédentes et elle-même.",
     "code": "CREATE TABLE paiements(mois INT, montant INT);\nINSERT INTO paiements VALUES (1,100),(2,50),(3,200);\n\nSELECT mois, SUM(montant) OVER (ORDER BY mois) FROM paiements ORDER BY mois;",
     "q": "Que renvoie cette requête ?",
     "options": [
      "1 | 100\n2 | 150\n3 | 350",
      "1 | 350\n2 | 350\n3 | 350",
      "1 | 100\n2 | 50\n3 | 200"
     ],
     "answer": 0,
     "explain": "100, puis 100 + 50, puis 150 + 200. Sans ORDER BY dans le OVER, chaque ligne aurait le total 350."
    },
    {
     "id": "vsr08b",
     "lv": 8,
     "title": "Le total du groupe sur chaque ligne",
     "quiz": true,
     "base": "SUM(x) OVER (PARTITION BY g), sans ORDER BY, met le total du groupe sur chaque ligne du groupe.",
     "code": "CREATE TABLE sinistres(id INT, type TEXT, montant INT);\nINSERT INTO sinistres VALUES (1,'auto',100),(2,'auto',300),(3,'vie',50);\n\nSELECT id, SUM(montant) OVER (PARTITION BY type) FROM sinistres ORDER BY id;",
     "q": "Que renvoie cette requête ?",
     "options": [
      "1 | 400\n2 | 400\n3 | 50",
      "1 | 100\n2 | 400\n3 | 50",
      "1 | 450\n2 | 450\n3 | 450"
     ],
     "answer": 0,
     "explain": "Chaque sinistre auto voit le total auto (400). Pratique pour calculer une part : montant / total du groupe."
    },
    {
     "id": "vsr08c",
     "lv": 8,
     "title": "LAG : la ligne d'avant",
     "quiz": true,
     "base": "LAG(x) OVER (ORDER BY ...) lit la valeur de la ligne précédente. Pour la première ligne, il n'y en a pas : NULL.",
     "code": "CREATE TABLE soldes(mois INT, montant INT);\nINSERT INTO soldes VALUES (1,100),(2,150),(3,120);\n\nSELECT mois, montant - LAG(montant) OVER (ORDER BY mois) FROM soldes ORDER BY mois;",
     "q": "Que renvoie cette requête ?",
     "options": [
      "1 | NULL\n2 | 50\n3 | -30",
      "1 | 0\n2 | 50\n3 | -30",
      "1 | NULL\n2 | 50\n3 | 30"
     ],
     "answer": 0,
     "explain": "150 - 100 = 50, 120 - 150 = -30. Le premier mois n'a pas de précédent. Idéal pour repérer une variation anormale d'un mois à l'autre."
    },
    {
     "id": "vsr09a",
     "lv": 9,
     "title": "Une date mal formatée",
     "quiz": true,
     "base": "SQLite stocke les dates en texte. Au format ISO 'AAAA-MM-JJ', l'ordre du texte est l'ordre des dates. Un autre format casse les comparaisons.",
     "code": "CREATE TABLE polices(id INT, debut TEXT);\nINSERT INTO polices VALUES (1,'2024-07-01'),(2,'2023-12-31'),(3,'01/09/2024');\n\nSELECT COUNT(*) FROM polices WHERE debut > '2024-06-01';",
     "q": "Que renvoie cette requête ?",
     "options": [
      "1",
      "2",
      "Une erreur"
     ],
     "answer": 0,
     "explain": "'01/09/2024' commence par '0', plus petit que '2' : comparé comme du texte, il échoue alors qu'il tombe après juin 2024. Pas d'erreur, juste un résultat faux : il faut contrôler le format avant de migrer."
    },
    {
     "id": "vsr09b",
     "lv": 9,
     "title": "Écart entre deux dates",
     "quiz": true,
     "base": "julianday(d) transforme une date en nombre de jours. La différence de deux julianday donne un écart en jours (un nombre à virgule).",
     "code": "CREATE TABLE sinistres(id INT, survenu TEXT, declare TEXT);\nINSERT INTO sinistres VALUES (1,'2024-02-01','2024-03-01'),(2,'2024-12-30','2025-01-02');\n\nSELECT id, julianday(declare) - julianday(survenu) FROM sinistres ORDER BY id;",
     "q": "Que renvoie cette requête ?",
     "options": [
      "1 | 29.0\n2 | 3.0",
      "1 | 30.0\n2 | 3.0",
      "1 | 29.0\n2 | -362.0"
     ],
     "answer": 0,
     "explain": "2024 est bissextile : février a 29 jours. Le passage d'année est géré. Le délai de déclaration d'un sinistre se calcule comme ça."
    },
    {
     "id": "vsr09c",
     "lv": 9,
     "title": "Nettoyer avant de compter",
     "quiz": true,
     "base": "TRIM enlève les espaces autour, UPPER met en majuscules. Sans nettoyage, ' Wavre' et 'WAVRE' sont deux valeurs différentes.",
     "code": "CREATE TABLE clients(id INT, ville TEXT);\nINSERT INTO clients VALUES (1,' Wavre'),(2,'WAVRE'),(3,'wavre '),(4,'Namur');\n\nSELECT COUNT(DISTINCT UPPER(TRIM(ville))) FROM clients;",
     "q": "Que renvoie cette requête ?",
     "options": [
      "2",
      "4",
      "3"
     ],
     "answer": 0,
     "explain": "Après nettoyage : WAVRE et NAMUR. COUNT(DISTINCT ville) brut aurait dit 4. Normaliser avant de comparer, c'est la règle d'or de la réconciliation."
    },
    {
     "id": "vsr10a",
     "lv": 10,
     "title": "UNION ou UNION ALL",
     "quiz": true,
     "base": "UNION empile deux résultats et supprime les doublons. UNION ALL empile tout, doublons compris.",
     "code": "CREATE TABLE src(id INT);\nCREATE TABLE cible(id INT);\nINSERT INTO src VALUES (1),(2),(3);\nINSERT INTO cible VALUES (2),(3),(4);\n\nSELECT COUNT(*) FROM (SELECT id FROM src UNION SELECT id FROM cible);",
     "q": "Que renvoie cette requête ?",
     "options": [
      "4",
      "6",
      "2"
     ],
     "answer": 0,
     "explain": "Valeurs distinctes : 1, 2, 3, 4. Avec UNION ALL, on aurait 6."
    },
    {
     "id": "vsr10b",
     "lv": 10,
     "title": "EXCEPT : les manquants",
     "quiz": true,
     "base": "A EXCEPT B renvoie les lignes de A absentes de B. L'ordre compte : B EXCEPT A donne l'inverse.",
     "code": "CREATE TABLE src(id INT);\nCREATE TABLE cible(id INT);\nINSERT INTO src VALUES (1),(2),(3),(4);\nINSERT INTO cible VALUES (2),(4),(5);\n\nSELECT id FROM src EXCEPT SELECT id FROM cible ORDER BY id;",
     "q": "Que renvoie cette requête ?",
     "options": [
      "1\n3",
      "5",
      "1\n3\n5"
     ],
     "answer": 0,
     "explain": "1 et 3 sont en source mais pas en cible : les manquants. Le 5 (en trop dans la cible) sortirait avec cible EXCEPT src."
    },
    {
     "id": "vsr10c",
     "lv": 10,
     "title": "Quand les totaux mentent",
     "quiz": true,
     "base": "Un contrôle de réconciliation compare des comptes et des sommes entre source et cible. C'est nécessaire, mais pas suffisant.",
     "code": "CREATE TABLE src(id INT, montant INT);\nCREATE TABLE cible(id INT, montant INT);\nINSERT INTO src VALUES (1,100),(2,200),(3,300);\nINSERT INTO cible VALUES (1,100),(2,250),(4,250);\n\nSELECT (SELECT COUNT(*) FROM src) - (SELECT COUNT(*) FROM cible),\n       (SELECT SUM(montant) FROM src) - (SELECT SUM(montant) FROM cible);",
     "q": "Que renvoie cette requête ?",
     "options": [
      "0 | 0",
      "1 | 50",
      "0 | 50"
     ],
     "answer": 0,
     "explain": "Comptes et sommes identiques, et pourtant : l'id 3 manque, l'id 4 est en trop et le montant de l'id 2 a changé. Après les totaux, toujours un contrôle ligne à ligne (EXCEPT ou anti-join)."
    }
   ],
   "exam": {
    "kind": "quiz",
    "items": [
     {
      "code": "CREATE TABLE clients(id INT, ville TEXT);\nINSERT INTO clients VALUES (1,'Wavre'),(2,'Namur'),(3,NULL),(4,'Wavre');\n\nSELECT COUNT(DISTINCT ville) FROM clients;",
      "q": "Que renvoie cette requête ?",
      "options": [
       "2",
       "3",
       "4"
      ],
      "answer": 0
     },
     {
      "code": "SELECT 7 / 2, 7 / 2.0;",
      "q": "Que renvoie cette requête ?",
      "options": [
       "3 | 3.5",
       "3.5 | 3.5",
       "3 | 3"
      ],
      "answer": 0
     },
     {
      "code": "SELECT NULL + 5, 'a' || NULL;",
      "q": "Que renvoie cette requête ?",
      "options": [
       "NULL | NULL",
       "5 | a",
       "5 | NULL"
      ],
      "answer": 0
     },
     {
      "code": "CREATE TABLE clients(id INT, nom TEXT);\nCREATE TABLE polices(id INT, client_id INT, type TEXT);\nINSERT INTO clients VALUES (1,'Ana'),(2,'Bob');\nINSERT INTO polices VALUES (10,1,'auto'),(11,2,'vie');\n\nSELECT c.nom, p.id\nFROM clients c LEFT JOIN polices p\n  ON p.client_id = c.id AND p.type = 'auto'\nORDER BY c.nom;",
      "q": "Que renvoie cette requête ?",
      "options": [
       "Ana | 10\nBob | NULL",
       "Ana | 10",
       "Ana | 10\nBob | 11"
      ],
      "answer": 0
     },
     {
      "code": "CREATE TABLE contacts(email TEXT);\nINSERT INTO contacts VALUES ('a'),('b'),('a'),('c'),('b'),('a');\n\nSELECT email, COUNT(*) FROM contacts\nGROUP BY email HAVING COUNT(*) > 1\nORDER BY email;",
      "q": "Que renvoie cette requête ?",
      "options": [
       "a | 3\nb | 2",
       "a | 3",
       "a | 2\nb | 1"
      ],
      "answer": 0
     },
     {
      "code": "CREATE TABLE clients(id INT, nom TEXT);\nCREATE TABLE sinistres(id INT, client_id INT);\nINSERT INTO clients VALUES (1,'Ana'),(2,'Bob'),(3,'Cleo');\nINSERT INTO sinistres VALUES (50,2);\n\nSELECT nom FROM clients c\nWHERE NOT EXISTS (SELECT 1 FROM sinistres s WHERE s.client_id = c.id)\nORDER BY nom;",
      "q": "Que renvoie cette requête ?",
      "options": [
       "Ana\nCleo",
       "Bob",
       "Ana\nBob\nCleo"
      ],
      "answer": 0
     },
     {
      "code": "CREATE TABLE t(m INT);\nINSERT INTO t VALUES (800);\n\nSELECT CASE WHEN m > 100 THEN 'A'\n            WHEN m > 500 THEN 'B'\n            ELSE 'C' END\nFROM t;",
      "q": "Que renvoie cette requête ?",
      "options": [
       "A",
       "B",
       "C"
      ],
      "answer": 0
     },
     {
      "code": "CREATE TABLE t(score INT);\nINSERT INTO t VALUES (50),(70),(70),(40);\n\nSELECT score, DENSE_RANK() OVER (ORDER BY score DESC)\nFROM t ORDER BY score DESC;",
      "q": "Que renvoie cette requête ?",
      "options": [
       "70 | 1\n70 | 1\n50 | 2\n40 | 3",
       "70 | 1\n70 | 1\n50 | 3\n40 | 4",
       "70 | 1\n70 | 2\n50 | 3\n40 | 4"
      ],
      "answer": 0
     },
     {
      "code": "CREATE TABLE v(id INT, debut TEXT);\nINSERT INTO v VALUES (1,'2023-01-01'),(2,'2024-01-01'),(3,'2025-01-01');\n\nSELECT id, LEAD(debut) OVER (ORDER BY debut) FROM v ORDER BY id;",
      "q": "Que renvoie cette requête ?",
      "options": [
       "1 | 2024-01-01\n2 | 2025-01-01\n3 | NULL",
       "1 | NULL\n2 | 2023-01-01\n3 | 2024-01-01",
       "1 | 2024-01-01\n2 | 2025-01-01\n3 | 2025-01-01"
      ],
      "answer": 0
     },
     {
      "code": "CREATE TABLE t(email TEXT);\nINSERT INTO t VALUES ('ana@mail.be');\n\nSELECT SUBSTR(email, INSTR(email, '@') + 1) FROM t;",
      "q": "Que renvoie cette requête ?",
      "options": [
       "mail.be",
       "@mail.be",
       "ana"
      ],
      "answer": 0
     },
     {
      "code": "CREATE TABLE src(id INT);\nCREATE TABLE cible(id INT);\nINSERT INTO src VALUES (1),(2),(3),(3);\nINSERT INTO cible VALUES (3),(4),(2);\n\nSELECT COUNT(*) FROM (SELECT id FROM src INTERSECT SELECT id FROM cible);",
      "q": "Que renvoie cette requête ?",
      "options": [
       "2",
       "3",
       "5"
      ],
      "answer": 0
     },
     {
      "code": "CREATE TABLE s(d TEXT);\nINSERT INTO s VALUES ('2023-05-01'),('2024-01-02'),('2024-12-31');\n\nSELECT strftime('%Y', d), COUNT(*) FROM s GROUP BY 1 ORDER BY 1;",
      "q": "Que renvoie cette requête ?",
      "options": [
       "2023 | 1\n2024 | 2",
       "2024 | 3",
       "05 | 1\n01 | 1\n12 | 1"
      ],
      "answer": 0
     }
    ],
    "pass": 10
   },
   "drill": [
    {
     "code": "CREATE TABLE polices(id INT, agent TEXT);\nINSERT INTO polices VALUES (1,'Lea'),(2,NULL),(3,'Lea'),(4,'Max');\n\nSELECT COUNT(*), COUNT(agent), COUNT(DISTINCT agent) FROM polices;",
     "q": "Que renvoie cette requête ?",
     "options": [
      "4 | 3 | 2",
      "4 | 4 | 3",
      "3 | 3 | 2"
     ],
     "answer": 0,
     "explain": "COUNT(*) compte les 4 lignes, COUNT(agent) saute le NULL (3), COUNT(DISTINCT agent) garde Lea et Max (2). Trois chiffres différents pour la même table : précise toujours lequel tu annonces au métier."
    },
    {
     "code": "SELECT 9 / 4, 9 % 4, 9 / 4.0;",
     "q": "Que renvoie cette requête ?",
     "options": [
      "2 | 1 | 2.25",
      "2.25 | 1 | 2.25",
      "2 | 2 | 2.25"
     ],
     "answer": 0,
     "explain": "Entre deux entiers, / coupe la virgule (2) et % donne le reste (1). Un seul décimal (4.0) et tu obtiens 2.25. Piège classique dans un taux de réussite : écris 100.0 * ok / total."
    },
    {
     "code": "SELECT COALESCE(NULL, 0) + 5, NULL = NULL, NULL IS NULL;",
     "q": "Que renvoie cette requête ?",
     "options": [
      "5 | NULL | 1",
      "NULL | 1 | 1",
      "5 | 1 | 1"
     ],
     "answer": 0,
     "explain": "COALESCE remplace le NULL par 0, donc 5. NULL = NULL ne vaut pas vrai mais NULL (inconnu) : pour tester un vide, c'est IS NULL, qui renvoie 1 (vrai)."
    },
    {
     "code": "CREATE TABLE clients(id INT, nom TEXT);\nCREATE TABLE contrats(id INT, client_id INT);\nINSERT INTO clients VALUES (1,'Ana'),(2,'Bob');\nINSERT INTO contrats VALUES (10,1),(11,1),(12,3);\n\nSELECT c.nom, COUNT(k.id)\nFROM clients c LEFT JOIN contrats k ON k.client_id = c.id\nGROUP BY c.nom ORDER BY c.nom;",
     "q": "Que renvoie cette requête ?",
     "options": [
      "Ana | 2\nBob | 0",
      "Ana | 2\nBob | 1",
      "Ana | 2"
     ],
     "answer": 0,
     "explain": "LEFT JOIN garde Bob même sans contrat, et COUNT(k.id) compte 0 pour lui car k.id est NULL. Le contrat 12 (client 3 inconnu) disparaît : c'est un orphelin, à chercher avec une autre requête."
    },
    {
     "code": "CREATE TABLE ventes(region TEXT, montant INT);\nINSERT INTO ventes VALUES ('BW',100),('BW',300),('NA',50),('NA',20),('LG',500);\n\nSELECT region, SUM(montant) FROM ventes\nWHERE montant > 30\nGROUP BY region HAVING SUM(montant) > 60\nORDER BY region;",
     "q": "Que renvoie cette requête ?",
     "options": [
      "BW | 400\nLG | 500",
      "BW | 400\nLG | 500\nNA | 70",
      "BW | 400\nLG | 500\nNA | 50"
     ],
     "answer": 0,
     "explain": "WHERE filtre les lignes AVANT le regroupement (le 20 de NA disparaît), HAVING filtre les groupes APRÈS : NA ne fait plus que 50, sous la barre de 60."
    },
    {
     "code": "CREATE TABLE src(id INT);\nCREATE TABLE cible(id INT);\nINSERT INTO src VALUES (1),(2),(3);\nINSERT INTO cible VALUES (2),(NULL);\n\nSELECT COUNT(*) FROM src WHERE id NOT IN (SELECT id FROM cible);",
     "q": "Que renvoie cette requête ?",
     "options": [
      "0",
      "2",
      "1"
     ],
     "answer": 0,
     "explain": "Le piège le plus sournois du SQL : un seul NULL dans la sous-requête et NOT IN ne renvoie plus rien, car « 1 <> NULL » est inconnu. Pour chercher les manquants, préfère NOT EXISTS ou un LEFT JOIN ... IS NULL."
    },
    {
     "code": "CREATE TABLE t(prime INT);\nINSERT INTO t VALUES (NULL),(0),(250);\n\nSELECT prime, CASE WHEN prime IS NULL THEN 'vide'\n                   WHEN prime = 0 THEN 'zéro'\n                   ELSE 'ok' END\nFROM t ORDER BY prime;",
     "q": "Que renvoie cette requête ?",
     "options": [
      "NULL | vide\n0 | zéro\n250 | ok",
      "NULL | ok\n0 | zéro\n250 | ok",
      "0 | zéro\n250 | ok\nNULL | vide"
     ],
     "answer": 0,
     "explain": "Le CASE teste dans l'ordre et s'arrête au premier vrai. Le NULL est rattrapé par IS NULL ; sans cette ligne, il tomberait dans ELSE. Et en SQLite, ORDER BY place les NULL en premier."
    },
    {
     "code": "CREATE TABLE sinistres(id INT, montant INT);\nINSERT INTO sinistres VALUES (1,100),(2,900),(3,400);\n\nWITH gros AS (SELECT * FROM sinistres WHERE montant >= 400)\nSELECT COUNT(*), SUM(montant) FROM gros;",
     "q": "Que renvoie cette requête ?",
     "options": [
      "2 | 1300",
      "3 | 1400",
      "1 | 900"
     ],
     "answer": 0,
     "explain": "Le WITH nomme une table temporaire (gros) qui ne garde que 900 et 400. La requête finale lit cette table : 2 lignes, 1300 au total. C'est une sous-requête, en plus lisible."
    },
    {
     "code": "CREATE TABLE t(agence TEXT, prime INT);\nINSERT INTO t VALUES ('A',300),('A',100),('B',200),('B',500);\n\nSELECT agence, prime, ROW_NUMBER() OVER (PARTITION BY agence ORDER BY prime DESC)\nFROM t ORDER BY agence, prime DESC;",
     "q": "Que renvoie cette requête ?",
     "options": [
      "A | 300 | 1\nA | 100 | 2\nB | 500 | 1\nB | 200 | 2",
      "A | 300 | 1\nA | 100 | 2\nB | 500 | 3\nB | 200 | 4",
      "A | 300 | 2\nA | 100 | 1\nB | 500 | 2\nB | 200 | 1"
     ],
     "answer": 0,
     "explain": "PARTITION BY remet le compteur à 1 pour chaque agence. Garder « rn = 1 » donne la plus grosse prime par agence : c'est aussi la technique de dédoublonnage la plus utilisée en migration."
    },
    {
     "code": "CREATE TABLE m(mois INT, total INT);\nINSERT INTO m VALUES (1,100),(2,150),(3,120);\n\nSELECT mois, total - LAG(total) OVER (ORDER BY mois) FROM m ORDER BY mois;",
     "q": "Que renvoie cette requête ?",
     "options": [
      "1 | NULL\n2 | 50\n3 | -30",
      "1 | 0\n2 | 50\n3 | -30",
      "1 | 100\n2 | 50\n3 | -30"
     ],
     "answer": 0,
     "explain": "LAG lit la ligne d'avant. Le mois 1 n'a pas de « mois d'avant » : LAG vaut NULL et 100 - NULL donne NULL. Si tu veux 0, entoure avec COALESCE."
    },
    {
     "code": "SELECT UPPER(TRIM('  be ')) || '-' || LENGTH('Wavre');",
     "q": "Que renvoie cette requête ?",
     "options": [
      "BE-5",
      " BE -5",
      "be-5"
     ],
     "answer": 0,
     "explain": "TRIM retire les espaces autour, UPPER met en majuscules, || colle les textes et LENGTH compte 5 lettres. Nettoyer un code pays avant de comparer, c'est la base d'un contrôle de qualité."
    },
    {
     "code": "CREATE TABLE src(id INT);\nCREATE TABLE cible(id INT);\nINSERT INTO src VALUES (1),(2),(2),(5);\nINSERT INTO cible VALUES (2),(3);\n\nSELECT id FROM src EXCEPT SELECT id FROM cible ORDER BY id;",
     "q": "Que renvoie cette requête ?",
     "options": [
      "1\n5",
      "1\n2\n5",
      "3"
     ],
     "answer": 0,
     "explain": "EXCEPT garde ce qui est dans src mais pas dans cible, et retire les doublons au passage : 1 et 5 n'ont pas été migrés. Dans l'autre sens (cible EXCEPT src), tu trouverais les lignes en trop, ici 3."
    },
    {
     "code": "CREATE TABLE t(agent TEXT, ventes INT);\nINSERT INTO t VALUES ('Ana',9),('Bob',9),('Cleo',7);\n\nSELECT agent, RANK() OVER (ORDER BY ventes DESC),\n       DENSE_RANK() OVER (ORDER BY ventes DESC)\nFROM t ORDER BY agent;",
     "q": "Que renvoie cette requête ?",
     "options": [
      "Ana | 1 | 1\nBob | 1 | 1\nCleo | 3 | 2",
      "Ana | 1 | 1\nBob | 1 | 1\nCleo | 2 | 2",
      "Ana | 1 | 1\nBob | 2 | 2\nCleo | 3 | 3"
     ],
     "answer": 0,
     "explain": "Ana et Bob sont à égalité : tous les deux 1er. RANK saute ensuite une place (Cleo 3e, comme aux JO), DENSE_RANK ne saute rien (Cleo 2e). ROW_NUMBER, lui, aurait départagé au hasard."
    },
    {
     "code": "CREATE TABLE m(mois INT, total INT);\nINSERT INTO m VALUES (1,100),(2,150),(3,120);\n\nSELECT mois, LEAD(total) OVER (ORDER BY mois) FROM m ORDER BY mois;",
     "q": "Que renvoie cette requête ?",
     "options": [
      "1 | 150\n2 | 120\n3 | NULL",
      "1 | NULL\n2 | 100\n3 | 150",
      "1 | 150\n2 | 120\n3 | 120"
     ],
     "answer": 0,
     "explain": "LEAD regarde la ligne SUIVANTE (LAG, la précédente). Le dernier mois n'a pas de suivant : NULL, pas une copie de sa propre valeur."
    },
    {
     "code": "CREATE TABLE clients(id INT, nom TEXT);\nCREATE TABLE polices(client_id INT, type TEXT);\nINSERT INTO clients VALUES (1,'Ana'),(2,'Bob');\nINSERT INTO polices VALUES (1,'auto'),(2,'vie');\n\nSELECT c.nom, p.type\nFROM clients c LEFT JOIN polices p ON p.client_id = c.id\nWHERE p.type = 'auto'\nORDER BY c.nom;",
     "q": "Que renvoie cette requête ?",
     "options": [
      "Ana | auto",
      "Ana | auto\nBob | NULL",
      "Ana | auto\nBob | vie"
     ],
     "answer": 0,
     "explain": "Le filtre est dans WHERE, donc appliqué APRÈS la jointure : la ligne de Bob (type vie) ne passe pas et disparaît. Mis dans le ON, le même filtre aurait gardé Bob avec NULL. ON = comment joindre, WHERE = quelles lignes garder."
    },
    {
     "code": "CREATE TABLE t(m INT);\nINSERT INTO t VALUES (300),(50);\n\nSELECT m, CASE WHEN m > 100 THEN 'moyen'\n               WHEN m > 200 THEN 'gros'\n               ELSE 'petit' END\nFROM t ORDER BY m;",
     "q": "Que renvoie cette requête ?",
     "options": [
      "50 | petit\n300 | moyen",
      "50 | petit\n300 | gros",
      "50 | moyen\n300 | gros"
     ],
     "answer": 0,
     "explain": "300 est bien > 200, mais il est d'abord > 100 : le CASE s'arrête au PREMIER WHEN vrai. Avec des seuils, écris toujours le plus grand en premier."
    },
    {
     "code": "SELECT 'BE' || NULL, COALESCE('BE' || NULL, 'inconnu'), LENGTH('');",
     "q": "Que renvoie cette requête ?",
     "options": [
      "NULL | inconnu | 0",
      "BE | BE | 0",
      "BE | inconnu | NULL"
     ],
     "answer": 0,
     "explain": "Coller un NULL à un texte donne NULL (en SQLite et en standard SQL), comme NULL + 5. COALESCE rattrape le trou. Un texte vide '', lui, existe : longueur 0, pas NULL."
    },
    {
     "code": "CREATE TABLE t(email TEXT);\nINSERT INTO t VALUES ('lea.dupont@assur.be');\n\nSELECT SUBSTR(email, 1, INSTR(email, '@') - 1) FROM t;",
     "q": "Que renvoie cette requête ?",
     "options": [
      "lea.dupont",
      "lea.dupont@",
      "assur.be"
     ],
     "answer": 0,
     "explain": "INSTR donne la position du @ (11). SUBSTR(email, 1, 10) prend les 10 premiers caractères : tout ce qui est avant le @. Sans le - 1, tu garderais le @ lui-même."
    },
    {
     "code": "CREATE TABLE clients(id INT, nom TEXT);\nCREATE TABLE sinistres(client_id INT);\nINSERT INTO clients VALUES (1,'Ana'),(2,'Bob'),(3,'Cleo');\nINSERT INTO sinistres VALUES (2),(2),(3);\n\nSELECT nom FROM clients c\nWHERE EXISTS (SELECT 1 FROM sinistres s WHERE s.client_id = c.id)\nORDER BY nom;",
     "q": "Que renvoie cette requête ?",
     "options": [
      "Bob\nCleo",
      "Bob\nBob\nCleo",
      "Ana"
     ],
     "answer": 0,
     "explain": "EXISTS répond juste oui ou non pour chaque client : Bob a 2 sinistres mais n'apparaît qu'une fois. Une jointure, elle, aurait doublé Bob. C'est pour ça qu'on préfère EXISTS pour filtrer sans dupliquer."
    },
    {
     "code": "CREATE TABLE a(id INT);\nCREATE TABLE b(id INT);\nINSERT INTO a VALUES (1),(2);\nINSERT INTO b VALUES (2),(3);\n\nSELECT (SELECT COUNT(*) FROM (SELECT id FROM a UNION SELECT id FROM b)), (SELECT COUNT(*) FROM (SELECT id FROM a UNION ALL SELECT id FROM b));",
     "q": "Que renvoie cette requête ?",
     "options": [
      "3 | 4",
      "4 | 4",
      "3 | 3"
     ],
     "answer": 0,
     "explain": "UNION colle les deux listes puis retire les doublons (le 2 n'est gardé qu'une fois : 3 lignes). UNION ALL colle tout, sans trier ni dédoublonner (4 lignes). Pour compter des lignes chargées en migration, c'est UNION ALL, sinon tu caches des doublons."
    },
    {
     "code": "CREATE TABLE m(mois INT, ventes INT);\nINSERT INTO m VALUES (1,10),(2,30),(3,20);\n\nSELECT mois, SUM(ventes) OVER (ORDER BY mois) FROM m ORDER BY mois;",
     "q": "Que renvoie cette requête ?",
     "options": [
      "1 | 10\n2 | 40\n3 | 60",
      "1 | 60\n2 | 60\n3 | 60",
      "1 | 10\n2 | 30\n3 | 20"
     ],
     "answer": 0,
     "explain": "Avec ORDER BY dans le OVER, SUM devient un cumul : chaque mois additionne tous les mois d'avant. Sans ORDER BY, chaque ligne aurait le total général (60). Sans OVER, tu aurais une seule ligne."
    },
    {
     "code": "CREATE TABLE polices(id INT, prime INT);\nCREATE TABLE sinistres(police_id INT);\nINSERT INTO polices VALUES (1,100),(2,200);\nINSERT INTO sinistres VALUES (1),(1),(2);\n\nSELECT SUM(p.prime)\nFROM polices p JOIN sinistres s ON s.police_id = p.id;",
     "q": "Que renvoie cette requête ?",
     "options": [
      "400",
      "300",
      "200"
     ],
     "answer": 0,
     "explain": "La police 1 a deux sinistres : la jointure la répète deux fois, et sa prime est comptée deux fois (100 + 100 + 200 = 400 au lieu de 300). C'est le piège n°1 d'un contrôle de totaux après migration : additionne AVANT de joindre, ou filtre avec EXISTS."
    },
    {
     "code": "SELECT date('2024-01-31', '+1 day'), julianday('2024-03-01') - julianday('2024-02-01');",
     "q": "Que renvoie cette requête ?",
     "options": [
      "2024-02-01 | 29.0",
      "2024-01-32 | 29.0",
      "2024-02-01 | 28.0"
     ],
     "answer": 0,
     "explain": "date() sait passer au mois suivant tout seul. Et 2024 est bissextile : février a 29 jours. julianday transforme une date en nombre de jours, donc la soustraction donne un écart en jours (un décimal, ici 29.0). Pratique pour mesurer un délai de traitement de sinistre."
    },
    {
     "code": "CREATE TABLE primes(id INT, montant INT);\nINSERT INTO primes VALUES (1,100),(2,NULL),(3,200);\n\nSELECT AVG(montant), SUM(montant) / COUNT(*) FROM primes;",
     "q": "Que renvoie cette requête ?",
     "options": [
      "150.0 | 100",
      "100.0 | 100",
      "150.0 | 150"
     ],
     "answer": 0,
     "explain": "AVG ignore le NULL : (100 + 200) / 2 = 150.0. Mais SUM / COUNT(*) divise par les 3 lignes, NULL compris : 300 / 3 = 100. Deux « moyennes » pour la même colonne : en contrôle qualité, dis toujours si les vides comptent."
    },
    {
     "code": "CREATE TABLE codes(c TEXT);\nINSERT INTO codes VALUES ('9'),('10'),('2');\n\nSELECT c FROM codes ORDER BY c;",
     "q": "Que renvoie cette requête ?",
     "options": [
      "10\n2\n9",
      "2\n9\n10",
      "9\n10\n2"
     ],
     "answer": 0,
     "explain": "Stockés en TEXT, les nombres se trient comme des mots, caractère par caractère : '1' passe avant '2' et '9', donc '10' arrive en premier. ORDER BY CAST(c AS INT) donnerait 2, 9, 10. Un classique après une migration où un code numérique est devenu texte."
    }
   ]
  },
  {
   "n": 2,
   "key": "vsql2",
   "name": "Intermédiaire",
   "verb": "Compléter la requête",
   "kanji": "中",
   "color": "--ai",
   "levels": [
    "Dompter les NULL",
    "Jointures fines",
    "Agrégats conditionnels",
    "Sous-requêtes corrélées",
    "CTE au travail",
    "Fenêtres : partitionner",
    "Fenêtres : LAG, LEAD et cadres",
    "Textes et dates",
    "Opérations d'ensemble",
    "Contrôles de migration"
   ],
   "intro": "La requête a un trou ___ : tu choisis le morceau qui donne le résultat attendu. Chaque option a été exécutée : les mauvaises donnent un autre résultat ou une erreur. Examen final : 12 trous inédits, 10 bonnes réponses pour passer.",
   "lessons": [
    {
     "id": "vsc01a",
     "lv": 1,
     "title": "Une valeur par défaut",
     "quiz": true,
     "base": "COALESCE(x, défaut) remplace un NULL par une valeur par défaut.",
     "code": "CREATE TABLE contacts(id INT, tel TEXT);\nINSERT INTO contacts VALUES (1,'0470'),(2,NULL);\n\nSELECT id, ___(tel, 'inconnu') FROM contacts ORDER BY id;",
     "want": "1 | 0470\n2 | inconnu",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "COALESCE",
      "NULLIF",
      "MAX"
     ],
     "answer": 0,
     "explain": "COALESCE prend la première valeur connue. NULLIF fait l'inverse (crée des NULL), et MAX(a, b) comparerait les deux textes."
    },
    {
     "id": "vsc01b",
     "lv": 1,
     "title": "Tester un NULL",
     "quiz": true,
     "base": "On teste un NULL avec IS NULL. Un texte vide '' n'est pas NULL.",
     "code": "CREATE TABLE clients(id INT, email TEXT);\nINSERT INTO clients VALUES (1,NULL),(2,'a@x.be'),(3,NULL),(4,'');\n\nSELECT COUNT(*) FROM clients WHERE email ___;",
     "want": "2",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "IS NULL",
      "= NULL",
      "= ''"
     ],
     "answer": 0,
     "explain": "= NULL ne trouve rien (0), = '' trouve seulement la ligne vide (1)."
    },
    {
     "id": "vsc01c",
     "lv": 1,
     "title": "Transformer les vides en NULL",
     "quiz": true,
     "base": "NULLIF(a, b) renvoie NULL si a = b, sinon a. NULLIF(TRIM(x), '') transforme les vides et les blancs en vrais NULL.",
     "code": "CREATE TABLE clients(id INT, email TEXT);\nINSERT INTO clients VALUES (1,'a@x.be'),(2,'  '),(3,NULL),(4,'b@x.be');\n\nSELECT COUNT(NULLIF(TRIM(email), ___)) FROM clients;",
     "want": "2",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "''",
      "NULL",
      "' '"
     ],
     "answer": 0,
     "explain": "Après TRIM, '  ' devient '' puis NULL grâce à NULLIF : il reste 2 emails réels. Le bon réflexe avant tout taux de complétude."
    },
    {
     "id": "vsc02a",
     "lv": 2,
     "title": "Trouver les manquants",
     "quiz": true,
     "base": "Après un LEFT JOIN, une ligne sans correspondance a NULL dans les colonnes de droite.",
     "code": "CREATE TABLE src(id INT);\nCREATE TABLE cible(id INT);\nINSERT INTO src VALUES (1),(2),(3);\nINSERT INTO cible VALUES (1),(3);\n\nSELECT s.id\nFROM src s LEFT JOIN cible c ON c.id = s.id\nWHERE ___;",
     "want": "2",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "c.id IS NULL",
      "s.id IS NULL",
      "c.id = NULL"
     ],
     "answer": 0,
     "explain": "On teste la colonne de DROITE. s.id n'est jamais NULL, et = NULL n'est jamais vrai."
    },
    {
     "id": "vsc02b",
     "lv": 2,
     "title": "Condition dans ON ou dans WHERE",
     "quiz": true,
     "base": "Dans un LEFT JOIN, une condition sur la table de droite se met dans le ON pour garder toutes les lignes de gauche. Dans le WHERE, elle les élimine.",
     "code": "CREATE TABLE clients(id INT, nom TEXT);\nCREATE TABLE polices(id INT, client_id INT, statut TEXT);\nINSERT INTO clients VALUES (1,'Ana'),(2,'Bob');\nINSERT INTO polices VALUES (10,1,'actif'),(11,1,'résilié'),(12,2,'résilié');\n\nSELECT c.nom, COUNT(p.id)\nFROM clients c LEFT JOIN polices p\n  ON p.client_id = c.id ___ p.statut = 'actif'\nGROUP BY c.nom ORDER BY c.nom;",
     "want": "Ana | 1\nBob | 0",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "AND",
      "WHERE",
      "OR"
     ],
     "answer": 0,
     "explain": "Avec WHERE, Bob disparaît (son NULL ne vaut pas 'actif'). Le LEFT JOIN redevient un JOIN sans prévenir : erreur classique dans un reporting."
    },
    {
     "id": "vsc02c",
     "lv": 2,
     "title": "Compter malgré les doublons de jointure",
     "quiz": true,
     "base": "Quand une jointure multiplie les lignes, COUNT(DISTINCT col) compte chaque valeur une seule fois.",
     "code": "CREATE TABLE contrats(id INT, client_id INT);\nCREATE TABLE adresses(client_id INT, ville TEXT);\nINSERT INTO contrats VALUES (10,1),(11,1),(12,2);\nINSERT INTO adresses VALUES (1,'Wavre'),(1,'Namur'),(2,'Gand');\n\nSELECT k.client_id, COUNT(___ k.id)\nFROM contrats k JOIN adresses a ON a.client_id = k.client_id\nGROUP BY k.client_id ORDER BY k.client_id;",
     "want": "1 | 2\n2 | 1",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "DISTINCT",
      "ALL",
      "*"
     ],
     "answer": 0,
     "explain": "Sans DISTINCT, le client 1 aurait 4 contrats (2 × 2 adresses). Mieux encore : agréger chaque table AVANT de joindre."
    },
    {
     "id": "vsc03a",
     "lv": 3,
     "title": "Un taux de NULL",
     "quiz": true,
     "base": "Un taux = nombre de cas / nombre total. 100.0 force un calcul à virgule (100 / 4 en entiers donnerait 25, mais 1 / 4 donnerait 0).",
     "code": "CREATE TABLE clients(id INT, email TEXT);\nINSERT INTO clients VALUES (1,NULL),(2,'a'),(3,'b'),(4,'c');\n\nSELECT ROUND(100.0 * SUM(CASE WHEN email IS NULL THEN 1 ELSE 0 END) / ___, 1) FROM clients;",
     "want": "25.0",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "COUNT(*)",
      "COUNT(email)",
      "100"
     ],
     "answer": 0,
     "explain": "On divise par le total des lignes. COUNT(email) ignore les NULL et donnerait 33.3 %."
    },
    {
     "id": "vsc03b",
     "lv": 3,
     "title": "Plusieurs valeurs distinctes",
     "quiz": true,
     "base": "COUNT(DISTINCT col) compte les valeurs différentes. Dans un HAVING, il repère les clés qui ont plusieurs valeurs.",
     "code": "CREATE TABLE polices(client_id INT, type TEXT);\nINSERT INTO polices VALUES (1,'auto'),(1,'auto'),(2,'auto'),(2,'vie'),(3,'vie');\n\nSELECT client_id FROM polices\nGROUP BY client_id\nHAVING COUNT(___ type) > 1\nORDER BY client_id;",
     "want": "2",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "DISTINCT",
      "ALL",
      "*"
     ],
     "answer": 0,
     "explain": "Le client 1 a deux lignes mais un seul type. Le même motif détecte une clé qui pointe vers deux valeurs différentes : une incohérence à corriger avant migration."
    },
    {
     "id": "vsc03c",
     "lv": 3,
     "title": "Filtrer des groupes",
     "quiz": true,
     "base": "HAVING filtre sur un agrégat calculé par groupe.",
     "code": "CREATE TABLE sinistres(type TEXT, montant INT);\nINSERT INTO sinistres VALUES ('auto',600),('auto',700),('vie',1200),('hab',300),('hab',400);\n\nSELECT type, SUM(montant) FROM sinistres\nGROUP BY type\nHAVING ___(montant) > 1000\nORDER BY type;",
     "want": "auto | 1300\nvie | 1200",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "SUM",
      "MAX",
      "COUNT"
     ],
     "answer": 0,
     "explain": "Le total auto (1300) dépasse 1000, même si aucun sinistre seul ne le fait. Avec MAX, seule vie resterait."
    },
    {
     "id": "vsc04a",
     "lv": 4,
     "title": "EXISTS",
     "quiz": true,
     "base": "EXISTS (sous-requête) est vrai si la sous-requête renvoie au moins une ligne. On la relie à la ligne courante par une condition.",
     "code": "CREATE TABLE clients(id INT, nom TEXT);\nCREATE TABLE sinistres(client_id INT);\nINSERT INTO clients VALUES (1,'Ana'),(2,'Bob'),(3,'Cleo');\nINSERT INTO sinistres VALUES (1),(1),(3);\n\nSELECT nom FROM clients c\nWHERE ___ (SELECT 1 FROM sinistres s WHERE s.client_id = c.id)\nORDER BY nom;",
     "want": "Ana\nCleo",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "EXISTS",
      "NOT EXISTS",
      "IN"
     ],
     "answer": 0,
     "explain": "Les clients avec au moins un sinistre. Comme IN, EXISTS ne duplique pas Ana."
    },
    {
     "id": "vsc04b",
     "lv": 4,
     "title": "Réparer le NOT IN",
     "quiz": true,
     "base": "Un NULL dans la liste d'un NOT IN bloque tout. On l'exclut dans la sous-requête.",
     "code": "CREATE TABLE clients(id INT);\nCREATE TABLE resilies(client_id INT);\nINSERT INTO clients VALUES (1),(2),(3);\nINSERT INTO resilies VALUES (1),(NULL);\n\nSELECT COUNT(*) FROM clients\nWHERE id NOT IN (SELECT client_id FROM resilies WHERE ___);",
     "want": "2",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "client_id IS NOT NULL",
      "client_id IS NULL",
      "1 = 1"
     ],
     "answer": 0,
     "explain": "Sans le NULL, la liste vaut (1) : les clients 2 et 3 restent. NOT EXISTS n'a pas ce piège."
    },
    {
     "id": "vsc04c",
     "lv": 4,
     "title": "Une sous-requête corrélée",
     "quiz": true,
     "base": "Une sous-requête corrélée utilise une colonne de la requête principale : elle est recalculée pour chaque ligne.",
     "code": "CREATE TABLE sinistres(id INT, type TEXT, montant INT);\nINSERT INTO sinistres VALUES (1,'auto',100),(2,'auto',300),(3,'vie',1000),(4,'vie',2000);\n\nSELECT id, montant FROM sinistres s\nWHERE montant > (SELECT AVG(montant) FROM sinistres x\n                 WHERE x.type = ___)\nORDER BY id;",
     "want": "2 | 300\n4 | 2000",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "s.type",
      "x.type",
      "'auto'"
     ],
     "answer": 0,
     "explain": "Chaque sinistre est comparé à la moyenne de SON type (auto 200, vie 1500). x.type = x.type compare à la moyenne globale. Utile pour repérer un montant anormal dans sa catégorie."
    },
    {
     "id": "vsc05a",
     "lv": 5,
     "title": "Réutiliser une colonne de la CTE",
     "quiz": true,
     "base": "Les alias définis dans une CTE (AS s) deviennent des colonnes pour la suite.",
     "code": "CREATE TABLE polices(client_id INT, prime INT);\nINSERT INTO polices VALUES (1,100),(1,200),(2,250);\n\nWITH tot AS (\n  SELECT client_id, SUM(prime) AS s FROM polices GROUP BY client_id\n)\nSELECT MAX(___) FROM tot;",
     "want": "300",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "s",
      "client_id",
      "COUNT(*)"
     ],
     "answer": 0,
     "explain": "La CTE a les colonnes client_id et s. MAX(s) = le plus gros portefeuille. MAX(COUNT(*)) est interdit : on n'emboîte pas deux agrégats."
    },
    {
     "id": "vsc05b",
     "lv": 5,
     "title": "Un contrôle OK / KO",
     "quiz": true,
     "base": "Deux CTE d'une ligne chacune peuvent se combiner avec FROM a, b pour comparer leurs valeurs.",
     "code": "CREATE TABLE src(id INT);\nCREATE TABLE cible(id INT);\nINSERT INTO src VALUES (1),(2),(3),(4),(5);\nINSERT INTO cible VALUES (1),(2),(3),(4);\n\nWITH s AS (SELECT COUNT(*) AS n FROM src),\n     c AS (SELECT COUNT(*) AS n FROM cible)\nSELECT s.n, c.n, ___ FROM s, c;",
     "want": "5 | 4 | KO",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "CASE WHEN s.n = c.n THEN 'OK' ELSE 'KO' END",
      "CASE WHEN s.n >= c.n THEN 'OK' ELSE 'KO' END",
      "s.n - c.n"
     ],
     "answer": 0,
     "explain": "Un contrôle de comptage doit exiger l'égalité stricte : 'au moins autant' laisserait passer une perte de ligne."
    },
    {
     "id": "vsc05c",
     "lv": 5,
     "title": "Compter les lignes en trop",
     "quiz": true,
     "base": "Pour chaque valeur répétée n fois, il y a n - 1 lignes en trop.",
     "code": "CREATE TABLE clients(email TEXT);\nINSERT INTO clients VALUES ('a'),('a'),('a'),('b'),('b'),('c');\n\nWITH d AS (SELECT email, COUNT(*) AS n FROM clients GROUP BY email)\nSELECT SUM(___) FROM d WHERE n > 1;",
     "want": "3",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "n - 1",
      "n",
      "1"
     ],
     "answer": 0,
     "explain": "a : 2 en trop, b : 1 en trop. SUM(n) compte toutes les lignes concernées (5), SUM(1) le nombre de valeurs doublonnées (2). Trois chiffres différents, à bien nommer dans un rapport."
    },
    {
     "id": "vsc06a",
     "lv": 6,
     "title": "Numéroter par client",
     "quiz": true,
     "base": "PARTITION BY recommence la numérotation pour chaque valeur de la colonne.",
     "code": "CREATE TABLE adresses(client_id INT, ville TEXT, maj TEXT);\nINSERT INTO adresses VALUES (1,'Wavre','2023-01-01'),(1,'Namur','2024-05-01'),(2,'Gand','2022-03-01');\n\nSELECT client_id, ville FROM (\n  SELECT *, ROW_NUMBER() OVER (\n    PARTITION BY client_id ORDER BY maj ___) AS rn\n  FROM adresses)\nWHERE rn = 1 ORDER BY client_id;",
     "want": "1 | Namur\n2 | Gand",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "DESC",
      "ASC",
      "NULLS FIRST"
     ],
     "answer": 0,
     "explain": "DESC met la date la plus récente en premier : rn = 1 = dernière adresse connue. ASC garderait la plus ancienne."
    },
    {
     "id": "vsc06b",
     "lv": 6,
     "title": "Garder tous les ex aequo",
     "quiz": true,
     "base": "Pour garder tous les premiers ex aequo, on filtre sur RANK() = 1 et pas sur ROW_NUMBER().",
     "code": "CREATE TABLE polices(nom TEXT, prime INT);\nINSERT INTO polices VALUES ('Ana',500),('Bob',500),('Cleo',300);\n\nSELECT nom FROM (\n  SELECT nom, ___() OVER (ORDER BY prime DESC) AS r FROM polices)\nWHERE r = 1 ORDER BY nom;",
     "want": "Ana\nBob",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "RANK",
      "ROW_NUMBER",
      "NTILE"
     ],
     "answer": 0,
     "explain": "ROW_NUMBER choisirait arbitrairement un seul des deux. NTILE exige un argument. Pour dédoublonner, c'est justement ROW_NUMBER qu'on veut : choisis selon ton besoin."
    },
    {
     "id": "vsc06c",
     "lv": 6,
     "title": "Une part dans son groupe",
     "quiz": true,
     "base": "x / SUM(x) OVER (PARTITION BY g) donne la part de chaque ligne dans son groupe.",
     "code": "CREATE TABLE sinistres(id INT, type TEXT, montant INT);\nINSERT INTO sinistres VALUES (1,'auto',100),(2,'auto',300),(3,'vie',500);\n\nSELECT id, ROUND(100.0 * montant / SUM(montant) OVER (___), 1)\nFROM sinistres ORDER BY id;",
     "want": "1 | 25.0\n2 | 75.0\n3 | 100.0",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "PARTITION BY type",
      "ORDER BY id",
      "PARTITION BY id"
     ],
     "answer": 0,
     "explain": "Auto : 100 / 400 et 300 / 400. ORDER BY id ferait un cumul, PARTITION BY id donnerait 100 % partout."
    },
    {
     "id": "vsc07a",
     "lv": 7,
     "title": "La variation avec LAG",
     "quiz": true,
     "base": "LAG lit la ligne précédente, LEAD la suivante.",
     "code": "CREATE TABLE comptes(mois INT, solde INT);\nINSERT INTO comptes VALUES (1,1000),(2,1200),(3,900);\n\nSELECT mois, solde - ___(solde) OVER (ORDER BY mois) FROM comptes ORDER BY mois;",
     "want": "1 | NULL\n2 | 200\n3 | -300",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "LAG",
      "LEAD",
      "FIRST_VALUE"
     ],
     "answer": 0,
     "explain": "Solde du mois moins solde du mois d'avant. LEAD inverserait le sens, FIRST_VALUE comparerait toujours au mois 1."
    },
    {
     "id": "vsc07b",
     "lv": 7,
     "title": "Fin de validité avec LEAD",
     "quiz": true,
     "base": "LEAD(debut) donne le début de la version suivante, donc la fin de la version actuelle. PARTITION BY isole chaque client.",
     "code": "CREATE TABLE hist(client_id INT, debut TEXT);\nINSERT INTO hist VALUES (1,'2023-01-01'),(1,'2024-01-01'),(2,'2023-06-01');\n\nSELECT client_id, debut,\n  LEAD(debut) OVER (PARTITION BY ___ ORDER BY debut)\nFROM hist ORDER BY client_id, debut;",
     "want": "1 | 2023-01-01 | 2024-01-01\n1 | 2024-01-01 | NULL\n2 | 2023-06-01 | NULL",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "client_id",
      "debut",
      "1"
     ],
     "answer": 0,
     "explain": "La version courante a une fin NULL. Sans partition par client, la version du client 1 se fermerait avec une date du client 2 : c'est l'historisation (SCD type 2) en une ligne."
    },
    {
     "id": "vsc07c",
     "lv": 7,
     "title": "Une somme glissante",
     "quiz": true,
     "base": "ROWS BETWEEN n PRECEDING AND CURRENT ROW limite la fenêtre aux n lignes d'avant et à la ligne courante.",
     "code": "CREATE TABLE ventes(jour INT, n INT);\nINSERT INTO ventes VALUES (1,10),(2,20),(3,30),(4,40);\n\nSELECT jour, SUM(n) OVER (ORDER BY jour\n  ROWS BETWEEN ___ PRECEDING AND CURRENT ROW)\nFROM ventes ORDER BY jour;",
     "want": "1 | 10\n2 | 30\n3 | 50\n4 | 70",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "1",
      "2",
      "UNBOUNDED"
     ],
     "answer": 0,
     "explain": "Chaque jour + la veille : une fenêtre de 2 jours. UNBOUNDED ferait le cumul complet. Les volumes glissants servent à repérer un chargement incomplet."
    },
    {
     "id": "vsc08a",
     "lv": 8,
     "title": "Normaliser pour comparer",
     "quiz": true,
     "base": "On enchaîne les fonctions : UPPER(TRIM(x)) enlève les espaces puis met en majuscules.",
     "code": "CREATE TABLE clients(id INT, ville TEXT);\nINSERT INTO clients VALUES (1,' Wavre'),(2,'WAVRE'),(3,'Namur ');\n\nSELECT COUNT(DISTINCT ___) FROM clients;",
     "want": "2",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "UPPER(TRIM(ville))",
      "UPPER(ville)",
      "TRIM(ville)"
     ],
     "answer": 0,
     "explain": "Il faut les deux : UPPER seul garde les espaces, TRIM seul garde la casse. Chacun donne 3."
    },
    {
     "id": "vsc08b",
     "lv": 8,
     "title": "Calculer une échéance",
     "quiz": true,
     "base": "date(d, '+1 year') ajoute un an. Les modificateurs : '+N days', '+N months', '+N years', '-N days', ...",
     "code": "CREATE TABLE polices(id INT, debut TEXT);\nINSERT INTO polices VALUES (1,'2024-03-15'),(2,'2024-12-01');\n\nSELECT id, date(debut, ___) FROM polices ORDER BY id;",
     "want": "1 | 2025-03-15\n2 | 2025-12-01",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "'+1 year'",
      "'+1 month'",
      "'-1 year'"
     ],
     "answer": 0,
     "explain": "Date d'échéance annuelle d'un contrat. Le résultat reste au format ISO, donc comparable et triable."
    },
    {
     "id": "vsc08c",
     "lv": 8,
     "title": "Regrouper par mois",
     "quiz": true,
     "base": "strftime('%Y-%m', d) extrait l'année et le mois. '%m' seul mélangerait les années.",
     "code": "CREATE TABLE sinistres(d TEXT);\nINSERT INTO sinistres VALUES ('2024-01-05'),('2024-01-20'),('2024-02-03'),('2025-01-10');\n\nSELECT strftime(___, d) AS m, COUNT(*)\nFROM sinistres GROUP BY m ORDER BY m;",
     "want": "2024-01 | 2\n2024-02 | 1\n2025-01 | 1",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "'%Y-%m'",
      "'%m'",
      "'%Y'"
     ],
     "answer": 0,
     "explain": "Avec '%m', janvier 2024 et janvier 2025 seraient additionnés : un piège classique dans un suivi mensuel."
    },
    {
     "id": "vsc09a",
     "lv": 9,
     "title": "Empiler sans perdre de lignes",
     "quiz": true,
     "base": "UNION ALL garde tout. UNION dédoublonne, INTERSECT garde le commun.",
     "code": "CREATE TABLE a(email TEXT);\nCREATE TABLE b(email TEXT);\nINSERT INTO a VALUES ('x'),('y');\nINSERT INTO b VALUES ('y'),('z');\n\nSELECT COUNT(*) FROM (SELECT email FROM a ___ SELECT email FROM b);",
     "want": "4",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "UNION ALL",
      "UNION",
      "INTERSECT"
     ],
     "answer": 0,
     "explain": "Pour fusionner deux extractions et compter ensuite les doublons, il faut UNION ALL : UNION les aurait déjà cachés."
    },
    {
     "id": "vsc09b",
     "lv": 9,
     "title": "Les lignes en trop dans la cible",
     "quiz": true,
     "base": "A EXCEPT B : ce qui est dans A et pas dans B. Pour les lignes en trop, A = la cible.",
     "code": "CREATE TABLE src(id INT);\nCREATE TABLE cible(id INT);\nINSERT INTO src VALUES (1),(2),(3);\nINSERT INTO cible VALUES (2),(3),(4),(5);\n\nSELECT id FROM ___ EXCEPT SELECT id FROM src ORDER BY id;",
     "want": "4\n5",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "cible",
      "src",
      "src, cible"
     ],
     "answer": 0,
     "explain": "cible EXCEPT src = les intrus. src EXCEPT src ne renvoie rien."
    },
    {
     "id": "vsc09c",
     "lv": 9,
     "title": "Lignes identiques des deux côtés",
     "quiz": true,
     "base": "Les opérations d'ensemble comparent des lignes entières : toutes les colonnes doivent être égales.",
     "code": "CREATE TABLE src(id INT, montant INT);\nCREATE TABLE cible(id INT, montant INT);\nINSERT INTO src VALUES (1,100),(2,200),(3,300);\nINSERT INTO cible VALUES (1,100),(2,250),(3,300);\n\nSELECT COUNT(*) FROM (\n  SELECT id, montant FROM src\n  ___\n  SELECT id, montant FROM cible);",
     "want": "2",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "INTERSECT",
      "EXCEPT",
      "UNION"
     ],
     "answer": 0,
     "explain": "2 lignes parfaitement migrées. L'id 2 est présent des deux côtés mais avec un montant différent, donc pas identique."
    },
    {
     "id": "vsc10a",
     "lv": 10,
     "title": "Écarts avec des NULL",
     "quiz": true,
     "base": "a <> b vaut NULL si l'un des deux est NULL : l'écart passe inaperçu. a IS NOT b traite NULL comme une valeur.",
     "code": "CREATE TABLE src(id INT, montant INT);\nCREATE TABLE cible(id INT, montant INT);\nINSERT INTO src VALUES (1,100),(2,200),(3,NULL);\nINSERT INTO cible VALUES (1,100),(2,250),(3,50);\n\nSELECT s.id, s.montant, c.montant\nFROM src s JOIN cible c ON c.id = s.id\nWHERE s.montant ___ c.montant\nORDER BY s.id;",
     "want": "2 | 200 | 250\n3 | NULL | 50",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "IS NOT",
      "<>",
      "!="
     ],
     "answer": 0,
     "explain": "Avec <> ou !=, l'id 3 (NULL devenu 50) disparaît du contrôle. En réconciliation, compare toujours avec IS NOT (IS DISTINCT FROM dans d'autres bases)."
    },
    {
     "id": "vsc10b",
     "lv": 10,
     "title": "Totaux par type sans perdre de groupe",
     "quiz": true,
     "base": "Pour comparer des totaux par groupe, on agrège chaque côté puis on joint. Un LEFT JOIN garde les groupes absents de la cible.",
     "code": "CREATE TABLE src(type TEXT, montant INT);\nCREATE TABLE cible(type TEXT, montant INT);\nINSERT INTO src VALUES ('auto',100),('auto',200),('vie',50);\nINSERT INTO cible VALUES ('auto',300);\n\nSELECT s.type, s.tot, c.tot\nFROM (SELECT type, SUM(montant) tot FROM src GROUP BY type) s\n___ (SELECT type, SUM(montant) tot FROM cible GROUP BY type) c\n  ON c.type = s.type\nORDER BY s.type;",
     "want": "auto | 300 | 300\nvie | 50 | NULL",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "LEFT JOIN",
      "JOIN",
      "RIGHT JOIN"
     ],
     "answer": 0,
     "explain": "Avec JOIN, le type vie disparaîtrait et le contrôle serait vert alors qu'un produit entier n'a pas été migré."
    },
    {
     "id": "vsc10c",
     "lv": 10,
     "title": "Dédoublonner sur une clé normalisée",
     "quiz": true,
     "base": "La clé de dédoublonnage doit être normalisée, sinon ' A@X.be' et 'a@x.be' restent deux clients.",
     "code": "CREATE TABLE clients(id INT, email TEXT, maj TEXT);\nINSERT INTO clients VALUES (1,'a@x.be','2024-01-01'),(2,'A@X.be ','2025-01-01'),(3,'b@x.be','2024-06-01');\n\nSELECT COUNT(*) FROM (\n  SELECT *, ROW_NUMBER() OVER (\n    PARTITION BY ___ ORDER BY maj DESC) AS rn\n  FROM clients)\nWHERE rn = 1;",
     "want": "2",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "LOWER(TRIM(email))",
      "email",
      "id"
     ],
     "answer": 0,
     "explain": "2 personnes réelles. Sans normaliser, on chargerait 3 clients dont un doublon."
    }
   ],
   "exam": {
    "kind": "quiz",
    "items": [
     {
      "code": "CREATE TABLE clients(email TEXT);\nINSERT INTO clients VALUES (NULL),(''),('a@x.be');\n\nSELECT COUNT(*) FROM clients WHERE COALESCE(email, '') ___ '';",
      "want": "2",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "=",
       "<>",
       "IS NOT"
      ],
      "answer": 0
     },
     {
      "code": "CREATE TABLE polices(id INT, client_id INT);\nCREATE TABLE clients(id INT);\nINSERT INTO polices VALUES (10,1),(11,9),(12,NULL);\nINSERT INTO clients VALUES (1);\n\nSELECT p.id\nFROM polices p LEFT JOIN clients c ON c.id = p.client_id\nWHERE ___\nORDER BY p.id;",
      "want": "11\n12",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "c.id IS NULL",
       "p.client_id IS NULL",
       "c.id <> p.client_id"
      ],
      "answer": 0
     },
     {
      "code": "CREATE TABLE sinistres(type TEXT);\nINSERT INTO sinistres VALUES ('auto'),('auto'),('auto'),('vie'),('vie'),('hab');\n\nSELECT type, COUNT(*) FROM sinistres\nGROUP BY type HAVING COUNT(*) ___ 2\nORDER BY type;",
      "want": "auto | 3\nvie | 2",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       ">=",
       ">",
       "="
      ],
      "answer": 0
     },
     {
      "code": "CREATE TABLE clients(id INT, nom TEXT);\nCREATE TABLE polices(client_id INT);\nINSERT INTO clients VALUES (1,'Ana'),(2,'Bob');\nINSERT INTO polices VALUES (1);\n\nSELECT nom FROM clients c\nWHERE NOT EXISTS (SELECT 1 FROM polices p WHERE p.client_id = ___)\nORDER BY nom;",
      "want": "Bob",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "c.id",
       "p.client_id",
       "1"
      ],
      "answer": 0
     },
     {
      "code": "CREATE TABLE polices(client_id INT);\nINSERT INTO polices VALUES (1),(1),(1),(2);\n\nWITH t AS (SELECT client_id, COUNT(*) AS n FROM polices GROUP BY client_id)\nSELECT ___ FROM t;",
      "want": "2.0",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "AVG(n)",
       "COUNT(n)",
       "MAX(n)"
      ],
      "answer": 0
     },
     {
      "code": "CREATE TABLE t(nom TEXT, score INT);\nINSERT INTO t VALUES ('Ana',90),('Bob',90),('Cleo',70);\n\nSELECT nom, ___ OVER (ORDER BY score DESC)\nFROM t ORDER BY score DESC, nom;",
      "want": "Ana | 1\nBob | 1\nCleo | 2",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "DENSE_RANK()",
       "RANK()",
       "ROW_NUMBER()"
      ],
      "answer": 0
     },
     {
      "code": "CREATE TABLE p(mois INT, montant INT);\nINSERT INTO p VALUES (1,10),(2,20),(3,30);\n\nSELECT mois, SUM(montant) OVER (ORDER BY mois\n  ROWS BETWEEN UNBOUNDED PRECEDING AND ___)\nFROM p ORDER BY mois;",
      "want": "1 | 10\n2 | 30\n3 | 60",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "CURRENT ROW",
       "UNBOUNDED FOLLOWING",
       "1 FOLLOWING"
      ],
      "answer": 0
     },
     {
      "code": "CREATE TABLE clients(nom TEXT);\nINSERT INTO clients VALUES ('Lima');\n\nSELECT ___(nom, 1, 1) || '.' FROM clients;",
      "want": "L.",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "SUBSTR",
       "TRIM",
       "REPLACE"
      ],
      "answer": 0
     },
     {
      "code": "CREATE TABLE p(debut TEXT, fin TEXT);\nINSERT INTO p VALUES ('2024-01-01','2024-01-31');\n\nSELECT CAST(julianday(fin) - julianday(debut) AS ___) FROM p;",
      "want": "30",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "INTEGER",
       "TEXT",
       "REAL"
      ],
      "answer": 0
     },
     {
      "code": "CREATE TABLE src(id INT);\nCREATE TABLE cible(id INT);\nINSERT INTO src VALUES (1),(2),(3);\nINSERT INTO cible VALUES (1),(2),(9);\n\nSELECT id FROM cible ___ SELECT id FROM src ORDER BY id;",
      "want": "9",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "EXCEPT",
       "INTERSECT",
       "UNION"
      ],
      "answer": 0
     },
     {
      "code": "CREATE TABLE src(m INT);\nCREATE TABLE cible(m INT);\nINSERT INTO src VALUES (100),(200);\nINSERT INTO cible VALUES (150),(150);\n\nSELECT CASE WHEN (SELECT SUM(m) FROM src) = (SELECT ___(m) FROM cible)\n            THEN 'OK' ELSE 'KO' END;",
      "want": "OK",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "SUM",
       "COUNT",
       "MAX"
      ],
      "answer": 0
     },
     {
      "code": "CREATE TABLE ancien(code TEXT);\nCREATE TABLE mapping(ancien TEXT, nouveau TEXT);\nINSERT INTO ancien VALUES ('A'),('B'),('Z');\nINSERT INTO mapping VALUES ('A','AUTO'),('B','VIE');\n\nSELECT a.code, COALESCE(m.nouveau, ___)\nFROM ancien a LEFT JOIN mapping m ON m.ancien = a.code\nORDER BY a.code;",
      "want": "A | AUTO\nB | VIE\nZ | NON MAPPÉ",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "'NON MAPPÉ'",
       "m.ancien",
       "a.code"
      ],
      "answer": 0
     }
    ],
    "pass": 10
   },
   "drill": [
    {
     "code": "CREATE TABLE contacts(id INT, tel TEXT);\nINSERT INTO contacts VALUES (1,'0470'),(2,NULL),(3,'0471');\n\nSELECT ___ FROM contacts;",
     "want": "2",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "COUNT(tel)",
      "COUNT(*)",
      "COUNT(id)"
     ],
     "answer": 0,
     "explain": "COUNT(colonne) saute les NULL : 2 téléphones remplis. COUNT(*) et COUNT(id) comptent les 3 lignes. Le taux de complétude d'un champ, c'est COUNT(champ) / COUNT(*)."
    },
    {
     "code": "CREATE TABLE clients(id INT);\nCREATE TABLE polices(id INT, client_id INT);\nINSERT INTO clients VALUES (1),(2),(3);\nINSERT INTO polices VALUES (10,1),(11,1),(12,3);\n\nSELECT c.id, COUNT(p.id)\nFROM clients c ___ polices p ON p.client_id = c.id\nGROUP BY c.id ORDER BY c.id;",
     "want": "1 | 2\n2 | 0\n3 | 1",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "LEFT JOIN",
      "JOIN",
      "CROSS JOIN"
     ],
     "answer": 0,
     "explain": "Seul le LEFT JOIN garde le client 2 sans police, avec COUNT(p.id) = 0 (le NULL n'est pas compté). JOIN et CROSS JOIN ... ON le font disparaître du rapport : un client sans contrat devient invisible."
    },
    {
     "code": "CREATE TABLE clients(id INT, adresse TEXT);\nINSERT INTO clients VALUES (1,'Rue A 1'),(2,''),(3,NULL),(4,'   ');\n\nSELECT COUNT(___) FROM clients;",
     "want": "1",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "NULLIF(TRIM(adresse), '')",
      "adresse",
      "TRIM(adresse)"
     ],
     "answer": 0,
     "explain": "COUNT saute seulement les NULL. Une chaîne vide '' ou des espaces ne sont pas NULL : COUNT(adresse) en voit 3. TRIM enlève les espaces, puis NULLIF(x, '') change le vide en NULL : il ne reste qu'une vraie adresse. En migration, c'est ce test qu'il faut avant d'appliquer une valeur par défaut."
    },
    {
     "code": "CREATE TABLE clients_src(num TEXT, nom TEXT);\nINSERT INTO clients_src VALUES ('C1','Dupont'),('C2','Peeters'),('C1','Dupond'),('C3','Maes'),('C2','Peters');\n\nSELECT num, COUNT(*) FROM clients_src\nGROUP BY num ___\nORDER BY num;",
     "want": "C1 | 2\nC2 | 2",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "HAVING COUNT(*) > 1",
      "HAVING COUNT(*) = 1",
      "WHERE COUNT(*) > 1"
     ],
     "answer": 0,
     "explain": "HAVING filtre APRÈS le regroupement : il ne garde que les numéros vus plus d'une fois, les doublons qui casseraient une clé primaire au chargement. WHERE agit avant le GROUP BY et ne peut pas utiliser COUNT : erreur. = 1 donnerait l'inverse, les clés propres (C3). Note : Dupont et Dupond sous C1, c'est aussi un signal qualité sur le nom."
    },
    {
     "code": "CREATE TABLE src(num TEXT);\nCREATE TABLE cible(num TEXT);\nINSERT INTO src VALUES ('001'),('002'),('010');\nINSERT INTO cible VALUES ('1'),('10'),('3');\n\nSELECT COUNT(*) FROM src s JOIN cible c ON ___;",
     "want": "2",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "CAST(s.num AS INTEGER) = CAST(c.num AS INTEGER)",
      "s.num = c.num",
      "TRIM(s.num) = TRIM(c.num)"
     ],
     "answer": 0,
     "explain": "En texte, '001' et '1' sont deux valeurs différentes : la jointure directe ne trouve rien, et TRIM n'enlève que les espaces, pas les zéros. En convertissant les deux côtés en nombre, 001 = 1 et 010 = 10 : 2 correspondances. En migration, c'est la première chose à vérifier quand une jointure entre l'ancien et le nouveau système « perd » des lignes. Attention : la conversion enlève aussi un vrai zéro métier (code postal, numéro de compte), à décider avec le métier."
    },
    {
     "code": "CREATE TABLE sinistres(client TEXT, montant INT);\nINSERT INTO sinistres VALUES ('C1',100),('C1',250),('C2',80),('C3',400),('C2',30);\n\nWITH tot AS (\n  SELECT client, SUM(montant) AS total FROM sinistres GROUP BY client\n)\nSELECT client, total FROM tot\nWHERE ___\nORDER BY client;",
     "want": "C1 | 350\nC3 | 400",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "total > (SELECT AVG(total) FROM tot)",
      "montant > 200",
      "SUM(montant) > 200"
     ],
     "answer": 0,
     "explain": "La CTE tot est une table temporaire avec 2 colonnes : client et total (C1 350, C2 110, C3 400). On peut la relire dans sa propre condition : la moyenne des totaux vaut 286,67, donc C1 et C3 passent. montant n'existe plus après le GROUP BY de la CTE (erreur), et SUM dans un WHERE est interdit (erreur aussi). En contrôle de migration, c'est le schéma type : une CTE qui agrège, puis une requête qui compare chaque ligne à l'ensemble."
    }
   ]
  },
  {
   "n": 3,
   "key": "vsql3",
   "name": "Master",
   "verb": "Écrire la requête",
   "kanji": "上",
   "color": "--accent",
   "levels": [
    "Contrôles de complétude",
    "Détecter les doublons",
    "Dédoublonner avec ROW_NUMBER",
    "Réconcilier les comptes",
    "Réconcilier ligne à ligne",
    "Mapping de codes",
    "Nettoyer et normaliser",
    "Détecter les anomalies",
    "Historiser",
    "Rapport de qualité"
   ],
   "runner": "sql",
   "intro": "C'est toi qui écris, sur des tables de migration réalistes (bouton « Voir les tables »). Ta requête doit renvoyer les mêmes lignes que la référence. Examen final : 3 scripts de travail, réconciliation, chargement dédoublonné et rapport de qualité, sans indice. Les réussir = diplôme de maître.",
   "lessons": [
    {
     "id": "vsw01a",
     "lv": 1,
     "title": "Compter les emails manquants",
     "base": "Un email manquant, c'est NULL OU vide (y compris des espaces). TRIM(x) = '' attrape les vides et les blancs.",
     "task": "Table cli_brut (extraction brute d'un ancien système). Compte les lignes dont l'email est NULL, vide ou composé uniquement d'espaces. Une seule valeur.",
     "starter": "SELECT COUNT(*)\nFROM cli_brut\nWHERE email IS NULL;\n",
     "hint": "WHERE email IS NULL OR TRIM(email) = ''",
     "solution": "SELECT COUNT(*) FROM cli_brut WHERE email IS NULL OR TRIM(email) = '';",
     "seed": "CREATE TABLE cli_brut(id INT, nom TEXT, email TEXT, tel TEXT, naissance TEXT, maj TEXT);\nINSERT INTO cli_brut VALUES\n (1,'Ana Lima','ana@mail.be','0470 12 34 56','1985-03-12','2024-01-10'),\n (2,'Bob Peeters',' Bob@Mail.be','010/22.33.44','1990-07-01','2024-02-01'),\n (3,'Cleo Dubois',NULL,'0471 00 11 22','1978-11-30','2024-01-15'),\n (4,'Dan Maes','','','12/05/1982','2024-03-01'),\n (2,'Bob Peeters','bob@mail.be ','010 22 33 44','1990-07-01','2024-06-01'),\n (5,'Eva Smet','EVA@mail.be',NULL,'2001-02-29','2024-04-20'),\n (6,'Farid Ali','farid@mail','0472 55 66 77','1995-09-09','2024-05-05'),\n (7,'Gil Roy','ana@mail.be','0473 88 99 00','1988-01-01','2024-05-10'),\n (1,'Ana Lima','ana@mail.be','0470123456','1985-03-12','2024-07-01'),\n (8,'Hana Sato','hana@mail.jp','  ',NULL,'2024-08-01');"
    },
    {
     "id": "vsw01b",
     "lv": 1,
     "title": "Un profil de complétude",
     "base": "COUNT(NULLIF(TRIM(col), '')) compte les valeurs réellement renseignées d'une colonne.",
     "task": "Sur cli_brut, renvoie UNE ligne : le nombre total de lignes, le nombre d'emails renseignés, le nombre de téléphones renseignés (ni NULL, ni vide, ni blancs).",
     "starter": "SELECT COUNT(*), COUNT(email), COUNT(tel)\nFROM cli_brut;\n",
     "hint": "COUNT(NULLIF(TRIM(email), '')) pour chaque colonne",
     "solution": "SELECT COUNT(*), COUNT(NULLIF(TRIM(email), '')), COUNT(NULLIF(TRIM(tel), '')) FROM cli_brut;",
     "seed": "CREATE TABLE cli_brut(id INT, nom TEXT, email TEXT, tel TEXT, naissance TEXT, maj TEXT);\nINSERT INTO cli_brut VALUES\n (1,'Ana Lima','ana@mail.be','0470 12 34 56','1985-03-12','2024-01-10'),\n (2,'Bob Peeters',' Bob@Mail.be','010/22.33.44','1990-07-01','2024-02-01'),\n (3,'Cleo Dubois',NULL,'0471 00 11 22','1978-11-30','2024-01-15'),\n (4,'Dan Maes','','','12/05/1982','2024-03-01'),\n (2,'Bob Peeters','bob@mail.be ','010 22 33 44','1990-07-01','2024-06-01'),\n (5,'Eva Smet','EVA@mail.be',NULL,'2001-02-29','2024-04-20'),\n (6,'Farid Ali','farid@mail','0472 55 66 77','1995-09-09','2024-05-05'),\n (7,'Gil Roy','ana@mail.be','0473 88 99 00','1988-01-01','2024-05-10'),\n (1,'Ana Lima','ana@mail.be','0470123456','1985-03-12','2024-07-01'),\n (8,'Hana Sato','hana@mail.jp','  ',NULL,'2024-08-01');"
    },
    {
     "id": "vsw01c",
     "lv": 1,
     "title": "Taux de complétude",
     "base": "Taux = 100.0 * renseignés / total. ROUND(x, 1) arrondit à une décimale.",
     "task": "Sur cli_brut, calcule le pourcentage de lignes avec un email renseigné (ni NULL, ni vide, ni blancs), arrondi à 1 décimale.",
     "starter": "SELECT COUNT(email) / COUNT(*)\nFROM cli_brut;\n",
     "hint": "ROUND(100.0 * COUNT(NULLIF(TRIM(email), '')) / COUNT(*), 1)",
     "solution": "SELECT ROUND(100.0 * COUNT(NULLIF(TRIM(email), '')) / COUNT(*), 1) FROM cli_brut;",
     "seed": "CREATE TABLE cli_brut(id INT, nom TEXT, email TEXT, tel TEXT, naissance TEXT, maj TEXT);\nINSERT INTO cli_brut VALUES\n (1,'Ana Lima','ana@mail.be','0470 12 34 56','1985-03-12','2024-01-10'),\n (2,'Bob Peeters',' Bob@Mail.be','010/22.33.44','1990-07-01','2024-02-01'),\n (3,'Cleo Dubois',NULL,'0471 00 11 22','1978-11-30','2024-01-15'),\n (4,'Dan Maes','','','12/05/1982','2024-03-01'),\n (2,'Bob Peeters','bob@mail.be ','010 22 33 44','1990-07-01','2024-06-01'),\n (5,'Eva Smet','EVA@mail.be',NULL,'2001-02-29','2024-04-20'),\n (6,'Farid Ali','farid@mail','0472 55 66 77','1995-09-09','2024-05-05'),\n (7,'Gil Roy','ana@mail.be','0473 88 99 00','1988-01-01','2024-05-10'),\n (1,'Ana Lima','ana@mail.be','0470123456','1985-03-12','2024-07-01'),\n (8,'Hana Sato','hana@mail.jp','  ',NULL,'2024-08-01');"
    },
    {
     "id": "vsw02a",
     "lv": 2,
     "title": "Des identifiants en double",
     "base": "GROUP BY id HAVING COUNT(*) > 1 liste les clés présentes plusieurs fois. Une clé primaire doit être unique avant chargement.",
     "task": "Sur cli_brut, liste les id présents plus d'une fois, avec leur nombre d'occurrences (colonnes : id, nombre).",
     "starter": "SELECT id, COUNT(*)\nFROM cli_brut\nGROUP BY id;\n",
     "hint": "Ajoute HAVING COUNT(*) > 1",
     "solution": "SELECT id, COUNT(*) FROM cli_brut GROUP BY id HAVING COUNT(*) > 1;",
     "seed": "CREATE TABLE cli_brut(id INT, nom TEXT, email TEXT, tel TEXT, naissance TEXT, maj TEXT);\nINSERT INTO cli_brut VALUES\n (1,'Ana Lima','ana@mail.be','0470 12 34 56','1985-03-12','2024-01-10'),\n (2,'Bob Peeters',' Bob@Mail.be','010/22.33.44','1990-07-01','2024-02-01'),\n (3,'Cleo Dubois',NULL,'0471 00 11 22','1978-11-30','2024-01-15'),\n (4,'Dan Maes','','','12/05/1982','2024-03-01'),\n (2,'Bob Peeters','bob@mail.be ','010 22 33 44','1990-07-01','2024-06-01'),\n (5,'Eva Smet','EVA@mail.be',NULL,'2001-02-29','2024-04-20'),\n (6,'Farid Ali','farid@mail','0472 55 66 77','1995-09-09','2024-05-05'),\n (7,'Gil Roy','ana@mail.be','0473 88 99 00','1988-01-01','2024-05-10'),\n (1,'Ana Lima','ana@mail.be','0470123456','1985-03-12','2024-07-01'),\n (8,'Hana Sato','hana@mail.jp','  ',NULL,'2024-08-01');"
    },
    {
     "id": "vsw02b",
     "lv": 2,
     "title": "Doublons d'email normalisé",
     "base": "On normalise la clé (LOWER(TRIM(email))) avant de grouper, et on ignore les emails vides.",
     "task": "Sur cli_brut, liste les emails normalisés (minuscules, sans espaces autour) présents sur plus d'une ligne, avec leur nombre de lignes. Ignore les NULL et les vides.",
     "starter": "SELECT email, COUNT(*)\nFROM cli_brut\nGROUP BY email\nHAVING COUNT(*) > 1;\n",
     "hint": "SELECT LOWER(TRIM(email)) AS e, COUNT(*) ... WHERE TRIM(email) <> '' GROUP BY e HAVING COUNT(*) > 1",
     "solution": "SELECT LOWER(TRIM(email)), COUNT(*) FROM cli_brut WHERE TRIM(email) <> '' GROUP BY LOWER(TRIM(email)) HAVING COUNT(*) > 1;",
     "seed": "CREATE TABLE cli_brut(id INT, nom TEXT, email TEXT, tel TEXT, naissance TEXT, maj TEXT);\nINSERT INTO cli_brut VALUES\n (1,'Ana Lima','ana@mail.be','0470 12 34 56','1985-03-12','2024-01-10'),\n (2,'Bob Peeters',' Bob@Mail.be','010/22.33.44','1990-07-01','2024-02-01'),\n (3,'Cleo Dubois',NULL,'0471 00 11 22','1978-11-30','2024-01-15'),\n (4,'Dan Maes','','','12/05/1982','2024-03-01'),\n (2,'Bob Peeters','bob@mail.be ','010 22 33 44','1990-07-01','2024-06-01'),\n (5,'Eva Smet','EVA@mail.be',NULL,'2001-02-29','2024-04-20'),\n (6,'Farid Ali','farid@mail','0472 55 66 77','1995-09-09','2024-05-05'),\n (7,'Gil Roy','ana@mail.be','0473 88 99 00','1988-01-01','2024-05-10'),\n (1,'Ana Lima','ana@mail.be','0470123456','1985-03-12','2024-07-01'),\n (8,'Hana Sato','hana@mail.jp','  ',NULL,'2024-08-01');"
    },
    {
     "id": "vsw02c",
     "lv": 2,
     "title": "Partagé par plusieurs clients",
     "base": "COUNT(DISTINCT id) dans un HAVING repère une valeur partagée par plusieurs clés différentes : souvent une erreur de saisie.",
     "task": "Sur cli_brut, liste les emails normalisés (LOWER(TRIM)) utilisés par au moins deux id DIFFÉRENTS, avec le nombre d'id distincts. Ignore les NULL et les vides.",
     "starter": "SELECT LOWER(TRIM(email)), COUNT(*)\nFROM cli_brut\nWHERE TRIM(email) <> ''\nGROUP BY LOWER(TRIM(email))\nHAVING COUNT(*) > 1;\n",
     "hint": "Remplace COUNT(*) par COUNT(DISTINCT id), dans le SELECT et dans le HAVING",
     "solution": "SELECT LOWER(TRIM(email)), COUNT(DISTINCT id) FROM cli_brut WHERE TRIM(email) <> '' GROUP BY LOWER(TRIM(email)) HAVING COUNT(DISTINCT id) > 1;",
     "seed": "CREATE TABLE cli_brut(id INT, nom TEXT, email TEXT, tel TEXT, naissance TEXT, maj TEXT);\nINSERT INTO cli_brut VALUES\n (1,'Ana Lima','ana@mail.be','0470 12 34 56','1985-03-12','2024-01-10'),\n (2,'Bob Peeters',' Bob@Mail.be','010/22.33.44','1990-07-01','2024-02-01'),\n (3,'Cleo Dubois',NULL,'0471 00 11 22','1978-11-30','2024-01-15'),\n (4,'Dan Maes','','','12/05/1982','2024-03-01'),\n (2,'Bob Peeters','bob@mail.be ','010 22 33 44','1990-07-01','2024-06-01'),\n (5,'Eva Smet','EVA@mail.be',NULL,'2001-02-29','2024-04-20'),\n (6,'Farid Ali','farid@mail','0472 55 66 77','1995-09-09','2024-05-05'),\n (7,'Gil Roy','ana@mail.be','0473 88 99 00','1988-01-01','2024-05-10'),\n (1,'Ana Lima','ana@mail.be','0470123456','1985-03-12','2024-07-01'),\n (8,'Hana Sato','hana@mail.jp','  ',NULL,'2024-08-01');"
    },
    {
     "id": "vsw03a",
     "lv": 3,
     "title": "Numéroter les versions",
     "base": "ROW_NUMBER() OVER (PARTITION BY id ORDER BY maj DESC) donne 1 à la version la plus récente de chaque id.",
     "task": "Sur cli_brut, renvoie id, maj et le numéro de version rn (1 = la plus récente pour cet id), pour toutes les lignes.",
     "starter": "SELECT id, maj\nFROM cli_brut;\n",
     "hint": "ROW_NUMBER() OVER (PARTITION BY id ORDER BY maj DESC) AS rn",
     "solution": "SELECT id, maj, ROW_NUMBER() OVER (PARTITION BY id ORDER BY maj DESC) AS rn FROM cli_brut;",
     "seed": "CREATE TABLE cli_brut(id INT, nom TEXT, email TEXT, tel TEXT, naissance TEXT, maj TEXT);\nINSERT INTO cli_brut VALUES\n (1,'Ana Lima','ana@mail.be','0470 12 34 56','1985-03-12','2024-01-10'),\n (2,'Bob Peeters',' Bob@Mail.be','010/22.33.44','1990-07-01','2024-02-01'),\n (3,'Cleo Dubois',NULL,'0471 00 11 22','1978-11-30','2024-01-15'),\n (4,'Dan Maes','','','12/05/1982','2024-03-01'),\n (2,'Bob Peeters','bob@mail.be ','010 22 33 44','1990-07-01','2024-06-01'),\n (5,'Eva Smet','EVA@mail.be',NULL,'2001-02-29','2024-04-20'),\n (6,'Farid Ali','farid@mail','0472 55 66 77','1995-09-09','2024-05-05'),\n (7,'Gil Roy','ana@mail.be','0473 88 99 00','1988-01-01','2024-05-10'),\n (1,'Ana Lima','ana@mail.be','0470123456','1985-03-12','2024-07-01'),\n (8,'Hana Sato','hana@mail.jp','  ',NULL,'2024-08-01');"
    },
    {
     "id": "vsw03b",
     "lv": 3,
     "title": "Garder la dernière version",
     "base": "On calcule rn dans une sous-requête (ou une CTE), puis on garde rn = 1.",
     "task": "Sur cli_brut, renvoie une seule ligne par id, la plus récente (colonnes : id, email, maj).",
     "starter": "SELECT id, email, maj\nFROM cli_brut;\n",
     "hint": "WITH v AS (SELECT *, ROW_NUMBER() OVER (...) AS rn FROM cli_brut) SELECT ... FROM v WHERE rn = 1",
     "solution": "WITH v AS (SELECT *, ROW_NUMBER() OVER (PARTITION BY id ORDER BY maj DESC) AS rn FROM cli_brut) SELECT id, email, maj FROM v WHERE rn = 1;",
     "seed": "CREATE TABLE cli_brut(id INT, nom TEXT, email TEXT, tel TEXT, naissance TEXT, maj TEXT);\nINSERT INTO cli_brut VALUES\n (1,'Ana Lima','ana@mail.be','0470 12 34 56','1985-03-12','2024-01-10'),\n (2,'Bob Peeters',' Bob@Mail.be','010/22.33.44','1990-07-01','2024-02-01'),\n (3,'Cleo Dubois',NULL,'0471 00 11 22','1978-11-30','2024-01-15'),\n (4,'Dan Maes','','','12/05/1982','2024-03-01'),\n (2,'Bob Peeters','bob@mail.be ','010 22 33 44','1990-07-01','2024-06-01'),\n (5,'Eva Smet','EVA@mail.be',NULL,'2001-02-29','2024-04-20'),\n (6,'Farid Ali','farid@mail','0472 55 66 77','1995-09-09','2024-05-05'),\n (7,'Gil Roy','ana@mail.be','0473 88 99 00','1988-01-01','2024-05-10'),\n (1,'Ana Lima','ana@mail.be','0470123456','1985-03-12','2024-07-01'),\n (8,'Hana Sato','hana@mail.jp','  ',NULL,'2024-08-01');"
    },
    {
     "id": "vsw03c",
     "lv": 3,
     "title": "Mesurer le dédoublonnage",
     "base": "Avant de supprimer, on compte : combien de lignes partiraient ? Ce chiffre va dans le rapport de migration.",
     "task": "Sur cli_brut, compte les lignes qui seraient supprimées si on ne gardait que la version la plus récente de chaque id (une seule valeur).",
     "starter": "SELECT COUNT(*)\nFROM cli_brut;\n",
     "hint": "Même sous-requête que l'exercice précédent, puis WHERE rn > 1",
     "solution": "SELECT COUNT(*) FROM (SELECT ROW_NUMBER() OVER (PARTITION BY id ORDER BY maj DESC) AS rn FROM cli_brut) WHERE rn > 1;",
     "seed": "CREATE TABLE cli_brut(id INT, nom TEXT, email TEXT, tel TEXT, naissance TEXT, maj TEXT);\nINSERT INTO cli_brut VALUES\n (1,'Ana Lima','ana@mail.be','0470 12 34 56','1985-03-12','2024-01-10'),\n (2,'Bob Peeters',' Bob@Mail.be','010/22.33.44','1990-07-01','2024-02-01'),\n (3,'Cleo Dubois',NULL,'0471 00 11 22','1978-11-30','2024-01-15'),\n (4,'Dan Maes','','','12/05/1982','2024-03-01'),\n (2,'Bob Peeters','bob@mail.be ','010 22 33 44','1990-07-01','2024-06-01'),\n (5,'Eva Smet','EVA@mail.be',NULL,'2001-02-29','2024-04-20'),\n (6,'Farid Ali','farid@mail','0472 55 66 77','1995-09-09','2024-05-05'),\n (7,'Gil Roy','ana@mail.be','0473 88 99 00','1988-01-01','2024-05-10'),\n (1,'Ana Lima','ana@mail.be','0470123456','1985-03-12','2024-07-01'),\n (8,'Hana Sato','hana@mail.jp','  ',NULL,'2024-08-01');"
    },
    {
     "id": "vsw04a",
     "lv": 4,
     "title": "Comptes source et cible",
     "base": "Des sous-requêtes scalaires dans le SELECT donnent un contrôle sur une seule ligne.",
     "task": "Tables src_polices et cible_polices. Renvoie UNE ligne : nombre de polices en source, nombre en cible, différence (source moins cible).",
     "starter": "SELECT COUNT(*)\nFROM src_polices;\n",
     "hint": "SELECT (SELECT COUNT(*) FROM src_polices), (SELECT COUNT(*) FROM cible_polices), ... - ...",
     "solution": "SELECT (SELECT COUNT(*) FROM src_polices), (SELECT COUNT(*) FROM cible_polices), (SELECT COUNT(*) FROM src_polices) - (SELECT COUNT(*) FROM cible_polices);",
     "seed": "CREATE TABLE src_polices(id INT, client_id INT, produit TEXT, prime REAL, debut TEXT, statut TEXT);\nINSERT INTO src_polices VALUES\n (101,1,'AU',450.0,'2024-01-01','A'),\n (102,1,'HA',300.0,'2024-02-15','A'),\n (103,2,'AU',520.5,'2023-11-01','R'),\n (104,3,'VI',1200.0,'2024-03-01','A'),\n (105,4,'AU',NULL,'2024-04-01','A'),\n (106,9,'HA',280.0,'2024-05-01','A'),\n (107,5,'XX',150.0,'2024-13-01','S'),\n (108,6,'VI',-50.0,'2024-06-01','A'),\n (109,7,'AU',15000.0,'2024-06-15','A'),\n (110,8,'HA',310.0,'2024-07-01','R');\nCREATE TABLE cible_polices(id INT, client_id INT, produit_code TEXT, prime REAL, debut TEXT, statut TEXT);\nINSERT INTO cible_polices VALUES\n (101,1,'AUTO',450.0,'2024-01-01','A'),\n (102,1,'HABIT',300.0,'2024-02-15','A'),\n (103,2,'AUTO',520.0,'2023-11-01','R'),\n (104,3,'VIE',1200.0,'2024-03-01','A'),\n (105,4,'AUTO',0.0,'2024-04-01','A'),\n (106,9,'HABIT',280.0,'2024-05-01','A'),\n (108,6,'AUTO',-50.0,'2024-06-01','A'),\n (109,7,'AUTO',15000.0,'2024-06-15','A'),\n (110,8,'HABIT',310.0,'2024-07-01','A'),\n (111,8,'AUTO',99.0,'2024-08-01','A');\nCREATE TABLE map_produits(ancien TEXT, nouveau TEXT);\nINSERT INTO map_produits VALUES ('AU','AUTO'),('HA','HABIT'),('VI','VIE');\nCREATE TABLE ref_clients(id INT, nom TEXT);\nINSERT INTO ref_clients VALUES (1,'Ana'),(2,'Bob'),(3,'Cleo'),(4,'Dan'),(5,'Eva'),(6,'Farid'),(7,'Gil'),(8,'Hana');\nCREATE TABLE sinistres_v(id INT, police_id INT, survenu TEXT, declare TEXT, montant REAL);\nINSERT INTO sinistres_v VALUES\n (1,101,'2024-03-01','2024-03-05',800.0),\n (2,102,'2024-04-10','2024-04-02',300.0),\n (3,104,'2024-05-01','2024-05-01',1200.0),\n (4,103,'2023-10-20','2023-11-02',250.0),\n (5,110,'2024-09-12','2024-09-30',NULL);"
    },
    {
     "id": "vsw04b",
     "lv": 4,
     "title": "Comptes par statut des deux côtés",
     "base": "Astuce sans FULL JOIN : on empile les deux tables avec UNION ALL en marquant l'origine (1 ou 0), puis on somme par groupe.",
     "task": "Renvoie, pour chaque statut présent dans l'une OU l'autre table : statut, nombre en source, nombre en cible.",
     "starter": "SELECT statut, COUNT(*)\nFROM src_polices\nGROUP BY statut;\n",
     "hint": "FROM (SELECT statut, 1 AS s, 0 AS c FROM src_polices UNION ALL SELECT statut, 0, 1 FROM cible_polices) GROUP BY statut",
     "solution": "SELECT statut, SUM(s), SUM(c) FROM (SELECT statut, 1 AS s, 0 AS c FROM src_polices UNION ALL SELECT statut, 0, 1 FROM cible_polices) GROUP BY statut;",
     "seed": "CREATE TABLE src_polices(id INT, client_id INT, produit TEXT, prime REAL, debut TEXT, statut TEXT);\nINSERT INTO src_polices VALUES\n (101,1,'AU',450.0,'2024-01-01','A'),\n (102,1,'HA',300.0,'2024-02-15','A'),\n (103,2,'AU',520.5,'2023-11-01','R'),\n (104,3,'VI',1200.0,'2024-03-01','A'),\n (105,4,'AU',NULL,'2024-04-01','A'),\n (106,9,'HA',280.0,'2024-05-01','A'),\n (107,5,'XX',150.0,'2024-13-01','S'),\n (108,6,'VI',-50.0,'2024-06-01','A'),\n (109,7,'AU',15000.0,'2024-06-15','A'),\n (110,8,'HA',310.0,'2024-07-01','R');\nCREATE TABLE cible_polices(id INT, client_id INT, produit_code TEXT, prime REAL, debut TEXT, statut TEXT);\nINSERT INTO cible_polices VALUES\n (101,1,'AUTO',450.0,'2024-01-01','A'),\n (102,1,'HABIT',300.0,'2024-02-15','A'),\n (103,2,'AUTO',520.0,'2023-11-01','R'),\n (104,3,'VIE',1200.0,'2024-03-01','A'),\n (105,4,'AUTO',0.0,'2024-04-01','A'),\n (106,9,'HABIT',280.0,'2024-05-01','A'),\n (108,6,'AUTO',-50.0,'2024-06-01','A'),\n (109,7,'AUTO',15000.0,'2024-06-15','A'),\n (110,8,'HABIT',310.0,'2024-07-01','A'),\n (111,8,'AUTO',99.0,'2024-08-01','A');\nCREATE TABLE map_produits(ancien TEXT, nouveau TEXT);\nINSERT INTO map_produits VALUES ('AU','AUTO'),('HA','HABIT'),('VI','VIE');\nCREATE TABLE ref_clients(id INT, nom TEXT);\nINSERT INTO ref_clients VALUES (1,'Ana'),(2,'Bob'),(3,'Cleo'),(4,'Dan'),(5,'Eva'),(6,'Farid'),(7,'Gil'),(8,'Hana');\nCREATE TABLE sinistres_v(id INT, police_id INT, survenu TEXT, declare TEXT, montant REAL);\nINSERT INTO sinistres_v VALUES\n (1,101,'2024-03-01','2024-03-05',800.0),\n (2,102,'2024-04-10','2024-04-02',300.0),\n (3,104,'2024-05-01','2024-05-01',1200.0),\n (4,103,'2023-10-20','2023-11-02',250.0),\n (5,110,'2024-09-12','2024-09-30',NULL);"
    },
    {
     "id": "vsw04c",
     "lv": 4,
     "title": "Totaux de primes",
     "base": "SUM ignore les NULL. ROUND(x, 2) pour un montant.",
     "task": "Renvoie UNE ligne : somme des primes en source, somme en cible, écart (source moins cible), chacun arrondi à 2 décimales.",
     "starter": "SELECT SUM(prime)\nFROM src_polices;\n",
     "hint": "Trois sous-requêtes scalaires, chacune dans un ROUND(..., 2)",
     "solution": "SELECT ROUND((SELECT SUM(prime) FROM src_polices), 2), ROUND((SELECT SUM(prime) FROM cible_polices), 2), ROUND((SELECT SUM(prime) FROM src_polices) - (SELECT SUM(prime) FROM cible_polices), 2);",
     "seed": "CREATE TABLE src_polices(id INT, client_id INT, produit TEXT, prime REAL, debut TEXT, statut TEXT);\nINSERT INTO src_polices VALUES\n (101,1,'AU',450.0,'2024-01-01','A'),\n (102,1,'HA',300.0,'2024-02-15','A'),\n (103,2,'AU',520.5,'2023-11-01','R'),\n (104,3,'VI',1200.0,'2024-03-01','A'),\n (105,4,'AU',NULL,'2024-04-01','A'),\n (106,9,'HA',280.0,'2024-05-01','A'),\n (107,5,'XX',150.0,'2024-13-01','S'),\n (108,6,'VI',-50.0,'2024-06-01','A'),\n (109,7,'AU',15000.0,'2024-06-15','A'),\n (110,8,'HA',310.0,'2024-07-01','R');\nCREATE TABLE cible_polices(id INT, client_id INT, produit_code TEXT, prime REAL, debut TEXT, statut TEXT);\nINSERT INTO cible_polices VALUES\n (101,1,'AUTO',450.0,'2024-01-01','A'),\n (102,1,'HABIT',300.0,'2024-02-15','A'),\n (103,2,'AUTO',520.0,'2023-11-01','R'),\n (104,3,'VIE',1200.0,'2024-03-01','A'),\n (105,4,'AUTO',0.0,'2024-04-01','A'),\n (106,9,'HABIT',280.0,'2024-05-01','A'),\n (108,6,'AUTO',-50.0,'2024-06-01','A'),\n (109,7,'AUTO',15000.0,'2024-06-15','A'),\n (110,8,'HABIT',310.0,'2024-07-01','A'),\n (111,8,'AUTO',99.0,'2024-08-01','A');\nCREATE TABLE map_produits(ancien TEXT, nouveau TEXT);\nINSERT INTO map_produits VALUES ('AU','AUTO'),('HA','HABIT'),('VI','VIE');\nCREATE TABLE ref_clients(id INT, nom TEXT);\nINSERT INTO ref_clients VALUES (1,'Ana'),(2,'Bob'),(3,'Cleo'),(4,'Dan'),(5,'Eva'),(6,'Farid'),(7,'Gil'),(8,'Hana');\nCREATE TABLE sinistres_v(id INT, police_id INT, survenu TEXT, declare TEXT, montant REAL);\nINSERT INTO sinistres_v VALUES\n (1,101,'2024-03-01','2024-03-05',800.0),\n (2,102,'2024-04-10','2024-04-02',300.0),\n (3,104,'2024-05-01','2024-05-01',1200.0),\n (4,103,'2023-10-20','2023-11-02',250.0),\n (5,110,'2024-09-12','2024-09-30',NULL);"
    },
    {
     "id": "vsw05a",
     "lv": 5,
     "title": "Les polices manquantes",
     "base": "Anti-join : LEFT JOIN cible puis WHERE cible.id IS NULL. Ou NOT EXISTS.",
     "task": "Liste les id de src_polices absents de cible_polices.",
     "starter": "SELECT id\nFROM src_polices;\n",
     "hint": "LEFT JOIN cible_polices c ON c.id = s.id WHERE c.id IS NULL",
     "solution": "SELECT s.id FROM src_polices s LEFT JOIN cible_polices c ON c.id = s.id WHERE c.id IS NULL;",
     "seed": "CREATE TABLE src_polices(id INT, client_id INT, produit TEXT, prime REAL, debut TEXT, statut TEXT);\nINSERT INTO src_polices VALUES\n (101,1,'AU',450.0,'2024-01-01','A'),\n (102,1,'HA',300.0,'2024-02-15','A'),\n (103,2,'AU',520.5,'2023-11-01','R'),\n (104,3,'VI',1200.0,'2024-03-01','A'),\n (105,4,'AU',NULL,'2024-04-01','A'),\n (106,9,'HA',280.0,'2024-05-01','A'),\n (107,5,'XX',150.0,'2024-13-01','S'),\n (108,6,'VI',-50.0,'2024-06-01','A'),\n (109,7,'AU',15000.0,'2024-06-15','A'),\n (110,8,'HA',310.0,'2024-07-01','R');\nCREATE TABLE cible_polices(id INT, client_id INT, produit_code TEXT, prime REAL, debut TEXT, statut TEXT);\nINSERT INTO cible_polices VALUES\n (101,1,'AUTO',450.0,'2024-01-01','A'),\n (102,1,'HABIT',300.0,'2024-02-15','A'),\n (103,2,'AUTO',520.0,'2023-11-01','R'),\n (104,3,'VIE',1200.0,'2024-03-01','A'),\n (105,4,'AUTO',0.0,'2024-04-01','A'),\n (106,9,'HABIT',280.0,'2024-05-01','A'),\n (108,6,'AUTO',-50.0,'2024-06-01','A'),\n (109,7,'AUTO',15000.0,'2024-06-15','A'),\n (110,8,'HABIT',310.0,'2024-07-01','A'),\n (111,8,'AUTO',99.0,'2024-08-01','A');\nCREATE TABLE map_produits(ancien TEXT, nouveau TEXT);\nINSERT INTO map_produits VALUES ('AU','AUTO'),('HA','HABIT'),('VI','VIE');\nCREATE TABLE ref_clients(id INT, nom TEXT);\nINSERT INTO ref_clients VALUES (1,'Ana'),(2,'Bob'),(3,'Cleo'),(4,'Dan'),(5,'Eva'),(6,'Farid'),(7,'Gil'),(8,'Hana');\nCREATE TABLE sinistres_v(id INT, police_id INT, survenu TEXT, declare TEXT, montant REAL);\nINSERT INTO sinistres_v VALUES\n (1,101,'2024-03-01','2024-03-05',800.0),\n (2,102,'2024-04-10','2024-04-02',300.0),\n (3,104,'2024-05-01','2024-05-01',1200.0),\n (4,103,'2023-10-20','2023-11-02',250.0),\n (5,110,'2024-09-12','2024-09-30',NULL);"
    },
    {
     "id": "vsw05b",
     "lv": 5,
     "title": "Les polices en trop",
     "base": "Même motif dans l'autre sens : une ligne de la cible sans origine en source est un intrus (création manuelle, double chargement).",
     "task": "Liste les id de cible_polices absents de src_polices.",
     "starter": "SELECT id\nFROM cible_polices;\n",
     "hint": "SELECT id FROM cible_polices EXCEPT SELECT id FROM src_polices",
     "solution": "SELECT id FROM cible_polices EXCEPT SELECT id FROM src_polices;",
     "seed": "CREATE TABLE src_polices(id INT, client_id INT, produit TEXT, prime REAL, debut TEXT, statut TEXT);\nINSERT INTO src_polices VALUES\n (101,1,'AU',450.0,'2024-01-01','A'),\n (102,1,'HA',300.0,'2024-02-15','A'),\n (103,2,'AU',520.5,'2023-11-01','R'),\n (104,3,'VI',1200.0,'2024-03-01','A'),\n (105,4,'AU',NULL,'2024-04-01','A'),\n (106,9,'HA',280.0,'2024-05-01','A'),\n (107,5,'XX',150.0,'2024-13-01','S'),\n (108,6,'VI',-50.0,'2024-06-01','A'),\n (109,7,'AU',15000.0,'2024-06-15','A'),\n (110,8,'HA',310.0,'2024-07-01','R');\nCREATE TABLE cible_polices(id INT, client_id INT, produit_code TEXT, prime REAL, debut TEXT, statut TEXT);\nINSERT INTO cible_polices VALUES\n (101,1,'AUTO',450.0,'2024-01-01','A'),\n (102,1,'HABIT',300.0,'2024-02-15','A'),\n (103,2,'AUTO',520.0,'2023-11-01','R'),\n (104,3,'VIE',1200.0,'2024-03-01','A'),\n (105,4,'AUTO',0.0,'2024-04-01','A'),\n (106,9,'HABIT',280.0,'2024-05-01','A'),\n (108,6,'AUTO',-50.0,'2024-06-01','A'),\n (109,7,'AUTO',15000.0,'2024-06-15','A'),\n (110,8,'HABIT',310.0,'2024-07-01','A'),\n (111,8,'AUTO',99.0,'2024-08-01','A');\nCREATE TABLE map_produits(ancien TEXT, nouveau TEXT);\nINSERT INTO map_produits VALUES ('AU','AUTO'),('HA','HABIT'),('VI','VIE');\nCREATE TABLE ref_clients(id INT, nom TEXT);\nINSERT INTO ref_clients VALUES (1,'Ana'),(2,'Bob'),(3,'Cleo'),(4,'Dan'),(5,'Eva'),(6,'Farid'),(7,'Gil'),(8,'Hana');\nCREATE TABLE sinistres_v(id INT, police_id INT, survenu TEXT, declare TEXT, montant REAL);\nINSERT INTO sinistres_v VALUES\n (1,101,'2024-03-01','2024-03-05',800.0),\n (2,102,'2024-04-10','2024-04-02',300.0),\n (3,104,'2024-05-01','2024-05-01',1200.0),\n (4,103,'2023-10-20','2023-11-02',250.0),\n (5,110,'2024-09-12','2024-09-30',NULL);"
    },
    {
     "id": "vsw05c",
     "lv": 5,
     "title": "Les écarts de prime",
     "base": "On joint sur la clé, puis on compare avec IS NOT pour ne pas rater les NULL.",
     "task": "Pour les polices présentes des deux côtés, liste id, prime source, prime cible quand les deux primes diffèrent (un NULL face à une valeur compte comme un écart).",
     "starter": "SELECT s.id, s.prime, c.prime\nFROM src_polices s JOIN cible_polices c ON c.id = s.id\nWHERE s.prime <> c.prime;\n",
     "hint": "WHERE s.prime IS NOT c.prime",
     "solution": "SELECT s.id, s.prime, c.prime FROM src_polices s JOIN cible_polices c ON c.id = s.id WHERE s.prime IS NOT c.prime;",
     "seed": "CREATE TABLE src_polices(id INT, client_id INT, produit TEXT, prime REAL, debut TEXT, statut TEXT);\nINSERT INTO src_polices VALUES\n (101,1,'AU',450.0,'2024-01-01','A'),\n (102,1,'HA',300.0,'2024-02-15','A'),\n (103,2,'AU',520.5,'2023-11-01','R'),\n (104,3,'VI',1200.0,'2024-03-01','A'),\n (105,4,'AU',NULL,'2024-04-01','A'),\n (106,9,'HA',280.0,'2024-05-01','A'),\n (107,5,'XX',150.0,'2024-13-01','S'),\n (108,6,'VI',-50.0,'2024-06-01','A'),\n (109,7,'AU',15000.0,'2024-06-15','A'),\n (110,8,'HA',310.0,'2024-07-01','R');\nCREATE TABLE cible_polices(id INT, client_id INT, produit_code TEXT, prime REAL, debut TEXT, statut TEXT);\nINSERT INTO cible_polices VALUES\n (101,1,'AUTO',450.0,'2024-01-01','A'),\n (102,1,'HABIT',300.0,'2024-02-15','A'),\n (103,2,'AUTO',520.0,'2023-11-01','R'),\n (104,3,'VIE',1200.0,'2024-03-01','A'),\n (105,4,'AUTO',0.0,'2024-04-01','A'),\n (106,9,'HABIT',280.0,'2024-05-01','A'),\n (108,6,'AUTO',-50.0,'2024-06-01','A'),\n (109,7,'AUTO',15000.0,'2024-06-15','A'),\n (110,8,'HABIT',310.0,'2024-07-01','A'),\n (111,8,'AUTO',99.0,'2024-08-01','A');\nCREATE TABLE map_produits(ancien TEXT, nouveau TEXT);\nINSERT INTO map_produits VALUES ('AU','AUTO'),('HA','HABIT'),('VI','VIE');\nCREATE TABLE ref_clients(id INT, nom TEXT);\nINSERT INTO ref_clients VALUES (1,'Ana'),(2,'Bob'),(3,'Cleo'),(4,'Dan'),(5,'Eva'),(6,'Farid'),(7,'Gil'),(8,'Hana');\nCREATE TABLE sinistres_v(id INT, police_id INT, survenu TEXT, declare TEXT, montant REAL);\nINSERT INTO sinistres_v VALUES\n (1,101,'2024-03-01','2024-03-05',800.0),\n (2,102,'2024-04-10','2024-04-02',300.0),\n (3,104,'2024-05-01','2024-05-01',1200.0),\n (4,103,'2023-10-20','2023-11-02',250.0),\n (5,110,'2024-09-12','2024-09-30',NULL);"
    },
    {
     "id": "vsw06a",
     "lv": 6,
     "title": "Appliquer le mapping",
     "base": "LEFT JOIN vers la table de correspondance, puis COALESCE pour rendre visibles les codes non prévus.",
     "task": "Pour chaque police de src_polices : id, ancien code produit, nouveau code via map_produits, ou 'NON MAPPÉ' s'il n'existe pas.",
     "starter": "SELECT s.id, s.produit, m.nouveau\nFROM src_polices s JOIN map_produits m ON m.ancien = s.produit;\n",
     "hint": "LEFT JOIN map_produits m ON m.ancien = s.produit, puis COALESCE(m.nouveau, 'NON MAPPÉ')",
     "solution": "SELECT s.id, s.produit, COALESCE(m.nouveau, 'NON MAPPÉ') FROM src_polices s LEFT JOIN map_produits m ON m.ancien = s.produit;",
     "seed": "CREATE TABLE src_polices(id INT, client_id INT, produit TEXT, prime REAL, debut TEXT, statut TEXT);\nINSERT INTO src_polices VALUES\n (101,1,'AU',450.0,'2024-01-01','A'),\n (102,1,'HA',300.0,'2024-02-15','A'),\n (103,2,'AU',520.5,'2023-11-01','R'),\n (104,3,'VI',1200.0,'2024-03-01','A'),\n (105,4,'AU',NULL,'2024-04-01','A'),\n (106,9,'HA',280.0,'2024-05-01','A'),\n (107,5,'XX',150.0,'2024-13-01','S'),\n (108,6,'VI',-50.0,'2024-06-01','A'),\n (109,7,'AU',15000.0,'2024-06-15','A'),\n (110,8,'HA',310.0,'2024-07-01','R');\nCREATE TABLE cible_polices(id INT, client_id INT, produit_code TEXT, prime REAL, debut TEXT, statut TEXT);\nINSERT INTO cible_polices VALUES\n (101,1,'AUTO',450.0,'2024-01-01','A'),\n (102,1,'HABIT',300.0,'2024-02-15','A'),\n (103,2,'AUTO',520.0,'2023-11-01','R'),\n (104,3,'VIE',1200.0,'2024-03-01','A'),\n (105,4,'AUTO',0.0,'2024-04-01','A'),\n (106,9,'HABIT',280.0,'2024-05-01','A'),\n (108,6,'AUTO',-50.0,'2024-06-01','A'),\n (109,7,'AUTO',15000.0,'2024-06-15','A'),\n (110,8,'HABIT',310.0,'2024-07-01','A'),\n (111,8,'AUTO',99.0,'2024-08-01','A');\nCREATE TABLE map_produits(ancien TEXT, nouveau TEXT);\nINSERT INTO map_produits VALUES ('AU','AUTO'),('HA','HABIT'),('VI','VIE');\nCREATE TABLE ref_clients(id INT, nom TEXT);\nINSERT INTO ref_clients VALUES (1,'Ana'),(2,'Bob'),(3,'Cleo'),(4,'Dan'),(5,'Eva'),(6,'Farid'),(7,'Gil'),(8,'Hana');\nCREATE TABLE sinistres_v(id INT, police_id INT, survenu TEXT, declare TEXT, montant REAL);\nINSERT INTO sinistres_v VALUES\n (1,101,'2024-03-01','2024-03-05',800.0),\n (2,102,'2024-04-10','2024-04-02',300.0),\n (3,104,'2024-05-01','2024-05-01',1200.0),\n (4,103,'2023-10-20','2023-11-02',250.0),\n (5,110,'2024-09-12','2024-09-30',NULL);"
    },
    {
     "id": "vsw06b",
     "lv": 6,
     "title": "Les codes non mappés",
     "base": "Avant une migration, on liste les codes source sans correspondance, avec leur volume : c'est la liste à faire valider par le métier.",
     "task": "Liste chaque code produit de src_polices absent de map_produits, avec le nombre de polices concernées.",
     "starter": "SELECT produit, COUNT(*)\nFROM src_polices\nGROUP BY produit;\n",
     "hint": "Anti-join vers map_produits, puis GROUP BY produit",
     "solution": "SELECT s.produit, COUNT(*) FROM src_polices s LEFT JOIN map_produits m ON m.ancien = s.produit WHERE m.ancien IS NULL GROUP BY s.produit;",
     "seed": "CREATE TABLE src_polices(id INT, client_id INT, produit TEXT, prime REAL, debut TEXT, statut TEXT);\nINSERT INTO src_polices VALUES\n (101,1,'AU',450.0,'2024-01-01','A'),\n (102,1,'HA',300.0,'2024-02-15','A'),\n (103,2,'AU',520.5,'2023-11-01','R'),\n (104,3,'VI',1200.0,'2024-03-01','A'),\n (105,4,'AU',NULL,'2024-04-01','A'),\n (106,9,'HA',280.0,'2024-05-01','A'),\n (107,5,'XX',150.0,'2024-13-01','S'),\n (108,6,'VI',-50.0,'2024-06-01','A'),\n (109,7,'AU',15000.0,'2024-06-15','A'),\n (110,8,'HA',310.0,'2024-07-01','R');\nCREATE TABLE cible_polices(id INT, client_id INT, produit_code TEXT, prime REAL, debut TEXT, statut TEXT);\nINSERT INTO cible_polices VALUES\n (101,1,'AUTO',450.0,'2024-01-01','A'),\n (102,1,'HABIT',300.0,'2024-02-15','A'),\n (103,2,'AUTO',520.0,'2023-11-01','R'),\n (104,3,'VIE',1200.0,'2024-03-01','A'),\n (105,4,'AUTO',0.0,'2024-04-01','A'),\n (106,9,'HABIT',280.0,'2024-05-01','A'),\n (108,6,'AUTO',-50.0,'2024-06-01','A'),\n (109,7,'AUTO',15000.0,'2024-06-15','A'),\n (110,8,'HABIT',310.0,'2024-07-01','A'),\n (111,8,'AUTO',99.0,'2024-08-01','A');\nCREATE TABLE map_produits(ancien TEXT, nouveau TEXT);\nINSERT INTO map_produits VALUES ('AU','AUTO'),('HA','HABIT'),('VI','VIE');\nCREATE TABLE ref_clients(id INT, nom TEXT);\nINSERT INTO ref_clients VALUES (1,'Ana'),(2,'Bob'),(3,'Cleo'),(4,'Dan'),(5,'Eva'),(6,'Farid'),(7,'Gil'),(8,'Hana');\nCREATE TABLE sinistres_v(id INT, police_id INT, survenu TEXT, declare TEXT, montant REAL);\nINSERT INTO sinistres_v VALUES\n (1,101,'2024-03-01','2024-03-05',800.0),\n (2,102,'2024-04-10','2024-04-02',300.0),\n (3,104,'2024-05-01','2024-05-01',1200.0),\n (4,103,'2023-10-20','2023-11-02',250.0),\n (5,110,'2024-09-12','2024-09-30',NULL);"
    },
    {
     "id": "vsw06c",
     "lv": 6,
     "title": "Vérifier le mapping en cible",
     "base": "On recalcule le code attendu depuis la source et on le compare au code chargé en cible.",
     "task": "Pour les polices présentes des deux côtés ET dont le code source est mappé, liste id, code attendu (map_produits.nouveau), code trouvé en cible, quand ils diffèrent.",
     "starter": "SELECT c.id, c.produit_code\nFROM cible_polices c;\n",
     "hint": "src_polices JOIN map_produits JOIN cible_polices, puis WHERE m.nouveau <> c.produit_code",
     "solution": "SELECT s.id, m.nouveau, c.produit_code FROM src_polices s JOIN map_produits m ON m.ancien = s.produit JOIN cible_polices c ON c.id = s.id WHERE m.nouveau <> c.produit_code;",
     "seed": "CREATE TABLE src_polices(id INT, client_id INT, produit TEXT, prime REAL, debut TEXT, statut TEXT);\nINSERT INTO src_polices VALUES\n (101,1,'AU',450.0,'2024-01-01','A'),\n (102,1,'HA',300.0,'2024-02-15','A'),\n (103,2,'AU',520.5,'2023-11-01','R'),\n (104,3,'VI',1200.0,'2024-03-01','A'),\n (105,4,'AU',NULL,'2024-04-01','A'),\n (106,9,'HA',280.0,'2024-05-01','A'),\n (107,5,'XX',150.0,'2024-13-01','S'),\n (108,6,'VI',-50.0,'2024-06-01','A'),\n (109,7,'AU',15000.0,'2024-06-15','A'),\n (110,8,'HA',310.0,'2024-07-01','R');\nCREATE TABLE cible_polices(id INT, client_id INT, produit_code TEXT, prime REAL, debut TEXT, statut TEXT);\nINSERT INTO cible_polices VALUES\n (101,1,'AUTO',450.0,'2024-01-01','A'),\n (102,1,'HABIT',300.0,'2024-02-15','A'),\n (103,2,'AUTO',520.0,'2023-11-01','R'),\n (104,3,'VIE',1200.0,'2024-03-01','A'),\n (105,4,'AUTO',0.0,'2024-04-01','A'),\n (106,9,'HABIT',280.0,'2024-05-01','A'),\n (108,6,'AUTO',-50.0,'2024-06-01','A'),\n (109,7,'AUTO',15000.0,'2024-06-15','A'),\n (110,8,'HABIT',310.0,'2024-07-01','A'),\n (111,8,'AUTO',99.0,'2024-08-01','A');\nCREATE TABLE map_produits(ancien TEXT, nouveau TEXT);\nINSERT INTO map_produits VALUES ('AU','AUTO'),('HA','HABIT'),('VI','VIE');\nCREATE TABLE ref_clients(id INT, nom TEXT);\nINSERT INTO ref_clients VALUES (1,'Ana'),(2,'Bob'),(3,'Cleo'),(4,'Dan'),(5,'Eva'),(6,'Farid'),(7,'Gil'),(8,'Hana');\nCREATE TABLE sinistres_v(id INT, police_id INT, survenu TEXT, declare TEXT, montant REAL);\nINSERT INTO sinistres_v VALUES\n (1,101,'2024-03-01','2024-03-05',800.0),\n (2,102,'2024-04-10','2024-04-02',300.0),\n (3,104,'2024-05-01','2024-05-01',1200.0),\n (4,103,'2023-10-20','2023-11-02',250.0),\n (5,110,'2024-09-12','2024-09-30',NULL);"
    },
    {
     "id": "vsw07a",
     "lv": 7,
     "title": "Normaliser les emails",
     "base": "LOWER(TRIM(email)) : la forme standard d'un email avant comparaison ou chargement.",
     "task": "Sur cli_brut, renvoie id et email normalisé (minuscules, sans espaces autour) pour les lignes dont l'email est renseigné (ni NULL, ni vide).",
     "starter": "SELECT id, email\nFROM cli_brut;\n",
     "hint": "WHERE TRIM(email) <> '' élimine aussi les NULL (NULL <> '' n'est pas vrai)",
     "solution": "SELECT id, LOWER(TRIM(email)) FROM cli_brut WHERE TRIM(email) <> '';",
     "seed": "CREATE TABLE cli_brut(id INT, nom TEXT, email TEXT, tel TEXT, naissance TEXT, maj TEXT);\nINSERT INTO cli_brut VALUES\n (1,'Ana Lima','ana@mail.be','0470 12 34 56','1985-03-12','2024-01-10'),\n (2,'Bob Peeters',' Bob@Mail.be','010/22.33.44','1990-07-01','2024-02-01'),\n (3,'Cleo Dubois',NULL,'0471 00 11 22','1978-11-30','2024-01-15'),\n (4,'Dan Maes','','','12/05/1982','2024-03-01'),\n (2,'Bob Peeters','bob@mail.be ','010 22 33 44','1990-07-01','2024-06-01'),\n (5,'Eva Smet','EVA@mail.be',NULL,'2001-02-29','2024-04-20'),\n (6,'Farid Ali','farid@mail','0472 55 66 77','1995-09-09','2024-05-05'),\n (7,'Gil Roy','ana@mail.be','0473 88 99 00','1988-01-01','2024-05-10'),\n (1,'Ana Lima','ana@mail.be','0470123456','1985-03-12','2024-07-01'),\n (8,'Hana Sato','hana@mail.jp','  ',NULL,'2024-08-01');"
    },
    {
     "id": "vsw07b",
     "lv": 7,
     "title": "Normaliser les téléphones",
     "base": "REPLACE(x, ' ', '') enlève les espaces. On imbrique plusieurs REPLACE pour d'autres caractères.",
     "task": "Sur cli_brut, renvoie id et téléphone sans espaces, points ni barres obliques, pour les téléphones renseignés (ni NULL, ni vides, ni blancs).",
     "starter": "SELECT id, tel\nFROM cli_brut\nWHERE tel IS NOT NULL;\n",
     "hint": "REPLACE(REPLACE(REPLACE(tel, ' ', ''), '.', ''), '/', '') et WHERE TRIM(tel) <> ''",
     "solution": "SELECT id, REPLACE(REPLACE(REPLACE(tel, ' ', ''), '.', ''), '/', '') FROM cli_brut WHERE TRIM(tel) <> '';",
     "seed": "CREATE TABLE cli_brut(id INT, nom TEXT, email TEXT, tel TEXT, naissance TEXT, maj TEXT);\nINSERT INTO cli_brut VALUES\n (1,'Ana Lima','ana@mail.be','0470 12 34 56','1985-03-12','2024-01-10'),\n (2,'Bob Peeters',' Bob@Mail.be','010/22.33.44','1990-07-01','2024-02-01'),\n (3,'Cleo Dubois',NULL,'0471 00 11 22','1978-11-30','2024-01-15'),\n (4,'Dan Maes','','','12/05/1982','2024-03-01'),\n (2,'Bob Peeters','bob@mail.be ','010 22 33 44','1990-07-01','2024-06-01'),\n (5,'Eva Smet','EVA@mail.be',NULL,'2001-02-29','2024-04-20'),\n (6,'Farid Ali','farid@mail','0472 55 66 77','1995-09-09','2024-05-05'),\n (7,'Gil Roy','ana@mail.be','0473 88 99 00','1988-01-01','2024-05-10'),\n (1,'Ana Lima','ana@mail.be','0470123456','1985-03-12','2024-07-01'),\n (8,'Hana Sato','hana@mail.jp','  ',NULL,'2024-08-01');"
    },
    {
     "id": "vsw07c",
     "lv": 7,
     "title": "Valider un format d'email",
     "base": "LIKE '%_@_%._%' exige au moins un caractère, un @, au moins un caractère, un point puis au moins un caractère. _ = un caractère, % = n'importe quelle suite.",
     "task": "Sur cli_brut, liste id et email (tel quel) des emails renseignés qui ne respectent PAS le format texte@texte.texte (utilise LIKE).",
     "starter": "SELECT id, email\nFROM cli_brut\nWHERE email LIKE '%@%';\n",
     "hint": "WHERE TRIM(email) <> '' AND TRIM(email) NOT LIKE '%_@_%._%'",
     "solution": "SELECT id, email FROM cli_brut WHERE TRIM(email) <> '' AND TRIM(email) NOT LIKE '%_@_%._%';",
     "seed": "CREATE TABLE cli_brut(id INT, nom TEXT, email TEXT, tel TEXT, naissance TEXT, maj TEXT);\nINSERT INTO cli_brut VALUES\n (1,'Ana Lima','ana@mail.be','0470 12 34 56','1985-03-12','2024-01-10'),\n (2,'Bob Peeters',' Bob@Mail.be','010/22.33.44','1990-07-01','2024-02-01'),\n (3,'Cleo Dubois',NULL,'0471 00 11 22','1978-11-30','2024-01-15'),\n (4,'Dan Maes','','','12/05/1982','2024-03-01'),\n (2,'Bob Peeters','bob@mail.be ','010 22 33 44','1990-07-01','2024-06-01'),\n (5,'Eva Smet','EVA@mail.be',NULL,'2001-02-29','2024-04-20'),\n (6,'Farid Ali','farid@mail','0472 55 66 77','1995-09-09','2024-05-05'),\n (7,'Gil Roy','ana@mail.be','0473 88 99 00','1988-01-01','2024-05-10'),\n (1,'Ana Lima','ana@mail.be','0470123456','1985-03-12','2024-07-01'),\n (8,'Hana Sato','hana@mail.jp','  ',NULL,'2024-08-01');"
    },
    {
     "id": "vsw08a",
     "lv": 8,
     "title": "Des primes hors plage",
     "base": "Une règle de plausibilité : une prime doit exister et rester dans une fourchette métier.",
     "task": "Sur src_polices, liste id et prime des polices dont la prime est NULL, inférieure ou égale à 0, ou supérieure à 10000.",
     "starter": "SELECT id, prime\nFROM src_polices\nWHERE prime <= 0;\n",
     "hint": "Trois conditions reliées par OR, dont prime IS NULL",
     "solution": "SELECT id, prime FROM src_polices WHERE prime IS NULL OR prime <= 0 OR prime > 10000;",
     "seed": "CREATE TABLE src_polices(id INT, client_id INT, produit TEXT, prime REAL, debut TEXT, statut TEXT);\nINSERT INTO src_polices VALUES\n (101,1,'AU',450.0,'2024-01-01','A'),\n (102,1,'HA',300.0,'2024-02-15','A'),\n (103,2,'AU',520.5,'2023-11-01','R'),\n (104,3,'VI',1200.0,'2024-03-01','A'),\n (105,4,'AU',NULL,'2024-04-01','A'),\n (106,9,'HA',280.0,'2024-05-01','A'),\n (107,5,'XX',150.0,'2024-13-01','S'),\n (108,6,'VI',-50.0,'2024-06-01','A'),\n (109,7,'AU',15000.0,'2024-06-15','A'),\n (110,8,'HA',310.0,'2024-07-01','R');\nCREATE TABLE cible_polices(id INT, client_id INT, produit_code TEXT, prime REAL, debut TEXT, statut TEXT);\nINSERT INTO cible_polices VALUES\n (101,1,'AUTO',450.0,'2024-01-01','A'),\n (102,1,'HABIT',300.0,'2024-02-15','A'),\n (103,2,'AUTO',520.0,'2023-11-01','R'),\n (104,3,'VIE',1200.0,'2024-03-01','A'),\n (105,4,'AUTO',0.0,'2024-04-01','A'),\n (106,9,'HABIT',280.0,'2024-05-01','A'),\n (108,6,'AUTO',-50.0,'2024-06-01','A'),\n (109,7,'AUTO',15000.0,'2024-06-15','A'),\n (110,8,'HABIT',310.0,'2024-07-01','A'),\n (111,8,'AUTO',99.0,'2024-08-01','A');\nCREATE TABLE map_produits(ancien TEXT, nouveau TEXT);\nINSERT INTO map_produits VALUES ('AU','AUTO'),('HA','HABIT'),('VI','VIE');\nCREATE TABLE ref_clients(id INT, nom TEXT);\nINSERT INTO ref_clients VALUES (1,'Ana'),(2,'Bob'),(3,'Cleo'),(4,'Dan'),(5,'Eva'),(6,'Farid'),(7,'Gil'),(8,'Hana');\nCREATE TABLE sinistres_v(id INT, police_id INT, survenu TEXT, declare TEXT, montant REAL);\nINSERT INTO sinistres_v VALUES\n (1,101,'2024-03-01','2024-03-05',800.0),\n (2,102,'2024-04-10','2024-04-02',300.0),\n (3,104,'2024-05-01','2024-05-01',1200.0),\n (4,103,'2023-10-20','2023-11-02',250.0),\n (5,110,'2024-09-12','2024-09-30',NULL);"
    },
    {
     "id": "vsw08b",
     "lv": 8,
     "title": "Des dates incohérentes",
     "base": "Un sinistre ne peut pas être déclaré avant d'être survenu, ni survenir avant le début de la police. En ISO, on compare les dates comme du texte.",
     "task": "Tables sinistres_v et src_polices. Liste l'id des sinistres déclarés avant leur survenance OU survenus avant le début de leur police.",
     "starter": "SELECT id\nFROM sinistres_v\nWHERE declare < survenu;\n",
     "hint": "JOIN src_polices p ON p.id = s.police_id, puis deux conditions avec OR",
     "solution": "SELECT s.id FROM sinistres_v s JOIN src_polices p ON p.id = s.police_id WHERE s.declare < s.survenu OR s.survenu < p.debut;",
     "seed": "CREATE TABLE src_polices(id INT, client_id INT, produit TEXT, prime REAL, debut TEXT, statut TEXT);\nINSERT INTO src_polices VALUES\n (101,1,'AU',450.0,'2024-01-01','A'),\n (102,1,'HA',300.0,'2024-02-15','A'),\n (103,2,'AU',520.5,'2023-11-01','R'),\n (104,3,'VI',1200.0,'2024-03-01','A'),\n (105,4,'AU',NULL,'2024-04-01','A'),\n (106,9,'HA',280.0,'2024-05-01','A'),\n (107,5,'XX',150.0,'2024-13-01','S'),\n (108,6,'VI',-50.0,'2024-06-01','A'),\n (109,7,'AU',15000.0,'2024-06-15','A'),\n (110,8,'HA',310.0,'2024-07-01','R');\nCREATE TABLE cible_polices(id INT, client_id INT, produit_code TEXT, prime REAL, debut TEXT, statut TEXT);\nINSERT INTO cible_polices VALUES\n (101,1,'AUTO',450.0,'2024-01-01','A'),\n (102,1,'HABIT',300.0,'2024-02-15','A'),\n (103,2,'AUTO',520.0,'2023-11-01','R'),\n (104,3,'VIE',1200.0,'2024-03-01','A'),\n (105,4,'AUTO',0.0,'2024-04-01','A'),\n (106,9,'HABIT',280.0,'2024-05-01','A'),\n (108,6,'AUTO',-50.0,'2024-06-01','A'),\n (109,7,'AUTO',15000.0,'2024-06-15','A'),\n (110,8,'HABIT',310.0,'2024-07-01','A'),\n (111,8,'AUTO',99.0,'2024-08-01','A');\nCREATE TABLE map_produits(ancien TEXT, nouveau TEXT);\nINSERT INTO map_produits VALUES ('AU','AUTO'),('HA','HABIT'),('VI','VIE');\nCREATE TABLE ref_clients(id INT, nom TEXT);\nINSERT INTO ref_clients VALUES (1,'Ana'),(2,'Bob'),(3,'Cleo'),(4,'Dan'),(5,'Eva'),(6,'Farid'),(7,'Gil'),(8,'Hana');\nCREATE TABLE sinistres_v(id INT, police_id INT, survenu TEXT, declare TEXT, montant REAL);\nINSERT INTO sinistres_v VALUES\n (1,101,'2024-03-01','2024-03-05',800.0),\n (2,102,'2024-04-10','2024-04-02',300.0),\n (3,104,'2024-05-01','2024-05-01',1200.0),\n (4,103,'2023-10-20','2023-11-02',250.0),\n (5,110,'2024-09-12','2024-09-30',NULL);"
    },
    {
     "id": "vsw08c",
     "lv": 8,
     "title": "Polices orphelines",
     "base": "Intégrité référentielle : chaque client_id d'une police doit exister dans le référentiel clients.",
     "task": "Liste id et client_id des polices de src_polices dont le client n'existe pas dans ref_clients.",
     "starter": "SELECT id, client_id\nFROM src_polices;\n",
     "hint": "NOT EXISTS (SELECT 1 FROM ref_clients r WHERE r.id = p.client_id)",
     "solution": "SELECT p.id, p.client_id FROM src_polices p WHERE NOT EXISTS (SELECT 1 FROM ref_clients r WHERE r.id = p.client_id);",
     "seed": "CREATE TABLE src_polices(id INT, client_id INT, produit TEXT, prime REAL, debut TEXT, statut TEXT);\nINSERT INTO src_polices VALUES\n (101,1,'AU',450.0,'2024-01-01','A'),\n (102,1,'HA',300.0,'2024-02-15','A'),\n (103,2,'AU',520.5,'2023-11-01','R'),\n (104,3,'VI',1200.0,'2024-03-01','A'),\n (105,4,'AU',NULL,'2024-04-01','A'),\n (106,9,'HA',280.0,'2024-05-01','A'),\n (107,5,'XX',150.0,'2024-13-01','S'),\n (108,6,'VI',-50.0,'2024-06-01','A'),\n (109,7,'AU',15000.0,'2024-06-15','A'),\n (110,8,'HA',310.0,'2024-07-01','R');\nCREATE TABLE cible_polices(id INT, client_id INT, produit_code TEXT, prime REAL, debut TEXT, statut TEXT);\nINSERT INTO cible_polices VALUES\n (101,1,'AUTO',450.0,'2024-01-01','A'),\n (102,1,'HABIT',300.0,'2024-02-15','A'),\n (103,2,'AUTO',520.0,'2023-11-01','R'),\n (104,3,'VIE',1200.0,'2024-03-01','A'),\n (105,4,'AUTO',0.0,'2024-04-01','A'),\n (106,9,'HABIT',280.0,'2024-05-01','A'),\n (108,6,'AUTO',-50.0,'2024-06-01','A'),\n (109,7,'AUTO',15000.0,'2024-06-15','A'),\n (110,8,'HABIT',310.0,'2024-07-01','A'),\n (111,8,'AUTO',99.0,'2024-08-01','A');\nCREATE TABLE map_produits(ancien TEXT, nouveau TEXT);\nINSERT INTO map_produits VALUES ('AU','AUTO'),('HA','HABIT'),('VI','VIE');\nCREATE TABLE ref_clients(id INT, nom TEXT);\nINSERT INTO ref_clients VALUES (1,'Ana'),(2,'Bob'),(3,'Cleo'),(4,'Dan'),(5,'Eva'),(6,'Farid'),(7,'Gil'),(8,'Hana');\nCREATE TABLE sinistres_v(id INT, police_id INT, survenu TEXT, declare TEXT, montant REAL);\nINSERT INTO sinistres_v VALUES\n (1,101,'2024-03-01','2024-03-05',800.0),\n (2,102,'2024-04-10','2024-04-02',300.0),\n (3,104,'2024-05-01','2024-05-01',1200.0),\n (4,103,'2023-10-20','2023-11-02',250.0),\n (5,110,'2024-09-12','2024-09-30',NULL);"
    },
    {
     "id": "vsw09a",
     "lv": 9,
     "title": "Dates de fin de validité",
     "base": "Table d'historique : une ligne par adresse avec sa date de début. La fin d'une version = le début de la suivante (LEAD), NULL pour la version courante.",
     "task": "Sur adr_hist, renvoie client_id, ville, debut et fin (début de la version suivante du même client, NULL si c'est la dernière).",
     "starter": "SELECT client_id, ville, debut\nFROM adr_hist;\n",
     "hint": "LEAD(debut) OVER (PARTITION BY client_id ORDER BY debut)",
     "solution": "SELECT client_id, ville, debut, LEAD(debut) OVER (PARTITION BY client_id ORDER BY debut) FROM adr_hist;",
     "seed": "CREATE TABLE adr_hist(client_id INT, ville TEXT, debut TEXT);\nINSERT INTO adr_hist VALUES\n (1,'Wavre','2020-01-01'),(1,'Namur','2023-05-01'),(1,'Liège','2024-09-01'),\n (2,'Gand','2019-03-01'),\n (3,'Mons','2024-07-01'),(3,'Ath','2022-01-01');"
    },
    {
     "id": "vsw09b",
     "lv": 9,
     "title": "La version courante",
     "base": "La version courante est celle sans version suivante. Ou, plus simple : la plus récente avec ROW_NUMBER.",
     "task": "Sur adr_hist, renvoie client_id et ville actuelle de chaque client.",
     "starter": "SELECT client_id, ville\nFROM adr_hist;\n",
     "hint": "ROW_NUMBER() OVER (PARTITION BY client_id ORDER BY debut DESC), puis rn = 1",
     "solution": "SELECT client_id, ville FROM (SELECT *, ROW_NUMBER() OVER (PARTITION BY client_id ORDER BY debut DESC) AS rn FROM adr_hist) WHERE rn = 1;",
     "seed": "CREATE TABLE adr_hist(client_id INT, ville TEXT, debut TEXT);\nINSERT INTO adr_hist VALUES\n (1,'Wavre','2020-01-01'),(1,'Namur','2023-05-01'),(1,'Liège','2024-09-01'),\n (2,'Gand','2019-03-01'),\n (3,'Mons','2024-07-01'),(3,'Ath','2022-01-01');"
    },
    {
     "id": "vsw09c",
     "lv": 9,
     "title": "Photo à une date donnée",
     "base": "Une version est valide à la date D si debut <= D et (fin > D ou fin IS NULL). Calcule fin avec LEAD dans une CTE.",
     "task": "Sur adr_hist, renvoie client_id et ville de chaque client au 2024-06-30 (seulement les clients qui avaient déjà une adresse à cette date).",
     "starter": "SELECT client_id, ville\nFROM adr_hist\nWHERE debut <= '2024-06-30';\n",
     "hint": "WITH h AS (... LEAD(debut) ... AS fin) puis WHERE debut <= '2024-06-30' AND (fin > '2024-06-30' OR fin IS NULL)",
     "solution": "WITH h AS (SELECT *, LEAD(debut) OVER (PARTITION BY client_id ORDER BY debut) AS fin FROM adr_hist) SELECT client_id, ville FROM h WHERE debut <= '2024-06-30' AND (fin > '2024-06-30' OR fin IS NULL);",
     "seed": "CREATE TABLE adr_hist(client_id INT, ville TEXT, debut TEXT);\nINSERT INTO adr_hist VALUES\n (1,'Wavre','2020-01-01'),(1,'Namur','2023-05-01'),(1,'Liège','2024-09-01'),\n (2,'Gand','2019-03-01'),\n (3,'Mons','2024-07-01'),(3,'Ath','2022-01-01');"
    },
    {
     "id": "vsw10a",
     "lv": 10,
     "title": "Une règle, une ligne",
     "base": "Un rapport de qualité empile une ligne par règle avec UNION ALL : nom de la règle, nombre de lignes en défaut.",
     "task": "Sur cli_brut, renvoie 3 lignes (regle, nb) : 'email_vide' (NULL, vide ou blancs), 'tel_vide' (idem), 'naissance_invalide' (NULL, ou date() qui ne redonne pas exactement la valeur, ce qui attrape les formats non ISO et les dates impossibles).",
     "starter": "SELECT 'email_vide', COUNT(*) FROM cli_brut WHERE email IS NULL;\n",
     "hint": "Trois SELECT 'nom', COUNT(*) ... reliés par UNION ALL. Pour la date : date(naissance) IS NOT naissance",
     "solution": "SELECT 'email_vide', COUNT(*) FROM cli_brut WHERE email IS NULL OR TRIM(email) = '' UNION ALL SELECT 'tel_vide', COUNT(*) FROM cli_brut WHERE tel IS NULL OR TRIM(tel) = '' UNION ALL SELECT 'naissance_invalide', COUNT(*) FROM cli_brut WHERE naissance IS NULL OR date(naissance) IS NOT naissance;",
     "seed": "CREATE TABLE cli_brut(id INT, nom TEXT, email TEXT, tel TEXT, naissance TEXT, maj TEXT);\nINSERT INTO cli_brut VALUES\n (1,'Ana Lima','ana@mail.be','0470 12 34 56','1985-03-12','2024-01-10'),\n (2,'Bob Peeters',' Bob@Mail.be','010/22.33.44','1990-07-01','2024-02-01'),\n (3,'Cleo Dubois',NULL,'0471 00 11 22','1978-11-30','2024-01-15'),\n (4,'Dan Maes','','','12/05/1982','2024-03-01'),\n (2,'Bob Peeters','bob@mail.be ','010 22 33 44','1990-07-01','2024-06-01'),\n (5,'Eva Smet','EVA@mail.be',NULL,'2001-02-29','2024-04-20'),\n (6,'Farid Ali','farid@mail','0472 55 66 77','1995-09-09','2024-05-05'),\n (7,'Gil Roy','ana@mail.be','0473 88 99 00','1988-01-01','2024-05-10'),\n (1,'Ana Lima','ana@mail.be','0470123456','1985-03-12','2024-07-01'),\n (8,'Hana Sato','hana@mail.jp','  ',NULL,'2024-08-01');"
    },
    {
     "id": "vsw10b",
     "lv": 10,
     "title": "Taux de conformité par règle",
     "base": "Avec SUM(CASE ...) on calcule toutes les règles en une seule lecture, puis on transforme en taux.",
     "task": "Sur src_polices, renvoie UNE ligne : total de polices, nombre de primes invalides (NULL ou <= 0), taux de polices à prime valide en % arrondi à 1 décimale.",
     "starter": "SELECT COUNT(*), COUNT(prime)\nFROM src_polices;\n",
     "hint": "SUM(CASE WHEN prime IS NULL OR prime <= 0 THEN 1 ELSE 0 END), et le taux avec 100.0 * ... / COUNT(*)",
     "solution": "SELECT COUNT(*), SUM(CASE WHEN prime IS NULL OR prime <= 0 THEN 1 ELSE 0 END), ROUND(100.0 * SUM(CASE WHEN prime > 0 THEN 1 ELSE 0 END) / COUNT(*), 1) FROM src_polices;",
     "seed": "CREATE TABLE src_polices(id INT, client_id INT, produit TEXT, prime REAL, debut TEXT, statut TEXT);\nINSERT INTO src_polices VALUES\n (101,1,'AU',450.0,'2024-01-01','A'),\n (102,1,'HA',300.0,'2024-02-15','A'),\n (103,2,'AU',520.5,'2023-11-01','R'),\n (104,3,'VI',1200.0,'2024-03-01','A'),\n (105,4,'AU',NULL,'2024-04-01','A'),\n (106,9,'HA',280.0,'2024-05-01','A'),\n (107,5,'XX',150.0,'2024-13-01','S'),\n (108,6,'VI',-50.0,'2024-06-01','A'),\n (109,7,'AU',15000.0,'2024-06-15','A'),\n (110,8,'HA',310.0,'2024-07-01','R');\nCREATE TABLE cible_polices(id INT, client_id INT, produit_code TEXT, prime REAL, debut TEXT, statut TEXT);\nINSERT INTO cible_polices VALUES\n (101,1,'AUTO',450.0,'2024-01-01','A'),\n (102,1,'HABIT',300.0,'2024-02-15','A'),\n (103,2,'AUTO',520.0,'2023-11-01','R'),\n (104,3,'VIE',1200.0,'2024-03-01','A'),\n (105,4,'AUTO',0.0,'2024-04-01','A'),\n (106,9,'HABIT',280.0,'2024-05-01','A'),\n (108,6,'AUTO',-50.0,'2024-06-01','A'),\n (109,7,'AUTO',15000.0,'2024-06-15','A'),\n (110,8,'HABIT',310.0,'2024-07-01','A'),\n (111,8,'AUTO',99.0,'2024-08-01','A');\nCREATE TABLE map_produits(ancien TEXT, nouveau TEXT);\nINSERT INTO map_produits VALUES ('AU','AUTO'),('HA','HABIT'),('VI','VIE');\nCREATE TABLE ref_clients(id INT, nom TEXT);\nINSERT INTO ref_clients VALUES (1,'Ana'),(2,'Bob'),(3,'Cleo'),(4,'Dan'),(5,'Eva'),(6,'Farid'),(7,'Gil'),(8,'Hana');\nCREATE TABLE sinistres_v(id INT, police_id INT, survenu TEXT, declare TEXT, montant REAL);\nINSERT INTO sinistres_v VALUES\n (1,101,'2024-03-01','2024-03-05',800.0),\n (2,102,'2024-04-10','2024-04-02',300.0),\n (3,104,'2024-05-01','2024-05-01',1200.0),\n (4,103,'2023-10-20','2023-11-02',250.0),\n (5,110,'2024-09-12','2024-09-30',NULL);"
    },
    {
     "id": "vsw10c",
     "lv": 10,
     "title": "Score de qualité par ligne",
     "base": "On additionne des CASE : chaque règle en défaut ajoute 1 au score de la ligne. On trie pour traiter d'abord les pires.",
     "task": "Sur cli_brut, pour chaque ligne : id, maj et score = nombre de règles en défaut parmi email vide, tel vide, naissance invalide (mêmes définitions que « Une règle, une ligne »). Garde les lignes avec score > 0, triées par score décroissant puis id puis maj.",
     "starter": "SELECT id, maj, 0 AS score\nFROM cli_brut\nORDER BY id;\n",
     "hint": "Additionne trois CASE WHEN ... THEN 1 ELSE 0 END dans une sous-requête, puis WHERE score > 0 ORDER BY score DESC, id, maj",
     "solution": "SELECT id, maj, score FROM (SELECT id, maj, (CASE WHEN email IS NULL OR TRIM(email) = '' THEN 1 ELSE 0 END) + (CASE WHEN tel IS NULL OR TRIM(tel) = '' THEN 1 ELSE 0 END) + (CASE WHEN naissance IS NULL OR date(naissance) IS NOT naissance THEN 1 ELSE 0 END) AS score FROM cli_brut) WHERE score > 0 ORDER BY score DESC, id, maj;",
     "seed": "CREATE TABLE cli_brut(id INT, nom TEXT, email TEXT, tel TEXT, naissance TEXT, maj TEXT);\nINSERT INTO cli_brut VALUES\n (1,'Ana Lima','ana@mail.be','0470 12 34 56','1985-03-12','2024-01-10'),\n (2,'Bob Peeters',' Bob@Mail.be','010/22.33.44','1990-07-01','2024-02-01'),\n (3,'Cleo Dubois',NULL,'0471 00 11 22','1978-11-30','2024-01-15'),\n (4,'Dan Maes','','','12/05/1982','2024-03-01'),\n (2,'Bob Peeters','bob@mail.be ','010 22 33 44','1990-07-01','2024-06-01'),\n (5,'Eva Smet','EVA@mail.be',NULL,'2001-02-29','2024-04-20'),\n (6,'Farid Ali','farid@mail','0472 55 66 77','1995-09-09','2024-05-05'),\n (7,'Gil Roy','ana@mail.be','0473 88 99 00','1988-01-01','2024-05-10'),\n (1,'Ana Lima','ana@mail.be','0470123456','1985-03-12','2024-07-01'),\n (8,'Hana Sato','hana@mail.jp','  ',NULL,'2024-08-01');",
     "ordered": true
    }
   ],
   "exam": {
    "kind": "write",
    "items": [
     {
      "id": "vswx1",
      "title": "Réconciliation complète",
      "task": "Tables src_polices et cible_polices. Produis UN seul résultat (anomalie, id) qui liste : 'MANQUANT' pour chaque id de la source absent de la cible, 'EN_TROP' pour chaque id de la cible absent de la source, 'ECART_PRIME' pour chaque id présent des deux côtés dont la prime diffère (NULL face à une valeur compris), 'ECART_STATUT' pour chaque id présent des deux côtés dont le statut diffère. Trie par anomalie puis id.",
      "starter": "SELECT 'MANQUANT', id\nFROM src_polices;\n",
      "solution": "SELECT 'ECART_PRIME' AS anomalie, s.id FROM src_polices s JOIN cible_polices c ON c.id = s.id WHERE s.prime IS NOT c.prime UNION ALL SELECT 'ECART_STATUT', s.id FROM src_polices s JOIN cible_polices c ON c.id = s.id WHERE s.statut IS NOT c.statut UNION ALL SELECT 'EN_TROP', c.id FROM cible_polices c WHERE NOT EXISTS (SELECT 1 FROM src_polices s WHERE s.id = c.id) UNION ALL SELECT 'MANQUANT', s.id FROM src_polices s WHERE NOT EXISTS (SELECT 1 FROM cible_polices c WHERE c.id = s.id) ORDER BY 1, 2;",
      "seed": "CREATE TABLE src_polices(id INT, client_id INT, produit TEXT, prime REAL, debut TEXT, statut TEXT);\nINSERT INTO src_polices VALUES\n (101,1,'AU',450.0,'2024-01-01','A'),\n (102,1,'HA',300.0,'2024-02-15','A'),\n (103,2,'AU',520.5,'2023-11-01','R'),\n (104,3,'VI',1200.0,'2024-03-01','A'),\n (105,4,'AU',NULL,'2024-04-01','A'),\n (106,9,'HA',280.0,'2024-05-01','A'),\n (107,5,'XX',150.0,'2024-13-01','S'),\n (108,6,'VI',-50.0,'2024-06-01','A'),\n (109,7,'AU',15000.0,'2024-06-15','A'),\n (110,8,'HA',310.0,'2024-07-01','R');\nCREATE TABLE cible_polices(id INT, client_id INT, produit_code TEXT, prime REAL, debut TEXT, statut TEXT);\nINSERT INTO cible_polices VALUES\n (101,1,'AUTO',450.0,'2024-01-01','A'),\n (102,1,'HABIT',300.0,'2024-02-15','A'),\n (103,2,'AUTO',520.0,'2023-11-01','R'),\n (104,3,'VIE',1200.0,'2024-03-01','A'),\n (105,4,'AUTO',0.0,'2024-04-01','A'),\n (106,9,'HABIT',280.0,'2024-05-01','A'),\n (108,6,'AUTO',-50.0,'2024-06-01','A'),\n (109,7,'AUTO',15000.0,'2024-06-15','A'),\n (110,8,'HABIT',310.0,'2024-07-01','A'),\n (111,8,'AUTO',99.0,'2024-08-01','A');\nCREATE TABLE map_produits(ancien TEXT, nouveau TEXT);\nINSERT INTO map_produits VALUES ('AU','AUTO'),('HA','HABIT'),('VI','VIE');\nCREATE TABLE ref_clients(id INT, nom TEXT);\nINSERT INTO ref_clients VALUES (1,'Ana'),(2,'Bob'),(3,'Cleo'),(4,'Dan'),(5,'Eva'),(6,'Farid'),(7,'Gil'),(8,'Hana');\nCREATE TABLE sinistres_v(id INT, police_id INT, survenu TEXT, declare TEXT, montant REAL);\nINSERT INTO sinistres_v VALUES\n (1,101,'2024-03-01','2024-03-05',800.0),\n (2,102,'2024-04-10','2024-04-02',300.0),\n (3,104,'2024-05-01','2024-05-01',1200.0),\n (4,103,'2023-10-20','2023-11-02',250.0),\n (5,110,'2024-09-12','2024-09-30',NULL);",
      "ordered": true
     },
     {
      "id": "vswx2",
      "title": "Préparer le chargement des clients",
      "task": "Table cli_brut. Prépare la table de chargement : une ligne par email normalisé (LOWER(TRIM)), en gardant la version la plus récente (maj la plus grande) parmi toutes les lignes qui partagent cet email, quel que soit l'id. Ignore les emails NULL, vides ou blancs. Colonnes : email normalisé, id, nom sans espaces autour, téléphone sans espaces, points ni barres obliques (NULL si absent ou blanc). Trie par email.",
      "starter": "SELECT email, id, nom, tel\nFROM cli_brut\nORDER BY email;\n",
      "solution": "WITH n AS (SELECT LOWER(TRIM(email)) AS e, id, TRIM(nom) AS nom, NULLIF(REPLACE(REPLACE(REPLACE(TRIM(tel), ' ', ''), '.', ''), '/', ''), '') AS tel, ROW_NUMBER() OVER (PARTITION BY LOWER(TRIM(email)) ORDER BY maj DESC) AS rn FROM cli_brut WHERE TRIM(email) <> '') SELECT e, id, nom, tel FROM n WHERE rn = 1 ORDER BY e;",
      "seed": "CREATE TABLE cli_brut(id INT, nom TEXT, email TEXT, tel TEXT, naissance TEXT, maj TEXT);\nINSERT INTO cli_brut VALUES\n (1,'Ana Lima','ana@mail.be','0470 12 34 56','1985-03-12','2024-01-10'),\n (2,'Bob Peeters',' Bob@Mail.be','010/22.33.44','1990-07-01','2024-02-01'),\n (3,'Cleo Dubois',NULL,'0471 00 11 22','1978-11-30','2024-01-15'),\n (4,'Dan Maes','','','12/05/1982','2024-03-01'),\n (2,'Bob Peeters','bob@mail.be ','010 22 33 44','1990-07-01','2024-06-01'),\n (5,'Eva Smet','EVA@mail.be',NULL,'2001-02-29','2024-04-20'),\n (6,'Farid Ali','farid@mail','0472 55 66 77','1995-09-09','2024-05-05'),\n (7,'Gil Roy','ana@mail.be','0473 88 99 00','1988-01-01','2024-05-10'),\n (1,'Ana Lima','ana@mail.be','0470123456','1985-03-12','2024-07-01'),\n (8,'Hana Sato','hana@mail.jp','  ',NULL,'2024-08-01');",
      "ordered": true
     },
     {
      "id": "vswx3",
      "title": "Rapport de qualité avant migration",
      "task": "Tables src_polices, map_produits, ref_clients. Produis le rapport (regle, nb_ko, taux_ok) avec une ligne par règle : 'client_orphelin' (client_id absent de ref_clients), 'date_invalide' (date(debut) ne redonne pas exactement debut), 'prime_invalide' (NULL, <= 0 ou > 10000), 'produit_non_mappe' (code absent de map_produits). taux_ok = pourcentage de polices conformes à la règle, arrondi à 1 décimale. Trie par regle.",
      "starter": "SELECT 'prime_invalide', COUNT(*), 0\nFROM src_polices\nWHERE prime IS NULL;\n",
      "solution": "WITH k AS (SELECT p.id, CASE WHEN NOT EXISTS (SELECT 1 FROM ref_clients r WHERE r.id = p.client_id) THEN 1 ELSE 0 END AS orph, CASE WHEN date(p.debut) IS NOT p.debut THEN 1 ELSE 0 END AS dat, CASE WHEN p.prime IS NULL OR p.prime <= 0 OR p.prime > 10000 THEN 1 ELSE 0 END AS pri, CASE WHEN NOT EXISTS (SELECT 1 FROM map_produits m WHERE m.ancien = p.produit) THEN 1 ELSE 0 END AS map FROM src_polices p), r AS (SELECT 'client_orphelin' AS regle, SUM(orph) AS ko, COUNT(*) AS n FROM k UNION ALL SELECT 'date_invalide', SUM(dat), COUNT(*) FROM k UNION ALL SELECT 'prime_invalide', SUM(pri), COUNT(*) FROM k UNION ALL SELECT 'produit_non_mappe', SUM(map), COUNT(*) FROM k) SELECT regle, ko, ROUND(100.0 * (n - ko) / n, 1) FROM r ORDER BY regle;",
      "seed": "CREATE TABLE src_polices(id INT, client_id INT, produit TEXT, prime REAL, debut TEXT, statut TEXT);\nINSERT INTO src_polices VALUES\n (101,1,'AU',450.0,'2024-01-01','A'),\n (102,1,'HA',300.0,'2024-02-15','A'),\n (103,2,'AU',520.5,'2023-11-01','R'),\n (104,3,'VI',1200.0,'2024-03-01','A'),\n (105,4,'AU',NULL,'2024-04-01','A'),\n (106,9,'HA',280.0,'2024-05-01','A'),\n (107,5,'XX',150.0,'2024-13-01','S'),\n (108,6,'VI',-50.0,'2024-06-01','A'),\n (109,7,'AU',15000.0,'2024-06-15','A'),\n (110,8,'HA',310.0,'2024-07-01','R');\nCREATE TABLE cible_polices(id INT, client_id INT, produit_code TEXT, prime REAL, debut TEXT, statut TEXT);\nINSERT INTO cible_polices VALUES\n (101,1,'AUTO',450.0,'2024-01-01','A'),\n (102,1,'HABIT',300.0,'2024-02-15','A'),\n (103,2,'AUTO',520.0,'2023-11-01','R'),\n (104,3,'VIE',1200.0,'2024-03-01','A'),\n (105,4,'AUTO',0.0,'2024-04-01','A'),\n (106,9,'HABIT',280.0,'2024-05-01','A'),\n (108,6,'AUTO',-50.0,'2024-06-01','A'),\n (109,7,'AUTO',15000.0,'2024-06-15','A'),\n (110,8,'HABIT',310.0,'2024-07-01','A'),\n (111,8,'AUTO',99.0,'2024-08-01','A');\nCREATE TABLE map_produits(ancien TEXT, nouveau TEXT);\nINSERT INTO map_produits VALUES ('AU','AUTO'),('HA','HABIT'),('VI','VIE');\nCREATE TABLE ref_clients(id INT, nom TEXT);\nINSERT INTO ref_clients VALUES (1,'Ana'),(2,'Bob'),(3,'Cleo'),(4,'Dan'),(5,'Eva'),(6,'Farid'),(7,'Gil'),(8,'Hana');\nCREATE TABLE sinistres_v(id INT, police_id INT, survenu TEXT, declare TEXT, montant REAL);\nINSERT INTO sinistres_v VALUES\n (1,101,'2024-03-01','2024-03-05',800.0),\n (2,102,'2024-04-10','2024-04-02',300.0),\n (3,104,'2024-05-01','2024-05-01',1200.0),\n (4,103,'2023-10-20','2023-11-02',250.0),\n (5,110,'2024-09-12','2024-09-30',NULL);",
      "ordered": true
     }
    ],
    "pass": 3
   }
  }
 ]
};
