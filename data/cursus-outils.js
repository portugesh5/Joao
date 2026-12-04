// Voie des outils : 3 grades (comprendre, compléter, construire), 10 niveaux de 3 leçons, un examen de passage par grade.
// GÉNÉRÉ par tools/cursus_outils.py (toutes les réponses y sont vérifiées en exécutant bash, git, python et duckdb). Modifier le script, pas ce fichier.
window.CURSUS = window.CURSUS || {};
window.CURSUS.outils = {
 "name": "Voie des outils",
 "kanji": "具",
 "color": "--fun",
 "stat": "build",
 "diploma": "免許皆伝",
 "grades": [
  {
   "n": 1,
   "key": "vto1",
   "name": "Débutant",
   "verb": "Comprendre les outils",
   "kanji": "初",
   "color": "--fun",
   "levels": [
    "Terminal : se repérer",
    "Terminal : lire et chercher",
    "Pipes et redirections",
    "Git : suivre ses fichiers",
    "Git : branches et .gitignore",
    "Expressions régulières",
    "JSON et API REST",
    "CSV et encodages",
    "Dates et fuseaux",
    "DuckDB et Power Query"
   ],
   "intro": "Terminal, Git, regex, JSON, API, CSV, dates, DuckDB : tu lis une commande ou un bout de code et tu prédis le résultat. Chaque réponse a été obtenue en l'exécutant pour de vrai. À la fin : 12 questions jamais vues, 10 bonnes réponses pour obtenir le grade.",
   "lessons": [
    {
     "id": "vtr01a",
     "lv": 1,
     "title": "Le joker *",
     "quiz": true,
     "base": "ls liste les fichiers du dossier courant. *.csv veut dire « tout nom qui finit par .csv » : * remplace n'importe quels caractères.",
     "code": "ls *.csv",
     "lang": "bash",
     "q": "Le dossier contient app.log et clients.csv. Qu'affiche le terminal ?",
     "options": [
      "clients.csv",
      "app.log\nclients.csv",
      "*.csv"
     ],
     "answer": 0,
     "explain": "Le dossier contient app.log et clients.csv : seul clients.csv finit par .csv. C'est ton LIKE '%.csv' en SQL, appliqué aux noms de fichiers."
    },
    {
     "id": "vtr01b",
     "lv": 1,
     "title": "Remonter d'un dossier",
     "quiz": true,
     "base": "cd change de dossier. cd .. remonte au dossier parent. mkdir -p crée un dossier et ses parents d'un coup.",
     "code": "mkdir -p export/2026\ncd export/2026\ncd ..\nls",
     "lang": "bash",
     "q": "Qu'affiche le terminal ?",
     "options": [
      "2026",
      "export",
      "clients.csv"
     ],
     "answer": 0,
     "explain": "On descend dans export/2026, on remonte d'un cran : on est dans export, qui contient 2026. Les chemins relatifs, c'est la base pour lancer un script au bon endroit."
    },
    {
     "id": "vtr01c",
     "lv": 1,
     "title": "Jeter un œil au début",
     "quiz": true,
     "base": "head -n 2 fichier affiche les 2 premières lignes. Idéal pour découvrir un gros export sans l'ouvrir dans Excel.",
     "code": "head -n 2 clients.csv",
     "lang": "bash",
     "q": "Qu'affiche le terminal ?",
     "options": [
      "id;nom;ville;montant\n1;Ana;Wavre;12,50",
      "1;Ana;Wavre;12,50\n2;Bob;Gand;8,00",
      "id;nom;ville;montant"
     ],
     "answer": 0,
     "explain": "L'en-tête compte comme une ligne. Sur un fichier de 2 Go, head répond en une fraction de seconde : c'est ton SELECT * LIMIT 2."
    },
    {
     "id": "vtr02a",
     "lv": 2,
     "title": "Compter les lignes",
     "quiz": true,
     "base": "wc -l compte les lignes d'un fichier. Le signe < donne le fichier à lire à la commande.",
     "code": "wc -l < clients.csv",
     "lang": "bash",
     "q": "Qu'affiche le terminal ?",
     "options": [
      "5",
      "4",
      "clients.csv"
     ],
     "answer": 0,
     "explain": "4 clients + 1 ligne d'en-tête = 5. Premier contrôle de migration : nombre de lignes du fichier moins 1 = nombre d'enregistrements attendus."
    },
    {
     "id": "vtr02b",
     "lv": 2,
     "title": "Chercher avec grep",
     "quiz": true,
     "base": "grep MOT fichier affiche seulement les lignes qui contiennent MOT. La casse compte : ERROR n'est pas error.",
     "code": "grep ERROR app.log",
     "lang": "bash",
     "q": "app.log contient 5 lignes, dont 2 ERROR. Qu'affiche le terminal ?",
     "options": [
      "2026-12-01 08:00:05 ERROR db timeout\n2026-12-01 08:02:10 ERROR api 500",
      "2",
      "2026-12-01 08:00:05 ERROR db timeout"
     ],
     "answer": 0,
     "explain": "grep renvoie les lignes entières, pas leur nombre. C'est un WHERE ligne LIKE '%ERROR%' sur un fichier texte."
    },
    {
     "id": "vtr02c",
     "lv": 2,
     "title": "Extraire une colonne",
     "quiz": true,
     "base": "cut -d';' -f3 coupe chaque ligne à chaque ; et garde le 3e morceau. -d = délimiteur, -f = numéro du champ.",
     "code": "cut -d';' -f3 clients.csv",
     "lang": "bash",
     "q": "Qu'affiche le terminal ?",
     "options": [
      "ville\nWavre\nGand\nWavre\nLiège",
      "Wavre\nGand\nWavre\nLiège",
      "nom\nAna\nBob\nChloé\nDirk"
     ],
     "answer": 0,
     "explain": "Le 3e champ est ville, en-tête compris. C'est un SELECT ville, sans WHERE."
    },
    {
     "id": "vtr03a",
     "lv": 3,
     "title": "Le pipe |",
     "quiz": true,
     "base": "Le pipe | envoie la sortie d'une commande à l'entrée de la suivante. On enchaîne de petits outils comme des briques.",
     "code": "grep ERROR app.log | wc -l",
     "lang": "bash",
     "q": "Qu'affiche le terminal ?",
     "options": [
      "2",
      "5",
      "ERROR"
     ],
     "answer": 0,
     "explain": "grep garde 2 lignes, wc -l les compte. C'est ton SELECT COUNT(*) ... WHERE, en une ligne de terminal."
    },
    {
     "id": "vtr03b",
     "lv": 3,
     "title": "Les valeurs distinctes",
     "quiz": true,
     "base": "sort trie les lignes, sort -u trie et supprime les doublons. tail -n +2 saute l'en-tête (il commence à la ligne 2).",
     "code": "cut -d';' -f3 clients.csv | tail -n +2 | sort -u",
     "lang": "bash",
     "q": "Qu'affiche le terminal ?",
     "options": [
      "Gand\nLiège\nWavre",
      "Gand\nLiège\nWavre\nWavre",
      "Wavre\nGand\nWavre\nLiège"
     ],
     "answer": 0,
     "explain": "On extrait ville, on saute l'en-tête, on trie sans doublon : SELECT DISTINCT ville ORDER BY ville."
    },
    {
     "id": "vtr03c",
     "lv": 3,
     "title": "> écrase le fichier",
     "quiz": true,
     "base": "commande > fichier écrit la sortie dans le fichier. Attention : > remplace tout le contenu précédent.",
     "code": "echo \"lot 1\" > journal.txt\necho \"lot 2\" > journal.txt\ncat journal.txt",
     "lang": "bash",
     "q": "Qu'affiche le terminal ?",
     "options": [
      "lot 2",
      "lot 1\nlot 2",
      "lot 1"
     ],
     "answer": 0,
     "explain": "Le second > a écrasé le premier. Pour ajouter à la fin, il faut >>. Un classique pour perdre un journal de chargement."
    },
    {
     "id": "vtr04a",
     "lv": 4,
     "title": "Un fichier inconnu de Git",
     "quiz": true,
     "base": "git status --short résume l'état des fichiers. ?? veut dire : Git voit le fichier mais ne le suit pas encore.",
     "code": "git status --short",
     "lang": "bash",
     "q": "Dans un dépôt neuf, tu viens de créer rapport.sql. Qu'affiche le terminal ?",
     "options": [
      "?? rapport.sql",
      "A  rapport.sql",
      "M  rapport.sql"
     ],
     "answer": 0,
     "explain": "Un dépôt vient d'être créé (git init) et rapport.sql y a été écrit. Tant que tu ne fais pas git add, Git ne le sauvegarde pas."
    },
    {
     "id": "vtr04b",
     "lv": 4,
     "title": "Préparer avec git add",
     "quiz": true,
     "base": "git add met un fichier dans la « zone de préparation » : il partira dans le prochain commit. Le statut devient A (added).",
     "code": "git add rapport.sql\ngit status --short",
     "lang": "bash",
     "q": "Qu'affiche le terminal ?",
     "options": [
      "A  rapport.sql",
      "?? rapport.sql",
      "Rien : le fichier est déjà sauvegardé"
     ],
     "answer": 0,
     "explain": "add prépare, commit sauvegarde. Tant que le commit n'est pas fait, rien n'est dans l'historique."
    },
    {
     "id": "vtr04c",
     "lv": 4,
     "title": "Lire l'historique",
     "quiz": true,
     "base": "Chaque commit est une photo du projet avec un message. git log --format=%s affiche les messages, du plus récent au plus ancien.",
     "code": "git commit -qm \"Ajoute le rapport\"\necho \"SELECT 2;\" > rapport.sql\ngit commit -qam \"Corrige le filtre\"\ngit log --format=%s",
     "lang": "bash",
     "q": "Qu'affiche le terminal ?",
     "options": [
      "Corrige le filtre\nAjoute le rapport",
      "Ajoute le rapport\nCorrige le filtre",
      "Corrige le filtre"
     ],
     "answer": 0,
     "explain": "Le plus récent en haut. Un bon message de commit dit ce qui change : dans 6 mois, c'est ta piste d'audit."
    },
    {
     "id": "vtr05a",
     "lv": 5,
     "title": "Créer une branche",
     "quiz": true,
     "base": "git switch -c nom crée une branche et s'y place. Une branche = une ligne de travail à part, sans toucher à main.",
     "code": "git switch -q -c fix-dates\ngit branch --show-current",
     "lang": "bash",
     "q": "Qu'affiche le terminal ?",
     "options": [
      "fix-dates",
      "main",
      "Une erreur : la branche n'existe pas"
     ],
     "answer": 0,
     "explain": "-c crée la branche. Tu corriges sur fix-dates, main reste propre jusqu'à la fusion."
    },
    {
     "id": "vtr05b",
     "lv": 5,
     "title": "Un conflit de fusion",
     "quiz": true,
     "base": "Si deux branches modifient la même ligne, git merge ne peut pas choisir : il s'arrête en conflit. UU dans git status = à résoudre à la main.",
     "code": "git merge -q taux-reduit > /dev/null\ngit status --short",
     "lang": "bash",
     "q": "main et la branche taux-reduit ont changé la même ligne de taux.txt. Qu'affiche le terminal ?",
     "options": [
      "UU taux.txt",
      "M  taux.txt",
      "Rien : Git garde la version la plus récente"
     ],
     "answer": 0,
     "explain": "Git ne devine jamais quelle valeur est la bonne : il marque le fichier en conflit. Comme un écart de réconciliation, c'est un humain qui tranche."
    },
    {
     "id": "vtr05c",
     "lv": 5,
     "title": "Le fichier .gitignore",
     "quiz": true,
     "base": "Le fichier .gitignore liste ce que Git doit ignorer : une règle par ligne, * comme joker. On y met les secrets et les données.",
     "code": "# .gitignore contient deux lignes :\n#   *.csv\n#   .env\ngit status --short",
     "lang": "bash",
     "q": "Le dossier contient .env, data.csv, script.py et le .gitignore. Qu'affiche le terminal ?",
     "options": [
      "?? .gitignore\n?? script.py",
      "?? .env\n?? .gitignore\n?? data.csv\n?? script.py",
      "?? script.py"
     ],
     "answer": 0,
     "explain": "data.csv et .env sont ignorés, le .gitignore lui-même est suivi. Un CSV client ou un token poussé sur GitHub, c'est une fuite RGPD : le .gitignore est ta ceinture de sécurité."
    },
    {
     "id": "vtr06a",
     "lv": 6,
     "title": "Trouver tous les nombres",
     "quiz": true,
     "base": "\\d veut dire « un chiffre », + veut dire « un ou plusieurs ». re.findall renvoie tous les morceaux qui correspondent.",
     "code": "import re\nprint(re.findall(r\"\\d+\", \"Police 123, avenant 45\"))",
     "lang": "python",
     "q": "Qu'affiche ce code ?",
     "options": [
      "['123', '45']",
      "['1', '2', '3', '4', '5']",
      "123"
     ],
     "answer": 0,
     "explain": "\\d+ avale tous les chiffres qui se suivent. Sans le +, on aurait un chiffre par résultat."
    },
    {
     "id": "vtr06b",
     "lv": 6,
     "title": "Le format exact",
     "quiz": true,
     "base": "\\d{4} = exactement 4 chiffres. re.fullmatch exige que TOUT le texte corresponde, pas seulement un morceau.",
     "code": "import re\nprint(bool(re.fullmatch(r\"\\d{4}\", \"1300\")), bool(re.fullmatch(r\"\\d{4}\", \"13000\")))",
     "lang": "python",
     "q": "Qu'affiche ce code ?",
     "options": [
      "True False",
      "True True",
      "False False"
     ],
     "answer": 0,
     "explain": "13000 contient bien 4 chiffres d'affilée, mais fullmatch veut le texte entier. C'est la base d'une règle de format : code postal, numéro de police."
    },
    {
     "id": "vtr06c",
     "lv": 6,
     "title": "Capturer un morceau",
     "quiz": true,
     "base": "Les parenthèses ( ) capturent un morceau. .group(1) donne la 1re capture, .group(2) la 2e.",
     "code": "import re\nm = re.search(r\"(\\d{4})-(\\d{2})\", \"export_2026-12.csv\")\nprint(m.group(2))",
     "lang": "python",
     "q": "Qu'affiche ce code ?",
     "options": [
      "12",
      "2026",
      "2026-12"
     ],
     "answer": 0,
     "explain": "group(1) = l'année, group(2) = le mois. Pratique pour extraire la période d'un nom de fichier de livraison."
    },
    {
     "id": "vtr07a",
     "lv": 7,
     "title": "Naviguer dans un JSON",
     "quiz": true,
     "base": "json.loads transforme un texte JSON en dictionnaires et listes Python. On descend niveau par niveau avec [ ].",
     "code": "import json\nd = json.loads('{\"client\": {\"nom\": \"Ana\", \"polices\": [101, 102]}}')\nprint(d[\"client\"][\"polices\"][1])",
     "lang": "python",
     "q": "Qu'affiche ce code ?",
     "options": [
      "102",
      "101",
      "[101, 102]"
     ],
     "answer": 0,
     "explain": "client, puis polices, puis la position 1 (la 2e, on compte depuis 0). Les API renvoient presque toutes du JSON imbriqué comme celui-ci."
    },
    {
     "id": "vtr07b",
     "lv": 7,
     "title": "Les paramètres d'une URL",
     "quiz": true,
     "base": "Après le ? d'une URL viennent les paramètres, clé=valeur séparés par &. urlencode les fabrique et encode les espaces.",
     "code": "from urllib.parse import urlencode\nprint(\"https://api.exemple.be/v1/clients?\" + urlencode({\"ville\": \"La Hulpe\", \"page\": 2}))",
     "lang": "python",
     "q": "Qu'affiche ce code ?",
     "options": [
      "https://api.exemple.be/v1/clients?ville=La+Hulpe&page=2",
      "https://api.exemple.be/v1/clients?ville=La Hulpe&page=2",
      "https://api.exemple.be/v1/clients?ville=La+Hulpe,page=2"
     ],
     "answer": 0,
     "explain": "Une URL ne peut pas contenir d'espace : urlencode le remplace par +. Construire l'URL à la main, c'est s'exposer à ce genre de bug."
    },
    {
     "id": "vtr07c",
     "lv": 7,
     "title": "Lire un code de statut",
     "quiz": true,
     "base": "Chaque réponse d'API a un code : 2xx = succès, 4xx = ta requête pose problème, 5xx = le serveur a un souci.",
     "q": "Ton script appelle l'API et reçoit 401. Que vérifies-tu en premier ?",
     "options": [
      "Le token : absent, expiré ou mal transmis",
      "L'URL : la ressource n'existe pas",
      "Le serveur : il est en panne"
     ],
     "answer": 0,
     "explain": "401 Unauthorized = authentification manquante ou invalide (RFC 9110). 404 = ressource introuvable, 5xx = erreur serveur. Et le token, on le lit dans une variable d'environnement, jamais écrit en dur dans le code."
    },
    {
     "id": "vtr08a",
     "lv": 8,
     "title": "Le CSV au point-virgule",
     "quiz": true,
     "base": "csv.reader découpe un CSV proprement (guillemets compris). delimiter=\";\" pour les fichiers belges et français.",
     "code": "import csv, io\ntexte = \"id;nom;montant\\n1;Ana;12,50\\n\"\nlignes = list(csv.reader(io.StringIO(texte), delimiter=\";\"))\nprint(lignes[1][2])",
     "lang": "python",
     "q": "Qu'affiche ce code ?",
     "options": [
      "12,50",
      "12.5",
      "Ana"
     ],
     "answer": 0,
     "explain": "Le lecteur CSV rend du TEXTE : 12,50 reste \"12,50\". En réglage belge, Excel enregistre ses CSV avec ; parce que la virgule sert aux décimales."
    },
    {
     "id": "vtr08b",
     "lv": 8,
     "title": "Le mojibake",
     "quiz": true,
     "base": "Un texte est stocké en octets. UTF-8 code é sur 2 octets. Si on relit ces octets avec le mauvais encodage, on obtient du charabia.",
     "code": "print(\"Liège\".encode(\"utf-8\").decode(\"cp1252\"))",
     "lang": "python",
     "q": "Qu'affiche ce code ?",
     "options": [
      "LiÃ¨ge",
      "Liège",
      "Li?ge"
     ],
     "answer": 0,
     "explain": "Les 2 octets du è lus en Windows-1252 donnent 2 caractères : Ã¨. Quand tu vois Ã dans une migration, pense « UTF-8 relu dans le mauvais encodage »."
    },
    {
     "id": "vtr08c",
     "lv": 8,
     "title": "Le BOM invisible",
     "quiz": true,
     "base": "Excel ajoute souvent un BOM (3 octets EF BB BF) au début d'un CSV UTF-8. L'encodage utf-8-sig le retire à la lecture.",
     "code": "brut = b\"\\xef\\xbb\\xbfid;nom\"\nprint(brut.decode(\"utf-8\").split(\";\")[0] == \"id\")\nprint(brut.decode(\"utf-8-sig\").split(\";\")[0] == \"id\")",
     "lang": "python",
     "q": "Qu'affiche ce code ?",
     "options": [
      "False\nTrue",
      "True\nTrue",
      "False\nFalse"
     ],
     "answer": 0,
     "explain": "Avec utf-8, la 1re colonne s'appelle en réalité \"\\ufeffid\" : elle s'affiche id mais ne vaut pas id. Le bug du « KeyError: 'id' » sur une colonne qui a l'air présente."
    },
    {
     "id": "vtr09a",
     "lv": 9,
     "title": "Le format ISO 8601",
     "quiz": true,
     "base": "ISO 8601 écrit les dates AAAA-MM-JJ. C'est le format qui se trie bien et que toutes les bases comprennent.",
     "code": "from datetime import date\nprint(date(2026, 12, 4).isoformat())",
     "lang": "python",
     "q": "Qu'affiche ce code ?",
     "options": [
      "2026-12-04",
      "04/12/2026",
      "2026-4-12"
     ],
     "answer": 0,
     "explain": "Année, mois, jour, toujours sur 4-2-2 chiffres. En migration, on convertit toutes les dates en ISO dès l'entrée."
    },
    {
     "id": "vtr09b",
     "lv": 9,
     "title": "Lire une date belge",
     "quiz": true,
     "base": "strptime lit un texte selon un modèle : %d jour, %m mois, %Y année sur 4 chiffres.",
     "code": "from datetime import datetime\nd = datetime.strptime(\"04/12/2026\", \"%d/%m/%Y\")\nprint(d.month)",
     "lang": "python",
     "q": "Qu'affiche ce code ?",
     "options": [
      "12",
      "4",
      "2026"
     ],
     "answer": 0,
     "explain": "Le modèle dit où est le mois : 12. Avec \"%m/%d/%Y\" (format américain), on aurait lu le 12 avril. Ce genre d'inversion passe inaperçu jusqu'au 13 du mois."
    },
    {
     "id": "vtr09c",
     "lv": 9,
     "title": "Heure belge et UTC",
     "quiz": true,
     "base": "Une heure sans fuseau est ambiguë. La Belgique est à UTC+1 en hiver et UTC+2 en été. astimezone convertit vers un autre fuseau.",
     "code": "from datetime import datetime, timezone\nfrom zoneinfo import ZoneInfo\nd = datetime(2026, 7, 1, 12, 0, tzinfo=ZoneInfo(\"Europe/Brussels\"))\nprint(d.astimezone(timezone.utc).isoformat())",
     "lang": "python",
     "q": "Qu'affiche ce code ?",
     "options": [
      "2026-07-01T10:00:00+00:00",
      "2026-07-01T11:00:00+00:00",
      "2026-07-01T12:00:00+02:00"
     ],
     "answer": 0,
     "explain": "En juillet, Bruxelles est à UTC+2 : midi chez toi = 10 h UTC. Stocker en UTC avec le fuseau explicite évite les trous et les doublons au changement d'heure."
    },
    {
     "id": "vtr10a",
     "lv": 10,
     "title": "Du SQL sur un fichier",
     "quiz": true,
     "base": "DuckDB exécute du SQL directement sur un fichier CSV, sans rien importer. Il devine seul le séparateur et les types.",
     "code": "SELECT ville, count(*) AS n FROM 'clients.csv' GROUP BY ville ORDER BY n DESC LIMIT 1",
     "lang": "sql",
     "q": "clients.csv : Ana et Chloé à Wavre, Bob à Gand, Dirk à Liège. Que renvoie cette requête ?",
     "options": [
      "Wavre | 2",
      "Gand | 1",
      "Wavre | 4"
     ],
     "answer": 0,
     "explain": "Ton SQL, tel quel, sur le fichier : DuckDB a détecté le ; tout seul. Un export de 5 millions de lignes s'analyse ainsi sur ton portable en quelques secondes."
    },
    {
     "id": "vtr10b",
     "lv": 10,
     "title": "La virgule décimale",
     "quiz": true,
     "base": "Par défaut, 12,50 est lu comme du texte. read_csv(..., decimal_separator = ',') le lit comme un nombre.",
     "code": "SELECT sum(montant) FROM read_csv('clients.csv', decimal_separator = ',')",
     "lang": "sql",
     "q": "Les montants du fichier : 12,50 ; 8,00 ; 30,00 ; 5,25. Que renvoie cette requête ?",
     "options": [
      "55.75",
      "55",
      "Une erreur : montant est du texte"
     ],
     "answer": 0,
     "explain": "12,50 + 8,00 + 30,00 + 5,25 = 55,75. Sans decimal_separator, montant serait VARCHAR et le sum échouerait : vérifie toujours les types détectés (DESCRIBE)."
    },
    {
     "id": "vtr10c",
     "lv": 10,
     "title": "Power Query rejoue les étapes",
     "quiz": true,
     "base": "Dans Power Query (Excel, Power BI), chaque transformation devient une « étape appliquée ». Actualiser rejoue toutes les étapes sur les nouvelles données.",
     "q": "Tu as nettoyé l'export de novembre dans Power Query. Celui de décembre arrive, même format. Que fais-tu ?",
     "options": [
      "Actualiser : Power Query rejoue toutes les étapes sur le nouveau fichier",
      "Refaire les étapes à la main sur le nouveau fichier",
      "Copier les formules du mois passé dans le nouveau fichier"
     ],
     "answer": 0,
     "explain": "Les étapes sont une recette enregistrée, comme un script. C'est ce qui rend un nettoyage reproductible et auditable, la même idée qu'un script Python ou une requête SQL."
    }
   ],
   "exam": {
    "kind": "quiz",
    "items": [
     {
      "code": "head -n 3 app.log | tail -n 1",
      "lang": "bash",
      "q": "app.log : start, db timeout, slow query, api 500, end. Qu'affiche le terminal ?",
      "options": [
       "2026-12-01 08:01:00 WARN slow query",
       "2026-12-01 08:00:01 INFO start\n2026-12-01 08:00:05 ERROR db timeout\n2026-12-01 08:01:00 WARN slow query",
       "2026-12-01 08:03:00 INFO end"
      ],
      "answer": 0
     },
     {
      "code": "grep -v INFO app.log | wc -l",
      "lang": "bash",
      "q": "app.log : 2 lignes INFO, 2 ERROR, 1 WARN. Qu'affiche le terminal ?",
      "options": [
       "3",
       "2",
       "5"
      ],
      "answer": 0
     },
     {
      "code": "echo \"id;nom\" > sortie.csv\necho \"1;Ana\" >> sortie.csv\nwc -l < sortie.csv",
      "lang": "bash",
      "q": "Qu'affiche le terminal ?",
      "options": [
       "2",
       "1",
       "0"
      ],
      "answer": 0
     },
     {
      "code": "git clone -q origine copie\ngit -C copie log --format=%s",
      "lang": "bash",
      "q": "Le dépôt origine contient deux commits, v1 puis v2. Qu'affiche le terminal ?",
      "options": [
       "v2\nv1",
       "v2",
       "Rien : il faut d'abord faire git init"
      ],
      "answer": 0
     },
     {
      "code": "import re\nprint(re.sub(r\"\\s+\", \" \", \"Rue   de la   Station\"))",
      "lang": "python",
      "q": "Qu'affiche ce code ?",
      "options": [
       "Rue de la Station",
       "Ruedela Station",
       "Rue   de la   Station"
      ],
      "answer": 0
     },
     {
      "code": "import re\nprint(re.findall(r\"[A-Z]{2}\\d{2}\", \"Comptes BE68 et NL91\"))",
      "lang": "python",
      "q": "Qu'affiche ce code ?",
      "options": [
       "['BE68', 'NL91']",
       "['BE', 'NL']",
       "BE68"
      ],
      "answer": 0
     },
     {
      "code": "import json\nprint(json.dumps({\"actif\": True, \"fin\": None}))",
      "lang": "python",
      "q": "Qu'affiche ce code ?",
      "options": [
       "{\"actif\": true, \"fin\": null}",
       "{'actif': True, 'fin': None}",
       "{\"actif\": \"True\", \"fin\": \"\"}"
      ],
      "answer": 0
     },
     {
      "q": "Ton script de pagination reçoit soudain 429. Que se passe-t-il ?",
      "options": [
       "Tu as envoyé trop de requêtes : attends avant de réessayer",
       "Ton token a expiré",
       "La ressource n'existe pas"
      ],
      "answer": 0
     },
     {
      "code": "print(len(\"€\".encode(\"utf-8\")))",
      "lang": "python",
      "q": "Qu'affiche ce code ?",
      "options": [
       "3",
       "1",
       "2"
      ],
      "answer": 0
     },
     {
      "code": "print(sorted([\"2026-12-04\", \"2025-01-31\", \"2026-02-10\"]))",
      "lang": "python",
      "q": "Qu'affiche ce code ?",
      "options": [
       "['2025-01-31', '2026-02-10', '2026-12-04']",
       "['2026-12-04', '2026-02-10', '2025-01-31']",
       "['2025-01-31', '2026-12-04', '2026-02-10']"
      ],
      "answer": 0
     },
     {
      "code": "from datetime import date\nprint((date(2026, 3, 1) - date(2026, 2, 1)).days)",
      "lang": "python",
      "q": "Qu'affiche ce code ?",
      "options": [
       "28",
       "29",
       "30"
      ],
      "answer": 0
     },
     {
      "code": "SELECT count(*) FROM 'clients.csv' WHERE ville = 'Wavre'",
      "lang": "sql",
      "q": "clients.csv : Ana et Chloé à Wavre, Bob à Gand, Dirk à Liège. Que renvoie cette requête ?",
      "options": [
       "2",
       "1",
       "4"
      ],
      "answer": 0
     }
    ],
    "pass": 10
   }
  },
  {
   "n": 2,
   "key": "vto2",
   "name": "Intermédiaire",
   "verb": "Compléter la commande",
   "kanji": "中",
   "color": "--ai",
   "levels": [
    "Les options des commandes",
    "Enchaîner avec |",
    "Rediriger et enchaîner",
    "Git au quotidien",
    "Branches et .gitignore",
    "Regex au travail",
    "JSON",
    "API REST",
    "CSV belge et dates",
    "DuckDB"
   ],
   "intro": "La commande ou le code a un trou ___ : tu choisis le morceau qui donne le résultat attendu. Les mauvaises options donnent autre chose ou une erreur, toutes vérifiées dans un vrai terminal. Examen final : 12 trous inédits, 10 bonnes réponses pour passer.",
   "lessons": [
    {
     "id": "vtc01a",
     "lv": 1,
     "title": "Compter les lignes d'un log",
     "quiz": true,
     "base": "wc -l compte les lignes, -w les mots, -c les octets.",
     "code": "wc ___ < app.log",
     "lang": "bash",
     "want": "5",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "-l",
      "-w",
      "-c"
     ],
     "answer": 0,
     "explain": "app.log a 5 lignes. -w compterait les mots, -c les octets : deux chiffres bien plus grands."
    },
    {
     "id": "vtc01b",
     "lv": 1,
     "title": "Ignorer la casse et compter",
     "quiz": true,
     "base": "grep -i ignore la casse, grep -c compte les lignes trouvées. On peut coller les options : -ic.",
     "code": "grep ___ error app.log",
     "lang": "bash",
     "want": "2",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "-ic",
      "-c",
      "-i"
     ],
     "answer": 0,
     "explain": "-c seul chercherait error en minuscules : 0. -i seul afficherait les lignes au lieu de les compter."
    },
    {
     "id": "vtc01c",
     "lv": 1,
     "title": "Sauter l'en-tête",
     "quiz": true,
     "base": "tail -n 2 garde les 2 dernières lignes. tail -n +2 commence à la ligne 2, donc saute l'en-tête.",
     "code": "tail -n ___ clients.csv",
     "lang": "bash",
     "want": "1;Ana;Wavre;12,50\n2;Bob;Gand;8,00\n3;Chloé;Wavre;30,00\n4;Dirk;Liège;5,25",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "+2",
      "2",
      "-1"
     ],
     "answer": 0,
     "explain": "Le + change tout : « à partir de la ligne 2 ». Sans lui, tu n'aurais que les 2 dernières lignes."
    },
    {
     "id": "vtc02a",
     "lv": 2,
     "title": "Brancher deux commandes",
     "quiz": true,
     "base": "Le pipe | branche la sortie d'une commande sur l'entrée de la suivante.",
     "code": "grep ERROR app.log ___ wc -l",
     "lang": "bash",
     "want": "2",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "|",
      ">",
      "&&"
     ],
     "answer": 0,
     "explain": "Avec >, la sortie partirait dans un fichier nommé wc. Avec &&, wc tournerait après grep, mais sans recevoir ses lignes."
    },
    {
     "id": "vtc02b",
     "lv": 2,
     "title": "Trouver les doublons",
     "quiz": true,
     "base": "uniq travaille sur des lignes triées. uniq -d n'affiche que les valeurs répétées, uniq -u que les valeurs uniques.",
     "code": "cut -d';' -f3 clients.csv | tail -n +2 | sort | uniq ___",
     "lang": "bash",
     "want": "Wavre",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "-d",
      "-u",
      "-i"
     ],
     "answer": 0,
     "explain": "C'est ton GROUP BY ville HAVING COUNT(*) > 1, en terminal. Sans le sort avant, uniq raterait les doublons non voisins."
    },
    {
     "id": "vtc02c",
     "lv": 2,
     "title": "Compter les distincts",
     "quiz": true,
     "base": "cut -f choisit le numéro de colonne. sort -u | wc -l compte les valeurs distinctes.",
     "code": "cut -d';' -f___ clients.csv | tail -n +2 | sort -u | wc -l",
     "lang": "bash",
     "want": "3",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "3",
      "2",
      "1"
     ],
     "answer": 0,
     "explain": "Colonne 3 = ville : Gand, Liège, Wavre. Les colonnes 1 et 2 (id, nom) donneraient 4. C'est COUNT(DISTINCT ville)."
    },
    {
     "id": "vtc03a",
     "lv": 3,
     "title": "Ajouter à la fin",
     "quiz": true,
     "base": "> crée ou écrase un fichier, >> ajoute à la fin sans effacer.",
     "code": "grep ERROR app.log > erreurs.txt\ngrep ERROR app.log ___ erreurs.txt\nwc -l < erreurs.txt",
     "lang": "bash",
     "want": "4",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      ">>",
      ">",
      "|"
     ],
     "answer": 0,
     "explain": "Deux fois 2 lignes ajoutées = 4. Avec >, le second grep écraserait le premier : 2."
    },
    {
     "id": "vtc03b",
     "lv": 3,
     "title": "Faire taire les erreurs",
     "quiz": true,
     "base": "Le terminal a deux sorties : la normale (1) et les erreurs (2). 2> /dev/null jette les messages d'erreur.",
     "code": "ls absent.csv ___ /dev/null\necho \"suite du script\"",
     "lang": "bash",
     "want": "suite du script",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "2>",
      ">",
      "|"
     ],
     "answer": 0,
     "explain": "Avec >, seule la sortie normale est jetée : le message « No such file » resterait affiché. Utile dans un script, mais ne cache jamais une erreur que tu dois traiter."
    },
    {
     "id": "vtc03c",
     "lv": 3,
     "title": "Continuer si ça marche",
     "quiz": true,
     "base": "a && b lance b seulement si a a réussi. a || b lance b seulement si a a échoué.",
     "code": "test -f clients.csv ___ echo \"fichier reçu\"",
     "lang": "bash",
     "want": "fichier reçu",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "&&",
      "||",
      ">"
     ],
     "answer": 0,
     "explain": "Le fichier existe, test réussit, donc && lance l'echo. Avec ||, rien ne s'afficherait. Parfait pour « charger seulement si le fichier est arrivé »."
    },
    {
     "id": "vtc04a",
     "lv": 4,
     "title": "Préparer un fichier",
     "quiz": true,
     "base": "git add place un fichier dans le prochain commit.",
     "code": "git ___ rapport.sql\ngit status --short",
     "lang": "bash",
     "want": "A  rapport.sql",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "add",
      "commit",
      "init"
     ],
     "answer": 0,
     "explain": "git commit sans message ouvrirait un éditeur et échouerait ici, git init créerait un nouveau dépôt. On prépare d'abord, on enregistre ensuite."
    },
    {
     "id": "vtc04b",
     "lv": 4,
     "title": "Le message du commit",
     "quiz": true,
     "base": "git commit -m \"message\" enregistre ce qui a été préparé, avec son message.",
     "code": "git commit -q ___ \"Ajoute le rapport\"\ngit log --format=%s",
     "lang": "bash",
     "want": "Ajoute le rapport",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "-m",
      "-a",
      "--amend"
     ],
     "answer": 0,
     "explain": "-m introduit le message. Sans lui, Git cherche un éditeur. --amend modifierait le commit précédent, qui n'existe pas encore."
    },
    {
     "id": "vtc04c",
     "lv": 4,
     "title": "Le dernier commit seulement",
     "quiz": true,
     "base": "git log -n 1 limite l'historique au commit le plus récent.",
     "code": "git log --format=%s ___ 1",
     "lang": "bash",
     "want": "Corrige le filtre",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "-n",
      "-m",
      "-c"
     ],
     "answer": 0,
     "explain": "-n 1 = les n derniers commits, ici 1. Pratique pour vérifier ce qui vient d'être enregistré."
    },
    {
     "id": "vtc05a",
     "lv": 5,
     "title": "Créer et rejoindre une branche",
     "quiz": true,
     "base": "git switch -c nom crée la branche et s'y place.",
     "code": "git ___ -q -c fix-dates\ngit branch --show-current",
     "lang": "bash",
     "want": "fix-dates",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "switch",
      "branch",
      "checkout"
     ],
     "answer": 0,
     "explain": "git branch -c copierait la branche courante sans s'y placer, git checkout attend -b. switch est la commande moderne pour changer de branche."
    },
    {
     "id": "vtc05b",
     "lv": 5,
     "title": "Fusionner une branche",
     "quiz": true,
     "base": "git merge nom ramène le travail de la branche nom dans la branche courante.",
     "code": "git switch -q main\ngit ___ -q fix-dates\nls",
     "lang": "bash",
     "want": "a.txt\nb.txt",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "merge",
      "log",
      "status"
     ],
     "answer": 0,
     "explain": "Après la fusion, main contient le fichier b.txt créé sur fix-dates. Sur GitHub, une pull request fait exactement ça, après relecture."
    },
    {
     "id": "vtc05c",
     "lv": 5,
     "title": "Ignorer tous les CSV",
     "quiz": true,
     "base": "Dans .gitignore, *.csv ignore tous les fichiers qui finissent par .csv.",
     "code": "echo ___ > .gitignore\necho \".env\" >> .gitignore\ngit status --short",
     "lang": "bash",
     "want": "?? .gitignore\n?? script.py",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "'*.csv'",
      "'data.csv'",
      "'csv'"
     ],
     "answer": 0,
     "explain": "data.csv seul laisserait passer export.csv. csv sans joker ne vise qu'un fichier nommé exactement csv. Les données clients ne vont jamais dans Git."
    },
    {
     "id": "vtc06a",
     "lv": 6,
     "title": "Un code postal belge",
     "quiz": true,
     "base": "[1-9] = un chiffre de 1 à 9. Un code postal belge fait 4 chiffres et ne commence jamais par 0.",
     "code": "import re\nprint([bool(re.fullmatch(r\"___\", s)) for s in [\"1300\", \"0123\", \"13000\", \"B-1300\"]])",
     "lang": "python",
     "want": "[True, False, False, False]",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "[1-9]\\d{3}",
      "\\d{4}",
      "\\d+"
     ],
     "answer": 0,
     "explain": "\\d{4} accepterait 0123, \\d+ accepterait 13000. Une règle de qualité doit refuser tout ce qui est faux, pas seulement accepter ce qui est juste."
    },
    {
     "id": "vtc06b",
     "lv": 6,
     "title": "Un groupe nommé",
     "quiz": true,
     "base": "(?P<nom>...) donne un nom à une capture. On la lit avec .group(\"nom\").",
     "code": "import re\nm = re.search(r\"(?P<annee>\\d{4})-(?P<mois>\\d{2})\", \"export_2026-12.csv\")\nprint(m.group(___))",
     "lang": "python",
     "want": "12",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "\"mois\"",
      "\"annee\"",
      "1"
     ],
     "answer": 0,
     "explain": "Un nom est plus lisible qu'un numéro : group(1) donnerait l'année. Le code se relit mieux dans 6 mois."
    },
    {
     "id": "vtc06c",
     "lv": 6,
     "title": "Nettoyer un IBAN",
     "quiz": true,
     "base": "re.sub(motif, remplacement, texte) remplace tout ce qui correspond. [\\s-] = un espace OU un tiret.",
     "code": "import re\nprint(re.sub(r\"___\", \"\", \"BE68 5390-0754 7034\"))",
     "lang": "python",
     "want": "BE68539007547034",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "[\\s-]",
      "\\s",
      "-"
     ],
     "answer": 0,
     "explain": "Il faut enlever les deux sortes de séparateurs. \\s seul laisserait le tiret, - seul laisserait les espaces."
    },
    {
     "id": "vtc07a",
     "lv": 7,
     "title": "Du texte au dictionnaire",
     "quiz": true,
     "base": "json.loads lit un TEXTE JSON. json.dumps fait l'inverse : il fabrique un texte.",
     "code": "import json\ntexte = '[{\"id\": 7, \"ville\": \"Wavre\"}]'\ndata = json.___(texte)\nprint(data[0][\"ville\"])",
     "lang": "python",
     "want": "Wavre",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "loads",
      "dumps",
      "load"
     ],
     "answer": 0,
     "explain": "loads = load string. load (sans s) attend un fichier ouvert, dumps ferait un texte d'un texte."
    },
    {
     "id": "vtc07b",
     "lv": 7,
     "title": "Un JSON lisible",
     "quiz": true,
     "base": "indent=2 met chaque élément sur sa ligne avec 2 espaces de retrait.",
     "code": "import json\nprint(json.dumps({\"id\": 7, \"ok\": True}, ___=2))",
     "lang": "python",
     "want": "{\n  \"id\": 7,\n  \"ok\": true\n}",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "indent",
      "sort_keys",
      "separators"
     ],
     "answer": 0,
     "explain": "sort_keys=2 trierait les clés mais garderait une seule ligne. Un JSON indenté se relit et se compare facilement dans Git."
    },
    {
     "id": "vtc07c",
     "lv": 7,
     "title": "Garder les accents",
     "quiz": true,
     "base": "Par défaut, json.dumps écrit é sous la forme \\u00e9. ensure_ascii=False garde les vrais caractères.",
     "code": "import json\nprint(json.dumps({\"ville\": \"Liège\"}, ensure_ascii=___))",
     "lang": "python",
     "want": "{\"ville\": \"Liège\"}",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "False",
      "True",
      "1"
     ],
     "answer": 0,
     "explain": "Avec True, tu lirais \"Li\\u00e8ge\" : correct pour une machine, illisible pour un humain."
    },
    {
     "id": "vtc08a",
     "lv": 8,
     "title": "Construire l'URL",
     "quiz": true,
     "base": "urllib.parse.urlencode transforme un dictionnaire en paramètres d'URL.",
     "code": "from urllib.parse import ___\nprint(\"https://api.exemple.be/v1/clients?\" + ___({\"ville\": \"Wavre\", \"page\": 2}))",
     "lang": "python",
     "want": "https://api.exemple.be/v1/clients?ville=Wavre&page=2",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "urlencode",
      "quote",
      "urlparse"
     ],
     "answer": 0,
     "explain": "quote encode un seul texte, urlparse découpe une URL existante. urlencode fabrique la partie après le ?."
    },
    {
     "id": "vtc08b",
     "lv": 8,
     "title": "Le token hors du code",
     "quiz": true,
     "base": "Un token ne s'écrit JAMAIS dans le code (il finirait sur GitHub). On le lit dans une variable d'environnement avec os.environ.",
     "code": "import os\ntoken = os.environ.get(___)\nprint(\"token présent\" if token else \"token absent\")",
     "lang": "python",
     "want": "token présent",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "\"API_TOKEN\"",
      "API_TOKEN",
      "\"test-123\""
     ],
     "answer": 0,
     "explain": "On donne le NOM de la variable, entre guillemets. Sans guillemets, Python cherche une variable du code (NameError). Avec la valeur du token, il ne trouve rien, et en plus tu l'as écrite en dur."
    },
    {
     "id": "vtc08c",
     "lv": 8,
     "title": "Paginer jusqu'au bout",
     "quiz": true,
     "base": "Une API renvoie les données par pages. On demande la page suivante tant que la réponse n'est pas vide.",
     "code": "pages = {1: [\"a\", \"b\"], 2: [\"c\"], 3: []}\ntout, page = [], 1\nwhile True:\n    lot = pages.get(page, [])\n    if ___:\n        break\n    tout += lot\n    page += 1\nprint(tout)",
     "lang": "python",
     "want": "['a', 'b', 'c']",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "not lot",
      "lot",
      "page > 1"
     ],
     "answer": 0,
     "explain": "On s'arrête quand la page est vide. Avec page > 1, tu perdrais la page 2 : le grand classique des chargements incomplets."
    },
    {
     "id": "vtc09a",
     "lv": 9,
     "title": "Retirer le BOM",
     "quiz": true,
     "base": "utf-8-sig lit l'UTF-8 et retire le BOM d'Excel s'il existe.",
     "code": "brut = b\"\\xef\\xbb\\xbfid;nom\\n1;Ana\"\nentetes = brut.decode(\"___\").splitlines()[0].split(\";\")\nprint(entetes[0] == \"id\")",
     "lang": "python",
     "want": "True",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "utf-8-sig",
      "utf-8",
      "ascii"
     ],
     "answer": 0,
     "explain": "utf-8 garderait le caractère invisible \\ufeff devant id, ascii planterait sur les octets du BOM."
    },
    {
     "id": "vtc09b",
     "lv": 9,
     "title": "La virgule décimale",
     "quiz": true,
     "base": "float() n'accepte que le point. On remplace la virgule avant de convertir.",
     "code": "print(float(\"12,50\".replace(___)))",
     "lang": "python",
     "want": "12.5",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "\",\", \".\"",
      "\".\", \",\"",
      "\",\", \"\""
     ],
     "answer": 0,
     "explain": "Remplacer la virgule par rien donnerait 1250.0 : un montant multiplié par 100, sans aucune erreur. Le pire genre de bug."
    },
    {
     "id": "vtc09c",
     "lv": 9,
     "title": "Le bon modèle de date",
     "quiz": true,
     "base": "%d jour, %m mois, %Y année sur 4 chiffres, %y sur 2.",
     "code": "from datetime import datetime\nprint(datetime.strptime(\"04/12/2026\", \"___\").date().isoformat())",
     "lang": "python",
     "want": "2026-12-04",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "%d/%m/%Y",
      "%m/%d/%Y",
      "%d/%m/%y"
     ],
     "answer": 0,
     "explain": "%m/%d/%Y donnerait le 12 avril, sans erreur. %y attend 2 chiffres et refuserait 2026."
    },
    {
     "id": "vtc10a",
     "lv": 10,
     "title": "Guillemets en SQL",
     "quiz": true,
     "base": "En SQL, 'texte' entre apostrophes est une valeur, \"nom\" entre guillemets est un nom de colonne. DuckDB suit la norme.",
     "code": "SELECT count(*) FROM 'clients.csv' WHERE ville = ___",
     "lang": "sql",
     "want": "2",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "'Wavre'",
      "\"Wavre\"",
      "Wavre"
     ],
     "answer": 0,
     "explain": "Avec \"Wavre\" ou Wavre, DuckDB cherche une COLONNE nommée Wavre et échoue. Tu le sais déjà en SQL, c'est pareil sur un fichier."
    },
    {
     "id": "vtc10b",
     "lv": 10,
     "title": "Lire des montants belges",
     "quiz": true,
     "base": "read_csv accepte des options : delim pour le séparateur, decimal_separator pour la virgule décimale.",
     "code": "SELECT sum(montant) FROM read_csv('clients.csv', delim = ';', ___ = ',')",
     "lang": "sql",
     "want": "55.75",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "decimal_separator",
      "sep",
      "quote"
     ],
     "answer": 0,
     "explain": "Sans la bonne option, montant reste du texte et sum échoue. Toujours un DESCRIBE avant de sommer."
    },
    {
     "id": "vtc10c",
     "lv": 10,
     "title": "Exporter en Parquet",
     "quiz": true,
     "base": "COPY (requête) TO 'fichier' (FORMAT parquet) écrit un fichier Parquet : colonnes typées, compressé, lu en un clin d'œil.",
     "code": "import duckdb\nduckdb.sql(\"COPY (SELECT * FROM 'clients.csv' WHERE ville = 'Wavre') TO 'wavre.parquet' (FORMAT ___)\")\nprint(duckdb.sql(\"SELECT count(*) FROM read_parquet('wavre.parquet')\").fetchall()[0][0])",
     "lang": "python",
     "want": "2",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "parquet",
      "csv",
      "json"
     ],
     "answer": 0,
     "explain": "Avec csv, le fichier aurait l'extension .parquet mais contiendrait du texte : read_parquet le refuse. Parquet garde les types, CSV non."
    }
   ],
   "exam": {
    "kind": "quiz",
    "items": [
     {
      "code": "grep ___ INFO app.log | wc -l",
      "lang": "bash",
      "want": "3",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "-v",
       "-c",
       "-i"
      ],
      "answer": 0
     },
     {
      "code": "cut -d';' -f2 clients.csv | ___ -n 2",
      "lang": "bash",
      "want": "nom\nAna",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "head",
       "tail",
       "wc"
      ],
      "answer": 0
     },
     {
      "code": "git ___ --short",
      "lang": "bash",
      "want": "?? rapport.sql",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "status",
       "log",
       "diff"
      ],
      "answer": 0
     },
     {
      "code": "echo \"___\" > .gitignore\ngit status --short --untracked-files=all",
      "lang": "bash",
      "want": "?? .gitignore\n?? script.py",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "logs/",
       "*.txt",
       "/app.log"
      ],
      "answer": 0
     },
     {
      "code": "import re\nprint(re.findall(r\"ERROR ___\", \"ERROR db; ERROR api; WARN x\"))",
      "lang": "python",
      "want": "['db', 'api']",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "(\\w+)",
       "\\w+",
       "(\\w)"
      ],
      "answer": 0
     },
     {
      "code": "import json\nd = json.loads('{\"client\": {\"nom\": \"Ana\"}}')\nprint(d[\"client\"]___)",
      "lang": "python",
      "want": "Ana",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "[\"nom\"]",
       ".nom",
       "[\"Nom\"]"
      ],
      "answer": 0
     },
     {
      "code": "from urllib.parse import urlparse, parse_qs\nu = \"https://api.exemple.be/v1/polices?page=3&taille=50\"\nprint(parse_qs(urlparse(u).___)[\"page\"])",
      "lang": "python",
      "want": "['3']",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "query",
       "path",
       "netloc"
      ],
      "answer": 0
     },
     {
      "code": "codes = [200, 201, 300, 404, 500]\nprint([c for c in codes if 200 <= c ___ 300])",
      "lang": "python",
      "want": "[200, 201]",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "<",
       "<=",
       ">"
      ],
      "answer": 0
     },
     {
      "code": "import csv, io\nt = \"id;ville\\n1;Wavre\"\nprint(next(csv.DictReader(io.StringIO(t), delimiter=___))[\"ville\"])",
      "lang": "python",
      "want": "Wavre",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "\";\"",
       "\",\"",
       "\"\\t\""
      ],
      "answer": 0
     },
     {
      "code": "from datetime import date\nprint(date.fromisoformat(\"2026-12-04\").___())",
      "lang": "python",
      "want": "5",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "isoweekday",
       "weekday",
       "day"
      ],
      "answer": 0
     },
     {
      "code": "SELECT ville, count(*) AS n FROM 'clients.csv' GROUP BY ___ ORDER BY n DESC LIMIT 1",
      "lang": "sql",
      "want": "Wavre | 2",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "ville",
       "n",
       "montant"
      ],
      "answer": 0
     },
     {
      "code": "SELECT count(___ ville) FROM 'clients.csv'",
      "lang": "sql",
      "want": "3",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "DISTINCT",
       "ALL",
       "UNIQUE"
      ],
      "answer": 0
     }
    ],
    "pass": 10
   }
  },
  {
   "n": 3,
   "key": "vto3",
   "name": "Master",
   "verb": "Construire ses outils",
   "kanji": "上",
   "color": "--accent",
   "levels": [
    "Valider avec une regex",
    "Identifiants belges",
    "Lire un CSV belge",
    "Dates",
    "URL et authentification",
    "Paginer une API",
    "JSON imbriqué",
    "Git par le code",
    "Lire des logs",
    "Pipeline de qualité"
   ],
   "runner": "py",
   "intro": "C'est toi qui écris, en Python sans librairie externe : valider un IBAN ou un numéro national, lire un CSV belge, paginer une API, aplatir un JSON, écrire un .gitignore, analyser un log. Chaque exercice est vérifié par des tests. Examen final : 3 scripts de travail, sans indice.",
   "lessons": [
    {
     "id": "vtw01a",
     "lv": 1,
     "title": "Code postal belge",
     "base": "re.fullmatch(motif, s) renvoie un résultat si TOUT s correspond, sinon None. bool() le transforme en True/False.",
     "task": "Écris cp_ok(s) : True si s est un code postal belge (4 chiffres, le premier entre 1 et 9), sinon False.",
     "starter": "import re\n\ndef cp_ok(s):\n    # à toi\n    pass\n",
     "tests": "assert cp_ok('1300') is True\nassert cp_ok('9999') is True\nassert cp_ok('0999') is False\nassert cp_ok('13000') is False\nassert cp_ok('B-1300') is False\nassert cp_ok('') is False",
     "hint": "return bool(re.fullmatch(r\"[1-9]\\d{3}\", s))"
    },
    {
     "id": "vtw01b",
     "lv": 1,
     "title": "Format d'email",
     "base": "[^@\\s]+ = un ou plusieurs caractères qui ne sont ni @ ni espace. \\. = un vrai point. [A-Za-z]{2,} = au moins 2 lettres.",
     "task": "Écris email_ok(s) : True si s a la forme quelquechose@domaine.extension (pas d'espace, un seul @, extension d'au moins 2 lettres).",
     "starter": "import re\n\ndef email_ok(s):\n    # à toi\n    pass\n",
     "tests": "assert email_ok('ana@mail.be') is True\nassert email_ok('ana.lima@assur.example.com') is True\nassert email_ok('ana@mail') is False\nassert email_ok('a@b@c.be') is False\nassert email_ok('ana @mail.be') is False\nassert email_ok('ana@mail.b') is False",
     "hint": "bool(re.fullmatch(r\"[^@\\s]+@[^@\\s]+\\.[A-Za-z]{2,}\", s))"
    },
    {
     "id": "vtw01c",
     "lv": 1,
     "title": "Extraire des numéros de police",
     "base": "re.findall renvoie toutes les correspondances. \\b marque une frontière de mot : le motif ne colle pas à d'autres chiffres.",
     "task": "Écris polices(texte) qui renvoie la liste des numéros au format POL- suivi d'exactement 6 chiffres, dans l'ordre.",
     "starter": "import re\n\ndef polices(texte):\n    # à toi\n    pass\n",
     "tests": "assert polices('Voir POL-123456 et POL-000042, pas POL-1234567 ni POL-12.') == ['POL-123456', 'POL-000042']\nassert polices('rien') == []",
     "hint": "re.findall(r\"\\bPOL-\\d{6}\\b\", texte)"
    },
    {
     "id": "vtw02a",
     "lv": 2,
     "title": "Format d'IBAN belge",
     "base": "Un IBAN belge = BE + 14 chiffres. On le nettoie d'abord : sans espaces, en majuscules.",
     "task": "Écris iban_be_format(s) : True si s, une fois les espaces retirés et passé en majuscules, vaut BE suivi de 14 chiffres.",
     "starter": "import re\n\ndef iban_be_format(s):\n    # à toi\n    pass\n",
     "tests": "assert iban_be_format('BE68 5390 0754 7034') is True\nassert iban_be_format('be68539007547034') is True\nassert iban_be_format('BE6853900754703') is False\nassert iban_be_format('NL91ABNA0417164300') is False",
     "hint": "s = s.replace(' ', '').upper(), puis re.fullmatch(r\"BE\\d{14}\", s)"
    },
    {
     "id": "vtw02b",
     "lv": 2,
     "title": "Clé de contrôle d'un IBAN",
     "base": "Contrôle IBAN (ISO 13616) : on déplace les 4 premiers caractères à la fin, on remplace chaque lettre par un nombre (A=10, B=11, ... Z=35, soit int(c, 36)), et le grand nombre obtenu modulo 97 doit valoir 1.",
     "task": "Écris iban_ok(s) : True si l'IBAN (espaces retirés, majuscules) passe le contrôle modulo 97, sinon False. Refuse aussi tout ce qui n'est pas lettres et chiffres.",
     "starter": "def iban_ok(s):\n    # à toi\n    pass\n",
     "tests": "assert iban_ok('BE68 5390 0754 7034') is True\nassert iban_ok('BE68 5390 0754 7035') is False\nassert iban_ok('NL91 ABNA 0417 1643 00') is True\nassert iban_ok('BE68-5390') is False",
     "hint": "r = s[4:] + s[:4], puis ''.join(str(int(c, 36)) for c in r) et int(...) % 97 == 1"
    },
    {
     "id": "vtw02c",
     "lv": 2,
     "title": "Numéro de registre national",
     "base": "Le numéro national belge a 11 chiffres : AAMMJJ, 3 chiffres d'ordre, 2 chiffres de contrôle = 97 moins (les 9 premiers chiffres modulo 97). Pour une naissance à partir de 2000, on calcule sur 2 suivi des 9 chiffres.",
     "task": "Écris rn_ok(s) : garde seulement les chiffres de s, vérifie qu'il y en a 11, puis que le contrôle correspond (règle d'avant 2000 OU d'après 2000).",
     "starter": "def rn_ok(s):\n    # à toi\n    pass\n",
     "tests": "assert rn_ok('85.07.14-123.30') is True\nassert rn_ok('85071412331') is False\nassert rn_ok('05.03.12-045.41') is True\nassert rn_ok('8507141233') is False\nassert rn_ok('') is False",
     "hint": "d = ''.join(c for c in s if c.isdigit()) ; base = int(d[:9]) ; cc = int(d[9:]) ; compare cc à 97 - base % 97 et à 97 - int('2' + d[:9]) % 97"
    },
    {
     "id": "vtw03a",
     "lv": 3,
     "title": "Un montant à la belge",
     "base": "En Belgique, 1.234,56 = mille deux cent trente-quatre virgule cinquante-six : le point sépare les milliers, la virgule les décimales.",
     "task": "Écris montant_be(s) qui convertit un montant belge en float : enlève les espaces autour et les points des milliers, remplace la virgule par un point.",
     "starter": "def montant_be(s):\n    # à toi\n    pass\n",
     "tests": "assert montant_be('1.234,56') == 1234.56\nassert montant_be('12,5') == 12.5\nassert montant_be(' 8 ') == 8.0\nassert montant_be('1.000.000,00') == 1000000.0",
     "hint": "float(s.strip().replace('.', '').replace(',', '.')) : l'ordre des replace compte"
    },
    {
     "id": "vtw03b",
     "lv": 3,
     "title": "Lire un export Excel belge",
     "base": "csv.DictReader(io.StringIO(texte), delimiter=\";\") donne une ligne = un dictionnaire. texte.lstrip(\"\\ufeff\") retire le BOM d'Excel.",
     "task": "Écris lire_csv_be(texte) qui renvoie la liste des lignes (dictionnaires), avec la colonne montant convertie en float (virgule décimale). Le texte peut commencer par un BOM.",
     "starter": "import csv, io\n\ndef lire_csv_be(texte):\n    # à toi\n    pass\n",
     "tests": "t = '\\ufeffid;ville;montant\\n1;Wavre;12,50\\n2;Gand;8\\n'\nr = lire_csv_be(t)\nassert r == [{'id': '1', 'ville': 'Wavre', 'montant': 12.5}, {'id': '2', 'ville': 'Gand', 'montant': 8.0}]",
     "hint": "Parcours csv.DictReader(io.StringIO(texte.lstrip('\\ufeff')), delimiter=';') et fais row['montant'] = float(row['montant'].replace(',', '.'))"
    },
    {
     "id": "vtw03c",
     "lv": 3,
     "title": "Total par ville",
     "base": "Lis avec DictReader, puis cumule dans un dictionnaire : d[v] = d.get(v, 0) + montant. round(x, 2) évite les 0.30000000000000004.",
     "task": "Écris total_par_ville(texte) : pour un CSV belge (; et virgule décimale, colonnes ville et montant), renvoie un dictionnaire ville → total arrondi à 2 décimales.",
     "starter": "import csv, io\n\ndef total_par_ville(texte):\n    # à toi\n    pass\n",
     "tests": "t = 'id;ville;montant\\n1;Wavre;0,10\\n2;Gand;8\\n3;Wavre;0,20\\n'\nassert total_par_ville(t) == {'Wavre': 0.3, 'Gand': 8.0}",
     "hint": "Cumule puis renvoie {k: round(v, 2) for k, v in d.items()}"
    },
    {
     "id": "vtw04a",
     "lv": 4,
     "title": "Date belge vers ISO",
     "base": "datetime.strptime(s, \"%d/%m/%Y\") lit la date, .date().isoformat() l'écrit en AAAA-MM-JJ.",
     "task": "Écris date_iso(s) qui convertit \"04/12/2026\" en \"2026-12-04\" (le jour peut avoir 1 ou 2 chiffres).",
     "starter": "from datetime import datetime\n\ndef date_iso(s):\n    # à toi\n    pass\n",
     "tests": "assert date_iso('04/12/2026') == '2026-12-04'\nassert date_iso('4/1/2027') == '2027-01-04'",
     "hint": "return datetime.strptime(s, '%d/%m/%Y').date().isoformat()"
    },
    {
     "id": "vtw04b",
     "lv": 4,
     "title": "Dates en vrac",
     "base": "On essaie plusieurs modèles l'un après l'autre : le premier qui ne lève pas ValueError gagne.",
     "task": "Écris date_multi(s) qui accepte JJ/MM/AAAA, JJ-MM-AAAA, JJ.MM.AAAA et AAAA-MM-JJ (espaces autour tolérés) et renvoie la date ISO, ou None si rien ne marche (ex. 31/02/2026).",
     "starter": "from datetime import datetime\n\ndef date_multi(s):\n    # à toi\n    pass\n",
     "tests": "assert date_multi('04/12/2026') == '2026-12-04'\nassert date_multi('04-12-2026') == '2026-12-04'\nassert date_multi(' 04.12.2026 ') == '2026-12-04'\nassert date_multi('2026-12-04') == '2026-12-04'\nassert date_multi('31/02/2026') is None\nassert date_multi('demain') is None",
     "hint": "for fmt in ('%d/%m/%Y', '%d-%m-%Y', '%d.%m.%Y', '%Y-%m-%d'): try: return datetime.strptime(s.strip(), fmt).date().isoformat() except ValueError: pass"
    },
    {
     "id": "vtw04c",
     "lv": 4,
     "title": "Jours entre deux dates",
     "base": "date.fromisoformat lit une date ISO. La différence de deux dates donne un timedelta, et .days le nombre de jours.",
     "task": "Écris jours_entre(debut, fin) (deux dates ISO) qui renvoie le nombre de jours de debut à fin (négatif si fin est avant).",
     "starter": "from datetime import date\n\ndef jours_entre(debut, fin):\n    # à toi\n    pass\n",
     "tests": "assert jours_entre('2026-02-01', '2026-03-01') == 28\nassert jours_entre('2028-02-01', '2028-03-01') == 29\nassert jours_entre('2026-12-31', '2026-12-01') == -30",
     "hint": "(date.fromisoformat(fin) - date.fromisoformat(debut)).days"
    },
    {
     "id": "vtw05a",
     "lv": 5,
     "title": "Une URL d'API propre",
     "base": "urlencode(dict) fabrique la partie après le ?. On retire d'abord les paramètres à None.",
     "task": "Écris url_api(base, params) : ajoute à base un ? et les paramètres encodés, en ignorant ceux qui valent None. Sans paramètre restant, renvoie base telle quelle.",
     "starter": "from urllib.parse import urlencode\n\ndef url_api(base, params):\n    # à toi\n    pass\n",
     "tests": "b = 'https://api.exemple.be/v1/clients'\nassert url_api(b, {'ville': 'La Hulpe', 'page': 2, 'tri': None}) == b + '?ville=La+Hulpe&page=2'\nassert url_api(b, {'tri': None}) == b\nassert url_api(b, {}) == b",
     "hint": "p = {k: v for k, v in params.items() if v is not None} ; return base + '?' + urlencode(p) if p else base"
    },
    {
     "id": "vtw05b",
     "lv": 5,
     "title": "Les en-têtes d'authentification",
     "base": "Le token vient de l'environnement (ici un dictionnaire env, comme os.environ). Il s'envoie dans l'en-tête Authorization: Bearer <token>. Pas de token = on s'arrête net avec un message clair.",
     "task": "Écris auth_headers(env) : lit env[\"API_TOKEN\"] ; s'il manque ou est vide, lève ValueError ; sinon renvoie {\"Authorization\": \"Bearer \" + token, \"Accept\": \"application/json\"}. Aucun token écrit dans ton code.",
     "starter": "def auth_headers(env):\n    # à toi : jamais de token écrit en dur ici\n    pass\n",
     "tests": "assert auth_headers({'API_TOKEN': 'abc'}) == {'Authorization': 'Bearer abc', 'Accept': 'application/json'}\nfor e in ({}, {'API_TOKEN': ''}):\n    try:\n        auth_headers(e)\n        raise AssertionError('il fallait lever ValueError')\n    except ValueError:\n        pass",
     "hint": "token = env.get('API_TOKEN') ; if not token: raise ValueError('API_TOKEN manquant')"
    },
    {
     "id": "vtw05c",
     "lv": 5,
     "title": "Lire les paramètres d'une URL",
     "base": "urlparse(url).query donne le texte après le ?. parse_qs le transforme en dictionnaire de LISTES (une clé peut apparaître plusieurs fois).",
     "task": "Écris params(url) qui renvoie un dictionnaire paramètre → première valeur (texte décodé).",
     "starter": "from urllib.parse import urlparse, parse_qs\n\ndef params(url):\n    # à toi\n    pass\n",
     "tests": "assert params('https://api.exemple.be/v1/clients?ville=La+Hulpe&page=2') == {'ville': 'La Hulpe', 'page': '2'}\nassert params('https://api.exemple.be/v1/clients') == {}",
     "hint": "{k: v[0] for k, v in parse_qs(urlparse(url).query).items()}"
    },
    {
     "id": "vtw06a",
     "lv": 6,
     "title": "Pagination par page suivante",
     "base": "Beaucoup d'API renvoient {\"items\": [...], \"next\": numéro de la page suivante ou None}. On boucle tant que next n'est pas None.",
     "task": "Écris tout_recuperer(fetch) : appelle fetch(1), puis fetch(next) tant que next n'est pas None, et renvoie tous les items dans l'ordre.",
     "starter": "def tout_recuperer(fetch):\n    # à toi\n    pass\n",
     "tests": "P = {1: {'items': [1, 2], 'next': 2}, 2: {'items': [3], 'next': 3}, 3: {'items': [], 'next': None}}\nappels = []\ndef fetch(p):\n    appels.append(p)\n    return P[p]\nassert tout_recuperer(fetch) == [1, 2, 3]\nassert appels == [1, 2, 3]",
     "hint": "page = 1 ; while page is not None: r = fetch(page) ; out += r['items'] ; page = r['next']"
    },
    {
     "id": "vtw06b",
     "lv": 6,
     "title": "Pagination offset / limit",
     "base": "Autre style : fetch(offset, limit) renvoie au plus limit éléments à partir de offset. Une page incomplète = c'était la dernière.",
     "task": "Écris tout_offset(fetch, limit) : demande les lots à offset 0, limit, 2 × limit... et s'arrête dès qu'un lot contient moins de limit éléments. Renvoie tout.",
     "starter": "def tout_offset(fetch, limit):\n    # à toi\n    pass\n",
     "tests": "DATA = list(range(10))\nappels = []\ndef fetch(o, l):\n    appels.append(o)\n    return DATA[o:o + l]\nassert tout_offset(fetch, 4) == DATA\nassert appels == [0, 4, 8]\nappels.clear()\nassert tout_offset(fetch, 5) == DATA\nassert appels == [0, 5, 10]",
     "hint": "offset = 0 ; boucle : lot = fetch(offset, limit) ; out += lot ; si len(lot) < limit : stop ; offset += limit"
    },
    {
     "id": "vtw06c",
     "lv": 6,
     "title": "Réessayer poliment",
     "base": "429 (trop de requêtes) et 5xx sont souvent passagers : on réessaie. 4xx (sauf 429) = ta requête est fausse : réessayer ne sert à rien.",
     "task": "Écris appel_sur(fetch, essais=3) : fetch() renvoie {\"status\": code, \"data\": ...}. Si 200, renvoie data. Si 429 ou >= 500, réessaie, au plus essais appels au total. Sinon, ou si les essais sont épuisés, lève RuntimeError.",
     "starter": "def appel_sur(fetch, essais=3):\n    # à toi\n    pass\n",
     "tests": "def suite(*codes):\n    it = iter(codes)\n    n = [0]\n    def f():\n        n[0] += 1\n        c = next(it)\n        return {'status': c, 'data': 'ok' if c == 200 else None}\n    return f, n\nf, n = suite(429, 503, 200)\nassert appel_sur(f) == 'ok' and n[0] == 3\nfor codes in ((401,), (500, 500, 500)):\n    f, n = suite(*codes)\n    try:\n        appel_sur(f)\n        raise AssertionError('il fallait lever RuntimeError')\n    except RuntimeError:\n        pass\n    assert n[0] == len(codes)",
     "hint": "for _ in range(essais): r = fetch() ; si 200 : return ; si 429 ou >= 500 : continue ; sinon raise. Après la boucle : raise."
    },
    {
     "id": "vtw07a",
     "lv": 7,
     "title": "Aplatir un JSON",
     "base": "isinstance(v, dict) teste si v est un dictionnaire. Une fonction peut s'appeler elle-même pour descendre d'un niveau.",
     "task": "Écris aplatir(d) : {\"a\": {\"b\": 1, \"c\": {\"d\": 2}}, \"e\": 3} devient {\"a.b\": 1, \"a.c.d\": 2, \"e\": 3}. Les listes restent telles quelles.",
     "starter": "def aplatir(d, prefixe=''):\n    # à toi\n    pass\n",
     "tests": "assert aplatir({'a': {'b': 1, 'c': {'d': 2}}, 'e': 3}) == {'a.b': 1, 'a.c.d': 2, 'e': 3}\nassert aplatir({'x': [1, 2]}) == {'x': [1, 2]}\nassert aplatir({}) == {}",
     "hint": "Pour chaque k, v : cle = prefixe + k ; si dict : out.update(aplatir(v, cle + '.')) sinon out[cle] = v"
    },
    {
     "id": "vtw07b",
     "lv": 7,
     "title": "Une ligne par police",
     "base": "Un client JSON contient une liste de polices. Pour une table, on fait une ligne par police en répétant les infos du client.",
     "task": "Écris en_lignes(clients) : chaque client {\"id\", \"nom\", \"polices\": [{\"num\", \"prime\"}]} donne une ligne {\"client_id\", \"nom\", \"police\", \"prime\"} par police. Un client sans polices (liste vide ou clé absente) ne donne aucune ligne.",
     "starter": "def en_lignes(clients):\n    # à toi\n    pass\n",
     "tests": "C = [{'id': 1, 'nom': 'Ana', 'polices': [{'num': 'P1', 'prime': 100}, {'num': 'P2', 'prime': 50}]}, {'id': 2, 'nom': 'Bob', 'polices': []}, {'id': 3, 'nom': 'Zoé'}]\nassert en_lignes(C) == [{'client_id': 1, 'nom': 'Ana', 'police': 'P1', 'prime': 100}, {'client_id': 1, 'nom': 'Ana', 'police': 'P2', 'prime': 50}]",
     "hint": "Deux boucles : for c in clients: for p in c.get('polices', []): out.append({...})"
    },
    {
     "id": "vtw07c",
     "lv": 7,
     "title": "Un JSON propre à livrer",
     "base": "json.dumps(x, ensure_ascii=False, indent=2) donne un JSON lisible, accents compris.",
     "task": "Écris vers_json(rows) qui renvoie le texte JSON de rows, indenté de 2 espaces, accents gardés, clés triées par ordre alphabétique (sort_keys=True).",
     "starter": "import json\n\ndef vers_json(rows):\n    # à toi\n    pass\n",
     "tests": "R = [{'ville': 'Liège', 'id': 4}]\nt = vers_json(R)\nassert json.loads(t) == R\nassert 'Liège' in t\nassert t.index('\"id\"') < t.index('\"ville\"')\nassert '\\n    \"id\": 4' in t",
     "hint": "return json.dumps(rows, ensure_ascii=False, indent=2, sort_keys=True)"
    },
    {
     "id": "vtw08a",
     "lv": 8,
     "title": "Un .gitignore de projet data",
     "base": "Une règle par ligne. *.log = tous les .log ; dossier/ = tout un dossier ; data/*.csv = les CSV du dossier data ; !fichier = exception (ne pas ignorer).",
     "task": "Remplis GITIGNORE pour ignorer : les fichiers .env (où qu'ils soient), les CSV du dossier data SAUF data/exemple.csv, les dossiers __pycache__ et tous les .log. Le code, le README et data/schema.sql restent suivis.",
     "starter": "GITIGNORE = \"\"\"\n# à toi : une règle par ligne\n\"\"\"\n",
     "tests": "from fnmatch import fnmatch\ndef ignore(path):\n    res = False\n    for l in GITIGNORE.splitlines():\n        l = l.strip()\n        if not l or l.startswith('#'):\n            continue\n        neg = l.startswith('!')\n        p = l[1:] if neg else l\n        parts = path.split('/')\n        if p.endswith('/'):\n            hit = any(fnmatch(x, p[:-1]) for x in parts[:-1])\n        elif '/' in p.strip('/'):\n            hit = fnmatch(path, p.strip('/'))\n        else:\n            hit = any(fnmatch(x, p) for x in parts)\n        if hit:\n            res = not neg\n    return res\nassert ignore('.env') is True, '.env'\nassert ignore('config/.env') is True, 'config/.env'\nassert ignore('data/clients.csv') is True, 'data/clients.csv'\nassert ignore('data/exemple.csv') is False, 'data/exemple.csv'\nassert ignore('__pycache__/x.pyc') is True, '__pycache__/x.pyc'\nassert ignore('src/__pycache__/y.pyc') is True, 'src/__pycache__/y.pyc'\nassert ignore('run.log') is True, 'run.log'\nassert ignore('logs/app.log') is True, 'logs/app.log'\nassert ignore('script.py') is False, 'script.py'\nassert ignore('README.md') is False, 'README.md'\nassert ignore('data/schema.sql') is False, 'data/schema.sql'",
     "hint": "Cinq lignes suffisent : .env, data/*.csv, !data/exemple.csv, __pycache__/, *.log"
    },
    {
     "id": "vtw08b",
     "lv": 8,
     "title": "Lire git status",
     "base": "git status --short écrit 2 lettres puis le chemin : ?? = non suivi, A = ajouté, M = modifié. La 1re lettre concerne ce qui est préparé (git add).",
     "task": "Écris lire_statut(sortie) qui renvoie {\"nouveaux\": chemins en ??, \"ajoutes\": 1re lettre A, \"modifies\": M dans l'une des 2 lettres}, chaque liste triée.",
     "starter": "def lire_statut(sortie):\n    # à toi\n    pass\n",
     "tests": "S = 'A  nouveau.sql\\nM  rapport.sql\\n?? brouillon.txt\\n?? notes.md'\nassert lire_statut(S) == {'nouveaux': ['brouillon.txt', 'notes.md'], 'ajoutes': ['nouveau.sql'], 'modifies': ['rapport.sql']}\nassert lire_statut('') == {'nouveaux': [], 'ajoutes': [], 'modifies': []}",
     "hint": "Pour chaque ligne non vide : xy = ligne[:2], chemin = ligne[3:]"
    },
    {
     "id": "vtw08c",
     "lv": 8,
     "title": "Résoudre un conflit",
     "base": "Dans un fichier en conflit, Git écrit <<<<<<< puis ta version (HEAD), ======= puis l'autre version, et >>>>>>> pour finir.",
     "task": "Écris resoudre(texte, garder) qui renvoie le texte sans marqueurs, en gardant la version \"nous\" (HEAD) ou \"eux\" (l'autre branche) selon garder.",
     "starter": "def resoudre(texte, garder):\n    # à toi\n    pass\n",
     "tests": "T = 'pays=BE\\n<<<<<<< HEAD\\ntaux=12\\n=======\\ntaux=6\\n>>>>>>> taux-reduit\\nfin=1\\n'\nassert resoudre(T, 'nous') == 'pays=BE\\ntaux=12\\nfin=1\\n'\nassert resoudre(T, 'eux') == 'pays=BE\\ntaux=6\\nfin=1\\n'\nassert resoudre('a\\n', 'nous') == 'a\\n'",
     "hint": "Parcours texte.splitlines(keepends=True) avec un état : None (hors conflit), 'nous' (après <<<<<<<), 'eux' (après =======)"
    },
    {
     "id": "vtw09a",
     "lv": 9,
     "title": "Découper une ligne de log",
     "base": "Une regex avec des groupes nommés découpe une ligne en champs : (?P<date>\\d{4}-\\d{2}-\\d{2}) ... m.groupdict() renvoie le dictionnaire.",
     "task": "Écris lire_ligne(l) qui renvoie {\"date\", \"heure\", \"niveau\", \"message\"} pour une ligne \"AAAA-MM-JJ HH:MM:SS NIVEAU message\", ou None si la ligne ne respecte pas ce format.",
     "starter": "import re\n\ndef lire_ligne(l):\n    # à toi\n    pass\n",
     "tests": "assert lire_ligne('2026-12-01 08:00:05 ERROR db timeout') == {'date': '2026-12-01', 'heure': '08:00:05', 'niveau': 'ERROR', 'message': 'db timeout'}\nassert lire_ligne('ligne cassée') is None",
     "hint": "r\"(?P<date>\\d{4}-\\d{2}-\\d{2}) (?P<heure>\\d{2}:\\d{2}:\\d{2}) (?P<niveau>[A-Z]+) (?P<message>.*)\" avec re.fullmatch"
    },
    {
     "id": "vtw09b",
     "lv": 9,
     "title": "Compter les erreurs",
     "base": "On ne garde que les lignes ERROR et on compte leur premier mot (le composant en panne).",
     "task": "Écris erreurs_par_composant(texte) : pour chaque ligne contenant le niveau ERROR, prends le premier mot du message et compte. Ignore les lignes mal formées.",
     "starter": "import re\n\ndef erreurs_par_composant(texte):\n    # à toi\n    pass\n",
     "tests": "assert erreurs_par_composant('2026-12-01 08:00:01 INFO start\\n2026-12-01 08:00:05 ERROR db timeout\\n2026-12-01 08:01:00 WARN slow query\\n2026-12-01 08:02:10 ERROR api 500\\n2026-12-01 08:04:05 ERROR db timeout\\nligne cassée\\n') == {'db': 2, 'api': 1}\nassert erreurs_par_composant('') == {}",
     "hint": "re.fullmatch(r\"\\S+ \\S+ ERROR (\\w+).*\", ligne) puis d[m.group(1)] = d.get(..., 0) + 1"
    },
    {
     "id": "vtw09c",
     "lv": 9,
     "title": "Durée d'un incident",
     "base": "datetime.strptime(\"2026-12-01 08:00:05\", \"%Y-%m-%d %H:%M:%S\") lit un horodatage. (fin - debut).total_seconds() donne l'écart en secondes.",
     "task": "Écris duree_incident(texte) : le nombre de secondes (entier) entre la première et la dernière ligne ERROR, 0 s'il y en a moins de deux.",
     "starter": "from datetime import datetime\n\ndef duree_incident(texte):\n    # à toi\n    pass\n",
     "tests": "assert duree_incident('2026-12-01 08:00:01 INFO start\\n2026-12-01 08:00:05 ERROR db timeout\\n2026-12-01 08:01:00 WARN slow query\\n2026-12-01 08:02:10 ERROR api 500\\n2026-12-01 08:04:05 ERROR db timeout\\nligne cassée\\n') == 240\nassert duree_incident('2026-12-01 08:00:01 INFO start') == 0",
     "hint": "Garde l[:19] des lignes où l.split()[2:3] == ['ERROR'], convertis la première et la dernière, puis int(...total_seconds())"
    },
    {
     "id": "vtw10a",
     "lv": 10,
     "title": "Valider une ligne client",
     "base": "Une fonction de validation renvoie la LISTE des problèmes (vide = ligne valide) : on sait ce qui ne va pas, pas seulement que ça ne va pas.",
     "task": "Écris problemes(row) qui renvoie la liste des champs en défaut, dans cet ordre : \"email\" (format a@b.cc), \"cp\" (code postal belge 1000 à 9999), \"iban\" (BE + 14 chiffres, espaces tolérés). Un champ absent est en défaut.",
     "starter": "import re\n\ndef problemes(row):\n    # à toi\n    pass\n",
     "tests": "assert problemes({'email': 'ana@mail.be', 'cp': '1300', 'iban': 'BE68 5390 0754 7034'}) == []\nassert problemes({'email': 'ana@mail', 'cp': '0300', 'iban': 'BE68'}) == ['email', 'cp', 'iban']\nassert problemes({'cp': '1300'}) == ['email', 'iban']",
     "hint": "Trois tests avec re.fullmatch sur row.get(champ, ''), chacun ajoute le nom du champ à la liste"
    },
    {
     "id": "vtw10b",
     "lv": 10,
     "title": "Exporter pour Excel belge",
     "base": "Pour qu'Excel belge ouvre un CSV du premier coup : séparateur ;, virgule décimale, encodage utf-8-sig (avec BOM, sinon les accents cassent).",
     "task": "Écris export_excel(rows, colonnes) qui renvoie les OCTETS d'un CSV : en-tête = colonnes, séparateur ;, les float écrits avec une virgule, encodé en utf-8-sig, fins de ligne \\r\\n (celles du module csv).",
     "starter": "import csv, io\n\ndef export_excel(rows, colonnes):\n    # à toi\n    pass\n",
     "tests": "b = export_excel([{'ville': 'Liège', 'montant': 12.5}, {'ville': 'Gand', 'montant': 8.0}], ['ville', 'montant'])\nassert b.startswith(b'\\xef\\xbb\\xbf')\nassert b.decode('utf-8-sig') == 'ville;montant\\r\\nLiège;12,5\\r\\nGand;8,0\\r\\n'",
     "hint": "csv.writer(buf, delimiter=';'), str(v).replace('.', ',') pour les float, puis buf.getvalue().encode('utf-8-sig')"
    },
    {
     "id": "vtw10c",
     "lv": 10,
     "title": "Dédoublonner sur une clé normalisée",
     "base": "On normalise la clé (strip + lower) avant de comparer, et on garde la première occurrence : c'est ce qu'on documente en migration.",
     "task": "Écris dedoublonner(rows, cle) qui renvoie (lignes gardées, nombre de doublons retirés), en comparant la valeur de cle après strip().lower().",
     "starter": "def dedoublonner(rows, cle):\n    # à toi\n    pass\n",
     "tests": "R = [{'id': 1, 'email': 'Ana@mail.be'}, {'id': 2, 'email': ' ana@mail.be'}, {'id': 3, 'email': 'bob@x.be'}]\ngarde, n = dedoublonner(R, 'email')\nassert [r['id'] for r in garde] == [1, 3] and n == 1\nassert dedoublonner([], 'email') == ([], 0)",
     "hint": "Un set vus ; pour chaque ligne : k = r[cle].strip().lower() ; si k in vus : n += 1 sinon garde"
    }
   ],
   "exam": {
    "kind": "write",
    "items": [
     {
      "id": "vtwx1",
      "title": "Nettoyer un export clients",
      "task": "Écris nettoyer(texte) : texte est un CSV exporté d'Excel belge (BOM possible, séparateur ;) avec les colonnes id;nom;email;naissance;montant. Renvoie un TEXTE JSON {\"valides\": [...], \"rejets\": [...]}. Une ligne valide devient {\"id\": entier, \"nom\": sans espaces autour avec .title(), \"email\": en minuscules sans espaces, \"naissance\": date ISO (lue en JJ/MM/AAAA), \"montant\": float (virgule décimale, point des milliers)}. Une ligne invalide devient {\"id\": entier, \"erreurs\": [...]} avec, dans cet ordre, \"email\" (format a@b.cc invalide), \"naissance\" (date illisible), \"montant\" (illisible).",
      "starter": "import csv, io, json, re\nfrom datetime import datetime\n\ndef nettoyer(texte):\n    # à toi\n    pass\n",
      "tests": "T = '\\ufeffid;nom;email;naissance;montant\\n1; ana lima ;Ana@Mail.BE ;04/12/1990;1.234,50\\n2;bob;bob@mail;31/02/1990;12\\n3;zoé;zoe@x.be;01/01/2000;abc\\n'\nr = json.loads(nettoyer(T))\nassert r['valides'] == [{'id': 1, 'nom': 'Ana Lima', 'email': 'ana@mail.be', 'naissance': '1990-12-04', 'montant': 1234.5}]\nassert r['rejets'] == [{'id': 2, 'erreurs': ['email', 'naissance']}, {'id': 3, 'erreurs': ['montant']}]"
     },
     {
      "id": "vtwx2",
      "title": "Réconcilier un CSV et une API",
      "task": "Écris reconcilier(texte_csv, fetch). texte_csv : CSV belge id;montant (virgule décimale) = la source. fetch(page) : l'API cible, renvoie {\"items\": [{\"id\": entier, \"montant\": float}], \"next\": page suivante ou None}, à partir de la page 1. Renvoie {\"manquants\": id de la source absents de l'API, \"en_trop\": id de l'API absents de la source, \"ecarts\": id présents des deux côtés avec un montant différent de plus de 0.005}, chaque liste triée.",
      "starter": "import csv, io\n\ndef reconcilier(texte_csv, fetch):\n    # à toi\n    pass\n",
      "tests": "CSV = 'id;montant\\n1;10,00\\n2;20,50\\n3;30\\n4;7,25\\n'\nP = {1: {'items': [{'id': 1, 'montant': 10.0}, {'id': 3, 'montant': 31.0}], 'next': 2}, 2: {'items': [{'id': 4, 'montant': 7.25}, {'id': 9, 'montant': 1.0}], 'next': None}}\nassert reconcilier(CSV, lambda p: P[p]) == {'manquants': [2], 'en_trop': [9], 'ecarts': [3]}\nassert reconcilier('id;montant\\n', lambda p: {'items': [], 'next': None}) == {'manquants': [], 'en_trop': [], 'ecarts': []}"
     },
     {
      "id": "vtwx3",
      "title": "Rapport d'un journal d'API",
      "task": "Écris rapport(texte) : chaque ligne valide a la forme \"2026-12-01T08:00:05+01:00 GET /v1/clients 200 123ms\" (horodatage ISO, méthode, route, statut, durée). Ignore les lignes qui ne respectent pas ce format. Renvoie {\"total\": nombre de lignes valides, \"taux_erreur\": pourcentage de statuts >= 400 arrondi à 1 décimale (0.0 si aucune ligne), \"par_famille\": {\"2xx\": n, \"4xx\": n, \"5xx\": n} (seulement les familles présentes), \"plus_lente\": route de la requête la plus lente (None si aucune ligne)}.",
      "starter": "import re\n\ndef rapport(texte):\n    # à toi\n    pass\n",
      "tests": "T = '2026-12-01T08:00:05+01:00 GET /v1/clients 200 120ms\\n2026-12-01T08:00:06+01:00 POST /v1/polices 201 340ms\\nbruit\\n2026-12-01T08:00:07+01:00 GET /v1/sinistres 503 2100ms\\n2026-12-01T08:00:08+01:00 GET /v1/clients 404 15ms\\n'\nassert rapport(T) == {'total': 4, 'taux_erreur': 50.0, 'par_famille': {'2xx': 2, '5xx': 1, '4xx': 1}, 'plus_lente': '/v1/sinistres'}\nassert rapport('') == {'total': 0, 'taux_erreur': 0.0, 'par_famille': {}, 'plus_lente': None}"
     }
    ],
    "pass": 3
   }
  }
 ]
};
