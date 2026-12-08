# Génère data/cursus-lake.js : la Voie Lakehouse (Databricks, Delta Lake, PySpark, Unity Catalog, qualité) en 3 grades.
# Grade 1 : comprendre (QCM, faits Databricks), grade 2 : compléter (logique lakehouse en Python exécutable,
# + syntaxe Delta SQL), grade 3 : construire (scripts Python vérifiés par des tests, exécutés dans Pyodide).
# Sources des faits (consultées le 2026-12-08) :
#  - Expectations des pipelines : https://docs.databricks.com/aws/en/ldp/expectations
#  - VACUUM (rétention par défaut 7 jours) : https://docs.databricks.com/aws/en/delta/vacuum
#  - Architecture medallion et Unity Catalog (catalog.schema.table) : https://docs.databricks.com/aws/en/lakehouse/medallion
#    et https://docs.databricks.com/aws/en/getting-started/starter-journey/data-governance-strategy/
#  - Time travel, MERGE, contraintes, Auto Loader : documentation Delta Lake et Databricks (docs.databricks.com)
# Ce qui s'exécute est exécuté ici avec python3 -I. PySpark n'est pas exécuté (pas de Spark ici) : ces leçons sont des QCM de lecture.
# Usage : python3 tools/cursus_lake.py
import json, subprocess, sys, textwrap, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def run(code):
    p = subprocess.run([sys.executable, "-I", "-c", code], capture_output=True, text=True, timeout=60)
    if p.returncode:
        last = [l for l in p.stderr.strip().split("\n") if l][-1]
        return "ERR:" + last.split(":")[0]
    return p.stdout.rstrip("\n")

D = lambda s: textwrap.dedent(s).strip("\n")
errors = []
Q_FILL = "Que mets-tu à la place de ___ ?"

# ---------------- Grade 1 : comprendre ----------------
LV1 = ["Lake, warehouse, lakehouse", "Delta Lake", "L'historique et le time travel", "Medallion : bronze, silver, gold",
       "Unity Catalog", "Lire du PySpark (1)", "Lire du PySpark (2)", "Ingérer les données", "La qualité dans le lakehouse", "MERGE, CDC et performance"]
R = []
def r(lv, title, base, q, options, explain, code=None):
    R.append(dict(lv=lv, title=title, base=base, code=D(code) if code else None, q=q, options=options, answer=0, explain=explain))

r(1, "Le data lake", "Un data lake stocke des fichiers bruts (CSV, JSON, Parquet) à bas coût, sans imposer de schéma à l'écriture.",
  "Quel est le risque classique d'un data lake sans règles ?",
  ["Devenir un « marécage » : des fichiers dont personne ne sait s'ils sont fiables", "Ne pas pouvoir stocker de fichiers JSON", "Coûter plus cher qu'un entrepôt pour le même volume"],
  "Sans schéma, sans transactions et sans propriétaire, on ne sait plus quelle version est la bonne. C'est exactement ce que le lakehouse veut corriger.")
r(1, "Le data warehouse", "Un data warehouse stocke des tables modélisées et typées, interrogées en SQL, avec des transactions fiables. Il est fait pour le reporting.",
  "Pour un tableau de bord financier mensuel, que t'apporte surtout un entrepôt ?",
  ["Des tables propres, typées et cohérentes, interrogeables en SQL", "Le stockage le moins cher pour des vidéos et des images", "La possibilité d'écrire sans aucun schéma"],
  "L'entrepôt impose structure et cohérence. C'est ton monde SQL habituel.")
r(1, "Le lakehouse", "Un lakehouse garde les fichiers ouverts et bon marché du lake, et y ajoute les garanties d'un entrepôt : transactions, schéma, gouvernance, SQL.",
  "Quelle phrase résume le mieux un lakehouse ?",
  ["Une seule copie des données, avec les garanties d'un entrepôt sur un stockage de lake", "Un entrepôt classique installé dans un data center privé", "Un data lake où l'on interdit le SQL"],
  "Moins de copies entre lake et entrepôt, c'est moins d'écarts à réconcilier. Argument fort pour une migration.")

r(2, "Delta Lake, c'est quoi ?", "Delta Lake est un format de table ouvert : des fichiers Parquet plus un journal de transactions (_delta_log) qui enregistre chaque modification.",
  "Qu'est-ce qui rend une table Delta transactionnelle ?",
  ["Son journal de transactions _delta_log", "Le fait que ses fichiers soient en CSV", "Un index créé automatiquement sur chaque colonne"],
  "Chaque écriture ajoute une entrée au journal. Une lecture voit soit l'état avant, soit l'état après, jamais un demi-chargement.")
r(2, "ACID", "ACID : Atomicité, Cohérence, Isolation, Durabilité. Avec Delta, un chargement qui plante au milieu ne laisse pas une table à moitié écrite.",
  "Ton chargement plante à 60 %. Que voit l'utilisateur qui lit la table Delta ?",
  ["L'ancienne version complète de la table", "60 % des nouvelles lignes", "Une erreur jusqu'à la réparation manuelle"],
  "L'écriture n'est validée dans le journal qu'à la fin. Fini les tables à moitié chargées le lundi matin.")
r(2, "Schema enforcement", "Delta vérifie le schéma à l'écriture : une colonne inconnue ou d'un mauvais type fait échouer l'écriture, au lieu de polluer la table.",
  "Un fichier arrive avec une colonne « montant » en texte au lieu de nombre. Que fait Delta par défaut ?",
  ["Il refuse l'écriture", "Il convertit silencieusement en NULL", "Il crée une deuxième table automatiquement"],
  "Mieux vaut un échec visible qu'une corruption silencieuse. Pour accepter une nouvelle colonne, il faut le demander (mergeSchema).")

r(3, "Chaque écriture est une version", "Chaque modification d'une table Delta crée une nouvelle version numérotée. DESCRIBE HISTORY ma_table liste les versions, qui a fait quoi et quand.",
  "Le métier dit « les chiffres ont changé hier ». Quelle commande regardes-tu en premier ?",
  ["DESCRIBE HISTORY ma_table", "DROP TABLE ma_table", "SELECT COUNT(*) FROM ma_table"],
  "L'historique te dit quelle opération a tourné, quand et par qui. C'est ta piste d'audit.")
r(3, "Le time travel", "On peut relire une ancienne version : SELECT * FROM t VERSION AS OF 12, ou TIMESTAMP AS OF '2026-12-01'.",
  "Tu veux comparer la table d'aujourd'hui avec celle d'avant le chargement de la version 12. Que lis-tu ?",
  ["SELECT * FROM t VERSION AS OF 11", "SELECT * FROM t VERSION AS OF 13", "SELECT * FROM t WHERE version = 11"],
  "La version 11 est l'état juste avant la 12. Parfait pour une réconciliation avant / après.",
  )
r(3, "VACUUM et la limite du time travel", "VACUUM supprime les fichiers qui ne servent plus. Par défaut, il garde 7 jours. Au-delà, le time travel vers ces versions n'est plus possible.",
  "Après un VACUUM avec la rétention par défaut, jusqu'où peux-tu remonter avec certitude ?",
  ["Environ 7 jours", "Toujours jusqu'à la création de la table", "Seulement la dernière version"],
  "Rétention par défaut de VACUUM : 7 jours (doc Databricks). Pour garder plus, on augmente delta.deletedFileRetentionDuration.")

r(4, "Bronze", "La couche bronze garde les données telles qu'elles arrivent, avec des métadonnées d'ingestion (fichier source, date). On n'y corrige rien.",
  "Pourquoi ne pas nettoyer dès la couche bronze ?",
  ["Pour pouvoir rejouer et prouver d'où vient chaque donnée", "Parce que Delta interdit les UPDATE en bronze", "Parce que le bronze est supprimé chaque nuit"],
  "Le brut est ta preuve. En migration, c'est l'équivalent de garder l'extraction source intacte.")
r(4, "Silver", "La couche silver nettoie et conforme : types corrects, doublons retirés, codes harmonisés, règles de qualité appliquées.",
  "Où fais-tu le dédoublonnage des clients et la normalisation des codes pays ?",
  ["En silver", "En bronze", "En gold"],
  "Silver = la donnée propre et fiable, au grain le plus fin. C'est là que vivent tes règles de transformation.")
r(4, "Gold", "La couche gold contient des tables orientées usage : agrégats, indicateurs, modèles pour le reporting ou l'IA.",
  "« Primes encaissées par produit et par mois » : dans quelle couche ?",
  ["Gold", "Silver", "Bronze"],
  "Gold répond à une question métier précise. On y lit, on n'y corrige pas.")

r(5, "Trois niveaux de noms", "Unity Catalog range les objets en trois niveaux : catalogue.schéma.table, par exemple prod.silver.clients.",
  "Dans prod.silver.clients, que désigne silver ?",
  ["Le schéma", "Le catalogue", "La table"],
  "catalogue.schéma.table. La doc Databricks propose souvent un schéma par couche medallion dans un catalogue par environnement.")
r(5, "Les droits en SQL", "Les droits se donnent en SQL : GRANT SELECT ON TABLE prod.gold.primes TO `analystes`.",
  "Les analystes doivent lire la table gold, sans pouvoir la modifier. Que donnes-tu ?",
  ["GRANT SELECT", "GRANT MODIFY", "GRANT ALL PRIVILEGES"],
  "Moindre privilège : la lecture suffit. C'est aussi un réflexe RGPD et NIS2.")
r(5, "Le lignage", "Unity Catalog capture le lignage : quelles tables et colonnes alimentent une autre, jusqu'aux tableaux de bord.",
  "Un champ gold est faux. À quoi te sert le lignage ?",
  ["Remonter à la table et à la colonne source qui l'alimentent", "Supprimer automatiquement la ligne fausse", "Chiffrer la colonne fautive"],
  "Le lignage, c'est ton analyse d'impact et ta recherche de cause, sans fouiller le code.")

r(6, "Un DataFrame est paresseux", "En Spark, les transformations (filter, select, withColumn) ne s'exécutent pas tout de suite. Une action (count, show, write) déclenche le calcul.",
  "Combien de fois Spark lit-il vraiment les données ici ?",
  ["Une fois, au moment du count()", "Deux fois, une par ligne de code", "Zéro, rien n'est jamais exécuté"],
  "filter prépare un plan, count l'exécute. Comme une vue SQL : rien ne tourne tant qu'on ne la lit pas.",
  code="""
  actifs = df.filter(df.statut == "ACTIF")
  print(actifs.count())
  """)
r(6, "filter, c'est WHERE", "df.filter(condition) garde les lignes qui respectent la condition, comme WHERE.",
  "Quelle requête SQL fait la même chose ?",
  ["SELECT * FROM polices WHERE prime > 1000", "SELECT prime FROM polices", "SELECT * FROM polices ORDER BY prime"],
  "filter = WHERE. Le passage de SQL à PySpark est surtout une traduction.",
  code="""
  df = spark.table("prod.silver.polices")
  grosses = df.filter(df.prime > 1000)
  """)
r(6, "withColumn ajoute une colonne", "df.withColumn(\"nom\", expression) ajoute ou remplace une colonne calculée.",
  "Que contient la nouvelle colonne prime_annuelle ?",
  ["prime_mensuelle multipliée par 12", "La somme de toutes les primes de la table", "Une copie de prime_mensuelle"],
  "Calcul ligne par ligne, comme SELECT *, prime_mensuelle * 12 AS prime_annuelle.",
  code="""
  from pyspark.sql import functions as F
  df2 = df.withColumn("prime_annuelle", F.col("prime_mensuelle") * 12)
  """)

r(7, "groupBy et agg", "df.groupBy(\"col\").agg(...) regroupe et calcule, comme GROUP BY.",
  "Que produit ce code ?",
  ["Une ligne par produit, avec la somme des primes", "Une seule ligne avec la somme de toutes les primes", "Toutes les lignes, triées par produit"],
  "GROUP BY produit avec SUM(prime) AS total. Une ligne par groupe.",
  code="""
  from pyspark.sql import functions as F
  par_produit = df.groupBy("produit").agg(F.sum("prime").alias("total"))
  """)
r(7, "La jointure anti", "join(autre, \"id\", \"left_anti\") garde les lignes de gauche SANS correspondance à droite.",
  "À quoi sert ce code en migration ?",
  ["Trouver les clients de la source absents de la cible", "Trouver les clients présents des deux côtés", "Fusionner les deux tables"],
  "C'est ton LEFT JOIN ... WHERE cible.id IS NULL, en une ligne. La base de toute réconciliation.",
  code="""
  manquants = source.join(cible, "client_id", "left_anti")
  """)
r(7, "Écrire une table Delta", "df.write.mode(\"overwrite\").saveAsTable(\"cat.schema.table\") écrit le DataFrame dans une table gérée par Unity Catalog.",
  "Que fait mode(\"append\") à la place de overwrite ?",
  ["Ajoute les lignes à la table existante", "Remplace toute la table", "Écrit seulement si la table est vide"],
  "append ajoute, overwrite remplace. Lancer deux fois un append, c'est des doublons : attention aux chargements rejoués.",
  code="""
  df.write.mode("overwrite").saveAsTable("prod.silver.clients")
  """)

r(8, "Auto Loader", "Auto Loader (format cloudFiles) ingère au fil de l'eau les nouveaux fichiers d'un dossier, sans retraiter ceux déjà chargés.",
  "Chaque nuit, des fichiers CSV arrivent dans un dossier. Pourquoi Auto Loader plutôt qu'une relecture complète ?",
  ["Il ne traite que les nouveaux fichiers et garde la trace des fichiers déjà vus", "Il convertit automatiquement les CSV en Excel", "Il supprime les fichiers après lecture"],
  "Incrémental et rejouable : pas de doublons si le job relance, pas de relecture de tout l'historique.")
r(8, "Garder la trace du fichier source", "En bronze, on ajoute à chaque ligne le nom du fichier source et la date d'ingestion. Cela permet de tracer et de rejouer.",
  "Une ligne bronze est fausse. Quelle métadonnée te fait gagner le plus de temps ?",
  ["Le nom du fichier source d'où elle vient", "La couleur du tableau de bord", "Le nombre total de colonnes de la table"],
  "Avec le fichier source, tu remontes au fournisseur et au lot fautif en une requête.")
r(8, "Schéma qui évolue", "Quand un fournisseur ajoute une colonne, on peut l'accepter explicitement (option mergeSchema ou évolution du schéma dans Auto Loader).",
  "Un fichier arrive avec une nouvelle colonne « canal ». Quelle est la bonne approche ?",
  ["L'accepter explicitement et documenter le changement", "Supprimer la colonne en silence", "Recréer la table à chaque fichier"],
  "Un changement de schéma est une décision : on l'accepte en connaissance de cause, et on prévient les consommateurs.")

r(9, "Contraintes CHECK", "Une table Delta accepte des contraintes : ALTER TABLE t ADD CONSTRAINT prime_pos CHECK (prime >= 0). Une écriture qui la viole échoue.",
  "Que se passe-t-il si un chargement contient une prime de -50 ?",
  ["L'écriture échoue entièrement", "La ligne est corrigée à 0", "La ligne est écrite avec un avertissement"],
  "La contrainte protège la table en bloquant toute l'écriture. Pour écarter seulement les lignes fautives, on utilise des expectations.")
r(9, "Les expectations", "Dans un pipeline déclaratif Lakeflow, une expectation pose une règle : CONSTRAINT email_ok EXPECT (email IS NOT NULL) ON VIOLATION DROP ROW.",
  "Que fait ON VIOLATION DROP ROW ?",
  ["Écarte les lignes invalides avant l'écriture et les compte dans les métriques", "Arrête tout le pipeline", "Écrit la ligne et ajoute un commentaire"],
  "Doc Databricks : les lignes invalides sont écartées avant l'écriture, et comptées dans les métriques du pipeline. Ton taux de rejet, mesuré tout seul.")
r(9, "Trois politiques", "Une expectation peut seulement mesurer (par défaut, les lignes passent), écarter les lignes (DROP ROW) ou arrêter la mise à jour (FAIL UPDATE).",
  "Un identifiant de contrat vide rendrait toute la suite fausse. Quelle politique ?",
  ["FAIL UPDATE", "Mesurer seulement", "DROP ROW"],
  "Quand une erreur casse tout l'aval, mieux vaut s'arrêter. Pour un champ secondaire, mesurer ou écarter suffit.")

r(10, "MERGE INTO", "MERGE INTO cible USING source ON cle fait l'upsert : met à jour les lignes qui existent, insère les nouvelles.",
  "Chaque jour arrive un fichier de clients nouveaux et modifiés. Quelle commande ?",
  ["MERGE INTO", "INSERT INTO", "CREATE TABLE AS SELECT"],
  "INSERT seul créerait des doublons pour les clients modifiés. MERGE est la commande reine des chargements incrémentaux.")
r(10, "OPTIMIZE", "Beaucoup de petits fichiers ralentissent les lectures. OPTIMIZE les compacte en fichiers plus gros.",
  "Une table reçoit de petits ajouts toutes les 5 minutes et devient lente. Que lances-tu ?",
  ["OPTIMIZE", "VACUUM RETAIN 0 HOURS", "DROP TABLE"],
  "OPTIMIZE regroupe les petits fichiers. VACUUM, lui, supprime d'anciens fichiers : il ne compacte rien.")
r(10, "Cluster ou SQL warehouse", "Un cluster sert aux notebooks et aux jobs (Python, PySpark). Un SQL warehouse sert aux requêtes SQL et aux outils de BI.",
  "Ton outil de reporting doit interroger les tables gold en SQL. Sur quoi le brancher ?",
  ["Un SQL warehouse", "Un cluster de notebook personnel", "Directement sur les fichiers Parquet"],
  "Le SQL warehouse est fait pour la BI. Lire les fichiers en direct contournerait les droits de Unity Catalog.")

XR = []  # examen débutant : 12 inédits
def xr(q, options, code=None):
    XR.append(dict(code=D(code) if code else None, q=q, options=options, answer=0))
xr("Quelle couche garde les données exactement telles que reçues ?", ["Bronze", "Silver", "Gold"])
xr("Où se trouve l'historique des modifications d'une table Delta ?", ["Dans son journal _delta_log", "Dans un fichier Excel à côté", "Nulle part, Delta ne garde pas d'historique"])
xr("Comment relire la table telle qu'elle était à la version 5 ?", ["SELECT * FROM t VERSION AS OF 5", "SELECT * FROM t LIMIT 5", "SELECT * FROM t WHERE id = 5"])
xr("Rétention par défaut de VACUUM ?", ["7 jours", "1 heure", "1 an"])
xr("Dans dev.gold.kpi_sinistres, quel est le catalogue ?", ["dev", "gold", "kpi_sinistres"])
xr("Que fait ce code ?", ["Garde les contrats de Belgique", "Supprime les contrats de Belgique", "Compte les pays"], "be = contrats.filter(contrats.pays == \"BE\")")
xr("Équivalent SQL de groupBy(\"agence\").count() ?", ["SELECT agence, COUNT(*) FROM t GROUP BY agence", "SELECT COUNT(DISTINCT agence) FROM t", "SELECT * FROM t ORDER BY agence"])
xr("Quelle jointure garde les lignes de la source SANS correspondance dans la cible ?", ["left_anti", "inner", "full"])
xr("Mettre à jour les clients existants et insérer les nouveaux en une commande ?", ["MERGE INTO", "UPDATE", "TRUNCATE"])
xr("Une expectation ON VIOLATION FAIL UPDATE…", ["arrête la mise à jour si une ligne viole la règle", "écarte la ligne et continue", "ignore la règle"])
xr("Un tableau de bord lit des tables en SQL. Le bon moteur ?", ["Un SQL warehouse", "Un cluster de notebook", "Un tableur local"])
xr("Pourquoi un lakehouse réduit les écarts de réconciliation ?", ["Une seule copie des données sert le reporting et la data science", "Il interdit les jointures", "Il supprime les doublons tout seul"])

XD = []  # entraînement d'examen : 12 inédits
def xd(q, options, explain, code=None):
    XD.append(dict(code=D(code) if code else None, q=q, options=options, answer=0, explain=explain))
xd("Un chargement en append est relancé par erreur. Risque ?", ["Des doublons", "Une table vide", "Aucun"], "append ajoute toujours. MERGE sur une clé rend le chargement rejouable.")
xd("Quelle commande montre qui a modifié la table et quand ?", ["DESCRIBE HISTORY", "SHOW TABLES", "OPTIMIZE"], "L'historique Delta : version, date, opération, utilisateur.")
xd("Où appliques-tu les règles de nettoyage et de dédoublonnage ?", ["Silver", "Bronze", "Gold"], "Silver = donnée propre au grain fin.")
xd("Une table a des milliers de petits fichiers. Remède ?", ["OPTIMIZE", "VACUUM", "DESCRIBE HISTORY"], "OPTIMIZE compacte. VACUUM nettoie les fichiers devenus inutiles.")
xd("Quel droit pour un auditeur qui doit seulement lire ?", ["SELECT", "MODIFY", "ALL PRIVILEGES"], "Moindre privilège.")
xd("Que se passe-t-il ?", ["Rien n'est calculé tant qu'aucune action n'est lancée", "La table est lue deux fois", "Une erreur : il manque un print"], "select et filter sont des transformations paresseuses.", "x = df.select(\"id\", \"prime\").filter(\"prime > 0\")")
xd("Delta refuse une écriture avec une colonne de mauvais type. Comment s'appelle ce mécanisme ?", ["Schema enforcement", "Time travel", "Z-order"], "La table protège son schéma.")
xd("Auto Loader sert à…", ["ingérer de façon incrémentale les nouveaux fichiers", "dessiner des graphiques", "chiffrer les tables"], "Format cloudFiles : seuls les nouveaux fichiers sont traités.")
xd("Une contrainte CHECK violée pendant une écriture…", ["fait échouer l'écriture", "écarte la ligne", "corrige la valeur"], "Pour écarter des lignes, on utilise une expectation DROP ROW.")
xd("Pourquoi ajouter le nom du fichier source en bronze ?", ["Pour tracer et rejouer un lot fautif", "Pour accélérer les jointures", "C'est obligatoire en SQL"], "La traçabilité est ta preuve en audit.")
xd("Que retourne ce code ?", ["Les contrats sans sinistre", "Les sinistres sans contrat", "Les contrats avec sinistre"], "left_anti garde la gauche sans correspondance.", "contrats.join(sinistres, \"contrat_id\", \"left_anti\")")
xd("Le lignage de Unity Catalog t'aide surtout à…", ["mesurer l'impact d'un changement et trouver la source d'une erreur", "réduire la facture cloud", "traduire le SQL en Python"], "Analyse d'impact : qui consomme cette colonne ?")

# ---------------- Grade 2 : compléter (exécutable) ----------------
LV2 = ["Lire des lignes brutes", "Typer et nettoyer", "Dédoublonner", "Filtrer comme un WHERE", "Agréger comme un GROUP BY",
       "Jointures de réconciliation", "Upsert façon MERGE", "Versions et time travel", "Expectations", "Syntaxe Delta SQL"]
C = []
def c(lv, title, base, code, want, options, explain, exe=True):
    C.append(dict(lv=lv, title=title, base=base, code=D(code), want=want if exe else None, options=options, answer=0, explain=explain, exe=exe))

c(1, "Découper une ligne CSV", "Une ligne brute se découpe avec .split(\";\") : on obtient une liste de champs.",
  """
  ligne = "C01;Dupont;1200"
  champs = ligne.___(";")
  print(champs[2])
  """, "1200", ["split", "strip", "join"], "split découpe au séparateur. champs[2] est le 3e champ, la prime.")
c(1, "Ajouter le fichier source", "En bronze, chaque ligne garde le fichier d'origine : on l'ajoute au dictionnaire.",
  """
  lignes = [{"id": 1}, {"id": 2}]
  for l in lignes:
      l["_source"] = ___
  print(lignes[1])
  """, "{'id': 2, '_source': 'clients_0812.csv'}", ["\"clients_0812.csv\"", "l", "None"], "Chaque ligne porte la trace de son fichier : traçabilité bronze.")
c(1, "Compter les lignes reçues", "Le premier contrôle d'un chargement : combien de lignes sont arrivées.",
  """
  brut = ["a;1", "b;2", "c;3"]
  print(___(brut))
  """, "3", ["len", "sum", "max"], "len compte les éléments. C'est le COUNT(*) de contrôle du bronze.")

c(2, "Convertir en nombre", "Un montant lu dans un CSV est du texte : float() le convertit en nombre.",
  """
  prime = "1250.50"
  print(___(prime) * 2)
  """, "2501.0", ["float", "str", "len"], "float donne 1250.5, multiplié par 2. Le typage est le premier travail de la couche silver.")
c(2, "Nettoyer un code", "strip() retire les espaces, upper() met en majuscules : on harmonise les codes.",
  """
  pays = "  be "
  print(pays.strip().___())
  """, "BE", ["upper", "lower", "title"], "Codes harmonisés en silver : ' be ' devient 'BE'.")
c(2, "Remplacer un vide", "Une valeur vide peut recevoir une valeur par défaut documentée, avec or.",
  """
  canal = ""
  print(canal ___ "INCONNU")
  """, "INCONNU", ["or", "and", "=="], "'' est faux, donc or prend la valeur par défaut. Comme COALESCE(NULLIF(canal, ''), 'INCONNU').")

c(3, "Les clés vues une fois", "Un ensemble (set) ne garde chaque valeur qu'une fois.",
  """
  ids = [3, 1, 3, 2, 1]
  print(sorted(___(ids)))
  """, "[1, 2, 3]", ["set", "list", "len"], "set retire les doublons. C'est ton SELECT DISTINCT.")
c(3, "Garder la dernière version", "Pour dédoublonner, on garde la ligne la plus récente par clé : un dictionnaire écrasé dans l'ordre des dates.",
  """
  rows = [("C1", "2026-03-01", "a@x.be"), ("C1", "2026-01-01", "z@x.be"), ("C2", "2026-02-01", "c@x.be")]
  last = {}
  for cle, d, email in sorted(rows, key=lambda r: r[___]):
      last[cle] = email
  print(last)
  """, "{'C1': 'a@x.be', 'C2': 'c@x.be'}", ["1", "0", "2"], "Trié par date (index 1), la dernière écrase les précédentes. C'est ROW_NUMBER() OVER (PARTITION BY cle ORDER BY d DESC) = 1.")
c(3, "Compter les doublons", "Lignes reçues moins clés distinctes = nombre de doublons.",
  """
  ids = ["A", "B", "A", "C", "A"]
  print(len(ids) ___ len(set(ids)))
  """, "2", ["-", "+", "*"], "5 lignes, 3 clés : 2 doublons. Un indicateur d'unicité à suivre à chaque lot.")

c(4, "Filtrer une liste", "Une compréhension avec if garde les lignes qui respectent la condition : c'est filter() / WHERE.",
  """
  primes = [800, 1500, 2000, 300]
  print([p for p in primes if p ___ 1000])
  """, "[1500, 2000]", [">", "<", "=="], "Comme df.filter(df.prime > 1000).")
c(4, "Filtrer des dictionnaires", "On peut filtrer sur un champ de chaque ligne.",
  """
  rows = [{"id": 1, "statut": "ACTIF"}, {"id": 2, "statut": "RESILIE"}]
  print([r["id"] for r in rows if r["statut"] ___ "ACTIF"])
  """, "[1]", ["==", "!=", "<"], "Seules les polices actives passent. Comme WHERE statut = 'ACTIF'.")
c(4, "Deux conditions", "and impose les deux conditions.",
  """
  rows = [("BE", 500), ("BE", 1500), ("NL", 2000)]
  print([m for p, m in rows if p == "BE" ___ m > 1000])
  """, "[1500]", ["and", "or", "not"], "BE et plus de 1000 : une seule ligne. Avec or, tu aurais aussi les autres.")

c(5, "Somme par groupe", "On cumule dans un dictionnaire : une entrée par groupe. C'est groupBy().agg(sum).",
  """
  rows = [("auto", 100), ("vie", 300), ("auto", 50)]
  tot = {}
  for produit, prime in rows:
      tot[produit] = tot.get(produit, 0) ___ prime
  print(tot)
  """, "{'auto': 150, 'vie': 300}", ["+", "-", "*"], "get(produit, 0) démarre à 0 pour un nouveau groupe. SUM(prime) GROUP BY produit.")
c(5, "Compter par groupe", "Même geste, en ajoutant 1 à chaque ligne : COUNT(*) par groupe.",
  """
  pays = ["BE", "NL", "BE", "BE"]
  n = {}
  for p in pays:
      n[p] = n.get(p, 0) + ___
  print(n)
  """, "{'BE': 3, 'NL': 1}", ["1", "p", "0"], "On compte une unité par ligne.")
c(5, "Le total de contrôle", "Un total de contrôle compare la somme d'un montant entre deux couches.",
  """
  bronze = [100, 250, 50]
  gold = {"total": 400}
  print(___(bronze) == gold["total"])
  """, "True", ["sum", "len", "max"], "Somme bronze = total gold : rien n'a été perdu en route.")

c(6, "Les absents de la cible", "Différence d'ensembles : les clés de la source absentes de la cible. C'est le left_anti.",
  """
  src = {"A", "B", "C"}
  cible = {"A", "C"}
  print(src ___ cible)
  """, "{'B'}", ["-", "&", "|"], "src - cible = ce qui manque dans la cible.")
c(6, "Les communs", "L'intersection donne les clés présentes des deux côtés : la jointure inner.",
  """
  src = {"A", "B", "C"}
  cible = {"B", "C", "D"}
  print(sorted(src ___ cible))
  """, "['B', 'C']", ["&", "-", "|"], "& = intersection. Ensuite, on compare les valeurs de ces clés.")
c(6, "Les écarts de montant", "Pour les clés communes, on compare les montants.",
  """
  src = {"A": 100, "B": 200}
  cible = {"A": 100, "B": 210}
  print([k for k in src if src[k] ___ cible[k]])
  """, "['B']", ["!=", "==", ">"], "B diffère de 10 : un écart à expliquer dans le rapport de réconciliation.")

c(7, "Mettre à jour ou insérer", "Un upsert met à jour la clé existante et ajoute la nouvelle : avec un dictionnaire, une seule affectation.",
  """
  cible = {"C1": "Bruxelles", "C2": "Liège"}
  maj = {"C2": "Namur", "C3": "Wavre"}
  for k, v in maj.items():
      cible[k] = ___
  print(cible)
  """, "{'C1': 'Bruxelles', 'C2': 'Namur', 'C3': 'Wavre'}", ["v", "k", "cible[k]"], "C2 mis à jour, C3 inséré : WHEN MATCHED UPDATE, WHEN NOT MATCHED INSERT.")
c(7, "Compter mises à jour et insertions", "Un MERGE rapporte combien de lignes il a mises à jour et insérées.",
  """
  cible = {"C1": 1, "C2": 2}
  maj = {"C1": 4, "C2": 5, "C3": 6}
  upd = sum(1 for k in maj if k ___ cible)
  print(upd, len(maj) - upd)
  """, "2 1", ["in", "not in", "=="], "C1 et C2 existent (2 mises à jour), C3 est nouveau (1 insertion). Les métriques d'un MERGE.")
c(7, "Supprimer ce qui a disparu", "Un MERGE peut aussi supprimer les clés marquées comme supprimées à la source.",
  """
  cible = {"C1": 1, "C2": 2, "C3": 3}
  supprimes = ["C2"]
  for k in supprimes:
      cible.___(k, None)
  print(cible)
  """, "{'C1': 1, 'C3': 3}", ["pop", "get", "setdefault"], "pop retire la clé. WHEN MATCHED AND source.deleted THEN DELETE.")

c(8, "Une version par écriture", "On simule l'historique : chaque écriture ajoute une version à la liste.",
  """
  versions = []
  versions.append(["A"])
  versions.append(["A", "B"])
  print(len(versions) ___ 1)
  """, "1", ["-", "+", "*"], "2 écritures : versions 0 et 1. La dernière version est len - 1.")
c(8, "Relire une ancienne version", "VERSION AS OF n revient à prendre l'état numéro n.",
  """
  versions = [["A"], ["A", "B"], ["A", "B", "C"]]
  print(versions[___])
  """, "['A', 'B']", ["1", "2", "-1"], "versions[1] = la table telle qu'elle était à la version 1.")
c(8, "Ce qui a changé entre deux versions", "La différence entre deux versions montre les lignes ajoutées.",
  """
  v1 = {"A", "B"}
  v2 = {"A", "B", "C"}
  print(v2 ___ v1)
  """, "{'C'}", ["-", "&", "|"], "v2 - v1 = lignes ajoutées. C'est l'idée du Change Data Feed.")

c(9, "Une règle de qualité", "Une expectation est une condition par ligne. On compte les lignes qui la respectent.",
  """
  emails = ["a@x.be", "", "c@x.be"]
  ok = [e for e in emails if e ___ ""]
  print(len(ok))
  """, "2", ["!=", "==", "<"], "2 lignes valides sur 3 : taux de complétude 67 %.")
c(9, "DROP ROW", "Avec DROP ROW, les lignes invalides sont écartées et comptées.",
  """
  primes = [100, -5, 300, -1]
  gardees = [p for p in primes if p >= 0]
  print(len(gardees), len(primes) ___ len(gardees))
  """, "2 2", ["-", "+", "*"], "2 gardées, 2 écartées. Le compteur d'écartées, c'est la métrique du pipeline.")
c(9, "FAIL UPDATE", "Avec FAIL UPDATE, une seule ligne invalide arrête tout : on lève une erreur.",
  """
  ids = ["P1", "", "P3"]
  if ___(i == "" for i in ids):
      print("STOP")
  else:
      print("OK")
  """, "STOP", ["any", "all", "len"], "any = au moins une. Un identifiant vide arrête le chargement.")

c(10, "Relire une version", "Syntaxe Delta pour relire une version passée.",
  "SELECT * FROM prod.silver.clients ___ 42", None, ["VERSION AS OF", "LIMIT", "WHERE version ="],
  "VERSION AS OF 42 relit la table telle qu'elle était à la version 42.", exe=False)
c(10, "Ajouter une contrainte", "Syntaxe d'une contrainte CHECK sur une table Delta.",
  "ALTER TABLE prod.silver.polices ADD CONSTRAINT prime_pos ___ (prime >= 0)", None, ["CHECK", "EXPECT", "WHERE"],
  "CHECK pour une contrainte de table. EXPECT, c'est dans les pipelines déclaratifs.", exe=False)
c(10, "Une expectation qui écarte", "Syntaxe SQL d'une expectation de pipeline qui écarte les lignes fautives.",
  "CONSTRAINT email_ok EXPECT (email IS NOT NULL) ON VIOLATION ___", None, ["DROP ROW", "FAIL UPDATE", "DELETE"],
  "DROP ROW écarte la ligne. FAIL UPDATE arrêterait tout le pipeline.", exe=False)

XC = []
def xc(code, want, options, exe=True):
    XC.append(dict(code=D(code), want=want if exe else None, options=options, answer=0, exe=exe))
xc("""
  ligne = "P9|vie|420"
  print(ligne.split(___)[1])
  """, "vie", ["\"|\"", "\";\"", "\",\""])
xc("""
  m = "12,5"
  print(float(m.___(",", ".")) + 1)
  """, "13.5", ["replace", "strip", "split"])
xc("""
  ids = ["X", "Y", "X"]
  print(len(___(ids)))
  """, "2", ["set", "list", "sorted"])
xc("""
  rows = [("BE", 10), ("FR", 20), ("BE", 5)]
  print(sum(m for p, m in rows if p ___ "BE"))
  """, "15", ["==", "!=", ">"])
xc("""
  n = {}
  for p in ["vie", "auto", "vie"]:
      n[p] = n.get(p, ___) + 1
  print(n)
  """, "{'vie': 2, 'auto': 1}", ["0", "1", "p"])
xc("""
  a = {"1", "2", "3"}
  b = {"2"}
  print(sorted(a ___ b))
  """, "['1', '3']", ["-", "&", "|"])
xc("""
  cible = {"K1": 10}
  cible.update({"K1": 11, "K2": 5})
  print(cible[___])
  """, "11", ["\"K1\"", "\"K2\"", "0"])
xc("""
  versions = [[1], [1, 2], [1, 2, 3]]
  print(len(versions[___]))
  """, "3", ["-1", "0", "1"])
xc("""
  ok = [x for x in [5, 0, -2, 7] if x ___ 0]
  print(ok)
  """, "[5, 7]", [">", ">=", "<"])
xc("""
  ids = ["A", "", "C"]
  print(___(i != "" for i in ids))
  """, "False", ["all", "any", "len"])
xc("DESCRIBE ___ prod.gold.kpi", None, ["HISTORY", "VERSION", "DETAIL AS OF"], exe=False)
xc("MERGE INTO cible USING maj ON cible.id = maj.id WHEN MATCHED THEN UPDATE SET * WHEN NOT MATCHED THEN ___ *", None, ["INSERT", "DELETE", "UPDATE"], exe=False)

# ---------------- Grade 3 : construire ----------------
LV3 = ["Bronze : ingérer", "Silver : typer", "Silver : dédoublonner", "Silver : conformer", "Gold : agréger",
       "Qualité : expectations", "MERGE : upsert", "Historique et SCD2", "Réconciliation", "Pipeline complet"]
W = []
def w(lv, title, base, task, starter, tests, solution, hint, pkgs=None):
    W.append(dict(lv=lv, title=title, base=base, task=task, starter=D(starter), tests=D(tests), solution=D(solution), hint=hint, pkgs=pkgs))

w(1, "Lire un CSV brut", "Une ligne CSV devient un dictionnaire : on découpe et on associe chaque valeur à son en-tête.",
  "Écris bronze(lignes) : la 1re ligne est l'en-tête (séparateur ;), renvoie une liste de dictionnaires (valeurs en texte).",
  "def bronze(lignes):\n    # à toi\n    pass",
  "assert bronze(['id;nom', '1;Ana', '2;Bob']) == [{'id': '1', 'nom': 'Ana'}, {'id': '2', 'nom': 'Bob'}]\nassert bronze(['a']) == []",
  "def bronze(lignes):\n    tete = lignes[0].split(';')\n    return [dict(zip(tete, l.split(';'))) for l in lignes[1:]]",
  "tete = lignes[0].split(';'), puis dict(zip(tete, ligne.split(';'))) pour chaque autre ligne.")
w(1, "Tracer la source", "Chaque ligne bronze garde son fichier d'origine.",
  "Écris trace(rows, fichier) : renvoie de NOUVEAUX dictionnaires avec en plus la clé '_source' = fichier.",
  "def trace(rows, fichier):\n    # à toi\n    pass",
  "src = [{'id': 1}]\nassert trace(src, 'f.csv') == [{'id': 1, '_source': 'f.csv'}]\nassert src == [{'id': 1}]",
  "def trace(rows, fichier):\n    return [{**r, '_source': fichier} for r in rows]",
  "{**r, '_source': fichier} copie r et ajoute la clé, sans modifier l'original.")
w(1, "Ignorer les lignes vides", "Les fichiers bruts contiennent souvent des lignes vides en fin de fichier.",
  "Écris non_vides(lignes) : renvoie les lignes qui ne sont pas vides une fois les espaces retirés.",
  "def non_vides(lignes):\n    # à toi\n    pass",
  "assert non_vides(['a', '', '  ', 'b']) == ['a', 'b']",
  "def non_vides(lignes):\n    return [l for l in lignes if l.strip()]",
  "if l.strip() est faux pour une ligne vide.")

w(2, "Typer un montant", "En silver, le texte devient nombre. Une valeur non convertible devient None, pour être mesurée.",
  "Écris montant(x) : renvoie float(x) (la virgule belge est acceptée : '12,5' → 12.5), ou None si impossible.",
  "def montant(x):\n    # à toi\n    pass",
  "assert montant('12,5') == 12.5\nassert montant('100') == 100.0\nassert montant('abc') is None\nassert montant('') is None",
  "def montant(x):\n    try:\n        return float(x.replace(',', '.'))\n    except ValueError:\n        return None",
  "try: float(x.replace(',', '.')) except ValueError: return None.")
w(2, "Typer une date", "Les dates arrivent en JJ/MM/AAAA : on les convertit au format ISO AAAA-MM-JJ.",
  "Écris date_iso(d) : '05/12/2026' → '2026-12-05'. Renvoie None si le format n'a pas 3 parties.",
  "def date_iso(d):\n    # à toi\n    pass",
  "assert date_iso('05/12/2026') == '2026-12-05'\nassert date_iso('2026') is None",
  "def date_iso(d):\n    p = d.split('/')\n    if len(p) != 3:\n        return None\n    j, m, a = p\n    return f'{a}-{m}-{j}'",
  "p = d.split('/'), puis f'{a}-{m}-{j}'.")
w(2, "Typer une ligne", "On applique les conversions à toute une ligne.",
  "Écris silver_row(r) : renvoie {'id': int(r['id']), 'prime': float(r['prime'])}.",
  "def silver_row(r):\n    # à toi\n    pass",
  "assert silver_row({'id': '7', 'prime': '99.5', 'x': 'y'}) == {'id': 7, 'prime': 99.5}",
  "def silver_row(r):\n    return {'id': int(r['id']), 'prime': float(r['prime'])}",
  "Un dictionnaire avec int(...) et float(...).")

w(3, "Clés en double", "Avant de dédoublonner, on mesure : quelles clés apparaissent plusieurs fois ?",
  "Écris cles_doublons(rows, cle) : renvoie la liste triée des valeurs de cle présentes plus d'une fois.",
  "def cles_doublons(rows, cle):\n    # à toi\n    pass",
  "rows = [{'id': 1}, {'id': 2}, {'id': 1}, {'id': 3}, {'id': 2}]\nassert cles_doublons(rows, 'id') == [1, 2]\nassert cles_doublons([{'id': 1}], 'id') == []",
  "def cles_doublons(rows, cle):\n    n = {}\n    for r in rows:\n        n[r[cle]] = n.get(r[cle], 0) + 1\n    return sorted(k for k, v in n.items() if v > 1)",
  "Compte avec un dictionnaire, puis garde les clés dont le compte est > 1.")
w(3, "Garder la plus récente", "Dédoublonner = garder une ligne par clé, la plus récente (ROW_NUMBER() ... = 1).",
  "Écris derniere(rows) : rows ont 'id' et 'maj' (date ISO). Renvoie une ligne par id, la plus récente, triée par id.",
  "def derniere(rows):\n    # à toi\n    pass",
  "rows = [{'id': 2, 'maj': '2026-01-01', 'v': 'a'}, {'id': 1, 'maj': '2026-02-01', 'v': 'b'}, {'id': 2, 'maj': '2026-03-01', 'v': 'c'}]\nassert derniere(rows) == [{'id': 1, 'maj': '2026-02-01', 'v': 'b'}, {'id': 2, 'maj': '2026-03-01', 'v': 'c'}]",
  "def derniere(rows):\n    best = {}\n    for r in sorted(rows, key=lambda r: r['maj']):\n        best[r['id']] = r\n    return [best[k] for k in sorted(best)]",
  "Trie par 'maj', écrase dans un dictionnaire par 'id', puis renvoie trié par id.")
w(3, "Dédoublonner avec pandas", "En pandas (proche de PySpark), sort_values puis drop_duplicates(keep='last') garde la plus récente.",
  "Écris dedup(df) : garde une ligne par 'id', la plus récente selon 'maj', triée par 'id', index remis à zéro.",
  "import pandas as pd\n\ndef dedup(df):\n    # à toi\n    return df",
  "import pandas as pd\ndf = pd.DataFrame({'id': [1, 1, 2], 'maj': ['2026-01-01', '2026-05-01', '2026-02-01'], 'v': ['a', 'b', 'c']})\nr = dedup(df)\nassert r['v'].tolist() == ['b', 'c']\nassert r.index.tolist() == [0, 1]",
  "import pandas as pd\n\ndef dedup(df):\n    return df.sort_values('maj').drop_duplicates('id', keep='last').sort_values('id').reset_index(drop=True)",
  "df.sort_values('maj').drop_duplicates('id', keep='last').sort_values('id').reset_index(drop=True)", pkgs=["pandas"])

w(4, "Table de correspondance", "Conformer, c'est traduire les codes source vers les codes cible avec une table de mapping.",
  "Écris conforme(code, mapping) : renvoie mapping[code] ou 'INCONNU' si le code n'est pas prévu.",
  "def conforme(code, mapping):\n    # à toi\n    pass",
  "m = {'A': 'ACTIVE', 'R': 'CANCELLED'}\nassert conforme('A', m) == 'ACTIVE'\nassert conforme('S', m) == 'INCONNU'",
  "def conforme(code, mapping):\n    return mapping.get(code, 'INCONNU')",
  "mapping.get(code, 'INCONNU').")
w(4, "Codes non prévus", "Mesurer les codes source absents du mapping, avant qu'ils deviennent des INCONNU.",
  "Écris non_mappes(codes, mapping) : liste triée des codes distincts absents du mapping.",
  "def non_mappes(codes, mapping):\n    # à toi\n    pass",
  "assert non_mappes(['A', 'S', 'X', 'S'], {'A': 1}) == ['S', 'X']",
  "def non_mappes(codes, mapping):\n    return sorted(set(codes) - set(mapping))",
  "set(codes) - set(mapping), puis sorted.")
w(4, "Harmoniser un email", "Emails : sans espaces, en minuscules, vides remplacés par None.",
  "Écris email_propre(e) : strip + lower, None si vide ou None.",
  "def email_propre(e):\n    # à toi\n    pass",
  "assert email_propre('  Ana@X.BE ') == 'ana@x.be'\nassert email_propre('') is None\nassert email_propre(None) is None",
  "def email_propre(e):\n    e = (e or '').strip().lower()\n    return e or None",
  "(e or '').strip().lower(), puis e or None.")

w(5, "Somme par groupe", "La couche gold agrège : une ligne par groupe.",
  "Écris total_par(rows, cle, val) : dictionnaire {groupe: somme de val}.",
  "def total_par(rows, cle, val):\n    # à toi\n    pass",
  "rows = [{'p': 'vie', 'm': 10}, {'p': 'auto', 'm': 5}, {'p': 'vie', 'm': 1}]\nassert total_par(rows, 'p', 'm') == {'vie': 11, 'auto': 5}",
  "def total_par(rows, cle, val):\n    t = {}\n    for r in rows:\n        t[r[cle]] = t.get(r[cle], 0) + r[val]\n    return t",
  "t[r[cle]] = t.get(r[cle], 0) + r[val].")
w(5, "Par mois", "Un indicateur mensuel regroupe sur les 7 premiers caractères d'une date ISO (AAAA-MM).",
  "Écris par_mois(rows) : rows ont 'd' (date ISO) et 'm'. Renvoie {'AAAA-MM': somme}.",
  "def par_mois(rows):\n    # à toi\n    pass",
  "rows = [{'d': '2026-11-03', 'm': 5}, {'d': '2026-12-01', 'm': 7}, {'d': '2026-12-20', 'm': 1}]\nassert par_mois(rows) == {'2026-11': 5, '2026-12': 8}",
  "def par_mois(rows):\n    t = {}\n    for r in rows:\n        k = r['d'][:7]\n        t[k] = t.get(k, 0) + r['m']\n    return t",
  "La clé est r['d'][:7].")
w(5, "Agréger avec pandas", "groupby().sum() en pandas, c'est groupBy().agg(sum) en PySpark.",
  "Écris gold(df) : renvoie un dictionnaire {produit: somme de prime}.",
  "import pandas as pd\n\ndef gold(df):\n    # à toi\n    pass",
  "import pandas as pd\ndf = pd.DataFrame({'produit': ['vie', 'auto', 'vie'], 'prime': [100, 50, 25]})\nassert gold(df) == {'auto': 50, 'vie': 125}",
  "import pandas as pd\n\ndef gold(df):\n    return df.groupby('produit')['prime'].sum().to_dict()",
  "df.groupby('produit')['prime'].sum().to_dict()", pkgs=["pandas"])

w(6, "Mesurer une règle", "Une expectation sans politique mesure seulement : on compte les lignes en échec.",
  "Écris mesure(rows, regle) : regle est une fonction ligne → bool. Renvoie {'ok': n, 'ko': n}.",
  "def mesure(rows, regle):\n    # à toi\n    pass",
  "assert mesure([1, -1, 2], lambda x: x > 0) == {'ok': 2, 'ko': 1}",
  "def mesure(rows, regle):\n    ok = sum(1 for r in rows if regle(r))\n    return {'ok': ok, 'ko': len(rows) - ok}",
  "Compte les True, puis ko = total - ok.")
w(6, "Écarter les lignes (DROP ROW)", "DROP ROW : on garde les lignes valides et on compte les écartées.",
  "Écris drop_row(rows, regle) : renvoie (lignes valides, nombre écartées).",
  "def drop_row(rows, regle):\n    # à toi\n    pass",
  "assert drop_row([{'e': 'a'}, {'e': ''}], lambda r: r['e'] != '') == ([{'e': 'a'}], 1)",
  "def drop_row(rows, regle):\n    ok = [r for r in rows if regle(r)]\n    return ok, len(rows) - len(ok)",
  "Une compréhension avec if regle(r), puis la différence de tailles.")
w(6, "Arrêter le chargement (FAIL UPDATE)", "FAIL UPDATE : une seule ligne invalide et on lève une erreur.",
  "Écris fail_update(rows, regle) : lève ValueError si une ligne viole la règle, sinon renvoie rows.",
  "def fail_update(rows, regle):\n    # à toi\n    return rows",
  "assert fail_update([1, 2], lambda x: x > 0) == [1, 2]\ntry:\n    fail_update([1, -2], lambda x: x > 0)\n    raise AssertionError('pas arrêté')\nexcept ValueError:\n    pass",
  "def fail_update(rows, regle):\n    if not all(regle(r) for r in rows):\n        raise ValueError('expectation violée')\n    return rows",
  "if not all(regle(r) for r in rows): raise ValueError(...).")

w(7, "Upsert simple", "MERGE : met à jour les clés existantes, insère les nouvelles.",
  "Écris merge(cible, source) : deux dictionnaires {id: valeur}. Renvoie un NOUVEAU dictionnaire fusionné (source gagne).",
  "def merge(cible, source):\n    # à toi\n    pass",
  "c = {1: 'a', 2: 'b'}\nassert merge(c, {2: 'B', 3: 'C'}) == {1: 'a', 2: 'B', 3: 'C'}\nassert c == {1: 'a', 2: 'b'}",
  "def merge(cible, source):\n    out = dict(cible)\n    out.update(source)\n    return out",
  "dict(cible) copie, puis update(source).")
w(7, "Métriques du MERGE", "Un MERGE rapporte ce qu'il a fait : mises à jour, insertions, lignes inchangées.",
  "Écris stats_merge(cible, source) : renvoie {'maj': n, 'ins': n, 'idem': n} (idem = clé existante avec la même valeur).",
  "def stats_merge(cible, source):\n    # à toi\n    pass",
  "assert stats_merge({1: 'a', 2: 'b'}, {1: 'a', 2: 'X', 3: 'c'}) == {'maj': 1, 'ins': 1, 'idem': 1}",
  "def stats_merge(cible, source):\n    s = {'maj': 0, 'ins': 0, 'idem': 0}\n    for k, v in source.items():\n        if k not in cible:\n            s['ins'] += 1\n        elif cible[k] == v:\n            s['idem'] += 1\n        else:\n            s['maj'] += 1\n    return s",
  "Trois cas : clé absente, même valeur, valeur différente.")
w(7, "MERGE avec suppressions", "La source signale les suppressions avec un drapeau : on retire ces clés.",
  "Écris merge_del(cible, source) : source = {id: (valeur, supprime)}. Renvoie le nouveau dictionnaire.",
  "def merge_del(cible, source):\n    # à toi\n    pass",
  "assert merge_del({1: 'a', 2: 'b'}, {2: ('b', True), 3: ('c', False)}) == {1: 'a', 3: 'c'}",
  "def merge_del(cible, source):\n    out = dict(cible)\n    for k, (v, sup) in source.items():\n        if sup:\n            out.pop(k, None)\n        else:\n            out[k] = v\n    return out",
  "Si sup : out.pop(k, None), sinon out[k] = v.")

w(8, "Une version par écriture", "Comme Delta, on garde chaque état : une écriture ajoute une version.",
  "Écris ecrire(versions, etat) : renvoie une NOUVELLE liste avec etat ajouté, et le numéro de version créé.",
  "def ecrire(versions, etat):\n    # à toi\n    pass",
  "v = [['a']]\nv2, n = ecrire(v, ['a', 'b'])\nassert n == 1 and v2 == [['a'], ['a', 'b']] and v == [['a']]",
  "def ecrire(versions, etat):\n    out = versions + [etat]\n    return out, len(out) - 1",
  "versions + [etat] crée une nouvelle liste. Le numéro est len - 1.")
w(8, "Diff entre versions", "Comparer deux versions : ajoutés et retirés (l'idée du Change Data Feed).",
  "Écris diff(v_old, v_new) : listes d'ids. Renvoie {'ajoutes': [...], 'retires': [...]} triés.",
  "def diff(v_old, v_new):\n    # à toi\n    pass",
  "assert diff([1, 2, 3], [2, 3, 4, 5]) == {'ajoutes': [4, 5], 'retires': [1]}",
  "def diff(v_old, v_new):\n    a, b = set(v_old), set(v_new)\n    return {'ajoutes': sorted(b - a), 'retires': sorted(a - b)}",
  "b - a pour les ajoutés, a - b pour les retirés.")
w(8, "SCD de type 2", "SCD2 : on ne remplace pas une adresse, on ferme l'ancienne ligne (fin = date) et on en ouvre une nouvelle (fin = None).",
  "Écris scd2(hist, id, valeur, d) : hist = liste de {'id','v','debut','fin'}. Si la ligne ouverte de id a une autre valeur, ferme-la à d et ajoute la nouvelle. Renvoie hist modifié.",
  "def scd2(hist, id, valeur, d):\n    # à toi\n    return hist",
  "h = [{'id': 1, 'v': 'Liège', 'debut': '2020-01-01', 'fin': None}]\nh = scd2(h, 1, 'Namur', '2026-12-01')\nassert h == [{'id': 1, 'v': 'Liège', 'debut': '2020-01-01', 'fin': '2026-12-01'}, {'id': 1, 'v': 'Namur', 'debut': '2026-12-01', 'fin': None}]\nassert len(scd2(h, 1, 'Namur', '2026-12-02')) == 2",
  "def scd2(hist, id, valeur, d):\n    for r in hist:\n        if r['id'] == id and r['fin'] is None:\n            if r['v'] == valeur:\n                return hist\n            r['fin'] = d\n    hist.append({'id': id, 'v': valeur, 'debut': d, 'fin': None})\n    return hist",
  "Trouve la ligne ouverte (fin None). Même valeur : rien. Sinon, ferme-la et ajoute la nouvelle.")

w(9, "Compter de bout en bout", "Réconciliation par comptage : bronze, silver et gold doivent s'expliquer.",
  "Écris compte(bronze, rejets, silver) : renvoie True si len(bronze) == len(rejets) + len(silver).",
  "def compte(bronze, rejets, silver):\n    # à toi\n    pass",
  "assert compte([1, 2, 3], [1], [2, 3]) is True\nassert compte([1, 2, 3], [], [2, 3]) is False",
  "def compte(bronze, rejets, silver):\n    return len(bronze) == len(rejets) + len(silver)",
  "Chaque ligne reçue est soit gardée, soit rejetée, jamais perdue.")
w(9, "Totaux de contrôle", "Comparer la somme d'un montant entre deux couches, avec une tolérance d'arrondi.",
  "Écris totaux_ok(a, b, tol=0.01) : True si abs(sum(a) - sum(b)) <= tol.",
  "def totaux_ok(a, b, tol=0.01):\n    # à toi\n    pass",
  "assert totaux_ok([0.1, 0.2], [0.3]) is True\nassert totaux_ok([10], [10.5]) is False",
  "def totaux_ok(a, b, tol=0.01):\n    return abs(sum(a) - sum(b)) <= tol",
  "0.1 + 0.2 ne vaut pas exactement 0.3 en informatique : d'où la tolérance.")
w(9, "Rapport de réconciliation", "Le rapport classique : manquants, en trop, écarts de valeur.",
  "Écris reco(src, cible) : deux dictionnaires {id: montant}. Renvoie {'manquants', 'en_trop', 'ecarts'} (listes triées d'ids).",
  "def reco(src, cible):\n    # à toi\n    pass",
  "assert reco({1: 10, 2: 20, 3: 30}, {2: 20, 3: 31, 4: 40}) == {'manquants': [1], 'en_trop': [4], 'ecarts': [3]}",
  "def reco(src, cible):\n    return {'manquants': sorted(set(src) - set(cible)), 'en_trop': sorted(set(cible) - set(src)), 'ecarts': sorted(k for k in set(src) & set(cible) if src[k] != cible[k])}",
  "Trois ensembles : src - cible, cible - src, et les communs dont la valeur diffère.")

w(10, "Pipeline bronze → silver", "On enchaîne : découper, typer, écarter les lignes invalides.",
  "Écris to_silver(lignes) : en-tête 'id;prime'. Renvoie (lignes valides {'id': int, 'prime': float}, nombre rejetées). Rejet si la prime n'est pas un nombre ou est négative.",
  "def to_silver(lignes):\n    # à toi\n    pass",
  "assert to_silver(['id;prime', '1;10', '2;abc', '3;-5', '4;2,5']) == ([{'id': 1, 'prime': 10.0}, {'id': 4, 'prime': 2.5}], 2)",
  "def to_silver(lignes):\n    ok, rej = [], 0\n    for l in lignes[1:]:\n        i, p = l.split(';')\n        try:\n            v = float(p.replace(',', '.'))\n        except ValueError:\n            rej += 1\n            continue\n        if v < 0:\n            rej += 1\n            continue\n        ok.append({'id': int(i), 'prime': v})\n    return ok, rej",
  "Boucle sur lignes[1:], try/except pour le float, puis un test v < 0.")
w(10, "Pipeline silver → gold", "Gold : un indicateur prêt à lire.",
  "Écris to_gold(silver) : silver = liste de {'produit', 'prime'}. Renvoie une liste [{'produit', 'total', 'n'}] triée par produit.",
  "def to_gold(silver):\n    # à toi\n    pass",
  "s = [{'produit': 'vie', 'prime': 10}, {'produit': 'auto', 'prime': 5}, {'produit': 'vie', 'prime': 2}]\nassert to_gold(s) == [{'produit': 'auto', 'total': 5, 'n': 1}, {'produit': 'vie', 'total': 12, 'n': 2}]",
  "def to_gold(silver):\n    t = {}\n    for r in silver:\n        g = t.setdefault(r['produit'], {'produit': r['produit'], 'total': 0, 'n': 0})\n        g['total'] += r['prime']\n        g['n'] += 1\n    return [t[k] for k in sorted(t)]",
  "setdefault crée le groupe la première fois, puis on cumule total et n.")
w(10, "Le rapport de run", "Un pipeline sérieux publie son rapport : lu, rejeté, écrit, taux de rejet.",
  "Écris rapport(lu, rejete) : renvoie {'lu': lu, 'rejete': rejete, 'ecrit': lu - rejete, 'taux_rejet': arrondi à 1 décimale en %} (0 si lu = 0).",
  "def rapport(lu, rejete):\n    # à toi\n    pass",
  "assert rapport(200, 3) == {'lu': 200, 'rejete': 3, 'ecrit': 197, 'taux_rejet': 1.5}\nassert rapport(0, 0)['taux_rejet'] == 0",
  "def rapport(lu, rejete):\n    return {'lu': lu, 'rejete': rejete, 'ecrit': lu - rejete, 'taux_rejet': round(rejete / lu * 100, 1) if lu else 0}",
  "round(rejete / lu * 100, 1) if lu else 0.")

XW = []
def xw(title, task, starter, tests, solution):
    XW.append(dict(title=title, task=task, starter=D(starter), tests=D(tests), solution=D(solution)))
xw("Ingestion contrôlée", "Écris ingere(lignes) : en-tête 'id;email'. Renvoie (lignes {'id': int, 'email': minuscule sans espaces}, rejets) en écartant les emails vides et les id en double (garder la première).",
   "def ingere(lignes):\n    # à toi\n    pass",
   "assert ingere(['id;email', '1; A@X.BE', '2;', '1;b@x.be', '3;c@x.be']) == ([{'id': 1, 'email': 'a@x.be'}, {'id': 3, 'email': 'c@x.be'}], 2)",
   "def ingere(lignes):\n    ok, vus, rej = [], set(), 0\n    for l in lignes[1:]:\n        i, e = l.split(';')\n        i, e = int(i), e.strip().lower()\n        if not e or i in vus:\n            rej += 1\n            continue\n        vus.add(i)\n        ok.append({'id': i, 'email': e})\n    return ok, rej")
xw("MERGE avec métriques", "Écris merge_run(cible, source) : dictionnaires {id: valeur}. Renvoie (nouvelle cible, {'maj': n, 'ins': n}) sans modifier cible. Une clé à la même valeur ne compte pas comme mise à jour.",
   "def merge_run(cible, source):\n    # à toi\n    pass",
   "c = {1: 'a', 2: 'b'}\nout, m = merge_run(c, {1: 'a', 2: 'B', 3: 'c'})\nassert out == {1: 'a', 2: 'B', 3: 'c'} and m == {'maj': 1, 'ins': 1} and c == {1: 'a', 2: 'b'}",
   "def merge_run(cible, source):\n    out, m = dict(cible), {'maj': 0, 'ins': 0}\n    for k, v in source.items():\n        if k not in out:\n            m['ins'] += 1\n        elif out[k] != v:\n            m['maj'] += 1\n        out[k] = v\n    return out, m")
xw("Réconciliation bronze / gold", "Écris controle(bronze, gold) : bronze = liste de {'produit', 'prime'}, gold = {produit: total}. Renvoie la liste triée des produits dont le total diffère (tolérance 0.01), y compris ceux absents d'un côté.",
   "def controle(bronze, gold):\n    # à toi\n    pass",
   "b = [{'produit': 'vie', 'prime': 10}, {'produit': 'auto', 'prime': 5}, {'produit': 'sante', 'prime': 1}]\nassert controle(b, {'vie': 10, 'auto': 6, 'moto': 2}) == ['auto', 'moto', 'sante']",
   "def controle(bronze, gold):\n    t = {}\n    for r in bronze:\n        t[r['produit']] = t.get(r['produit'], 0) + r['prime']\n    return sorted(k for k in set(t) | set(gold) if abs(t.get(k, 0) - gold.get(k, 0)) > 0.01)")

# ---------------- Vérifications ----------------
def check_read(item, tag):
    if len(set(item["options"])) != len(item["options"]):
        errors.append(f"{tag}: options en double")
def check_fill(item, tag):
    assert item["code"].count("___") == 1, tag
    if len(set(item["options"])) != len(item["options"]):
        errors.append(f"{tag}: options en double")
    if not item["exe"]:
        return
    for j, o in enumerate(item["options"]):
        got = run(item["code"].replace("___", o))
        if j == item["answer"] and got != item["want"]:
            errors.append(f"{tag}: bonne option donne {got!r} au lieu de {item['want']!r}")
        if j != item["answer"] and got == item["want"]:
            errors.append(f"{tag}: option fausse {o!r} donne aussi le bon résultat")
def check_write(item, tag):
    res = run(item["solution"] + "\n" + item["tests"])
    if res != "":
        errors.append(f"{tag}: la solution ne passe pas les tests : {res}")
    if run(item["starter"] + "\n" + item["tests"]) == "":
        errors.append(f"{tag}: le code de départ passe déjà les tests")

for x in R: check_read(x, f"lire {x['lv']}.{x['title']}")
for i, x in enumerate(XR + XD): check_read(x, f"examen/entraînement {i + 1}")
assert len(XR) == 12 and len(XD) == 12, (len(XR), len(XD))
for x in XD:
    if any(x["q"] == y["q"] and x["code"] == y["code"] for y in XR + R): errors.append("entraînement non inédit")
for x in C: check_fill(x, f"compléter {x['lv']}.{x['title']}")
for i, x in enumerate(XC): check_fill(x, f"examen compléter {i + 1}")
for x in W: check_write(x, f"écrire {x['lv']}.{x['title']}")
for i, x in enumerate(XW): check_write(x, f"examen écrire {i + 1}")
assert len(XC) == 12 and len(XW) == 3
for name, arr in (("lire", R), ("compléter", C), ("écrire", W)):
    assert len(arr) == 30, (name, len(arr))
    for lv in range(1, 11):
        assert sum(1 for x in arr if x["lv"] == lv) == 3, (name, lv)
for txt in json.dumps([R, XR, XD, C, XC, W, XW], ensure_ascii=False).split('"'):
    if "—" in txt or "–" in txt: errors.append("tiret long : " + txt[:60])
if errors:
    print("\n".join(errors)); sys.exit(1)

# ---------------- Export JS ----------------
def ids(prefix, arr):
    n = {}
    for x in arr:
        n[x["lv"]] = n.get(x["lv"], 0) + 1
        x["id"] = f"{prefix}{x['lv']:02d}{'abc'[n[x['lv']] - 1]}"
ids("lkr", R); ids("lkc", C); ids("lkw", W)
def strip_none(d): return {k: v for k, v in d.items() if v is not None}
grade1 = dict(n=1, key="vlk1", name="Débutant", verb="Comprendre le lakehouse", kanji="初", color="--ai", levels=LV1,
              intro="Lake, Delta, medallion, Unity Catalog, lecture de PySpark : tu comprends comment un lakehouse Databricks est construit et pourquoi. Pont permanent avec le SQL et la migration. Examen : 12 questions inédites, 10 pour passer.",
              lessons=[strip_none(dict(id=x["id"], lv=x["lv"], title=x["title"], quiz=True, base=x["base"], code=x["code"], q=x["q"], options=x["options"], answer=x["answer"], explain=x["explain"])) for x in R],
              exam=dict(kind="quiz", pass_=10, items=[strip_none(dict(code=x["code"], q=x["q"], options=x["options"], answer=x["answer"])) for x in XR]),
              drill=[strip_none(dict(code=x["code"], q=x["q"], options=x["options"], answer=x["answer"], explain=x["explain"])) for x in XD])
grade2 = dict(n=2, key="vlk2", name="Intermédiaire", verb="Compléter un pipeline", kanji="中", color="--fin", levels=LV2,
              intro="Les gestes d'un pipeline (ingérer, typer, dédoublonner, agréger, réconcilier, MERGE, versions, expectations) en Python, comme en PySpark, puis la syntaxe Delta SQL. Chaque trou est vérifié en exécutant le code. Examen : 12 trous inédits, 10 pour passer.",
              lessons=[strip_none(dict(id=x["id"], lv=x["lv"], title=x["title"], quiz=True, base=x["base"], code=x["code"], want=x["want"], q=Q_FILL, options=x["options"], answer=x["answer"], explain=x["explain"])) for x in C],
              exam=dict(kind="quiz", pass_=10, items=[strip_none(dict(code=x["code"], want=x["want"], q=Q_FILL, options=x["options"], answer=x["answer"])) for x in XC]))
grade3 = dict(n=3, key="vlk3", name="Master", verb="Construire un pipeline", kanji="上", color="--accent", levels=LV3, runner="py",
              intro="Tu écris un pipeline medallion complet : bronze, silver, gold, expectations, MERGE, SCD2, réconciliation et rapport de run. Tests exécutés avec le vrai Python sur ton téléphone. Examen : 3 scripts, sans indice.",
              lessons=[dict(id=x["id"], lv=x["lv"], title=x["title"], base=x["base"], task=x["task"], starter=x["starter"], tests=x["tests"], hint=x["hint"], **({"pkgs": x["pkgs"]} if x["pkgs"] else {})) for x in W],
              exam=dict(kind="write", pass_=3, items=[dict(id=f"lkx{i + 1}", title=x["title"], task=x["task"], starter=x["starter"], tests=x["tests"]) for i, x in enumerate(XW)]))
for g in (grade1, grade2, grade3):
    g["exam"]["pass"] = g["exam"].pop("pass_")
cursus = dict(name="Voie du Lakehouse", kanji="湖", color="--ai", stat="data", diploma="免許皆伝", grades=[grade1, grade2, grade3])
js = ("// Voie du Lakehouse (Databricks, Delta Lake, PySpark, Unity Catalog) : 3 grades, 10 niveaux de 3 leçons, un examen par grade.\n"
      "// GÉNÉRÉ par tools/cursus_lake.py (le code exécutable y est vérifié, les faits viennent de la doc Databricks). Modifier le script, pas ce fichier.\n"
      "window.CURSUS = window.CURSUS || {};\nwindow.CURSUS.lake = " + json.dumps(cursus, ensure_ascii=False, indent=1) + ";\n")
open(os.path.join(ROOT, "data", "cursus-lake.js"), "w").write(js)
print("OK", len(R), len(XR), len(XD), len(C), len(XC), len(W), len(XW))
