// Voie du Lakehouse (Databricks, Delta Lake, PySpark, Unity Catalog) : 3 grades, 10 niveaux de 3 leçons, un examen par grade.
// GÉNÉRÉ par tools/cursus_lake.py (le code exécutable y est vérifié, les faits viennent de la doc Databricks). Modifier le script, pas ce fichier.
window.CURSUS = window.CURSUS || {};
window.CURSUS.lake = {
 "name": "Voie du Lakehouse",
 "kanji": "湖",
 "color": "--ai",
 "stat": "data",
 "diploma": "免許皆伝",
 "grades": [
  {
   "n": 1,
   "key": "vlk1",
   "name": "Débutant",
   "verb": "Comprendre le lakehouse",
   "kanji": "初",
   "color": "--ai",
   "levels": [
    "Lake, warehouse, lakehouse",
    "Delta Lake",
    "L'historique et le time travel",
    "Medallion : bronze, silver, gold",
    "Unity Catalog",
    "Lire du PySpark (1)",
    "Lire du PySpark (2)",
    "Ingérer les données",
    "La qualité dans le lakehouse",
    "MERGE, CDC et performance"
   ],
   "intro": "Lake, Delta, medallion, Unity Catalog, lecture de PySpark : tu comprends comment un lakehouse Databricks est construit et pourquoi. Pont permanent avec le SQL et la migration. Examen : 12 questions inédites, 10 pour passer.",
   "lessons": [
    {
     "id": "lkr01a",
     "lv": 1,
     "title": "Le data lake",
     "quiz": true,
     "base": "Un data lake stocke des fichiers bruts (CSV, JSON, Parquet) à bas coût, sans imposer de schéma à l'écriture.",
     "q": "Quel est le risque classique d'un data lake sans règles ?",
     "options": [
      "Devenir un « marécage » : des fichiers dont personne ne sait s'ils sont fiables",
      "Ne pas pouvoir stocker de fichiers JSON",
      "Coûter plus cher qu'un entrepôt pour le même volume"
     ],
     "answer": 0,
     "explain": "Sans schéma, sans transactions et sans propriétaire, on ne sait plus quelle version est la bonne. C'est exactement ce que le lakehouse veut corriger."
    },
    {
     "id": "lkr01b",
     "lv": 1,
     "title": "Le data warehouse",
     "quiz": true,
     "base": "Un data warehouse stocke des tables modélisées et typées, interrogées en SQL, avec des transactions fiables. Il est fait pour le reporting.",
     "q": "Pour un tableau de bord financier mensuel, que t'apporte surtout un entrepôt ?",
     "options": [
      "Des tables propres, typées et cohérentes, interrogeables en SQL",
      "Le stockage le moins cher pour des vidéos et des images",
      "La possibilité d'écrire sans aucun schéma"
     ],
     "answer": 0,
     "explain": "L'entrepôt impose structure et cohérence. C'est ton monde SQL habituel."
    },
    {
     "id": "lkr01c",
     "lv": 1,
     "title": "Le lakehouse",
     "quiz": true,
     "base": "Un lakehouse garde les fichiers ouverts et bon marché du lake, et y ajoute les garanties d'un entrepôt : transactions, schéma, gouvernance, SQL.",
     "q": "Quelle phrase résume le mieux un lakehouse ?",
     "options": [
      "Une seule copie des données, avec les garanties d'un entrepôt sur un stockage de lake",
      "Un entrepôt classique installé dans un data center privé",
      "Un data lake où l'on interdit le SQL"
     ],
     "answer": 0,
     "explain": "Moins de copies entre lake et entrepôt, c'est moins d'écarts à réconcilier. Argument fort pour une migration."
    },
    {
     "id": "lkr02a",
     "lv": 2,
     "title": "Delta Lake, c'est quoi ?",
     "quiz": true,
     "base": "Delta Lake est un format de table ouvert : des fichiers Parquet plus un journal de transactions (_delta_log) qui enregistre chaque modification.",
     "q": "Qu'est-ce qui rend une table Delta transactionnelle ?",
     "options": [
      "Son journal de transactions _delta_log",
      "Le fait que ses fichiers soient en CSV",
      "Un index créé automatiquement sur chaque colonne"
     ],
     "answer": 0,
     "explain": "Chaque écriture ajoute une entrée au journal. Une lecture voit soit l'état avant, soit l'état après, jamais un demi-chargement."
    },
    {
     "id": "lkr02b",
     "lv": 2,
     "title": "ACID",
     "quiz": true,
     "base": "ACID : Atomicité, Cohérence, Isolation, Durabilité. Avec Delta, un chargement qui plante au milieu ne laisse pas une table à moitié écrite.",
     "q": "Ton chargement plante à 60 %. Que voit l'utilisateur qui lit la table Delta ?",
     "options": [
      "L'ancienne version complète de la table",
      "60 % des nouvelles lignes",
      "Une erreur jusqu'à la réparation manuelle"
     ],
     "answer": 0,
     "explain": "L'écriture n'est validée dans le journal qu'à la fin. Fini les tables à moitié chargées le lundi matin."
    },
    {
     "id": "lkr02c",
     "lv": 2,
     "title": "Schema enforcement",
     "quiz": true,
     "base": "Delta vérifie le schéma à l'écriture : une colonne inconnue ou d'un mauvais type fait échouer l'écriture, au lieu de polluer la table.",
     "q": "Un fichier arrive avec une colonne « montant » en texte au lieu de nombre. Que fait Delta par défaut ?",
     "options": [
      "Il refuse l'écriture",
      "Il convertit silencieusement en NULL",
      "Il crée une deuxième table automatiquement"
     ],
     "answer": 0,
     "explain": "Mieux vaut un échec visible qu'une corruption silencieuse. Pour accepter une nouvelle colonne, il faut le demander (mergeSchema)."
    },
    {
     "id": "lkr03a",
     "lv": 3,
     "title": "Chaque écriture est une version",
     "quiz": true,
     "base": "Chaque modification d'une table Delta crée une nouvelle version numérotée. DESCRIBE HISTORY ma_table liste les versions, qui a fait quoi et quand.",
     "q": "Le métier dit « les chiffres ont changé hier ». Quelle commande regardes-tu en premier ?",
     "options": [
      "DESCRIBE HISTORY ma_table",
      "DROP TABLE ma_table",
      "SELECT COUNT(*) FROM ma_table"
     ],
     "answer": 0,
     "explain": "L'historique te dit quelle opération a tourné, quand et par qui. C'est ta piste d'audit."
    },
    {
     "id": "lkr03b",
     "lv": 3,
     "title": "Le time travel",
     "quiz": true,
     "base": "On peut relire une ancienne version : SELECT * FROM t VERSION AS OF 12, ou TIMESTAMP AS OF '2026-12-01'.",
     "q": "Tu veux comparer la table d'aujourd'hui avec celle d'avant le chargement de la version 12. Que lis-tu ?",
     "options": [
      "SELECT * FROM t VERSION AS OF 11",
      "SELECT * FROM t VERSION AS OF 13",
      "SELECT * FROM t WHERE version = 11"
     ],
     "answer": 0,
     "explain": "La version 11 est l'état juste avant la 12. Parfait pour une réconciliation avant / après."
    },
    {
     "id": "lkr03c",
     "lv": 3,
     "title": "VACUUM et la limite du time travel",
     "quiz": true,
     "base": "VACUUM supprime les fichiers qui ne servent plus. Par défaut, il garde 7 jours. Au-delà, le time travel vers ces versions n'est plus possible.",
     "q": "Après un VACUUM avec la rétention par défaut, jusqu'où peux-tu remonter avec certitude ?",
     "options": [
      "Environ 7 jours",
      "Toujours jusqu'à la création de la table",
      "Seulement la dernière version"
     ],
     "answer": 0,
     "explain": "Rétention par défaut de VACUUM : 7 jours (doc Databricks). Pour garder plus, on augmente delta.deletedFileRetentionDuration."
    },
    {
     "id": "lkr04a",
     "lv": 4,
     "title": "Bronze",
     "quiz": true,
     "base": "La couche bronze garde les données telles qu'elles arrivent, avec des métadonnées d'ingestion (fichier source, date). On n'y corrige rien.",
     "q": "Pourquoi ne pas nettoyer dès la couche bronze ?",
     "options": [
      "Pour pouvoir rejouer et prouver d'où vient chaque donnée",
      "Parce que Delta interdit les UPDATE en bronze",
      "Parce que le bronze est supprimé chaque nuit"
     ],
     "answer": 0,
     "explain": "Le brut est ta preuve. En migration, c'est l'équivalent de garder l'extraction source intacte."
    },
    {
     "id": "lkr04b",
     "lv": 4,
     "title": "Silver",
     "quiz": true,
     "base": "La couche silver nettoie et conforme : types corrects, doublons retirés, codes harmonisés, règles de qualité appliquées.",
     "q": "Où fais-tu le dédoublonnage des clients et la normalisation des codes pays ?",
     "options": [
      "En silver",
      "En bronze",
      "En gold"
     ],
     "answer": 0,
     "explain": "Silver = la donnée propre et fiable, au grain le plus fin. C'est là que vivent tes règles de transformation."
    },
    {
     "id": "lkr04c",
     "lv": 4,
     "title": "Gold",
     "quiz": true,
     "base": "La couche gold contient des tables orientées usage : agrégats, indicateurs, modèles pour le reporting ou l'IA.",
     "q": "« Primes encaissées par produit et par mois » : dans quelle couche ?",
     "options": [
      "Gold",
      "Silver",
      "Bronze"
     ],
     "answer": 0,
     "explain": "Gold répond à une question métier précise. On y lit, on n'y corrige pas."
    },
    {
     "id": "lkr05a",
     "lv": 5,
     "title": "Trois niveaux de noms",
     "quiz": true,
     "base": "Unity Catalog range les objets en trois niveaux : catalogue.schéma.table, par exemple prod.silver.clients.",
     "q": "Dans prod.silver.clients, que désigne silver ?",
     "options": [
      "Le schéma",
      "Le catalogue",
      "La table"
     ],
     "answer": 0,
     "explain": "catalogue.schéma.table. La doc Databricks propose souvent un schéma par couche medallion dans un catalogue par environnement."
    },
    {
     "id": "lkr05b",
     "lv": 5,
     "title": "Les droits en SQL",
     "quiz": true,
     "base": "Les droits se donnent en SQL : GRANT SELECT ON TABLE prod.gold.primes TO `analystes`.",
     "q": "Les analystes doivent lire la table gold, sans pouvoir la modifier. Que donnes-tu ?",
     "options": [
      "GRANT SELECT",
      "GRANT MODIFY",
      "GRANT ALL PRIVILEGES"
     ],
     "answer": 0,
     "explain": "Moindre privilège : la lecture suffit. C'est aussi un réflexe RGPD et NIS2."
    },
    {
     "id": "lkr05c",
     "lv": 5,
     "title": "Le lignage",
     "quiz": true,
     "base": "Unity Catalog capture le lignage : quelles tables et colonnes alimentent une autre, jusqu'aux tableaux de bord.",
     "q": "Un champ gold est faux. À quoi te sert le lignage ?",
     "options": [
      "Remonter à la table et à la colonne source qui l'alimentent",
      "Supprimer automatiquement la ligne fausse",
      "Chiffrer la colonne fautive"
     ],
     "answer": 0,
     "explain": "Le lignage, c'est ton analyse d'impact et ta recherche de cause, sans fouiller le code."
    },
    {
     "id": "lkr06a",
     "lv": 6,
     "title": "Un DataFrame est paresseux",
     "quiz": true,
     "base": "En Spark, les transformations (filter, select, withColumn) ne s'exécutent pas tout de suite. Une action (count, show, write) déclenche le calcul.",
     "code": "actifs = df.filter(df.statut == \"ACTIF\")\nprint(actifs.count())",
     "q": "Combien de fois Spark lit-il vraiment les données ici ?",
     "options": [
      "Une fois, au moment du count()",
      "Deux fois, une par ligne de code",
      "Zéro, rien n'est jamais exécuté"
     ],
     "answer": 0,
     "explain": "filter prépare un plan, count l'exécute. Comme une vue SQL : rien ne tourne tant qu'on ne la lit pas."
    },
    {
     "id": "lkr06b",
     "lv": 6,
     "title": "filter, c'est WHERE",
     "quiz": true,
     "base": "df.filter(condition) garde les lignes qui respectent la condition, comme WHERE.",
     "code": "df = spark.table(\"prod.silver.polices\")\ngrosses = df.filter(df.prime > 1000)",
     "q": "Quelle requête SQL fait la même chose ?",
     "options": [
      "SELECT * FROM polices WHERE prime > 1000",
      "SELECT prime FROM polices",
      "SELECT * FROM polices ORDER BY prime"
     ],
     "answer": 0,
     "explain": "filter = WHERE. Le passage de SQL à PySpark est surtout une traduction."
    },
    {
     "id": "lkr06c",
     "lv": 6,
     "title": "withColumn ajoute une colonne",
     "quiz": true,
     "base": "df.withColumn(\"nom\", expression) ajoute ou remplace une colonne calculée.",
     "code": "from pyspark.sql import functions as F\ndf2 = df.withColumn(\"prime_annuelle\", F.col(\"prime_mensuelle\") * 12)",
     "q": "Que contient la nouvelle colonne prime_annuelle ?",
     "options": [
      "prime_mensuelle multipliée par 12",
      "La somme de toutes les primes de la table",
      "Une copie de prime_mensuelle"
     ],
     "answer": 0,
     "explain": "Calcul ligne par ligne, comme SELECT *, prime_mensuelle * 12 AS prime_annuelle."
    },
    {
     "id": "lkr07a",
     "lv": 7,
     "title": "groupBy et agg",
     "quiz": true,
     "base": "df.groupBy(\"col\").agg(...) regroupe et calcule, comme GROUP BY.",
     "code": "from pyspark.sql import functions as F\npar_produit = df.groupBy(\"produit\").agg(F.sum(\"prime\").alias(\"total\"))",
     "q": "Que produit ce code ?",
     "options": [
      "Une ligne par produit, avec la somme des primes",
      "Une seule ligne avec la somme de toutes les primes",
      "Toutes les lignes, triées par produit"
     ],
     "answer": 0,
     "explain": "GROUP BY produit avec SUM(prime) AS total. Une ligne par groupe."
    },
    {
     "id": "lkr07b",
     "lv": 7,
     "title": "La jointure anti",
     "quiz": true,
     "base": "join(autre, \"id\", \"left_anti\") garde les lignes de gauche SANS correspondance à droite.",
     "code": "manquants = source.join(cible, \"client_id\", \"left_anti\")",
     "q": "À quoi sert ce code en migration ?",
     "options": [
      "Trouver les clients de la source absents de la cible",
      "Trouver les clients présents des deux côtés",
      "Fusionner les deux tables"
     ],
     "answer": 0,
     "explain": "C'est ton LEFT JOIN ... WHERE cible.id IS NULL, en une ligne. La base de toute réconciliation."
    },
    {
     "id": "lkr07c",
     "lv": 7,
     "title": "Écrire une table Delta",
     "quiz": true,
     "base": "df.write.mode(\"overwrite\").saveAsTable(\"cat.schema.table\") écrit le DataFrame dans une table gérée par Unity Catalog.",
     "code": "df.write.mode(\"overwrite\").saveAsTable(\"prod.silver.clients\")",
     "q": "Que fait mode(\"append\") à la place de overwrite ?",
     "options": [
      "Ajoute les lignes à la table existante",
      "Remplace toute la table",
      "Écrit seulement si la table est vide"
     ],
     "answer": 0,
     "explain": "append ajoute, overwrite remplace. Lancer deux fois un append, c'est des doublons : attention aux chargements rejoués."
    },
    {
     "id": "lkr08a",
     "lv": 8,
     "title": "Auto Loader",
     "quiz": true,
     "base": "Auto Loader (format cloudFiles) ingère au fil de l'eau les nouveaux fichiers d'un dossier, sans retraiter ceux déjà chargés.",
     "q": "Chaque nuit, des fichiers CSV arrivent dans un dossier. Pourquoi Auto Loader plutôt qu'une relecture complète ?",
     "options": [
      "Il ne traite que les nouveaux fichiers et garde la trace des fichiers déjà vus",
      "Il convertit automatiquement les CSV en Excel",
      "Il supprime les fichiers après lecture"
     ],
     "answer": 0,
     "explain": "Incrémental et rejouable : pas de doublons si le job relance, pas de relecture de tout l'historique."
    },
    {
     "id": "lkr08b",
     "lv": 8,
     "title": "Garder la trace du fichier source",
     "quiz": true,
     "base": "En bronze, on ajoute à chaque ligne le nom du fichier source et la date d'ingestion. Cela permet de tracer et de rejouer.",
     "q": "Une ligne bronze est fausse. Quelle métadonnée te fait gagner le plus de temps ?",
     "options": [
      "Le nom du fichier source d'où elle vient",
      "La couleur du tableau de bord",
      "Le nombre total de colonnes de la table"
     ],
     "answer": 0,
     "explain": "Avec le fichier source, tu remontes au fournisseur et au lot fautif en une requête."
    },
    {
     "id": "lkr08c",
     "lv": 8,
     "title": "Schéma qui évolue",
     "quiz": true,
     "base": "Quand un fournisseur ajoute une colonne, on peut l'accepter explicitement (option mergeSchema ou évolution du schéma dans Auto Loader).",
     "q": "Un fichier arrive avec une nouvelle colonne « canal ». Quelle est la bonne approche ?",
     "options": [
      "L'accepter explicitement et documenter le changement",
      "Supprimer la colonne en silence",
      "Recréer la table à chaque fichier"
     ],
     "answer": 0,
     "explain": "Un changement de schéma est une décision : on l'accepte en connaissance de cause, et on prévient les consommateurs."
    },
    {
     "id": "lkr09a",
     "lv": 9,
     "title": "Contraintes CHECK",
     "quiz": true,
     "base": "Une table Delta accepte des contraintes : ALTER TABLE t ADD CONSTRAINT prime_pos CHECK (prime >= 0). Une écriture qui la viole échoue.",
     "q": "Que se passe-t-il si un chargement contient une prime de -50 ?",
     "options": [
      "L'écriture échoue entièrement",
      "La ligne est corrigée à 0",
      "La ligne est écrite avec un avertissement"
     ],
     "answer": 0,
     "explain": "La contrainte protège la table en bloquant toute l'écriture. Pour écarter seulement les lignes fautives, on utilise des expectations."
    },
    {
     "id": "lkr09b",
     "lv": 9,
     "title": "Les expectations",
     "quiz": true,
     "base": "Dans un pipeline déclaratif Lakeflow, une expectation pose une règle : CONSTRAINT email_ok EXPECT (email IS NOT NULL) ON VIOLATION DROP ROW.",
     "q": "Que fait ON VIOLATION DROP ROW ?",
     "options": [
      "Écarte les lignes invalides avant l'écriture et les compte dans les métriques",
      "Arrête tout le pipeline",
      "Écrit la ligne et ajoute un commentaire"
     ],
     "answer": 0,
     "explain": "Doc Databricks : les lignes invalides sont écartées avant l'écriture, et comptées dans les métriques du pipeline. Ton taux de rejet, mesuré tout seul."
    },
    {
     "id": "lkr09c",
     "lv": 9,
     "title": "Trois politiques",
     "quiz": true,
     "base": "Une expectation peut seulement mesurer (par défaut, les lignes passent), écarter les lignes (DROP ROW) ou arrêter la mise à jour (FAIL UPDATE).",
     "q": "Un identifiant de contrat vide rendrait toute la suite fausse. Quelle politique ?",
     "options": [
      "FAIL UPDATE",
      "Mesurer seulement",
      "DROP ROW"
     ],
     "answer": 0,
     "explain": "Quand une erreur casse tout l'aval, mieux vaut s'arrêter. Pour un champ secondaire, mesurer ou écarter suffit."
    },
    {
     "id": "lkr10a",
     "lv": 10,
     "title": "MERGE INTO",
     "quiz": true,
     "base": "MERGE INTO cible USING source ON cle fait l'upsert : met à jour les lignes qui existent, insère les nouvelles.",
     "q": "Chaque jour arrive un fichier de clients nouveaux et modifiés. Quelle commande ?",
     "options": [
      "MERGE INTO",
      "INSERT INTO",
      "CREATE TABLE AS SELECT"
     ],
     "answer": 0,
     "explain": "INSERT seul créerait des doublons pour les clients modifiés. MERGE est la commande reine des chargements incrémentaux."
    },
    {
     "id": "lkr10b",
     "lv": 10,
     "title": "OPTIMIZE",
     "quiz": true,
     "base": "Beaucoup de petits fichiers ralentissent les lectures. OPTIMIZE les compacte en fichiers plus gros.",
     "q": "Une table reçoit de petits ajouts toutes les 5 minutes et devient lente. Que lances-tu ?",
     "options": [
      "OPTIMIZE",
      "VACUUM RETAIN 0 HOURS",
      "DROP TABLE"
     ],
     "answer": 0,
     "explain": "OPTIMIZE regroupe les petits fichiers. VACUUM, lui, supprime d'anciens fichiers : il ne compacte rien."
    },
    {
     "id": "lkr10c",
     "lv": 10,
     "title": "Cluster ou SQL warehouse",
     "quiz": true,
     "base": "Un cluster sert aux notebooks et aux jobs (Python, PySpark). Un SQL warehouse sert aux requêtes SQL et aux outils de BI.",
     "q": "Ton outil de reporting doit interroger les tables gold en SQL. Sur quoi le brancher ?",
     "options": [
      "Un SQL warehouse",
      "Un cluster de notebook personnel",
      "Directement sur les fichiers Parquet"
     ],
     "answer": 0,
     "explain": "Le SQL warehouse est fait pour la BI. Lire les fichiers en direct contournerait les droits de Unity Catalog."
    }
   ],
   "exam": {
    "kind": "quiz",
    "items": [
     {
      "q": "Quelle couche garde les données exactement telles que reçues ?",
      "options": [
       "Bronze",
       "Silver",
       "Gold"
      ],
      "answer": 0
     },
     {
      "q": "Où se trouve l'historique des modifications d'une table Delta ?",
      "options": [
       "Dans son journal _delta_log",
       "Dans un fichier Excel à côté",
       "Nulle part, Delta ne garde pas d'historique"
      ],
      "answer": 0
     },
     {
      "q": "Comment relire la table telle qu'elle était à la version 5 ?",
      "options": [
       "SELECT * FROM t VERSION AS OF 5",
       "SELECT * FROM t LIMIT 5",
       "SELECT * FROM t WHERE id = 5"
      ],
      "answer": 0
     },
     {
      "q": "Rétention par défaut de VACUUM ?",
      "options": [
       "7 jours",
       "1 heure",
       "1 an"
      ],
      "answer": 0
     },
     {
      "q": "Dans dev.gold.kpi_sinistres, quel est le catalogue ?",
      "options": [
       "dev",
       "gold",
       "kpi_sinistres"
      ],
      "answer": 0
     },
     {
      "code": "be = contrats.filter(contrats.pays == \"BE\")",
      "q": "Que fait ce code ?",
      "options": [
       "Garde les contrats de Belgique",
       "Supprime les contrats de Belgique",
       "Compte les pays"
      ],
      "answer": 0
     },
     {
      "q": "Équivalent SQL de groupBy(\"agence\").count() ?",
      "options": [
       "SELECT agence, COUNT(*) FROM t GROUP BY agence",
       "SELECT COUNT(DISTINCT agence) FROM t",
       "SELECT * FROM t ORDER BY agence"
      ],
      "answer": 0
     },
     {
      "q": "Quelle jointure garde les lignes de la source SANS correspondance dans la cible ?",
      "options": [
       "left_anti",
       "inner",
       "full"
      ],
      "answer": 0
     },
     {
      "q": "Mettre à jour les clients existants et insérer les nouveaux en une commande ?",
      "options": [
       "MERGE INTO",
       "UPDATE",
       "TRUNCATE"
      ],
      "answer": 0
     },
     {
      "q": "Une expectation ON VIOLATION FAIL UPDATE…",
      "options": [
       "arrête la mise à jour si une ligne viole la règle",
       "écarte la ligne et continue",
       "ignore la règle"
      ],
      "answer": 0
     },
     {
      "q": "Un tableau de bord lit des tables en SQL. Le bon moteur ?",
      "options": [
       "Un SQL warehouse",
       "Un cluster de notebook",
       "Un tableur local"
      ],
      "answer": 0
     },
     {
      "q": "Pourquoi un lakehouse réduit les écarts de réconciliation ?",
      "options": [
       "Une seule copie des données sert le reporting et la data science",
       "Il interdit les jointures",
       "Il supprime les doublons tout seul"
      ],
      "answer": 0
     }
    ],
    "pass": 10
   },
   "drill": [
    {
     "q": "Un chargement en append est relancé par erreur. Risque ?",
     "options": [
      "Des doublons",
      "Une table vide",
      "Aucun"
     ],
     "answer": 0,
     "explain": "append ajoute toujours. MERGE sur une clé rend le chargement rejouable."
    },
    {
     "q": "Quelle commande montre qui a modifié la table et quand ?",
     "options": [
      "DESCRIBE HISTORY",
      "SHOW TABLES",
      "OPTIMIZE"
     ],
     "answer": 0,
     "explain": "L'historique Delta : version, date, opération, utilisateur."
    },
    {
     "q": "Où appliques-tu les règles de nettoyage et de dédoublonnage ?",
     "options": [
      "Silver",
      "Bronze",
      "Gold"
     ],
     "answer": 0,
     "explain": "Silver = donnée propre au grain fin."
    },
    {
     "q": "Une table a des milliers de petits fichiers. Remède ?",
     "options": [
      "OPTIMIZE",
      "VACUUM",
      "DESCRIBE HISTORY"
     ],
     "answer": 0,
     "explain": "OPTIMIZE compacte. VACUUM nettoie les fichiers devenus inutiles."
    },
    {
     "q": "Quel droit pour un auditeur qui doit seulement lire ?",
     "options": [
      "SELECT",
      "MODIFY",
      "ALL PRIVILEGES"
     ],
     "answer": 0,
     "explain": "Moindre privilège."
    },
    {
     "code": "x = df.select(\"id\", \"prime\").filter(\"prime > 0\")",
     "q": "Que se passe-t-il ?",
     "options": [
      "Rien n'est calculé tant qu'aucune action n'est lancée",
      "La table est lue deux fois",
      "Une erreur : il manque un print"
     ],
     "answer": 0,
     "explain": "select et filter sont des transformations paresseuses."
    },
    {
     "q": "Delta refuse une écriture avec une colonne de mauvais type. Comment s'appelle ce mécanisme ?",
     "options": [
      "Schema enforcement",
      "Time travel",
      "Z-order"
     ],
     "answer": 0,
     "explain": "La table protège son schéma."
    },
    {
     "q": "Auto Loader sert à…",
     "options": [
      "ingérer de façon incrémentale les nouveaux fichiers",
      "dessiner des graphiques",
      "chiffrer les tables"
     ],
     "answer": 0,
     "explain": "Format cloudFiles : seuls les nouveaux fichiers sont traités."
    },
    {
     "q": "Une contrainte CHECK violée pendant une écriture…",
     "options": [
      "fait échouer l'écriture",
      "écarte la ligne",
      "corrige la valeur"
     ],
     "answer": 0,
     "explain": "Pour écarter des lignes, on utilise une expectation DROP ROW."
    },
    {
     "q": "Pourquoi ajouter le nom du fichier source en bronze ?",
     "options": [
      "Pour tracer et rejouer un lot fautif",
      "Pour accélérer les jointures",
      "C'est obligatoire en SQL"
     ],
     "answer": 0,
     "explain": "La traçabilité est ta preuve en audit."
    },
    {
     "code": "contrats.join(sinistres, \"contrat_id\", \"left_anti\")",
     "q": "Que retourne ce code ?",
     "options": [
      "Les contrats sans sinistre",
      "Les sinistres sans contrat",
      "Les contrats avec sinistre"
     ],
     "answer": 0,
     "explain": "left_anti garde la gauche sans correspondance."
    },
    {
     "q": "Le lignage de Unity Catalog t'aide surtout à…",
     "options": [
      "mesurer l'impact d'un changement et trouver la source d'une erreur",
      "réduire la facture cloud",
      "traduire le SQL en Python"
     ],
     "answer": 0,
     "explain": "Analyse d'impact : qui consomme cette colonne ?"
    }
   ]
  },
  {
   "n": 2,
   "key": "vlk2",
   "name": "Intermédiaire",
   "verb": "Compléter un pipeline",
   "kanji": "中",
   "color": "--fin",
   "levels": [
    "Lire des lignes brutes",
    "Typer et nettoyer",
    "Dédoublonner",
    "Filtrer comme un WHERE",
    "Agréger comme un GROUP BY",
    "Jointures de réconciliation",
    "Upsert façon MERGE",
    "Versions et time travel",
    "Expectations",
    "Syntaxe Delta SQL"
   ],
   "intro": "Les gestes d'un pipeline (ingérer, typer, dédoublonner, agréger, réconcilier, MERGE, versions, expectations) en Python, comme en PySpark, puis la syntaxe Delta SQL. Chaque trou est vérifié en exécutant le code. Examen : 12 trous inédits, 10 pour passer.",
   "lessons": [
    {
     "id": "lkc01a",
     "lv": 1,
     "title": "Découper une ligne CSV",
     "quiz": true,
     "base": "Une ligne brute se découpe avec .split(\";\") : on obtient une liste de champs.",
     "code": "ligne = \"C01;Dupont;1200\"\nchamps = ligne.___(\";\")\nprint(champs[2])",
     "want": "1200",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "split",
      "strip",
      "join"
     ],
     "answer": 0,
     "explain": "split découpe au séparateur. champs[2] est le 3e champ, la prime."
    },
    {
     "id": "lkc01b",
     "lv": 1,
     "title": "Ajouter le fichier source",
     "quiz": true,
     "base": "En bronze, chaque ligne garde le fichier d'origine : on l'ajoute au dictionnaire.",
     "code": "lignes = [{\"id\": 1}, {\"id\": 2}]\nfor l in lignes:\n    l[\"_source\"] = ___\nprint(lignes[1])",
     "want": "{'id': 2, '_source': 'clients_0812.csv'}",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "\"clients_0812.csv\"",
      "l",
      "None"
     ],
     "answer": 0,
     "explain": "Chaque ligne porte la trace de son fichier : traçabilité bronze."
    },
    {
     "id": "lkc01c",
     "lv": 1,
     "title": "Compter les lignes reçues",
     "quiz": true,
     "base": "Le premier contrôle d'un chargement : combien de lignes sont arrivées.",
     "code": "brut = [\"a;1\", \"b;2\", \"c;3\"]\nprint(___(brut))",
     "want": "3",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "len",
      "sum",
      "max"
     ],
     "answer": 0,
     "explain": "len compte les éléments. C'est le COUNT(*) de contrôle du bronze."
    },
    {
     "id": "lkc02a",
     "lv": 2,
     "title": "Convertir en nombre",
     "quiz": true,
     "base": "Un montant lu dans un CSV est du texte : float() le convertit en nombre.",
     "code": "prime = \"1250.50\"\nprint(___(prime) * 2)",
     "want": "2501.0",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "float",
      "str",
      "len"
     ],
     "answer": 0,
     "explain": "float donne 1250.5, multiplié par 2. Le typage est le premier travail de la couche silver."
    },
    {
     "id": "lkc02b",
     "lv": 2,
     "title": "Nettoyer un code",
     "quiz": true,
     "base": "strip() retire les espaces, upper() met en majuscules : on harmonise les codes.",
     "code": "pays = \"  be \"\nprint(pays.strip().___())",
     "want": "BE",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "upper",
      "lower",
      "title"
     ],
     "answer": 0,
     "explain": "Codes harmonisés en silver : ' be ' devient 'BE'."
    },
    {
     "id": "lkc02c",
     "lv": 2,
     "title": "Remplacer un vide",
     "quiz": true,
     "base": "Une valeur vide peut recevoir une valeur par défaut documentée, avec or.",
     "code": "canal = \"\"\nprint(canal ___ \"INCONNU\")",
     "want": "INCONNU",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "or",
      "and",
      "=="
     ],
     "answer": 0,
     "explain": "'' est faux, donc or prend la valeur par défaut. Comme COALESCE(NULLIF(canal, ''), 'INCONNU')."
    },
    {
     "id": "lkc03a",
     "lv": 3,
     "title": "Les clés vues une fois",
     "quiz": true,
     "base": "Un ensemble (set) ne garde chaque valeur qu'une fois.",
     "code": "ids = [3, 1, 3, 2, 1]\nprint(sorted(___(ids)))",
     "want": "[1, 2, 3]",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "set",
      "list",
      "len"
     ],
     "answer": 0,
     "explain": "set retire les doublons. C'est ton SELECT DISTINCT."
    },
    {
     "id": "lkc03b",
     "lv": 3,
     "title": "Garder la dernière version",
     "quiz": true,
     "base": "Pour dédoublonner, on garde la ligne la plus récente par clé : un dictionnaire écrasé dans l'ordre des dates.",
     "code": "rows = [(\"C1\", \"2026-03-01\", \"a@x.be\"), (\"C1\", \"2026-01-01\", \"z@x.be\"), (\"C2\", \"2026-02-01\", \"c@x.be\")]\nlast = {}\nfor cle, d, email in sorted(rows, key=lambda r: r[___]):\n    last[cle] = email\nprint(last)",
     "want": "{'C1': 'a@x.be', 'C2': 'c@x.be'}",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "1",
      "0",
      "2"
     ],
     "answer": 0,
     "explain": "Trié par date (index 1), la dernière écrase les précédentes. C'est ROW_NUMBER() OVER (PARTITION BY cle ORDER BY d DESC) = 1."
    },
    {
     "id": "lkc03c",
     "lv": 3,
     "title": "Compter les doublons",
     "quiz": true,
     "base": "Lignes reçues moins clés distinctes = nombre de doublons.",
     "code": "ids = [\"A\", \"B\", \"A\", \"C\", \"A\"]\nprint(len(ids) ___ len(set(ids)))",
     "want": "2",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "-",
      "+",
      "*"
     ],
     "answer": 0,
     "explain": "5 lignes, 3 clés : 2 doublons. Un indicateur d'unicité à suivre à chaque lot."
    },
    {
     "id": "lkc04a",
     "lv": 4,
     "title": "Filtrer une liste",
     "quiz": true,
     "base": "Une compréhension avec if garde les lignes qui respectent la condition : c'est filter() / WHERE.",
     "code": "primes = [800, 1500, 2000, 300]\nprint([p for p in primes if p ___ 1000])",
     "want": "[1500, 2000]",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      ">",
      "<",
      "=="
     ],
     "answer": 0,
     "explain": "Comme df.filter(df.prime > 1000)."
    },
    {
     "id": "lkc04b",
     "lv": 4,
     "title": "Filtrer des dictionnaires",
     "quiz": true,
     "base": "On peut filtrer sur un champ de chaque ligne.",
     "code": "rows = [{\"id\": 1, \"statut\": \"ACTIF\"}, {\"id\": 2, \"statut\": \"RESILIE\"}]\nprint([r[\"id\"] for r in rows if r[\"statut\"] ___ \"ACTIF\"])",
     "want": "[1]",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "==",
      "!=",
      "<"
     ],
     "answer": 0,
     "explain": "Seules les polices actives passent. Comme WHERE statut = 'ACTIF'."
    },
    {
     "id": "lkc04c",
     "lv": 4,
     "title": "Deux conditions",
     "quiz": true,
     "base": "and impose les deux conditions.",
     "code": "rows = [(\"BE\", 500), (\"BE\", 1500), (\"NL\", 2000)]\nprint([m for p, m in rows if p == \"BE\" ___ m > 1000])",
     "want": "[1500]",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "and",
      "or",
      "not"
     ],
     "answer": 0,
     "explain": "BE et plus de 1000 : une seule ligne. Avec or, tu aurais aussi les autres."
    },
    {
     "id": "lkc05a",
     "lv": 5,
     "title": "Somme par groupe",
     "quiz": true,
     "base": "On cumule dans un dictionnaire : une entrée par groupe. C'est groupBy().agg(sum).",
     "code": "rows = [(\"auto\", 100), (\"vie\", 300), (\"auto\", 50)]\ntot = {}\nfor produit, prime in rows:\n    tot[produit] = tot.get(produit, 0) ___ prime\nprint(tot)",
     "want": "{'auto': 150, 'vie': 300}",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "+",
      "-",
      "*"
     ],
     "answer": 0,
     "explain": "get(produit, 0) démarre à 0 pour un nouveau groupe. SUM(prime) GROUP BY produit."
    },
    {
     "id": "lkc05b",
     "lv": 5,
     "title": "Compter par groupe",
     "quiz": true,
     "base": "Même geste, en ajoutant 1 à chaque ligne : COUNT(*) par groupe.",
     "code": "pays = [\"BE\", \"NL\", \"BE\", \"BE\"]\nn = {}\nfor p in pays:\n    n[p] = n.get(p, 0) + ___\nprint(n)",
     "want": "{'BE': 3, 'NL': 1}",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "1",
      "p",
      "0"
     ],
     "answer": 0,
     "explain": "On compte une unité par ligne."
    },
    {
     "id": "lkc05c",
     "lv": 5,
     "title": "Le total de contrôle",
     "quiz": true,
     "base": "Un total de contrôle compare la somme d'un montant entre deux couches.",
     "code": "bronze = [100, 250, 50]\ngold = {\"total\": 400}\nprint(___(bronze) == gold[\"total\"])",
     "want": "True",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "sum",
      "len",
      "max"
     ],
     "answer": 0,
     "explain": "Somme bronze = total gold : rien n'a été perdu en route."
    },
    {
     "id": "lkc06a",
     "lv": 6,
     "title": "Les absents de la cible",
     "quiz": true,
     "base": "Différence d'ensembles : les clés de la source absentes de la cible. C'est le left_anti.",
     "code": "src = {\"A\", \"B\", \"C\"}\ncible = {\"A\", \"C\"}\nprint(src ___ cible)",
     "want": "{'B'}",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "-",
      "&",
      "|"
     ],
     "answer": 0,
     "explain": "src - cible = ce qui manque dans la cible."
    },
    {
     "id": "lkc06b",
     "lv": 6,
     "title": "Les communs",
     "quiz": true,
     "base": "L'intersection donne les clés présentes des deux côtés : la jointure inner.",
     "code": "src = {\"A\", \"B\", \"C\"}\ncible = {\"B\", \"C\", \"D\"}\nprint(sorted(src ___ cible))",
     "want": "['B', 'C']",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "&",
      "-",
      "|"
     ],
     "answer": 0,
     "explain": "& = intersection. Ensuite, on compare les valeurs de ces clés."
    },
    {
     "id": "lkc06c",
     "lv": 6,
     "title": "Les écarts de montant",
     "quiz": true,
     "base": "Pour les clés communes, on compare les montants.",
     "code": "src = {\"A\": 100, \"B\": 200}\ncible = {\"A\": 100, \"B\": 210}\nprint([k for k in src if src[k] ___ cible[k]])",
     "want": "['B']",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "!=",
      "==",
      ">"
     ],
     "answer": 0,
     "explain": "B diffère de 10 : un écart à expliquer dans le rapport de réconciliation."
    },
    {
     "id": "lkc07a",
     "lv": 7,
     "title": "Mettre à jour ou insérer",
     "quiz": true,
     "base": "Un upsert met à jour la clé existante et ajoute la nouvelle : avec un dictionnaire, une seule affectation.",
     "code": "cible = {\"C1\": \"Bruxelles\", \"C2\": \"Liège\"}\nmaj = {\"C2\": \"Namur\", \"C3\": \"Wavre\"}\nfor k, v in maj.items():\n    cible[k] = ___\nprint(cible)",
     "want": "{'C1': 'Bruxelles', 'C2': 'Namur', 'C3': 'Wavre'}",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "v",
      "k",
      "cible[k]"
     ],
     "answer": 0,
     "explain": "C2 mis à jour, C3 inséré : WHEN MATCHED UPDATE, WHEN NOT MATCHED INSERT."
    },
    {
     "id": "lkc07b",
     "lv": 7,
     "title": "Compter mises à jour et insertions",
     "quiz": true,
     "base": "Un MERGE rapporte combien de lignes il a mises à jour et insérées.",
     "code": "cible = {\"C1\": 1, \"C2\": 2}\nmaj = {\"C1\": 4, \"C2\": 5, \"C3\": 6}\nupd = sum(1 for k in maj if k ___ cible)\nprint(upd, len(maj) - upd)",
     "want": "2 1",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "in",
      "not in",
      "=="
     ],
     "answer": 0,
     "explain": "C1 et C2 existent (2 mises à jour), C3 est nouveau (1 insertion). Les métriques d'un MERGE."
    },
    {
     "id": "lkc07c",
     "lv": 7,
     "title": "Supprimer ce qui a disparu",
     "quiz": true,
     "base": "Un MERGE peut aussi supprimer les clés marquées comme supprimées à la source.",
     "code": "cible = {\"C1\": 1, \"C2\": 2, \"C3\": 3}\nsupprimes = [\"C2\"]\nfor k in supprimes:\n    cible.___(k, None)\nprint(cible)",
     "want": "{'C1': 1, 'C3': 3}",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "pop",
      "get",
      "setdefault"
     ],
     "answer": 0,
     "explain": "pop retire la clé. WHEN MATCHED AND source.deleted THEN DELETE."
    },
    {
     "id": "lkc08a",
     "lv": 8,
     "title": "Une version par écriture",
     "quiz": true,
     "base": "On simule l'historique : chaque écriture ajoute une version à la liste.",
     "code": "versions = []\nversions.append([\"A\"])\nversions.append([\"A\", \"B\"])\nprint(len(versions) ___ 1)",
     "want": "1",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "-",
      "+",
      "*"
     ],
     "answer": 0,
     "explain": "2 écritures : versions 0 et 1. La dernière version est len - 1."
    },
    {
     "id": "lkc08b",
     "lv": 8,
     "title": "Relire une ancienne version",
     "quiz": true,
     "base": "VERSION AS OF n revient à prendre l'état numéro n.",
     "code": "versions = [[\"A\"], [\"A\", \"B\"], [\"A\", \"B\", \"C\"]]\nprint(versions[___])",
     "want": "['A', 'B']",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "1",
      "2",
      "-1"
     ],
     "answer": 0,
     "explain": "versions[1] = la table telle qu'elle était à la version 1."
    },
    {
     "id": "lkc08c",
     "lv": 8,
     "title": "Ce qui a changé entre deux versions",
     "quiz": true,
     "base": "La différence entre deux versions montre les lignes ajoutées.",
     "code": "v1 = {\"A\", \"B\"}\nv2 = {\"A\", \"B\", \"C\"}\nprint(v2 ___ v1)",
     "want": "{'C'}",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "-",
      "&",
      "|"
     ],
     "answer": 0,
     "explain": "v2 - v1 = lignes ajoutées. C'est l'idée du Change Data Feed."
    },
    {
     "id": "lkc09a",
     "lv": 9,
     "title": "Une règle de qualité",
     "quiz": true,
     "base": "Une expectation est une condition par ligne. On compte les lignes qui la respectent.",
     "code": "emails = [\"a@x.be\", \"\", \"c@x.be\"]\nok = [e for e in emails if e ___ \"\"]\nprint(len(ok))",
     "want": "2",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "!=",
      "==",
      "<"
     ],
     "answer": 0,
     "explain": "2 lignes valides sur 3 : taux de complétude 67 %."
    },
    {
     "id": "lkc09b",
     "lv": 9,
     "title": "DROP ROW",
     "quiz": true,
     "base": "Avec DROP ROW, les lignes invalides sont écartées et comptées.",
     "code": "primes = [100, -5, 300, -1]\ngardees = [p for p in primes if p >= 0]\nprint(len(gardees), len(primes) ___ len(gardees))",
     "want": "2 2",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "-",
      "+",
      "*"
     ],
     "answer": 0,
     "explain": "2 gardées, 2 écartées. Le compteur d'écartées, c'est la métrique du pipeline."
    },
    {
     "id": "lkc09c",
     "lv": 9,
     "title": "FAIL UPDATE",
     "quiz": true,
     "base": "Avec FAIL UPDATE, une seule ligne invalide arrête tout : on lève une erreur.",
     "code": "ids = [\"P1\", \"\", \"P3\"]\nif ___(i == \"\" for i in ids):\n    print(\"STOP\")\nelse:\n    print(\"OK\")",
     "want": "STOP",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "any",
      "all",
      "len"
     ],
     "answer": 0,
     "explain": "any = au moins une. Un identifiant vide arrête le chargement."
    },
    {
     "id": "lkc10a",
     "lv": 10,
     "title": "Relire une version",
     "quiz": true,
     "base": "Syntaxe Delta pour relire une version passée.",
     "code": "SELECT * FROM prod.silver.clients ___ 42",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "VERSION AS OF",
      "LIMIT",
      "WHERE version ="
     ],
     "answer": 0,
     "explain": "VERSION AS OF 42 relit la table telle qu'elle était à la version 42."
    },
    {
     "id": "lkc10b",
     "lv": 10,
     "title": "Ajouter une contrainte",
     "quiz": true,
     "base": "Syntaxe d'une contrainte CHECK sur une table Delta.",
     "code": "ALTER TABLE prod.silver.polices ADD CONSTRAINT prime_pos ___ (prime >= 0)",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "CHECK",
      "EXPECT",
      "WHERE"
     ],
     "answer": 0,
     "explain": "CHECK pour une contrainte de table. EXPECT, c'est dans les pipelines déclaratifs."
    },
    {
     "id": "lkc10c",
     "lv": 10,
     "title": "Une expectation qui écarte",
     "quiz": true,
     "base": "Syntaxe SQL d'une expectation de pipeline qui écarte les lignes fautives.",
     "code": "CONSTRAINT email_ok EXPECT (email IS NOT NULL) ON VIOLATION ___",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "DROP ROW",
      "FAIL UPDATE",
      "DELETE"
     ],
     "answer": 0,
     "explain": "DROP ROW écarte la ligne. FAIL UPDATE arrêterait tout le pipeline."
    }
   ],
   "exam": {
    "kind": "quiz",
    "items": [
     {
      "code": "ligne = \"P9|vie|420\"\nprint(ligne.split(___)[1])",
      "want": "vie",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "\"|\"",
       "\";\"",
       "\",\""
      ],
      "answer": 0
     },
     {
      "code": "m = \"12,5\"\nprint(float(m.___(\",\", \".\")) + 1)",
      "want": "13.5",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "replace",
       "strip",
       "split"
      ],
      "answer": 0
     },
     {
      "code": "ids = [\"X\", \"Y\", \"X\"]\nprint(len(___(ids)))",
      "want": "2",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "set",
       "list",
       "sorted"
      ],
      "answer": 0
     },
     {
      "code": "rows = [(\"BE\", 10), (\"FR\", 20), (\"BE\", 5)]\nprint(sum(m for p, m in rows if p ___ \"BE\"))",
      "want": "15",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "==",
       "!=",
       ">"
      ],
      "answer": 0
     },
     {
      "code": "n = {}\nfor p in [\"vie\", \"auto\", \"vie\"]:\n    n[p] = n.get(p, ___) + 1\nprint(n)",
      "want": "{'vie': 2, 'auto': 1}",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "0",
       "1",
       "p"
      ],
      "answer": 0
     },
     {
      "code": "a = {\"1\", \"2\", \"3\"}\nb = {\"2\"}\nprint(sorted(a ___ b))",
      "want": "['1', '3']",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "-",
       "&",
       "|"
      ],
      "answer": 0
     },
     {
      "code": "cible = {\"K1\": 10}\ncible.update({\"K1\": 11, \"K2\": 5})\nprint(cible[___])",
      "want": "11",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "\"K1\"",
       "\"K2\"",
       "0"
      ],
      "answer": 0
     },
     {
      "code": "versions = [[1], [1, 2], [1, 2, 3]]\nprint(len(versions[___]))",
      "want": "3",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "-1",
       "0",
       "1"
      ],
      "answer": 0
     },
     {
      "code": "ok = [x for x in [5, 0, -2, 7] if x ___ 0]\nprint(ok)",
      "want": "[5, 7]",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       ">",
       ">=",
       "<"
      ],
      "answer": 0
     },
     {
      "code": "ids = [\"A\", \"\", \"C\"]\nprint(___(i != \"\" for i in ids))",
      "want": "False",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "all",
       "any",
       "len"
      ],
      "answer": 0
     },
     {
      "code": "DESCRIBE ___ prod.gold.kpi",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "HISTORY",
       "VERSION",
       "DETAIL AS OF"
      ],
      "answer": 0
     },
     {
      "code": "MERGE INTO cible USING maj ON cible.id = maj.id WHEN MATCHED THEN UPDATE SET * WHEN NOT MATCHED THEN ___ *",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "INSERT",
       "DELETE",
       "UPDATE"
      ],
      "answer": 0
     }
    ],
    "pass": 10
   }
  },
  {
   "n": 3,
   "key": "vlk3",
   "name": "Master",
   "verb": "Construire un pipeline",
   "kanji": "上",
   "color": "--accent",
   "levels": [
    "Bronze : ingérer",
    "Silver : typer",
    "Silver : dédoublonner",
    "Silver : conformer",
    "Gold : agréger",
    "Qualité : expectations",
    "MERGE : upsert",
    "Historique et SCD2",
    "Réconciliation",
    "Pipeline complet"
   ],
   "runner": "py",
   "intro": "Tu écris un pipeline medallion complet : bronze, silver, gold, expectations, MERGE, SCD2, réconciliation et rapport de run. Tests exécutés avec le vrai Python sur ton téléphone. Examen : 3 scripts, sans indice.",
   "lessons": [
    {
     "id": "lkw01a",
     "lv": 1,
     "title": "Lire un CSV brut",
     "base": "Une ligne CSV devient un dictionnaire : on découpe et on associe chaque valeur à son en-tête.",
     "task": "Écris bronze(lignes) : la 1re ligne est l'en-tête (séparateur ;), renvoie une liste de dictionnaires (valeurs en texte).",
     "starter": "def bronze(lignes):\n    # à toi\n    pass",
     "tests": "assert bronze(['id;nom', '1;Ana', '2;Bob']) == [{'id': '1', 'nom': 'Ana'}, {'id': '2', 'nom': 'Bob'}]\nassert bronze(['a']) == []",
     "hint": "tete = lignes[0].split(';'), puis dict(zip(tete, ligne.split(';'))) pour chaque autre ligne."
    },
    {
     "id": "lkw01b",
     "lv": 1,
     "title": "Tracer la source",
     "base": "Chaque ligne bronze garde son fichier d'origine.",
     "task": "Écris trace(rows, fichier) : renvoie de NOUVEAUX dictionnaires avec en plus la clé '_source' = fichier.",
     "starter": "def trace(rows, fichier):\n    # à toi\n    pass",
     "tests": "src = [{'id': 1}]\nassert trace(src, 'f.csv') == [{'id': 1, '_source': 'f.csv'}]\nassert src == [{'id': 1}]",
     "hint": "{**r, '_source': fichier} copie r et ajoute la clé, sans modifier l'original."
    },
    {
     "id": "lkw01c",
     "lv": 1,
     "title": "Ignorer les lignes vides",
     "base": "Les fichiers bruts contiennent souvent des lignes vides en fin de fichier.",
     "task": "Écris non_vides(lignes) : renvoie les lignes qui ne sont pas vides une fois les espaces retirés.",
     "starter": "def non_vides(lignes):\n    # à toi\n    pass",
     "tests": "assert non_vides(['a', '', '  ', 'b']) == ['a', 'b']",
     "hint": "if l.strip() est faux pour une ligne vide."
    },
    {
     "id": "lkw02a",
     "lv": 2,
     "title": "Typer un montant",
     "base": "En silver, le texte devient nombre. Une valeur non convertible devient None, pour être mesurée.",
     "task": "Écris montant(x) : renvoie float(x) (la virgule belge est acceptée : '12,5' → 12.5), ou None si impossible.",
     "starter": "def montant(x):\n    # à toi\n    pass",
     "tests": "assert montant('12,5') == 12.5\nassert montant('100') == 100.0\nassert montant('abc') is None\nassert montant('') is None",
     "hint": "try: float(x.replace(',', '.')) except ValueError: return None."
    },
    {
     "id": "lkw02b",
     "lv": 2,
     "title": "Typer une date",
     "base": "Les dates arrivent en JJ/MM/AAAA : on les convertit au format ISO AAAA-MM-JJ.",
     "task": "Écris date_iso(d) : '05/12/2026' → '2026-12-05'. Renvoie None si le format n'a pas 3 parties.",
     "starter": "def date_iso(d):\n    # à toi\n    pass",
     "tests": "assert date_iso('05/12/2026') == '2026-12-05'\nassert date_iso('2026') is None",
     "hint": "p = d.split('/'), puis f'{a}-{m}-{j}'."
    },
    {
     "id": "lkw02c",
     "lv": 2,
     "title": "Typer une ligne",
     "base": "On applique les conversions à toute une ligne.",
     "task": "Écris silver_row(r) : renvoie {'id': int(r['id']), 'prime': float(r['prime'])}.",
     "starter": "def silver_row(r):\n    # à toi\n    pass",
     "tests": "assert silver_row({'id': '7', 'prime': '99.5', 'x': 'y'}) == {'id': 7, 'prime': 99.5}",
     "hint": "Un dictionnaire avec int(...) et float(...)."
    },
    {
     "id": "lkw03a",
     "lv": 3,
     "title": "Clés en double",
     "base": "Avant de dédoublonner, on mesure : quelles clés apparaissent plusieurs fois ?",
     "task": "Écris cles_doublons(rows, cle) : renvoie la liste triée des valeurs de cle présentes plus d'une fois.",
     "starter": "def cles_doublons(rows, cle):\n    # à toi\n    pass",
     "tests": "rows = [{'id': 1}, {'id': 2}, {'id': 1}, {'id': 3}, {'id': 2}]\nassert cles_doublons(rows, 'id') == [1, 2]\nassert cles_doublons([{'id': 1}], 'id') == []",
     "hint": "Compte avec un dictionnaire, puis garde les clés dont le compte est > 1."
    },
    {
     "id": "lkw03b",
     "lv": 3,
     "title": "Garder la plus récente",
     "base": "Dédoublonner = garder une ligne par clé, la plus récente (ROW_NUMBER() ... = 1).",
     "task": "Écris derniere(rows) : rows ont 'id' et 'maj' (date ISO). Renvoie une ligne par id, la plus récente, triée par id.",
     "starter": "def derniere(rows):\n    # à toi\n    pass",
     "tests": "rows = [{'id': 2, 'maj': '2026-01-01', 'v': 'a'}, {'id': 1, 'maj': '2026-02-01', 'v': 'b'}, {'id': 2, 'maj': '2026-03-01', 'v': 'c'}]\nassert derniere(rows) == [{'id': 1, 'maj': '2026-02-01', 'v': 'b'}, {'id': 2, 'maj': '2026-03-01', 'v': 'c'}]",
     "hint": "Trie par 'maj', écrase dans un dictionnaire par 'id', puis renvoie trié par id."
    },
    {
     "id": "lkw03c",
     "lv": 3,
     "title": "Dédoublonner avec pandas",
     "base": "En pandas (proche de PySpark), sort_values puis drop_duplicates(keep='last') garde la plus récente.",
     "task": "Écris dedup(df) : garde une ligne par 'id', la plus récente selon 'maj', triée par 'id', index remis à zéro.",
     "starter": "import pandas as pd\n\ndef dedup(df):\n    # à toi\n    return df",
     "tests": "import pandas as pd\ndf = pd.DataFrame({'id': [1, 1, 2], 'maj': ['2026-01-01', '2026-05-01', '2026-02-01'], 'v': ['a', 'b', 'c']})\nr = dedup(df)\nassert r['v'].tolist() == ['b', 'c']\nassert r.index.tolist() == [0, 1]",
     "hint": "df.sort_values('maj').drop_duplicates('id', keep='last').sort_values('id').reset_index(drop=True)",
     "pkgs": [
      "pandas"
     ]
    },
    {
     "id": "lkw04a",
     "lv": 4,
     "title": "Table de correspondance",
     "base": "Conformer, c'est traduire les codes source vers les codes cible avec une table de mapping.",
     "task": "Écris conforme(code, mapping) : renvoie mapping[code] ou 'INCONNU' si le code n'est pas prévu.",
     "starter": "def conforme(code, mapping):\n    # à toi\n    pass",
     "tests": "m = {'A': 'ACTIVE', 'R': 'CANCELLED'}\nassert conforme('A', m) == 'ACTIVE'\nassert conforme('S', m) == 'INCONNU'",
     "hint": "mapping.get(code, 'INCONNU')."
    },
    {
     "id": "lkw04b",
     "lv": 4,
     "title": "Codes non prévus",
     "base": "Mesurer les codes source absents du mapping, avant qu'ils deviennent des INCONNU.",
     "task": "Écris non_mappes(codes, mapping) : liste triée des codes distincts absents du mapping.",
     "starter": "def non_mappes(codes, mapping):\n    # à toi\n    pass",
     "tests": "assert non_mappes(['A', 'S', 'X', 'S'], {'A': 1}) == ['S', 'X']",
     "hint": "set(codes) - set(mapping), puis sorted."
    },
    {
     "id": "lkw04c",
     "lv": 4,
     "title": "Harmoniser un email",
     "base": "Emails : sans espaces, en minuscules, vides remplacés par None.",
     "task": "Écris email_propre(e) : strip + lower, None si vide ou None.",
     "starter": "def email_propre(e):\n    # à toi\n    pass",
     "tests": "assert email_propre('  Ana@X.BE ') == 'ana@x.be'\nassert email_propre('') is None\nassert email_propre(None) is None",
     "hint": "(e or '').strip().lower(), puis e or None."
    },
    {
     "id": "lkw05a",
     "lv": 5,
     "title": "Somme par groupe",
     "base": "La couche gold agrège : une ligne par groupe.",
     "task": "Écris total_par(rows, cle, val) : dictionnaire {groupe: somme de val}.",
     "starter": "def total_par(rows, cle, val):\n    # à toi\n    pass",
     "tests": "rows = [{'p': 'vie', 'm': 10}, {'p': 'auto', 'm': 5}, {'p': 'vie', 'm': 1}]\nassert total_par(rows, 'p', 'm') == {'vie': 11, 'auto': 5}",
     "hint": "t[r[cle]] = t.get(r[cle], 0) + r[val]."
    },
    {
     "id": "lkw05b",
     "lv": 5,
     "title": "Par mois",
     "base": "Un indicateur mensuel regroupe sur les 7 premiers caractères d'une date ISO (AAAA-MM).",
     "task": "Écris par_mois(rows) : rows ont 'd' (date ISO) et 'm'. Renvoie {'AAAA-MM': somme}.",
     "starter": "def par_mois(rows):\n    # à toi\n    pass",
     "tests": "rows = [{'d': '2026-11-03', 'm': 5}, {'d': '2026-12-01', 'm': 7}, {'d': '2026-12-20', 'm': 1}]\nassert par_mois(rows) == {'2026-11': 5, '2026-12': 8}",
     "hint": "La clé est r['d'][:7]."
    },
    {
     "id": "lkw05c",
     "lv": 5,
     "title": "Agréger avec pandas",
     "base": "groupby().sum() en pandas, c'est groupBy().agg(sum) en PySpark.",
     "task": "Écris gold(df) : renvoie un dictionnaire {produit: somme de prime}.",
     "starter": "import pandas as pd\n\ndef gold(df):\n    # à toi\n    pass",
     "tests": "import pandas as pd\ndf = pd.DataFrame({'produit': ['vie', 'auto', 'vie'], 'prime': [100, 50, 25]})\nassert gold(df) == {'auto': 50, 'vie': 125}",
     "hint": "df.groupby('produit')['prime'].sum().to_dict()",
     "pkgs": [
      "pandas"
     ]
    },
    {
     "id": "lkw06a",
     "lv": 6,
     "title": "Mesurer une règle",
     "base": "Une expectation sans politique mesure seulement : on compte les lignes en échec.",
     "task": "Écris mesure(rows, regle) : regle est une fonction ligne → bool. Renvoie {'ok': n, 'ko': n}.",
     "starter": "def mesure(rows, regle):\n    # à toi\n    pass",
     "tests": "assert mesure([1, -1, 2], lambda x: x > 0) == {'ok': 2, 'ko': 1}",
     "hint": "Compte les True, puis ko = total - ok."
    },
    {
     "id": "lkw06b",
     "lv": 6,
     "title": "Écarter les lignes (DROP ROW)",
     "base": "DROP ROW : on garde les lignes valides et on compte les écartées.",
     "task": "Écris drop_row(rows, regle) : renvoie (lignes valides, nombre écartées).",
     "starter": "def drop_row(rows, regle):\n    # à toi\n    pass",
     "tests": "assert drop_row([{'e': 'a'}, {'e': ''}], lambda r: r['e'] != '') == ([{'e': 'a'}], 1)",
     "hint": "Une compréhension avec if regle(r), puis la différence de tailles."
    },
    {
     "id": "lkw06c",
     "lv": 6,
     "title": "Arrêter le chargement (FAIL UPDATE)",
     "base": "FAIL UPDATE : une seule ligne invalide et on lève une erreur.",
     "task": "Écris fail_update(rows, regle) : lève ValueError si une ligne viole la règle, sinon renvoie rows.",
     "starter": "def fail_update(rows, regle):\n    # à toi\n    return rows",
     "tests": "assert fail_update([1, 2], lambda x: x > 0) == [1, 2]\ntry:\n    fail_update([1, -2], lambda x: x > 0)\n    raise AssertionError('pas arrêté')\nexcept ValueError:\n    pass",
     "hint": "if not all(regle(r) for r in rows): raise ValueError(...)."
    },
    {
     "id": "lkw07a",
     "lv": 7,
     "title": "Upsert simple",
     "base": "MERGE : met à jour les clés existantes, insère les nouvelles.",
     "task": "Écris merge(cible, source) : deux dictionnaires {id: valeur}. Renvoie un NOUVEAU dictionnaire fusionné (source gagne).",
     "starter": "def merge(cible, source):\n    # à toi\n    pass",
     "tests": "c = {1: 'a', 2: 'b'}\nassert merge(c, {2: 'B', 3: 'C'}) == {1: 'a', 2: 'B', 3: 'C'}\nassert c == {1: 'a', 2: 'b'}",
     "hint": "dict(cible) copie, puis update(source)."
    },
    {
     "id": "lkw07b",
     "lv": 7,
     "title": "Métriques du MERGE",
     "base": "Un MERGE rapporte ce qu'il a fait : mises à jour, insertions, lignes inchangées.",
     "task": "Écris stats_merge(cible, source) : renvoie {'maj': n, 'ins': n, 'idem': n} (idem = clé existante avec la même valeur).",
     "starter": "def stats_merge(cible, source):\n    # à toi\n    pass",
     "tests": "assert stats_merge({1: 'a', 2: 'b'}, {1: 'a', 2: 'X', 3: 'c'}) == {'maj': 1, 'ins': 1, 'idem': 1}",
     "hint": "Trois cas : clé absente, même valeur, valeur différente."
    },
    {
     "id": "lkw07c",
     "lv": 7,
     "title": "MERGE avec suppressions",
     "base": "La source signale les suppressions avec un drapeau : on retire ces clés.",
     "task": "Écris merge_del(cible, source) : source = {id: (valeur, supprime)}. Renvoie le nouveau dictionnaire.",
     "starter": "def merge_del(cible, source):\n    # à toi\n    pass",
     "tests": "assert merge_del({1: 'a', 2: 'b'}, {2: ('b', True), 3: ('c', False)}) == {1: 'a', 3: 'c'}",
     "hint": "Si sup : out.pop(k, None), sinon out[k] = v."
    },
    {
     "id": "lkw08a",
     "lv": 8,
     "title": "Une version par écriture",
     "base": "Comme Delta, on garde chaque état : une écriture ajoute une version.",
     "task": "Écris ecrire(versions, etat) : renvoie une NOUVELLE liste avec etat ajouté, et le numéro de version créé.",
     "starter": "def ecrire(versions, etat):\n    # à toi\n    pass",
     "tests": "v = [['a']]\nv2, n = ecrire(v, ['a', 'b'])\nassert n == 1 and v2 == [['a'], ['a', 'b']] and v == [['a']]",
     "hint": "versions + [etat] crée une nouvelle liste. Le numéro est len - 1."
    },
    {
     "id": "lkw08b",
     "lv": 8,
     "title": "Diff entre versions",
     "base": "Comparer deux versions : ajoutés et retirés (l'idée du Change Data Feed).",
     "task": "Écris diff(v_old, v_new) : listes d'ids. Renvoie {'ajoutes': [...], 'retires': [...]} triés.",
     "starter": "def diff(v_old, v_new):\n    # à toi\n    pass",
     "tests": "assert diff([1, 2, 3], [2, 3, 4, 5]) == {'ajoutes': [4, 5], 'retires': [1]}",
     "hint": "b - a pour les ajoutés, a - b pour les retirés."
    },
    {
     "id": "lkw08c",
     "lv": 8,
     "title": "SCD de type 2",
     "base": "SCD2 : on ne remplace pas une adresse, on ferme l'ancienne ligne (fin = date) et on en ouvre une nouvelle (fin = None).",
     "task": "Écris scd2(hist, id, valeur, d) : hist = liste de {'id','v','debut','fin'}. Si la ligne ouverte de id a une autre valeur, ferme-la à d et ajoute la nouvelle. Renvoie hist modifié.",
     "starter": "def scd2(hist, id, valeur, d):\n    # à toi\n    return hist",
     "tests": "h = [{'id': 1, 'v': 'Liège', 'debut': '2020-01-01', 'fin': None}]\nh = scd2(h, 1, 'Namur', '2026-12-01')\nassert h == [{'id': 1, 'v': 'Liège', 'debut': '2020-01-01', 'fin': '2026-12-01'}, {'id': 1, 'v': 'Namur', 'debut': '2026-12-01', 'fin': None}]\nassert len(scd2(h, 1, 'Namur', '2026-12-02')) == 2",
     "hint": "Trouve la ligne ouverte (fin None). Même valeur : rien. Sinon, ferme-la et ajoute la nouvelle."
    },
    {
     "id": "lkw09a",
     "lv": 9,
     "title": "Compter de bout en bout",
     "base": "Réconciliation par comptage : bronze, silver et gold doivent s'expliquer.",
     "task": "Écris compte(bronze, rejets, silver) : renvoie True si len(bronze) == len(rejets) + len(silver).",
     "starter": "def compte(bronze, rejets, silver):\n    # à toi\n    pass",
     "tests": "assert compte([1, 2, 3], [1], [2, 3]) is True\nassert compte([1, 2, 3], [], [2, 3]) is False",
     "hint": "Chaque ligne reçue est soit gardée, soit rejetée, jamais perdue."
    },
    {
     "id": "lkw09b",
     "lv": 9,
     "title": "Totaux de contrôle",
     "base": "Comparer la somme d'un montant entre deux couches, avec une tolérance d'arrondi.",
     "task": "Écris totaux_ok(a, b, tol=0.01) : True si abs(sum(a) - sum(b)) <= tol.",
     "starter": "def totaux_ok(a, b, tol=0.01):\n    # à toi\n    pass",
     "tests": "assert totaux_ok([0.1, 0.2], [0.3]) is True\nassert totaux_ok([10], [10.5]) is False",
     "hint": "0.1 + 0.2 ne vaut pas exactement 0.3 en informatique : d'où la tolérance."
    },
    {
     "id": "lkw09c",
     "lv": 9,
     "title": "Rapport de réconciliation",
     "base": "Le rapport classique : manquants, en trop, écarts de valeur.",
     "task": "Écris reco(src, cible) : deux dictionnaires {id: montant}. Renvoie {'manquants', 'en_trop', 'ecarts'} (listes triées d'ids).",
     "starter": "def reco(src, cible):\n    # à toi\n    pass",
     "tests": "assert reco({1: 10, 2: 20, 3: 30}, {2: 20, 3: 31, 4: 40}) == {'manquants': [1], 'en_trop': [4], 'ecarts': [3]}",
     "hint": "Trois ensembles : src - cible, cible - src, et les communs dont la valeur diffère."
    },
    {
     "id": "lkw10a",
     "lv": 10,
     "title": "Pipeline bronze → silver",
     "base": "On enchaîne : découper, typer, écarter les lignes invalides.",
     "task": "Écris to_silver(lignes) : en-tête 'id;prime'. Renvoie (lignes valides {'id': int, 'prime': float}, nombre rejetées). Rejet si la prime n'est pas un nombre ou est négative.",
     "starter": "def to_silver(lignes):\n    # à toi\n    pass",
     "tests": "assert to_silver(['id;prime', '1;10', '2;abc', '3;-5', '4;2,5']) == ([{'id': 1, 'prime': 10.0}, {'id': 4, 'prime': 2.5}], 2)",
     "hint": "Boucle sur lignes[1:], try/except pour le float, puis un test v < 0."
    },
    {
     "id": "lkw10b",
     "lv": 10,
     "title": "Pipeline silver → gold",
     "base": "Gold : un indicateur prêt à lire.",
     "task": "Écris to_gold(silver) : silver = liste de {'produit', 'prime'}. Renvoie une liste [{'produit', 'total', 'n'}] triée par produit.",
     "starter": "def to_gold(silver):\n    # à toi\n    pass",
     "tests": "s = [{'produit': 'vie', 'prime': 10}, {'produit': 'auto', 'prime': 5}, {'produit': 'vie', 'prime': 2}]\nassert to_gold(s) == [{'produit': 'auto', 'total': 5, 'n': 1}, {'produit': 'vie', 'total': 12, 'n': 2}]",
     "hint": "setdefault crée le groupe la première fois, puis on cumule total et n."
    },
    {
     "id": "lkw10c",
     "lv": 10,
     "title": "Le rapport de run",
     "base": "Un pipeline sérieux publie son rapport : lu, rejeté, écrit, taux de rejet.",
     "task": "Écris rapport(lu, rejete) : renvoie {'lu': lu, 'rejete': rejete, 'ecrit': lu - rejete, 'taux_rejet': arrondi à 1 décimale en %} (0 si lu = 0).",
     "starter": "def rapport(lu, rejete):\n    # à toi\n    pass",
     "tests": "assert rapport(200, 3) == {'lu': 200, 'rejete': 3, 'ecrit': 197, 'taux_rejet': 1.5}\nassert rapport(0, 0)['taux_rejet'] == 0",
     "hint": "round(rejete / lu * 100, 1) if lu else 0."
    }
   ],
   "exam": {
    "kind": "write",
    "items": [
     {
      "id": "lkx1",
      "title": "Ingestion contrôlée",
      "task": "Écris ingere(lignes) : en-tête 'id;email'. Renvoie (lignes {'id': int, 'email': minuscule sans espaces}, rejets) en écartant les emails vides et les id en double (garder la première).",
      "starter": "def ingere(lignes):\n    # à toi\n    pass",
      "tests": "assert ingere(['id;email', '1; A@X.BE', '2;', '1;b@x.be', '3;c@x.be']) == ([{'id': 1, 'email': 'a@x.be'}, {'id': 3, 'email': 'c@x.be'}], 2)"
     },
     {
      "id": "lkx2",
      "title": "MERGE avec métriques",
      "task": "Écris merge_run(cible, source) : dictionnaires {id: valeur}. Renvoie (nouvelle cible, {'maj': n, 'ins': n}) sans modifier cible. Une clé à la même valeur ne compte pas comme mise à jour.",
      "starter": "def merge_run(cible, source):\n    # à toi\n    pass",
      "tests": "c = {1: 'a', 2: 'b'}\nout, m = merge_run(c, {1: 'a', 2: 'B', 3: 'c'})\nassert out == {1: 'a', 2: 'B', 3: 'c'} and m == {'maj': 1, 'ins': 1} and c == {1: 'a', 2: 'b'}"
     },
     {
      "id": "lkx3",
      "title": "Réconciliation bronze / gold",
      "task": "Écris controle(bronze, gold) : bronze = liste de {'produit', 'prime'}, gold = {produit: total}. Renvoie la liste triée des produits dont le total diffère (tolérance 0.01), y compris ceux absents d'un côté.",
      "starter": "def controle(bronze, gold):\n    # à toi\n    pass",
      "tests": "b = [{'produit': 'vie', 'prime': 10}, {'produit': 'auto', 'prime': 5}, {'produit': 'sante', 'prime': 1}]\nassert controle(b, {'vie': 10, 'auto': 6, 'moto': 2}) == ['auto', 'moto', 'sante']"
     }
    ],
    "pass": 3
   }
  }
 ]
};
