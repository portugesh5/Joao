# Vague 2 de l'onglet 学 Cours (programmée le 2026-12-11 à la demande de João) : Outils (voie outils) et Lakehouse (voie lake).
# Chargé par tools/cours.py (exec) : mêmes fonctions voie / F / D / projet, mêmes vérifications.
# Tout s'exécute en Python standard (Pyodide dans l'appli). Ce qui ne tourne pas dans un navigateur (terminal, Git,
# DuckDB, Spark, Delta) est SIMULÉ en quelques lignes pour montrer la mécanique ; la vraie commande est donnée dans le pont.
# Les faits suivent ceux des voies (tools/cursus_outils.py et tools/cursus_lake.py). Sources :
# - Python : re, json, csv, urllib.parse, datetime, fnmatch (https://docs.python.org/3/library/)
# - Codes de statut HTTP : RFC 9110 (https://www.rfc-editor.org/rfc/rfc9110)
# - Git : https://git-scm.com/docs (git status --short : ?? non suivi, A préparé ; .gitignore)
# - DuckDB, lecture de CSV : https://duckdb.org/docs/data/csv/overview
# - Delta Lake et Databricks : journal _delta_log, time travel, VACUUM (rétention par défaut 7 jours)
#   https://docs.databricks.com/aws/en/delta/vacuum ; medallion https://docs.databricks.com/aws/en/lakehouse/medallion ;
#   expectations (warn, drop, fail) https://docs.databricks.com/aws/en/ldp/expectations ; MERGE INTO
#   https://docs.databricks.com/aws/en/delta/merge ; Unity Catalog (catalogue.schéma.table).

# =====================================================================================
# OUTILS
# =====================================================================================
voie("outils", "Outils", "具", "--fun", "py",
     "Les outils du quotidien d'un data lead : terminal, Git, regex, JSON, CSV, dates. Le terminal et Git ne tournent pas dans "
     "ton navigateur : on les simule en Python pour voir ce qu'ils font, et la vraie commande est dans le pont. Le reste est du vrai Python.")

F(1, "Terminal : se repérer",
  "Dans un terminal, ls liste les fichiers, cd change de dossier, .. veut dire « le dossier parent ». Le joker * remplace n'importe quelle suite de caractères : ls *.csv = tous les fichiers qui finissent par .csv.",
  "Le joker *, c'est ton LIKE '%.csv'. La vraie commande : ls *.csv.",
  [(r"""
from fnmatch import fnmatch
dossier = ["app.log", "clients.csv", "polices.csv", "notes.txt"]
print([f for f in dossier if fnmatch(f, "*.csv")])
""", "fnmatch applique le joker comme le terminal : seuls clients.csv et polices.csv finissent par .csv.", "['clients.csv', 'polices.csv']"),
   (r"""
import posixpath
print(posixpath.normpath("export/2026/.."))
print(posixpath.normpath("export/2026/../2025/lot1"))
""", "normpath résout les .. comme cd : export/2026 puis on remonte d'un cran, on est dans export. Le 2e chemin redescend dans 2025/lot1.", "export\nexport/2025/lot1")],
  "À toi : cherche les fichiers \"*.txt\" dans le 1er exemple.")

F(2, "Terminal : lire et chercher",
  "head montre le début d'un fichier (instantané même sur 2 Go), wc -l compte les lignes, grep garde les lignes qui contiennent un mot, cut extrait une colonne. N'oublie jamais la ligne d'en-tête dans tes comptes.",
  "head = LIMIT, grep = WHERE ligne LIKE '%mot%', cut -d';' -f3 = SELECT 3e colonne. wc -l moins 1 = le nombre d'enregistrements.",
  [(r"""
fichier = "id;nom;ville\n1;Ana;Wavre\n2;Bob;Gand\n3;Chloé;Wavre\n"
lignes = fichier.splitlines()
print("wc -l :", len(lignes), "· enregistrements :", len(lignes) - 1)
print("head -n 2 :", lignes[:2])
""", "4 lignes dont l'en-tête : 3 enregistrements. lignes[:2] = les 2 premières, en-tête compris, comme head -n 2.", "wc -l : 4 · enregistrements : 3"),
   (r"""
log = ["08:00 INFO start", "08:00 ERROR db timeout", "08:01 INFO load", "08:02 ERROR api 500"]
print([l for l in log if "ERROR" in l])
villes = [l.split(";")[2] for l in "id;nom;ville\n1;Ana;Wavre\n2;Bob;Gand".splitlines()]
print(villes)
""", "grep rend les lignes ENTIÈRES qui contiennent ERROR. split(\";\")[2] = cut -d';' -f3 : la 3e colonne, en-tête compris.", "['ville', 'Wavre', 'Gand']")],
  "À toi : cherche \"INFO\" au lieu de \"ERROR\".")

F(3, "Pipes et redirections",
  "Le pipe | envoie la sortie d'une commande dans la suivante : grep ERROR app.log | wc -l compte les erreurs. > écrit dans un fichier en ÉCRASANT ce qu'il y avait, >> ajoute à la fin.",
  "Le pipe, c'est une requête imbriquée : SELECT COUNT(*) FROM (SELECT ... WHERE ...). cut | sort -u = SELECT DISTINCT ... ORDER BY.",
  [(r"""
log = ["INFO start", "ERROR db", "INFO load", "ERROR api"]
erreurs = [l for l in log if "ERROR" in l]
print("grep ERROR | wc -l :", len(erreurs))
villes = ["Wavre", "Gand", "Wavre", "Liège"]
print("sort -u :", sorted(set(villes)))
""", "Étape 1 garde 2 lignes, étape 2 les compte : 2. sorted(set(...)) = trier sans doublon : Gand, Liège, Wavre.", "sort -u : ['Gand', 'Liège', 'Wavre']"),
   (r"""
journal = []
journal = ["lot 1"]            # echo "lot 1" > journal.txt
journal = ["lot 2"]            # echo "lot 2" > journal.txt (écrase)
journal = journal + ["lot 3"]  # echo "lot 3" >> journal.txt (ajoute)
print(journal)
""", "Le 2e > a remplacé lot 1 ; seul >> ajoute. Le journal ne garde que lot 2 et lot 3 : un classique pour perdre un journal de chargement.", "['lot 2', 'lot 3']")],
  "À toi : remplace le 2e > par un ajout (>>) et relance : lot 1 revient.")

F(4, "Git : suivre ses fichiers",
  "Git garde l'historique de tes scripts. Un fichier neuf est inconnu (?? dans git status --short). git add le PRÉPARE (A), git commit le sauvegarde avec un message. git log montre les commits, le plus récent en haut.",
  "Un commit, c'est un INSERT dans une table d'historique qu'on ne modifie jamais. git log = SELECT message ORDER BY date DESC.",
  [(r"""
prepares = set()
def status(fichier):
    return ("A " if fichier in prepares else "??") + " " + fichier
print(status("rapport.sql"))
prepares.add("rapport.sql")   # git add rapport.sql
print(status("rapport.sql"))
""", "Avant git add : ?? (inconnu). Après : A (préparé). Tant que le commit n'est pas fait, rien n'est dans l'historique.", "A  rapport.sql"),
   (r"""
historique = []
historique.append("Ajoute le rapport")
historique.append("Corrige le filtre")
for message in reversed(historique):
    print(message)
""", "On ajoute les commits dans l'ordre, git log les montre à l'envers : le plus récent en haut. Un bon message dit ce qui change.", "Corrige le filtre\nAjoute le rapport")],
  "À toi : ajoute un 3e commit « Ajoute le contrôle des dates » et relance.")

F(5, "Git : branches et .gitignore",
  "Une branche = une ligne de travail à part (git switch -c fix-dates) : main reste propre jusqu'à la fusion. Si deux branches changent la même ligne, Git ne devine pas : conflit, un humain tranche. Le .gitignore liste ce que Git ne doit JAMAIS suivre : CSV clients, .env avec des secrets.",
  "Un conflit de fusion, c'est un écart de réconciliation : deux valeurs pour la même clé, quelqu'un décide.",
  [(r"""
from fnmatch import fnmatch
gitignore = ["*.csv", ".env"]
for f in [".env", "data.csv", "script.py", ".gitignore"]:
    ignore = any(fnmatch(f, m) for m in gitignore)
    print(f, "ignoré" if ignore else "suivi")
""", "data.csv et .env correspondent à un motif : ignorés. script.py et le .gitignore lui-même sont suivis. Un CSV client poussé sur GitHub = une fuite RGPD.", "data.csv ignoré"),
   (r"""
base = "taux = 0.21"
main = "taux = 0.21"
branche = "taux = 0.06"
if main != base and branche != base and main != branche:
    print("CONFLIT")
else:
    print("Fusion auto :", branche if branche != base else main)
""", "Seule la branche a changé la ligne : Git prend sa version tout seul. Change aussi main et les deux versions s'opposent : conflit.", "Fusion auto : taux = 0.06")],
  "À toi : mets main = \"taux = 0.12\" et relance le 2e exemple.")

F(6, "Expressions régulières",
  "Une regex décrit un motif de texte. \\d = un chiffre, + = un ou plusieurs, {4} = exactement 4. findall trouve tout, fullmatch vérifie que le texte ENTIER respecte le motif, les parenthèses capturent un morceau.",
  "C'est un LIKE surpuissant. fullmatch(r\"\\d{4}\", code_postal) = ta règle de validité sur un code postal belge.",
  [(r"""
import re
print(re.findall(r"\d+", "Police 123, avenant 45"))
print(bool(re.fullmatch(r"\d{4}", "1300")), bool(re.fullmatch(r"\d{4}", "13000")))
""", "\\d+ avale les chiffres qui se suivent : 123 et 45. 13000 contient bien 4 chiffres d'affilée, mais fullmatch veut le texte entier : False.", "True False"),
   (r"""
import re
m = re.search(r"(\d{4})-(\d{2})", "export_2026-12.csv")
print("Année :", m.group(1), "· mois :", m.group(2))
""", "Les deux paires de parenthèses capturent l'année (group 1) et le mois (group 2) dans le nom du fichier de livraison.", "Année : 2026 · mois : 12")],
  "À toi : teste fullmatch sur \"1300a\" dans le 1er exemple.")

F(7, "JSON et API REST",
  "Une API REST répond presque toujours en JSON : des objets {clé: valeur} et des listes imbriqués. Les paramètres d'une URL s'encodent (pas d'espace). Le code de statut dit ce qui s'est passé : 200 OK, 401 authentification manquante ou invalide, 404 introuvable, 5xx erreur du serveur (RFC 9110).",
  "Naviguer dans un JSON, c'est suivre des jointures : client, puis ses polices, puis la 2e.",
  [(r"""
import json
d = json.loads('{"client": {"nom": "Ana", "polices": [101, 102]}}')
print(d["client"]["nom"], d["client"]["polices"][1])
""", "client, puis nom ; client, puis polices, puis la position 1 (la 2e, on compte depuis 0) : 102.", "Ana 102"),
   (r"""
from urllib.parse import urlencode
print("https://api.exemple.be/v1/clients?" + urlencode({"ville": "La Hulpe", "page": 2}))
sens = {200: "OK", 401: "vérifie le token", 404: "mauvaise adresse", 500: "erreur côté serveur"}
print(401, "->", sens[401])
""", "urlencode remplace l'espace par + et colle les paramètres avec &. Un 401 : on vérifie d'abord le token (lu dans une variable d'environnement, jamais écrit en dur).", "ville=La+Hulpe&page=2")],
  "À toi : ajoute le paramètre \"actif\": \"oui\" dans l'URL.")

F(8, "CSV et encodages",
  "Un CSV belge utilise souvent ; (la virgule sert aux décimales). Le lecteur CSV rend du TEXTE : 12,50 doit être converti. Encodage : de l'UTF-8 relu en Windows-1252 donne du mojibake (Liège devient LiÃ¨ge). Le BOM, un caractère invisible en tête, se retire en lisant en utf-8-sig.",
  "Le CSV en texte, c'est une colonne VARCHAR qui contient des montants : il faut un CAST, et pour la virgule un REPLACE avant.",
  [(r"""
import csv, io
texte = "id;nom;montant\n1;Ana;12,50\n2;Bob;8,00\n"
lignes = list(csv.DictReader(io.StringIO(texte), delimiter=";"))
total = sum(float(l["montant"].replace(",", ".")) for l in lignes)
print(lignes[0]["montant"], "->", total)
""", "DictReader lit chaque ligne en dictionnaire. 12,50 arrive en texte ; on remplace la virgule par un point puis float : 12,5 + 8 = 20,5.", "12,50 -> 20.5"),
   (r"""
print("Liège".encode("utf-8").decode("cp1252"))
brut = b"\xef\xbb\xbfid;nom"
print(brut.decode("utf-8").split(";")[0] == "id", brut.decode("utf-8-sig").split(";")[0] == "id")
""", "Le è fait 2 octets en UTF-8, relus en Windows-1252 ils donnent Ã¨. Avec le BOM, la 1re colonne vaut \\ufeffid et pas id (False) ; utf-8-sig le retire (True).", "LiÃ¨ge\nFalse True")],
  "À toi : ajoute une ligne 3;Chloé;30,00 dans le 1er exemple.")

F(9, "Dates et fuseaux",
  "En migration, toutes les dates passent en ISO 8601 (AAAA-MM-JJ) dès l'entrée. strptime lit une date selon un modèle : %d/%m/%Y pour le format belge. Pour l'heure, on stocke en UTC avec le fuseau explicite : Bruxelles est à UTC+1 en hiver, UTC+2 en été.",
  "C'est un TO_DATE('04/12/2026', 'DD/MM/YYYY') : le modèle dit où est le mois. L'inverser passe inaperçu jusqu'au 13 du mois.",
  [(r"""
from datetime import datetime
d = datetime.strptime("04/12/2026", "%d/%m/%Y")
print(d.date().isoformat(), "· mois :", d.month)
u = datetime.strptime("04/12/2026", "%m/%d/%Y")
print("Lu à l'américaine :", u.date().isoformat())
""", "Avec le modèle belge, 12 est le mois : 2026-12-04. Lu à l'américaine, la même chaîne devient le 12 avril : 2026-04-12.", "Lu à l'américaine : 2026-04-12"),
   (r"""
from datetime import datetime, timezone, timedelta
ete = timezone(timedelta(hours=2))
midi = datetime(2026, 7, 1, 12, 0, tzinfo=ete)
print(midi.astimezone(timezone.utc).isoformat())
""", "En juillet, Bruxelles est à UTC+2 : midi chez toi = 10 h UTC. Ici le décalage est fixé à la main ; dans un vrai script, ZoneInfo(\"Europe/Brussels\") gère l'heure d'été toute seule.", "2026-07-01T10:00:00+00:00")],
  "À toi : passe la date du 1er exemple au 13/12/2026 et regarde ce que donne la lecture américaine.")

F(10, "DuckDB et Power Query",
  "DuckDB lance ton SQL directement sur un fichier : SELECT ville, count(*) FROM 'clients.csv' GROUP BY ville. Power Query enregistre tes étapes de nettoyage et les REJOUE sur le fichier du mois suivant. Les deux rendent un nettoyage reproductible.",
  "DuckDB = ton SQL tel quel sur un CSV. Power Query = un script fait de clics. On les simule ici : un GROUP BY en Python, puis une liste d'étapes rejouées.",
  [(r"""
from collections import Counter
clients = [("Ana", "Wavre"), ("Bob", "Gand"), ("Chloé", "Wavre"), ("Dirk", "Liège")]
par_ville = Counter(v for _, v in clients)
print(par_ville.most_common(1))
""", "SELECT ville, count(*) AS n ... ORDER BY n DESC LIMIT 1 : Wavre, 2 clients.", "[('Wavre', 2)]"),
   (r"""
etapes = [str.strip, str.lower, lambda t: t.replace(" ", "_")]
def rejouer(valeur):
    for etape in etapes:
        valeur = etape(valeur)
    return valeur
print(rejouer("  Date Effet "), rejouer(" Code Postal"))
""", "Les 3 étapes (enlever les espaces autour, minuscules, espaces en _) sont une recette : on la rejoue sur chaque nouvelle colonne, comme Actualiser dans Power Query.", "date_effet code_postal")],
  "À toi : ajoute une étape qui remplace \"é\" par \"e\" et teste avec \" Numéro Police\".")

# ---------- Outils : « Inspecteur de livraison » ----------
projet("outils", "Inspecteur de livraison", "Un fichier arrive du fournisseur : on repère les CSV, on compte les erreurs du log, on lit la période dans le nom, on lit le CSV (BOM et virgules), on convertit les dates en ISO, on prépare l'appel d'API de confirmation, sans jamais suivre dans Git ce qui ne doit pas l'être.",
r"""
print("=== Inspecteur de livraison ===")
dossier = ["clients_2026-12.csv", "app.log", ".env", "lisez-moi.txt"]
log = ["INFO start", "ERROR ligne 4 : date invalide", "INFO fin"]
brut = "\ufeffid;nom;ville;montant;date\n1;Ana;Wavre;12,50;04/12/2026\n2;Bob;Gand;8,00;05/12/2026\n3;Chloé;Wavre;30,00;06/12/2026\n".encode("utf-8")
fichiers = fichiers_csv(dossier)
print("Fichiers CSV :", fichiers)
print("Erreurs dans le log :", compter_erreurs(log))
print("Période :", periode(fichiers[0]))
lignes = [l.split(";") for l in brut.decode("utf-8-sig").splitlines()]
print("1re colonne :", lignes[0][0])
print("Villes :", distinctes([l[2] for l in lignes[1:]]))
print("Total :", sum(montant(l[3]) for l in lignes[1:]))
print("Dates ISO :", [date_iso(l[4]) for l in lignes[1:]])
print("Colonnes propres :", [rejouer(c, [str.strip, str.lower]) for c in [" ID", "Nom "]])
print("Git :", [(f, "ignoré" if ignore(f, ["*.csv", ".env"]) else statut(f, set())) for f in dossier])
print("Confirmation :", url_api("https://api.exemple.be/v1/livraisons", {"periode": "2026-12", "statut": "ok"}))
""", "Inspecteur de livraison")

D("outils", 1, "Repérer les CSV", "Garde les noms qui respectent le joker *.csv.",
r"""
from fnmatch import fnmatch
def fichiers_csv(noms):
    return [n for n in noms if ___]
""", r"""
from fnmatch import fnmatch
def fichiers_csv(noms):
    return [n for n in noms if fnmatch(n, "*.csv")]
""", [("garde les CSV", "fichiers_csv(['a.csv', 'b.log', 'c.csv']) == ['a.csv', 'c.csv']"), ("rien sinon", "fichiers_csv(['a.txt']) == []")],
  indice="fnmatch(n, \"*.csv\").")
D("outils", 2, "Compter les erreurs", "Le nombre de lignes qui contiennent ERROR (grep ERROR | wc -l).",
r"""
def compter_erreurs(lignes):
    return sum(1 for l in lignes if ___)
""", r"""
def compter_erreurs(lignes):
    return sum(1 for l in lignes if "ERROR" in l)
""", [("2 erreurs", "compter_erreurs(['INFO a', 'ERROR b', 'ERROR c']) == 2"), ("aucune", "compter_erreurs(['INFO a']) == 0")],
  indice="\"ERROR\" in l.")
D("outils", 3, "Les valeurs distinctes", "Triées, sans doublon (cut | sort -u).",
r"""
def distinctes(valeurs):
    return ___
""", r"""
def distinctes(valeurs):
    return sorted(set(valeurs))
""", [("trie et dédoublonne", "distinctes(['Wavre', 'Gand', 'Wavre']) == ['Gand', 'Wavre']")], indice="sorted(set(valeurs)).")
D("outils", 4, "Le statut Git", "Renvoie « A » si le fichier est préparé (dans prepares), sinon « ?? ».",
r"""
def statut(fichier, prepares):
    return ___
""", r"""
def statut(fichier, prepares):
    return "A" if fichier in prepares else "??"
""", [("préparé", "statut('r.sql', {'r.sql'}) == 'A'"), ("inconnu", "statut('r.sql', set()) == '??'")],
  indice="\"A\" if fichier in prepares else \"??\".")
D("outils", 5, "Le .gitignore", "True si le nom correspond à au moins un motif du .gitignore.",
r"""
from fnmatch import fnmatch
def ignore(nom, motifs):
    return ___
""", r"""
from fnmatch import fnmatch
def ignore(nom, motifs):
    return any(fnmatch(nom, m) for m in motifs)
""", [("CSV ignoré", "ignore('data.csv', ['*.csv', '.env'])"), (".env ignoré", "ignore('.env', ['*.csv', '.env'])"),
      ("script suivi", "not ignore('script.py', ['*.csv', '.env'])")], indice="any(fnmatch(nom, m) for m in motifs).")
D("outils", 6, "Lire la période", "Dans le nom du fichier, renvoie « AAAA-MM » (année et mois capturés).",
r"""
import re
def periode(nom):
    m = re.search(___, nom)
    return m.group(1) + "-" + m.group(2)
""", r"""
import re
def periode(nom):
    m = re.search(r"(\d{4})-(\d{2})", nom)
    return m.group(1) + "-" + m.group(2)
""", [("export_2026-12.csv", "periode('export_2026-12.csv') == '2026-12'"), ("clients_2025-03.csv", "periode('clients_2025-03.csv') == '2025-03'")],
  indice="r\"(\\d{4})-(\\d{2})\".")
D("outils", 7, "Construire l'URL", "La base, un ?, puis les paramètres encodés.",
r"""
from urllib.parse import urlencode
def url_api(base, params):
    return base + "?" + ___
""", r"""
from urllib.parse import urlencode
def url_api(base, params):
    return base + "?" + urlencode(params)
""", [("espaces encodés", "url_api('https://x.be/c', {'ville': 'La Hulpe'}) == 'https://x.be/c?ville=La+Hulpe'"),
      ("deux paramètres", "url_api('https://x.be/c', {'a': 1, 'b': 2}).endswith('a=1&b=2')")], indice="urlencode(params).")
D("outils", 8, "Lire un montant belge", "Transforme « 12,50 » en nombre 12.5.",
r"""
def montant(texte):
    return float(___)
""", r"""
def montant(texte):
    return float(texte.replace(",", "."))
""", [("12,50", "montant('12,50') == 12.5"), ("8,00", "montant('8,00') == 8.0")], indice="texte.replace(\",\", \".\").")
D("outils", 9, "Date belge vers ISO", "Lis JJ/MM/AAAA et renvoie AAAA-MM-JJ.",
r"""
from datetime import datetime
def date_iso(texte):
    return datetime.strptime(texte, ___).date().isoformat()
""", r"""
from datetime import datetime
def date_iso(texte):
    return datetime.strptime(texte, "%d/%m/%Y").date().isoformat()
""", [("04/12/2026", "date_iso('04/12/2026') == '2026-12-04'"), ("13/01/2027", "date_iso('13/01/2027') == '2027-01-13'")],
  indice="Le modèle belge : \"%d/%m/%Y\".")
D("outils", 10, "Rejouer les étapes", "Applique chaque étape à la valeur, dans l'ordre, et renvoie le résultat.",
r"""
def rejouer(valeur, etapes):
    for etape in etapes:
        valeur = ___
    return valeur
""", r"""
def rejouer(valeur, etapes):
    for etape in etapes:
        valeur = etape(valeur)
    return valeur
""", [("strip puis lower", "rejouer('  ID ', [str.strip, str.lower]) == 'id'"), ("aucune étape", "rejouer('x', []) == 'x'")],
  indice="etape(valeur).")

# =====================================================================================
# LAKEHOUSE
# =====================================================================================
voie("lake", "Lakehouse", "湖", "--ai", "py",
     "Databricks, Delta, Spark : ils ne tournent pas dans ton navigateur. Alors on construit un mini-lakehouse en Python, avec des listes "
     "de lignes : tu vois POURQUOI Delta garde un journal, comment marche le time travel, ce que fait un MERGE. La vraie commande est dans le pont.")

F(1, "Lake, warehouse, lakehouse",
  "Un data lake stocke des fichiers bruts de toutes formes, pas cher, mais sans schéma ni transactions : il peut devenir un marécage. Un data warehouse impose des tables propres et typées. Le lakehouse met les garanties d'un entrepôt sur le stockage d'un lake : une seule copie des données.",
  "Le warehouse, c'est ton monde SQL : CREATE TABLE avec des types. Le lake, c'est un dossier rempli d'exports, chacun avec ses colonnes.",
  [(r"""
lake = [{"id": 1, "nom": "Ana"}, {"id": "2", "name": "Bob"}, {"ID": 3, "nom": "Chloé", "ville": "Wavre"}]
schemas = {tuple(sorted(f)) for f in lake}
print("Fichiers :", len(lake), "· schémas différents :", len(schemas))
""", "3 fichiers, 3 jeux de colonnes différents (nom ou name, id ou ID) : personne ne sait lequel est le bon. C'est le marécage.", "schémas différents : 3"),
   (r"""
schema = {"id": int, "nom": str}
def accepte(ligne):
    return set(ligne) == set(schema) and all(isinstance(ligne[c], t) for c, t in schema.items())
print(accepte({"id": 1, "nom": "Ana"}), accepte({"id": "2", "nom": "Bob"}))
""", "L'entrepôt (et le lakehouse) vérifie colonnes ET types : id en texte (\"2\") est refusé.", "True False")],
  "À toi : ajoute \"ville\": str au schéma et relance.")

F(2, "Delta Lake",
  "Une table Delta = des fichiers de données + un journal de transactions (_delta_log). Une écriture n'est validée qu'à la fin, dans le journal (ACID) : un chargement qui plante à 60 % ne laisse rien de visible. Par défaut, Delta refuse une écriture au mauvais schéma.",
  "C'est BEGIN TRANSACTION ... COMMIT, posé sur des fichiers : sans COMMIT, personne ne voit rien.",
  [(r"""
table = [{"id": 1}, {"id": 2}]
lot = [{"id": 3}, {"id": 4}, {"id": 5}]
brouillon = list(table)
try:
    for i, ligne in enumerate(lot):
        if i == 2:
            raise RuntimeError("le cluster tombe à 60 %")
        brouillon.append(ligne)
    table = brouillon          # le commit dans le journal
except RuntimeError as e:
    print("Échec :", e)
print("Le lecteur voit", len(table), "lignes")
""", "Les lignes s'écrivent dans un brouillon ; la table n'est remplacée qu'au commit. Le chargement plante avant : le lecteur voit toujours les 2 lignes d'avant, jamais un demi-lot.", "Le lecteur voit 2 lignes"),
   (r"""
schema = {"id": int, "montant": float}
lot = [{"id": 1, "montant": 12.5}, {"id": 2, "montant": "8,00"}]
mauvais = [l for l in lot if not isinstance(l["montant"], schema["montant"])]
print("Écriture refusée" if mauvais else "Écriture acceptée", "·", len(mauvais), "ligne fautive")
""", "Un seul montant en texte suffit : tout le lot est refusé. Mieux vaut un échec visible qu'une table corrompue en silence (pour accepter une nouvelle colonne, on le demande avec mergeSchema).", "Écriture refusée · 1 ligne fautive")],
  "À toi : remplace \"8,00\" par 8.0 et relance le 2e exemple.")

F(3, "L'historique et le time travel",
  "Chaque écriture crée une nouvelle version de la table. DESCRIBE HISTORY dit qui a fait quoi et quand ; VERSION AS OF lit une version passée. VACUUM supprime les vieux fichiers : avec la rétention par défaut (7 jours), on ne remonte pas au-delà avec certitude.",
  "SELECT * FROM t VERSION AS OF 11 : l'état juste avant la version 12. Parfait pour une réconciliation avant / après.",
  [(r"""
versions = []
versions.append([{"id": 1, "prime": 100}])
versions.append([{"id": 1, "prime": 100}, {"id": 2, "prime": 50}])
versions.append([{"id": 1, "prime": 120}, {"id": 2, "prime": 50}])
print("Version actuelle :", len(versions) - 1)
print("VERSION AS OF 1 :", versions[1])
""", "3 écritures = versions 0, 1 et 2. La version 1 montre la prime de 100, avant la mise à jour qui l'a passée à 120.", "Version actuelle : 2"),
   (r"""
from datetime import date, timedelta
aujourdhui = date(2026, 12, 19)
retention = timedelta(days=7)
for jours in [3, 10]:
    v = aujourdhui - timedelta(days=jours)
    print(v, "lisible" if aujourdhui - v <= retention else "peut-être effacée par VACUUM")
""", "Avec 7 jours de rétention, la version d'il y a 3 jours est lisible, celle d'il y a 10 jours peut avoir perdu ses fichiers. Pour garder plus, on augmente delta.deletedFileRetentionDuration.", "2026-12-09 peut-être effacée par VACUUM")],
  "À toi : lis VERSION AS OF 0 dans le 1er exemple.")

F(4, "Medallion : bronze, silver, gold",
  "Bronze = le brut tel qu'il arrive (ta preuve, on ne le nettoie pas). Silver = propre, dédoublonné, normalisé, au grain fin : là vivent tes règles de transformation. Gold = des agrégats qui répondent à une question métier.",
  "Bronze = l'extraction source gardée intacte. Silver = tes règles de mapping. Gold = le SELECT produit, SUM(prime) GROUP BY produit.",
  [(r"""
bronze = [{"id": 1, "pays": " be"}, {"id": 1, "pays": " be"}, {"id": 2, "pays": "FR "}]
vus, silver = set(), []
for l in bronze:
    if l["id"] not in vus:
        vus.add(l["id"])
        silver.append({"id": l["id"], "pays": l["pays"].strip().upper()})
print(silver)
""", "Silver retire le doublon de l'id 1 et normalise le code pays. Bronze, lui, garde ses 3 lignes : on peut toujours rejouer.", "[{'id': 1, 'pays': 'BE'}, {'id': 2, 'pays': 'FR'}]"),
   (r"""
from collections import defaultdict
silver = [{"produit": "auto", "prime": 300}, {"produit": "habitation", "prime": 200}, {"produit": "auto", "prime": 150}]
gold = defaultdict(int)
for l in silver:
    gold[l["produit"]] += l["prime"]
print(dict(gold))
""", "Gold = une ligne par produit avec la somme : auto 450, habitation 200. On y lit, on n'y corrige pas.", "{'auto': 450, 'habitation': 200}")],
  "À toi : ajoute une ligne {\"produit\": \"vie\", \"prime\": 90} en silver et relance.")

F(5, "Unity Catalog",
  "Unity Catalog range tout en 3 niveaux : catalogue.schéma.table (souvent un catalogue par environnement, un schéma par couche). Les droits se donnent en SQL : GRANT SELECT pour lire. Il trace aussi le lignage : d'où vient chaque colonne.",
  "prod.silver.clients se lit comme une adresse : la base, le dossier, la table. GRANT SELECT = le moindre privilège.",
  [(r"""
catalogue, schema, table = "prod.silver.clients".split(".")
print("catalogue :", catalogue, "· schéma :", schema, "· table :", table)
""", "split(\".\") découpe le nom complet : silver est le schéma (la couche medallion), prod le catalogue (l'environnement).", "schéma : silver"),
   (r"""
grants = {("analystes", "prod.gold.primes"): {"SELECT"}}
def peut(groupe, table, action):
    return action in grants.get((groupe, table), set())
print(peut("analystes", "prod.gold.primes", "SELECT"), peut("analystes", "prod.gold.primes", "MODIFY"))
""", "Les analystes ont GRANT SELECT sur la table gold : ils lisent, mais ne modifient pas. Réflexe RGPD et NIS2.", "True False")],
  "À toi : donne aussi \"MODIFY\" aux analystes, puis demande-toi si c'est vraiment nécessaire.")

F(6, "Lire du PySpark (1)",
  "Un DataFrame Spark est paresseux : filter, withColumn préparent un plan, rien ne tourne avant une action (count, show, write). filter = WHERE, withColumn = une colonne calculée.",
  "df.filter(df.prime > 1000) = WHERE prime > 1000. df.withColumn(\"annuelle\", F.col(\"mensuelle\") * 12) = SELECT *, mensuelle * 12 AS annuelle.",
  [(r"""
plan = []
plan.append("filter statut == ACTIF")
plan.append("withColumn prime_annuelle")
print("Étapes prévues :", len(plan), "· lignes lues :", 0)
def count(df):
    print("Action ! Spark exécute :", " puis ".join(plan))
    return len(df)
print(count([1, 2, 3]))
""", "Les deux premières lignes ne lisent rien : elles notent le plan. C'est count() qui déclenche tout, en une seule lecture.", "Étapes prévues : 2 · lignes lues : 0"),
   (r"""
df = [{"id": 1, "mensuelle": 50}, {"id": 2, "mensuelle": 120}]
grosses = [l for l in df if l["mensuelle"] > 100]
avec_annuelle = [{**l, "annuelle": l["mensuelle"] * 12} for l in df]
print(grosses)
print(avec_annuelle[0])
""", "filter garde la ligne 2 (120 > 100). withColumn ajoute annuelle à chaque ligne : 50 × 12 = 600.", "'annuelle': 600")],
  "À toi : change le seuil à 40 dans le 2e exemple.")

F(7, "Lire du PySpark (2)",
  "groupBy(...).agg(...) = GROUP BY avec agrégat. Une jointure left_anti garde les lignes de gauche SANS correspondance à droite : la base d'une réconciliation. En écriture, mode(\"append\") ajoute, mode(\"overwrite\") remplace : un append relancé deux fois, ce sont des doublons.",
  "source.join(cible, \"id\", \"left_anti\") = SELECT s.* FROM source s LEFT JOIN cible c ON c.id = s.id WHERE c.id IS NULL.",
  [(r"""
source = [{"id": 1}, {"id": 2}, {"id": 3}, {"id": 5}]
cible = [{"id": 1}, {"id": 3}]
ids_cible = {c["id"] for c in cible}
manquants = [s for s in source if s["id"] not in ids_cible]
print("Manquants :", manquants)
""", "On met les id de la cible dans un ensemble, puis on garde ceux de la source qui n'y sont pas : 2 et 5.", "Manquants : [{'id': 2}, {'id': 5}]"),
   (r"""
table = [{"id": 1}]
lot = [{"id": 2}]
table_append = table + lot + lot           # le job relancé deux fois en append
table_overwrite = list(lot)                # overwrite remplace tout
print(len(table_append), "lignes en append,", len(table_overwrite), "en overwrite")
""", "Rejoué deux fois en append, le lot se retrouve en double (3 lignes). Overwrite remplace la table par le lot (1 ligne). D'où MERGE pour les chargements incrémentaux.", "3 lignes en append, 1 en overwrite")],
  "À toi : ajoute {\"id\": 5} dans la cible et relance le 1er exemple.")

F(8, "Ingérer les données",
  "Auto Loader lit un dossier où arrivent des fichiers : il ne traite que les NOUVEAUX et garde la trace de ceux déjà vus (pas de doublons si le job relance). En bronze, on garde le nom du fichier source sur chaque ligne. Une nouvelle colonne s'accepte explicitement, en le documentant.",
  "Le fichier source sur chaque ligne, c'est ta colonne d'audit : WHERE fichier_source = 'lot_0412.csv' retrouve le lot fautif.",
  [(r"""
deja_vus = {"lot_0401.csv", "lot_0402.csv"}
dossier = ["lot_0401.csv", "lot_0402.csv", "lot_0403.csv"]
nouveaux = [f for f in dossier if f not in deja_vus]
deja_vus.update(nouveaux)
print("À traiter :", nouveaux, "· vus :", len(deja_vus))
""", "Seul lot_0403.csv est neuf. On le note comme vu : si le job relance, il ne sera pas relu.", "À traiter : ['lot_0403.csv']"),
   (r"""
lignes = [{"id": 1, "nom": "Ana"}, {"id": 2, "nom": "Bob"}]
bronze = [{**l, "_fichier_source": "lot_0403.csv"} for l in lignes]
print(bronze[1])
""", "Chaque ligne bronze garde le nom de son fichier : une ligne fausse se remonte en une requête jusqu'au fournisseur et au lot.", "'_fichier_source': 'lot_0403.csv'")],
  "À toi : relance le 1er exemple avec lot_0404.csv en plus dans le dossier.")

F(9, "La qualité dans le lakehouse",
  "Une contrainte CHECK bloque TOUTE l'écriture si une seule ligne la viole. Les expectations d'un pipeline ont trois politiques : garder et mesurer (warn), écarter la ligne et la compter (ON VIOLATION DROP ROW), ou arrêter le pipeline (ON VIOLATION FAIL UPDATE) quand l'erreur casse tout l'aval.",
  "CHECK (prime >= 0) comme en SQL. DROP ROW, c'est un WHERE qui compte ce qu'il jette : ton taux de rejet, mesuré tout seul.",
  [(r"""
lot = [{"id": 1, "prime": 120}, {"id": 2, "prime": -50}, {"id": 3, "prime": 80}]
regle = lambda l: l["prime"] >= 0
if all(regle(l) for l in lot):
    print("CHECK : écriture acceptée")
else:
    print("CHECK : toute l'écriture échoue")
""", "Une seule prime négative suffit : avec une contrainte CHECK, rien n'est écrit, même les 2 lignes correctes.", "CHECK : toute l'écriture échoue"),
   (r"""
lot = [{"id": 1, "prime": 120}, {"id": 2, "prime": -50}, {"id": 3, "prime": 80}]
gardees = [l for l in lot if l["prime"] >= 0]
print("DROP ROW :", len(gardees), "écrites,", len(lot) - len(gardees), "écartée(s) et comptée(s)")
""", "Avec l'expectation en DROP ROW, les 2 bonnes lignes passent, la mauvaise est écartée et comptée dans les métriques du pipeline.", "DROP ROW : 2 écrites, 1 écartée(s) et comptée(s)")],
  "À toi : corrige la prime -50 en 50 et relance les deux exemples.")

F(10, "MERGE, CDC et performance",
  "MERGE INTO met à jour les clients connus et insère les nouveaux en une commande : la reine des chargements incrémentaux (CDC). Pour garder l'historique (SCD type 2), on ferme l'ancienne ligne et on en ouvre une nouvelle. OPTIMIZE regroupe les petits fichiers qui ralentissent la table.",
  "MERGE INTO cible USING maj ON cible.id = maj.id WHEN MATCHED THEN UPDATE ... WHEN NOT MATCHED THEN INSERT ...",
  [(r"""
cible = {1: {"id": 1, "ville": "Wavre"}, 2: {"id": 2, "ville": "Gand"}}
maj = [{"id": 2, "ville": "Liège"}, {"id": 3, "ville": "Namur"}]
for l in maj:
    action = "UPDATE" if l["id"] in cible else "INSERT"
    cible[l["id"]] = l
    print(action, l["id"])
print(sorted(c["ville"] for c in cible.values()))
""", "L'id 2 existe : mis à jour (Gand devient Liège). L'id 3 est nouveau : inséré. Un INSERT seul aurait créé un doublon pour l'id 2.", "['Liège', 'Namur', 'Wavre']"),
   (r"""
histo = [{"id": 2, "ville": "Gand", "debut": "2024-01-01", "fin": None}]
nouvelle = "Liège"
ouverte = next(h for h in histo if h["id"] == 2 and h["fin"] is None)
ouverte["fin"] = "2026-12-19"
histo.append({"id": 2, "ville": nouvelle, "debut": "2026-12-19", "fin": None})
for h in histo:
    print(h["ville"], h["debut"], "->", h["fin"])
""", "SCD2 : on ne remplace pas Gand, on ferme sa ligne (fin = aujourd'hui) et on ouvre une ligne Liège. L'historique dit où vivait le client à chaque date.", "Gand 2024-01-01 -> 2026-12-19")],
  "À toi : ajoute dans maj une ligne {\"id\": 1, \"ville\": \"Wavre\"} (inchangée). Un vrai MERGE ajouterait une condition pour ne rien réécrire.")

# ---------- Lakehouse : « Mini-lakehouse de migration » ----------
projet("lake", "Mini-lakehouse de migration", "Un lakehouse de poche : on repère les schémas du lake, on contrôle les types, on garde les versions, on passe en silver, on lit les noms Unity Catalog, on filtre comme en PySpark, on trouve les manquants, on n'ingère que les nouveaux fichiers, on écarte les lignes invalides et on finit par un MERGE.",
r"""
print("=== Mini-lakehouse de migration ===")
lake = [{"id": 1, "nom": "Ana"}, {"id": 2, "name": "Bob"}]
print("Schémas dans le lake :", nb_schemas(lake))
print("Types OK :", valide({"id": 1, "prime": 12.5}, {"id": int, "prime": float}), valide({"id": 1, "prime": "12,5"}, {"id": int, "prime": float}))
nouveaux_fichiers = a_traiter(["lot_01.csv", "lot_02.csv"], {"lot_01.csv"})
print("Fichiers à ingérer :", nouveaux_fichiers)
bronze = [{"id": 1, "prime": 120}, {"id": 1, "prime": 120}, {"id": 2, "prime": -50}, {"id": 3, "prime": 80}]
silver = dedoublonner(bronze)
propres, ecartees = expect_drop(silver, lambda l: l["prime"] >= 0)
print("Silver :", len(silver), "lignes ·", ecartees, "écartée(s)")
print("Grosses primes :", filtrer(propres, "prime", 100))
versions = [[{"id": 1, "prime": 100}], propres]
print("Avant le chargement :", version_as_of(versions, 0))
print("Manquants dans la cible :", anti_jointure([{"id": 1}, {"id": 3}, {"id": 4}], [{"id": 1}], "id"))
print("Table :", decouper("prod.silver.polices"))
print("Après MERGE :", merge(propres, [{"id": 3, "prime": 90}, {"id": 4, "prime": 60}], "id"))
""", "Après MERGE")

D("lake", 1, "Compter les schémas du lake", "Le nombre de jeux de colonnes différents parmi les fichiers.",
r"""
def nb_schemas(fichiers):
    return len({___ for f in fichiers})
""", r"""
def nb_schemas(fichiers):
    return len({tuple(sorted(f)) for f in fichiers})
""", [("2 schémas", "nb_schemas([{'id': 1, 'nom': 'a'}, {'id': 2, 'name': 'b'}]) == 2"),
      ("l'ordre des colonnes ne compte pas", "nb_schemas([{'id': 1, 'nom': 'a'}, {'nom': 'b', 'id': 2}]) == 1")], indice="tuple(sorted(f)) : les noms de colonnes triés.")
D("lake", 2, "Faire respecter le schéma", "True si chaque colonne du schéma a le bon type dans la ligne.",
r"""
def valide(ligne, schema):
    return all(___ for c, t in schema.items())
""", r"""
def valide(ligne, schema):
    return all(isinstance(ligne.get(c), t) for c, t in schema.items())
""", [("bons types", "valide({'id': 1, 'p': 1.5}, {'id': int, 'p': float})"), ("montant en texte refusé", "not valide({'id': 1, 'p': '1,5'}, {'id': int, 'p': float})"),
      ("colonne absente refusée", "not valide({'id': 1}, {'id': int, 'p': float})")], indice="isinstance(ligne.get(c), t).")
D("lake", 3, "Le time travel", "Renvoie la table telle qu'elle était à la version n.",
r"""
def version_as_of(versions, n):
    return ___
""", r"""
def version_as_of(versions, n):
    return versions[n]
""", [("version 0", "version_as_of([['a'], ['a', 'b']], 0) == ['a']"), ("version 1", "version_as_of([['a'], ['a', 'b']], 1) == ['a', 'b']")], indice="versions[n].")
D("lake", 4, "Passer en silver", "Garde la première ligne de chaque id, dans l'ordre d'arrivée.",
r"""
def dedoublonner(lignes):
    vus, sortie = set(), []
    for l in lignes:
        if ___:
            vus.add(l["id"])
            sortie.append(l)
    return sortie
""", r"""
def dedoublonner(lignes):
    vus, sortie = set(), []
    for l in lignes:
        if l["id"] not in vus:
            vus.add(l["id"])
            sortie.append(l)
    return sortie
""", [("un doublon retiré", "dedoublonner([{'id': 1, 'v': 'a'}, {'id': 1, 'v': 'b'}, {'id': 2, 'v': 'c'}]) == [{'id': 1, 'v': 'a'}, {'id': 2, 'v': 'c'}]")],
  indice="l[\"id\"] not in vus.")
D("lake", 5, "Lire un nom Unity Catalog", "Renvoie {catalogue, schema, table} à partir de « a.b.c ».",
r"""
def decouper(nom):
    return dict(zip(["catalogue", "schema", "table"], ___))
""", r"""
def decouper(nom):
    return dict(zip(["catalogue", "schema", "table"], nom.split(".")))
""", [("prod.silver.clients", "decouper('prod.silver.clients') == {'catalogue': 'prod', 'schema': 'silver', 'table': 'clients'}")], indice="nom.split(\".\").")
D("lake", 6, "filter, c'est WHERE", "Garde les lignes où la colonne dépasse strictement le seuil.",
r"""
def filtrer(df, col, seuil):
    return [l for l in df if ___]
""", r"""
def filtrer(df, col, seuil):
    return [l for l in df if l[col] > seuil]
""", [("au-dessus du seuil", "filtrer([{'p': 50}, {'p': 120}], 'p', 100) == [{'p': 120}]"), ("strictement", "filtrer([{'p': 100}], 'p', 100) == []")],
  indice="l[col] > seuil.")
D("lake", 7, "La jointure anti", "Les lignes de la source dont la clé n'existe pas dans la cible.",
r"""
def anti_jointure(source, cible, cle):
    dans_cible = {c[cle] for c in cible}
    return [s for s in source if ___]
""", r"""
def anti_jointure(source, cible, cle):
    dans_cible = {c[cle] for c in cible}
    return [s for s in source if s[cle] not in dans_cible]
""", [("les manquants", "anti_jointure([{'id': 1}, {'id': 2}], [{'id': 1}], 'id') == [{'id': 2}]"), ("tout migré", "anti_jointure([{'id': 1}], [{'id': 1}], 'id') == []")],
  indice="s[cle] not in dans_cible.")
D("lake", 8, "Auto Loader", "Les fichiers du dossier qui n'ont pas encore été vus, dans l'ordre.",
r"""
def a_traiter(dossier, vus):
    return ___
""", r"""
def a_traiter(dossier, vus):
    return [f for f in dossier if f not in vus]
""", [("seulement le neuf", "a_traiter(['a.csv', 'b.csv'], {'a.csv'}) == ['b.csv']"), ("rien de neuf", "a_traiter(['a.csv'], {'a.csv'}) == []")],
  indice="[f for f in dossier if f not in vus].")
D("lake", 9, "Expectation DROP ROW", "Renvoie (les lignes qui respectent la règle, le nombre de lignes écartées).",
r"""
def expect_drop(lignes, regle):
    gardees = [l for l in lignes if regle(l)]
    return gardees, ___
""", r"""
def expect_drop(lignes, regle):
    gardees = [l for l in lignes if regle(l)]
    return gardees, len(lignes) - len(gardees)
""", [("1 écartée", "expect_drop([{'p': 1}, {'p': -1}], lambda l: l['p'] >= 0) == ([{'p': 1}], 1)"),
      ("aucune", "expect_drop([{'p': 1}], lambda l: l['p'] >= 0)[1] == 0")], indice="len(lignes) - len(gardees).")
D("lake", 10, "Le MERGE", "Met à jour les lignes connues, insère les nouvelles ; résultat trié par clé.",
r"""
def merge(cible, maj, cle):
    table = {l[cle]: l for l in cible}
    for l in maj:
        ___
    return sorted(table.values(), key=lambda l: l[cle])
""", r"""
def merge(cible, maj, cle):
    table = {l[cle]: l for l in cible}
    for l in maj:
        table[l[cle]] = l
    return sorted(table.values(), key=lambda l: l[cle])
""", [("update + insert", "merge([{'id': 1, 'v': 'a'}, {'id': 2, 'v': 'b'}], [{'id': 2, 'v': 'B'}, {'id': 3, 'v': 'c'}], 'id') == [{'id': 1, 'v': 'a'}, {'id': 2, 'v': 'B'}, {'id': 3, 'v': 'c'}]"),
      ("pas de doublon", "len(merge([{'id': 1}], [{'id': 1}], 'id')) == 1")], indice="table[l[cle]] = l.")
