# Génère data/cursus-outils.js : la Voie des outils (terminal, Git, regex, JSON, API, CSV, dates, DuckDB).
# Tout ce qui s'exécute est exécuté pour de vrai : bash et git dans un dossier temporaire,
# python3 -I (re, json, csv, datetime, urllib.parse), duckdb (pip install duckdb --break-system-packages).
# Usage : python3 tools/cursus_outils.py
import json, subprocess, sys, textwrap, os, tempfile, shutil

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
D = lambda s: textwrap.dedent(s).strip("\n")
errors = []

# ---------------- Bac à sable ----------------
FILES = {
    "clients.csv": "id;nom;ville;montant\n1;Ana;Wavre;12,50\n2;Bob;Gand;8,00\n3;Chloé;Wavre;30,00\n4;Dirk;Liège;5,25\n",
    "app.log": ("2026-12-01 08:00:01 INFO start\n2026-12-01 08:00:05 ERROR db timeout\n2026-12-01 08:01:00 WARN slow query\n"
                "2026-12-01 08:02:10 ERROR api 500\n2026-12-01 08:03:00 INFO end\n"),
}
GITCFG = "[user]\n\tname = Test\n\temail = test@example.com\n[init]\n\tdefaultBranch = main\n[advice]\n\tdetachedHead = false\n"

def sandbox():
    d = tempfile.mkdtemp(prefix="voie-outils-")
    for k, v in FILES.items():
        with open(os.path.join(d, k), "w", encoding="utf-8") as f:
            f.write(v)
    with open(os.path.join(d, ".gitconfig-test"), "w") as f:
        f.write(GITCFG)
    env = dict(os.environ, HOME=d, LC_ALL="C.UTF-8", LANG="C.UTF-8", GIT_CONFIG_GLOBAL=os.path.join(d, ".gitconfig-test"),
               GIT_CONFIG_NOSYSTEM="1", GIT_EDITOR="false", GIT_PAGER="cat", PAGER="cat", API_TOKEN="test-123")
    return d, env

def run(kind, code, setup="", err=False):
    d, env = sandbox()
    cfg = None
    try:
        # le fichier de config git vit hors du dossier de travail pour ne pas apparaître dans ls / git status
        cfg = tempfile.mktemp(prefix="gitcfg-")
        shutil.move(os.path.join(d, ".gitconfig-test"), cfg)
        env["GIT_CONFIG_GLOBAL"] = cfg
        if setup:
            s = subprocess.run(["bash", "-e", "-c", setup], cwd=d, env=env, capture_output=True, text=True, timeout=30)
            if s.returncode:
                return "SETUP:" + s.stderr
        if kind == "sh":
            p = subprocess.run(["bash", "-c", code], cwd=d, env=env, stdin=subprocess.DEVNULL, text=True, timeout=20,
                               stdout=subprocess.PIPE, stderr=subprocess.STDOUT if err else subprocess.DEVNULL)
            return p.stdout.rstrip("\n")
        if kind == "duck":
            code = ("import duckdb\ntry:\n    rows = duckdb.sql(" + repr(code) + ").fetchall()\n"
                    "    print('\\n'.join(' | '.join(str(v) for v in r) for r in rows))\n"
                    "except Exception as e:\n    print('ERR:' + type(e).__name__)\n")
        p = subprocess.run([sys.executable, "-I", "-c", code], cwd=d, env=env, stdin=subprocess.DEVNULL,
                           capture_output=True, text=True, timeout=20)
        if p.returncode:
            last = [l for l in p.stderr.strip().split("\n") if l] or ["ERR"]
            return "ERR:" + last[-1].split(":")[0]
        return p.stdout.rstrip("\n")
    except subprocess.TimeoutExpired:
        return "ERR:timeout"
    finally:
        shutil.rmtree(d, ignore_errors=True)
        if cfg and os.path.exists(cfg):
            os.remove(cfg)

GIT1 = "git init -q\nrm -f clients.csv app.log\necho 'SELECT 1;' > rapport.sql\n"
GIT2 = "git init -q\nrm -f clients.csv app.log\necho a > a.txt\ngit add .\ngit commit -qm init\n"

# ---------------- Grade 1 : comprendre ----------------
LV1 = ["Terminal : se repérer", "Terminal : lire et chercher", "Pipes et redirections", "Git : suivre ses fichiers",
       "Git : branches et .gitignore", "Expressions régulières", "JSON et API REST", "CSV et encodages",
       "Dates et fuseaux", "DuckDB et Power Query"]
R = []
def r(lv, title, base, kind, code, options, answer, explain, q=None, expect=None, setup="", err=False, src=None):
    if q is None:
        q = "Que renvoie cette requête ?" if kind == "duck" else "Qu'affiche ce code ?" if kind == "py" else "Qu'affiche le terminal ?"
    R.append(dict(lv=lv, title=title, base=base, kind=kind, code=D(code), options=options, answer=answer, explain=explain,
                  q=q, expect=expect, setup=setup, err=err, src=src))

r(1, "Le joker *", "ls liste les fichiers du dossier courant. *.csv veut dire « tout nom qui finit par .csv » : * remplace n'importe quels caractères.",
  "sh", "ls *.csv", ["clients.csv", "app.log\nclients.csv", "*.csv"], 0,
  "Le dossier contient app.log et clients.csv : seul clients.csv finit par .csv. C'est ton LIKE '%.csv' en SQL, appliqué aux noms de fichiers.",
  q="Le dossier contient app.log et clients.csv. Qu'affiche le terminal ?")
r(1, "Remonter d'un dossier", "cd change de dossier. cd .. remonte au dossier parent. mkdir -p crée un dossier et ses parents d'un coup.",
  "sh", """
  mkdir -p export/2026
  cd export/2026
  cd ..
  ls
  """, ["2026", "export", "clients.csv"], 0,
  "On descend dans export/2026, on remonte d'un cran : on est dans export, qui contient 2026. Les chemins relatifs, c'est la base pour lancer un script au bon endroit.")
r(1, "Jeter un œil au début", "head -n 2 fichier affiche les 2 premières lignes. Idéal pour découvrir un gros export sans l'ouvrir dans Excel.",
  "sh", "head -n 2 clients.csv", ["id;nom;ville;montant\n1;Ana;Wavre;12,50", "1;Ana;Wavre;12,50\n2;Bob;Gand;8,00", "id;nom;ville;montant"], 0,
  "L'en-tête compte comme une ligne. Sur un fichier de 2 Go, head répond en une fraction de seconde : c'est ton SELECT * LIMIT 2.")

r(2, "Compter les lignes", "wc -l compte les lignes d'un fichier. Le signe < donne le fichier à lire à la commande.",
  "sh", "wc -l < clients.csv", ["5", "4", "clients.csv"], 0,
  "4 clients + 1 ligne d'en-tête = 5. Premier contrôle de migration : nombre de lignes du fichier moins 1 = nombre d'enregistrements attendus.")
r(2, "Chercher avec grep", "grep MOT fichier affiche seulement les lignes qui contiennent MOT. La casse compte : ERROR n'est pas error.",
  "sh", "grep ERROR app.log", ["2026-12-01 08:00:05 ERROR db timeout\n2026-12-01 08:02:10 ERROR api 500", "2", "2026-12-01 08:00:05 ERROR db timeout"], 0,
  "grep renvoie les lignes entières, pas leur nombre. C'est un WHERE ligne LIKE '%ERROR%' sur un fichier texte.",
  q="app.log contient 5 lignes, dont 2 ERROR. Qu'affiche le terminal ?")
r(2, "Extraire une colonne", "cut -d';' -f3 coupe chaque ligne à chaque ; et garde le 3e morceau. -d = délimiteur, -f = numéro du champ.",
  "sh", "cut -d';' -f3 clients.csv", ["ville\nWavre\nGand\nWavre\nLiège", "Wavre\nGand\nWavre\nLiège", "nom\nAna\nBob\nChloé\nDirk"], 0,
  "Le 3e champ est ville, en-tête compris. C'est un SELECT ville, sans WHERE.")

r(3, "Le pipe |", "Le pipe | envoie la sortie d'une commande à l'entrée de la suivante. On enchaîne de petits outils comme des briques.",
  "sh", "grep ERROR app.log | wc -l", ["2", "5", "ERROR"], 0,
  "grep garde 2 lignes, wc -l les compte. C'est ton SELECT COUNT(*) ... WHERE, en une ligne de terminal.")
r(3, "Les valeurs distinctes", "sort trie les lignes, sort -u trie et supprime les doublons. tail -n +2 saute l'en-tête (il commence à la ligne 2).",
  "sh", "cut -d';' -f3 clients.csv | tail -n +2 | sort -u", ["Gand\nLiège\nWavre", "Gand\nLiège\nWavre\nWavre", "Wavre\nGand\nWavre\nLiège"], 0,
  "On extrait ville, on saute l'en-tête, on trie sans doublon : SELECT DISTINCT ville ORDER BY ville.")
r(3, "> écrase le fichier", "commande > fichier écrit la sortie dans le fichier. Attention : > remplace tout le contenu précédent.",
  "sh", """
  echo "lot 1" > journal.txt
  echo "lot 2" > journal.txt
  cat journal.txt
  """, ["lot 2", "lot 1\nlot 2", "lot 1"], 0,
  "Le second > a écrasé le premier. Pour ajouter à la fin, il faut >>. Un classique pour perdre un journal de chargement.")

r(4, "Un fichier inconnu de Git", "git status --short résume l'état des fichiers. ?? veut dire : Git voit le fichier mais ne le suit pas encore.",
  "sh", "git status --short", ["?? rapport.sql", "A  rapport.sql", "M  rapport.sql"], 0,
  "Un dépôt vient d'être créé (git init) et rapport.sql y a été écrit. Tant que tu ne fais pas git add, Git ne le sauvegarde pas.",
  q="Dans un dépôt neuf, tu viens de créer rapport.sql. Qu'affiche le terminal ?", setup=GIT1)
r(4, "Préparer avec git add", "git add met un fichier dans la « zone de préparation » : il partira dans le prochain commit. Le statut devient A (added).",
  "sh", """
  git add rapport.sql
  git status --short
  """, ["A  rapport.sql", "?? rapport.sql", "Rien : le fichier est déjà sauvegardé"], 0,
  "add prépare, commit sauvegarde. Tant que le commit n'est pas fait, rien n'est dans l'historique.", setup=GIT1)
r(4, "Lire l'historique", "Chaque commit est une photo du projet avec un message. git log --format=%s affiche les messages, du plus récent au plus ancien.",
  "sh", """
  git commit -qm "Ajoute le rapport"
  echo "SELECT 2;" > rapport.sql
  git commit -qam "Corrige le filtre"
  git log --format=%s
  """, ["Corrige le filtre\nAjoute le rapport", "Ajoute le rapport\nCorrige le filtre", "Corrige le filtre"], 0,
  "Le plus récent en haut. Un bon message de commit dit ce qui change : dans 6 mois, c'est ta piste d'audit.",
  setup=GIT1 + "git add rapport.sql\n")

r(5, "Créer une branche", "git switch -c nom crée une branche et s'y place. Une branche = une ligne de travail à part, sans toucher à main.",
  "sh", """
  git switch -q -c fix-dates
  git branch --show-current
  """, ["fix-dates", "main", "Une erreur : la branche n'existe pas"], 0,
  "-c crée la branche. Tu corriges sur fix-dates, main reste propre jusqu'à la fusion.", setup=GIT2)
r(5, "Un conflit de fusion", "Si deux branches modifient la même ligne, git merge ne peut pas choisir : il s'arrête en conflit. UU dans git status = à résoudre à la main.",
  "sh", """
  git merge -q taux-reduit > /dev/null
  git status --short
  """, ["UU taux.txt", "M  taux.txt", "Rien : Git garde la version la plus récente"], 0,
  "Git ne devine jamais quelle valeur est la bonne : il marque le fichier en conflit. Comme un écart de réconciliation, c'est un humain qui tranche.",
  q="main et la branche taux-reduit ont changé la même ligne de taux.txt. Qu'affiche le terminal ?",
  setup="git init -q\necho 'taux=21' > taux.txt\ngit add .\ngit commit -qm init\ngit switch -q -c taux-reduit\necho 'taux=6' > taux.txt\n"
        "git commit -qam six\ngit switch -q main\necho 'taux=12' > taux.txt\ngit commit -qam douze\n")
r(5, "Le fichier .gitignore", "Le fichier .gitignore liste ce que Git doit ignorer : une règle par ligne, * comme joker. On y met les secrets et les données.",
  "sh", """
  # .gitignore contient deux lignes :
  #   *.csv
  #   .env
  git status --short
  """, ["?? .gitignore\n?? script.py", "?? .env\n?? .gitignore\n?? data.csv\n?? script.py", "?? script.py"], 0,
  "data.csv et .env sont ignorés, le .gitignore lui-même est suivi. Un CSV client ou un token poussé sur GitHub, c'est une fuite RGPD : le .gitignore est ta ceinture de sécurité.",
  q="Le dossier contient .env, data.csv, script.py et le .gitignore. Qu'affiche le terminal ?",
  setup="git init -q\nrm -f clients.csv app.log\ntouch .env data.csv script.py\nprintf '*.csv\\n.env\\n' > .gitignore\n")

r(6, "Trouver tous les nombres", "\\d veut dire « un chiffre », + veut dire « un ou plusieurs ». re.findall renvoie tous les morceaux qui correspondent.",
  "py", r"""
  import re
  print(re.findall(r"\d+", "Police 123, avenant 45"))
  """, ["['123', '45']", "['1', '2', '3', '4', '5']", "123"], 0,
  "\\d+ avale tous les chiffres qui se suivent. Sans le +, on aurait un chiffre par résultat.")
r(6, "Le format exact", "\\d{4} = exactement 4 chiffres. re.fullmatch exige que TOUT le texte corresponde, pas seulement un morceau.",
  "py", r"""
  import re
  print(bool(re.fullmatch(r"\d{4}", "1300")), bool(re.fullmatch(r"\d{4}", "13000")))
  """, ["True False", "True True", "False False"], 0,
  "13000 contient bien 4 chiffres d'affilée, mais fullmatch veut le texte entier. C'est la base d'une règle de format : code postal, numéro de police.")
r(6, "Capturer un morceau", "Les parenthèses ( ) capturent un morceau. .group(1) donne la 1re capture, .group(2) la 2e.",
  "py", r"""
  import re
  m = re.search(r"(\d{4})-(\d{2})", "export_2026-12.csv")
  print(m.group(2))
  """, ["12", "2026", "2026-12"], 0,
  "group(1) = l'année, group(2) = le mois. Pratique pour extraire la période d'un nom de fichier de livraison.")

r(7, "Naviguer dans un JSON", "json.loads transforme un texte JSON en dictionnaires et listes Python. On descend niveau par niveau avec [ ].",
  "py", r"""
  import json
  d = json.loads('{"client": {"nom": "Ana", "polices": [101, 102]}}')
  print(d["client"]["polices"][1])
  """, ["102", "101", "[101, 102]"], 0,
  "client, puis polices, puis la position 1 (la 2e, on compte depuis 0). Les API renvoient presque toutes du JSON imbriqué comme celui-ci.")
r(7, "Les paramètres d'une URL", "Après le ? d'une URL viennent les paramètres, clé=valeur séparés par &. urlencode les fabrique et encode les espaces.",
  "py", r"""
  from urllib.parse import urlencode
  print("https://api.exemple.be/v1/clients?" + urlencode({"ville": "La Hulpe", "page": 2}))
  """, ["https://api.exemple.be/v1/clients?ville=La+Hulpe&page=2", "https://api.exemple.be/v1/clients?ville=La Hulpe&page=2",
        "https://api.exemple.be/v1/clients?ville=La+Hulpe,page=2"], 0,
  "Une URL ne peut pas contenir d'espace : urlencode le remplace par +. Construire l'URL à la main, c'est s'exposer à ce genre de bug.")
r(7, "Lire un code de statut", "Chaque réponse d'API a un code : 2xx = succès, 4xx = ta requête pose problème, 5xx = le serveur a un souci.",
  None, "", ["Le token : absent, expiré ou mal transmis", "L'URL : la ressource n'existe pas", "Le serveur : il est en panne"], 0,
  "401 Unauthorized = authentification manquante ou invalide (RFC 9110). 404 = ressource introuvable, 5xx = erreur serveur. Et le token, on le lit dans une variable d'environnement, jamais écrit en dur dans le code.",
  q="Ton script appelle l'API et reçoit 401. Que vérifies-tu en premier ?", src="RFC 9110 section 15.5.2 (rfc-editor.org/rfc/rfc9110)")

r(8, "Le CSV au point-virgule", "csv.reader découpe un CSV proprement (guillemets compris). delimiter=\";\" pour les fichiers belges et français.",
  "py", r"""
  import csv, io
  texte = "id;nom;montant\n1;Ana;12,50\n"
  lignes = list(csv.reader(io.StringIO(texte), delimiter=";"))
  print(lignes[1][2])
  """, ["12,50", "12.5", "Ana"], 0,
  "Le lecteur CSV rend du TEXTE : 12,50 reste \"12,50\". En réglage belge, Excel enregistre ses CSV avec ; parce que la virgule sert aux décimales.")
r(8, "Le mojibake", "Un texte est stocké en octets. UTF-8 code é sur 2 octets. Si on relit ces octets avec le mauvais encodage, on obtient du charabia.",
  "py", r"""
  print("Liège".encode("utf-8").decode("cp1252"))
  """, ["LiÃ¨ge", "Liège", "Li?ge"], 0,
  "Les 2 octets du è lus en Windows-1252 donnent 2 caractères : Ã¨. Quand tu vois Ã dans une migration, pense « UTF-8 relu dans le mauvais encodage ».")
r(8, "Le BOM invisible", "Excel ajoute souvent un BOM (3 octets EF BB BF) au début d'un CSV UTF-8. L'encodage utf-8-sig le retire à la lecture.",
  "py", r"""
  brut = b"\xef\xbb\xbfid;nom"
  print(brut.decode("utf-8").split(";")[0] == "id")
  print(brut.decode("utf-8-sig").split(";")[0] == "id")
  """, ["False\nTrue", "True\nTrue", "False\nFalse"], 0,
  "Avec utf-8, la 1re colonne s'appelle en réalité \"\\ufeffid\" : elle s'affiche id mais ne vaut pas id. Le bug du « KeyError: 'id' » sur une colonne qui a l'air présente.")

r(9, "Le format ISO 8601", "ISO 8601 écrit les dates AAAA-MM-JJ. C'est le format qui se trie bien et que toutes les bases comprennent.",
  "py", r"""
  from datetime import date
  print(date(2026, 12, 4).isoformat())
  """, ["2026-12-04", "04/12/2026", "2026-4-12"], 0,
  "Année, mois, jour, toujours sur 4-2-2 chiffres. En migration, on convertit toutes les dates en ISO dès l'entrée.")
r(9, "Lire une date belge", "strptime lit un texte selon un modèle : %d jour, %m mois, %Y année sur 4 chiffres.",
  "py", r"""
  from datetime import datetime
  d = datetime.strptime("04/12/2026", "%d/%m/%Y")
  print(d.month)
  """, ["12", "4", "2026"], 0,
  "Le modèle dit où est le mois : 12. Avec \"%m/%d/%Y\" (format américain), on aurait lu le 12 avril. Ce genre d'inversion passe inaperçu jusqu'au 13 du mois.")
r(9, "Heure belge et UTC", "Une heure sans fuseau est ambiguë. La Belgique est à UTC+1 en hiver et UTC+2 en été. astimezone convertit vers un autre fuseau.",
  "py", r"""
  from datetime import datetime, timezone
  from zoneinfo import ZoneInfo
  d = datetime(2026, 7, 1, 12, 0, tzinfo=ZoneInfo("Europe/Brussels"))
  print(d.astimezone(timezone.utc).isoformat())
  """, ["2026-07-01T10:00:00+00:00", "2026-07-01T11:00:00+00:00", "2026-07-01T12:00:00+02:00"], 0,
  "En juillet, Bruxelles est à UTC+2 : midi chez toi = 10 h UTC. Stocker en UTC avec le fuseau explicite évite les trous et les doublons au changement d'heure.")

r(10, "Du SQL sur un fichier", "DuckDB exécute du SQL directement sur un fichier CSV, sans rien importer. Il devine seul le séparateur et les types.",
  "duck", "SELECT ville, count(*) AS n FROM 'clients.csv' GROUP BY ville ORDER BY n DESC LIMIT 1",
  ["Wavre | 2", "Gand | 1", "Wavre | 4"], 0,
  "Ton SQL, tel quel, sur le fichier : DuckDB a détecté le ; tout seul. Un export de 5 millions de lignes s'analyse ainsi sur ton portable en quelques secondes.",
  q="clients.csv : Ana et Chloé à Wavre, Bob à Gand, Dirk à Liège. Que renvoie cette requête ?")
r(10, "La virgule décimale", "Par défaut, 12,50 est lu comme du texte. read_csv(..., decimal_separator = ',') le lit comme un nombre.",
  "duck", "SELECT sum(montant) FROM read_csv('clients.csv', decimal_separator = ',')",
  ["55.75", "55", "Une erreur : montant est du texte"], 0,
  "12,50 + 8,00 + 30,00 + 5,25 = 55,75. Sans decimal_separator, montant serait VARCHAR et le sum échouerait : vérifie toujours les types détectés (DESCRIBE).",
  q="Les montants du fichier : 12,50 ; 8,00 ; 30,00 ; 5,25. Que renvoie cette requête ?")
r(10, "Power Query rejoue les étapes", "Dans Power Query (Excel, Power BI), chaque transformation devient une « étape appliquée ». Actualiser rejoue toutes les étapes sur les nouvelles données.",
  None, "", ["Actualiser : Power Query rejoue toutes les étapes sur le nouveau fichier", "Refaire les étapes à la main sur le nouveau fichier",
             "Copier les formules du mois passé dans le nouveau fichier"], 0,
  "Les étapes sont une recette enregistrée, comme un script. C'est ce qui rend un nettoyage reproductible et auditable, la même idée qu'un script Python ou une requête SQL.",
  q="Tu as nettoyé l'export de novembre dans Power Query. Celui de décembre arrive, même format. Que fais-tu ?",
  src="learn.microsoft.com/power-query/power-query-ui (Applied steps, Refresh)")

XR = []
def xr(kind, code, options, answer, q=None, expect=None, setup="", err=False, src=None):
    if q is None:
        q = "Que renvoie cette requête ?" if kind == "duck" else "Qu'affiche ce code ?" if kind == "py" else "Qu'affiche le terminal ?"
    XR.append(dict(kind=kind, code=D(code), options=options, answer=answer, q=q, expect=expect, setup=setup, err=err, src=src))
xr("sh", "head -n 3 app.log | tail -n 1", ["2026-12-01 08:01:00 WARN slow query", "2026-12-01 08:00:01 INFO start\n2026-12-01 08:00:05 ERROR db timeout\n2026-12-01 08:01:00 WARN slow query", "2026-12-01 08:03:00 INFO end"], 0,
   q="app.log : start, db timeout, slow query, api 500, end. Qu'affiche le terminal ?")
xr("sh", "grep -v INFO app.log | wc -l", ["3", "2", "5"], 0, q="app.log : 2 lignes INFO, 2 ERROR, 1 WARN. Qu'affiche le terminal ?")
xr("sh", """
echo "id;nom" > sortie.csv
echo "1;Ana" >> sortie.csv
wc -l < sortie.csv
""", ["2", "1", "0"], 0)
xr("sh", """
git clone -q origine copie
git -C copie log --format=%s
""", ["v2\nv1", "v2", "Rien : il faut d'abord faire git init"], 0, q="Le dépôt origine contient deux commits, v1 puis v2. Qu'affiche le terminal ?",
   setup="git init -q origine\ncd origine\necho 1 > f\ngit add .\ngit commit -qm v1\necho 2 > f\ngit commit -qam v2\n")
xr("py", r"""
import re
print(re.sub(r"\s+", " ", "Rue   de la   Station"))
""", ["Rue de la Station", "Ruedela Station", "Rue   de la   Station"], 0)
xr("py", r"""
import re
print(re.findall(r"[A-Z]{2}\d{2}", "Comptes BE68 et NL91"))
""", ["['BE68', 'NL91']", "['BE', 'NL']", "BE68"], 0)
xr("py", r"""
import json
print(json.dumps({"actif": True, "fin": None}))
""", ['{"actif": true, "fin": null}', "{'actif': True, 'fin': None}", '{"actif": "True", "fin": ""}'], 0)
xr(None, "", ["Tu as envoyé trop de requêtes : attends avant de réessayer", "Ton token a expiré", "La ressource n'existe pas"], 0,
   q="Ton script de pagination reçoit soudain 429. Que se passe-t-il ?", src="RFC 6585 section 4 (429 Too Many Requests, en-tête Retry-After)")
xr("py", r"""
print(len("€".encode("utf-8")))
""", ["3", "1", "2"], 0)
xr("py", r"""
print(sorted(["2026-12-04", "2025-01-31", "2026-02-10"]))
""", ["['2025-01-31', '2026-02-10', '2026-12-04']", "['2026-12-04', '2026-02-10', '2025-01-31']", "['2025-01-31', '2026-12-04', '2026-02-10']"], 0)
xr("py", r"""
from datetime import date
print((date(2026, 3, 1) - date(2026, 2, 1)).days)
""", ["28", "29", "30"], 0)
xr("duck", "SELECT count(*) FROM 'clients.csv' WHERE ville = 'Wavre'", ["2", "1", "4"], 0,
   q="clients.csv : Ana et Chloé à Wavre, Bob à Gand, Dirk à Liège. Que renvoie cette requête ?")

# ---------------- Grade 2 : compléter ----------------
LV2 = ["Les options des commandes", "Enchaîner avec |", "Rediriger et enchaîner", "Git au quotidien", "Branches et .gitignore",
       "Regex au travail", "JSON", "API REST", "CSV belge et dates", "DuckDB"]
C = []
def c(lv, title, base, kind, code, want, options, answer, explain, setup="", err=False, q=None):
    C.append(dict(lv=lv, title=title, base=base, kind=kind, code=D(code), want=D(want), options=options, answer=answer,
                  explain=explain, setup=setup, err=err, q=q))

c(1, "Compter les lignes d'un log", "wc -l compte les lignes, -w les mots, -c les octets.",
  "sh", "wc ___ < app.log", "5", ["-l", "-w", "-c"], 0, "app.log a 5 lignes. -w compterait les mots, -c les octets : deux chiffres bien plus grands.")
c(1, "Ignorer la casse et compter", "grep -i ignore la casse, grep -c compte les lignes trouvées. On peut coller les options : -ic.",
  "sh", "grep ___ error app.log", "2", ["-ic", "-c", "-i"], 0, "-c seul chercherait error en minuscules : 0. -i seul afficherait les lignes au lieu de les compter.")
c(1, "Sauter l'en-tête", "tail -n 2 garde les 2 dernières lignes. tail -n +2 commence à la ligne 2, donc saute l'en-tête.",
  "sh", "tail -n ___ clients.csv", "1;Ana;Wavre;12,50\n2;Bob;Gand;8,00\n3;Chloé;Wavre;30,00\n4;Dirk;Liège;5,25", ["+2", "2", "-1"], 0,
  "Le + change tout : « à partir de la ligne 2 ». Sans lui, tu n'aurais que les 2 dernières lignes.")

c(2, "Brancher deux commandes", "Le pipe | branche la sortie d'une commande sur l'entrée de la suivante.",
  "sh", "grep ERROR app.log ___ wc -l", "2", ["|", ">", "&&"], 0,
  "Avec >, la sortie partirait dans un fichier nommé wc. Avec &&, wc tournerait après grep, mais sans recevoir ses lignes.")
c(2, "Trouver les doublons", "uniq travaille sur des lignes triées. uniq -d n'affiche que les valeurs répétées, uniq -u que les valeurs uniques.",
  "sh", "cut -d';' -f3 clients.csv | tail -n +2 | sort | uniq ___", "Wavre", ["-d", "-u", "-i"], 0,
  "C'est ton GROUP BY ville HAVING COUNT(*) > 1, en terminal. Sans le sort avant, uniq raterait les doublons non voisins.")
c(2, "Compter les distincts", "cut -f choisit le numéro de colonne. sort -u | wc -l compte les valeurs distinctes.",
  "sh", "cut -d';' -f___ clients.csv | tail -n +2 | sort -u | wc -l", "3", ["3", "2", "1"], 0,
  "Colonne 3 = ville : Gand, Liège, Wavre. Les colonnes 1 et 2 (id, nom) donneraient 4. C'est COUNT(DISTINCT ville).")

c(3, "Ajouter à la fin", "> crée ou écrase un fichier, >> ajoute à la fin sans effacer.",
  "sh", """
  grep ERROR app.log > erreurs.txt
  grep ERROR app.log ___ erreurs.txt
  wc -l < erreurs.txt
  """, "4", [">>", ">", "|"], 0, "Deux fois 2 lignes ajoutées = 4. Avec >, le second grep écraserait le premier : 2.")
c(3, "Faire taire les erreurs", "Le terminal a deux sorties : la normale (1) et les erreurs (2). 2> /dev/null jette les messages d'erreur.",
  "sh", """
  ls absent.csv ___ /dev/null
  echo "suite du script"
  """, "suite du script", ["2>", ">", "|"], 0,
  "Avec >, seule la sortie normale est jetée : le message « No such file » resterait affiché. Utile dans un script, mais ne cache jamais une erreur que tu dois traiter.",
  err=True)
c(3, "Continuer si ça marche", "a && b lance b seulement si a a réussi. a || b lance b seulement si a a échoué.",
  "sh", 'test -f clients.csv ___ echo "fichier reçu"', "fichier reçu", ["&&", "||", ">"], 0,
  "Le fichier existe, test réussit, donc && lance l'echo. Avec ||, rien ne s'afficherait. Parfait pour « charger seulement si le fichier est arrivé ».")

c(4, "Préparer un fichier", "git add place un fichier dans le prochain commit.",
  "sh", """
  git ___ rapport.sql
  git status --short
  """, "A  rapport.sql", ["add", "commit", "init"], 0,
  "git commit sans message ouvrirait un éditeur et échouerait ici, git init créerait un nouveau dépôt. On prépare d'abord, on enregistre ensuite.", setup=GIT1)
c(4, "Le message du commit", "git commit -m \"message\" enregistre ce qui a été préparé, avec son message.",
  "sh", """
  git commit -q ___ "Ajoute le rapport"
  git log --format=%s
  """, "Ajoute le rapport", ["-m", "-a", "--amend"], 0,
  "-m introduit le message. Sans lui, Git cherche un éditeur. --amend modifierait le commit précédent, qui n'existe pas encore.", setup=GIT1 + "git add rapport.sql\n")
c(4, "Le dernier commit seulement", "git log -n 1 limite l'historique au commit le plus récent.",
  "sh", "git log --format=%s ___ 1", "Corrige le filtre", ["-n", "-m", "-c"], 0,
  "-n 1 = les n derniers commits, ici 1. Pratique pour vérifier ce qui vient d'être enregistré.",
  setup=GIT1 + "git add .\ngit commit -qm 'Ajoute le rapport'\necho 2 > rapport.sql\ngit commit -qam 'Corrige le filtre'\n")

c(5, "Créer et rejoindre une branche", "git switch -c nom crée la branche et s'y place.",
  "sh", """
  git ___ -q -c fix-dates
  git branch --show-current
  """, "fix-dates", ["switch", "branch", "checkout"], 0,
  "git branch -c copierait la branche courante sans s'y placer, git checkout attend -b. switch est la commande moderne pour changer de branche.", setup=GIT2)
c(5, "Fusionner une branche", "git merge nom ramène le travail de la branche nom dans la branche courante.",
  "sh", """
  git switch -q main
  git ___ -q fix-dates
  ls
  """, "a.txt\nb.txt", ["merge", "log", "status"], 0,
  "Après la fusion, main contient le fichier b.txt créé sur fix-dates. Sur GitHub, une pull request fait exactement ça, après relecture.",
  setup=GIT2 + "git switch -q -c fix-dates\necho b > b.txt\ngit add .\ngit commit -qm b\n")
c(5, "Ignorer tous les CSV", "Dans .gitignore, *.csv ignore tous les fichiers qui finissent par .csv.",
  "sh", """
  echo ___ > .gitignore
  echo ".env" >> .gitignore
  git status --short
  """, "?? .gitignore\n?? script.py", ["'*.csv'", "'data.csv'", "'csv'"], 0,
  "data.csv seul laisserait passer export.csv. csv sans joker ne vise qu'un fichier nommé exactement csv. Les données clients ne vont jamais dans Git.",
  setup="git init -q\nrm -f clients.csv app.log\ntouch .env data.csv export.csv script.py\n")

c(6, "Un code postal belge", "[1-9] = un chiffre de 1 à 9. Un code postal belge fait 4 chiffres et ne commence jamais par 0.",
  "py", r"""
  import re
  print([bool(re.fullmatch(r"___", s)) for s in ["1300", "0123", "13000", "B-1300"]])
  """, "[True, False, False, False]", [r"[1-9]\d{3}", r"\d{4}", r"\d+"], 0,
  "\\d{4} accepterait 0123, \\d+ accepterait 13000. Une règle de qualité doit refuser tout ce qui est faux, pas seulement accepter ce qui est juste.")
c(6, "Un groupe nommé", "(?P<nom>...) donne un nom à une capture. On la lit avec .group(\"nom\").",
  "py", r"""
  import re
  m = re.search(r"(?P<annee>\d{4})-(?P<mois>\d{2})", "export_2026-12.csv")
  print(m.group(___))
  """, "12", ['"mois"', '"annee"', "1"], 0, "Un nom est plus lisible qu'un numéro : group(1) donnerait l'année. Le code se relit mieux dans 6 mois.")
c(6, "Nettoyer un IBAN", "re.sub(motif, remplacement, texte) remplace tout ce qui correspond. [\\s-] = un espace OU un tiret.",
  "py", r"""
  import re
  print(re.sub(r"___", "", "BE68 5390-0754 7034"))
  """, "BE68539007547034", [r"[\s-]", r"\s", r"-"], 0, "Il faut enlever les deux sortes de séparateurs. \\s seul laisserait le tiret, - seul laisserait les espaces.")

c(7, "Du texte au dictionnaire", "json.loads lit un TEXTE JSON. json.dumps fait l'inverse : il fabrique un texte.",
  "py", r"""
  import json
  texte = '[{"id": 7, "ville": "Wavre"}]'
  data = json.___(texte)
  print(data[0]["ville"])
  """, "Wavre", ["loads", "dumps", "load"], 0, "loads = load string. load (sans s) attend un fichier ouvert, dumps ferait un texte d'un texte.")
c(7, "Un JSON lisible", "indent=2 met chaque élément sur sa ligne avec 2 espaces de retrait.",
  "py", r"""
  import json
  print(json.dumps({"id": 7, "ok": True}, ___=2))
  """, '{\n  "id": 7,\n  "ok": true\n}', ["indent", "sort_keys", "separators"], 0,
  "sort_keys=2 trierait les clés mais garderait une seule ligne. Un JSON indenté se relit et se compare facilement dans Git.")
c(7, "Garder les accents", "Par défaut, json.dumps écrit é sous la forme \\u00e9. ensure_ascii=False garde les vrais caractères.",
  "py", r"""
  import json
  print(json.dumps({"ville": "Liège"}, ensure_ascii=___))
  """, '{"ville": "Liège"}', ["False", "True", "1"], 0, "Avec True, tu lirais \"Li\\u00e8ge\" : correct pour une machine, illisible pour un humain.")

c(8, "Construire l'URL", "urllib.parse.urlencode transforme un dictionnaire en paramètres d'URL.",
  "py", r"""
  from urllib.parse import ___
  print("https://api.exemple.be/v1/clients?" + ___({"ville": "Wavre", "page": 2}))
  """, "https://api.exemple.be/v1/clients?ville=Wavre&page=2", ["urlencode", "quote", "urlparse"], 0,
  "quote encode un seul texte, urlparse découpe une URL existante. urlencode fabrique la partie après le ?.")
c(8, "Le token hors du code", "Un token ne s'écrit JAMAIS dans le code (il finirait sur GitHub). On le lit dans une variable d'environnement avec os.environ.",
  "py", r"""
  import os
  token = os.environ.get(___)
  print("token présent" if token else "token absent")
  """, "token présent", ['"API_TOKEN"', "API_TOKEN", '"test-123"'], 0,
  "On donne le NOM de la variable, entre guillemets. Sans guillemets, Python cherche une variable du code (NameError). Avec la valeur du token, il ne trouve rien, et en plus tu l'as écrite en dur.")
c(8, "Paginer jusqu'au bout", "Une API renvoie les données par pages. On demande la page suivante tant que la réponse n'est pas vide.",
  "py", r"""
  pages = {1: ["a", "b"], 2: ["c"], 3: []}
  tout, page = [], 1
  while True:
      lot = pages.get(page, [])
      if ___:
          break
      tout += lot
      page += 1
  print(tout)
  """, "['a', 'b', 'c']", ["not lot", "lot", "page > 1"], 0,
  "On s'arrête quand la page est vide. Avec page > 1, tu perdrais la page 2 : le grand classique des chargements incomplets.")

c(9, "Retirer le BOM", "utf-8-sig lit l'UTF-8 et retire le BOM d'Excel s'il existe.",
  "py", r"""
  brut = b"\xef\xbb\xbfid;nom\n1;Ana"
  entetes = brut.decode("___").splitlines()[0].split(";")
  print(entetes[0] == "id")
  """, "True", ["utf-8-sig", "utf-8", "ascii"], 0,
  "utf-8 garderait le caractère invisible \\ufeff devant id, ascii planterait sur les octets du BOM.")
c(9, "La virgule décimale", "float() n'accepte que le point. On remplace la virgule avant de convertir.",
  "py", r"""
  print(float("12,50".replace(___)))
  """, "12.5", ['",", "."', '".", ","', '",", ""'], 0,
  "Remplacer la virgule par rien donnerait 1250.0 : un montant multiplié par 100, sans aucune erreur. Le pire genre de bug.")
c(9, "Le bon modèle de date", "%d jour, %m mois, %Y année sur 4 chiffres, %y sur 2.",
  "py", r"""
  from datetime import datetime
  print(datetime.strptime("04/12/2026", "___").date().isoformat())
  """, "2026-12-04", ["%d/%m/%Y", "%m/%d/%Y", "%d/%m/%y"], 0,
  "%m/%d/%Y donnerait le 12 avril, sans erreur. %y attend 2 chiffres et refuserait 2026.")

c(10, "Guillemets en SQL", "En SQL, 'texte' entre apostrophes est une valeur, \"nom\" entre guillemets est un nom de colonne. DuckDB suit la norme.",
  "duck", "SELECT count(*) FROM 'clients.csv' WHERE ville = ___", "2", ["'Wavre'", '"Wavre"', "Wavre"], 0,
  "Avec \"Wavre\" ou Wavre, DuckDB cherche une COLONNE nommée Wavre et échoue. Tu le sais déjà en SQL, c'est pareil sur un fichier.")
c(10, "Lire des montants belges", "read_csv accepte des options : delim pour le séparateur, decimal_separator pour la virgule décimale.",
  "duck", "SELECT sum(montant) FROM read_csv('clients.csv', delim = ';', ___ = ',')", "55.75",
  ["decimal_separator", "sep", "quote"], 0,
  "Sans la bonne option, montant reste du texte et sum échoue. Toujours un DESCRIBE avant de sommer.")
c(10, "Exporter en Parquet", "COPY (requête) TO 'fichier' (FORMAT parquet) écrit un fichier Parquet : colonnes typées, compressé, lu en un clin d'œil.",
  "py", r"""
  import duckdb
  duckdb.sql("COPY (SELECT * FROM 'clients.csv' WHERE ville = 'Wavre') TO 'wavre.parquet' (FORMAT ___)")
  print(duckdb.sql("SELECT count(*) FROM read_parquet('wavre.parquet')").fetchall()[0][0])
  """, "2", ["parquet", "csv", "json"], 0,
  "Avec csv, le fichier aurait l'extension .parquet mais contiendrait du texte : read_parquet le refuse. Parquet garde les types, CSV non.")

XC = []
def xc(kind, code, want, options, answer, setup="", err=False):
    XC.append(dict(kind=kind, code=D(code), want=D(want), options=options, answer=answer, setup=setup, err=err))
xc("sh", "grep ___ INFO app.log | wc -l", "3", ["-v", "-c", "-i"], 0)
xc("sh", "cut -d';' -f2 clients.csv | ___ -n 2", "nom\nAna", ["head", "tail", "wc"], 0)
xc("sh", "git ___ --short", "?? rapport.sql", ["status", "log", "diff"], 0, setup=GIT1)
xc("sh", """
echo "___" > .gitignore
git status --short --untracked-files=all
""", "?? .gitignore\n?? script.py", ["logs/", "*.txt", "/app.log"], 0,
   setup="git init -q\nrm -f clients.csv app.log\nmkdir logs\ntouch logs/app.log logs/old.log script.py\n")
xc("py", r"""
import re
print(re.findall(r"ERROR ___", "ERROR db; ERROR api; WARN x"))
""", "['db', 'api']", [r"(\w+)", r"\w+", r"(\w)"], 0)
xc("py", r"""
import json
d = json.loads('{"client": {"nom": "Ana"}}')
print(d["client"]___)
""", "Ana", ['["nom"]', ".nom", '["Nom"]'], 0)
xc("py", r"""
from urllib.parse import urlparse, parse_qs
u = "https://api.exemple.be/v1/polices?page=3&taille=50"
print(parse_qs(urlparse(u).___)["page"])
""", "['3']", ["query", "path", "netloc"], 0)
xc("py", r"""
codes = [200, 201, 300, 404, 500]
print([c for c in codes if 200 <= c ___ 300])
""", "[200, 201]", ["<", "<=", ">"], 0)
xc("py", r"""
import csv, io
t = "id;ville\n1;Wavre"
print(next(csv.DictReader(io.StringIO(t), delimiter=___))["ville"])
""", "Wavre", ['";"', '","', '"\\t"'], 0)
xc("py", r"""
from datetime import date
print(date.fromisoformat("2026-12-04").___())
""", "5", ["isoweekday", "weekday", "day"], 0)
xc("duck", "SELECT ville, count(*) AS n FROM 'clients.csv' GROUP BY ___ ORDER BY n DESC LIMIT 1", "Wavre | 2", ["ville", "n", "montant"], 0)
xc("duck", "SELECT count(___ ville) FROM 'clients.csv'", "3", ["DISTINCT", "ALL", "UNIQUE"], 0)

# ---------------- Grade 3 : construire ----------------
LV3 = ["Valider avec une regex", "Identifiants belges", "Lire un CSV belge", "Dates", "URL et authentification",
       "Paginer une API", "JSON imbriqué", "Git par le code", "Lire des logs", "Pipeline de qualité"]
W = []
def w(lv, title, base, task, starter, tests, hint, solution):
    W.append(dict(lv=lv, title=title, base=base, task=task, starter=D(starter) + "\n", tests=D(tests), hint=hint, solution=D(solution)))

w(1, "Code postal belge", "re.fullmatch(motif, s) renvoie un résultat si TOUT s correspond, sinon None. bool() le transforme en True/False.",
  "Écris cp_ok(s) : True si s est un code postal belge (4 chiffres, le premier entre 1 et 9), sinon False.",
  "import re\n\ndef cp_ok(s):\n    # à toi\n    pass",
  "assert cp_ok('1300') is True\nassert cp_ok('9999') is True\nassert cp_ok('0999') is False\nassert cp_ok('13000') is False\nassert cp_ok('B-1300') is False\nassert cp_ok('') is False",
  "return bool(re.fullmatch(r\"[1-9]\\d{3}\", s))",
  "import re\n\ndef cp_ok(s):\n    return bool(re.fullmatch(r\"[1-9]\\d{3}\", s))")
w(1, "Format d'email", "[^@\\s]+ = un ou plusieurs caractères qui ne sont ni @ ni espace. \\. = un vrai point. [A-Za-z]{2,} = au moins 2 lettres.",
  "Écris email_ok(s) : True si s a la forme quelquechose@domaine.extension (pas d'espace, un seul @, extension d'au moins 2 lettres).",
  "import re\n\ndef email_ok(s):\n    # à toi\n    pass",
  "assert email_ok('ana@mail.be') is True\nassert email_ok('ana.lima@assur.example.com') is True\nassert email_ok('ana@mail') is False\nassert email_ok('a@b@c.be') is False\nassert email_ok('ana @mail.be') is False\nassert email_ok('ana@mail.b') is False",
  "bool(re.fullmatch(r\"[^@\\s]+@[^@\\s]+\\.[A-Za-z]{2,}\", s))",
  "import re\n\ndef email_ok(s):\n    return bool(re.fullmatch(r\"[^@\\s]+@[^@\\s]+\\.[A-Za-z]{2,}\", s))")
w(1, "Extraire des numéros de police", "re.findall renvoie toutes les correspondances. \\b marque une frontière de mot : le motif ne colle pas à d'autres chiffres.",
  "Écris polices(texte) qui renvoie la liste des numéros au format POL- suivi d'exactement 6 chiffres, dans l'ordre.",
  "import re\n\ndef polices(texte):\n    # à toi\n    pass",
  "assert polices('Voir POL-123456 et POL-000042, pas POL-1234567 ni POL-12.') == ['POL-123456', 'POL-000042']\nassert polices('rien') == []",
  "re.findall(r\"\\bPOL-\\d{6}\\b\", texte)",
  "import re\n\ndef polices(texte):\n    return re.findall(r\"\\bPOL-\\d{6}\\b\", texte)")

w(2, "Format d'IBAN belge", "Un IBAN belge = BE + 14 chiffres. On le nettoie d'abord : sans espaces, en majuscules.",
  "Écris iban_be_format(s) : True si s, une fois les espaces retirés et passé en majuscules, vaut BE suivi de 14 chiffres.",
  "import re\n\ndef iban_be_format(s):\n    # à toi\n    pass",
  "assert iban_be_format('BE68 5390 0754 7034') is True\nassert iban_be_format('be68539007547034') is True\nassert iban_be_format('BE6853900754703') is False\nassert iban_be_format('NL91ABNA0417164300') is False",
  "s = s.replace(' ', '').upper(), puis re.fullmatch(r\"BE\\d{14}\", s)",
  "import re\n\ndef iban_be_format(s):\n    s = s.replace(' ', '').upper()\n    return bool(re.fullmatch(r\"BE\\d{14}\", s))")
w(2, "Clé de contrôle d'un IBAN", "Contrôle IBAN (ISO 13616) : on déplace les 4 premiers caractères à la fin, on remplace chaque lettre par un nombre (A=10, B=11, ... Z=35, soit int(c, 36)), et le grand nombre obtenu modulo 97 doit valoir 1.",
  "Écris iban_ok(s) : True si l'IBAN (espaces retirés, majuscules) passe le contrôle modulo 97, sinon False. Refuse aussi tout ce qui n'est pas lettres et chiffres.",
  "def iban_ok(s):\n    # à toi\n    pass",
  "assert iban_ok('BE68 5390 0754 7034') is True\nassert iban_ok('BE68 5390 0754 7035') is False\nassert iban_ok('NL91 ABNA 0417 1643 00') is True\nassert iban_ok('BE68-5390') is False",
  "r = s[4:] + s[:4], puis ''.join(str(int(c, 36)) for c in r) et int(...) % 97 == 1",
  "def iban_ok(s):\n    s = s.replace(' ', '').upper()\n    if not s.isalnum() or len(s) < 5:\n        return False\n    r = s[4:] + s[:4]\n    n = ''.join(str(int(c, 36)) for c in r)\n    return int(n) % 97 == 1")
w(2, "Numéro de registre national", "Le numéro national belge a 11 chiffres : AAMMJJ, 3 chiffres d'ordre, 2 chiffres de contrôle = 97 moins (les 9 premiers chiffres modulo 97). Pour une naissance à partir de 2000, on calcule sur 2 suivi des 9 chiffres.",
  "Écris rn_ok(s) : garde seulement les chiffres de s, vérifie qu'il y en a 11, puis que le contrôle correspond (règle d'avant 2000 OU d'après 2000).",
  "def rn_ok(s):\n    # à toi\n    pass",
  "assert rn_ok('85.07.14-123.30') is True\nassert rn_ok('85071412331') is False\nassert rn_ok('05.03.12-045.41') is True\nassert rn_ok('8507141233') is False\nassert rn_ok('') is False",
  "d = ''.join(c for c in s if c.isdigit()) ; base = int(d[:9]) ; cc = int(d[9:]) ; compare cc à 97 - base % 97 et à 97 - int('2' + d[:9]) % 97",
  "def rn_ok(s):\n    d = ''.join(c for c in s if c.isdigit())\n    if len(d) != 11:\n        return False\n    cc = int(d[9:])\n    return cc == 97 - int(d[:9]) % 97 or cc == 97 - int('2' + d[:9]) % 97")

w(3, "Un montant à la belge", "En Belgique, 1.234,56 = mille deux cent trente-quatre virgule cinquante-six : le point sépare les milliers, la virgule les décimales.",
  "Écris montant_be(s) qui convertit un montant belge en float : enlève les espaces autour et les points des milliers, remplace la virgule par un point.",
  "def montant_be(s):\n    # à toi\n    pass",
  "assert montant_be('1.234,56') == 1234.56\nassert montant_be('12,5') == 12.5\nassert montant_be(' 8 ') == 8.0\nassert montant_be('1.000.000,00') == 1000000.0",
  "float(s.strip().replace('.', '').replace(',', '.')) : l'ordre des replace compte",
  "def montant_be(s):\n    return float(s.strip().replace('.', '').replace(',', '.'))")
w(3, "Lire un export Excel belge", "csv.DictReader(io.StringIO(texte), delimiter=\";\") donne une ligne = un dictionnaire. texte.lstrip(\"\\ufeff\") retire le BOM d'Excel.",
  "Écris lire_csv_be(texte) qui renvoie la liste des lignes (dictionnaires), avec la colonne montant convertie en float (virgule décimale). Le texte peut commencer par un BOM.",
  "import csv, io\n\ndef lire_csv_be(texte):\n    # à toi\n    pass",
  "t = '\\ufeffid;ville;montant\\n1;Wavre;12,50\\n2;Gand;8\\n'\nr = lire_csv_be(t)\nassert r == [{'id': '1', 'ville': 'Wavre', 'montant': 12.5}, {'id': '2', 'ville': 'Gand', 'montant': 8.0}]",
  "Parcours csv.DictReader(io.StringIO(texte.lstrip('\\ufeff')), delimiter=';') et fais row['montant'] = float(row['montant'].replace(',', '.'))",
  "import csv, io\n\ndef lire_csv_be(texte):\n    out = []\n    for row in csv.DictReader(io.StringIO(texte.lstrip('\\ufeff')), delimiter=';'):\n        row['montant'] = float(row['montant'].replace(',', '.'))\n        out.append(row)\n    return out")
w(3, "Total par ville", "Lis avec DictReader, puis cumule dans un dictionnaire : d[v] = d.get(v, 0) + montant. round(x, 2) évite les 0.30000000000000004.",
  "Écris total_par_ville(texte) : pour un CSV belge (; et virgule décimale, colonnes ville et montant), renvoie un dictionnaire ville → total arrondi à 2 décimales.",
  "import csv, io\n\ndef total_par_ville(texte):\n    # à toi\n    pass",
  "t = 'id;ville;montant\\n1;Wavre;0,10\\n2;Gand;8\\n3;Wavre;0,20\\n'\nassert total_par_ville(t) == {'Wavre': 0.3, 'Gand': 8.0}",
  "Cumule puis renvoie {k: round(v, 2) for k, v in d.items()}",
  "import csv, io\n\ndef total_par_ville(texte):\n    d = {}\n    for row in csv.DictReader(io.StringIO(texte.lstrip('\\ufeff')), delimiter=';'):\n        v = row['ville']\n        d[v] = d.get(v, 0) + float(row['montant'].replace(',', '.'))\n    return {k: round(v, 2) for k, v in d.items()}")

w(4, "Date belge vers ISO", "datetime.strptime(s, \"%d/%m/%Y\") lit la date, .date().isoformat() l'écrit en AAAA-MM-JJ.",
  "Écris date_iso(s) qui convertit \"04/12/2026\" en \"2026-12-04\" (le jour peut avoir 1 ou 2 chiffres).",
  "from datetime import datetime\n\ndef date_iso(s):\n    # à toi\n    pass",
  "assert date_iso('04/12/2026') == '2026-12-04'\nassert date_iso('4/1/2027') == '2027-01-04'",
  "return datetime.strptime(s, '%d/%m/%Y').date().isoformat()",
  "from datetime import datetime\n\ndef date_iso(s):\n    return datetime.strptime(s, '%d/%m/%Y').date().isoformat()")
w(4, "Dates en vrac", "On essaie plusieurs modèles l'un après l'autre : le premier qui ne lève pas ValueError gagne.",
  "Écris date_multi(s) qui accepte JJ/MM/AAAA, JJ-MM-AAAA, JJ.MM.AAAA et AAAA-MM-JJ (espaces autour tolérés) et renvoie la date ISO, ou None si rien ne marche (ex. 31/02/2026).",
  "from datetime import datetime\n\ndef date_multi(s):\n    # à toi\n    pass",
  "assert date_multi('04/12/2026') == '2026-12-04'\nassert date_multi('04-12-2026') == '2026-12-04'\nassert date_multi(' 04.12.2026 ') == '2026-12-04'\nassert date_multi('2026-12-04') == '2026-12-04'\nassert date_multi('31/02/2026') is None\nassert date_multi('demain') is None",
  "for fmt in ('%d/%m/%Y', '%d-%m-%Y', '%d.%m.%Y', '%Y-%m-%d'): try: return datetime.strptime(s.strip(), fmt).date().isoformat() except ValueError: pass",
  "from datetime import datetime\n\ndef date_multi(s):\n    for fmt in ('%d/%m/%Y', '%d-%m-%Y', '%d.%m.%Y', '%Y-%m-%d'):\n        try:\n            return datetime.strptime(s.strip(), fmt).date().isoformat()\n        except ValueError:\n            pass\n    return None")
w(4, "Jours entre deux dates", "date.fromisoformat lit une date ISO. La différence de deux dates donne un timedelta, et .days le nombre de jours.",
  "Écris jours_entre(debut, fin) (deux dates ISO) qui renvoie le nombre de jours de debut à fin (négatif si fin est avant).",
  "from datetime import date\n\ndef jours_entre(debut, fin):\n    # à toi\n    pass",
  "assert jours_entre('2026-02-01', '2026-03-01') == 28\nassert jours_entre('2028-02-01', '2028-03-01') == 29\nassert jours_entre('2026-12-31', '2026-12-01') == -30",
  "(date.fromisoformat(fin) - date.fromisoformat(debut)).days",
  "from datetime import date\n\ndef jours_entre(debut, fin):\n    return (date.fromisoformat(fin) - date.fromisoformat(debut)).days")

w(5, "Une URL d'API propre", "urlencode(dict) fabrique la partie après le ?. On retire d'abord les paramètres à None.",
  "Écris url_api(base, params) : ajoute à base un ? et les paramètres encodés, en ignorant ceux qui valent None. Sans paramètre restant, renvoie base telle quelle.",
  "from urllib.parse import urlencode\n\ndef url_api(base, params):\n    # à toi\n    pass",
  "b = 'https://api.exemple.be/v1/clients'\nassert url_api(b, {'ville': 'La Hulpe', 'page': 2, 'tri': None}) == b + '?ville=La+Hulpe&page=2'\nassert url_api(b, {'tri': None}) == b\nassert url_api(b, {}) == b",
  "p = {k: v for k, v in params.items() if v is not None} ; return base + '?' + urlencode(p) if p else base",
  "from urllib.parse import urlencode\n\ndef url_api(base, params):\n    p = {k: v for k, v in params.items() if v is not None}\n    return base + '?' + urlencode(p) if p else base")
w(5, "Les en-têtes d'authentification", "Le token vient de l'environnement (ici un dictionnaire env, comme os.environ). Il s'envoie dans l'en-tête Authorization: Bearer <token>. Pas de token = on s'arrête net avec un message clair.",
  "Écris auth_headers(env) : lit env[\"API_TOKEN\"] ; s'il manque ou est vide, lève ValueError ; sinon renvoie {\"Authorization\": \"Bearer \" + token, \"Accept\": \"application/json\"}. Aucun token écrit dans ton code.",
  "def auth_headers(env):\n    # à toi : jamais de token écrit en dur ici\n    pass",
  "assert auth_headers({'API_TOKEN': 'abc'}) == {'Authorization': 'Bearer abc', 'Accept': 'application/json'}\nfor e in ({}, {'API_TOKEN': ''}):\n    try:\n        auth_headers(e)\n        raise AssertionError('il fallait lever ValueError')\n    except ValueError:\n        pass",
  "token = env.get('API_TOKEN') ; if not token: raise ValueError('API_TOKEN manquant')",
  "def auth_headers(env):\n    token = env.get('API_TOKEN')\n    if not token:\n        raise ValueError('API_TOKEN manquant')\n    return {'Authorization': 'Bearer ' + token, 'Accept': 'application/json'}")
w(5, "Lire les paramètres d'une URL", "urlparse(url).query donne le texte après le ?. parse_qs le transforme en dictionnaire de LISTES (une clé peut apparaître plusieurs fois).",
  "Écris params(url) qui renvoie un dictionnaire paramètre → première valeur (texte décodé).",
  "from urllib.parse import urlparse, parse_qs\n\ndef params(url):\n    # à toi\n    pass",
  "assert params('https://api.exemple.be/v1/clients?ville=La+Hulpe&page=2') == {'ville': 'La Hulpe', 'page': '2'}\nassert params('https://api.exemple.be/v1/clients') == {}",
  "{k: v[0] for k, v in parse_qs(urlparse(url).query).items()}",
  "from urllib.parse import urlparse, parse_qs\n\ndef params(url):\n    return {k: v[0] for k, v in parse_qs(urlparse(url).query).items()}")

w(6, "Pagination par page suivante", "Beaucoup d'API renvoient {\"items\": [...], \"next\": numéro de la page suivante ou None}. On boucle tant que next n'est pas None.",
  "Écris tout_recuperer(fetch) : appelle fetch(1), puis fetch(next) tant que next n'est pas None, et renvoie tous les items dans l'ordre.",
  "def tout_recuperer(fetch):\n    # à toi\n    pass",
  "P = {1: {'items': [1, 2], 'next': 2}, 2: {'items': [3], 'next': 3}, 3: {'items': [], 'next': None}}\nappels = []\ndef fetch(p):\n    appels.append(p)\n    return P[p]\nassert tout_recuperer(fetch) == [1, 2, 3]\nassert appels == [1, 2, 3]",
  "page = 1 ; while page is not None: r = fetch(page) ; out += r['items'] ; page = r['next']",
  "def tout_recuperer(fetch):\n    out, page = [], 1\n    while page is not None:\n        r = fetch(page)\n        out += r['items']\n        page = r['next']\n    return out")
w(6, "Pagination offset / limit", "Autre style : fetch(offset, limit) renvoie au plus limit éléments à partir de offset. Une page incomplète = c'était la dernière.",
  "Écris tout_offset(fetch, limit) : demande les lots à offset 0, limit, 2 × limit... et s'arrête dès qu'un lot contient moins de limit éléments. Renvoie tout.",
  "def tout_offset(fetch, limit):\n    # à toi\n    pass",
  "DATA = list(range(10))\nappels = []\ndef fetch(o, l):\n    appels.append(o)\n    return DATA[o:o + l]\nassert tout_offset(fetch, 4) == DATA\nassert appels == [0, 4, 8]\nappels.clear()\nassert tout_offset(fetch, 5) == DATA\nassert appels == [0, 5, 10]",
  "offset = 0 ; boucle : lot = fetch(offset, limit) ; out += lot ; si len(lot) < limit : stop ; offset += limit",
  "def tout_offset(fetch, limit):\n    out, offset = [], 0\n    while True:\n        lot = fetch(offset, limit)\n        out += lot\n        if len(lot) < limit:\n            return out\n        offset += limit")
w(6, "Réessayer poliment", "429 (trop de requêtes) et 5xx sont souvent passagers : on réessaie. 4xx (sauf 429) = ta requête est fausse : réessayer ne sert à rien.",
  "Écris appel_sur(fetch, essais=3) : fetch() renvoie {\"status\": code, \"data\": ...}. Si 200, renvoie data. Si 429 ou >= 500, réessaie, au plus essais appels au total. Sinon, ou si les essais sont épuisés, lève RuntimeError.",
  "def appel_sur(fetch, essais=3):\n    # à toi\n    pass",
  "def suite(*codes):\n    it = iter(codes)\n    n = [0]\n    def f():\n        n[0] += 1\n        c = next(it)\n        return {'status': c, 'data': 'ok' if c == 200 else None}\n    return f, n\nf, n = suite(429, 503, 200)\nassert appel_sur(f) == 'ok' and n[0] == 3\nfor codes in ((401,), (500, 500, 500)):\n    f, n = suite(*codes)\n    try:\n        appel_sur(f)\n        raise AssertionError('il fallait lever RuntimeError')\n    except RuntimeError:\n        pass\n    assert n[0] == len(codes)",
  "for _ in range(essais): r = fetch() ; si 200 : return ; si 429 ou >= 500 : continue ; sinon raise. Après la boucle : raise.",
  "def appel_sur(fetch, essais=3):\n    for _ in range(essais):\n        r = fetch()\n        if r['status'] == 200:\n            return r['data']\n        if r['status'] != 429 and r['status'] < 500:\n            raise RuntimeError(r['status'])\n    raise RuntimeError('essais épuisés')")

w(7, "Aplatir un JSON", "isinstance(v, dict) teste si v est un dictionnaire. Une fonction peut s'appeler elle-même pour descendre d'un niveau.",
  "Écris aplatir(d) : {\"a\": {\"b\": 1, \"c\": {\"d\": 2}}, \"e\": 3} devient {\"a.b\": 1, \"a.c.d\": 2, \"e\": 3}. Les listes restent telles quelles.",
  "def aplatir(d, prefixe=''):\n    # à toi\n    pass",
  "assert aplatir({'a': {'b': 1, 'c': {'d': 2}}, 'e': 3}) == {'a.b': 1, 'a.c.d': 2, 'e': 3}\nassert aplatir({'x': [1, 2]}) == {'x': [1, 2]}\nassert aplatir({}) == {}",
  "Pour chaque k, v : cle = prefixe + k ; si dict : out.update(aplatir(v, cle + '.')) sinon out[cle] = v",
  "def aplatir(d, prefixe=''):\n    out = {}\n    for k, v in d.items():\n        if isinstance(v, dict):\n            out.update(aplatir(v, prefixe + k + '.'))\n        else:\n            out[prefixe + k] = v\n    return out")
w(7, "Une ligne par police", "Un client JSON contient une liste de polices. Pour une table, on fait une ligne par police en répétant les infos du client.",
  "Écris en_lignes(clients) : chaque client {\"id\", \"nom\", \"polices\": [{\"num\", \"prime\"}]} donne une ligne {\"client_id\", \"nom\", \"police\", \"prime\"} par police. Un client sans polices (liste vide ou clé absente) ne donne aucune ligne.",
  "def en_lignes(clients):\n    # à toi\n    pass",
  "C = [{'id': 1, 'nom': 'Ana', 'polices': [{'num': 'P1', 'prime': 100}, {'num': 'P2', 'prime': 50}]}, {'id': 2, 'nom': 'Bob', 'polices': []}, {'id': 3, 'nom': 'Zoé'}]\nassert en_lignes(C) == [{'client_id': 1, 'nom': 'Ana', 'police': 'P1', 'prime': 100}, {'client_id': 1, 'nom': 'Ana', 'police': 'P2', 'prime': 50}]",
  "Deux boucles : for c in clients: for p in c.get('polices', []): out.append({...})",
  "def en_lignes(clients):\n    out = []\n    for c in clients:\n        for p in c.get('polices', []):\n            out.append({'client_id': c['id'], 'nom': c['nom'], 'police': p['num'], 'prime': p['prime']})\n    return out")
w(7, "Un JSON propre à livrer", "json.dumps(x, ensure_ascii=False, indent=2) donne un JSON lisible, accents compris.",
  "Écris vers_json(rows) qui renvoie le texte JSON de rows, indenté de 2 espaces, accents gardés, clés triées par ordre alphabétique (sort_keys=True).",
  "import json\n\ndef vers_json(rows):\n    # à toi\n    pass",
  "R = [{'ville': 'Liège', 'id': 4}]\nt = vers_json(R)\nassert json.loads(t) == R\nassert 'Liège' in t\nassert t.index('\"id\"') < t.index('\"ville\"')\nassert '\\n    \"id\": 4' in t",
  "return json.dumps(rows, ensure_ascii=False, indent=2, sort_keys=True)",
  "import json\n\ndef vers_json(rows):\n    return json.dumps(rows, ensure_ascii=False, indent=2, sort_keys=True)")

# Grade 3 niveau 8 : le .gitignore est vérifié avec le vrai git (git check-ignore), en plus des tests.
GI_PATHS = {".env": True, "config/.env": True, "data/clients.csv": True, "data/exemple.csv": False, "__pycache__/x.pyc": True,
            "src/__pycache__/y.pyc": True, "run.log": True, "logs/app.log": True, "script.py": False, "README.md": False, "data/schema.sql": False}
GI_MATCH = D('''
from fnmatch import fnmatch
def ignore(path):
    res = False
    for l in GITIGNORE.splitlines():
        l = l.strip()
        if not l or l.startswith('#'):
            continue
        neg = l.startswith('!')
        p = l[1:] if neg else l
        parts = path.split('/')
        if p.endswith('/'):
            hit = any(fnmatch(x, p[:-1]) for x in parts[:-1])
        elif '/' in p.strip('/'):
            hit = fnmatch(path, p.strip('/'))
        else:
            hit = any(fnmatch(x, p) for x in parts)
        if hit:
            res = not neg
    return res
''')
GI_SOL = "# secrets\n.env\n# données clients : jamais dans Git\ndata/*.csv\n!data/exemple.csv\n# fichiers générés\n__pycache__/\n*.log\n"
w(8, "Un .gitignore de projet data", "Une règle par ligne. *.log = tous les .log ; dossier/ = tout un dossier ; data/*.csv = les CSV du dossier data ; !fichier = exception (ne pas ignorer).",
  "Remplis GITIGNORE pour ignorer : les fichiers .env (où qu'ils soient), les CSV du dossier data SAUF data/exemple.csv, les dossiers __pycache__ et tous les .log. Le code, le README et data/schema.sql restent suivis.",
  "GITIGNORE = \"\"\"\n# à toi : une règle par ligne\n\"\"\"",
  GI_MATCH + "\n" + "\n".join(f"assert ignore({p!r}) is {v}, {p!r}" for p, v in GI_PATHS.items()),
  "Cinq lignes suffisent : .env, data/*.csv, !data/exemple.csv, __pycache__/, *.log",
  "GITIGNORE = \"\"\"\n" + GI_SOL + "\"\"\"")
GS_OUT = "A  nouveau.sql\nM  rapport.sql\n?? brouillon.txt\n?? notes.md"
GS_SETUP = ("git init -q\nrm -f clients.csv app.log\necho 1 > rapport.sql\ngit add .\ngit commit -qm init\necho 2 > rapport.sql\n"
            "echo x > nouveau.sql\ngit add rapport.sql nouveau.sql\ntouch notes.md brouillon.txt\n")
w(8, "Lire git status", "git status --short écrit 2 lettres puis le chemin : ?? = non suivi, A = ajouté, M = modifié. La 1re lettre concerne ce qui est préparé (git add).",
  "Écris lire_statut(sortie) qui renvoie {\"nouveaux\": chemins en ??, \"ajoutes\": 1re lettre A, \"modifies\": M dans l'une des 2 lettres}, chaque liste triée.",
  "def lire_statut(sortie):\n    # à toi\n    pass",
  f"S = {GS_OUT!r}\nassert lire_statut(S) == {{'nouveaux': ['brouillon.txt', 'notes.md'], 'ajoutes': ['nouveau.sql'], 'modifies': ['rapport.sql']}}\nassert lire_statut('') == {{'nouveaux': [], 'ajoutes': [], 'modifies': []}}",
  "Pour chaque ligne non vide : xy = ligne[:2], chemin = ligne[3:]",
  "def lire_statut(sortie):\n    out = {'nouveaux': [], 'ajoutes': [], 'modifies': []}\n    for l in sortie.splitlines():\n        if not l.strip():\n            continue\n        xy, chemin = l[:2], l[3:]\n        if xy == '??':\n            out['nouveaux'].append(chemin)\n        elif xy[0] == 'A':\n            out['ajoutes'].append(chemin)\n        elif 'M' in xy:\n            out['modifies'].append(chemin)\n    return {k: sorted(v) for k, v in out.items()}")
CONFLIT_SETUP = ("git init -q\nrm -f clients.csv app.log\nprintf 'pays=BE\\ntaux=21\\nfin=1\\n' > conf.txt\ngit add .\ngit commit -qm init\n"
                 "git switch -q -c taux-reduit\nprintf 'pays=BE\\ntaux=6\\nfin=1\\n' > conf.txt\ngit commit -qam six\ngit switch -q main\n"
                 "printf 'pays=BE\\ntaux=12\\nfin=1\\n' > conf.txt\ngit commit -qam douze\ngit merge -q taux-reduit > /dev/null || true\n")
CONFLIT = "pays=BE\n<<<<<<< HEAD\ntaux=12\n=======\ntaux=6\n>>>>>>> taux-reduit\nfin=1\n"
w(8, "Résoudre un conflit", "Dans un fichier en conflit, Git écrit <<<<<<< puis ta version (HEAD), ======= puis l'autre version, et >>>>>>> pour finir.",
  "Écris resoudre(texte, garder) qui renvoie le texte sans marqueurs, en gardant la version \"nous\" (HEAD) ou \"eux\" (l'autre branche) selon garder.",
  "def resoudre(texte, garder):\n    # à toi\n    pass",
  f"T = {CONFLIT!r}\nassert resoudre(T, 'nous') == 'pays=BE\\ntaux=12\\nfin=1\\n'\nassert resoudre(T, 'eux') == 'pays=BE\\ntaux=6\\nfin=1\\n'\nassert resoudre('a\\n', 'nous') == 'a\\n'",
  "Parcours texte.splitlines(keepends=True) avec un état : None (hors conflit), 'nous' (après <<<<<<<), 'eux' (après =======)",
  "def resoudre(texte, garder):\n    out, zone = [], None\n    for l in texte.splitlines(keepends=True):\n        if l.startswith('<<<<<<<'):\n            zone = 'nous'\n        elif l.startswith('=======') and zone:\n            zone = 'eux'\n        elif l.startswith('>>>>>>>') and zone:\n            zone = None\n        elif zone is None or zone == garder:\n            out.append(l)\n    return ''.join(out)")

LOG = "2026-12-01 08:00:01 INFO start\n2026-12-01 08:00:05 ERROR db timeout\n2026-12-01 08:01:00 WARN slow query\n2026-12-01 08:02:10 ERROR api 500\n2026-12-01 08:04:05 ERROR db timeout\nligne cassée\n"
w(9, "Découper une ligne de log", "Une regex avec des groupes nommés découpe une ligne en champs : (?P<date>\\d{4}-\\d{2}-\\d{2}) ... m.groupdict() renvoie le dictionnaire.",
  "Écris lire_ligne(l) qui renvoie {\"date\", \"heure\", \"niveau\", \"message\"} pour une ligne \"AAAA-MM-JJ HH:MM:SS NIVEAU message\", ou None si la ligne ne respecte pas ce format.",
  "import re\n\ndef lire_ligne(l):\n    # à toi\n    pass",
  "assert lire_ligne('2026-12-01 08:00:05 ERROR db timeout') == {'date': '2026-12-01', 'heure': '08:00:05', 'niveau': 'ERROR', 'message': 'db timeout'}\nassert lire_ligne('ligne cassée') is None",
  "r\"(?P<date>\\d{4}-\\d{2}-\\d{2}) (?P<heure>\\d{2}:\\d{2}:\\d{2}) (?P<niveau>[A-Z]+) (?P<message>.*)\" avec re.fullmatch",
  "import re\n\nMOTIF = r\"(?P<date>\\d{4}-\\d{2}-\\d{2}) (?P<heure>\\d{2}:\\d{2}:\\d{2}) (?P<niveau>[A-Z]+) (?P<message>.*)\"\n\ndef lire_ligne(l):\n    m = re.fullmatch(MOTIF, l)\n    return m.groupdict() if m else None")
w(9, "Compter les erreurs", "On ne garde que les lignes ERROR et on compte leur premier mot (le composant en panne).",
  "Écris erreurs_par_composant(texte) : pour chaque ligne contenant le niveau ERROR, prends le premier mot du message et compte. Ignore les lignes mal formées.",
  "import re\n\ndef erreurs_par_composant(texte):\n    # à toi\n    pass",
  f"assert erreurs_par_composant({LOG!r}) == {{'db': 2, 'api': 1}}\nassert erreurs_par_composant('') == {{}}",
  "re.fullmatch(r\"\\S+ \\S+ ERROR (\\w+).*\", ligne) puis d[m.group(1)] = d.get(..., 0) + 1",
  "import re\n\ndef erreurs_par_composant(texte):\n    d = {}\n    for l in texte.splitlines():\n        m = re.fullmatch(r\"\\S+ \\S+ ERROR (\\w+).*\", l)\n        if m:\n            d[m.group(1)] = d.get(m.group(1), 0) + 1\n    return d")
w(9, "Durée d'un incident", "datetime.strptime(\"2026-12-01 08:00:05\", \"%Y-%m-%d %H:%M:%S\") lit un horodatage. (fin - debut).total_seconds() donne l'écart en secondes.",
  "Écris duree_incident(texte) : le nombre de secondes (entier) entre la première et la dernière ligne ERROR, 0 s'il y en a moins de deux.",
  "from datetime import datetime\n\ndef duree_incident(texte):\n    # à toi\n    pass",
  f"assert duree_incident({LOG!r}) == 240\nassert duree_incident('2026-12-01 08:00:01 INFO start') == 0",
  "Garde l[:19] des lignes où l.split()[2:3] == ['ERROR'], convertis la première et la dernière, puis int(...total_seconds())",
  "from datetime import datetime\n\ndef duree_incident(texte):\n    t = [datetime.strptime(l[:19], '%Y-%m-%d %H:%M:%S') for l in texte.splitlines() if l.split()[2:3] == ['ERROR']]\n    if len(t) < 2:\n        return 0\n    return int((t[-1] - t[0]).total_seconds())")

w(10, "Valider une ligne client", "Une fonction de validation renvoie la LISTE des problèmes (vide = ligne valide) : on sait ce qui ne va pas, pas seulement que ça ne va pas.",
  "Écris problemes(row) qui renvoie la liste des champs en défaut, dans cet ordre : \"email\" (format a@b.cc), \"cp\" (code postal belge 1000 à 9999), \"iban\" (BE + 14 chiffres, espaces tolérés). Un champ absent est en défaut.",
  "import re\n\ndef problemes(row):\n    # à toi\n    pass",
  "assert problemes({'email': 'ana@mail.be', 'cp': '1300', 'iban': 'BE68 5390 0754 7034'}) == []\nassert problemes({'email': 'ana@mail', 'cp': '0300', 'iban': 'BE68'}) == ['email', 'cp', 'iban']\nassert problemes({'cp': '1300'}) == ['email', 'iban']",
  "Trois tests avec re.fullmatch sur row.get(champ, ''), chacun ajoute le nom du champ à la liste",
  "import re\n\ndef problemes(row):\n    p = []\n    if not re.fullmatch(r\"[^@\\s]+@[^@\\s]+\\.[A-Za-z]{2,}\", row.get('email', '')):\n        p.append('email')\n    if not re.fullmatch(r\"[1-9]\\d{3}\", row.get('cp', '')):\n        p.append('cp')\n    if not re.fullmatch(r\"BE\\d{14}\", row.get('iban', '').replace(' ', '').upper()):\n        p.append('iban')\n    return p")
w(10, "Exporter pour Excel belge", "Pour qu'Excel belge ouvre un CSV du premier coup : séparateur ;, virgule décimale, encodage utf-8-sig (avec BOM, sinon les accents cassent).",
  "Écris export_excel(rows, colonnes) qui renvoie les OCTETS d'un CSV : en-tête = colonnes, séparateur ;, les float écrits avec une virgule, encodé en utf-8-sig, fins de ligne \\r\\n (celles du module csv).",
  "import csv, io\n\ndef export_excel(rows, colonnes):\n    # à toi\n    pass",
  "b = export_excel([{'ville': 'Liège', 'montant': 12.5}, {'ville': 'Gand', 'montant': 8.0}], ['ville', 'montant'])\nassert b.startswith(b'\\xef\\xbb\\xbf')\nassert b.decode('utf-8-sig') == 'ville;montant\\r\\nLiège;12,5\\r\\nGand;8,0\\r\\n'",
  "csv.writer(buf, delimiter=';'), str(v).replace('.', ',') pour les float, puis buf.getvalue().encode('utf-8-sig')",
  "import csv, io\n\ndef export_excel(rows, colonnes):\n    buf = io.StringIO()\n    w = csv.writer(buf, delimiter=';')\n    w.writerow(colonnes)\n    for r in rows:\n        w.writerow([str(r[c]).replace('.', ',') if isinstance(r[c], float) else r[c] for c in colonnes])\n    return buf.getvalue().encode('utf-8-sig')")
w(10, "Dédoublonner sur une clé normalisée", "On normalise la clé (strip + lower) avant de comparer, et on garde la première occurrence : c'est ce qu'on documente en migration.",
  "Écris dedoublonner(rows, cle) qui renvoie (lignes gardées, nombre de doublons retirés), en comparant la valeur de cle après strip().lower().",
  "def dedoublonner(rows, cle):\n    # à toi\n    pass",
  "R = [{'id': 1, 'email': 'Ana@mail.be'}, {'id': 2, 'email': ' ana@mail.be'}, {'id': 3, 'email': 'bob@x.be'}]\ngarde, n = dedoublonner(R, 'email')\nassert [r['id'] for r in garde] == [1, 3] and n == 1\nassert dedoublonner([], 'email') == ([], 0)",
  "Un set vus ; pour chaque ligne : k = r[cle].strip().lower() ; si k in vus : n += 1 sinon garde",
  "def dedoublonner(rows, cle):\n    vus, garde = set(), []\n    for r in rows:\n        k = r[cle].strip().lower()\n        if k not in vus:\n            vus.add(k)\n            garde.append(r)\n    return garde, len(rows) - len(garde)")

XW = []
def xw(title, task, starter, tests, solution):
    XW.append(dict(title=title, task=task, starter=D(starter) + "\n", tests=D(tests), solution=D(solution)))
xw("Nettoyer un export clients",
   "Écris nettoyer(texte) : texte est un CSV exporté d'Excel belge (BOM possible, séparateur ;) avec les colonnes id;nom;email;naissance;montant. Renvoie un TEXTE JSON {\"valides\": [...], \"rejets\": [...]}. Une ligne valide devient {\"id\": entier, \"nom\": sans espaces autour avec .title(), \"email\": en minuscules sans espaces, \"naissance\": date ISO (lue en JJ/MM/AAAA), \"montant\": float (virgule décimale, point des milliers)}. Une ligne invalide devient {\"id\": entier, \"erreurs\": [...]} avec, dans cet ordre, \"email\" (format a@b.cc invalide), \"naissance\" (date illisible), \"montant\" (illisible).",
   "import csv, io, json, re\nfrom datetime import datetime\n\ndef nettoyer(texte):\n    # à toi\n    pass",
   "T = '\\ufeffid;nom;email;naissance;montant\\n1; ana lima ;Ana@Mail.BE ;04/12/1990;1.234,50\\n2;bob;bob@mail;31/02/1990;12\\n3;zoé;zoe@x.be;01/01/2000;abc\\n'\nr = json.loads(nettoyer(T))\nassert r['valides'] == [{'id': 1, 'nom': 'Ana Lima', 'email': 'ana@mail.be', 'naissance': '1990-12-04', 'montant': 1234.5}]\nassert r['rejets'] == [{'id': 2, 'erreurs': ['email', 'naissance']}, {'id': 3, 'erreurs': ['montant']}]",
   "import csv, io, json, re\nfrom datetime import datetime\n\ndef nettoyer(texte):\n    valides, rejets = [], []\n    for row in csv.DictReader(io.StringIO(texte.lstrip('\\ufeff')), delimiter=';'):\n        err = []\n        email = row['email'].strip().lower()\n        if not re.fullmatch(r\"[^@\\s]+@[^@\\s]+\\.[A-Za-z]{2,}\", email):\n            err.append('email')\n        try:\n            naissance = datetime.strptime(row['naissance'].strip(), '%d/%m/%Y').date().isoformat()\n        except ValueError:\n            err.append('naissance')\n        try:\n            montant = float(row['montant'].strip().replace('.', '').replace(',', '.'))\n        except ValueError:\n            err.append('montant')\n        if err:\n            rejets.append({'id': int(row['id']), 'erreurs': err})\n        else:\n            valides.append({'id': int(row['id']), 'nom': row['nom'].strip().title(), 'email': email, 'naissance': naissance, 'montant': montant})\n    return json.dumps({'valides': valides, 'rejets': rejets}, ensure_ascii=False)")
xw("Réconcilier un CSV et une API",
   "Écris reconcilier(texte_csv, fetch). texte_csv : CSV belge id;montant (virgule décimale) = la source. fetch(page) : l'API cible, renvoie {\"items\": [{\"id\": entier, \"montant\": float}], \"next\": page suivante ou None}, à partir de la page 1. Renvoie {\"manquants\": id de la source absents de l'API, \"en_trop\": id de l'API absents de la source, \"ecarts\": id présents des deux côtés avec un montant différent de plus de 0.005}, chaque liste triée.",
   "import csv, io\n\ndef reconcilier(texte_csv, fetch):\n    # à toi\n    pass",
   "CSV = 'id;montant\\n1;10,00\\n2;20,50\\n3;30\\n4;7,25\\n'\nP = {1: {'items': [{'id': 1, 'montant': 10.0}, {'id': 3, 'montant': 31.0}], 'next': 2}, 2: {'items': [{'id': 4, 'montant': 7.25}, {'id': 9, 'montant': 1.0}], 'next': None}}\nassert reconcilier(CSV, lambda p: P[p]) == {'manquants': [2], 'en_trop': [9], 'ecarts': [3]}\nassert reconcilier('id;montant\\n', lambda p: {'items': [], 'next': None}) == {'manquants': [], 'en_trop': [], 'ecarts': []}",
   "import csv, io\n\ndef reconcilier(texte_csv, fetch):\n    src = {int(r['id']): float(r['montant'].replace(',', '.')) for r in csv.DictReader(io.StringIO(texte_csv.lstrip('\\ufeff')), delimiter=';')}\n    cible, page = {}, 1\n    while page is not None:\n        r = fetch(page)\n        for it in r['items']:\n            cible[it['id']] = it['montant']\n        page = r['next']\n    return {'manquants': sorted(set(src) - set(cible)), 'en_trop': sorted(set(cible) - set(src)),\n            'ecarts': sorted(k for k in set(src) & set(cible) if abs(src[k] - cible[k]) > 0.005)}")
xw("Rapport d'un journal d'API",
   "Écris rapport(texte) : chaque ligne valide a la forme \"2026-12-01T08:00:05+01:00 GET /v1/clients 200 123ms\" (horodatage ISO, méthode, route, statut, durée). Ignore les lignes qui ne respectent pas ce format. Renvoie {\"total\": nombre de lignes valides, \"taux_erreur\": pourcentage de statuts >= 400 arrondi à 1 décimale (0.0 si aucune ligne), \"par_famille\": {\"2xx\": n, \"4xx\": n, \"5xx\": n} (seulement les familles présentes), \"plus_lente\": route de la requête la plus lente (None si aucune ligne)}.",
   "import re\n\ndef rapport(texte):\n    # à toi\n    pass",
   "T = '2026-12-01T08:00:05+01:00 GET /v1/clients 200 120ms\\n2026-12-01T08:00:06+01:00 POST /v1/polices 201 340ms\\nbruit\\n2026-12-01T08:00:07+01:00 GET /v1/sinistres 503 2100ms\\n2026-12-01T08:00:08+01:00 GET /v1/clients 404 15ms\\n'\nassert rapport(T) == {'total': 4, 'taux_erreur': 50.0, 'par_famille': {'2xx': 2, '5xx': 1, '4xx': 1}, 'plus_lente': '/v1/sinistres'}\nassert rapport('') == {'total': 0, 'taux_erreur': 0.0, 'par_famille': {}, 'plus_lente': None}",
   "import re\n\nMOTIF = r\"\\S+ (GET|POST|PUT|PATCH|DELETE) (\\S+) (\\d{3}) (\\d+)ms\"\n\ndef rapport(texte):\n    lignes = []\n    for l in texte.splitlines():\n        m = re.fullmatch(MOTIF, l.strip())\n        if m:\n            lignes.append((m.group(2), int(m.group(3)), int(m.group(4))))\n    fam = {}\n    for _, s, _ in lignes:\n        k = str(s)[0] + 'xx'\n        fam[k] = fam.get(k, 0) + 1\n    n = len(lignes)\n    err = sum(1 for _, s, _ in lignes if s >= 400)\n    return {'total': n, 'taux_erreur': round(100 * err / n, 1) if n else 0.0, 'par_famille': fam,\n            'plus_lente': max(lignes, key=lambda x: x[2])[0] if lignes else None}")

# ---------------- Vérifications ----------------
def check_read(item, tag):
    if len(item["options"]) != 3:
        errors.append(f"{tag}: il faut 3 options")
    if len(set(item["options"])) != len(item["options"]):
        errors.append(f"{tag}: options en double")
    if item["kind"] is None:
        if not item.get("src"):
            errors.append(f"{tag}: fait non exécutable sans source")
        return
    got = run(item["kind"], item["code"], item["setup"], item["err"])
    exp = item["expect"] or item["options"][item["answer"]]
    if got != exp:
        errors.append(f"{tag}: attendu {exp!r}, obtenu {got!r}")
    for j, o in enumerate(item["options"]):
        if j != item["answer"] and o == got:
            errors.append(f"{tag}: option {j} identique à la bonne")

def check_fill(item, tag):
    if item["code"].count("___") < 1:
        errors.append(f"{tag}: pas de trou")
    if len(set(item["options"])) != len(item["options"]):
        errors.append(f"{tag}: options en double")
    for j, o in enumerate(item["options"]):
        got = run(item["kind"], item["code"].replace("___", o), item["setup"], item["err"])
        if j == item["answer"] and got != item["want"]:
            errors.append(f"{tag}: bonne option donne {got!r} au lieu de {item['want']!r}")
        if j != item["answer"] and got == item["want"]:
            errors.append(f"{tag}: option fausse {o!r} donne aussi le bon résultat")

def check_write(item, tag):
    out = run("py", item["solution"] + "\n" + item["tests"])
    if out != "":
        errors.append(f"{tag}: la solution ne passe pas les tests : {out}")
    if run("py", item["starter"] + "\n" + item["tests"]) == "":
        errors.append(f"{tag}: le code de départ passe déjà les tests")
    if "import " in item["solution"]:
        mods = {m for l in item["solution"].splitlines() for m in __import__("re").findall(r"^\s*(?:from|import)\s+([\w.]+)", l)}
        bad = {m for m in mods if m.split(".")[0] not in {"re", "json", "csv", "io", "datetime", "urllib", "fnmatch"}}
        if bad:
            errors.append(f"{tag}: module hors stdlib autorisée {bad}")

def check_git_extra():
    # 1) le .gitignore de la solution est vérifié contre le vrai git
    paths = " ".join(GI_PATHS)
    setup = "git init -q\nrm -f clients.csv app.log\nfor p in " + paths + "; do mkdir -p \"$(dirname \"$p\")\"; touch \"$p\"; done\n"
    setup += "cat > .gitignore <<'FIN'\n" + GI_SOL + "FIN\n"
    got = run("sh", "for p in " + paths + "; do if git check-ignore -q \"$p\"; then echo \"$p 1\"; else echo \"$p 0\"; fi; done", setup)
    exp = "\n".join(f"{p} {int(v)}" for p, v in GI_PATHS.items())
    if got != exp:
        errors.append(f"gitignore : git réel donne {got!r} au lieu de {exp!r}")
    # 2) la sortie git status utilisée dans l'exercice est celle du vrai git
    got = run("sh", "git status --short", GS_SETUP)
    if got != GS_OUT:
        errors.append(f"git status réel : {got!r} au lieu de {GS_OUT!r}")
    # 3) le texte de conflit est celui que git écrit vraiment
    got = run("sh", "cat conf.txt", CONFLIT_SETUP)
    if got != CONFLIT.rstrip("\n"):
        errors.append(f"conflit réel : {got!r} au lieu de {CONFLIT!r}")

for x in R: check_read(x, f"comprendre {x['lv']}.{x['title']}")
for i, x in enumerate(XR): check_read(x, f"examen comprendre {i + 1}")
for x in C: check_fill(x, f"compléter {x['lv']}.{x['title']}")
for i, x in enumerate(XC): check_fill(x, f"examen compléter {i + 1}")
for x in W: check_write(x, f"construire {x['lv']}.{x['title']}")
for i, x in enumerate(XW): check_write(x, f"examen construire {i + 1}")
check_git_extra()
for name, arr in (("comprendre", R), ("compléter", C), ("construire", W)):
    if len(arr) != 30:
        errors.append(f"{name}: {len(arr)} leçons au lieu de 30")
    for lv in range(1, 11):
        if sum(1 for x in arr if x["lv"] == lv) != 3:
            errors.append(f"{name}: niveau {lv} n'a pas 3 leçons")
for name, arr, n in (("examen comprendre", XR, 12), ("examen compléter", XC, 12), ("examen construire", XW, 3)):
    if len(arr) != n:
        errors.append(f"{name}: {len(arr)} items au lieu de {n}")
# examens inédits : aucun code d'examen identique à une leçon
for ex, les in ((XR, R), (XC, C)):
    seen = {x["code"] for x in les if x["code"]}
    for x in ex:
        if x["code"] and x["code"] in seen:
            errors.append(f"examen non inédit : {x['code'][:40]!r}")

# ---------------- Export JS ----------------
def ids(prefix, arr):
    n = {}
    for x in arr:
        n[x["lv"]] = n.get(x["lv"], 0) + 1
        x["id"] = f"{prefix}{x['lv']:02d}{'abc'[n[x['lv']] - 1]}"

LANG = {"sh": "bash", "py": "python", "duck": "sql"}
def quiz_item(x, keep_id=True, fill=False):
    o = {}
    if keep_id:
        o.update(id=x["id"], lv=x["lv"], title=x["title"], quiz=True, base=x["base"])
    if x["code"]:
        o["code"] = x["code"]
        o["lang"] = LANG[x["kind"]]
    if fill:
        o["want"] = x["want"]
        o["q"] = x.get("q") or "Que mets-tu à la place de ___ ?"
    else:
        o["q"] = x["q"]
    o["options"] = x["options"]
    o["answer"] = x["answer"]
    if keep_id:
        o["explain"] = x["explain"]
    return o

ids("vtr", R); ids("vtc", C); ids("vtw", W)
grade1 = dict(n=1, key="vto1", name="Débutant", verb="Comprendre les outils", kanji="初", color="--fun", levels=LV1,
              intro="Terminal, Git, regex, JSON, API, CSV, dates, DuckDB : tu lis une commande ou un bout de code et tu prédis le résultat. Chaque réponse a été obtenue en l'exécutant pour de vrai. À la fin : 12 questions jamais vues, 10 bonnes réponses pour obtenir le grade.",
              lessons=[quiz_item(x) for x in R],
              exam=dict(kind="quiz", pass_=10, items=[quiz_item(x, keep_id=False) for x in XR]))
grade2 = dict(n=2, key="vto2", name="Intermédiaire", verb="Compléter la commande", kanji="中", color="--ai", levels=LV2,
              intro="La commande ou le code a un trou ___ : tu choisis le morceau qui donne le résultat attendu. Les mauvaises options donnent autre chose ou une erreur, toutes vérifiées dans un vrai terminal. Examen final : 12 trous inédits, 10 bonnes réponses pour passer.",
              lessons=[quiz_item(x, fill=True) for x in C],
              exam=dict(kind="quiz", pass_=10, items=[quiz_item(x, keep_id=False, fill=True) for x in XC]))
grade3 = dict(n=3, key="vto3", name="Master", verb="Construire ses outils", kanji="上", color="--accent", levels=LV3, runner="py",
              intro="C'est toi qui écris, en Python sans librairie externe : valider un IBAN ou un numéro national, lire un CSV belge, paginer une API, aplatir un JSON, écrire un .gitignore, analyser un log. Chaque exercice est vérifié par des tests. Examen final : 3 scripts de travail, sans indice.",
              lessons=[dict(id=x["id"], lv=x["lv"], title=x["title"], base=x["base"], task=x["task"], starter=x["starter"], tests=x["tests"], hint=x["hint"]) for x in W],
              exam=dict(kind="write", pass_=3, items=[dict(id=f"vtwx{i + 1}", title=x["title"], task=x["task"], starter=x["starter"], tests=x["tests"]) for i, x in enumerate(XW)]))
for g in (grade1, grade2, grade3):
    g["exam"]["pass"] = g["exam"].pop("pass_")
cursus = dict(name="Voie des outils", kanji="具", color="--fun", stat="build", diploma="免許皆伝", grades=[grade1, grade2, grade3])

# Style : jamais de tiret long ni demi-cadratin ; ids uniques
blob = json.dumps(cursus, ensure_ascii=False)
for bad in ("\u2014", "\u2013"):
    if bad in blob:
        errors.append(f"tiret interdit {bad!r} dans le contenu")
allids = [l["id"] for g in cursus["grades"] for l in g["lessons"]] + [i["id"] for i in grade3["exam"]["items"]]
if len(set(allids)) != len(allids):
    errors.append("ids en double")
if errors:
    print("\n".join(errors)); sys.exit(1)

js = ("// Voie des outils : 3 grades (comprendre, compléter, construire), 10 niveaux de 3 leçons, un examen de passage par grade.\n"
      "// GÉNÉRÉ par tools/cursus_outils.py (toutes les réponses y sont vérifiées en exécutant bash, git, python et duckdb). Modifier le script, pas ce fichier.\n"
      "window.CURSUS = window.CURSUS || {};\nwindow.CURSUS.outils = " + json.dumps(cursus, ensure_ascii=False, indent=1) + ";\n")
open(os.path.join(ROOT, "data", "cursus-outils.js"), "w").write(js)
print("OK", len(R), len(XR), len(C), len(XC), len(W), len(XW))
