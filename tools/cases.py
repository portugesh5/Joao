# Génère data/cases.js : les « cas de mission » (v3 validée par João le 2026-12-09).
# Chaque monstre de l'Arène et le Combat du jour posent une situation de poste Data Migration / Data Quality Lead avec couche IA.
# Vérifications :
#   - cas SQL : la requête est exécutée sur SQL_SEED (data/lessons.js) avec sqlite3, seule la bonne option correspond au résultat ;
#   - cas Python : le code est exécuté avec python3 -I, seule la bonne option correspond à la sortie ;
#   - cas de décision (méthode, qualité, IA, RGPD, NIS2, AI Act, DORA) : faits réglementaires limités aux articles cités ci-dessous.
# Sources des cas réglementaires :
#   RGPD (UE 2016/679) : art. 5.1.c minimisation, art. 17 effacement, art. 25 protection dès la conception, art. 32 sécurité, art. 33 notification en 72 h.
#     https://eur-lex.europa.eu/eli/reg/2016/679/oj
#   AI Act (UE 2024/1689) : annexe III point 5 b (évaluation de la solvabilité) et 5 c (tarification assurance vie et santé) = haut risque ; art. 10 gouvernance des données.
#     https://eur-lex.europa.eu/eli/reg/2024/1689/oj
#   NIS2 (UE 2022/2555) : art. 23, alerte précoce sous 24 h, notification sous 72 h.
#     https://eur-lex.europa.eu/eli/dir/2022/2555/oj
#   DORA (UE 2022/2554) : applicable depuis le 17 janvier 2025 aux entités financières (banques, assureurs).
#     https://eur-lex.europa.eu/eli/reg/2022/2554/oj
#   DORA, règlement délégué (UE) 2025/301, art. 5 : incident TIC majeur = notification initiale sous 4 h après la classification
#     et au plus tard 24 h après en avoir pris connaissance, rapport intermédiaire sous 72 h, rapport final sous 1 mois.
#     https://eur-lex.europa.eu/eli/reg_del/2025/301/oj (ajouté par la revue du 2026-12-27 : DORA et Solvency II dans les offres assurance)
#   Solvency II (directive 2009/138/CE), art. 82 : processus internes garantissant le caractère approprié, l'exhaustivité et
#     l'exactitude des données utilisées pour calculer les provisions techniques. https://eur-lex.europa.eu/eli/dir/2009/138/oj
# Usage : python3 tools/cases.py
import json, os, re, sqlite3, subprocess, sys, textwrap

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
D = lambda s: textwrap.dedent(s).strip("\n")
seed = re.search(r"window\.SQL_SEED = `(.*?)`;", open(os.path.join(ROOT, "data/lessons.js"), encoding="utf-8").read(), re.S).group(1)

def sql_out(q):
    con = sqlite3.connect(":memory:"); con.executescript(seed)
    rows = con.execute(q).fetchall()
    return "\n".join(" | ".join("NULL" if v is None else str(v) for v in r) for r in rows) or "(aucune ligne)"

def py_out(code):
    p = subprocess.run([sys.executable, "-I", "-c", code], capture_output=True, text=True, timeout=30)
    if p.returncode: return "ERR:" + [l for l in p.stderr.strip().split("\n") if l][-1].split(":")[0]
    return p.stdout.rstrip("\n")

C, errors = [], []
def case(cat, title, sit, q, options, answer, explain, code=None, run=None):
    c = dict(id=f"cas{len(C) + 1}", cat=cat, title=title, sit=sit, q=q, options=options, answer=answer, explain=explain)
    if code: c["code"] = D(code)
    if run == "sql":
        # v6 (demandé par João, 2026-12-10) : on joint les tables lues par la requête, pour qu'il voie les données
        # avant de répondre. Avant, il devait deviner le contenu de clients_src ou impressions.
        con = sqlite3.connect(":memory:"); con.executescript(seed)
        names = []
        for t in re.findall(r"\b(?:FROM|JOIN)\s+([a-z_][a-z0-9_]*)", c["code"], re.I):
            if t not in names and con.execute("SELECT 1 FROM sqlite_master WHERE type='table' AND name=?", (t,)).fetchone(): names.append(t)
        c["tables"] = []
        for t in names:
            cur = con.execute(f"SELECT * FROM {t}")
            c["tables"].append({"n": t, "cols": [d[0] for d in cur.description], "rows": [["NULL" if v is None else v for v in r] for r in cur.fetchall()]})
    if run:
        out = sql_out(c["code"]) if run == "sql" else py_out(c["code"])
        hits = [i for i, o in enumerate(options) if o == out]
        if hits != [answer]: errors.append(f"{c['id']} {title}: sortie {out!r}, options {options}, bonne {answer}")
    if len(set(options)) != len(options): errors.append(f"{c['id']}: options en double")
    C.append(c)

# ---------- SQL : réconciliation et contrôles (exécutés) ----------
case("sql", "Réconcilier les volumes", "Migration CRM : tu compares la source et la cible avant la recette.",
  "Combien de lignes renvoie cette requête de contrôle ?", ["3", "0", "7"], 0,
  "La source a 7 lignes et la cible 4 : 3 clients ne sont pas arrivés (ids 4, 6, 7). Le comptage source/cible est le premier contrôle de toute migration.",
  "SELECT COUNT(*) FROM clients_src s LEFT JOIN clients_cible c ON s.id = c.id WHERE c.id IS NULL;", "sql")
case("sql", "Les lignes perdues", "Le métier demande QUELS clients manquent dans la cible.",
  "Que renvoie la requête ?", ["4\n6\n7", "6\n7", "1\n2\n3\n5"], 0,
  "LEFT JOIN + IS NULL = les lignes de la source sans correspondance dans la cible. Ici les ids 4, 6 et 7 : un doublon, un email vide, un email partagé. Chacun a une raison de rejet à documenter.",
  "SELECT s.id FROM clients_src s LEFT JOIN clients_cible c ON s.id = c.id WHERE c.id IS NULL ORDER BY s.id;", "sql")
case("sql", "Doublons exacts", "Avant migration, tu chasses les doublons nom + email dans la source.",
  "Que renvoie la requête ?", ["Dupont | dupont@mail.be | 2", "Dupont | 2", "(aucune ligne)"], 0,
  "GROUP BY sur les colonnes qui définissent un doublon, HAVING COUNT(*) > 1. Dupont existe deux fois avec le même email : un seul doit migrer.",
  "SELECT nom, email, COUNT(*) FROM clients_src GROUP BY nom, email HAVING COUNT(*) > 1;", "sql")
case("sql", "Complétude d'un champ", "La règle de qualité dit : email obligatoire pour migrer.",
  "Que renvoie la requête ?", ["1", "0", "7"], 0,
  "COUNT(*) compte les lignes, WHERE email IS NULL garde les vides : 1 client (Willems). Attention : email = NULL ne marche jamais en SQL, il faut IS NULL.",
  "SELECT COUNT(*) FROM clients_src WHERE email IS NULL;", "sql")
case("sql", "Le piège du = NULL", "Un collègue a écrit ce contrôle et conclut « aucun email vide ».",
  "Que renvoie sa requête ?", ["0", "1", "Une erreur"], 0,
  "En SQL, NULL = NULL n'est pas vrai, c'est inconnu : la requête renvoie 0 alors qu'il y a 1 email vide. Contrôle faux = migration fausse. Toujours IS NULL.",
  "SELECT COUNT(*) FROM clients_src WHERE email = NULL;", "sql")
case("sql", "Taux de complétude", "Ton tableau de bord qualité affiche un taux d'emails remplis.",
  "Que renvoie la requête (en %) ?", ["85", "100", "14"], 0,
  "COUNT(email) ignore les NULL : 6 sur 7, soit 85 % en division entière. C'est un indicateur de complétude, une des dimensions classiques de la qualité.",
  "SELECT COUNT(email) * 100 / COUNT(*) FROM clients_src;", "sql")
case("sql", "Email partagé", "Règle d'unicité : un email = une personne.",
  "Que renvoie la requête ?", ["j@mail.be | 2", "dupont@mail.be | 2", "(aucune ligne)"], 0,
  "On compte les NOMS DIFFÉRENTS par email : j@mail.be appartient à Janssens et Claes. Dupont, lui, a deux lignes mais un seul nom (c'est un doublon, pas un partage).",
  "SELECT email, COUNT(DISTINCT nom) FROM clients_src WHERE email IS NOT NULL GROUP BY email HAVING COUNT(DISTINCT nom) > 1;", "sql")
case("sql", "Checksum de montants", "Pour valider une migration financière, tu compares des totaux, pas seulement des volumes.",
  "Que renvoie la requête ?", ["39.0", "39", "NULL"], 0,
  "SUM ignore les NULL : 4 + 15 + 12 + 8 = 39.0. Comparer un total source et cible détecte une ligne perdue OU un montant altéré, ce que le comptage seul ne voit pas.",
  "SELECT SUM(prix) FROM impressions;", "sql")
case("sql", "Valeurs hors domaine", "Le champ filament ne doit contenir que PLA ou PETG dans le nouveau système.",
  "Combien de lignes seraient rejetées ?", ["1", "0", "2"], 0,
  "NOT IN liste les valeurs hors domaine : une ligne en TPU. Soit on ajoute TPU à la table de référence cible, soit on rejette : c'est une décision métier à faire valider, pas à coder en douce.",
  "SELECT COUNT(*) FROM impressions WHERE filament NOT IN ('PLA', 'PETG');", "sql")
case("sql", "Champ obligatoire conditionnel", "Règle : une impression vendue doit avoir un prix.",
  "Que renvoie la requête ?", ["0", "2", "4"], 0,
  "Les 4 impressions vendues ont toutes un prix : 0 anomalie. Les 2 prix vides concernent des objets non vendus, ce qui respecte la règle. Un contrôle qui renvoie 0 est aussi une preuve à garder.",
  "SELECT COUNT(*) FROM impressions WHERE vendu = 1 AND prix IS NULL;", "sql")
case("sql", "Dédoublonner en gardant le premier", "Tu prépares la table de chargement sans doublons, en gardant le plus petit id.",
  "Combien de lignes renvoie la requête ?", ["6", "7", "5"], 0,
  "MIN(id) par couple nom + email : Dupont n'apparaît qu'une fois (id 1). 7 lignes moins 1 doublon = 6. La ligne écartée (id 4) part dans une table de rejets avec sa raison.",
  "SELECT COUNT(*) FROM (SELECT MIN(id), nom, email FROM clients_src GROUP BY nom, email);", "sql")
case("sql", "Différences de contenu", "Les ids existent des deux côtés, mais les valeurs ont-elles changé ?",
  "Que renvoie la requête ?", ["(aucune ligne)", "4", "3"], 0,
  "INNER JOIN sur l'id puis comparaison des colonnes : aucune différence pour les 4 clients migrés. Comparer le contenu, pas seulement la présence, c'est la réconciliation complète.",
  "SELECT s.id FROM clients_src s JOIN clients_cible c ON s.id = c.id WHERE s.nom <> c.nom OR s.email <> c.email;", "sql")

# ---------- Python : nettoyage et contrôles (exécutés) ----------
case("py", "Normaliser avant de comparer", "Deux systèmes écrivent le même email différemment.",
  "Qu'affiche ce code ?", ["True", "False", "Une erreur"], 0,
  "strip() enlève les espaces, lower() met en minuscules : les deux deviennent identiques. Normaliser avant de dédoublonner évite de rater des doublons.",
  """
  a = " Dupont@Mail.be"
  b = "dupont@mail.be "
  print(a.strip().lower() == b.strip().lower())
  """, "py")
case("py", "Compter les rejets", "Ton script de migration rejette les dates illisibles au lieu de planter.",
  "Qu'affiche ce code ?", ["2", "1", "3"], 0,
  "strptime échoue sur « 31/02/2024 » (le 31 février n'existe pas) et sur « hier » : 2 rejets. try/except = la table de rejets du script.",
  """
  from datetime import datetime
  rejets = 0
  for v in ["2024-01-15", "31/02/2024", "hier", "01/03/2024"]:
      for fmt in ("%Y-%m-%d", "%d/%m/%Y"):
          try:
              datetime.strptime(v, fmt)
              break
          except ValueError:
              pass
      else:
          rejets += 1
  print(rejets)
  """, "py")
case("py", "Table de correspondance", "Le code pays source doit être traduit vers la cible.",
  "Qu'affiche ce code ?", ["['BE', 'NL', 'INCONNU']", "['BE', 'NL', 'LU']", "Une erreur"], 0,
  "Un dictionnaire = une table de mapping. get(clé, défaut) renvoie INCONNU pour un code non prévu au lieu de planter : on le voit au contrôle au lieu de le perdre.",
  """
  mapping = {"Belgique": "BE", "Pays-Bas": "NL"}
  src = ["Belgique", "Pays-Bas", "Luxembourg"]
  print([mapping.get(p, "INCONNU") for p in src])
  """, "py")
case("py", "Ensemble des ids manquants", "Réconciliation rapide en Python, sans base de données.",
  "Qu'affiche ce code ?", ["[4, 6, 7]", "[1, 2, 3, 5]", "[]"], 0,
  "La différence de deux ensembles donne les ids de la source absents de la cible : le même résultat que le LEFT JOIN ... IS NULL en SQL.",
  """
  src = {1, 2, 3, 4, 5, 6, 7}
  cible = {1, 2, 3, 5}
  print(sorted(src - cible))
  """, "py")
case("py", "pandas : doublons", "Tu profiles un extrait CSV avec pandas.",
  "Qu'affiche ce code ?", ["1", "2", "0"], 0,
  "duplicated() marque les lignes qui répètent une ligne déjà vue : la 2e ligne Dupont. sum() les compte. Le premier exemplaire n'est pas compté.",
  """
  import pandas as pd
  df = pd.DataFrame({"nom": ["Dupont", "Maes", "Dupont"], "email": ["d@m.be", "m@m.be", "d@m.be"]})
  print(df.duplicated().sum())
  """, "py")
case("py", "pandas : valeurs vides", "Profil de complétude d'une colonne.",
  "Qu'affiche ce code ?", ["2", "1", "4"], 0,
  "isna() repère None et NaN. Attention : la chaîne vide \"\" n'est PAS comptée comme vide par pandas, il faut la traiter à part.",
  """
  import pandas as pd
  s = pd.Series(["a@b.be", None, "", float("nan")])
  print(s.isna().sum())
  """, "py")
case("py", "Montant au format belge", "Le fichier source écrit les montants « 1.250,50 ».",
  "Qu'affiche ce code ?", ["1250.5", "1.25", "Une erreur"], 0,
  "On enlève le séparateur de milliers puis on remplace la virgule par un point avant float(). Sans ça, float(\"1.250,50\") plante.",
  """
  v = "1.250,50"
  print(float(v.replace(".", "").replace(",", ".")))
  """, "py")
case("py", "Règle de qualité en fonction", "Tu codes une règle réutilisable pour tous les fichiers.",
  "Qu'affiche ce code ?", ["2", "3", "1"], 0,
  "La règle exige un @ et un point après. « pas-un-email » et « a@b » échouent : 2 anomalies sur 3. Une règle = une fonction testée, réutilisée partout.",
  """
  def email_ok(e):
      return "@" in e and "." in e.split("@")[-1]
  data = ["a@b.be", "pas-un-email", "a@b"]
  print(sum(not email_ok(e) for e in data))
  """, "py")
case("py", "Agréger par lot", "Rapport de chargement : lignes par statut.",
  "Qu'affiche ce code ?", ["{'ok': 3, 'rejet': 2}", "{'ok': 2, 'rejet': 3}", "5"], 0,
  "Counter compte les occurrences de chaque statut, comme un GROUP BY statut + COUNT(*).",
  """
  from collections import Counter
  statuts = ["ok", "rejet", "ok", "ok", "rejet"]
  print(dict(Counter(statuts)))
  """, "py")
case("py", "Comparer sans tenir compte des accents", "Le legacy a perdu les accents, la cible les garde.",
  "Qu'affiche ce code ?", ["True", "False", "Une erreur"], 0,
  "unicodedata décompose « é » en « e » + accent, puis on retire les accents : « Hélécine » et « Helecine » deviennent égaux. Utile pour un rapprochement, jamais pour écraser la donnée cible.",
  """
  import unicodedata
  def sans_accent(t):
      return "".join(c for c in unicodedata.normalize("NFD", t) if unicodedata.category(c) != "Mn")
  print(sans_accent("Hélécine") == "Helecine")
  """, "py")

# ---------- Méthode de migration (décision de lead) ----------
case("migration", "Big bang ou par vagues", "Migration de 2 millions de contrats d'assurance, 40 règles de gestion, une seule fenêtre de week-end possible pour la bascule finale.",
  "Quelle approche proposes-tu ?", ["Des répétitions complètes (dry runs) avant un big bang sur le week-end", "Migrer directement en production et corriger après", "Migrer seulement les contrats actifs, sans prévenir le métier"], 0,
  "Une fenêtre unique impose un big bang, mais jamais sans répétitions mesurées : chaque dry run donne la durée réelle, les rejets et la check-list de bascule.")
case("migration", "Mapping ambigu", "Le champ source STATUT contient A, R, S et X. La doc ne parle pas de X.",
  "Que fais-tu ?", ["Profiler les X (volume, dates, exemples) et faire trancher le métier", "Mapper X vers A, c'est le plus fréquent", "Supprimer les lignes X"], 0,
  "Une valeur non documentée est une question métier. Tu arrives avec des faits (combien, depuis quand, exemples) et tu fais décider. La décision va dans le document de mapping.")
case("migration", "Critère de go/no-go", "Dernier dry run : 99,7 % des lignes migrées, 0,3 % de rejets tous expliqués.",
  "Qu'est-ce qui décide du go ?", ["Les critères d'acceptation signés avant le dry run", "Le chef de projet", "Le fait que 99,7 % c'est beaucoup"], 0,
  "Le go/no-go se décide contre des critères fixés à l'avance (taux de rejets, totaux réconciliés, contrôles métier). Sinon on négocie le seuil le jour J.")
case("migration", "Table de rejets", "Ton chargement rencontre une ligne invalide.",
  "Que doit faire le traitement ?", ["L'écrire dans une table de rejets avec la règle violée, et continuer", "Arrêter tout le chargement", "L'ignorer en silence"], 0,
  "Une table de rejets (id, règle, valeur, date) rend chaque perte traçable et corrigeable. Ignorer en silence est la pire option : personne ne sait ce qui manque.")
case("migration", "Données de référence", "Les codes produits de la cible ne correspondent pas à ceux du legacy.",
  "Par quoi commences-tu ?", ["Migrer et valider les tables de référence avant les données transactionnelles", "Migrer les contrats d'abord, les codes ensuite", "Créer les codes manquants à la volée"], 0,
  "Les données transactionnelles pointent vers les références : sans références validées, chaque contrat devient un rejet. Ordre classique : références, maîtres, puis mouvements.")
case("migration", "Rétro-planning", "On te demande la date de bascule dès la première semaine.",
  "Quelle réponse est la plus solide ?", ["Une fourchette, qui se resserre après le profilage et le premier dry run", "Une date précise pour rassurer", "Refuser de donner une date"], 0,
  "Avant profilage, personne ne connaît la qualité réelle des données. Une fourchette honnête qui se resserre vaut mieux qu'une date qui glisse.")
case("migration", "SCD de type 2", "Le métier veut garder l'historique des changements d'adresse dans la cible.",
  "Quelle structure choisis-tu ?", ["Une ligne par version avec date de début, date de fin et indicateur courant", "Écraser l'ancienne adresse", "Une colonne adresse_2, adresse_3..."], 0,
  "SCD2 : chaque changement ferme la ligne courante et en ouvre une nouvelle. On peut répondre à « quelle était l'adresse au 1er mars ? ».")

# ---------- Qualité des données ----------
case("qualite", "Dimension de qualité", "20 % des clients ont une date de naissance au 01/01/1900.",
  "Quel problème est-ce surtout ?", ["Exactitude : une valeur par défaut déguisée en vraie donnée", "Complétude : le champ est vide", "Unicité : des doublons"], 0,
  "Le champ est rempli, donc il passe un contrôle de complétude. Mais la valeur est fausse : c'est un problème d'exactitude, qu'on détecte en regardant la distribution.")
case("qualite", "Profiler d'abord", "Nouvelle source à migrer, aucune documentation fiable.",
  "Quelle est ta première action ?", ["Profiler : volumes, vides, valeurs distinctes, min/max, formats", "Écrire le mapping à partir des noms de colonnes", "Demander un export Excel au métier"], 0,
  "Le profilage montre la réalité avant les hypothèses. Une colonne nommée DATE_FIN peut contenir du texte, des 9999-12-31 ou rien du tout.")
case("qualite", "Propriétaire de la donnée", "Une règle de qualité échoue sur 3 000 lignes du référentiel fournisseurs.",
  "Qui doit décider de la correction ?", ["Le data owner métier du référentiel", "L'équipe IT qui charge les données", "Le premier qui voit l'erreur"], 0,
  "L'IT exécute, le métier décide : le data owner connaît le sens de la donnée et assume la règle. Ton rôle de lead : rendre le problème visible et chiffré.")
case("qualite", "Indicateur utile", "Ton manager veut « suivre la qualité » chaque semaine.",
  "Que proposes-tu ?", ["Quelques règles métier chiffrées (taux de conformité) avec une tendance", "Le nombre total de lignes", "Un score global unique sans détail"], 0,
  "Un indicateur utile pointe une action : règle, taux, tendance, propriétaire. Un score global unique cache où agir.")

# ---------- IA appliquée ----------
case("ia", "Mapping assisté par IA", "Un LLM te propose le mapping de 300 colonnes en 2 minutes.",
  "Comment l'utilises-tu ?", ["Comme brouillon : tu valides chaque ligne et tu testes sur des données réelles", "Tel quel, il est plus rapide que toi", "Pas du tout, l'IA se trompe"], 0,
  "L'IA accélère le premier jet, mais un mapping faux coûte cher. Brouillon IA + validation humaine + tests sur données = gain de temps sans perte de contrôle.")
case("ia", "Données sensibles et IA", "Tu veux demander à un assistant IA public d'analyser un extrait de la table clients.",
  "Que fais-tu d'abord ?", ["Vérifier la politique de l'entreprise et anonymiser ou utiliser un outil validé", "Coller l'extrait, c'est plus rapide", "Envoyer seulement les 1 000 premières lignes"], 0,
  "Des données personnelles envoyées à un outil non validé = risque RGPD et fuite. On passe par l'outil approuvé ou des données anonymisées ou fictives.")
case("ia", "SQL généré par IA", "Une IA t'a écrit une requête de réconciliation qui « a l'air juste ».",
  "Comment la valides-tu ?", ["Sur un petit jeu de données dont tu connais le résultat attendu", "En relisant vite", "En demandant à l'IA si elle est sûre"], 0,
  "Un cas de test avec résultat connu (doublon, NULL, ligne manquante) prouve le comportement. L'IA qui confirme sa propre réponse ne prouve rien.")
case("ia", "Hallucination", "L'IA cite une colonne CLIENT_SEGMENT qui n'existe pas dans le schéma.",
  "Comment réduire ce risque ?", ["Lui donner le schéma réel dans le prompt et exiger qu'elle s'y limite", "Lui demander d'être plus intelligente", "Changer de modèle à chaque erreur"], 0,
  "L'IA invente quand le contexte manque. Fournir le schéma exact (DDL) et une contrainte claire réduit fortement les colonnes inventées.")
case("ia", "Règles de qualité et IA", "Tu as 50 règles de qualité écrites en texte par le métier.",
  "Quel usage de l'IA est le plus utile ?", ["Traduire chaque règle en requête SQL de contrôle, que tu testes ensuite", "Laisser l'IA corriger directement les données", "Demander à l'IA un score qualité global"], 0,
  "Traduire du texte métier en contrôles testables est un excellent usage : rapide à vérifier, traçable. Laisser une IA modifier les données sans contrôle est l'inverse.")

# ---------- Conformité et sécurité ----------
case("rgpd", "Minimisation", "La cible n'a pas besoin du numéro de registre national pour le nouveau service.",
  "Que dit le RGPD ?", ["Ne pas le migrer : seules les données nécessaires (art. 5.1.c)", "Le migrer au cas où", "Le migrer mais en majuscules"], 0,
  "Minimisation des données (RGPD, art. 5.1.c) : on ne traite que ce qui est nécessaire à la finalité. Une migration est le meilleur moment pour arrêter de copier l'inutile.")
case("rgpd", "Fuite pendant la migration", "Un fichier d'extraction avec des données clients a été envoyé par erreur à un prestataire non autorisé.",
  "Quel délai le RGPD fixe-t-il pour notifier l'autorité si le risque est réel ?", ["72 heures après en avoir pris connaissance", "30 jours", "Aucun délai"], 0,
  "RGPD, art. 33 : notification à l'autorité de contrôle dans les 72 heures, sauf si la violation est peu susceptible d'engendrer un risque. D'où l'importance de prévenir tout de suite le DPO.")
case("rgpd", "Données de test", "L'équipe veut tester la migration avec une copie de la production.",
  "Quelle pratique est la bonne ?", ["Pseudonymiser ou anonymiser les données de test", "Copier la prod telle quelle, c'est plus réaliste", "Tester directement en production"], 0,
  "RGPD art. 25 (protection dès la conception) et art. 32 (pseudonymisation parmi les mesures de sécurité) : des environnements de test remplis de vraies données personnelles sont un risque évitable.")
case("rgpd", "Droit à l'effacement", "Un client a obtenu l'effacement de ses données dans le legacy l'an dernier, mais une vieille sauvegarde le contient encore.",
  "Que fais-tu pour la migration ?", ["Exclure ce client du chargement et documenter l'exclusion", "Le remigrer depuis la sauvegarde", "Rien, ce n'est pas ton sujet"], 0,
  "Un effacement accordé (RGPD, art. 17) ne doit pas être annulé par une migration depuis une vieille source. La liste des effacements est une règle de filtre du chargement.")
case("aiact", "Scoring de crédit", "Ta banque veut un modèle d'IA pour évaluer la solvabilité des particuliers.",
  "Comment l'AI Act le classe-t-il ?", ["Haut risque (annexe III, point 5 b)", "Risque minimal", "Interdit"], 0,
  "L'évaluation de la solvabilité des personnes physiques est listée comme haut risque. Conséquence directe pour toi : l'art. 10 impose une gouvernance des données d'entraînement (qualité, pertinence, biais).")
case("aiact", "Tarification en assurance", "Un assureur veut une IA pour la tarification en assurance vie et santé.",
  "Quel est le lien avec ton métier de data quality ?", ["Système à haut risque : la qualité des données d'entraînement devient une obligation", "Aucun lien, c'est un sujet juridique", "L'IA est interdite en assurance"], 0,
  "Annexe III, point 5 c : évaluation des risques et tarification en assurance vie et santé = haut risque. Art. 10 : données pertinentes, représentatives, avec examen des biais. La data quality devient de la conformité.")
case("nis2", "Incident significatif", "Une entité soumise à NIS2 subit une attaque qui bloque ses systèmes.",
  "Quelle est la première échéance de NIS2 ?", ["Une alerte précoce sous 24 heures", "Un rapport sous 30 jours seulement", "Aucune obligation de signalement"], 0,
  "NIS2, art. 23 : alerte précoce sous 24 heures, notification sous 72 heures, rapport final sous un mois. Les journaux et l'inventaire des données aident à répondre vite.")
case("dora", "DORA et migration", "Tu migres le système de gestion des contrats d'un assureur.",
  "Pourquoi DORA te concerne-t-il ?", ["Il encadre la résilience numérique des entités financières, dont les changements de systèmes TIC", "Il ne concerne que les crypto-actifs", "Il ne s'applique qu'en 2030"], 0,
  "DORA s'applique depuis le 17 janvier 2025 aux banques et assureurs : gestion des risques TIC, tests, incidents, prestataires. Une migration est un changement TIC à risque : plan de retour arrière et tests documentés.")
case("secu", "Plan de retour arrière", "La bascule échoue à 3 h du matin.",
  "Qu'est-ce qui aurait dû être prêt ?", ["Un plan de retour arrière testé, avec un critère clair pour le déclencher", "Le numéro du support", "Rien, on corrige en direct"], 0,
  "Un rollback non testé n'existe pas. Le critère de déclenchement (heure limite, taux d'erreur) est décidé à l'avance pour ne pas improviser sous stress.")
case("secu", "Accès aux données", "Toute l'équipe projet demande un accès complet à la base de production.",
  "Que recommandes-tu ?", ["Le moindre privilège : accès limité au besoin, tracé, retiré en fin de projet", "Un compte partagé pour aller plus vite", "Accès complet pour tous, c'est un projet temporaire"], 0,
  "Moindre privilège et traçabilité sont la base de la sécurité des données. Les comptes partagés rendent impossible de savoir qui a fait quoi.")

# Revue du 2026-12-27 : 2 offres d'assurance à Bruxelles citent Solvency II et DORA (Data Migration Engineer, Data Steward).
case("dora", "Incident majeur en pleine bascule", "Pendant la bascule, le nouveau système de contrats tombe et l'assureur classe l'incident TIC comme majeur.",
  "Sous quel délai DORA demande-t-il la notification initiale ?", ["4 heures après la classification, et au plus tard 24 heures après la détection", "72 heures, comme le RGPD", "Un mois, avec le rapport final"], 0,
  "Règlement délégué (UE) 2025/301, art. 5 : notification initiale sous 4 h après la classification comme majeur (au plus tard 24 h après en avoir pris connaissance), rapport intermédiaire sous 72 h, rapport final sous un mois. Ton journal de bascule (heures, volumes, erreurs) nourrit ces rapports.")
case("qualite", "Solvency II et provisions techniques", "Tu migres les polices vie qui servent au calcul des provisions techniques.",
  "Quels trois critères de qualité Solvency II exige-t-il pour ces données ?", ["Caractère approprié, exhaustivité, exactitude", "Rapidité, volume, coût", "Fraîcheur, format, chiffrement"], 0,
  "Directive Solvency II, art. 82 : l'assureur doit avoir des processus internes qui garantissent le caractère approprié, l'exhaustivité et l'exactitude des données des provisions techniques. Tes contrôles de migration (comptages, sommes de contrôle, règles de qualité) en sont la preuve.")

if errors:
    print("ÉCHEC :", *errors, sep="\n  "); sys.exit(1)

CATS = {"sql": "SQL", "py": "Python", "migration": "Méthode de migration", "qualite": "Qualité des données", "ia": "IA appliquée",
        "rgpd": "RGPD", "aiact": "AI Act", "nis2": "NIS2", "dora": "DORA", "secu": "Sécurité"}
out = ("// Généré par tools/cases.py : ne pas modifier à la main. Cas de mission (v3, 2026-12-09).\n"
       "// Cas SQL vérifiés sur SQL_SEED, cas Python exécutés ; sources réglementaires en tête du script.\n"
       f"window.CASE_CATS = {json.dumps(CATS, ensure_ascii=False)};\n"
       f"window.CASES = {json.dumps(C, ensure_ascii=False, indent=0)};\n")
open(os.path.join(ROOT, "data/cases.js"), "w", encoding="utf-8").write(out)
print(f"{len(C)} cas écrits, tous vérifiés ({sum(1 for c in C if c['cat'] in ('sql', 'py'))} exécutés).")
