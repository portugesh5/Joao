# Génère data/cours.js : l'onglet 学 Cours (demandé par João le 2026-12-10 : « une leçon avec des exemples expliqués
# et les résultats en live, je visualise par l'exemple »).
# Une fiche par niveau du grade Débutant des voies JavaScript, Python et SQL : l'idée, le pont avec ce qu'il connaît,
# 2 ou 3 exemples commentés (le résultat est calculé ICI en exécutant le code, et l'appli le relance en direct),
# puis un « À toi » : une modification à tester.
# Vérifications : chaque exemple s'exécute sans erreur (node, python3, sqlite3 sur SQL_SEED), chaque `want` (ce que
# l'explication annonce) est bien dans le résultat, pas de tiret long, ids uniques, fiches alignées sur les niveaux.
# Usage : python3 tools/cours.py
import json, os, re, sqlite3, subprocess, sys, tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
COURS = {}
cur = None

def voie(cid, name, kanji, color, lang, intro):
    global cur
    cur = dict(cid=cid, name=name, kanji=kanji, color=color, lang=lang, intro=intro, fiches=[])
    COURS[cid] = cur

def F(lv, t, idea, pont, ex, essai):
    """ex = [(code, note, want)] ; want = texte que le résultat doit contenir (ce que la note annonce)."""
    cur["fiches"].append(dict(id=f"{cur['cid']}{lv}", lv=lv, t=t, idea=idea, pont=pont,
                              ex=[dict(c=c.strip("\n"), n=n, want=w) for c, n, w in ex], essai=essai))

# =====================================================================================
# JAVASCRIPT
# =====================================================================================
voie("js", "JavaScript", "JS", "--js", "js",
     "Le langage des pages web et de beaucoup d'outils. Tu lis l'exemple, tu le lances, tu changes une valeur, tu relances. "
     "console.log(...) = « affiche ça » : c'est ce qui apparaît dans le résultat.")

F(1, "Variables let et const",
  "Une variable est une boîte avec un nom. const = la boîte ne change plus. let = tu peux mettre une autre valeur dedans plus tard.",
  "En SQL, c'est comme un alias : SELECT 42 AS total. Ici, total devient une boîte réutilisable.",
  [("""
const nom = "João";
let lignes = 120;
console.log(nom, "a migré", lignes, "lignes");
lignes = lignes + 30;
console.log("Après le 2e lot :", lignes);
""", "Ligne 2 : let, car le nombre va changer. Ligne 4 : on remet une nouvelle valeur dans la même boîte (120 + 30). Le 2e affichage montre 150.", "150"),
   ("""
const taux = 0.21;
const prixHT = 100;
const prixTTC = prixHT * (1 + taux);
console.log("TTC :", prixTTC);
""", "Les const se combinent comme des colonnes calculées. * = multiplier. 100 × 1,21 = 121.", "121")],
  "Remplace 120 par 500 dans le premier exemple et relance : le 2e message doit dire 530.")

F(2, "Types et pièges",
  "Chaque valeur a un type : texte (string), nombre (number), vrai/faux (boolean). typeof te le dit. Piège classique : un nombre lu depuis un fichier arrive souvent en TEXTE.",
  "C'est le CAST de SQL : '5' et 5 ne sont pas la même chose, comme une colonne VARCHAR qui contient des chiffres.",
  [("""
console.log(typeof "5", typeof 5, typeof true);
console.log("5" + 1);
console.log(Number("5") + 1);
""", "Ligne 2 : + entre un texte et un nombre COLLE les deux (\"51\"). Ligne 3 : Number(...) convertit d'abord, alors 5 + 1 = 6.", "51"),
   ("""
console.log("10" == 10);
console.log("10" === 10);
""", "== compare en convertissant (true). === compare aussi le type (false). En data, prends toujours ===, sinon tu caches des erreurs de type.", "false")],
  "Dans le 1er exemple, écris \"5\" * 2 à la place de \"5\" + 1 : le * convertit, tu obtiens 10, pas \"52\".")

F(3, "Travailler le texte",
  "Le texte a des outils intégrés : trim() enlève les espaces autour, toUpperCase() met en majuscules, includes() cherche un morceau. Les backticks `...${x}...` insèrent une valeur dans un texte.",
  "C'est TRIM, UPPER et LIKE '%...%' de SQL.",
  [("""
const brut = "  dupont@MAIL.be ";
const propre = brut.trim().toLowerCase();
console.log("[" + propre + "]");
console.log(propre.includes("@"));
""", "On enchaîne : d'abord trim() (plus d'espaces), puis toLowerCase(). Les crochets montrent qu'il ne reste aucun espace.", "[dupont@mail.be]"),
   ("""
const nom = "Peeters", n = 3;
console.log(`${nom} a ${n} contrats`);
console.log(nom.length, nom.slice(0, 3));
""", "Le texte entre backticks remplace ${nom} et ${n}. length = nombre de lettres (7). slice(0, 3) = les 3 premières.", "Peeters a 3 contrats")],
  "Dans le 1er exemple, ajoute .replace(\"mail\", \"gmail\") après toLowerCase() et regarde le résultat.")

F(4, "Conditions",
  "if (condition) { ... } else { ... } : le code choisit un chemin. && = ET, || = OU, ! = NON.",
  "C'est le CASE WHEN ... THEN ... ELSE ... END de SQL.",
  [("""
const age = 17;
if (age >= 18) {
  console.log("majeur");
} else {
  console.log("mineur");
}
""", "17 >= 18 est faux, donc on passe dans le else.", "mineur"),
   ("""
const email = "j@mail.be", pays = "BE";
const ok = email.includes("@") && pays === "BE";
console.log(ok ? "ligne valide" : "à corriger");
""", "Les deux conditions sont vraies, donc && donne true. condition ? a : b = un if en une ligne.", "ligne valide")],
  "Mets pays = \"FR\" et relance : la ligne passe « à corriger ».")

F(5, "Tableaux et boucles",
  "Un tableau [a, b, c] range plusieurs valeurs dans l'ordre. for (const x of tableau) passe sur chaque élément, une ligne à la fois.",
  "Un tableau, c'est une colonne. La boucle, c'est ce que fait SQL en coulisse quand il lit chaque ligne.",
  [("""
const montants = [120, 80, 45];
let total = 0;
for (const m of montants) {
  total = total + m;
  console.log("après", m, ":", total);
}
""", "À chaque tour, m prend la valeur suivante et on l'ajoute. On voit le cumul monter : 120, 200, 245.", "245"),
   ("""
const ids = [3, 7];
ids.push(9);
console.log(ids, "taille", ids.length, "premier", ids[0]);
""", "push ajoute à la fin. Les positions commencent à 0 : ids[0] est le premier.", "taille 3")],
  "Ajoute 1000 dans montants : le dernier cumul devient 1245.")

F(6, "Objets, undefined et null",
  "Un objet { cle: valeur } décrit UNE chose avec des champs nommés, lus avec un point : client.nom. Quand un champ manque, on obtient undefined ; null = vide, volontairement. ?? donne une valeur de secours, ?. évite le plantage.",
  "Un objet = une ligne de table, un tableau d'objets = une table. null = ton NULL de SQL, ?? = COALESCE.",
  [("""
const client = { id: 1, nom: "Dupont", email: "dupont@mail.be" };
console.log(client.nom);
client.pays = "BE";
console.log(client);
""", "client.nom lit le champ. Ligne 3 : on ajoute un champ, comme une nouvelle colonne.", "Dupont"),
   ("""
const table = [
  { nom: "Dupont", ca: 120 },
  { nom: "Maes", ca: 80 },
];
for (const l of table) console.log(l.nom, "→", l.ca);
""", "Chaque l est une ligne de la table. On affiche deux colonnes.", "Maes → 80"),
   ("""
const c = { nom: "Willems", email: null };
console.log(c.email, c.tel);
console.log(c.email ?? "inconnu");
""", "email vaut null (vide voulu), tel n'existe pas (undefined). ?? remplace les deux par « inconnu », comme COALESCE.", "inconnu"),
   ("""
const c = { nom: "Maes" };
console.log(c.adresse?.ville);
console.log(c.adresse?.ville ?? "ville manquante");
""", "Sans le ?., c.adresse.ville planterait (on lit dans quelque chose qui n'existe pas). Avec ?., on obtient undefined calmement.", "ville manquante")],
  "Ajoute une 3e ligne { nom: \"Claes\", ca: 45 } dans le 2e exemple, puis dans le dernier, retire le ? de c.adresse?.ville : tu vois l'erreur que ?. évite.")

F(7, "Fonctions",
  "Une fonction est une recette avec un nom : on lui donne des ingrédients (paramètres), elle rend un résultat (return). On l'écrit une fois, on l'utilise partout.",
  "Comme une fonction SQL UPPER(x) : tu en écris une à toi.",
  [("""
function ttc(prix, taux) {
  return prix * (1 + taux);
}
console.log(ttc(100, 0.21));
console.log(ttc(50, 0.06));
""", "Même recette, deux appels avec d'autres valeurs : 121 puis 53.", "53"),
   ("""
const nettoie = t => t.trim().toLowerCase();
console.log(nettoie("  MAES@Mail.be"));
""", "Une fonction flèche : t => ... est une version courte. Elle rend directement le résultat.", "maes@mail.be")],
  "Écris un 3e appel ttc(200, 0.21) dans le 1er exemple : tu dois voir 242.")

F(8, "Transformer un tableau",
  "filter garde les lignes qui passent un test, map transforme chaque ligne, reduce résume tout en une valeur. Ce sont les trois outils data de JavaScript.",
  "filter = WHERE, map = SELECT d'une expression, reduce = SUM.",
  [("""
const ventes = [
  { objet: "Porte-clés", prix: 4, vendu: true },
  { objet: "Boîte", prix: 0, vendu: false },
  { objet: "Grip", prix: 8, vendu: true },
];
const vendues = ventes.filter(v => v.vendu);
console.log(vendues.map(v => v.objet));
console.log(vendues.reduce((total, v) => total + v.prix, 0));
""", "filter garde les 2 vendues, map ne garde que le nom, reduce additionne les prix : 4 + 8 = 12. C'est SELECT objet ... WHERE vendu, puis SUM(prix).", "12")],
  "Change prix: 8 en prix: 15 sur le Grip : la somme passe à 19.")

F(9, "Trier et JSON",
  "sort((a, b) => a.x - b.x) trie par x croissant (b.x - a.x = décroissant). JSON est le format texte des API : JSON.stringify transforme un objet en texte, JSON.parse fait l'inverse.",
  "sort = ORDER BY. JSON = le fichier que t'envoie une API, à charger comme une table.",
  [("""
const t = [{ nom: "A", ca: 80 }, { nom: "B", ca: 120 }, { nom: "C", ca: 45 }];
t.sort((a, b) => b.ca - a.ca);
console.log(t.map(x => x.nom + ":" + x.ca).join(", "));
""", "b.ca - a.ca met le plus grand d'abord : ORDER BY ca DESC.", "B:120, A:80, C:45"),
   ("""
const texte = '{"id": 7, "statut": "actif"}';
const obj = JSON.parse(texte);
console.log(obj.statut);
console.log(JSON.stringify({ id: 8, ok: true }));
""", "parse lit un texte d'API et donne un objet, dont on lit le champ. stringify fait le chemin inverse.", "actif")],
  "Dans le 1er exemple, remplace b.ca - a.ca par a.ca - b.ca : l'ordre s'inverse.")

F(10, "La page web et l'attente",
  "Certaines actions prennent du temps (appeler une API, lire un fichier). await attend la réponse sans bloquer le reste. Une fonction qui attend s'écrit async.",
  "Comme une requête longue sur Athena : tu la lances, tu attends le résultat, puis tu continues.",
  [("""
const attendre = ms => new Promise(ok => setTimeout(ok, ms));
async function charger() {
  console.log("1. j'appelle l'API");
  await attendre(300);
  console.log("2. réponse reçue");
  return 42;
}
charger().then(n => console.log("3. lignes :", n));
console.log("pendant ce temps, le reste continue");
""", "Regarde l'ordre : la ligne « pendant ce temps » s'affiche AVANT « réponse reçue », car await laisse le reste tourner pendant l'attente.", "pendant ce temps")],
  "Mets attendre(0) : l'ordre ne change pas, car await rend toujours la main d'abord.")

# =====================================================================================
# PYTHON
# =====================================================================================
voie("py", "Python", "Py", "--py", "py",
     "Le langage n°1 de la data. print(...) affiche une valeur. Au premier lancement, Python se télécharge dans ton téléphone (environ 10 secondes), ensuite c'est instantané.")

F(1, "Variables et affichage",
  "Une variable est un nom posé sur une valeur. Pas besoin de let ou const : nom = valeur suffit. print affiche, séparé par des espaces.",
  "Comme un alias SQL : SELECT 120 AS lignes.",
  [("""
nom = "João"
lignes = 120
print(nom, "a migré", lignes, "lignes")
lignes = lignes + 30
print("Après le 2e lot :", lignes)
""", "On réutilise le même nom : lignes vaut d'abord 120, puis 150.", "150")],
  "Ajoute une ligne print(lignes * 2) à la fin : tu dois voir 300.")

F(2, "Types : texte ou nombre",
  "str = texte, int = entier, float = nombre à virgule. type(x) te le dit. Lire un fichier donne souvent du TEXTE : il faut convertir avec int() ou float().",
  "C'est le CAST(x AS INT) de SQL.",
  [("""
print(type("5"), type(5), type(2.5))
print("5" * 3)
print(int("5") * 3)
""", "Un texte multiplié se RÉPÈTE (\"555\"). Converti en int, on calcule : 15.", "555"),
   ("""
total = "120"
try:
    print(total + 1)
except TypeError as e:
    print("Erreur :", e)
print(int(total) + 1)
""", "Python refuse d'additionner du texte et un nombre (il ne devine pas, contrairement à JavaScript). Après conversion : 121.", "121")],
  "Remplace int(total) par float(total) : tu obtiens 121.0, un nombre à virgule.")

F(3, "Travailler le texte",
  "strip() enlève les espaces autour, lower() / upper() changent la casse, split() découpe, et f\"...{x}...\" insère une valeur.",
  "TRIM, LOWER, UPPER de SQL. split = découper une colonne « nom;prénom ».",
  [("""
brut = "  dupont@MAIL.be "
propre = brut.strip().lower()
print("[" + propre + "]")
print("@" in propre)
""", "strip puis lower, enchaînés. « in » cherche un morceau, comme LIKE '%@%'.", "[dupont@mail.be]"),
   ("""
ligne = "Peeters;Anne;BE"
nom, prenom, pays = ligne.split(";")
print(f"{prenom} {nom} ({pays})")
""", "split découpe au point-virgule en 3 morceaux, rangés dans 3 variables d'un coup.", "Anne Peeters (BE)")],
  "Remplace le ; par une virgule dans la ligne, puis split(\",\") : même résultat.")

F(4, "Conditions",
  "if / elif / else choisit un chemin. Attention : en Python, c'est l'INDENTATION (les espaces en début de ligne) qui dit ce qui est dans le if.",
  "C'est le CASE WHEN de SQL.",
  [("""
note = 7.9
if note >= 9:
    print("chef-d'œuvre")
elif note >= 8:
    print("très bon")
else:
    print("correct")
""", "Python teste dans l'ordre et s'arrête au premier vrai. 7.9 n'est ni >= 9 ni >= 8 : on arrive au else.", "correct"),
   ("""
email, pays = "j@mail.be", "BE"
if "@" in email and pays == "BE":
    print("ligne valide")
""", "and = ET (le && de JavaScript). == compare.", "ligne valide")],
  "Mets note = 8.5 : le résultat devient « très bon ».")

F(5, "Listes",
  "Une liste [a, b, c] range des valeurs dans l'ordre. Position 0 = la première. append ajoute, len compte, sum additionne.",
  "Une liste = une colonne. len = COUNT, sum = SUM.",
  [("""
montants = [120, 80, 45]
montants.append(10)
print(montants)
print("nb :", len(montants), "total :", sum(montants), "max :", max(montants))
print("premier :", montants[0], "dernier :", montants[-1])
""", "[-1] = le dernier en partant de la fin. Total = 120 + 80 + 45 + 10 = 255.", "total : 255")],
  "Ajoute montants.sort() avant le premier print : la liste s'affiche triée.")

F(6, "Boucles",
  "for x in liste: répète le bloc pour chaque élément. range(3) donne 0, 1, 2.",
  "La boucle, c'est ce que fait SQL en coulisse sur chaque ligne.",
  [("""
total = 0
for m in [120, 80, 45]:
    total += m
    print("après", m, ":", total)
""", "total += m veut dire total = total + m. Le cumul monte : 120, 200, 245.", "245"),
   ("""
noms = ["Dupont", "Maes", "Claes"]
for i, nom in enumerate(noms, start=1):
    print(i, nom)
""", "enumerate numérote les éléments pendant la boucle, comme ROW_NUMBER.", "3 Claes")],
  "Dans le 1er exemple, ajoute 1000 dans la liste : le dernier cumul vaut 1245.")

F(7, "Dictionnaires",
  "Un dictionnaire {clé: valeur} range des valeurs par nom. On lit avec d[\"clé\"], et d.get(\"clé\", défaut) évite l'erreur quand la clé manque.",
  "Un dictionnaire = une ligne de table. Une liste de dictionnaires = une table.",
  [("""
client = {"id": 1, "nom": "Dupont", "email": None}
print(client["nom"])
print(client.get("tel", "pas de téléphone"))
client["pays"] = "BE"
print(client)
""", "None est le NULL de Python. get donne une valeur de secours si la clé n'existe pas, comme COALESCE.", "pas de téléphone"),
   ("""
compte = {}
for f in ["PLA", "PETG", "PLA", "TPU", "PLA"]:
    compte[f] = compte.get(f, 0) + 1
print(compte)
""", "On compte chaque filament : c'est un GROUP BY filament avec COUNT(*), à la main. PLA apparaît 3 fois.", "'PLA': 3")],
  "Ajoute \"PETG\" dans la liste du 2e exemple : PETG passe à 2.")

F(8, "Fonctions",
  "def nom(paramètres): définit une recette réutilisable, return rend le résultat.",
  "Comme une fonction SQL UPPER(x) : tu écris la tienne.",
  [("""
def ttc(prix, taux=0.21):
    return round(prix * (1 + taux), 2)

print(ttc(100))
print(ttc(50, 0.06))
""", "taux=0.21 est une valeur par défaut : si tu ne la donnes pas, elle est utilisée. 50 × 1,06 = 53.0.", "53.0"),
   ("""
def nettoie(email):
    if email is None:
        return "inconnu"
    return email.strip().lower()

for e in ["  MAES@Mail.be", None]:
    print(nettoie(e))
""", "La fonction gère le cas vide d'abord : c'est la bonne habitude en data.", "inconnu")],
  "Appelle ttc(200) dans le 1er exemple : tu dois voir 242.0.")

F(9, "Combiner les outils",
  "Les compréhensions [expr for x in liste if condition] filtrent et transforment en une ligne. Avec sorted et une clé, tu as ton premier mini SQL en Python.",
  "[...] = SELECT expr FROM liste WHERE condition.",
  [("""
ventes = [
    {"objet": "Porte-clés", "prix": 4, "vendu": True},
    {"objet": "Boîte", "prix": 0, "vendu": False},
    {"objet": "Grip", "prix": 8, "vendu": True},
]
noms = [v["objet"] for v in ventes if v["vendu"]]
print(noms)
print(sum(v["prix"] for v in ventes if v["vendu"]))
print(sorted(ventes, key=lambda v: v["prix"], reverse=True)[0]["objet"])
""", "Ligne noms = SELECT objet WHERE vendu. sum(...) = SUM(prix). sorted(..., reverse=True) = ORDER BY prix DESC, et [0] prend le premier : le Grip.", "Grip")],
  "Change le prix du Porte-clés à 20 : il devient le premier de la dernière ligne.")

F(10, "Erreurs et vrai script",
  "Une erreur arrête le script. try: ... except: ... l'attrape pour continuer et noter le problème, au lieu de tout perdre.",
  "C'est ton fichier de rejets en migration : les lignes en erreur vont de côté, le reste passe.",
  [("""
lignes = ["120", "80", "abc", "45"]
ok, rejets = [], []
for l in lignes:
    try:
        ok.append(int(l))
    except ValueError:
        rejets.append(l)
print("chargées :", ok, "total", sum(ok))
print("rejets :", rejets)
""", "« abc » ne se convertit pas : au lieu de planter, il part dans les rejets. Les 3 autres sont chargées (total 245).", "rejets : ['abc']")],
  "Ajoute \"12,5\" dans la liste : il part aussi en rejet (la virgule n'est pas un nombre pour Python).")

# =====================================================================================
# SQL
# =====================================================================================
voie("sql", "SQL", "SQL", "--sql", "sql",
     "Les exemples tournent sur les tables de l'appli : anime, impressions (tes objets 3D), clients_src et clients_cible (une petite migration). Change la requête et relance.")

F(1, "NULL et ses pièges",
  "NULL = valeur inconnue. Rien n'est égal à NULL, même pas NULL : on teste avec IS NULL. COUNT(colonne) ignore les NULL, COUNT(*) compte toutes les lignes.",
  "",
  [("""
SELECT COUNT(*) AS lignes, COUNT(prix) AS avec_prix
FROM impressions;
""", "6 objets, mais 2 n'ont pas de prix : COUNT(prix) n'en compte que 4.", "4"),
   ("""
SELECT objet, prix, COALESCE(prix, 0) AS prix_ou_zero
FROM impressions
WHERE prix IS NULL;
""", "WHERE prix = NULL ne renverrait RIEN. IS NULL trouve les 2 lignes, et COALESCE les remplace par 0.", "Boîte à cartes")],
  "Dans le 2e exemple, écris WHERE prix = NULL : aucune ligne. C'est LE piège.")

F(2, "Jointures externes et doublons",
  "INNER JOIN garde les lignes présentes des deux côtés. LEFT JOIN garde TOUT le côté gauche, et met NULL quand il n'y a pas de correspondance : parfait pour trouver ce qui n'a pas été migré.",
  "",
  [("""
SELECT s.id, s.nom, c.id AS id_cible
FROM clients_src s
LEFT JOIN clients_cible c ON c.id = s.id
ORDER BY s.id;
""", "Chaque client source apparaît. id_cible est vide pour 4, 6 et 7 : ils ne sont pas dans la cible.", "Willems"),
   ("""
SELECT s.id, s.nom
FROM clients_src s
LEFT JOIN clients_cible c ON c.id = s.id
WHERE c.id IS NULL;
""", "Même jointure + WHERE c.id IS NULL = uniquement les manquants. C'est le contrôle de complétude d'une migration.", "Claes")],
  "Remplace LEFT JOIN par JOIN dans le 1er exemple : les 3 manquants disparaissent du résultat.")

F(3, "GROUP BY et HAVING",
  "GROUP BY fait une ligne par groupe, avec un calcul (COUNT, SUM, AVG). WHERE filtre les lignes AVANT de grouper, HAVING filtre les groupes APRÈS.",
  "",
  [("""
SELECT studio, COUNT(*) AS nb, ROUND(AVG(note), 2) AS moyenne
FROM anime
GROUP BY studio
ORDER BY nb DESC;
""", "Une ligne par studio. Bones et Madhouse ont 3 séries chacun.", "Madhouse"),
   ("""
SELECT email, COUNT(*) AS fois
FROM clients_src
GROUP BY email
HAVING COUNT(*) > 1;
""", "HAVING garde les emails présents plusieurs fois : la détection de doublons classique.", "dupont@mail.be")],
  "Dans le 1er exemple, ajoute WHERE annee >= 2015 avant GROUP BY : les comptes changent.")

F(4, "Sous-requêtes",
  "Une requête dans une requête : celle entre parenthèses calcule d'abord une valeur ou une liste, la requête principale l'utilise.",
  "",
  [("""
SELECT titre, note
FROM anime
WHERE note > (SELECT AVG(note) FROM anime)
ORDER BY note DESC;
""", "La parenthèse calcule la moyenne (environ 8,64), puis on garde les séries au-dessus.", "Frieren"),
   ("""
SELECT nom FROM clients_src
WHERE id NOT IN (SELECT id FROM clients_cible);
""", "Autre façon de trouver les non migrés (Dupont n°4, Willems, Claes). Attention : si la sous-requête contenait un NULL, NOT IN ne renverrait rien.", "Claes")],
  "Remplace > par < dans le 1er exemple pour voir les séries sous la moyenne.")

F(5, "CASE",
  "CASE WHEN condition THEN valeur ... ELSE valeur END crée une colonne calculée selon des règles. C'est ton outil de mapping.",
  "",
  [("""
SELECT objet, minutes,
  CASE WHEN minutes < 60 THEN 'rapide'
       WHEN minutes < 150 THEN 'moyen'
       ELSE 'long' END AS duree
FROM impressions;
""", "SQL teste les WHEN dans l'ordre et prend le premier vrai.", "rapide"),
   ("""
SELECT filament,
  SUM(CASE WHEN vendu = 1 THEN 1 ELSE 0 END) AS vendus,
  COUNT(*) AS total
FROM impressions
GROUP BY filament;
""", "CASE dans un SUM = compter seulement certaines lignes : l'agrégat conditionnel.", "PETG")],
  "Ajoute un WHEN minutes < 30 THEN 'éclair' en premier dans le 1er exemple.")

F(6, "CTE avec WITH",
  "WITH nom AS (requête) donne un nom à un résultat intermédiaire. La requête se lit de haut en bas, comme une recette en étapes.",
  "",
  [("""
WITH manquants AS (
  SELECT s.* FROM clients_src s
  LEFT JOIN clients_cible c ON c.id = s.id
  WHERE c.id IS NULL
)
SELECT COUNT(*) AS a_migrer,
       SUM(CASE WHEN email IS NULL THEN 1 ELSE 0 END) AS sans_email
FROM manquants;
""", "Étape 1 : la CTE isole les 3 manquants. Étape 2 : on les résume. Bien plus lisible qu'une sous-requête imbriquée.", "3")],
  "Remplace COUNT(*) par GROUP_CONCAT(nom) pour voir leurs noms.")

F(7, "Fenêtres : classer",
  "Une fonction de fenêtre calcule sur un groupe SANS écraser les lignes. ROW_NUMBER() OVER (PARTITION BY x ORDER BY y) numérote dans chaque groupe.",
  "",
  [("""
SELECT studio, titre, note,
  ROW_NUMBER() OVER (PARTITION BY studio ORDER BY note DESC) AS rang
FROM anime;
""", "Chaque studio a son propre classement : 1 = meilleure note du studio. Toutes les lignes restent.", "rang"),
   ("""
SELECT * FROM (
  SELECT id, nom, email,
    ROW_NUMBER() OVER (PARTITION BY email ORDER BY id) AS n
  FROM clients_src
) WHERE n = 1;
""", "Le dédoublonnage de migration : on garde la 1re ligne de chaque email. Les doublons (n = 2) disparaissent.", "Peeters")],
  "Dans le 2e exemple, mets WHERE n > 1 : tu vois les doublons qu'on écarte.")

F(8, "Fenêtres : cumuls et LAG",
  "SUM(...) OVER (ORDER BY ...) fait un total cumulé. LAG(colonne) lit la valeur de la ligne précédente : utile pour comparer à la veille.",
  "",
  [("""
SELECT annee, titre,
  SUM(episodes) OVER (ORDER BY annee, id) AS cumul_episodes
FROM anime ORDER BY annee, id;
""", "Le cumul grossit ligne après ligne. À la dernière : 215 épisodes au total.", "215"),
   ("""
SELECT annee, titre, note,
  LAG(note) OVER (ORDER BY annee, id) AS note_avant
FROM anime ORDER BY annee, id;
""", "LAG regarde une ligne plus haut. La première n'a pas de précédente : NULL.", "note_avant")],
  "Remplace LAG par LEAD : tu lis la ligne suivante au lieu de la précédente.")

F(9, "Dates et textes",
  "Fonctions de texte : UPPER, LOWER, TRIM, SUBSTR, || pour coller. Les dates en SQLite sont du texte AAAA-MM-JJ, et date(...) calcule dessus.",
  "",
  [("""
SELECT nom,
  UPPER(nom) AS majuscules,
  SUBSTR(email, INSTR(email, '@') + 1) AS domaine,
  nom || ' <' || COALESCE(email, '?') || '>' AS etiquette
FROM clients_src;
""", "INSTR trouve la position du @, SUBSTR garde ce qui suit : le domaine. || colle des morceaux.", "mail.be"),
   ("""
SELECT date('2026-12-10') AS jour,
       date('2026-12-10', '+30 days') AS echeance,
       strftime('%Y', '2026-12-10') AS annee;
""", "On ajoute 30 jours à une date : le 9 janvier 2027.", "2027-01-09")],
  "Dans le 2e exemple, essaie '+1 month' à la place de '+30 days'.")

F(10, "Ensembles et réconciliation",
  "UNION colle deux résultats (sans doublons), EXCEPT garde ce qui est dans le premier mais pas dans le second, INTERSECT ce qui est dans les deux. C'est la réconciliation source / cible en 3 mots.",
  "",
  [("""
SELECT id, nom, email FROM clients_src
EXCEPT
SELECT id, nom, email FROM clients_cible;
""", "Toutes les lignes de la source absentes (ou différentes) dans la cible.", "Claes"),
   ("""
SELECT 'source' AS cote, COUNT(*) AS n FROM clients_src
UNION ALL
SELECT 'cible', COUNT(*) FROM clients_cible;
""", "Le contrôle de volumétrie : 7 lignes d'un côté, 4 de l'autre. UNION ALL garde tout, même les doublons.", "7")],
  "Remplace EXCEPT par INTERSECT dans le 1er exemple : tu obtiens ce qui a bien été migré.")

# =====================================================================================
# PRATIQUE (demandé par João le 2026-12-10 : « des petits challenges à appliquer après chaque cours, qui bout à bout
# créent quelque chose de plus important »). Un défi par fiche : il complète le code (la ligne avec ___), des tests
# vérifient. Bout à bout, les 10 défis d'une voie forment un projet qu'on lance en entier dans 🛠 Pratique.
# Champs : pre = ce qu'il faut des étapes d'avant pour tester le défi seul ; starter = ce qu'il voit ;
# sol = une solution ; tests = [(phrase, expression vraie si c'est bon)] (SQL : on compare au résultat de sol).
# Vérifié : sol passe les tests, starter ne les passe pas, et le projet assemblé (toutes les sol + demo) tourne.
# =====================================================================================
PROJ = {}
def projet(cid, name, pitch, demo, want):
    PROJ[cid] = dict(name=name, pitch=pitch, demo=demo.strip("\n"), want=want)
def D(cid, lv, t, consigne, starter, sol, tests=(), pre="", indice=""):
    f = next(x for x in COURS[cid]["fiches"] if x["lv"] == lv)
    f["defi"] = dict(id=f"d{cid}{lv}", t=t, consigne=consigne, pre=pre.strip("\n"), starter=starter.strip("\n"), sol=sol.strip("\n"),
                     tests=[dict(n=n, e=e) for n, e in tests], indice=indice)

# ---------- JavaScript : « Contrôleur de migration » ----------
projet("js", "Contrôleur de migration", "Un script qui compare une source et une cible, nettoie les emails, repère les trous et sort un rapport JSON : exactement ce que tu fais au travail, en JavaScript.",
"""
console.log("=== Rapport de migration ===");
console.log("Manquants :", manquants, "·", statut);
console.log("Total des montants :", total);
console.log("Contact de", client.nom, ":", contact);
console.log("Emails propres :", clients.map(c => nettoieEmail(c.email)));
console.log("Clients sans email :", sansEmail.map(c => c.nom));
console.log("Rapport JSON :", json);
envoyer(json).then(r => console.log(r));
""", "Rapport de migration")
D("js", 1, "Compter les manquants", "La source a 7 clients, la cible 4. Calcule combien manquent.",
"""
const nbSource = 7;
const nbCible = 4;
const manquants = ___;
console.log("Manquants :", manquants);
""", """
const nbSource = 7;
const nbCible = 4;
const manquants = nbSource - nbCible;
console.log("Manquants :", manquants);
""", [("manquants vaut 3", "manquants === 3")], indice="Une soustraction entre les deux constantes.")
D("js", 2, "Convertir un montant", "Le CSV donne « 120 » en texte. Range-le en NOMBRE dans montant.",
"""
const brut = "120";
const montant = ___;
console.log(montant, typeof montant);
""", """
const brut = "120";
const montant = Number(brut);
console.log(montant, typeof montant);
""", [("montant est un nombre", "typeof montant === 'number'"), ("montant vaut 120", "montant === 120")], indice="Number(...) transforme un texte en nombre.")
D("js", 3, "Nettoyer un email", "Enlève les espaces autour et mets tout en minuscules.",
"""
const emailBrut = "  Dupont@Mail.BE ";
const email = ___;
console.log("[" + email + "]");
""", """
const emailBrut = "  Dupont@Mail.BE ";
const email = emailBrut.trim().toLowerCase();
console.log("[" + email + "]");
""", [("email vaut dupont@mail.be", "email === 'dupont@mail.be'")], indice="trim() puis toLowerCase(), enchaînés avec des points.")
D("js", 4, "Donner un statut", "statut vaut « OK » s'il ne manque personne, sinon « À vérifier ».",
"""
const statut = ___;
console.log("Statut :", statut);
""", """
const statut = manquants === 0 ? "OK" : "À vérifier";
console.log("Statut :", statut);
""", [("statut vaut « À vérifier » (il manque 3 clients)", "statut === 'À vérifier'")], pre="const manquants = 3;",
indice="condition ? valeurSiVrai : valeurSiFaux. manquants vient du défi 1.")
D("js", 5, "Additionner les montants", "Complète la boucle pour que total soit la somme des montants.",
"""
const montants = [120, 80, 45, 10];
let total = 0;
for (const m of montants) {
  ___
}
console.log("Total :", total);
""", """
const montants = [120, 80, 45, 10];
let total = 0;
for (const m of montants) {
  total = total + m;
}
console.log("Total :", total);
""", [("total vaut 255", "total === 255")], indice="À chaque tour, ajoute m à total.")
D("js", 6, "Un contact même sans email", "contact = l'email du client, ou « inconnu » s'il est vide.",
"""
const client = { nom: "Willems", email: null };
const contact = ___;
console.log(client.nom, "→", contact);
""", """
const client = { nom: "Willems", email: null };
const contact = client.email ?? "inconnu";
console.log(client.nom, "→", contact);
""", [("contact vaut « inconnu »", "contact === 'inconnu'")], indice="?? donne la valeur de droite quand celle de gauche est null.")
D("js", 7, "Ta première fonction", "Écris nettoieEmail : elle rend « inconnu » si l'email est vide (null), sinon l'email sans espaces et en minuscules.",
"""
function nettoieEmail(e) {
  ___
}
console.log(nettoieEmail("  MAES@Mail.be"), nettoieEmail(null));
""", """
function nettoieEmail(e) {
  if (e === null) return "inconnu";
  return e.trim().toLowerCase();
}
console.log(nettoieEmail("  MAES@Mail.be"), nettoieEmail(null));
""", [("« MAES@Mail.be » devient maes@mail.be", "nettoieEmail('  MAES@Mail.be') === 'maes@mail.be'"), ("null devient « inconnu »", "nettoieEmail(null) === 'inconnu'")],
indice="Deux lignes : un if pour le cas null avec return, puis le return du cas normal (défi 3).")
D("js", 8, "Trouver les clients sans email", "Garde dans sansEmail les clients dont l'email est null.",
"""
const clients = [
  { nom: "Dupont", email: " DUPONT@mail.be" },
  { nom: "Willems", email: null },
  { nom: "Claes", email: "j@mail.be" },
];
const sansEmail = ___;
console.log(sansEmail);
""", """
const clients = [
  { nom: "Dupont", email: " DUPONT@mail.be" },
  { nom: "Willems", email: null },
  { nom: "Claes", email: "j@mail.be" },
];
const sansEmail = clients.filter(c => c.email === null);
console.log(sansEmail);
""", [("un seul client sans email", "sansEmail.length === 1"), ("c'est Willems", "sansEmail[0] && sansEmail[0].nom === 'Willems'")],
pre="function nettoieEmail(e) { return e === null ? 'inconnu' : e.trim().toLowerCase(); }", indice="filter(c => condition) : c'est un WHERE.")
D("js", 9, "Sortir le rapport en JSON", "Transforme l'objet rapport en texte JSON dans la constante json.",
"""
const rapport = { manquants, total, sansEmail: sansEmail.length };
const json = ___;
console.log(json);
""", """
const rapport = { manquants, total, sansEmail: sansEmail.length };
const json = JSON.stringify(rapport);
console.log(json);
""", [("json est du texte", "typeof json === 'string'"), ("on y relit manquants = 3", "JSON.parse(json).manquants === 3")],
pre="const manquants = 3, total = 255, sansEmail = [{ nom: 'Willems' }];", indice="JSON.stringify(objet).")
D("js", 10, "Envoyer en attendant la réponse", "Complète la ligne pour ATTENDRE la fin de l'envoi avant de répondre.",
"""
const attendre = ms => new Promise(ok => setTimeout(ok, ms));
async function envoyer(json) {
  ___
  return "Rapport envoyé (" + json.length + " caractères)";
}
envoyer("{}").then(console.log);
""", """
const attendre = ms => new Promise(ok => setTimeout(ok, ms));
async function envoyer(json) {
  await attendre(200);
  return "Rapport envoyé (" + json.length + " caractères)";
}
envoyer("{}").then(console.log);
""", [("envoyer attend avant de répondre", "__async:envoyer('{}').then(r => r === 'Rapport envoyé (2 caractères)')"), ("le code utilise await", "/await\\s+attendre/.test(__code)")],
indice="await attendre(200); met la fonction en pause 200 ms.")

# ---------- Python : « Nettoyeur de fichier clients » ----------
projet("py", "Nettoyeur de fichier clients", "Un script qui charge des lignes brutes, convertit, nettoie, compte et met de côté les rejets : le cœur d'un chargement de migration, en Python.",
"""
print("=== Nettoyeur de fichier clients ===")
print("Manquants :", manquants, "·", statut)
print("Clients :", nb_clients, "· total des montants :", total)
print("Domaines :", domaines)
print("Emails propres :", [nettoie_email(c["email"]) for c in clients])
print("Sans email :", [c["nom"] for c in sans_email])
print("Chargées :", charges, "· rejets :", rejets)
""", "Nettoyeur de fichier clients")
D("py", 1, "Compter les manquants", "La source a 7 clients, la cible 4. Calcule combien manquent.",
"""
nb_source = 7
nb_cible = 4
manquants = ___
print("Manquants :", manquants)
""", """
nb_source = 7
nb_cible = 4
manquants = nb_source - nb_cible
print("Manquants :", manquants)
""", [("manquants vaut 3", "manquants == 3")], indice="Une soustraction.")
D("py", 2, "Convertir un montant", "« 120 » est du texte : range-le en entier dans montant.",
"""
brut = "120"
montant = ___
print(montant, type(montant))
""", """
brut = "120"
montant = int(brut)
print(montant, type(montant))
""", [("montant est un entier qui vaut 120", "montant == 120 and type(montant) is int")], indice="int(...).")
D("py", 3, "Nettoyer un email", "Enlève les espaces autour et mets en minuscules.",
"""
email_brut = "  Dupont@Mail.BE "
email = ___
print("[" + email + "]")
""", """
email_brut = "  Dupont@Mail.BE "
email = email_brut.strip().lower()
print("[" + email + "]")
""", [("email vaut dupont@mail.be", "email == 'dupont@mail.be'")], indice="strip() puis lower().")
D("py", 4, "Donner un statut", "statut = « OK » s'il ne manque personne, sinon « À vérifier ». Écris un if / else sur 4 lignes, ou une ligne.",
"""
___
print("Statut :", statut)
""", """
statut = "OK" if manquants == 0 else "À vérifier"
print("Statut :", statut)
""", [("statut vaut « À vérifier »", "statut == 'À vérifier'")], pre="manquants = 3",
indice="statut = \"OK\" if manquants == 0 else \"À vérifier\"")
D("py", 5, "Compter les clients", "nb_clients = le nombre d'éléments de la liste clients_noms.",
"""
clients_noms = ["Dupont", "Peeters", "Janssens", "Maes"]
nb_clients = ___
print(nb_clients, "clients")
""", """
clients_noms = ["Dupont", "Peeters", "Janssens", "Maes"]
nb_clients = len(clients_noms)
print(nb_clients, "clients")
""", [("nb_clients vaut 4", "nb_clients == 4")], indice="len(liste).")
D("py", 6, "Additionner avec une boucle", "Complète la boucle pour que total soit la somme (sans utiliser sum).",
"""
montants = [120, 80, 45, 10]
total = 0
for m in montants:
    ___
print("Total :", total)
""", """
montants = [120, 80, 45, 10]
total = 0
for m in montants:
    total += m
print("Total :", total)
""", [("total vaut 255", "total == 255")], indice="total += m (4 espaces devant, c'est dans la boucle).")
D("py", 7, "Compter par domaine", "Remplis le dictionnaire domaines : combien d'emails par domaine.",
"""
emails = ["a@mail.be", "b@gmail.com", "c@mail.be"]
domaines = {}
for e in emails:
    d = e.split("@")[1]
    ___
print(domaines)
""", """
emails = ["a@mail.be", "b@gmail.com", "c@mail.be"]
domaines = {}
for e in emails:
    d = e.split("@")[1]
    domaines[d] = domaines.get(d, 0) + 1
print(domaines)
""", [("mail.be compté 2 fois", "domaines.get('mail.be') == 2"), ("gmail.com compté 1 fois", "domaines.get('gmail.com') == 1")],
indice="domaines[d] = domaines.get(d, 0) + 1 : le GROUP BY à la main de la fiche Dictionnaires.")
D("py", 8, "Ta première fonction", "Écris nettoie_email : « inconnu » si l'email est None, sinon sans espaces et en minuscules.",
"""
def nettoie_email(e):
    ___

print(nettoie_email("  MAES@Mail.be"), nettoie_email(None))
""", """
def nettoie_email(e):
    if e is None:
        return "inconnu"
    return e.strip().lower()

print(nettoie_email("  MAES@Mail.be"), nettoie_email(None))
""", [("« MAES@Mail.be » devient maes@mail.be", "nettoie_email('  MAES@Mail.be') == 'maes@mail.be'"), ("None devient « inconnu »", "nettoie_email(None) == 'inconnu'")],
indice="Un if e is None: avec return, puis return e.strip().lower(). Attention aux 4 espaces.")
D("py", 9, "Trouver les clients sans email", "sans_email = la liste des clients dont l'email est None (en une ligne).",
"""
clients = [
    {"nom": "Dupont", "email": " DUPONT@mail.be"},
    {"nom": "Willems", "email": None},
    {"nom": "Claes", "email": "j@mail.be"},
]
sans_email = ___
print(sans_email)
""", """
clients = [
    {"nom": "Dupont", "email": " DUPONT@mail.be"},
    {"nom": "Willems", "email": None},
    {"nom": "Claes", "email": "j@mail.be"},
]
sans_email = [c for c in clients if c["email"] is None]
print(sans_email)
""", [("un seul client sans email, Willems", "len(sans_email) == 1 and sans_email[0]['nom'] == 'Willems'")],
pre="def nettoie_email(e):\n    return 'inconnu' if e is None else e.strip().lower()", indice="[c for c in clients if condition].")
D("py", 10, "Charger avec rejets", "Complète le try / except : les lignes convertibles vont dans charges, les autres dans rejets.",
"""
lignes = ["120", "80", "abc", "45"]
charges, rejets = [], []
for l in lignes:
    try:
        charges.append(int(l))
    except ValueError:
        ___
print("Chargées :", charges, "· rejets :", rejets)
""", """
lignes = ["120", "80", "abc", "45"]
charges, rejets = [], []
for l in lignes:
    try:
        charges.append(int(l))
    except ValueError:
        rejets.append(l)
print("Chargées :", charges, "· rejets :", rejets)
""", [("3 lignes chargées", "charges == [120, 80, 45]"), ("« abc » est rejetée", "rejets == ['abc']")], indice="rejets.append(l).")

# ---------- SQL : « Rapport de réconciliation » ----------
projet("sql", "Rapport de réconciliation", "Dix requêtes qui, ensemble, font le rapport de contrôle d'une migration : volumes, manquants, doublons, mapping, dédoublonnage. Le livrable type d'un Data Migration Lead.", "", "")
D("sql", 1, "Emails vides", "Compte les clients de la source qui n'ont PAS d'email.",
"SELECT COUNT(*) AS sans_email\nFROM clients_src\nWHERE email ___;", "SELECT COUNT(*) AS sans_email\nFROM clients_src\nWHERE email IS NULL;", indice="Jamais = NULL : on écrit IS NULL.")
D("sql", 2, "Les non migrés", "Liste id et nom des clients de la source absents de la cible.",
"SELECT s.id, s.nom\nFROM clients_src s\nLEFT JOIN clients_cible c ON c.id = s.id\nWHERE ___;", "SELECT s.id, s.nom\nFROM clients_src s\nLEFT JOIN clients_cible c ON c.id = s.id\nWHERE c.id IS NULL;", indice="Après un LEFT JOIN, le côté cible est NULL quand il n'y a pas de correspondance.")
D("sql", 3, "Les emails en double", "Les emails présents plus d'une fois dans la source, avec leur nombre.",
"SELECT email, COUNT(*) AS fois\nFROM clients_src\nGROUP BY email\n___;", "SELECT email, COUNT(*) AS fois\nFROM clients_src\nGROUP BY email\nHAVING COUNT(*) > 1;", indice="HAVING filtre les groupes.")
D("sql", 4, "Bien arrivés", "Les noms des clients de la source dont l'id EST dans la cible.",
"SELECT nom FROM clients_src\nWHERE id ___ (SELECT id FROM clients_cible);", "SELECT nom FROM clients_src\nWHERE id IN (SELECT id FROM clients_cible);", indice="IN (sous-requête).")
D("sql", 5, "Un statut par client", "Pour chaque client source : son nom et un statut « migré » ou « manquant ».",
"SELECT s.nom,\n  CASE WHEN ___ THEN 'manquant' ELSE 'migré' END AS statut\nFROM clients_src s\nLEFT JOIN clients_cible c ON c.id = s.id;", "SELECT s.nom,\n  CASE WHEN c.id IS NULL THEN 'manquant' ELSE 'migré' END AS statut\nFROM clients_src s\nLEFT JOIN clients_cible c ON c.id = s.id;", indice="La même condition que le défi 2, dans le CASE.")
D("sql", 6, "Le résumé en étapes", "Avec la CTE statuts, compte combien de clients par statut.",
"WITH statuts AS (\n  SELECT s.nom, CASE WHEN c.id IS NULL THEN 'manquant' ELSE 'migré' END AS statut\n  FROM clients_src s LEFT JOIN clients_cible c ON c.id = s.id\n)\nSELECT statut, COUNT(*) AS n\nFROM statuts\n___ BY statut;", "WITH statuts AS (\n  SELECT s.nom, CASE WHEN c.id IS NULL THEN 'manquant' ELSE 'migré' END AS statut\n  FROM clients_src s LEFT JOIN clients_cible c ON c.id = s.id\n)\nSELECT statut, COUNT(*) AS n\nFROM statuts\nGROUP BY statut;", indice="Le mot qui regroupe : ___ BY.")
D("sql", 7, "Dédoublonner", "Garde UNE ligne par email (la plus petite id), en complétant le filtre.",
"SELECT id, nom, email FROM (\n  SELECT id, nom, email,\n    ROW_NUMBER() OVER (PARTITION BY email ORDER BY id) AS n\n  FROM clients_src\n) WHERE ___;", "SELECT id, nom, email FROM (\n  SELECT id, nom, email,\n    ROW_NUMBER() OVER (PARTITION BY email ORDER BY id) AS n\n  FROM clients_src\n) WHERE n = 1;", indice="Le premier de chaque groupe porte le numéro 1.")
D("sql", 8, "Chiffre cumulé de Kizuna", "Pour les objets vendus, le prix et le chiffre cumulé dans l'ordre des id.",
"SELECT id, objet, prix,\n  ___ AS cumul\nFROM impressions\nWHERE vendu = 1;", "SELECT id, objet, prix,\n  SUM(prix) OVER (ORDER BY id) AS cumul\nFROM impressions\nWHERE vendu = 1;", indice="SUM(...) OVER (ORDER BY ...).")
D("sql", 9, "Les domaines", "Le domaine de chaque email non vide (ce qui suit le @).",
"SELECT nom, ___ AS domaine\nFROM clients_src\nWHERE email IS NOT NULL;", "SELECT nom, SUBSTR(email, INSTR(email, '@') + 1) AS domaine\nFROM clients_src\nWHERE email IS NOT NULL;", indice="SUBSTR(email, INSTR(email, '@') + 1).")
D("sql", 10, "La réconciliation finale", "Les lignes (id, nom, email) de la source qui ne sont pas identiques dans la cible.",
"SELECT id, nom, email FROM clients_src\n___\nSELECT id, nom, email FROM clients_cible;", "SELECT id, nom, email FROM clients_src\nEXCEPT\nSELECT id, nom, email FROM clients_cible;", indice="L'opérateur d'ensemble qui garde ce qui est à gauche et pas à droite.")

# Vague 3 (IA, Agents, Claude) : fichier à part, mêmes fonctions et mêmes vérifications.
exec(open(os.path.join(ROOT, "tools", "cours_v3.py"), encoding="utf-8").read())
# Vague 1 (Donnée et qualité) et vague 2 (Outils, Lakehouse) : mêmes fonctions et mêmes vérifications.
for _v in ("cours_v1.py", "cours_v2.py"):
    if os.path.exists(os.path.join(ROOT, "tools", _v)):
        exec(open(os.path.join(ROOT, "tools", _v), encoding="utf-8").read())

# =====================================================================================
# Exécution et vérifications
# =====================================================================================
def load_seed():
    src = open(os.path.join(ROOT, "data", "lessons.js"), encoding="utf-8").read()
    m = re.search(r"window\.SQL_SEED = `(.*?)`;", src, re.S)
    return m.group(1)

SEED = load_seed()

def run_js(code):
    with tempfile.NamedTemporaryFile("w", suffix=".js", delete=False, encoding="utf-8") as f:
        f.write(code); p = f.name
    r = subprocess.run(["node", p], capture_output=True, text=True, timeout=10)
    os.unlink(p)
    if r.returncode: raise RuntimeError(r.stderr.strip().splitlines()[-1] if r.stderr.strip() else "erreur")
    return dict(text=r.stdout.rstrip("\n"))

def run_py(code):
    r = subprocess.run([sys.executable, "-I", "-c", code], capture_output=True, text=True, timeout=10)
    if r.returncode: raise RuntimeError(r.stderr.strip().splitlines()[-1])
    return dict(text=r.stdout.rstrip("\n"))

def run_sql(code):
    db = sqlite3.connect(":memory:"); db.executescript(SEED)
    cur_ = db.execute(code)
    cols = [d[0] for d in cur_.description]; rows = [list(r) for r in cur_.fetchall()]
    return dict(cols=cols, rows=rows)

RUN = dict(js=run_js, py=run_py, sql=run_sql)
errors = []
for cid, v in COURS.items():
    ids = set()
    for f in v["fiches"]:
        if f["id"] in ids: errors.append(f"{f['id']} en double")
        ids.add(f["id"])
        for i, e in enumerate(f["ex"]):
            try:
                out = RUN[v["lang"]](e["c"])
            except Exception as ex:
                errors.append(f"{f['id']} ex{i + 1} : {ex}"); continue
            e["out"] = out
            flat = out["text"] if "text" in out else " ".join(out["cols"]) + "\n" + "\n".join(" ".join("NULL" if x is None else str(x) for x in r) for r in out["rows"])
            if e["want"] and e["want"] not in flat:
                errors.append(f"{f['id']} ex{i + 1} : l'explication annonce « {e['want']} », le résultat est :\n{flat}")
# ---------- Défis : la solution passe, le starter non, le projet assemblé tourne ----------
def js_test_script(d, code):
    T = json.dumps([[t["n"], t["e"]] for t in d["tests"]], ensure_ascii=False)
    return (d["pre"] + "\n" + code + "\n;await (async () => { const __code = " + json.dumps(code) + "; for (const [n, e] of " + T + ") { let ok = false; "
            "try { ok = e.startsWith('__async:') ? await eval(e.slice(8)) : eval(e); } catch (x) {} console.log('§' + (ok ? '✓ ' : '✗ ') + n); } })();")
def py_test_script(d, code):
    T = [[t["n"], t["e"]] for t in d["tests"]]
    return (d["pre"] + "\n" + code + "\n__code = " + repr(code) + "\nfor __n, __e in " + repr(T) + ":\n    try:\n        __ok = bool(eval(__e))\n"
            "    except Exception:\n        __ok = False\n    print('§' + ('✓ ' if __ok else '✗ ') + __n)\n")
def verdict(out_text):
    L = [l for l in out_text.splitlines() if l.startswith("§")]
    return bool(L) and all(l.startswith("§✓") for l in L)
def run_js_wrapped(code):
    return run_js("(async () => {\n" + code + "\n})().catch(e => { console.log('ERR', e.message); process.exitCode = 1; });")
for cid, v in COURS.items():
    for f in v["fiches"]:
        d = f.get("defi")
        if not d: errors.append(f"{f['id']} : pas de défi"); continue
        if "___" not in d["starter"]: errors.append(f"{d['id']} : le starter n'a pas de ___")
        if v["lang"] == "sql":
            try: d["want"] = run_sql(d["sol"])
            except Exception as ex: errors.append(f"{d['id']} : solution SQL en erreur : {ex}")
            try: run_sql(d["starter"]); errors.append(f"{d['id']} : le starter SQL s'exécute tel quel")
            except Exception: pass
            continue
        if not d["tests"]: errors.append(f"{d['id']} : pas de test")
        mk = js_test_script if v["lang"] == "js" else py_test_script
        runner = run_js_wrapped if v["lang"] == "js" else run_py
        try:
            o = runner(mk(d, d["sol"]))["text"]
            if not verdict(o): errors.append(f"{d['id']} : la solution ne passe pas ses tests :\n{o}")
        except Exception as ex: errors.append(f"{d['id']} : solution en erreur : {ex}")
        try:
            o = runner(mk(d, d["starter"]))["text"]
            if verdict(o): errors.append(f"{d['id']} : le starter passe déjà les tests")
        except Exception: pass
    P = PROJ.get(cid)
    if P and P["demo"]:
        whole = "\n".join(f["defi"]["sol"] for f in v["fiches"] if f.get("defi")) + "\n" + P["demo"]
        try:
            o = (run_js_wrapped if v["lang"] == "js" else run_py)(whole)["text"]
            if P["want"] not in o: errors.append(f"projet {cid} : la démo ne sort pas « {P['want']} »")
            P["out"] = o
        except Exception as ex: errors.append(f"projet {cid} assemblé en erreur : {ex}")
    if P: v["projet"] = {k: P[k] for k in ("name", "pitch", "demo", "out") if k in P}
blob = json.dumps(COURS, ensure_ascii=False)
if "—" in blob or "–" in blob: errors.append("tiret long interdit")
# fiches alignées sur les niveaux du grade Débutant de chaque voie
for cid, v in COURS.items():
    src = open(os.path.join(ROOT, "data", f"cursus-{cid}.js"), encoding="utf-8").read()
    m = re.search(r'"levels":\s*\[(.*?)\]', src, re.S)
    levels = re.findall(r'"([^"]+)"', m.group(1)) if m else []
    for f in v["fiches"]:
        if levels and f["lv"] <= len(levels) and f["t"] != levels[f["lv"] - 1]:
            errors.append(f"{f['id']} : titre « {f['t']} » ≠ niveau {f['lv']} de la voie « {levels[f['lv'] - 1]} »")
if errors:
    print("ÉCHEC :\n" + "\n".join(errors)); sys.exit(1)

for v in COURS.values():
    for f in v["fiches"]:
        for e in f["ex"]: e.pop("want", None)
js = ("// Onglet 学 Cours : fiches avec exemples commentés et résultats en direct (cours.js).\n"
      "// GÉNÉRÉ par tools/cours.py, qui exécute chaque exemple (node, python, sqlite sur SQL_SEED) et vérifie les explications. Modifier le script, pas ce fichier.\n"
      "window.COURS_DATA = " + json.dumps(COURS, ensure_ascii=False, indent=1) + ";\n")
open(os.path.join(ROOT, "data", "cours.js"), "w", encoding="utf-8").write(js)
print("OK", {k: len(v["fiches"]) for k, v in COURS.items()}, "fiches,", sum(len(f["ex"]) for v in COURS.values() for f in v["fiches"]), "exemples vérifiés")
