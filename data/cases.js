// Généré par tools/cases.py : ne pas modifier à la main. Cas de mission (v3, 2026-12-09).
// Cas SQL vérifiés sur SQL_SEED, cas Python exécutés ; sources réglementaires en tête du script.
window.CASE_CATS = {"sql": "SQL", "py": "Python", "migration": "Méthode de migration", "qualite": "Qualité des données", "ia": "IA appliquée", "rgpd": "RGPD", "aiact": "AI Act", "nis2": "NIS2", "dora": "DORA", "secu": "Sécurité"};
window.CASES = [
{
"id": "cas1",
"cat": "sql",
"title": "Réconcilier les volumes",
"sit": "Migration CRM : tu compares la source et la cible avant la recette.",
"q": "Combien de lignes renvoie cette requête de contrôle ?",
"options": [
"3",
"0",
"7"
],
"answer": 0,
"explain": "La source a 7 lignes et la cible 4 : 3 clients ne sont pas arrivés (ids 4, 6, 7). Le comptage source/cible est le premier contrôle de toute migration.",
"code": "SELECT COUNT(*) FROM clients_src s LEFT JOIN clients_cible c ON s.id = c.id WHERE c.id IS NULL;",
"tables": [
{
"n": "clients_src",
"cols": [
"id",
"nom",
"email"
],
"rows": [
[
1,
"Dupont",
"dupont@mail.be"
],
[
2,
"Peeters",
"peeters@mail.be"
],
[
3,
"Janssens",
"j@mail.be"
],
[
4,
"Dupont",
"dupont@mail.be"
],
[
5,
"Maes",
"maes@mail.be"
],
[
6,
"Willems",
"NULL"
],
[
7,
"Claes",
"j@mail.be"
]
]
},
{
"n": "clients_cible",
"cols": [
"id",
"nom",
"email"
],
"rows": [
[
1,
"Dupont",
"dupont@mail.be"
],
[
2,
"Peeters",
"peeters@mail.be"
],
[
3,
"Janssens",
"j@mail.be"
],
[
5,
"Maes",
"maes@mail.be"
]
]
}
]
},
{
"id": "cas2",
"cat": "sql",
"title": "Les lignes perdues",
"sit": "Le métier demande QUELS clients manquent dans la cible.",
"q": "Que renvoie la requête ?",
"options": [
"4\n6\n7",
"6\n7",
"1\n2\n3\n5"
],
"answer": 0,
"explain": "LEFT JOIN + IS NULL = les lignes de la source sans correspondance dans la cible. Ici les ids 4, 6 et 7 : un doublon, un email vide, un email partagé. Chacun a une raison de rejet à documenter.",
"code": "SELECT s.id FROM clients_src s LEFT JOIN clients_cible c ON s.id = c.id WHERE c.id IS NULL ORDER BY s.id;",
"tables": [
{
"n": "clients_src",
"cols": [
"id",
"nom",
"email"
],
"rows": [
[
1,
"Dupont",
"dupont@mail.be"
],
[
2,
"Peeters",
"peeters@mail.be"
],
[
3,
"Janssens",
"j@mail.be"
],
[
4,
"Dupont",
"dupont@mail.be"
],
[
5,
"Maes",
"maes@mail.be"
],
[
6,
"Willems",
"NULL"
],
[
7,
"Claes",
"j@mail.be"
]
]
},
{
"n": "clients_cible",
"cols": [
"id",
"nom",
"email"
],
"rows": [
[
1,
"Dupont",
"dupont@mail.be"
],
[
2,
"Peeters",
"peeters@mail.be"
],
[
3,
"Janssens",
"j@mail.be"
],
[
5,
"Maes",
"maes@mail.be"
]
]
}
]
},
{
"id": "cas3",
"cat": "sql",
"title": "Doublons exacts",
"sit": "Avant migration, tu chasses les doublons nom + email dans la source.",
"q": "Que renvoie la requête ?",
"options": [
"Dupont | dupont@mail.be | 2",
"Dupont | 2",
"(aucune ligne)"
],
"answer": 0,
"explain": "GROUP BY sur les colonnes qui définissent un doublon, HAVING COUNT(*) > 1. Dupont existe deux fois avec le même email : un seul doit migrer.",
"code": "SELECT nom, email, COUNT(*) FROM clients_src GROUP BY nom, email HAVING COUNT(*) > 1;",
"tables": [
{
"n": "clients_src",
"cols": [
"id",
"nom",
"email"
],
"rows": [
[
1,
"Dupont",
"dupont@mail.be"
],
[
2,
"Peeters",
"peeters@mail.be"
],
[
3,
"Janssens",
"j@mail.be"
],
[
4,
"Dupont",
"dupont@mail.be"
],
[
5,
"Maes",
"maes@mail.be"
],
[
6,
"Willems",
"NULL"
],
[
7,
"Claes",
"j@mail.be"
]
]
}
]
},
{
"id": "cas4",
"cat": "sql",
"title": "Complétude d'un champ",
"sit": "La règle de qualité dit : email obligatoire pour migrer.",
"q": "Que renvoie la requête ?",
"options": [
"1",
"0",
"7"
],
"answer": 0,
"explain": "COUNT(*) compte les lignes, WHERE email IS NULL garde les vides : 1 client (Willems). Attention : email = NULL ne marche jamais en SQL, il faut IS NULL.",
"code": "SELECT COUNT(*) FROM clients_src WHERE email IS NULL;",
"tables": [
{
"n": "clients_src",
"cols": [
"id",
"nom",
"email"
],
"rows": [
[
1,
"Dupont",
"dupont@mail.be"
],
[
2,
"Peeters",
"peeters@mail.be"
],
[
3,
"Janssens",
"j@mail.be"
],
[
4,
"Dupont",
"dupont@mail.be"
],
[
5,
"Maes",
"maes@mail.be"
],
[
6,
"Willems",
"NULL"
],
[
7,
"Claes",
"j@mail.be"
]
]
}
]
},
{
"id": "cas5",
"cat": "sql",
"title": "Le piège du = NULL",
"sit": "Un collègue a écrit ce contrôle et conclut « aucun email vide ».",
"q": "Que renvoie sa requête ?",
"options": [
"0",
"1",
"Une erreur"
],
"answer": 0,
"explain": "En SQL, NULL = NULL n'est pas vrai, c'est inconnu : la requête renvoie 0 alors qu'il y a 1 email vide. Contrôle faux = migration fausse. Toujours IS NULL.",
"code": "SELECT COUNT(*) FROM clients_src WHERE email = NULL;",
"tables": [
{
"n": "clients_src",
"cols": [
"id",
"nom",
"email"
],
"rows": [
[
1,
"Dupont",
"dupont@mail.be"
],
[
2,
"Peeters",
"peeters@mail.be"
],
[
3,
"Janssens",
"j@mail.be"
],
[
4,
"Dupont",
"dupont@mail.be"
],
[
5,
"Maes",
"maes@mail.be"
],
[
6,
"Willems",
"NULL"
],
[
7,
"Claes",
"j@mail.be"
]
]
}
]
},
{
"id": "cas6",
"cat": "sql",
"title": "Taux de complétude",
"sit": "Ton tableau de bord qualité affiche un taux d'emails remplis.",
"q": "Que renvoie la requête (en %) ?",
"options": [
"85",
"100",
"14"
],
"answer": 0,
"explain": "COUNT(email) ignore les NULL : 6 sur 7, soit 85 % en division entière. C'est un indicateur de complétude, une des dimensions classiques de la qualité.",
"code": "SELECT COUNT(email) * 100 / COUNT(*) FROM clients_src;",
"tables": [
{
"n": "clients_src",
"cols": [
"id",
"nom",
"email"
],
"rows": [
[
1,
"Dupont",
"dupont@mail.be"
],
[
2,
"Peeters",
"peeters@mail.be"
],
[
3,
"Janssens",
"j@mail.be"
],
[
4,
"Dupont",
"dupont@mail.be"
],
[
5,
"Maes",
"maes@mail.be"
],
[
6,
"Willems",
"NULL"
],
[
7,
"Claes",
"j@mail.be"
]
]
}
]
},
{
"id": "cas7",
"cat": "sql",
"title": "Email partagé",
"sit": "Règle d'unicité : un email = une personne.",
"q": "Que renvoie la requête ?",
"options": [
"j@mail.be | 2",
"dupont@mail.be | 2",
"(aucune ligne)"
],
"answer": 0,
"explain": "On compte les NOMS DIFFÉRENTS par email : j@mail.be appartient à Janssens et Claes. Dupont, lui, a deux lignes mais un seul nom (c'est un doublon, pas un partage).",
"code": "SELECT email, COUNT(DISTINCT nom) FROM clients_src WHERE email IS NOT NULL GROUP BY email HAVING COUNT(DISTINCT nom) > 1;",
"tables": [
{
"n": "clients_src",
"cols": [
"id",
"nom",
"email"
],
"rows": [
[
1,
"Dupont",
"dupont@mail.be"
],
[
2,
"Peeters",
"peeters@mail.be"
],
[
3,
"Janssens",
"j@mail.be"
],
[
4,
"Dupont",
"dupont@mail.be"
],
[
5,
"Maes",
"maes@mail.be"
],
[
6,
"Willems",
"NULL"
],
[
7,
"Claes",
"j@mail.be"
]
]
}
]
},
{
"id": "cas8",
"cat": "sql",
"title": "Checksum de montants",
"sit": "Pour valider une migration financière, tu compares des totaux, pas seulement des volumes.",
"q": "Que renvoie la requête ?",
"options": [
"39.0",
"39",
"NULL"
],
"answer": 0,
"explain": "SUM ignore les NULL : 4 + 15 + 12 + 8 = 39.0. Comparer un total source et cible détecte une ligne perdue OU un montant altéré, ce que le comptage seul ne voit pas.",
"code": "SELECT SUM(prix) FROM impressions;",
"tables": [
{
"n": "impressions",
"cols": [
"id",
"objet",
"filament",
"grammes",
"minutes",
"vendu",
"prix"
],
"rows": [
[
1,
"Porte-clés kanji",
"PLA",
8,
25,
1,
4.0
],
[
2,
"Support manette",
"PETG",
62,
190,
1,
15.0
],
[
3,
"Boîte à cartes",
"PLA",
45,
140,
0,
"NULL"
],
[
4,
"Figurine mochi",
"PLA",
30,
160,
1,
12.0
],
[
5,
"Crochet mural",
"PETG",
18,
55,
0,
"NULL"
],
[
6,
"Grip téléphone",
"TPU",
12,
70,
1,
8.0
]
]
}
]
},
{
"id": "cas9",
"cat": "sql",
"title": "Valeurs hors domaine",
"sit": "Le champ filament ne doit contenir que PLA ou PETG dans le nouveau système.",
"q": "Combien de lignes seraient rejetées ?",
"options": [
"1",
"0",
"2"
],
"answer": 0,
"explain": "NOT IN liste les valeurs hors domaine : une ligne en TPU. Soit on ajoute TPU à la table de référence cible, soit on rejette : c'est une décision métier à faire valider, pas à coder en douce.",
"code": "SELECT COUNT(*) FROM impressions WHERE filament NOT IN ('PLA', 'PETG');",
"tables": [
{
"n": "impressions",
"cols": [
"id",
"objet",
"filament",
"grammes",
"minutes",
"vendu",
"prix"
],
"rows": [
[
1,
"Porte-clés kanji",
"PLA",
8,
25,
1,
4.0
],
[
2,
"Support manette",
"PETG",
62,
190,
1,
15.0
],
[
3,
"Boîte à cartes",
"PLA",
45,
140,
0,
"NULL"
],
[
4,
"Figurine mochi",
"PLA",
30,
160,
1,
12.0
],
[
5,
"Crochet mural",
"PETG",
18,
55,
0,
"NULL"
],
[
6,
"Grip téléphone",
"TPU",
12,
70,
1,
8.0
]
]
}
]
},
{
"id": "cas10",
"cat": "sql",
"title": "Champ obligatoire conditionnel",
"sit": "Règle : une impression vendue doit avoir un prix.",
"q": "Que renvoie la requête ?",
"options": [
"0",
"2",
"4"
],
"answer": 0,
"explain": "Les 4 impressions vendues ont toutes un prix : 0 anomalie. Les 2 prix vides concernent des objets non vendus, ce qui respecte la règle. Un contrôle qui renvoie 0 est aussi une preuve à garder.",
"code": "SELECT COUNT(*) FROM impressions WHERE vendu = 1 AND prix IS NULL;",
"tables": [
{
"n": "impressions",
"cols": [
"id",
"objet",
"filament",
"grammes",
"minutes",
"vendu",
"prix"
],
"rows": [
[
1,
"Porte-clés kanji",
"PLA",
8,
25,
1,
4.0
],
[
2,
"Support manette",
"PETG",
62,
190,
1,
15.0
],
[
3,
"Boîte à cartes",
"PLA",
45,
140,
0,
"NULL"
],
[
4,
"Figurine mochi",
"PLA",
30,
160,
1,
12.0
],
[
5,
"Crochet mural",
"PETG",
18,
55,
0,
"NULL"
],
[
6,
"Grip téléphone",
"TPU",
12,
70,
1,
8.0
]
]
}
]
},
{
"id": "cas11",
"cat": "sql",
"title": "Dédoublonner en gardant le premier",
"sit": "Tu prépares la table de chargement sans doublons, en gardant le plus petit id.",
"q": "Combien de lignes renvoie la requête ?",
"options": [
"6",
"7",
"5"
],
"answer": 0,
"explain": "MIN(id) par couple nom + email : Dupont n'apparaît qu'une fois (id 1). 7 lignes moins 1 doublon = 6. La ligne écartée (id 4) part dans une table de rejets avec sa raison.",
"code": "SELECT COUNT(*) FROM (SELECT MIN(id), nom, email FROM clients_src GROUP BY nom, email);",
"tables": [
{
"n": "clients_src",
"cols": [
"id",
"nom",
"email"
],
"rows": [
[
1,
"Dupont",
"dupont@mail.be"
],
[
2,
"Peeters",
"peeters@mail.be"
],
[
3,
"Janssens",
"j@mail.be"
],
[
4,
"Dupont",
"dupont@mail.be"
],
[
5,
"Maes",
"maes@mail.be"
],
[
6,
"Willems",
"NULL"
],
[
7,
"Claes",
"j@mail.be"
]
]
}
]
},
{
"id": "cas12",
"cat": "sql",
"title": "Différences de contenu",
"sit": "Les ids existent des deux côtés, mais les valeurs ont-elles changé ?",
"q": "Que renvoie la requête ?",
"options": [
"(aucune ligne)",
"4",
"3"
],
"answer": 0,
"explain": "INNER JOIN sur l'id puis comparaison des colonnes : aucune différence pour les 4 clients migrés. Comparer le contenu, pas seulement la présence, c'est la réconciliation complète.",
"code": "SELECT s.id FROM clients_src s JOIN clients_cible c ON s.id = c.id WHERE s.nom <> c.nom OR s.email <> c.email;",
"tables": [
{
"n": "clients_src",
"cols": [
"id",
"nom",
"email"
],
"rows": [
[
1,
"Dupont",
"dupont@mail.be"
],
[
2,
"Peeters",
"peeters@mail.be"
],
[
3,
"Janssens",
"j@mail.be"
],
[
4,
"Dupont",
"dupont@mail.be"
],
[
5,
"Maes",
"maes@mail.be"
],
[
6,
"Willems",
"NULL"
],
[
7,
"Claes",
"j@mail.be"
]
]
},
{
"n": "clients_cible",
"cols": [
"id",
"nom",
"email"
],
"rows": [
[
1,
"Dupont",
"dupont@mail.be"
],
[
2,
"Peeters",
"peeters@mail.be"
],
[
3,
"Janssens",
"j@mail.be"
],
[
5,
"Maes",
"maes@mail.be"
]
]
}
]
},
{
"id": "cas13",
"cat": "py",
"title": "Normaliser avant de comparer",
"sit": "Deux systèmes écrivent le même email différemment.",
"q": "Qu'affiche ce code ?",
"options": [
"True",
"False",
"Une erreur"
],
"answer": 0,
"explain": "strip() enlève les espaces, lower() met en minuscules : les deux deviennent identiques. Normaliser avant de dédoublonner évite de rater des doublons.",
"code": "a = \" Dupont@Mail.be\"\nb = \"dupont@mail.be \"\nprint(a.strip().lower() == b.strip().lower())"
},
{
"id": "cas14",
"cat": "py",
"title": "Compter les rejets",
"sit": "Ton script de migration rejette les dates illisibles au lieu de planter.",
"q": "Qu'affiche ce code ?",
"options": [
"2",
"1",
"3"
],
"answer": 0,
"explain": "strptime échoue sur « 31/02/2024 » (le 31 février n'existe pas) et sur « hier » : 2 rejets. try/except = la table de rejets du script.",
"code": "from datetime import datetime\nrejets = 0\nfor v in [\"2024-01-15\", \"31/02/2024\", \"hier\", \"01/03/2024\"]:\n    for fmt in (\"%Y-%m-%d\", \"%d/%m/%Y\"):\n        try:\n            datetime.strptime(v, fmt)\n            break\n        except ValueError:\n            pass\n    else:\n        rejets += 1\nprint(rejets)"
},
{
"id": "cas15",
"cat": "py",
"title": "Table de correspondance",
"sit": "Le code pays source doit être traduit vers la cible.",
"q": "Qu'affiche ce code ?",
"options": [
"['BE', 'NL', 'INCONNU']",
"['BE', 'NL', 'LU']",
"Une erreur"
],
"answer": 0,
"explain": "Un dictionnaire = une table de mapping. get(clé, défaut) renvoie INCONNU pour un code non prévu au lieu de planter : on le voit au contrôle au lieu de le perdre.",
"code": "mapping = {\"Belgique\": \"BE\", \"Pays-Bas\": \"NL\"}\nsrc = [\"Belgique\", \"Pays-Bas\", \"Luxembourg\"]\nprint([mapping.get(p, \"INCONNU\") for p in src])"
},
{
"id": "cas16",
"cat": "py",
"title": "Ensemble des ids manquants",
"sit": "Réconciliation rapide en Python, sans base de données.",
"q": "Qu'affiche ce code ?",
"options": [
"[4, 6, 7]",
"[1, 2, 3, 5]",
"[]"
],
"answer": 0,
"explain": "La différence de deux ensembles donne les ids de la source absents de la cible : le même résultat que le LEFT JOIN ... IS NULL en SQL.",
"code": "src = {1, 2, 3, 4, 5, 6, 7}\ncible = {1, 2, 3, 5}\nprint(sorted(src - cible))"
},
{
"id": "cas17",
"cat": "py",
"title": "pandas : doublons",
"sit": "Tu profiles un extrait CSV avec pandas.",
"q": "Qu'affiche ce code ?",
"options": [
"1",
"2",
"0"
],
"answer": 0,
"explain": "duplicated() marque les lignes qui répètent une ligne déjà vue : la 2e ligne Dupont. sum() les compte. Le premier exemplaire n'est pas compté.",
"code": "import pandas as pd\ndf = pd.DataFrame({\"nom\": [\"Dupont\", \"Maes\", \"Dupont\"], \"email\": [\"d@m.be\", \"m@m.be\", \"d@m.be\"]})\nprint(df.duplicated().sum())"
},
{
"id": "cas18",
"cat": "py",
"title": "pandas : valeurs vides",
"sit": "Profil de complétude d'une colonne.",
"q": "Qu'affiche ce code ?",
"options": [
"2",
"1",
"4"
],
"answer": 0,
"explain": "isna() repère None et NaN. Attention : la chaîne vide \"\" n'est PAS comptée comme vide par pandas, il faut la traiter à part.",
"code": "import pandas as pd\ns = pd.Series([\"a@b.be\", None, \"\", float(\"nan\")])\nprint(s.isna().sum())"
},
{
"id": "cas19",
"cat": "py",
"title": "Montant au format belge",
"sit": "Le fichier source écrit les montants « 1.250,50 ».",
"q": "Qu'affiche ce code ?",
"options": [
"1250.5",
"1.25",
"Une erreur"
],
"answer": 0,
"explain": "On enlève le séparateur de milliers puis on remplace la virgule par un point avant float(). Sans ça, float(\"1.250,50\") plante.",
"code": "v = \"1.250,50\"\nprint(float(v.replace(\".\", \"\").replace(\",\", \".\")))"
},
{
"id": "cas20",
"cat": "py",
"title": "Règle de qualité en fonction",
"sit": "Tu codes une règle réutilisable pour tous les fichiers.",
"q": "Qu'affiche ce code ?",
"options": [
"2",
"3",
"1"
],
"answer": 0,
"explain": "La règle exige un @ et un point après. « pas-un-email » et « a@b » échouent : 2 anomalies sur 3. Une règle = une fonction testée, réutilisée partout.",
"code": "def email_ok(e):\n    return \"@\" in e and \".\" in e.split(\"@\")[-1]\ndata = [\"a@b.be\", \"pas-un-email\", \"a@b\"]\nprint(sum(not email_ok(e) for e in data))"
},
{
"id": "cas21",
"cat": "py",
"title": "Agréger par lot",
"sit": "Rapport de chargement : lignes par statut.",
"q": "Qu'affiche ce code ?",
"options": [
"{'ok': 3, 'rejet': 2}",
"{'ok': 2, 'rejet': 3}",
"5"
],
"answer": 0,
"explain": "Counter compte les occurrences de chaque statut, comme un GROUP BY statut + COUNT(*).",
"code": "from collections import Counter\nstatuts = [\"ok\", \"rejet\", \"ok\", \"ok\", \"rejet\"]\nprint(dict(Counter(statuts)))"
},
{
"id": "cas22",
"cat": "py",
"title": "Comparer sans tenir compte des accents",
"sit": "Le legacy a perdu les accents, la cible les garde.",
"q": "Qu'affiche ce code ?",
"options": [
"True",
"False",
"Une erreur"
],
"answer": 0,
"explain": "unicodedata décompose « é » en « e » + accent, puis on retire les accents : « Hélécine » et « Helecine » deviennent égaux. Utile pour un rapprochement, jamais pour écraser la donnée cible.",
"code": "import unicodedata\ndef sans_accent(t):\n    return \"\".join(c for c in unicodedata.normalize(\"NFD\", t) if unicodedata.category(c) != \"Mn\")\nprint(sans_accent(\"Hélécine\") == \"Helecine\")"
},
{
"id": "cas23",
"cat": "migration",
"title": "Big bang ou par vagues",
"sit": "Migration de 2 millions de contrats d'assurance, 40 règles de gestion, une seule fenêtre de week-end possible pour la bascule finale.",
"q": "Quelle approche proposes-tu ?",
"options": [
"Des répétitions complètes (dry runs) avant un big bang sur le week-end",
"Migrer directement en production et corriger après",
"Migrer seulement les contrats actifs, sans prévenir le métier"
],
"answer": 0,
"explain": "Une fenêtre unique impose un big bang, mais jamais sans répétitions mesurées : chaque dry run donne la durée réelle, les rejets et la check-list de bascule."
},
{
"id": "cas24",
"cat": "migration",
"title": "Mapping ambigu",
"sit": "Le champ source STATUT contient A, R, S et X. La doc ne parle pas de X.",
"q": "Que fais-tu ?",
"options": [
"Profiler les X (volume, dates, exemples) et faire trancher le métier",
"Mapper X vers A, c'est le plus fréquent",
"Supprimer les lignes X"
],
"answer": 0,
"explain": "Une valeur non documentée est une question métier. Tu arrives avec des faits (combien, depuis quand, exemples) et tu fais décider. La décision va dans le document de mapping."
},
{
"id": "cas25",
"cat": "migration",
"title": "Critère de go/no-go",
"sit": "Dernier dry run : 99,7 % des lignes migrées, 0,3 % de rejets tous expliqués.",
"q": "Qu'est-ce qui décide du go ?",
"options": [
"Les critères d'acceptation signés avant le dry run",
"Le chef de projet",
"Le fait que 99,7 % c'est beaucoup"
],
"answer": 0,
"explain": "Le go/no-go se décide contre des critères fixés à l'avance (taux de rejets, totaux réconciliés, contrôles métier). Sinon on négocie le seuil le jour J."
},
{
"id": "cas26",
"cat": "migration",
"title": "Table de rejets",
"sit": "Ton chargement rencontre une ligne invalide.",
"q": "Que doit faire le traitement ?",
"options": [
"L'écrire dans une table de rejets avec la règle violée, et continuer",
"Arrêter tout le chargement",
"L'ignorer en silence"
],
"answer": 0,
"explain": "Une table de rejets (id, règle, valeur, date) rend chaque perte traçable et corrigeable. Ignorer en silence est la pire option : personne ne sait ce qui manque."
},
{
"id": "cas27",
"cat": "migration",
"title": "Données de référence",
"sit": "Les codes produits de la cible ne correspondent pas à ceux du legacy.",
"q": "Par quoi commences-tu ?",
"options": [
"Migrer et valider les tables de référence avant les données transactionnelles",
"Migrer les contrats d'abord, les codes ensuite",
"Créer les codes manquants à la volée"
],
"answer": 0,
"explain": "Les données transactionnelles pointent vers les références : sans références validées, chaque contrat devient un rejet. Ordre classique : références, maîtres, puis mouvements."
},
{
"id": "cas28",
"cat": "migration",
"title": "Rétro-planning",
"sit": "On te demande la date de bascule dès la première semaine.",
"q": "Quelle réponse est la plus solide ?",
"options": [
"Une fourchette, qui se resserre après le profilage et le premier dry run",
"Une date précise pour rassurer",
"Refuser de donner une date"
],
"answer": 0,
"explain": "Avant profilage, personne ne connaît la qualité réelle des données. Une fourchette honnête qui se resserre vaut mieux qu'une date qui glisse."
},
{
"id": "cas29",
"cat": "migration",
"title": "SCD de type 2",
"sit": "Le métier veut garder l'historique des changements d'adresse dans la cible.",
"q": "Quelle structure choisis-tu ?",
"options": [
"Une ligne par version avec date de début, date de fin et indicateur courant",
"Écraser l'ancienne adresse",
"Une colonne adresse_2, adresse_3..."
],
"answer": 0,
"explain": "SCD2 : chaque changement ferme la ligne courante et en ouvre une nouvelle. On peut répondre à « quelle était l'adresse au 1er mars ? »."
},
{
"id": "cas30",
"cat": "qualite",
"title": "Dimension de qualité",
"sit": "20 % des clients ont une date de naissance au 01/01/1900.",
"q": "Quel problème est-ce surtout ?",
"options": [
"Exactitude : une valeur par défaut déguisée en vraie donnée",
"Complétude : le champ est vide",
"Unicité : des doublons"
],
"answer": 0,
"explain": "Le champ est rempli, donc il passe un contrôle de complétude. Mais la valeur est fausse : c'est un problème d'exactitude, qu'on détecte en regardant la distribution."
},
{
"id": "cas31",
"cat": "qualite",
"title": "Profiler d'abord",
"sit": "Nouvelle source à migrer, aucune documentation fiable.",
"q": "Quelle est ta première action ?",
"options": [
"Profiler : volumes, vides, valeurs distinctes, min/max, formats",
"Écrire le mapping à partir des noms de colonnes",
"Demander un export Excel au métier"
],
"answer": 0,
"explain": "Le profilage montre la réalité avant les hypothèses. Une colonne nommée DATE_FIN peut contenir du texte, des 9999-12-31 ou rien du tout."
},
{
"id": "cas32",
"cat": "qualite",
"title": "Propriétaire de la donnée",
"sit": "Une règle de qualité échoue sur 3 000 lignes du référentiel fournisseurs.",
"q": "Qui doit décider de la correction ?",
"options": [
"Le data owner métier du référentiel",
"L'équipe IT qui charge les données",
"Le premier qui voit l'erreur"
],
"answer": 0,
"explain": "L'IT exécute, le métier décide : le data owner connaît le sens de la donnée et assume la règle. Ton rôle de lead : rendre le problème visible et chiffré."
},
{
"id": "cas33",
"cat": "qualite",
"title": "Indicateur utile",
"sit": "Ton manager veut « suivre la qualité » chaque semaine.",
"q": "Que proposes-tu ?",
"options": [
"Quelques règles métier chiffrées (taux de conformité) avec une tendance",
"Le nombre total de lignes",
"Un score global unique sans détail"
],
"answer": 0,
"explain": "Un indicateur utile pointe une action : règle, taux, tendance, propriétaire. Un score global unique cache où agir."
},
{
"id": "cas34",
"cat": "ia",
"title": "Mapping assisté par IA",
"sit": "Un LLM te propose le mapping de 300 colonnes en 2 minutes.",
"q": "Comment l'utilises-tu ?",
"options": [
"Comme brouillon : tu valides chaque ligne et tu testes sur des données réelles",
"Tel quel, il est plus rapide que toi",
"Pas du tout, l'IA se trompe"
],
"answer": 0,
"explain": "L'IA accélère le premier jet, mais un mapping faux coûte cher. Brouillon IA + validation humaine + tests sur données = gain de temps sans perte de contrôle."
},
{
"id": "cas35",
"cat": "ia",
"title": "Données sensibles et IA",
"sit": "Tu veux demander à un assistant IA public d'analyser un extrait de la table clients.",
"q": "Que fais-tu d'abord ?",
"options": [
"Vérifier la politique de l'entreprise et anonymiser ou utiliser un outil validé",
"Coller l'extrait, c'est plus rapide",
"Envoyer seulement les 1 000 premières lignes"
],
"answer": 0,
"explain": "Des données personnelles envoyées à un outil non validé = risque RGPD et fuite. On passe par l'outil approuvé ou des données anonymisées ou fictives."
},
{
"id": "cas36",
"cat": "ia",
"title": "SQL généré par IA",
"sit": "Une IA t'a écrit une requête de réconciliation qui « a l'air juste ».",
"q": "Comment la valides-tu ?",
"options": [
"Sur un petit jeu de données dont tu connais le résultat attendu",
"En relisant vite",
"En demandant à l'IA si elle est sûre"
],
"answer": 0,
"explain": "Un cas de test avec résultat connu (doublon, NULL, ligne manquante) prouve le comportement. L'IA qui confirme sa propre réponse ne prouve rien."
},
{
"id": "cas37",
"cat": "ia",
"title": "Hallucination",
"sit": "L'IA cite une colonne CLIENT_SEGMENT qui n'existe pas dans le schéma.",
"q": "Comment réduire ce risque ?",
"options": [
"Lui donner le schéma réel dans le prompt et exiger qu'elle s'y limite",
"Lui demander d'être plus intelligente",
"Changer de modèle à chaque erreur"
],
"answer": 0,
"explain": "L'IA invente quand le contexte manque. Fournir le schéma exact (DDL) et une contrainte claire réduit fortement les colonnes inventées."
},
{
"id": "cas38",
"cat": "ia",
"title": "Règles de qualité et IA",
"sit": "Tu as 50 règles de qualité écrites en texte par le métier.",
"q": "Quel usage de l'IA est le plus utile ?",
"options": [
"Traduire chaque règle en requête SQL de contrôle, que tu testes ensuite",
"Laisser l'IA corriger directement les données",
"Demander à l'IA un score qualité global"
],
"answer": 0,
"explain": "Traduire du texte métier en contrôles testables est un excellent usage : rapide à vérifier, traçable. Laisser une IA modifier les données sans contrôle est l'inverse."
},
{
"id": "cas39",
"cat": "rgpd",
"title": "Minimisation",
"sit": "La cible n'a pas besoin du numéro de registre national pour le nouveau service.",
"q": "Que dit le RGPD ?",
"options": [
"Ne pas le migrer : seules les données nécessaires (art. 5.1.c)",
"Le migrer au cas où",
"Le migrer mais en majuscules"
],
"answer": 0,
"explain": "Minimisation des données (RGPD, art. 5.1.c) : on ne traite que ce qui est nécessaire à la finalité. Une migration est le meilleur moment pour arrêter de copier l'inutile."
},
{
"id": "cas40",
"cat": "rgpd",
"title": "Fuite pendant la migration",
"sit": "Un fichier d'extraction avec des données clients a été envoyé par erreur à un prestataire non autorisé.",
"q": "Quel délai le RGPD fixe-t-il pour notifier l'autorité si le risque est réel ?",
"options": [
"72 heures après en avoir pris connaissance",
"30 jours",
"Aucun délai"
],
"answer": 0,
"explain": "RGPD, art. 33 : notification à l'autorité de contrôle dans les 72 heures, sauf si la violation est peu susceptible d'engendrer un risque. D'où l'importance de prévenir tout de suite le DPO."
},
{
"id": "cas41",
"cat": "rgpd",
"title": "Données de test",
"sit": "L'équipe veut tester la migration avec une copie de la production.",
"q": "Quelle pratique est la bonne ?",
"options": [
"Pseudonymiser ou anonymiser les données de test",
"Copier la prod telle quelle, c'est plus réaliste",
"Tester directement en production"
],
"answer": 0,
"explain": "RGPD art. 25 (protection dès la conception) et art. 32 (pseudonymisation parmi les mesures de sécurité) : des environnements de test remplis de vraies données personnelles sont un risque évitable."
},
{
"id": "cas42",
"cat": "rgpd",
"title": "Droit à l'effacement",
"sit": "Un client a obtenu l'effacement de ses données dans le legacy l'an dernier, mais une vieille sauvegarde le contient encore.",
"q": "Que fais-tu pour la migration ?",
"options": [
"Exclure ce client du chargement et documenter l'exclusion",
"Le remigrer depuis la sauvegarde",
"Rien, ce n'est pas ton sujet"
],
"answer": 0,
"explain": "Un effacement accordé (RGPD, art. 17) ne doit pas être annulé par une migration depuis une vieille source. La liste des effacements est une règle de filtre du chargement."
},
{
"id": "cas43",
"cat": "aiact",
"title": "Scoring de crédit",
"sit": "Ta banque veut un modèle d'IA pour évaluer la solvabilité des particuliers.",
"q": "Comment l'AI Act le classe-t-il ?",
"options": [
"Haut risque (annexe III, point 5 b)",
"Risque minimal",
"Interdit"
],
"answer": 0,
"explain": "L'évaluation de la solvabilité des personnes physiques est listée comme haut risque. Conséquence directe pour toi : l'art. 10 impose une gouvernance des données d'entraînement (qualité, pertinence, biais)."
},
{
"id": "cas44",
"cat": "aiact",
"title": "Tarification en assurance",
"sit": "Un assureur veut une IA pour la tarification en assurance vie et santé.",
"q": "Quel est le lien avec ton métier de data quality ?",
"options": [
"Système à haut risque : la qualité des données d'entraînement devient une obligation",
"Aucun lien, c'est un sujet juridique",
"L'IA est interdite en assurance"
],
"answer": 0,
"explain": "Annexe III, point 5 c : évaluation des risques et tarification en assurance vie et santé = haut risque. Art. 10 : données pertinentes, représentatives, avec examen des biais. La data quality devient de la conformité."
},
{
"id": "cas45",
"cat": "nis2",
"title": "Incident significatif",
"sit": "Une entité soumise à NIS2 subit une attaque qui bloque ses systèmes.",
"q": "Quelle est la première échéance de NIS2 ?",
"options": [
"Une alerte précoce sous 24 heures",
"Un rapport sous 30 jours seulement",
"Aucune obligation de signalement"
],
"answer": 0,
"explain": "NIS2, art. 23 : alerte précoce sous 24 heures, notification sous 72 heures, rapport final sous un mois. Les journaux et l'inventaire des données aident à répondre vite."
},
{
"id": "cas46",
"cat": "dora",
"title": "DORA et migration",
"sit": "Tu migres le système de gestion des contrats d'un assureur.",
"q": "Pourquoi DORA te concerne-t-il ?",
"options": [
"Il encadre la résilience numérique des entités financières, dont les changements de systèmes TIC",
"Il ne concerne que les crypto-actifs",
"Il ne s'applique qu'en 2030"
],
"answer": 0,
"explain": "DORA s'applique depuis le 17 janvier 2025 aux banques et assureurs : gestion des risques TIC, tests, incidents, prestataires. Une migration est un changement TIC à risque : plan de retour arrière et tests documentés."
},
{
"id": "cas47",
"cat": "secu",
"title": "Plan de retour arrière",
"sit": "La bascule échoue à 3 h du matin.",
"q": "Qu'est-ce qui aurait dû être prêt ?",
"options": [
"Un plan de retour arrière testé, avec un critère clair pour le déclencher",
"Le numéro du support",
"Rien, on corrige en direct"
],
"answer": 0,
"explain": "Un rollback non testé n'existe pas. Le critère de déclenchement (heure limite, taux d'erreur) est décidé à l'avance pour ne pas improviser sous stress."
},
{
"id": "cas48",
"cat": "secu",
"title": "Accès aux données",
"sit": "Toute l'équipe projet demande un accès complet à la base de production.",
"q": "Que recommandes-tu ?",
"options": [
"Le moindre privilège : accès limité au besoin, tracé, retiré en fin de projet",
"Un compte partagé pour aller plus vite",
"Accès complet pour tous, c'est un projet temporaire"
],
"answer": 0,
"explain": "Moindre privilège et traçabilité sont la base de la sécurité des données. Les comptes partagés rendent impossible de savoir qui a fait quoi."
},
{
"id": "cas49",
"cat": "dora",
"title": "Incident majeur en pleine bascule",
"sit": "Pendant la bascule, le nouveau système de contrats tombe et l'assureur classe l'incident TIC comme majeur.",
"q": "Sous quel délai DORA demande-t-il la notification initiale ?",
"options": [
"4 heures après la classification, et au plus tard 24 heures après la détection",
"72 heures, comme le RGPD",
"Un mois, avec le rapport final"
],
"answer": 0,
"explain": "Règlement délégué (UE) 2025/301, art. 5 : notification initiale sous 4 h après la classification comme majeur (au plus tard 24 h après en avoir pris connaissance), rapport intermédiaire sous 72 h, rapport final sous un mois. Ton journal de bascule (heures, volumes, erreurs) nourrit ces rapports."
},
{
"id": "cas50",
"cat": "qualite",
"title": "Solvency II et provisions techniques",
"sit": "Tu migres les polices vie qui servent au calcul des provisions techniques.",
"q": "Quels trois critères de qualité Solvency II exige-t-il pour ces données ?",
"options": [
"Caractère approprié, exhaustivité, exactitude",
"Rapidité, volume, coût",
"Fraîcheur, format, chiffrement"
],
"answer": 0,
"explain": "Directive Solvency II, art. 82 : l'assureur doit avoir des processus internes qui garantissent le caractère approprié, l'exhaustivité et l'exactitude des données des provisions techniques. Tes contrôles de migration (comptages, sommes de contrôle, règles de qualité) en sont la preuve."
}
];
