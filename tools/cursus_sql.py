# Génère data/cursus-sql.js : la Voie du SQL en 3 grades (lire, compléter, écrire).
# Chaque réponse est vérifiée en exécutant les requêtes avec le sqlite3 de Python (même moteur que sql.js).
# Usage : python3 tools/cursus_sql.py
import json, sqlite3, sys, textwrap, os, re, math

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
D = lambda s: textwrap.dedent(s).strip("\n")
errors = []

def fmt_val(v):
    if v is None:
        return "NULL"
    return repr(v) if isinstance(v, float) else str(v)

def run(setup, query):
    """Exécute setup puis query dans une base neuve ; renvoie le résultat formaté comme affiché à João."""
    db = sqlite3.connect(":memory:")
    try:
        if setup:
            db.executescript(setup)
        rows = db.execute(query).fetchall()
    except sqlite3.Error:
        return "Une erreur"
    finally:
        db.close()
    if not rows:
        return "Aucune ligne"
    return "\n".join(" | ".join(fmt_val(v) for v in r) for r in rows)

# ---------------- Grade 1 : lire ----------------
LV1 = ["NULL et ses pièges", "Jointures externes et doublons", "GROUP BY et HAVING", "Sous-requêtes", "CASE",
       "CTE avec WITH", "Fenêtres : classer", "Fenêtres : cumuls et LAG", "Dates et textes", "Ensembles et réconciliation"]
R = []
def r(lv, title, base, setup, query, options, answer, explain, q="Que renvoie cette requête ?"):
    R.append(dict(lv=lv, title=title, base=base, setup=D(setup), query=D(query), options=options, answer=answer, explain=explain, q=q))

r(1, "COUNT(*) ou COUNT(colonne)", "COUNT(*) compte les lignes. COUNT(colonne) ne compte que les valeurs non NULL. Un texte vide '' n'est pas NULL.",
  """
  CREATE TABLE clients(id INT, email TEXT);
  INSERT INTO clients VALUES (1,'a@x.be'),(2,NULL),(3,''),(4,NULL);
  """, "SELECT COUNT(*), COUNT(email) FROM clients;",
  ["4 | 2", "4 | 4", "4 | 1"], 0, "4 lignes, et 2 emails non NULL : 'a@x.be' et ''. Le vide compte ! En contrôle de complétude, il faut traiter NULL ET '' (NULLIF(TRIM(email), '')).")
r(1, "NULL = NULL", "NULL veut dire « inconnu ». Toute comparaison avec NULL (=, <>, >) donne NULL, donc jamais vrai. Pour tester, il faut IS NULL.",
  """
  CREATE TABLE clients(id INT, email TEXT);
  INSERT INTO clients VALUES (1,'a@x.be'),(2,NULL),(3,NULL);
  """, "SELECT COUNT(*) FROM clients WHERE email = NULL;",
  ["0", "2", "Une erreur"], 0, "email = NULL n'est jamais vrai, même pour les NULL : 0 ligne, sans erreur. C'est le bug silencieux le plus fréquent dans un contrôle de qualité. Écris WHERE email IS NULL.")
r(1, "COALESCE, la première valeur connue", "COALESCE(a, b, c) renvoie la première valeur non NULL de la liste.",
  """
  CREATE TABLE contacts(id INT, tel TEXT, email TEXT);
  INSERT INTO contacts VALUES (1,'0470',NULL),(2,NULL,'b@x.be'),(3,NULL,NULL);
  """, "SELECT id, COALESCE(tel, email, 'aucun') FROM contacts ORDER BY id;",
  ["1 | 0470\n2 | b@x.be\n3 | aucun", "1 | 0470\n2 | NULL\n3 | aucun", "1 | 0470\n2 | b@x.be\n3 | NULL"], 0,
  "Pour 2, tel est NULL donc on prend email. Pour 3, tout est NULL jusqu'à 'aucun'. Parfait pour une valeur par défaut en migration.")

r(2, "LEFT JOIN garde toute la gauche", "LEFT JOIN garde chaque ligne de la table de gauche. Sans correspondance à droite, les colonnes de droite valent NULL.",
  """
  CREATE TABLE clients(id INT, nom TEXT);
  CREATE TABLE polices(id INT, client_id INT);
  INSERT INTO clients VALUES (1,'Ana'),(2,'Bob'),(3,'Cleo');
  INSERT INTO polices VALUES (10,1),(11,1),(12,3);
  """, """
  SELECT c.nom, p.id
  FROM clients c LEFT JOIN polices p ON p.client_id = c.id
  ORDER BY c.nom, p.id;
  """,
  ["Ana | 10\nAna | 11\nBob | NULL\nCleo | 12", "Ana | 10\nAna | 11\nCleo | 12", "Ana | 10\nBob | NULL\nCleo | 12"], 0,
  "Ana a deux polices donc deux lignes, Bob aucune donc une ligne avec NULL. Un JOIN simple aurait perdu Bob.")
r(2, "L'anti-jointure", "LEFT JOIN puis WHERE droite.id IS NULL : on garde ce qui n'a PAS de correspondance. C'est le contrôle des manquants.",
  """
  CREATE TABLE clients(id INT, nom TEXT);
  CREATE TABLE polices(id INT, client_id INT);
  INSERT INTO clients VALUES (1,'Ana'),(2,'Bob'),(3,'Cleo');
  INSERT INTO polices VALUES (10,1),(11,1),(12,3);
  """, """
  SELECT c.nom
  FROM clients c LEFT JOIN polices p ON p.client_id = c.id
  WHERE p.id IS NULL;
  """,
  ["Bob", "Ana\nCleo", "Aucune ligne"], 0, "Seul Bob n'a pas de police. Le même motif trouve les clients de la source absents de la cible après une migration.")
r(2, "Les doublons de jointure", "Si une clé apparaît plusieurs fois des deux côtés, la jointure multiplie les lignes : 2 contrats × 2 adresses = 4 lignes.",
  """
  CREATE TABLE contrats(client_id INT, prime INT);
  CREATE TABLE adresses(client_id INT, ville TEXT);
  INSERT INTO contrats VALUES (1,100),(1,200),(2,50);
  INSERT INTO adresses VALUES (1,'Wavre'),(1,'Namur'),(2,'Gand');
  """, """
  SELECT SUM(k.prime)
  FROM contrats k JOIN adresses a ON a.client_id = k.client_id;
  """,
  ["650", "350", "700"], 0, "Le client 1 a 2 contrats et 2 adresses : chaque prime est comptée deux fois (600), plus 50. Le vrai total est 350. Un total gonflé après jointure, c'est souvent ça.")

r(3, "Compter par groupe", "GROUP BY fait un paquet par valeur. COUNT(*) compte les lignes de chaque paquet.",
  """
  CREATE TABLE sinistres(id INT, type TEXT);
  INSERT INTO sinistres VALUES (1,'auto'),(2,'auto'),(3,'habitation'),(4,'vie');
  """, "SELECT type, COUNT(*) FROM sinistres GROUP BY type ORDER BY type;",
  ["auto | 2\nhabitation | 1\nvie | 1", "auto | 2\nhabitation | 1", "auto | 1\nauto | 1\nhabitation | 1\nvie | 1"], 0, "Un paquet par type, une ligne par paquet.")
r(3, "HAVING filtre les groupes", "WHERE filtre les lignes AVANT le regroupement. HAVING filtre les groupes APRÈS, sur un agrégat.",
  """
  CREATE TABLE sinistres(id INT, type TEXT, montant INT);
  INSERT INTO sinistres VALUES (1,'auto',500),(2,'auto',700),(3,'habitation',800),(4,'habitation',100),(5,'vie',1500);
  """, """
  SELECT type FROM sinistres
  GROUP BY type
  HAVING SUM(montant) > 1000
  ORDER BY type;
  """,
  ["auto\nvie", "vie", "auto\nhabitation\nvie"], 0, "Sommes : auto 1200, habitation 900, vie 1500. Aucun sinistre auto ne dépasse 1000 seul, mais leur somme oui.")
r(3, "AVG ignore les NULL", "AVG, SUM, MIN et MAX ignorent les NULL. AVG divise par le nombre de valeurs connues, pas par le nombre de lignes.",
  """
  CREATE TABLE t(montant INT);
  INSERT INTO t VALUES (100),(200),(NULL),(300);
  """, "SELECT AVG(montant) FROM t;",
  ["200.0", "150.0", "NULL"], 0, "(100 + 200 + 300) / 3 = 200. Si le NULL voulait dire 0, il faut COALESCE(montant, 0) : la moyenne tomberait à 150. C'est une décision métier à documenter.")

r(4, "Comparer à la moyenne", "Une sous-requête entre parenthèses peut renvoyer une seule valeur, utilisable dans un WHERE.",
  """
  CREATE TABLE polices(id INT, prime INT);
  INSERT INTO polices VALUES (1,100),(2,200),(3,600);
  """, "SELECT id FROM polices WHERE prime > (SELECT AVG(prime) FROM polices);",
  ["3", "2\n3", "1\n2"], 0, "La moyenne vaut 300 : seule la police 3 la dépasse.")
r(4, "IN avec une sous-requête", "x IN (SELECT ...) est vrai si x apparaît au moins une fois dans la liste. Les doublons de la liste ne multiplient rien.",
  """
  CREATE TABLE clients(id INT);
  CREATE TABLE sinistres(client_id INT);
  INSERT INTO clients VALUES (1),(2),(3);
  INSERT INTO sinistres VALUES (1),(1),(3);
  """, "SELECT COUNT(*) FROM clients WHERE id IN (SELECT client_id FROM sinistres);",
  ["2", "3", "1"], 0, "Clients 1 et 3. Contrairement à une jointure, IN ne duplique pas le client 1.")
r(4, "Le piège du NOT IN", "Si la liste d'un NOT IN contient un NULL, le test n'est jamais vrai : la requête ne renvoie rien.",
  """
  CREATE TABLE clients(id INT);
  CREATE TABLE resilies(client_id INT);
  INSERT INTO clients VALUES (1),(2),(3);
  INSERT INTO resilies VALUES (1),(NULL);
  """, "SELECT COUNT(*) FROM clients WHERE id NOT IN (SELECT client_id FROM resilies);",
  ["0", "2", "1"], 0, "2 NOT IN (1, NULL) revient à 2 <> 1 AND 2 <> NULL, et 2 <> NULL est inconnu. Résultat : 0. Préfère NOT EXISTS ou un anti-join.")

r(5, "Classer avec CASE", "CASE teste les WHEN dans l'ordre et s'arrête au premier vrai.",
  """
  CREATE TABLE polices(id INT, prime INT);
  INSERT INTO polices VALUES (1,600),(2,200),(3,50);
  """, """
  SELECT id,
    CASE WHEN prime >= 500 THEN 'haut'
         WHEN prime >= 200 THEN 'moyen'
         ELSE 'bas' END
  FROM polices ORDER BY id;
  """,
  ["1 | haut\n2 | moyen\n3 | bas", "1 | haut\n2 | bas\n3 | bas", "1 | moyen\n2 | moyen\n3 | bas"], 0, "600 tombe dans le premier WHEN, 200 dans le second (>= inclut 200), 50 dans le ELSE.")
r(5, "CASE sans ELSE", "Sans ELSE, une ligne qui ne correspond à aucun WHEN reçoit NULL.",
  """
  CREATE TABLE polices(id INT, statut TEXT);
  INSERT INTO polices VALUES (1,'A'),(2,'X'),(3,'R');
  """, """
  SELECT id,
    CASE WHEN statut = 'A' THEN 'actif'
         WHEN statut = 'R' THEN 'résilié' END
  FROM polices ORDER BY id;
  """,
  ["1 | actif\n2 | NULL\n3 | résilié", "1 | actif\n2 | X\n3 | résilié", "1 | actif\n3 | résilié"], 0, "Le code X n'est pas prévu : NULL, et la ligne reste. En migration, un ELSE 'INCONNU' rend ces codes visibles au lieu de les cacher.")
r(5, "Compter avec CASE", "SUM(CASE WHEN condition THEN 1 ELSE 0 END) compte les lignes qui respectent la condition, à côté d'autres agrégats.",
  """
  CREATE TABLE clients(id INT, email TEXT);
  INSERT INTO clients VALUES (1,'a@x.be'),(2,NULL),(3,'c@x.be'),(4,NULL),(5,'e@x.be');
  """, "SELECT SUM(CASE WHEN email IS NULL THEN 1 ELSE 0 END), COUNT(*) FROM clients;",
  ["2 | 5", "3 | 5", "2 | 3"], 0, "2 emails NULL sur 5 lignes, en une seule lecture de la table. La base de tout rapport de qualité.")

r(6, "Nommer une étape", "WITH nom AS (SELECT ...) crée une table temporaire nommée, utilisable dans la requête qui suit.",
  """
  CREATE TABLE sinistres(id INT, montant INT);
  INSERT INTO sinistres VALUES (1,500),(2,1200),(3,3000),(4,1000);
  """, """
  WITH gros AS (
    SELECT * FROM sinistres WHERE montant > 1000
  )
  SELECT COUNT(*) FROM gros;
  """,
  ["2", "3", "4"], 0, "1200 et 3000. 1000 n'est pas strictement supérieur à 1000.")
r(6, "Agréger puis filtrer", "Une CTE peut agréger ; la requête finale filtre sur le résultat comme sur une vraie table.",
  """
  CREATE TABLE sinistres(client_id INT, montant INT);
  INSERT INTO sinistres VALUES (1,800),(1,400),(2,900),(3,1500);
  """, """
  WITH tot AS (
    SELECT client_id, SUM(montant) AS s FROM sinistres GROUP BY client_id
  )
  SELECT client_id, s FROM tot WHERE s > 1000 ORDER BY client_id;
  """,
  ["1 | 1200\n3 | 1500", "3 | 1500", "1 | 1200\n2 | 900\n3 | 1500"], 0, "Le client 1 totalise 1200. C'est l'équivalent lisible d'un HAVING, et on peut continuer à enchaîner les étapes.")
r(6, "Plusieurs CTE", "On enchaîne plusieurs CTE séparées par des virgules. Chacune peut utiliser les précédentes.",
  """
  CREATE TABLE src(id INT);
  CREATE TABLE cible(id INT);
  INSERT INTO src VALUES (1),(2),(3),(4);
  INSERT INTO cible VALUES (1),(2),(5);
  """, """
  WITH a AS (SELECT id FROM src),
       b AS (SELECT id FROM cible)
  SELECT (SELECT COUNT(*) FROM a),
         (SELECT COUNT(*) FROM b),
         (SELECT COUNT(*) FROM a WHERE id NOT IN (SELECT id FROM b));
  """,
  ["4 | 3 | 2", "4 | 3 | 1", "4 | 3 | 3"], 0, "4 en source, 3 en cible, mais 2 manquants (3 et 4) : la cible contient un 5 en trop. Une différence de comptage de 1 cachait 2 manquants et 1 intrus.")

r(7, "ROW_NUMBER", "ROW_NUMBER() OVER (ORDER BY ...) numérote les lignes 1, 2, 3 selon un ordre, sans regrouper.",
  """
  CREATE TABLE polices(nom TEXT, prime INT);
  INSERT INTO polices VALUES ('Ana',300),('Bob',500),('Cleo',100);
  """, """
  SELECT nom, ROW_NUMBER() OVER (ORDER BY prime DESC) AS rn
  FROM polices ORDER BY rn;
  """,
  ["Bob | 1\nAna | 2\nCleo | 3", "Ana | 1\nBob | 2\nCleo | 3", "Cleo | 1\nAna | 2\nBob | 3"], 0, "Prime la plus haute = 1. Une fonction de fenêtre garde toutes les lignes, contrairement à GROUP BY.")
r(7, "RANK et les ex aequo", "RANK() donne le même rang aux ex aequo puis saute des places. DENSE_RANK() ne saute pas.",
  """
  CREATE TABLE scores(nom TEXT, score INT);
  INSERT INTO scores VALUES ('Ana',90),('Bob',90),('Cleo',80);
  """, """
  SELECT nom, RANK() OVER (ORDER BY score DESC)
  FROM scores ORDER BY nom;
  """,
  ["Ana | 1\nBob | 1\nCleo | 3", "Ana | 1\nBob | 1\nCleo | 2", "Ana | 1\nBob | 2\nCleo | 3"], 0, "Deux premiers ex aequo, donc Cleo est 3e. Avec DENSE_RANK elle serait 2e, avec ROW_NUMBER Bob serait 2e.")
r(7, "PARTITION BY : la dernière version", "PARTITION BY recommence la numérotation pour chaque valeur. rn = 1 avec ORDER BY ... DESC garde la plus récente par clé.",
  """
  CREATE TABLE versions(client_id INT, version INT, ville TEXT);
  INSERT INTO versions VALUES (1,1,'Wavre'),(1,2,'Namur'),(2,1,'Gand');
  """, """
  SELECT client_id, ville FROM (
    SELECT *, ROW_NUMBER() OVER (
      PARTITION BY client_id ORDER BY version DESC) AS rn
    FROM versions)
  WHERE rn = 1 ORDER BY client_id;
  """,
  ["1 | Namur\n2 | Gand", "1 | Wavre\n2 | Gand", "1 | Namur"], 0, "Pour le client 1, la version 2 (Namur) reçoit rn = 1. C'est LE motif de dédoublonnage en migration.")

r(8, "Le cumul avec SUM OVER", "SUM(x) OVER (ORDER BY ...) fait un total cumulé : chaque ligne additionne toutes les précédentes et elle-même.",
  """
  CREATE TABLE paiements(mois INT, montant INT);
  INSERT INTO paiements VALUES (1,100),(2,50),(3,200);
  """, "SELECT mois, SUM(montant) OVER (ORDER BY mois) FROM paiements ORDER BY mois;",
  ["1 | 100\n2 | 150\n3 | 350", "1 | 350\n2 | 350\n3 | 350", "1 | 100\n2 | 50\n3 | 200"], 0, "100, puis 100 + 50, puis 150 + 200. Sans ORDER BY dans le OVER, chaque ligne aurait le total 350.")
r(8, "Le total du groupe sur chaque ligne", "SUM(x) OVER (PARTITION BY g), sans ORDER BY, met le total du groupe sur chaque ligne du groupe.",
  """
  CREATE TABLE sinistres(id INT, type TEXT, montant INT);
  INSERT INTO sinistres VALUES (1,'auto',100),(2,'auto',300),(3,'vie',50);
  """, "SELECT id, SUM(montant) OVER (PARTITION BY type) FROM sinistres ORDER BY id;",
  ["1 | 400\n2 | 400\n3 | 50", "1 | 100\n2 | 400\n3 | 50", "1 | 450\n2 | 450\n3 | 450"], 0, "Chaque sinistre auto voit le total auto (400). Pratique pour calculer une part : montant / total du groupe.")
r(8, "LAG : la ligne d'avant", "LAG(x) OVER (ORDER BY ...) lit la valeur de la ligne précédente. Pour la première ligne, il n'y en a pas : NULL.",
  """
  CREATE TABLE soldes(mois INT, montant INT);
  INSERT INTO soldes VALUES (1,100),(2,150),(3,120);
  """, "SELECT mois, montant - LAG(montant) OVER (ORDER BY mois) FROM soldes ORDER BY mois;",
  ["1 | NULL\n2 | 50\n3 | -30", "1 | 0\n2 | 50\n3 | -30", "1 | NULL\n2 | 50\n3 | 30"], 0, "150 - 100 = 50, 120 - 150 = -30. Le premier mois n'a pas de précédent. Idéal pour repérer une variation anormale d'un mois à l'autre.")

r(9, "Une date mal formatée", "SQLite stocke les dates en texte. Au format ISO 'AAAA-MM-JJ', l'ordre du texte est l'ordre des dates. Un autre format casse les comparaisons.",
  """
  CREATE TABLE polices(id INT, debut TEXT);
  INSERT INTO polices VALUES (1,'2024-07-01'),(2,'2023-12-31'),(3,'01/09/2024');
  """, "SELECT COUNT(*) FROM polices WHERE debut > '2024-06-01';",
  ["1", "2", "Une erreur"], 0, "'01/09/2024' commence par '0', plus petit que '2' : comparé comme du texte, il échoue alors qu'il tombe après juin 2024. Pas d'erreur, juste un résultat faux : il faut contrôler le format avant de migrer.")
r(9, "Écart entre deux dates", "julianday(d) transforme une date en nombre de jours. La différence de deux julianday donne un écart en jours (un nombre à virgule).",
  """
  CREATE TABLE sinistres(id INT, survenu TEXT, declare TEXT);
  INSERT INTO sinistres VALUES (1,'2024-02-01','2024-03-01'),(2,'2024-12-30','2025-01-02');
  """, "SELECT id, julianday(declare) - julianday(survenu) FROM sinistres ORDER BY id;",
  ["1 | 29.0\n2 | 3.0", "1 | 30.0\n2 | 3.0", "1 | 29.0\n2 | -362.0"], 0, "2024 est bissextile : février a 29 jours. Le passage d'année est géré. Le délai de déclaration d'un sinistre se calcule comme ça.")
r(9, "Nettoyer avant de compter", "TRIM enlève les espaces autour, UPPER met en majuscules. Sans nettoyage, ' Wavre' et 'WAVRE' sont deux valeurs différentes.",
  """
  CREATE TABLE clients(id INT, ville TEXT);
  INSERT INTO clients VALUES (1,' Wavre'),(2,'WAVRE'),(3,'wavre '),(4,'Namur');
  """, "SELECT COUNT(DISTINCT UPPER(TRIM(ville))) FROM clients;",
  ["2", "4", "3"], 0, "Après nettoyage : WAVRE et NAMUR. COUNT(DISTINCT ville) brut aurait dit 4. Normaliser avant de comparer, c'est la règle d'or de la réconciliation.")

r(10, "UNION ou UNION ALL", "UNION empile deux résultats et supprime les doublons. UNION ALL empile tout, doublons compris.",
  """
  CREATE TABLE src(id INT);
  CREATE TABLE cible(id INT);
  INSERT INTO src VALUES (1),(2),(3);
  INSERT INTO cible VALUES (2),(3),(4);
  """, "SELECT COUNT(*) FROM (SELECT id FROM src UNION SELECT id FROM cible);",
  ["4", "6", "2"], 0, "Valeurs distinctes : 1, 2, 3, 4. Avec UNION ALL, on aurait 6.")
r(10, "EXCEPT : les manquants", "A EXCEPT B renvoie les lignes de A absentes de B. L'ordre compte : B EXCEPT A donne l'inverse.",
  """
  CREATE TABLE src(id INT);
  CREATE TABLE cible(id INT);
  INSERT INTO src VALUES (1),(2),(3),(4);
  INSERT INTO cible VALUES (2),(4),(5);
  """, "SELECT id FROM src EXCEPT SELECT id FROM cible ORDER BY id;",
  ["1\n3", "5", "1\n3\n5"], 0, "1 et 3 sont en source mais pas en cible : les manquants. Le 5 (en trop dans la cible) sortirait avec cible EXCEPT src.")
r(10, "Quand les totaux mentent", "Un contrôle de réconciliation compare des comptes et des sommes entre source et cible. C'est nécessaire, mais pas suffisant.",
  """
  CREATE TABLE src(id INT, montant INT);
  CREATE TABLE cible(id INT, montant INT);
  INSERT INTO src VALUES (1,100),(2,200),(3,300);
  INSERT INTO cible VALUES (1,100),(2,250),(4,250);
  """, """
  SELECT (SELECT COUNT(*) FROM src) - (SELECT COUNT(*) FROM cible),
         (SELECT SUM(montant) FROM src) - (SELECT SUM(montant) FROM cible);
  """,
  ["0 | 0", "1 | 50", "0 | 50"], 0, "Comptes et sommes identiques, et pourtant : l'id 3 manque, l'id 4 est en trop et le montant de l'id 2 a changé. Après les totaux, toujours un contrôle ligne à ligne (EXCEPT ou anti-join).")

XR = []
def xr(setup, query, options, answer, q="Que renvoie cette requête ?"):
    XR.append(dict(setup=D(setup), query=D(query), options=options, answer=answer, q=q))
xr("""
CREATE TABLE clients(id INT, ville TEXT);
INSERT INTO clients VALUES (1,'Wavre'),(2,'Namur'),(3,NULL),(4,'Wavre');
""", "SELECT COUNT(DISTINCT ville) FROM clients;", ["2", "3", "4"], 0)
xr("", "SELECT 7 / 2, 7 / 2.0;", ["3 | 3.5", "3.5 | 3.5", "3 | 3"], 0)
xr("", "SELECT NULL + 5, 'a' || NULL;", ["NULL | NULL", "5 | a", "5 | NULL"], 0)
xr("""
CREATE TABLE clients(id INT, nom TEXT);
CREATE TABLE polices(id INT, client_id INT, type TEXT);
INSERT INTO clients VALUES (1,'Ana'),(2,'Bob');
INSERT INTO polices VALUES (10,1,'auto'),(11,2,'vie');
""", """
SELECT c.nom, p.id
FROM clients c LEFT JOIN polices p
  ON p.client_id = c.id AND p.type = 'auto'
ORDER BY c.nom;
""", ["Ana | 10\nBob | NULL", "Ana | 10", "Ana | 10\nBob | 11"], 0)
xr("""
CREATE TABLE contacts(email TEXT);
INSERT INTO contacts VALUES ('a'),('b'),('a'),('c'),('b'),('a');
""", """
SELECT email, COUNT(*) FROM contacts
GROUP BY email HAVING COUNT(*) > 1
ORDER BY email;
""", ["a | 3\nb | 2", "a | 3", "a | 2\nb | 1"], 0)
xr("""
CREATE TABLE clients(id INT, nom TEXT);
CREATE TABLE sinistres(id INT, client_id INT);
INSERT INTO clients VALUES (1,'Ana'),(2,'Bob'),(3,'Cleo');
INSERT INTO sinistres VALUES (50,2);
""", """
SELECT nom FROM clients c
WHERE NOT EXISTS (SELECT 1 FROM sinistres s WHERE s.client_id = c.id)
ORDER BY nom;
""", ["Ana\nCleo", "Bob", "Ana\nBob\nCleo"], 0)
xr("""
CREATE TABLE t(m INT);
INSERT INTO t VALUES (800);
""", """
SELECT CASE WHEN m > 100 THEN 'A'
            WHEN m > 500 THEN 'B'
            ELSE 'C' END
FROM t;
""", ["A", "B", "C"], 0)
xr("""
CREATE TABLE t(score INT);
INSERT INTO t VALUES (50),(70),(70),(40);
""", """
SELECT score, DENSE_RANK() OVER (ORDER BY score DESC)
FROM t ORDER BY score DESC;
""", ["70 | 1\n70 | 1\n50 | 2\n40 | 3", "70 | 1\n70 | 1\n50 | 3\n40 | 4", "70 | 1\n70 | 2\n50 | 3\n40 | 4"], 0)
xr("""
CREATE TABLE v(id INT, debut TEXT);
INSERT INTO v VALUES (1,'2023-01-01'),(2,'2024-01-01'),(3,'2025-01-01');
""", "SELECT id, LEAD(debut) OVER (ORDER BY debut) FROM v ORDER BY id;",
   ["1 | 2024-01-01\n2 | 2025-01-01\n3 | NULL", "1 | NULL\n2 | 2023-01-01\n3 | 2024-01-01", "1 | 2024-01-01\n2 | 2025-01-01\n3 | 2025-01-01"], 0)
xr("""
CREATE TABLE t(email TEXT);
INSERT INTO t VALUES ('ana@mail.be');
""", "SELECT SUBSTR(email, INSTR(email, '@') + 1) FROM t;", ["mail.be", "@mail.be", "ana"], 0)
xr("""
CREATE TABLE src(id INT);
CREATE TABLE cible(id INT);
INSERT INTO src VALUES (1),(2),(3),(3);
INSERT INTO cible VALUES (3),(4),(2);
""", "SELECT COUNT(*) FROM (SELECT id FROM src INTERSECT SELECT id FROM cible);", ["2", "3", "5"], 0)
xr("""
CREATE TABLE s(d TEXT);
INSERT INTO s VALUES ('2023-05-01'),('2024-01-02'),('2024-12-31');
""", "SELECT strftime('%Y', d), COUNT(*) FROM s GROUP BY 1 ORDER BY 1;",
   ["2023 | 1\n2024 | 2", "2024 | 3", "05 | 1\n01 | 1\n12 | 1"], 0)

# Entraînement d'examen du grade Débutant (ajouté le 2026-12-11 : examen vsql1 perdu le 2026-12-10).
# 12 QCM inédits, un par piège de l'examen, avec explication ; vérifiés comme le reste.
XD = []
def xd(setup, query, options, answer, explain, q="Que renvoie cette requête ?"):
    XD.append(dict(setup=D(setup), query=D(query), options=options, answer=answer, explain=explain, q=q))
xd("""
CREATE TABLE polices(id INT, agent TEXT);
INSERT INTO polices VALUES (1,'Lea'),(2,NULL),(3,'Lea'),(4,'Max');
""", "SELECT COUNT(*), COUNT(agent), COUNT(DISTINCT agent) FROM polices;",
   ["4 | 3 | 2", "4 | 4 | 3", "3 | 3 | 2"], 0,
   "COUNT(*) compte les 4 lignes, COUNT(agent) saute le NULL (3), COUNT(DISTINCT agent) garde Lea et Max (2). Trois chiffres différents pour la même table : précise toujours lequel tu annonces au métier.")
xd("", "SELECT 9 / 4, 9 % 4, 9 / 4.0;", ["2 | 1 | 2.25", "2.25 | 1 | 2.25", "2 | 2 | 2.25"], 0,
   "Entre deux entiers, / coupe la virgule (2) et % donne le reste (1). Un seul décimal (4.0) et tu obtiens 2.25. Piège classique dans un taux de réussite : écris 100.0 * ok / total.")
xd("", "SELECT COALESCE(NULL, 0) + 5, NULL = NULL, NULL IS NULL;", ["5 | NULL | 1", "NULL | 1 | 1", "5 | 1 | 1"], 0,
   "COALESCE remplace le NULL par 0, donc 5. NULL = NULL ne vaut pas vrai mais NULL (inconnu) : pour tester un vide, c'est IS NULL, qui renvoie 1 (vrai).")
xd("""
CREATE TABLE clients(id INT, nom TEXT);
CREATE TABLE contrats(id INT, client_id INT);
INSERT INTO clients VALUES (1,'Ana'),(2,'Bob');
INSERT INTO contrats VALUES (10,1),(11,1),(12,3);
""", """
SELECT c.nom, COUNT(k.id)
FROM clients c LEFT JOIN contrats k ON k.client_id = c.id
GROUP BY c.nom ORDER BY c.nom;
""", ["Ana | 2\nBob | 0", "Ana | 2\nBob | 1", "Ana | 2"], 0,
   "LEFT JOIN garde Bob même sans contrat, et COUNT(k.id) compte 0 pour lui car k.id est NULL. Le contrat 12 (client 3 inconnu) disparaît : c'est un orphelin, à chercher avec une autre requête.")
xd("""
CREATE TABLE ventes(region TEXT, montant INT);
INSERT INTO ventes VALUES ('BW',100),('BW',300),('NA',50),('NA',20),('LG',500);
""", """
SELECT region, SUM(montant) FROM ventes
WHERE montant > 30
GROUP BY region HAVING SUM(montant) > 60
ORDER BY region;
""", ["BW | 400\nLG | 500", "BW | 400\nLG | 500\nNA | 70", "BW | 400\nLG | 500\nNA | 50"], 0,
   "WHERE filtre les lignes AVANT le regroupement (le 20 de NA disparaît), HAVING filtre les groupes APRÈS : NA ne fait plus que 50, sous la barre de 60.")
xd("""
CREATE TABLE src(id INT);
CREATE TABLE cible(id INT);
INSERT INTO src VALUES (1),(2),(3);
INSERT INTO cible VALUES (2),(NULL);
""", "SELECT COUNT(*) FROM src WHERE id NOT IN (SELECT id FROM cible);", ["0", "2", "1"], 0,
   "Le piège le plus sournois du SQL : un seul NULL dans la sous-requête et NOT IN ne renvoie plus rien, car « 1 <> NULL » est inconnu. Pour chercher les manquants, préfère NOT EXISTS ou un LEFT JOIN ... IS NULL.")
xd("""
CREATE TABLE t(prime INT);
INSERT INTO t VALUES (NULL),(0),(250);
""", """
SELECT prime, CASE WHEN prime IS NULL THEN 'vide'
                   WHEN prime = 0 THEN 'zéro'
                   ELSE 'ok' END
FROM t ORDER BY prime;
""", ["NULL | vide\n0 | zéro\n250 | ok", "NULL | ok\n0 | zéro\n250 | ok", "0 | zéro\n250 | ok\nNULL | vide"], 0,
   "Le CASE teste dans l'ordre et s'arrête au premier vrai. Le NULL est rattrapé par IS NULL ; sans cette ligne, il tomberait dans ELSE. Et en SQLite, ORDER BY place les NULL en premier.")
xd("""
CREATE TABLE sinistres(id INT, montant INT);
INSERT INTO sinistres VALUES (1,100),(2,900),(3,400);
""", """
WITH gros AS (SELECT * FROM sinistres WHERE montant >= 400)
SELECT COUNT(*), SUM(montant) FROM gros;
""", ["2 | 1300", "3 | 1400", "1 | 900"], 0,
   "Le WITH nomme une table temporaire (gros) qui ne garde que 900 et 400. La requête finale lit cette table : 2 lignes, 1300 au total. C'est une sous-requête, en plus lisible.")
xd("""
CREATE TABLE t(agence TEXT, prime INT);
INSERT INTO t VALUES ('A',300),('A',100),('B',200),('B',500);
""", """
SELECT agence, prime, ROW_NUMBER() OVER (PARTITION BY agence ORDER BY prime DESC)
FROM t ORDER BY agence, prime DESC;
""", ["A | 300 | 1\nA | 100 | 2\nB | 500 | 1\nB | 200 | 2", "A | 300 | 1\nA | 100 | 2\nB | 500 | 3\nB | 200 | 4", "A | 300 | 2\nA | 100 | 1\nB | 500 | 2\nB | 200 | 1"], 0,
   "PARTITION BY remet le compteur à 1 pour chaque agence. Garder « rn = 1 » donne la plus grosse prime par agence : c'est aussi la technique de dédoublonnage la plus utilisée en migration.")
xd("""
CREATE TABLE m(mois INT, total INT);
INSERT INTO m VALUES (1,100),(2,150),(3,120);
""", "SELECT mois, total - LAG(total) OVER (ORDER BY mois) FROM m ORDER BY mois;",
   ["1 | NULL\n2 | 50\n3 | -30", "1 | 0\n2 | 50\n3 | -30", "1 | 100\n2 | 50\n3 | -30"], 0,
   "LAG lit la ligne d'avant. Le mois 1 n'a pas de « mois d'avant » : LAG vaut NULL et 100 - NULL donne NULL. Si tu veux 0, entoure avec COALESCE.")
xd("", "SELECT UPPER(TRIM('  be ')) || '-' || LENGTH('Wavre');", ["BE-5", " BE -5", "be-5"], 0,
   "TRIM retire les espaces autour, UPPER met en majuscules, || colle les textes et LENGTH compte 5 lettres. Nettoyer un code pays avant de comparer, c'est la base d'un contrôle de qualité.")
xd("""
CREATE TABLE src(id INT);
CREATE TABLE cible(id INT);
INSERT INTO src VALUES (1),(2),(2),(5);
INSERT INTO cible VALUES (2),(3);
""", "SELECT id FROM src EXCEPT SELECT id FROM cible ORDER BY id;", ["1\n5", "1\n2\n5", "3"], 0,
   "EXCEPT garde ce qui est dans src mais pas dans cible, et retire les doublons au passage : 1 et 5 n'ont pas été migrés. Dans l'autre sens (cible EXCEPT src), tu trouverais les lignes en trop, ici 3.")

# Renfort du 2026-12-12 (examen vsql1 perdu à 5/12 le 2026-12-11) : 7 QCM de plus sur les pièges
# de l'examen que l'entraînement ne couvrait pas encore (égalités dans un classement, LEAD, filtre
# dans ON ou dans WHERE, ordre des WHEN, NULL dans un texte, découpe de texte, EXISTS).
xd("""
CREATE TABLE t(agent TEXT, ventes INT);
INSERT INTO t VALUES ('Ana',9),('Bob',9),('Cleo',7);
""", """
SELECT agent, RANK() OVER (ORDER BY ventes DESC),
       DENSE_RANK() OVER (ORDER BY ventes DESC)
FROM t ORDER BY agent;
""", ["Ana | 1 | 1\nBob | 1 | 1\nCleo | 3 | 2", "Ana | 1 | 1\nBob | 1 | 1\nCleo | 2 | 2", "Ana | 1 | 1\nBob | 2 | 2\nCleo | 3 | 3"], 0,
   "Ana et Bob sont à égalité : tous les deux 1er. RANK saute ensuite une place (Cleo 3e, comme aux JO), DENSE_RANK ne saute rien (Cleo 2e). ROW_NUMBER, lui, aurait départagé au hasard.")
xd("""
CREATE TABLE m(mois INT, total INT);
INSERT INTO m VALUES (1,100),(2,150),(3,120);
""", "SELECT mois, LEAD(total) OVER (ORDER BY mois) FROM m ORDER BY mois;",
   ["1 | 150\n2 | 120\n3 | NULL", "1 | NULL\n2 | 100\n3 | 150", "1 | 150\n2 | 120\n3 | 120"], 0,
   "LEAD regarde la ligne SUIVANTE (LAG, la précédente). Le dernier mois n'a pas de suivant : NULL, pas une copie de sa propre valeur.")
xd("""
CREATE TABLE clients(id INT, nom TEXT);
CREATE TABLE polices(client_id INT, type TEXT);
INSERT INTO clients VALUES (1,'Ana'),(2,'Bob');
INSERT INTO polices VALUES (1,'auto'),(2,'vie');
""", """
SELECT c.nom, p.type
FROM clients c LEFT JOIN polices p ON p.client_id = c.id
WHERE p.type = 'auto'
ORDER BY c.nom;
""", ["Ana | auto", "Ana | auto\nBob | NULL", "Ana | auto\nBob | vie"], 0,
   "Le filtre est dans WHERE, donc appliqué APRÈS la jointure : la ligne de Bob (type vie) ne passe pas et disparaît. Mis dans le ON, le même filtre aurait gardé Bob avec NULL. ON = comment joindre, WHERE = quelles lignes garder.")
xd("""
CREATE TABLE t(m INT);
INSERT INTO t VALUES (300),(50);
""", """
SELECT m, CASE WHEN m > 100 THEN 'moyen'
               WHEN m > 200 THEN 'gros'
               ELSE 'petit' END
FROM t ORDER BY m;
""", ["50 | petit\n300 | moyen", "50 | petit\n300 | gros", "50 | moyen\n300 | gros"], 0,
   "300 est bien > 200, mais il est d'abord > 100 : le CASE s'arrête au PREMIER WHEN vrai. Avec des seuils, écris toujours le plus grand en premier.")
xd("", "SELECT 'BE' || NULL, COALESCE('BE' || NULL, 'inconnu'), LENGTH('');",
   ["NULL | inconnu | 0", "BE | BE | 0", "BE | inconnu | NULL"], 0,
   "Coller un NULL à un texte donne NULL (en SQLite et en standard SQL), comme NULL + 5. COALESCE rattrape le trou. Un texte vide '', lui, existe : longueur 0, pas NULL.")
xd("""
CREATE TABLE t(email TEXT);
INSERT INTO t VALUES ('lea.dupont@assur.be');
""", "SELECT SUBSTR(email, 1, INSTR(email, '@') - 1) FROM t;", ["lea.dupont", "lea.dupont@", "assur.be"], 0,
   "INSTR donne la position du @ (11). SUBSTR(email, 1, 10) prend les 10 premiers caractères : tout ce qui est avant le @. Sans le - 1, tu garderais le @ lui-même.")
xd("""
CREATE TABLE clients(id INT, nom TEXT);
CREATE TABLE sinistres(client_id INT);
INSERT INTO clients VALUES (1,'Ana'),(2,'Bob'),(3,'Cleo');
INSERT INTO sinistres VALUES (2),(2),(3);
""", """
SELECT nom FROM clients c
WHERE EXISTS (SELECT 1 FROM sinistres s WHERE s.client_id = c.id)
ORDER BY nom;
""", ["Bob\nCleo", "Bob\nBob\nCleo", "Ana"], 0,
   "EXISTS répond juste oui ou non pour chaque client : Bob a 2 sinistres mais n'apparaît qu'une fois. Une jointure, elle, aurait doublé Bob. C'est pour ça qu'on préfère EXISTS pour filtrer sans dupliquer.")

# Renfort du 2026-12-13 (vsql1 toujours à repasser, 5/12 le 2026-12-11) : 4 pièges du grade encore
# absents de l'entraînement (UNION ou UNION ALL, cumul avec SUM OVER, jointure qui gonfle une somme, dates).
xd("""
CREATE TABLE a(id INT);
CREATE TABLE b(id INT);
INSERT INTO a VALUES (1),(2);
INSERT INTO b VALUES (2),(3);
""", "SELECT (SELECT COUNT(*) FROM (SELECT id FROM a UNION SELECT id FROM b)), (SELECT COUNT(*) FROM (SELECT id FROM a UNION ALL SELECT id FROM b));",
   ["3 | 4", "4 | 4", "3 | 3"], 0,
   "UNION colle les deux listes puis retire les doublons (le 2 n'est gardé qu'une fois : 3 lignes). UNION ALL colle tout, sans trier ni dédoublonner (4 lignes). Pour compter des lignes chargées en migration, c'est UNION ALL, sinon tu caches des doublons.")
xd("""
CREATE TABLE m(mois INT, ventes INT);
INSERT INTO m VALUES (1,10),(2,30),(3,20);
""", "SELECT mois, SUM(ventes) OVER (ORDER BY mois) FROM m ORDER BY mois;",
   ["1 | 10\n2 | 40\n3 | 60", "1 | 60\n2 | 60\n3 | 60", "1 | 10\n2 | 30\n3 | 20"], 0,
   "Avec ORDER BY dans le OVER, SUM devient un cumul : chaque mois additionne tous les mois d'avant. Sans ORDER BY, chaque ligne aurait le total général (60). Sans OVER, tu aurais une seule ligne.")
xd("""
CREATE TABLE polices(id INT, prime INT);
CREATE TABLE sinistres(police_id INT);
INSERT INTO polices VALUES (1,100),(2,200);
INSERT INTO sinistres VALUES (1),(1),(2);
""", """
SELECT SUM(p.prime)
FROM polices p JOIN sinistres s ON s.police_id = p.id;
""", ["400", "300", "200"], 0,
   "La police 1 a deux sinistres : la jointure la répète deux fois, et sa prime est comptée deux fois (100 + 100 + 200 = 400 au lieu de 300). C'est le piège n°1 d'un contrôle de totaux après migration : additionne AVANT de joindre, ou filtre avec EXISTS.")
xd("", "SELECT date('2024-01-31', '+1 day'), julianday('2024-03-01') - julianday('2024-02-01');",
   ["2024-02-01 | 29.0", "2024-01-32 | 29.0", "2024-02-01 | 28.0"], 0,
   "date() sait passer au mois suivant tout seul. Et 2024 est bissextile : février a 29 jours. julianday transforme une date en nombre de jours, donc la soustraction donne un écart en jours (un décimal, ici 29.0). Pratique pour mesurer un délai de traitement de sinistre.")

# Renfort du 2026-12-14 (rematch vsql1 toujours en attente) : moyenne avec des NULL, tri de nombres stockés en texte.
xd("""
CREATE TABLE primes(id INT, montant INT);
INSERT INTO primes VALUES (1,100),(2,NULL),(3,200);
""", "SELECT AVG(montant), SUM(montant) / COUNT(*) FROM primes;",
   ["150.0 | 100", "100.0 | 100", "150.0 | 150"], 0,
   "AVG ignore le NULL : (100 + 200) / 2 = 150.0. Mais SUM / COUNT(*) divise par les 3 lignes, NULL compris : 300 / 3 = 100. Deux « moyennes » pour la même colonne : en contrôle qualité, dis toujours si les vides comptent.")
xd("""
CREATE TABLE codes(c TEXT);
INSERT INTO codes VALUES ('9'),('10'),('2');
""", "SELECT c FROM codes ORDER BY c;",
   ["10\n2\n9", "2\n9\n10", "9\n10\n2"], 0,
   "Stockés en TEXT, les nombres se trient comme des mots, caractère par caractère : '1' passe avant '2' et '9', donc '10' arrive en premier. ORDER BY CAST(c AS INT) donnerait 2, 9, 10. Un classique après une migration où un code numérique est devenu texte.")

# ---------------- Grade 2 : compléter ----------------
LV2 = ["Dompter les NULL", "Jointures fines", "Agrégats conditionnels", "Sous-requêtes corrélées", "CTE au travail",
       "Fenêtres : partitionner", "Fenêtres : LAG, LEAD et cadres", "Textes et dates", "Opérations d'ensemble", "Contrôles de migration"]
C = []
def c(lv, title, base, setup, query, want, options, answer, explain):
    C.append(dict(lv=lv, title=title, base=base, setup=D(setup), query=D(query), want=D(want), options=options, answer=answer, explain=explain))

c(1, "Une valeur par défaut", "COALESCE(x, défaut) remplace un NULL par une valeur par défaut.",
  """
  CREATE TABLE contacts(id INT, tel TEXT);
  INSERT INTO contacts VALUES (1,'0470'),(2,NULL);
  """, "SELECT id, ___(tel, 'inconnu') FROM contacts ORDER BY id;", "1 | 0470\n2 | inconnu",
  ["COALESCE", "NULLIF", "MAX"], 0, "COALESCE prend la première valeur connue. NULLIF fait l'inverse (crée des NULL), et MAX(a, b) comparerait les deux textes.")
c(1, "Tester un NULL", "On teste un NULL avec IS NULL. Un texte vide '' n'est pas NULL.",
  """
  CREATE TABLE clients(id INT, email TEXT);
  INSERT INTO clients VALUES (1,NULL),(2,'a@x.be'),(3,NULL),(4,'');
  """, "SELECT COUNT(*) FROM clients WHERE email ___;", "2",
  ["IS NULL", "= NULL", "= ''"], 0, "= NULL ne trouve rien (0), = '' trouve seulement la ligne vide (1).")
c(1, "Transformer les vides en NULL", "NULLIF(a, b) renvoie NULL si a = b, sinon a. NULLIF(TRIM(x), '') transforme les vides et les blancs en vrais NULL.",
  """
  CREATE TABLE clients(id INT, email TEXT);
  INSERT INTO clients VALUES (1,'a@x.be'),(2,'  '),(3,NULL),(4,'b@x.be');
  """, "SELECT COUNT(NULLIF(TRIM(email), ___)) FROM clients;", "2",
  ["''", "NULL", "' '"], 0, "Après TRIM, '  ' devient '' puis NULL grâce à NULLIF : il reste 2 emails réels. Le bon réflexe avant tout taux de complétude.")

c(2, "Trouver les manquants", "Après un LEFT JOIN, une ligne sans correspondance a NULL dans les colonnes de droite.",
  """
  CREATE TABLE src(id INT);
  CREATE TABLE cible(id INT);
  INSERT INTO src VALUES (1),(2),(3);
  INSERT INTO cible VALUES (1),(3);
  """, """
  SELECT s.id
  FROM src s LEFT JOIN cible c ON c.id = s.id
  WHERE ___;
  """, "2",
  ["c.id IS NULL", "s.id IS NULL", "c.id = NULL"], 0, "On teste la colonne de DROITE. s.id n'est jamais NULL, et = NULL n'est jamais vrai.")
c(2, "Condition dans ON ou dans WHERE", "Dans un LEFT JOIN, une condition sur la table de droite se met dans le ON pour garder toutes les lignes de gauche. Dans le WHERE, elle les élimine.",
  """
  CREATE TABLE clients(id INT, nom TEXT);
  CREATE TABLE polices(id INT, client_id INT, statut TEXT);
  INSERT INTO clients VALUES (1,'Ana'),(2,'Bob');
  INSERT INTO polices VALUES (10,1,'actif'),(11,1,'résilié'),(12,2,'résilié');
  """, """
  SELECT c.nom, COUNT(p.id)
  FROM clients c LEFT JOIN polices p
    ON p.client_id = c.id ___ p.statut = 'actif'
  GROUP BY c.nom ORDER BY c.nom;
  """, "Ana | 1\nBob | 0",
  ["AND", "WHERE", "OR"], 0, "Avec WHERE, Bob disparaît (son NULL ne vaut pas 'actif'). Le LEFT JOIN redevient un JOIN sans prévenir : erreur classique dans un reporting.")
c(2, "Compter malgré les doublons de jointure", "Quand une jointure multiplie les lignes, COUNT(DISTINCT col) compte chaque valeur une seule fois.",
  """
  CREATE TABLE contrats(id INT, client_id INT);
  CREATE TABLE adresses(client_id INT, ville TEXT);
  INSERT INTO contrats VALUES (10,1),(11,1),(12,2);
  INSERT INTO adresses VALUES (1,'Wavre'),(1,'Namur'),(2,'Gand');
  """, """
  SELECT k.client_id, COUNT(___ k.id)
  FROM contrats k JOIN adresses a ON a.client_id = k.client_id
  GROUP BY k.client_id ORDER BY k.client_id;
  """, "1 | 2\n2 | 1",
  ["DISTINCT", "ALL", "*"], 0, "Sans DISTINCT, le client 1 aurait 4 contrats (2 × 2 adresses). Mieux encore : agréger chaque table AVANT de joindre.")

c(3, "Un taux de NULL", "Un taux = nombre de cas / nombre total. 100.0 force un calcul à virgule (100 / 4 en entiers donnerait 25, mais 1 / 4 donnerait 0).",
  """
  CREATE TABLE clients(id INT, email TEXT);
  INSERT INTO clients VALUES (1,NULL),(2,'a'),(3,'b'),(4,'c');
  """, "SELECT ROUND(100.0 * SUM(CASE WHEN email IS NULL THEN 1 ELSE 0 END) / ___, 1) FROM clients;", "25.0",
  ["COUNT(*)", "COUNT(email)", "100"], 0, "On divise par le total des lignes. COUNT(email) ignore les NULL et donnerait 33.3 %.")
c(3, "Plusieurs valeurs distinctes", "COUNT(DISTINCT col) compte les valeurs différentes. Dans un HAVING, il repère les clés qui ont plusieurs valeurs.",
  """
  CREATE TABLE polices(client_id INT, type TEXT);
  INSERT INTO polices VALUES (1,'auto'),(1,'auto'),(2,'auto'),(2,'vie'),(3,'vie');
  """, """
  SELECT client_id FROM polices
  GROUP BY client_id
  HAVING COUNT(___ type) > 1
  ORDER BY client_id;
  """, "2",
  ["DISTINCT", "ALL", "*"], 0, "Le client 1 a deux lignes mais un seul type. Le même motif détecte une clé qui pointe vers deux valeurs différentes : une incohérence à corriger avant migration.")
c(3, "Filtrer des groupes", "HAVING filtre sur un agrégat calculé par groupe.",
  """
  CREATE TABLE sinistres(type TEXT, montant INT);
  INSERT INTO sinistres VALUES ('auto',600),('auto',700),('vie',1200),('hab',300),('hab',400);
  """, """
  SELECT type, SUM(montant) FROM sinistres
  GROUP BY type
  HAVING ___(montant) > 1000
  ORDER BY type;
  """, "auto | 1300\nvie | 1200",
  ["SUM", "MAX", "COUNT"], 0, "Le total auto (1300) dépasse 1000, même si aucun sinistre seul ne le fait. Avec MAX, seule vie resterait.")

c(4, "EXISTS", "EXISTS (sous-requête) est vrai si la sous-requête renvoie au moins une ligne. On la relie à la ligne courante par une condition.",
  """
  CREATE TABLE clients(id INT, nom TEXT);
  CREATE TABLE sinistres(client_id INT);
  INSERT INTO clients VALUES (1,'Ana'),(2,'Bob'),(3,'Cleo');
  INSERT INTO sinistres VALUES (1),(1),(3);
  """, """
  SELECT nom FROM clients c
  WHERE ___ (SELECT 1 FROM sinistres s WHERE s.client_id = c.id)
  ORDER BY nom;
  """, "Ana\nCleo",
  ["EXISTS", "NOT EXISTS", "IN"], 0, "Les clients avec au moins un sinistre. Comme IN, EXISTS ne duplique pas Ana.")
c(4, "Réparer le NOT IN", "Un NULL dans la liste d'un NOT IN bloque tout. On l'exclut dans la sous-requête.",
  """
  CREATE TABLE clients(id INT);
  CREATE TABLE resilies(client_id INT);
  INSERT INTO clients VALUES (1),(2),(3);
  INSERT INTO resilies VALUES (1),(NULL);
  """, """
  SELECT COUNT(*) FROM clients
  WHERE id NOT IN (SELECT client_id FROM resilies WHERE ___);
  """, "2",
  ["client_id IS NOT NULL", "client_id IS NULL", "1 = 1"], 0, "Sans le NULL, la liste vaut (1) : les clients 2 et 3 restent. NOT EXISTS n'a pas ce piège.")
c(4, "Une sous-requête corrélée", "Une sous-requête corrélée utilise une colonne de la requête principale : elle est recalculée pour chaque ligne.",
  """
  CREATE TABLE sinistres(id INT, type TEXT, montant INT);
  INSERT INTO sinistres VALUES (1,'auto',100),(2,'auto',300),(3,'vie',1000),(4,'vie',2000);
  """, """
  SELECT id, montant FROM sinistres s
  WHERE montant > (SELECT AVG(montant) FROM sinistres x
                   WHERE x.type = ___)
  ORDER BY id;
  """, "2 | 300\n4 | 2000",
  ["s.type", "x.type", "'auto'"], 0, "Chaque sinistre est comparé à la moyenne de SON type (auto 200, vie 1500). x.type = x.type compare à la moyenne globale. Utile pour repérer un montant anormal dans sa catégorie.")

c(5, "Réutiliser une colonne de la CTE", "Les alias définis dans une CTE (AS s) deviennent des colonnes pour la suite.",
  """
  CREATE TABLE polices(client_id INT, prime INT);
  INSERT INTO polices VALUES (1,100),(1,200),(2,250);
  """, """
  WITH tot AS (
    SELECT client_id, SUM(prime) AS s FROM polices GROUP BY client_id
  )
  SELECT MAX(___) FROM tot;
  """, "300",
  ["s", "client_id", "COUNT(*)"], 0, "La CTE a les colonnes client_id et s. MAX(s) = le plus gros portefeuille. MAX(COUNT(*)) est interdit : on n'emboîte pas deux agrégats.")
c(5, "Un contrôle OK / KO", "Deux CTE d'une ligne chacune peuvent se combiner avec FROM a, b pour comparer leurs valeurs.",
  """
  CREATE TABLE src(id INT);
  CREATE TABLE cible(id INT);
  INSERT INTO src VALUES (1),(2),(3),(4),(5);
  INSERT INTO cible VALUES (1),(2),(3),(4);
  """, """
  WITH s AS (SELECT COUNT(*) AS n FROM src),
       c AS (SELECT COUNT(*) AS n FROM cible)
  SELECT s.n, c.n, ___ FROM s, c;
  """, "5 | 4 | KO",
  ["CASE WHEN s.n = c.n THEN 'OK' ELSE 'KO' END", "CASE WHEN s.n >= c.n THEN 'OK' ELSE 'KO' END", "s.n - c.n"], 0,
  "Un contrôle de comptage doit exiger l'égalité stricte : 'au moins autant' laisserait passer une perte de ligne.")
c(5, "Compter les lignes en trop", "Pour chaque valeur répétée n fois, il y a n - 1 lignes en trop.",
  """
  CREATE TABLE clients(email TEXT);
  INSERT INTO clients VALUES ('a'),('a'),('a'),('b'),('b'),('c');
  """, """
  WITH d AS (SELECT email, COUNT(*) AS n FROM clients GROUP BY email)
  SELECT SUM(___) FROM d WHERE n > 1;
  """, "3",
  ["n - 1", "n", "1"], 0, "a : 2 en trop, b : 1 en trop. SUM(n) compte toutes les lignes concernées (5), SUM(1) le nombre de valeurs doublonnées (2). Trois chiffres différents, à bien nommer dans un rapport.")

c(6, "Numéroter par client", "PARTITION BY recommence la numérotation pour chaque valeur de la colonne.",
  """
  CREATE TABLE adresses(client_id INT, ville TEXT, maj TEXT);
  INSERT INTO adresses VALUES (1,'Wavre','2023-01-01'),(1,'Namur','2024-05-01'),(2,'Gand','2022-03-01');
  """, """
  SELECT client_id, ville FROM (
    SELECT *, ROW_NUMBER() OVER (
      PARTITION BY client_id ORDER BY maj ___) AS rn
    FROM adresses)
  WHERE rn = 1 ORDER BY client_id;
  """, "1 | Namur\n2 | Gand",
  ["DESC", "ASC", "NULLS FIRST"], 0, "DESC met la date la plus récente en premier : rn = 1 = dernière adresse connue. ASC garderait la plus ancienne.")
c(6, "Garder tous les ex aequo", "Pour garder tous les premiers ex aequo, on filtre sur RANK() = 1 et pas sur ROW_NUMBER().",
  """
  CREATE TABLE polices(nom TEXT, prime INT);
  INSERT INTO polices VALUES ('Ana',500),('Bob',500),('Cleo',300);
  """, """
  SELECT nom FROM (
    SELECT nom, ___() OVER (ORDER BY prime DESC) AS r FROM polices)
  WHERE r = 1 ORDER BY nom;
  """, "Ana\nBob",
  ["RANK", "ROW_NUMBER", "NTILE"], 0, "ROW_NUMBER choisirait arbitrairement un seul des deux. NTILE exige un argument. Pour dédoublonner, c'est justement ROW_NUMBER qu'on veut : choisis selon ton besoin.")
c(6, "Une part dans son groupe", "x / SUM(x) OVER (PARTITION BY g) donne la part de chaque ligne dans son groupe.",
  """
  CREATE TABLE sinistres(id INT, type TEXT, montant INT);
  INSERT INTO sinistres VALUES (1,'auto',100),(2,'auto',300),(3,'vie',500);
  """, """
  SELECT id, ROUND(100.0 * montant / SUM(montant) OVER (___), 1)
  FROM sinistres ORDER BY id;
  """, "1 | 25.0\n2 | 75.0\n3 | 100.0",
  ["PARTITION BY type", "ORDER BY id", "PARTITION BY id"], 0, "Auto : 100 / 400 et 300 / 400. ORDER BY id ferait un cumul, PARTITION BY id donnerait 100 % partout.")

c(7, "La variation avec LAG", "LAG lit la ligne précédente, LEAD la suivante.",
  """
  CREATE TABLE comptes(mois INT, solde INT);
  INSERT INTO comptes VALUES (1,1000),(2,1200),(3,900);
  """, "SELECT mois, solde - ___(solde) OVER (ORDER BY mois) FROM comptes ORDER BY mois;", "1 | NULL\n2 | 200\n3 | -300",
  ["LAG", "LEAD", "FIRST_VALUE"], 0, "Solde du mois moins solde du mois d'avant. LEAD inverserait le sens, FIRST_VALUE comparerait toujours au mois 1.")
c(7, "Fin de validité avec LEAD", "LEAD(debut) donne le début de la version suivante, donc la fin de la version actuelle. PARTITION BY isole chaque client.",
  """
  CREATE TABLE hist(client_id INT, debut TEXT);
  INSERT INTO hist VALUES (1,'2023-01-01'),(1,'2024-01-01'),(2,'2023-06-01');
  """, """
  SELECT client_id, debut,
    LEAD(debut) OVER (PARTITION BY ___ ORDER BY debut)
  FROM hist ORDER BY client_id, debut;
  """, "1 | 2023-01-01 | 2024-01-01\n1 | 2024-01-01 | NULL\n2 | 2023-06-01 | NULL",
  ["client_id", "debut", "1"], 0, "La version courante a une fin NULL. Sans partition par client, la version du client 1 se fermerait avec une date du client 2 : c'est l'historisation (SCD type 2) en une ligne.")
c(7, "Une somme glissante", "ROWS BETWEEN n PRECEDING AND CURRENT ROW limite la fenêtre aux n lignes d'avant et à la ligne courante.",
  """
  CREATE TABLE ventes(jour INT, n INT);
  INSERT INTO ventes VALUES (1,10),(2,20),(3,30),(4,40);
  """, """
  SELECT jour, SUM(n) OVER (ORDER BY jour
    ROWS BETWEEN ___ PRECEDING AND CURRENT ROW)
  FROM ventes ORDER BY jour;
  """, "1 | 10\n2 | 30\n3 | 50\n4 | 70",
  ["1", "2", "UNBOUNDED"], 0, "Chaque jour + la veille : une fenêtre de 2 jours. UNBOUNDED ferait le cumul complet. Les volumes glissants servent à repérer un chargement incomplet.")

c(8, "Normaliser pour comparer", "On enchaîne les fonctions : UPPER(TRIM(x)) enlève les espaces puis met en majuscules.",
  """
  CREATE TABLE clients(id INT, ville TEXT);
  INSERT INTO clients VALUES (1,' Wavre'),(2,'WAVRE'),(3,'Namur ');
  """, "SELECT COUNT(DISTINCT ___) FROM clients;", "2",
  ["UPPER(TRIM(ville))", "UPPER(ville)", "TRIM(ville)"], 0, "Il faut les deux : UPPER seul garde les espaces, TRIM seul garde la casse. Chacun donne 3.")
c(8, "Calculer une échéance", "date(d, '+1 year') ajoute un an. Les modificateurs : '+N days', '+N months', '+N years', '-N days', ...",
  """
  CREATE TABLE polices(id INT, debut TEXT);
  INSERT INTO polices VALUES (1,'2024-03-15'),(2,'2024-12-01');
  """, "SELECT id, date(debut, ___) FROM polices ORDER BY id;", "1 | 2025-03-15\n2 | 2025-12-01",
  ["'+1 year'", "'+1 month'", "'-1 year'"], 0, "Date d'échéance annuelle d'un contrat. Le résultat reste au format ISO, donc comparable et triable.")
c(8, "Regrouper par mois", "strftime('%Y-%m', d) extrait l'année et le mois. '%m' seul mélangerait les années.",
  """
  CREATE TABLE sinistres(d TEXT);
  INSERT INTO sinistres VALUES ('2024-01-05'),('2024-01-20'),('2024-02-03'),('2025-01-10');
  """, """
  SELECT strftime(___, d) AS m, COUNT(*)
  FROM sinistres GROUP BY m ORDER BY m;
  """, "2024-01 | 2\n2024-02 | 1\n2025-01 | 1",
  ["'%Y-%m'", "'%m'", "'%Y'"], 0, "Avec '%m', janvier 2024 et janvier 2025 seraient additionnés : un piège classique dans un suivi mensuel.")

c(9, "Empiler sans perdre de lignes", "UNION ALL garde tout. UNION dédoublonne, INTERSECT garde le commun.",
  """
  CREATE TABLE a(email TEXT);
  CREATE TABLE b(email TEXT);
  INSERT INTO a VALUES ('x'),('y');
  INSERT INTO b VALUES ('y'),('z');
  """, "SELECT COUNT(*) FROM (SELECT email FROM a ___ SELECT email FROM b);", "4",
  ["UNION ALL", "UNION", "INTERSECT"], 0, "Pour fusionner deux extractions et compter ensuite les doublons, il faut UNION ALL : UNION les aurait déjà cachés.")
c(9, "Les lignes en trop dans la cible", "A EXCEPT B : ce qui est dans A et pas dans B. Pour les lignes en trop, A = la cible.",
  """
  CREATE TABLE src(id INT);
  CREATE TABLE cible(id INT);
  INSERT INTO src VALUES (1),(2),(3);
  INSERT INTO cible VALUES (2),(3),(4),(5);
  """, "SELECT id FROM ___ EXCEPT SELECT id FROM src ORDER BY id;", "4\n5",
  ["cible", "src", "src, cible"], 0, "cible EXCEPT src = les intrus. src EXCEPT src ne renvoie rien.")
c(9, "Lignes identiques des deux côtés", "Les opérations d'ensemble comparent des lignes entières : toutes les colonnes doivent être égales.",
  """
  CREATE TABLE src(id INT, montant INT);
  CREATE TABLE cible(id INT, montant INT);
  INSERT INTO src VALUES (1,100),(2,200),(3,300);
  INSERT INTO cible VALUES (1,100),(2,250),(3,300);
  """, """
  SELECT COUNT(*) FROM (
    SELECT id, montant FROM src
    ___
    SELECT id, montant FROM cible);
  """, "2",
  ["INTERSECT", "EXCEPT", "UNION"], 0, "2 lignes parfaitement migrées. L'id 2 est présent des deux côtés mais avec un montant différent, donc pas identique.")

c(10, "Écarts avec des NULL", "a <> b vaut NULL si l'un des deux est NULL : l'écart passe inaperçu. a IS NOT b traite NULL comme une valeur.",
  """
  CREATE TABLE src(id INT, montant INT);
  CREATE TABLE cible(id INT, montant INT);
  INSERT INTO src VALUES (1,100),(2,200),(3,NULL);
  INSERT INTO cible VALUES (1,100),(2,250),(3,50);
  """, """
  SELECT s.id, s.montant, c.montant
  FROM src s JOIN cible c ON c.id = s.id
  WHERE s.montant ___ c.montant
  ORDER BY s.id;
  """, "2 | 200 | 250\n3 | NULL | 50",
  ["IS NOT", "<>", "!="], 0, "Avec <> ou !=, l'id 3 (NULL devenu 50) disparaît du contrôle. En réconciliation, compare toujours avec IS NOT (IS DISTINCT FROM dans d'autres bases).")
c(10, "Totaux par type sans perdre de groupe", "Pour comparer des totaux par groupe, on agrège chaque côté puis on joint. Un LEFT JOIN garde les groupes absents de la cible.",
  """
  CREATE TABLE src(type TEXT, montant INT);
  CREATE TABLE cible(type TEXT, montant INT);
  INSERT INTO src VALUES ('auto',100),('auto',200),('vie',50);
  INSERT INTO cible VALUES ('auto',300);
  """, """
  SELECT s.type, s.tot, c.tot
  FROM (SELECT type, SUM(montant) tot FROM src GROUP BY type) s
  ___ (SELECT type, SUM(montant) tot FROM cible GROUP BY type) c
    ON c.type = s.type
  ORDER BY s.type;
  """, "auto | 300 | 300\nvie | 50 | NULL",
  ["LEFT JOIN", "JOIN", "RIGHT JOIN"], 0, "Avec JOIN, le type vie disparaîtrait et le contrôle serait vert alors qu'un produit entier n'a pas été migré.")
c(10, "Dédoublonner sur une clé normalisée", "La clé de dédoublonnage doit être normalisée, sinon ' A@X.be' et 'a@x.be' restent deux clients.",
  """
  CREATE TABLE clients(id INT, email TEXT, maj TEXT);
  INSERT INTO clients VALUES (1,'a@x.be','2024-01-01'),(2,'A@X.be ','2025-01-01'),(3,'b@x.be','2024-06-01');
  """, """
  SELECT COUNT(*) FROM (
    SELECT *, ROW_NUMBER() OVER (
      PARTITION BY ___ ORDER BY maj DESC) AS rn
    FROM clients)
  WHERE rn = 1;
  """, "2",
  ["LOWER(TRIM(email))", "email", "id"], 0, "2 personnes réelles. Sans normaliser, on chargerait 3 clients dont un doublon.")

XC = []
def xc(setup, query, want, options, answer):
    XC.append(dict(setup=D(setup), query=D(query), want=D(want), options=options, answer=answer))
xc("""
CREATE TABLE clients(email TEXT);
INSERT INTO clients VALUES (NULL),(''),('a@x.be');
""", "SELECT COUNT(*) FROM clients WHERE COALESCE(email, '') ___ '';", "2", ["=", "<>", "IS NOT"], 0)
xc("""
CREATE TABLE polices(id INT, client_id INT);
CREATE TABLE clients(id INT);
INSERT INTO polices VALUES (10,1),(11,9),(12,NULL);
INSERT INTO clients VALUES (1);
""", """
SELECT p.id
FROM polices p LEFT JOIN clients c ON c.id = p.client_id
WHERE ___
ORDER BY p.id;
""", "11\n12", ["c.id IS NULL", "p.client_id IS NULL", "c.id <> p.client_id"], 0)
xc("""
CREATE TABLE sinistres(type TEXT);
INSERT INTO sinistres VALUES ('auto'),('auto'),('auto'),('vie'),('vie'),('hab');
""", """
SELECT type, COUNT(*) FROM sinistres
GROUP BY type HAVING COUNT(*) ___ 2
ORDER BY type;
""", "auto | 3\nvie | 2", [">=", ">", "="], 0)
xc("""
CREATE TABLE clients(id INT, nom TEXT);
CREATE TABLE polices(client_id INT);
INSERT INTO clients VALUES (1,'Ana'),(2,'Bob');
INSERT INTO polices VALUES (1);
""", """
SELECT nom FROM clients c
WHERE NOT EXISTS (SELECT 1 FROM polices p WHERE p.client_id = ___)
ORDER BY nom;
""", "Bob", ["c.id", "p.client_id", "1"], 0)
xc("""
CREATE TABLE polices(client_id INT);
INSERT INTO polices VALUES (1),(1),(1),(2);
""", """
WITH t AS (SELECT client_id, COUNT(*) AS n FROM polices GROUP BY client_id)
SELECT ___ FROM t;
""", "2.0", ["AVG(n)", "COUNT(n)", "MAX(n)"], 0)
xc("""
CREATE TABLE t(nom TEXT, score INT);
INSERT INTO t VALUES ('Ana',90),('Bob',90),('Cleo',70);
""", """
SELECT nom, ___ OVER (ORDER BY score DESC)
FROM t ORDER BY score DESC, nom;
""", "Ana | 1\nBob | 1\nCleo | 2", ["DENSE_RANK()", "RANK()", "ROW_NUMBER()"], 0)
xc("""
CREATE TABLE p(mois INT, montant INT);
INSERT INTO p VALUES (1,10),(2,20),(3,30);
""", """
SELECT mois, SUM(montant) OVER (ORDER BY mois
  ROWS BETWEEN UNBOUNDED PRECEDING AND ___)
FROM p ORDER BY mois;
""", "1 | 10\n2 | 30\n3 | 60", ["CURRENT ROW", "UNBOUNDED FOLLOWING", "1 FOLLOWING"], 0)
xc("""
CREATE TABLE clients(nom TEXT);
INSERT INTO clients VALUES ('Lima');
""", "SELECT ___(nom, 1, 1) || '.' FROM clients;", "L.", ["SUBSTR", "TRIM", "REPLACE"], 0)
xc("""
CREATE TABLE p(debut TEXT, fin TEXT);
INSERT INTO p VALUES ('2024-01-01','2024-01-31');
""", "SELECT CAST(julianday(fin) - julianday(debut) AS ___) FROM p;", "30", ["INTEGER", "TEXT", "REAL"], 0)
xc("""
CREATE TABLE src(id INT);
CREATE TABLE cible(id INT);
INSERT INTO src VALUES (1),(2),(3);
INSERT INTO cible VALUES (1),(2),(9);
""", "SELECT id FROM cible ___ SELECT id FROM src ORDER BY id;", "9", ["EXCEPT", "INTERSECT", "UNION"], 0)
xc("""
CREATE TABLE src(m INT);
CREATE TABLE cible(m INT);
INSERT INTO src VALUES (100),(200);
INSERT INTO cible VALUES (150),(150);
""", """
SELECT CASE WHEN (SELECT SUM(m) FROM src) = (SELECT ___(m) FROM cible)
            THEN 'OK' ELSE 'KO' END;
""", "OK", ["SUM", "COUNT", "MAX"], 0)
xc("""
CREATE TABLE ancien(code TEXT);
CREATE TABLE mapping(ancien TEXT, nouveau TEXT);
INSERT INTO ancien VALUES ('A'),('B'),('Z');
INSERT INTO mapping VALUES ('A','AUTO'),('B','VIE');
""", """
SELECT a.code, COALESCE(m.nouveau, ___)
FROM ancien a LEFT JOIN mapping m ON m.ancien = a.code
ORDER BY a.code;
""", "A | AUTO\nB | VIE\nZ | NON MAPPÉ", ["'NON MAPPÉ'", "m.ancien", "a.code"], 0)

# Entraînement du grade 2 (ajouté le 2026-12-15, vsql1 obtenu le 14 : le rythme passe sur vsql2).
XD2 = []
def xd2(setup, query, want, options, answer, explain):
    XD2.append(dict(setup=D(setup), query=D(query), want=D(want), options=options, answer=answer, explain=explain))
xd2("""
CREATE TABLE contacts(id INT, tel TEXT);
INSERT INTO contacts VALUES (1,'0470'),(2,NULL),(3,'0471');
""", "SELECT ___ FROM contacts;", "2", ["COUNT(tel)", "COUNT(*)", "COUNT(id)"], 0,
   "COUNT(colonne) saute les NULL : 2 téléphones remplis. COUNT(*) et COUNT(id) comptent les 3 lignes. Le taux de complétude d'un champ, c'est COUNT(champ) / COUNT(*).")
xd2("""
CREATE TABLE clients(id INT);
CREATE TABLE polices(id INT, client_id INT);
INSERT INTO clients VALUES (1),(2),(3);
INSERT INTO polices VALUES (10,1),(11,1),(12,3);
""", """
SELECT c.id, COUNT(p.id)
FROM clients c ___ polices p ON p.client_id = c.id
GROUP BY c.id ORDER BY c.id;
""", "1 | 2\n2 | 0\n3 | 1", ["LEFT JOIN", "JOIN", "CROSS JOIN"], 0,
   "Seul le LEFT JOIN garde le client 2 sans police, avec COUNT(p.id) = 0 (le NULL n'est pas compté). JOIN et CROSS JOIN ... ON le font disparaître du rapport : un client sans contrat devient invisible.")
# Ajouté le 2026-12-16 : une adresse « vide » n'est pas toujours NULL (cas fréquent en migration).
xd2("""
CREATE TABLE clients(id INT, adresse TEXT);
INSERT INTO clients VALUES (1,'Rue A 1'),(2,''),(3,NULL),(4,'   ');
""", "SELECT COUNT(___) FROM clients;", "1",
   ["NULLIF(TRIM(adresse), '')", "adresse", "TRIM(adresse)"], 0,
   "COUNT saute seulement les NULL. Une chaîne vide '' ou des espaces ne sont pas NULL : COUNT(adresse) en voit 3. TRIM enlève les espaces, puis NULLIF(x, '') change le vide en NULL : il ne reste qu'une vraie adresse. En migration, c'est ce test qu'il faut avant d'appliquer une valeur par défaut.")
# Ajouté le 2026-12-17 : repérer les doublons de clé avant un chargement (HAVING, pas WHERE).
xd2("""
CREATE TABLE clients_src(num TEXT, nom TEXT);
INSERT INTO clients_src VALUES ('C1','Dupont'),('C2','Peeters'),('C1','Dupond'),('C3','Maes'),('C2','Peters');
""", """
SELECT num, COUNT(*) FROM clients_src
GROUP BY num ___
ORDER BY num;
""", "C1 | 2\nC2 | 2", ["HAVING COUNT(*) > 1", "HAVING COUNT(*) = 1", "WHERE COUNT(*) > 1"], 0,
   "HAVING filtre APRÈS le regroupement : il ne garde que les numéros vus plus d'une fois, les doublons qui casseraient une clé primaire au chargement. WHERE agit avant le GROUP BY et ne peut pas utiliser COUNT : erreur. = 1 donnerait l'inverse, les clés propres (C3). Note : Dupont et Dupond sous C1, c'est aussi un signal qualité sur le nom.")

# Ajouté le 2026-12-18 : des clés avec zéros devant ('001' contre '1'), classique entre deux systèmes.
xd2("""
CREATE TABLE src(num TEXT);
CREATE TABLE cible(num TEXT);
INSERT INTO src VALUES ('001'),('002'),('010');
INSERT INTO cible VALUES ('1'),('10'),('3');
""", "SELECT COUNT(*) FROM src s JOIN cible c ON ___;", "2",
   ["CAST(s.num AS INTEGER) = CAST(c.num AS INTEGER)", "s.num = c.num", "TRIM(s.num) = TRIM(c.num)"], 0,
   "En texte, '001' et '1' sont deux valeurs différentes : la jointure directe ne trouve rien, et TRIM n'enlève que les espaces, pas les zéros. En convertissant les deux côtés en nombre, 001 = 1 et 010 = 10 : 2 correspondances. En migration, c'est la première chose à vérifier quand une jointure entre l'ancien et le nouveau système « perd » des lignes. Attention : la conversion enlève aussi un vrai zéro métier (code postal, numéro de compte), à décider avec le métier.")

# Ajouté le 2026-12-19 : niveau 6 en cours (CTE), réutiliser une CTE dans sa propre condition.
xd2("""
CREATE TABLE sinistres(client TEXT, montant INT);
INSERT INTO sinistres VALUES ('C1',100),('C1',250),('C2',80),('C3',400),('C2',30);
""", """
WITH tot AS (
  SELECT client, SUM(montant) AS total FROM sinistres GROUP BY client
)
SELECT client, total FROM tot
WHERE ___
ORDER BY client;
""", "C1 | 350\nC3 | 400",
   ["total > (SELECT AVG(total) FROM tot)", "montant > 200", "SUM(montant) > 200"], 0,
   "La CTE tot est une table temporaire avec 2 colonnes : client et total (C1 350, C2 110, C3 400). On peut la relire dans sa propre condition : la moyenne des totaux vaut 286,67, donc C1 et C3 passent. montant n'existe plus après le GROUP BY de la CTE (erreur), et SUM dans un WHERE est interdit (erreur aussi). En contrôle de migration, c'est le schéma type : une CTE qui agrège, puis une requête qui compare chaque ligne à l'ensemble.")

# ---------------- Grade 3 : écrire ----------------
# Tables propres à la voie (noms distincts de SQL_SEED : anime, impressions, clients_src, clients_cible).
SEED_CLI = D("""
CREATE TABLE cli_brut(id INT, nom TEXT, email TEXT, tel TEXT, naissance TEXT, maj TEXT);
INSERT INTO cli_brut VALUES
 (1,'Ana Lima','ana@mail.be','0470 12 34 56','1985-03-12','2024-01-10'),
 (2,'Bob Peeters',' Bob@Mail.be','010/22.33.44','1990-07-01','2024-02-01'),
 (3,'Cleo Dubois',NULL,'0471 00 11 22','1978-11-30','2024-01-15'),
 (4,'Dan Maes','','','12/05/1982','2024-03-01'),
 (2,'Bob Peeters','bob@mail.be ','010 22 33 44','1990-07-01','2024-06-01'),
 (5,'Eva Smet','EVA@mail.be',NULL,'2001-02-29','2024-04-20'),
 (6,'Farid Ali','farid@mail','0472 55 66 77','1995-09-09','2024-05-05'),
 (7,'Gil Roy','ana@mail.be','0473 88 99 00','1988-01-01','2024-05-10'),
 (1,'Ana Lima','ana@mail.be','0470123456','1985-03-12','2024-07-01'),
 (8,'Hana Sato','hana@mail.jp','  ',NULL,'2024-08-01');
""")
SEED_MIG = D("""
CREATE TABLE src_polices(id INT, client_id INT, produit TEXT, prime REAL, debut TEXT, statut TEXT);
INSERT INTO src_polices VALUES
 (101,1,'AU',450.0,'2024-01-01','A'),
 (102,1,'HA',300.0,'2024-02-15','A'),
 (103,2,'AU',520.5,'2023-11-01','R'),
 (104,3,'VI',1200.0,'2024-03-01','A'),
 (105,4,'AU',NULL,'2024-04-01','A'),
 (106,9,'HA',280.0,'2024-05-01','A'),
 (107,5,'XX',150.0,'2024-13-01','S'),
 (108,6,'VI',-50.0,'2024-06-01','A'),
 (109,7,'AU',15000.0,'2024-06-15','A'),
 (110,8,'HA',310.0,'2024-07-01','R');
CREATE TABLE cible_polices(id INT, client_id INT, produit_code TEXT, prime REAL, debut TEXT, statut TEXT);
INSERT INTO cible_polices VALUES
 (101,1,'AUTO',450.0,'2024-01-01','A'),
 (102,1,'HABIT',300.0,'2024-02-15','A'),
 (103,2,'AUTO',520.0,'2023-11-01','R'),
 (104,3,'VIE',1200.0,'2024-03-01','A'),
 (105,4,'AUTO',0.0,'2024-04-01','A'),
 (106,9,'HABIT',280.0,'2024-05-01','A'),
 (108,6,'AUTO',-50.0,'2024-06-01','A'),
 (109,7,'AUTO',15000.0,'2024-06-15','A'),
 (110,8,'HABIT',310.0,'2024-07-01','A'),
 (111,8,'AUTO',99.0,'2024-08-01','A');
CREATE TABLE map_produits(ancien TEXT, nouveau TEXT);
INSERT INTO map_produits VALUES ('AU','AUTO'),('HA','HABIT'),('VI','VIE');
CREATE TABLE ref_clients(id INT, nom TEXT);
INSERT INTO ref_clients VALUES (1,'Ana'),(2,'Bob'),(3,'Cleo'),(4,'Dan'),(5,'Eva'),(6,'Farid'),(7,'Gil'),(8,'Hana');
CREATE TABLE sinistres_v(id INT, police_id INT, survenu TEXT, declare TEXT, montant REAL);
INSERT INTO sinistres_v VALUES
 (1,101,'2024-03-01','2024-03-05',800.0),
 (2,102,'2024-04-10','2024-04-02',300.0),
 (3,104,'2024-05-01','2024-05-01',1200.0),
 (4,103,'2023-10-20','2023-11-02',250.0),
 (5,110,'2024-09-12','2024-09-30',NULL);
""")
SEED_HIST = D("""
CREATE TABLE adr_hist(client_id INT, ville TEXT, debut TEXT);
INSERT INTO adr_hist VALUES
 (1,'Wavre','2020-01-01'),(1,'Namur','2023-05-01'),(1,'Liège','2024-09-01'),
 (2,'Gand','2019-03-01'),
 (3,'Mons','2024-07-01'),(3,'Ath','2022-01-01');
""")

LV3 = ["Contrôles de complétude", "Détecter les doublons", "Dédoublonner avec ROW_NUMBER", "Réconcilier les comptes", "Réconcilier ligne à ligne",
       "Mapping de codes", "Nettoyer et normaliser", "Détecter les anomalies", "Historiser", "Rapport de qualité"]
W = []
def w(lv, title, base, task, starter, solution, hint, seed, ordered=False):
    W.append(dict(lv=lv, title=title, base=base, task=task, starter=D(starter) + "\n", solution=D(solution), hint=hint, seed=seed, ordered=ordered))

w(1, "Compter les emails manquants", "Un email manquant, c'est NULL OU vide (y compris des espaces). TRIM(x) = '' attrape les vides et les blancs.",
  "Table cli_brut (extraction brute d'un ancien système). Compte les lignes dont l'email est NULL, vide ou composé uniquement d'espaces. Une seule valeur.",
  "SELECT COUNT(*)\nFROM cli_brut\nWHERE email IS NULL;",
  "SELECT COUNT(*) FROM cli_brut WHERE email IS NULL OR TRIM(email) = '';",
  "WHERE email IS NULL OR TRIM(email) = ''", SEED_CLI)
w(1, "Un profil de complétude", "COUNT(NULLIF(TRIM(col), '')) compte les valeurs réellement renseignées d'une colonne.",
  "Sur cli_brut, renvoie UNE ligne : le nombre total de lignes, le nombre d'emails renseignés, le nombre de téléphones renseignés (ni NULL, ni vide, ni blancs).",
  "SELECT COUNT(*), COUNT(email), COUNT(tel)\nFROM cli_brut;",
  "SELECT COUNT(*), COUNT(NULLIF(TRIM(email), '')), COUNT(NULLIF(TRIM(tel), '')) FROM cli_brut;",
  "COUNT(NULLIF(TRIM(email), '')) pour chaque colonne", SEED_CLI)
w(1, "Taux de complétude", "Taux = 100.0 * renseignés / total. ROUND(x, 1) arrondit à une décimale.",
  "Sur cli_brut, calcule le pourcentage de lignes avec un email renseigné (ni NULL, ni vide, ni blancs), arrondi à 1 décimale.",
  "SELECT COUNT(email) / COUNT(*)\nFROM cli_brut;",
  "SELECT ROUND(100.0 * COUNT(NULLIF(TRIM(email), '')) / COUNT(*), 1) FROM cli_brut;",
  "ROUND(100.0 * COUNT(NULLIF(TRIM(email), '')) / COUNT(*), 1)", SEED_CLI)

w(2, "Des identifiants en double", "GROUP BY id HAVING COUNT(*) > 1 liste les clés présentes plusieurs fois. Une clé primaire doit être unique avant chargement.",
  "Sur cli_brut, liste les id présents plus d'une fois, avec leur nombre d'occurrences (colonnes : id, nombre).",
  "SELECT id, COUNT(*)\nFROM cli_brut\nGROUP BY id;",
  "SELECT id, COUNT(*) FROM cli_brut GROUP BY id HAVING COUNT(*) > 1;",
  "Ajoute HAVING COUNT(*) > 1", SEED_CLI)
w(2, "Doublons d'email normalisé", "On normalise la clé (LOWER(TRIM(email))) avant de grouper, et on ignore les emails vides.",
  "Sur cli_brut, liste les emails normalisés (minuscules, sans espaces autour) présents sur plus d'une ligne, avec leur nombre de lignes. Ignore les NULL et les vides.",
  "SELECT email, COUNT(*)\nFROM cli_brut\nGROUP BY email\nHAVING COUNT(*) > 1;",
  "SELECT LOWER(TRIM(email)), COUNT(*) FROM cli_brut WHERE TRIM(email) <> '' GROUP BY LOWER(TRIM(email)) HAVING COUNT(*) > 1;",
  "SELECT LOWER(TRIM(email)) AS e, COUNT(*) ... WHERE TRIM(email) <> '' GROUP BY e HAVING COUNT(*) > 1", SEED_CLI)
w(2, "Partagé par plusieurs clients", "COUNT(DISTINCT id) dans un HAVING repère une valeur partagée par plusieurs clés différentes : souvent une erreur de saisie.",
  "Sur cli_brut, liste les emails normalisés (LOWER(TRIM)) utilisés par au moins deux id DIFFÉRENTS, avec le nombre d'id distincts. Ignore les NULL et les vides.",
  "SELECT LOWER(TRIM(email)), COUNT(*)\nFROM cli_brut\nWHERE TRIM(email) <> ''\nGROUP BY LOWER(TRIM(email))\nHAVING COUNT(*) > 1;",
  "SELECT LOWER(TRIM(email)), COUNT(DISTINCT id) FROM cli_brut WHERE TRIM(email) <> '' GROUP BY LOWER(TRIM(email)) HAVING COUNT(DISTINCT id) > 1;",
  "Remplace COUNT(*) par COUNT(DISTINCT id), dans le SELECT et dans le HAVING", SEED_CLI)

w(3, "Numéroter les versions", "ROW_NUMBER() OVER (PARTITION BY id ORDER BY maj DESC) donne 1 à la version la plus récente de chaque id.",
  "Sur cli_brut, renvoie id, maj et le numéro de version rn (1 = la plus récente pour cet id), pour toutes les lignes.",
  "SELECT id, maj\nFROM cli_brut;",
  "SELECT id, maj, ROW_NUMBER() OVER (PARTITION BY id ORDER BY maj DESC) AS rn FROM cli_brut;",
  "ROW_NUMBER() OVER (PARTITION BY id ORDER BY maj DESC) AS rn", SEED_CLI)
w(3, "Garder la dernière version", "On calcule rn dans une sous-requête (ou une CTE), puis on garde rn = 1.",
  "Sur cli_brut, renvoie une seule ligne par id, la plus récente (colonnes : id, email, maj).",
  "SELECT id, email, maj\nFROM cli_brut;",
  "WITH v AS (SELECT *, ROW_NUMBER() OVER (PARTITION BY id ORDER BY maj DESC) AS rn FROM cli_brut) SELECT id, email, maj FROM v WHERE rn = 1;",
  "WITH v AS (SELECT *, ROW_NUMBER() OVER (...) AS rn FROM cli_brut) SELECT ... FROM v WHERE rn = 1", SEED_CLI)
w(3, "Mesurer le dédoublonnage", "Avant de supprimer, on compte : combien de lignes partiraient ? Ce chiffre va dans le rapport de migration.",
  "Sur cli_brut, compte les lignes qui seraient supprimées si on ne gardait que la version la plus récente de chaque id (une seule valeur).",
  "SELECT COUNT(*)\nFROM cli_brut;",
  "SELECT COUNT(*) FROM (SELECT ROW_NUMBER() OVER (PARTITION BY id ORDER BY maj DESC) AS rn FROM cli_brut) WHERE rn > 1;",
  "Même sous-requête que l'exercice précédent, puis WHERE rn > 1", SEED_CLI)

w(4, "Comptes source et cible", "Des sous-requêtes scalaires dans le SELECT donnent un contrôle sur une seule ligne.",
  "Tables src_polices et cible_polices. Renvoie UNE ligne : nombre de polices en source, nombre en cible, différence (source moins cible).",
  "SELECT COUNT(*)\nFROM src_polices;",
  "SELECT (SELECT COUNT(*) FROM src_polices), (SELECT COUNT(*) FROM cible_polices), (SELECT COUNT(*) FROM src_polices) - (SELECT COUNT(*) FROM cible_polices);",
  "SELECT (SELECT COUNT(*) FROM src_polices), (SELECT COUNT(*) FROM cible_polices), ... - ...", SEED_MIG)
w(4, "Comptes par statut des deux côtés", "Astuce sans FULL JOIN : on empile les deux tables avec UNION ALL en marquant l'origine (1 ou 0), puis on somme par groupe.",
  "Renvoie, pour chaque statut présent dans l'une OU l'autre table : statut, nombre en source, nombre en cible.",
  "SELECT statut, COUNT(*)\nFROM src_polices\nGROUP BY statut;",
  "SELECT statut, SUM(s), SUM(c) FROM (SELECT statut, 1 AS s, 0 AS c FROM src_polices UNION ALL SELECT statut, 0, 1 FROM cible_polices) GROUP BY statut;",
  "FROM (SELECT statut, 1 AS s, 0 AS c FROM src_polices UNION ALL SELECT statut, 0, 1 FROM cible_polices) GROUP BY statut", SEED_MIG)
w(4, "Totaux de primes", "SUM ignore les NULL. ROUND(x, 2) pour un montant.",
  "Renvoie UNE ligne : somme des primes en source, somme en cible, écart (source moins cible), chacun arrondi à 2 décimales.",
  "SELECT SUM(prime)\nFROM src_polices;",
  "SELECT ROUND((SELECT SUM(prime) FROM src_polices), 2), ROUND((SELECT SUM(prime) FROM cible_polices), 2), ROUND((SELECT SUM(prime) FROM src_polices) - (SELECT SUM(prime) FROM cible_polices), 2);",
  "Trois sous-requêtes scalaires, chacune dans un ROUND(..., 2)", SEED_MIG)

w(5, "Les polices manquantes", "Anti-join : LEFT JOIN cible puis WHERE cible.id IS NULL. Ou NOT EXISTS.",
  "Liste les id de src_polices absents de cible_polices.",
  "SELECT id\nFROM src_polices;",
  "SELECT s.id FROM src_polices s LEFT JOIN cible_polices c ON c.id = s.id WHERE c.id IS NULL;",
  "LEFT JOIN cible_polices c ON c.id = s.id WHERE c.id IS NULL", SEED_MIG)
w(5, "Les polices en trop", "Même motif dans l'autre sens : une ligne de la cible sans origine en source est un intrus (création manuelle, double chargement).",
  "Liste les id de cible_polices absents de src_polices.",
  "SELECT id\nFROM cible_polices;",
  "SELECT id FROM cible_polices EXCEPT SELECT id FROM src_polices;",
  "SELECT id FROM cible_polices EXCEPT SELECT id FROM src_polices", SEED_MIG)
w(5, "Les écarts de prime", "On joint sur la clé, puis on compare avec IS NOT pour ne pas rater les NULL.",
  "Pour les polices présentes des deux côtés, liste id, prime source, prime cible quand les deux primes diffèrent (un NULL face à une valeur compte comme un écart).",
  "SELECT s.id, s.prime, c.prime\nFROM src_polices s JOIN cible_polices c ON c.id = s.id\nWHERE s.prime <> c.prime;",
  "SELECT s.id, s.prime, c.prime FROM src_polices s JOIN cible_polices c ON c.id = s.id WHERE s.prime IS NOT c.prime;",
  "WHERE s.prime IS NOT c.prime", SEED_MIG)

w(6, "Appliquer le mapping", "LEFT JOIN vers la table de correspondance, puis COALESCE pour rendre visibles les codes non prévus.",
  "Pour chaque police de src_polices : id, ancien code produit, nouveau code via map_produits, ou 'NON MAPPÉ' s'il n'existe pas.",
  "SELECT s.id, s.produit, m.nouveau\nFROM src_polices s JOIN map_produits m ON m.ancien = s.produit;",
  "SELECT s.id, s.produit, COALESCE(m.nouveau, 'NON MAPPÉ') FROM src_polices s LEFT JOIN map_produits m ON m.ancien = s.produit;",
  "LEFT JOIN map_produits m ON m.ancien = s.produit, puis COALESCE(m.nouveau, 'NON MAPPÉ')", SEED_MIG)
w(6, "Les codes non mappés", "Avant une migration, on liste les codes source sans correspondance, avec leur volume : c'est la liste à faire valider par le métier.",
  "Liste chaque code produit de src_polices absent de map_produits, avec le nombre de polices concernées.",
  "SELECT produit, COUNT(*)\nFROM src_polices\nGROUP BY produit;",
  "SELECT s.produit, COUNT(*) FROM src_polices s LEFT JOIN map_produits m ON m.ancien = s.produit WHERE m.ancien IS NULL GROUP BY s.produit;",
  "Anti-join vers map_produits, puis GROUP BY produit", SEED_MIG)
w(6, "Vérifier le mapping en cible", "On recalcule le code attendu depuis la source et on le compare au code chargé en cible.",
  "Pour les polices présentes des deux côtés ET dont le code source est mappé, liste id, code attendu (map_produits.nouveau), code trouvé en cible, quand ils diffèrent.",
  "SELECT c.id, c.produit_code\nFROM cible_polices c;",
  "SELECT s.id, m.nouveau, c.produit_code FROM src_polices s JOIN map_produits m ON m.ancien = s.produit JOIN cible_polices c ON c.id = s.id WHERE m.nouveau <> c.produit_code;",
  "src_polices JOIN map_produits JOIN cible_polices, puis WHERE m.nouveau <> c.produit_code", SEED_MIG)

w(7, "Normaliser les emails", "LOWER(TRIM(email)) : la forme standard d'un email avant comparaison ou chargement.",
  "Sur cli_brut, renvoie id et email normalisé (minuscules, sans espaces autour) pour les lignes dont l'email est renseigné (ni NULL, ni vide).",
  "SELECT id, email\nFROM cli_brut;",
  "SELECT id, LOWER(TRIM(email)) FROM cli_brut WHERE TRIM(email) <> '';",
  "WHERE TRIM(email) <> '' élimine aussi les NULL (NULL <> '' n'est pas vrai)", SEED_CLI)
w(7, "Normaliser les téléphones", "REPLACE(x, ' ', '') enlève les espaces. On imbrique plusieurs REPLACE pour d'autres caractères.",
  "Sur cli_brut, renvoie id et téléphone sans espaces, points ni barres obliques, pour les téléphones renseignés (ni NULL, ni vides, ni blancs).",
  "SELECT id, tel\nFROM cli_brut\nWHERE tel IS NOT NULL;",
  "SELECT id, REPLACE(REPLACE(REPLACE(tel, ' ', ''), '.', ''), '/', '') FROM cli_brut WHERE TRIM(tel) <> '';",
  "REPLACE(REPLACE(REPLACE(tel, ' ', ''), '.', ''), '/', '') et WHERE TRIM(tel) <> ''", SEED_CLI)
w(7, "Valider un format d'email", "LIKE '%_@_%._%' exige au moins un caractère, un @, au moins un caractère, un point puis au moins un caractère. _ = un caractère, % = n'importe quelle suite.",
  "Sur cli_brut, liste id et email (tel quel) des emails renseignés qui ne respectent PAS le format texte@texte.texte (utilise LIKE).",
  "SELECT id, email\nFROM cli_brut\nWHERE email LIKE '%@%';",
  "SELECT id, email FROM cli_brut WHERE TRIM(email) <> '' AND TRIM(email) NOT LIKE '%_@_%._%';",
  "WHERE TRIM(email) <> '' AND TRIM(email) NOT LIKE '%_@_%._%'", SEED_CLI)

w(8, "Des primes hors plage", "Une règle de plausibilité : une prime doit exister et rester dans une fourchette métier.",
  "Sur src_polices, liste id et prime des polices dont la prime est NULL, inférieure ou égale à 0, ou supérieure à 10000.",
  "SELECT id, prime\nFROM src_polices\nWHERE prime <= 0;",
  "SELECT id, prime FROM src_polices WHERE prime IS NULL OR prime <= 0 OR prime > 10000;",
  "Trois conditions reliées par OR, dont prime IS NULL", SEED_MIG)
w(8, "Des dates incohérentes", "Un sinistre ne peut pas être déclaré avant d'être survenu, ni survenir avant le début de la police. En ISO, on compare les dates comme du texte.",
  "Tables sinistres_v et src_polices. Liste l'id des sinistres déclarés avant leur survenance OU survenus avant le début de leur police.",
  "SELECT id\nFROM sinistres_v\nWHERE declare < survenu;",
  "SELECT s.id FROM sinistres_v s JOIN src_polices p ON p.id = s.police_id WHERE s.declare < s.survenu OR s.survenu < p.debut;",
  "JOIN src_polices p ON p.id = s.police_id, puis deux conditions avec OR", SEED_MIG)
w(8, "Polices orphelines", "Intégrité référentielle : chaque client_id d'une police doit exister dans le référentiel clients.",
  "Liste id et client_id des polices de src_polices dont le client n'existe pas dans ref_clients.",
  "SELECT id, client_id\nFROM src_polices;",
  "SELECT p.id, p.client_id FROM src_polices p WHERE NOT EXISTS (SELECT 1 FROM ref_clients r WHERE r.id = p.client_id);",
  "NOT EXISTS (SELECT 1 FROM ref_clients r WHERE r.id = p.client_id)", SEED_MIG)

w(9, "Dates de fin de validité", "Table d'historique : une ligne par adresse avec sa date de début. La fin d'une version = le début de la suivante (LEAD), NULL pour la version courante.",
  "Sur adr_hist, renvoie client_id, ville, debut et fin (début de la version suivante du même client, NULL si c'est la dernière).",
  "SELECT client_id, ville, debut\nFROM adr_hist;",
  "SELECT client_id, ville, debut, LEAD(debut) OVER (PARTITION BY client_id ORDER BY debut) FROM adr_hist;",
  "LEAD(debut) OVER (PARTITION BY client_id ORDER BY debut)", SEED_HIST)
w(9, "La version courante", "La version courante est celle sans version suivante. Ou, plus simple : la plus récente avec ROW_NUMBER.",
  "Sur adr_hist, renvoie client_id et ville actuelle de chaque client.",
  "SELECT client_id, ville\nFROM adr_hist;",
  "SELECT client_id, ville FROM (SELECT *, ROW_NUMBER() OVER (PARTITION BY client_id ORDER BY debut DESC) AS rn FROM adr_hist) WHERE rn = 1;",
  "ROW_NUMBER() OVER (PARTITION BY client_id ORDER BY debut DESC), puis rn = 1", SEED_HIST)
w(9, "Photo à une date donnée", "Une version est valide à la date D si debut <= D et (fin > D ou fin IS NULL). Calcule fin avec LEAD dans une CTE.",
  "Sur adr_hist, renvoie client_id et ville de chaque client au 2024-06-30 (seulement les clients qui avaient déjà une adresse à cette date).",
  "SELECT client_id, ville\nFROM adr_hist\nWHERE debut <= '2024-06-30';",
  "WITH h AS (SELECT *, LEAD(debut) OVER (PARTITION BY client_id ORDER BY debut) AS fin FROM adr_hist) SELECT client_id, ville FROM h WHERE debut <= '2024-06-30' AND (fin > '2024-06-30' OR fin IS NULL);",
  "WITH h AS (... LEAD(debut) ... AS fin) puis WHERE debut <= '2024-06-30' AND (fin > '2024-06-30' OR fin IS NULL)", SEED_HIST)

w(10, "Une règle, une ligne", "Un rapport de qualité empile une ligne par règle avec UNION ALL : nom de la règle, nombre de lignes en défaut.",
  "Sur cli_brut, renvoie 3 lignes (regle, nb) : 'email_vide' (NULL, vide ou blancs), 'tel_vide' (idem), 'naissance_invalide' (NULL, ou date() qui ne redonne pas exactement la valeur, ce qui attrape les formats non ISO et les dates impossibles).",
  "SELECT 'email_vide', COUNT(*) FROM cli_brut WHERE email IS NULL;",
  "SELECT 'email_vide', COUNT(*) FROM cli_brut WHERE email IS NULL OR TRIM(email) = '' UNION ALL SELECT 'tel_vide', COUNT(*) FROM cli_brut WHERE tel IS NULL OR TRIM(tel) = '' UNION ALL SELECT 'naissance_invalide', COUNT(*) FROM cli_brut WHERE naissance IS NULL OR date(naissance) IS NOT naissance;",
  "Trois SELECT 'nom', COUNT(*) ... reliés par UNION ALL. Pour la date : date(naissance) IS NOT naissance", SEED_CLI)
w(10, "Taux de conformité par règle", "Avec SUM(CASE ...) on calcule toutes les règles en une seule lecture, puis on transforme en taux.",
  "Sur src_polices, renvoie UNE ligne : total de polices, nombre de primes invalides (NULL ou <= 0), taux de polices à prime valide en % arrondi à 1 décimale.",
  "SELECT COUNT(*), COUNT(prime)\nFROM src_polices;",
  "SELECT COUNT(*), SUM(CASE WHEN prime IS NULL OR prime <= 0 THEN 1 ELSE 0 END), ROUND(100.0 * SUM(CASE WHEN prime > 0 THEN 1 ELSE 0 END) / COUNT(*), 1) FROM src_polices;",
  "SUM(CASE WHEN prime IS NULL OR prime <= 0 THEN 1 ELSE 0 END), et le taux avec 100.0 * ... / COUNT(*)", SEED_MIG)
w(10, "Score de qualité par ligne", "On additionne des CASE : chaque règle en défaut ajoute 1 au score de la ligne. On trie pour traiter d'abord les pires.",
  "Sur cli_brut, pour chaque ligne : id, maj et score = nombre de règles en défaut parmi email vide, tel vide, naissance invalide (mêmes définitions que « Une règle, une ligne »). Garde les lignes avec score > 0, triées par score décroissant puis id puis maj.",
  "SELECT id, maj, 0 AS score\nFROM cli_brut\nORDER BY id;",
  "SELECT id, maj, score FROM (SELECT id, maj, (CASE WHEN email IS NULL OR TRIM(email) = '' THEN 1 ELSE 0 END) + (CASE WHEN tel IS NULL OR TRIM(tel) = '' THEN 1 ELSE 0 END) + (CASE WHEN naissance IS NULL OR date(naissance) IS NOT naissance THEN 1 ELSE 0 END) AS score FROM cli_brut) WHERE score > 0 ORDER BY score DESC, id, maj;",
  "Additionne trois CASE WHEN ... THEN 1 ELSE 0 END dans une sous-requête, puis WHERE score > 0 ORDER BY score DESC, id, maj", SEED_CLI, ordered=True)

XW = []
def xw(title, task, starter, solution, seed, ordered=False):
    XW.append(dict(title=title, task=task, starter=D(starter) + "\n", solution=D(solution), seed=seed, ordered=ordered))
xw("Réconciliation complète",
   "Tables src_polices et cible_polices. Produis UN seul résultat (anomalie, id) qui liste : 'MANQUANT' pour chaque id de la source absent de la cible, 'EN_TROP' pour chaque id de la cible absent de la source, 'ECART_PRIME' pour chaque id présent des deux côtés dont la prime diffère (NULL face à une valeur compris), 'ECART_STATUT' pour chaque id présent des deux côtés dont le statut diffère. Trie par anomalie puis id.",
   "SELECT 'MANQUANT', id\nFROM src_polices;",
   "SELECT 'ECART_PRIME' AS anomalie, s.id FROM src_polices s JOIN cible_polices c ON c.id = s.id WHERE s.prime IS NOT c.prime "
   "UNION ALL SELECT 'ECART_STATUT', s.id FROM src_polices s JOIN cible_polices c ON c.id = s.id WHERE s.statut IS NOT c.statut "
   "UNION ALL SELECT 'EN_TROP', c.id FROM cible_polices c WHERE NOT EXISTS (SELECT 1 FROM src_polices s WHERE s.id = c.id) "
   "UNION ALL SELECT 'MANQUANT', s.id FROM src_polices s WHERE NOT EXISTS (SELECT 1 FROM cible_polices c WHERE c.id = s.id) "
   "ORDER BY 1, 2;", SEED_MIG, ordered=True)
xw("Préparer le chargement des clients",
   "Table cli_brut. Prépare la table de chargement : une ligne par email normalisé (LOWER(TRIM)), en gardant la version la plus récente (maj la plus grande) parmi toutes les lignes qui partagent cet email, quel que soit l'id. Ignore les emails NULL, vides ou blancs. Colonnes : email normalisé, id, nom sans espaces autour, téléphone sans espaces, points ni barres obliques (NULL si absent ou blanc). Trie par email.",
   "SELECT email, id, nom, tel\nFROM cli_brut\nORDER BY email;",
   "WITH n AS (SELECT LOWER(TRIM(email)) AS e, id, TRIM(nom) AS nom, NULLIF(REPLACE(REPLACE(REPLACE(TRIM(tel), ' ', ''), '.', ''), '/', ''), '') AS tel, "
   "ROW_NUMBER() OVER (PARTITION BY LOWER(TRIM(email)) ORDER BY maj DESC) AS rn FROM cli_brut WHERE TRIM(email) <> '') "
   "SELECT e, id, nom, tel FROM n WHERE rn = 1 ORDER BY e;", SEED_CLI, ordered=True)
xw("Rapport de qualité avant migration",
   "Tables src_polices, map_produits, ref_clients. Produis le rapport (regle, nb_ko, taux_ok) avec une ligne par règle : 'client_orphelin' (client_id absent de ref_clients), 'date_invalide' (date(debut) ne redonne pas exactement debut), 'prime_invalide' (NULL, <= 0 ou > 10000), 'produit_non_mappe' (code absent de map_produits). taux_ok = pourcentage de polices conformes à la règle, arrondi à 1 décimale. Trie par regle.",
   "SELECT 'prime_invalide', COUNT(*), 0\nFROM src_polices\nWHERE prime IS NULL;",
   "WITH k AS (SELECT p.id, "
   "CASE WHEN NOT EXISTS (SELECT 1 FROM ref_clients r WHERE r.id = p.client_id) THEN 1 ELSE 0 END AS orph, "
   "CASE WHEN date(p.debut) IS NOT p.debut THEN 1 ELSE 0 END AS dat, "
   "CASE WHEN p.prime IS NULL OR p.prime <= 0 OR p.prime > 10000 THEN 1 ELSE 0 END AS pri, "
   "CASE WHEN NOT EXISTS (SELECT 1 FROM map_produits m WHERE m.ancien = p.produit) THEN 1 ELSE 0 END AS map FROM src_polices p), "
   "r AS (SELECT 'client_orphelin' AS regle, SUM(orph) AS ko, COUNT(*) AS n FROM k UNION ALL SELECT 'date_invalide', SUM(dat), COUNT(*) FROM k "
   "UNION ALL SELECT 'prime_invalide', SUM(pri), COUNT(*) FROM k UNION ALL SELECT 'produit_non_mappe', SUM(map), COUNT(*) FROM k) "
   "SELECT regle, ko, ROUND(100.0 * (n - ko) / n, 1) FROM r ORDER BY regle;", SEED_MIG, ordered=True)

# ---------------- Vérifications ----------------
def check_read(item, tag):
    got = run(item["setup"], item["query"])
    exp = item["options"][item["answer"]]
    if got != exp:
        errors.append(f"{tag}: attendu {exp!r}, obtenu {got!r}")
    for j, o in enumerate(item["options"]):
        if j != item["answer"] and o == got:
            errors.append(f"{tag}: option {j} identique à la bonne")
    if len(set(item["options"])) != len(item["options"]):
        errors.append(f"{tag}: options en double")
    if "\n" in got and "ORDER BY" not in item["query"].upper():
        errors.append(f"{tag}: plusieurs lignes sans ORDER BY (ordre non garanti)")

def check_fill(item, tag):
    if item["query"].count("___") != 1:
        errors.append(f"{tag}: il faut exactement un ___"); return
    if len(set(item["options"])) != len(item["options"]):
        errors.append(f"{tag}: options en double")
    for j, o in enumerate(item["options"]):
        got = run(item["setup"], item["query"].replace("___", o))
        if j == item["answer"]:
            if got != item["want"]:
                errors.append(f"{tag}: bonne option donne {got!r} au lieu de {item['want']!r}")
            if "\n" in got and "ORDER BY" not in item["query"].upper():
                errors.append(f"{tag}: plusieurs lignes sans ORDER BY")
        elif got == item["want"]:
            errors.append(f"{tag}: option fausse {o!r} donne aussi le bon résultat")

src = open(os.path.join(ROOT, "data", "lessons.js"), encoding="utf-8").read()
SQL_SEED = re.search(r"window\.SQL_SEED = `(.*?)`;", src, re.S).group(1)

def exec_app(seed, code):
    """Comme sqlDb() de arena.js : SQL_SEED, puis seed, puis le code ; renvoie le dernier résultat (None si erreur/aucune ligne)."""
    db = sqlite3.connect(":memory:")
    try:
        db.executescript(SQL_SEED)
        db.executescript(seed)
        return db.execute(code.strip().rstrip(";")).fetchall()
    except sqlite3.Error as e:
        return "ERR " + str(e)
    finally:
        db.close()

def norm(rows, ordered):
    if not isinstance(rows, list):
        return rows
    rnd = lambda v: math.floor(v * 100 + 0.5) / 100 if isinstance(v, (int, float)) and not isinstance(v, bool) else v
    out = [json.dumps([rnd(v) for v in r]) for r in rows]
    return "|".join(out if ordered else sorted(out))

def check_write(item, tag):
    sol = exec_app(item["seed"], item["solution"])
    if not isinstance(sol, list) or not sol:
        errors.append(f"{tag}: la solution ne renvoie rien ou plante : {sol}"); return
    if item["ordered"] and "ORDER BY" not in item["solution"].upper():
        errors.append(f"{tag}: ordered sans ORDER BY")
    st = exec_app(item["seed"], item["starter"])
    if isinstance(st, list) and norm(st, item["ordered"]) == norm(sol, item["ordered"]):
        errors.append(f"{tag}: le code de départ donne déjà le bon résultat")
    item["_rows"] = len(sol)

for x in R: check_read(x, f"lire {x['lv']}.{x['title']}")
for i, x in enumerate(XR): check_read(x, f"examen lire {i + 1}")
for x in C: check_fill(x, f"compléter {x['lv']}.{x['title']}")
for i, x in enumerate(XC): check_fill(x, f"examen compléter {i + 1}")
for x in W: check_write(x, f"écrire {x['lv']}.{x['title']}")
for i, x in enumerate(XW): check_write(x, f"examen écrire {i + 1}")
for name, arr in (("lire", R), ("compléter", C), ("écrire", W)):
    if len(arr) != 30: errors.append(f"{name}: {len(arr)} leçons au lieu de 30")
    for lv in range(1, 11):
        if sum(1 for x in arr if x["lv"] == lv) != 3: errors.append(f"{name}: niveau {lv} n'a pas 3 leçons")
if (len(XR), len(XC), len(XW)) != (12, 12, 3): errors.append("examens : il faut 12/12/3 items")
# Pas de tiret long ni demi-cadratin dans les textes
def walk(o):
    if isinstance(o, str): yield o
    elif isinstance(o, dict):
        for v in o.values(): yield from walk(v)
    elif isinstance(o, list):
        for v in o: yield from walk(v)
for i, x in enumerate(XD): check_read(x, f"entraînement {i + 1}")
for i, x in enumerate(XD2): check_fill(x, f"entraînement compléter {i + 1}")
for x in XD2:
    if any(x["query"] == y["query"] and x["setup"] == y["setup"] for y in XC + C): errors.append("entraînement 2 non inédit")
assert len(XD) >= 12, len(XD)
for x in XD:
    if any(x["query"] == y["query"] and x["setup"] == y["setup"] for y in XR + R): errors.append("entraînement non inédit")
for s in walk([R, XR, XD, XD2, C, XC, W, XW, LV1, LV2, LV3]):
    if "—" in s or "–" in s:
        errors.append(f"tiret long dans : {s[:60]!r}")
if errors:
    print("\n".join(errors)); sys.exit(1)

# ---------------- Export JS ----------------
def ids(prefix, arr):
    n = {}
    for x in arr:
        n[x["lv"]] = n.get(x["lv"], 0) + 1
        x["id"] = f"{prefix}{x['lv']:02d}{'abc'[n[x['lv']] - 1]}"

code_of = lambda x: (x["setup"] + "\n\n" if x["setup"] else "") + x["query"]
ids("vsr", R); ids("vsc", C); ids("vsw", W)
grade1 = dict(n=1, key="vsql1", name="Débutant", verb="Lire la requête", kanji="初", color="--work", levels=LV1,
              intro="Tu lis une requête sur un petit jeu de données et tu prédis ce qu'elle renvoie : une ligne de résultat par ligne, colonnes séparées par |, NULL écrit NULL. Les pièges qui faussent les contrôles de migration, une notion par leçon. À la fin : l'examen de passage, 12 questions jamais vues, 10 bonnes réponses pour obtenir le grade.",
              lessons=[dict(id=x["id"], lv=x["lv"], title=x["title"], quiz=True, base=x["base"], code=code_of(x), q=x["q"], options=x["options"], answer=x["answer"], explain=x["explain"]) for x in R],
              exam=dict(kind="quiz", pass_=10, items=[dict(code=code_of(x), q=x["q"], options=x["options"], answer=x["answer"]) for x in XR]),
              drill=[dict(code=code_of(x), q=x["q"], options=x["options"], answer=x["answer"], explain=x["explain"]) for x in XD])
grade2 = dict(n=2, key="vsql2", name="Intermédiaire", verb="Compléter la requête", kanji="中", color="--ai", levels=LV2,
              intro="La requête a un trou ___ : tu choisis le morceau qui donne le résultat attendu. Chaque option a été exécutée : les mauvaises donnent un autre résultat ou une erreur. Examen final : 12 trous inédits, 10 bonnes réponses pour passer.",
              lessons=[dict(id=x["id"], lv=x["lv"], title=x["title"], quiz=True, base=x["base"], code=code_of(x), want=x["want"], q="Que mets-tu à la place de ___ ?", options=x["options"], answer=x["answer"], explain=x["explain"]) for x in C],
              exam=dict(kind="quiz", pass_=10, items=[dict(code=code_of(x), want=x["want"], q="Que mets-tu à la place de ___ ?", options=x["options"], answer=x["answer"]) for x in XC]),
              drill=[dict(code=code_of(x), want=x["want"], q="Que mets-tu à la place de ___ ?", options=x["options"], answer=x["answer"], explain=x["explain"]) for x in XD2])
grade3 = dict(n=3, key="vsql3", name="Master", verb="Écrire la requête", kanji="上", color="--accent", levels=LV3, runner="sql",
              intro="C'est toi qui écris, sur des tables de migration réalistes (bouton « Voir les tables »). Ta requête doit renvoyer les mêmes lignes que la référence. Examen final : 3 scripts de travail, réconciliation, chargement dédoublonné et rapport de qualité, sans indice. Les réussir = diplôme de maître.",
              lessons=[dict(id=x["id"], lv=x["lv"], title=x["title"], base=x["base"], task=x["task"], starter=x["starter"], hint=x["hint"], solution=x["solution"], seed=x["seed"], **({"ordered": True} if x["ordered"] else {})) for x in W],
              exam=dict(kind="write", pass_=3, items=[dict(id=f"vswx{i + 1}", title=x["title"], task=x["task"], starter=x["starter"], solution=x["solution"], seed=x["seed"], **({"ordered": True} if x["ordered"] else {})) for i, x in enumerate(XW)]))
for g in (grade1, grade2, grade3):
    g["exam"]["pass"] = g["exam"].pop("pass_")
cursus = dict(name="Voie du SQL", kanji="表", color="--work", stat="data", diploma="免許皆伝", grades=[grade1, grade2, grade3])
js = ("// Voie du SQL : 3 grades (lire, compléter, écrire), 10 niveaux de 3 leçons, un examen de passage par grade.\n"
      "// GÉNÉRÉ par tools/cursus_sql.py (toutes les réponses y sont vérifiées avec sqlite3). Modifier le script, pas ce fichier.\n"
      "window.CURSUS = window.CURSUS || {};\nwindow.CURSUS.sql = " + json.dumps(cursus, ensure_ascii=False, indent=1) + ";\n")
open(os.path.join(ROOT, "data", "cursus-sql.js"), "w", encoding="utf-8").write(js)
print("OK", len(R), len(XR), len(C), len(XC), len(W), len(XW))
