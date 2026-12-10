# Génère data/cursus-py.js : la Voie du Python en 3 grades (lire, compléter, écrire).
# Chaque réponse est vérifiée en exécutant le code avec python3 (pandas compris).
# Usage : python3 tools/cursus_py.py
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

# ---------------- Grade 1 : lire ----------------
LV1 = ["Variables et affichage", "Types : texte ou nombre", "Travailler le texte", "Conditions", "Listes",
       "Boucles", "Dictionnaires", "Fonctions", "Combiner les outils", "Erreurs et vrai script"]
R = []  # (lv, title, base, code, options, answer, explain, q, expect)
def r(lv, title, base, code, options, answer, explain, q="Qu'affiche ce code ?", expect=None):
    R.append(dict(lv=lv, title=title, base=base, code=D(code), options=options, answer=answer, explain=explain, q=q, expect=expect))

r(1, "Une variable change de valeur", "Le signe = range une valeur dans une variable. On lit de haut en bas : la dernière valeur rangée gagne.",
  """
  x = 3
  x = x + 2
  print(x)
  """, ["5", "3", "x + 2"], 0, "x vaut 3, puis on range 3 + 2 dans x. Comme un UPDATE t SET x = x + 2.")
r(1, "Afficher plusieurs valeurs", "print accepte plusieurs valeurs séparées par des virgules. Il les affiche avec un espace entre elles.",
  """
  nom = "Ana"
  age = 30
  print(nom, age)
  """, ["Ana 30", "nom age", "Ana,30"], 0, "Les virgules du print deviennent des espaces à l'affichage.")
r(1, "Copier une valeur", "b = a copie la VALEUR de a dans b à cet instant. Changer a ensuite ne change pas b.",
  """
  a = 1
  b = a
  a = 5
  print(b)
  """, ["1", "5", "a"], 0, "b a reçu 1 au moment de la copie. Pour les nombres et les textes, b vit sa vie.")

r(2, "Diviser et puissance", "/ donne toujours un nombre à virgule (float). // donne la division entière, sans les décimales. ** élève à la puissance : 2 ** 3 = 2 × 2 × 2.",
  """
  print(7 / 2)
  print(7 // 2)
  print(2 ** 3)
  """, ["3.5\n3\n8", "3.5\n3.5\n6", "3\n3\n8"], 0, "7 / 2 = 3.5 ; 7 // 2 = 3 ; 2 ** 3 = 8 (et pas 6 : ce n'est pas une multiplication). En Python, la virgule décimale s'écrit avec un point. En SQL, c'est POWER(2, 3).")
r(2, "Convertir texte et nombre", "int() transforme un texte en nombre entier. Un texte + un texte les colle. Un texte * un nombre le RÉPÈTE.",
  """
  a = "42"
  print(int(a) + 1)
  print(a + "1")
  print(a * 2)
  """, ["43\n421\n4242", "43\n421\n84", "43\n43\n84"], 0, "int(a) vaut 42, donc 43. a reste un texte : \"42\" + \"1\" = \"421\", et \"42\" * 2 = \"4242\" (répété, pas multiplié). Le piège classique d'un montant stocké en VARCHAR.")
r(2, "Coller un nombre dans un texte", "str() transforme un nombre en texte, pour pouvoir le coller avec +.",
  """
  montant = 1250
  print("Total : " + str(montant) + " €")
  """, ["Total : 1250 €", "Total : montant €", "Une erreur"], 0, "Sans str(), Python refuserait d'additionner du texte et un nombre. Comme CAST(montant AS VARCHAR) en SQL.")

r(3, "Les f-strings", "Un texte précédé de f peut contenir des {variables} : Python les remplace par leur valeur.",
  """
  nom = "João"
  n = 3
  print(f"{nom} a {n} imprimantes en tête")
  """, ["João a 3 imprimantes en tête", "{nom} a {n} imprimantes en tête", "nom a n imprimantes en tête"], 0, "Le f devant les guillemets active le remplacement. C'est la façon moderne d'écrire des messages.")
r(3, "Nettoyer un email", "Les textes ont des méthodes : .strip() enlève les espaces autour, .lower() met en minuscules, .replace(a, b) remplace chaque a par b. On peut les enchaîner, de gauche à droite.",
  """
  email = "  Ana@MAIL.be "
  print(email.strip().lower().replace(".be", ".com"))
  """, ["ana@mail.com", "Ana@MAIL.com", "ana@mail.be"], 0, "strip, puis lower, puis replace : c'est ton REPLACE(LOWER(TRIM(email)), '.be', '.com') en SQL.")
r(3, "Découper un texte", "texte[:2] prend les 2 premiers caractères. texte[-4:] prend les 4 derniers. len() compte les caractères.",
  """
  iban = "BE68539007547034"
  print(iban[:2], len(iban))
  """, ["BE 16", "BE68 16", "BE 14"], 0, "[:2] = du début jusqu'à la position 2 exclue, comme SUBSTR(iban, 1, 2). L'IBAN belge fait 16 caractères.")

r(4, "Si, sinon", "if teste une condition. Si elle est fausse, Python exécute le bloc else. Les lignes décalées appartiennent au bloc.",
  """
  montant = 80
  if montant > 100:
      print("gros")
  else:
      print("petit")
  """, ["petit", "gros", "gros\npetit"], 0, "80 > 100 est faux, donc else. C'est ton CASE WHEN montant > 100 THEN 'gros' ELSE 'petit' END.")
r(4, "Plusieurs cas avec elif", "elif (« sinon si ») ajoute des cas. Python s'arrête au PREMIER test vrai.",
  """
  note = 15
  if note >= 16:
      print("A")
  elif note >= 12:
      print("B")
  else:
      print("C")
  """, ["B", "A", "B\nC"], 0, "15 >= 16 est faux, 15 >= 12 est vrai : B, et Python ne regarde pas la suite.")
r(4, "and et or", "and : les deux conditions doivent être vraies. or : une seule suffit. == compare (un seul = range une valeur).",
  """
  age = 17
  pays = "BE"
  if age >= 18 and pays == "BE":
      print("accepté")
  else:
      print("refusé")
  """, ["refusé", "accepté", "Une erreur"], 0, "pays == \"BE\" est vrai mais age >= 18 est faux : avec and, tout est faux. Même logique qu'un WHERE avec AND.")

r(5, "Compter depuis la fin", "liste[0] est le premier élément. liste[-1] est le dernier.",
  """
  v = ["a", "b", "c"]
  print(v[-1])
  """, ["c", "a", "Une erreur"], 0, "Les index négatifs comptent depuis la fin : -1 le dernier, -2 l'avant-dernier.")
r(5, "Ajouter à une liste", ".append() ajoute un élément à la fin. len() donne la taille.",
  """
  l = [1, 2]
  l.append(5)
  print(len(l), l)
  """, ["3 [1, 2, 5]", "2 [1, 2]", "3 [5, 1, 2]"], 0, "append ajoute à la fin. Comme un INSERT d'une ligne.")
r(5, "Est-ce dans la liste ?", "x in liste répond True (vrai) ou False (faux).",
  """
  codes = ["BE", "NL", "FR"]
  print("DE" in codes)
  """, ["False", "True", "DE"], 0, "C'est ton WHERE code IN ('BE', 'NL', 'FR'), qui répond ici non.")

r(6, "range", "range(3) produit 0, 1, 2 : trois nombres, en commençant à 0. range(1, 4) commence à 1 et s'arrête AVANT 4. Et for marche aussi sur un texte : une lettre par tour.",
  """
  for i in range(1, 4):
      print(i)
  """, ["1\n2\n3", "0\n1\n2\n3", "1\n2\n3\n4"], 0, "range(début, fin) inclut le début et exclut la fin : 1, 2, 3. Le contraire d'un BETWEEN 1 AND 4 en SQL, qui inclut les deux bornes.")
r(6, "Accumuler", "On démarre un total à 0 et on ajoute chaque valeur dans la boucle. += veut dire « ajoute à ».",
  """
  total = 0
  for m in [10, 20, 5]:
      total += m
  print(total)
  """, ["35", "5", "10\n30\n35"], 0, "Le print est hors de la boucle (pas décalé) : il s'exécute une seule fois, à la fin. C'est ton SUM(m).")
r(6, "Compter avec une condition", "Une boucle peut contenir un if : on ne compte que les lignes qui respectent la condition.",
  """
  n = 0
  for s in ["ok", "ko", "ok"]:
      if s == "ok":
          n += 1
  print(n)
  """, ["2", "3", "1"], 0, "C'est SELECT COUNT(*) ... WHERE s = 'ok'.")

r(7, "Lire et ajouter une clé", "Un dictionnaire associe des clés à des valeurs, comme une ligne de table : colonne → valeur. c[\"clé\"] lit une valeur ; c[\"clé\"] = valeur AJOUTE la clé si elle n'existe pas encore. len() compte les clés.",
  """
  c = {"id": 7, "ville": "Wavre"}
  print(c["ville"])
  c["tel"] = "010"
  print(len(c))
  """, ["Wavre\n3", "Wavre\n2", "ville\n3"], 0, "c[\"ville\"] lit la colonne ville. Puis c[\"tel\"] = \"010\" crée une 3e clé : len(c) passe de 2 à 3. Comme un ALTER TABLE ADD COLUMN, mais sur une seule ligne.")
r(7, "Une clé absente", ".get(clé, défaut) renvoie le défaut si la clé n'existe pas, au lieu de planter.",
  """
  c = {"id": 7, "ville": "Wavre"}
  print(c.get("tel", "inconnu"))
  """, ["inconnu", "None", "Une erreur"], 0, "C'est ton COALESCE(tel, 'inconnu'). Avec c[\"tel\"], Python lèverait une erreur KeyError.")
r(7, "Parcourir un dictionnaire", ".items() donne les paires clé, valeur. On les récupère dans deux variables.",
  """
  stock = {"PLA": 3, "PETG": 1}
  for k, v in stock.items():
      print(k, v)
  """, ["PLA 3\nPETG 1", "PLA PETG\n3 1", "3\n1"], 0, "Chaque tour donne une paire : k reçoit la clé, v la valeur.")

r(8, "Une fonction qui renvoie", "def crée une fonction. return renvoie le résultat à celui qui l'appelle.",
  """
  def double(x):
      return x * 2

  print(double(4))
  """, ["8", "4", "x * 2"], 0, "double(4) exécute le corps avec x = 4 et renvoie 8.")
r(8, "Paramètre par défaut", "tva=21 donne une valeur par défaut : si on ne précise rien, c'est 21.",
  """
  def ttc(ht, tva=21):
      return ht * (1 + tva / 100)

  print(ttc(100))
  """, ["121.0", "121", "100"], 0, "tva vaut 21 par défaut. Le / produit un float, d'où 121.0 et pas 121.")
r(8, "print n'est pas return", "Une fonction sans return renvoie None (« rien »), même si elle affiche quelque chose.",
  """
  def f(x):
      print(x * 2)

  r = f(3)
  print(r)
  """, ["6\nNone", "6\n6", "None"], 0, "f affiche 6, mais ne renvoie rien : r vaut None. Erreur très fréquente quand on débute.")

r(9, "Une liste en une ligne", "[expression for x in liste if condition] construit une nouvelle liste. On l'appelle une compréhension de liste. Le signe % donne le reste d'une division : 7 % 2 = 1.",
  """
  print([n * 10 for n in [1, 2, 3] if n > 1])
  print([n for n in [3, 4, 9, 10] if n % 2 == 0])
  """, ["[20, 30]\n[4, 10]", "[20, 30]\n[3, 9]", "[10, 20, 30]\n[4, 10]"], 0, "C'est SELECT n * 10 FROM t WHERE n > 1, en une ligne. Puis % donne le RESTE de la division : n % 2 == 0 veut dire « n est pair », donc 4 et 10. En SQL : WHERE MOD(n, 2) = 0.")
r(9, "max, min, sum", "max(), min() et sum() travaillent sur toute une liste, comme MAX, MIN et SUM en SQL.",
  """
  notes = [12, 18, 9]
  print(max(notes) - min(notes))
  """, ["9", "18", "6"], 0, "18 - 9 = 9 : l'écart entre la meilleure et la moins bonne note.")
r(9, "Trier", "sorted() renvoie une liste triée. reverse=True trie du plus grand au plus petit. Attention : des TEXTES se trient caractère par caractère, comme dans un dictionnaire, même s'ils contiennent des chiffres.",
  """
  print(sorted([3, 1, 2], reverse=True))
  print(sorted(["9", "10", "2"]))
  """, ["[3, 2, 1]\n['10', '2', '9']", "[3, 2, 1]\n['2', '9', '10']", "[1, 2, 3]\n['10', '2', '9']"], 0, "Les nombres : ORDER BY ... DESC. Les textes : \"1\" vient avant \"2\" qui vient avant \"9\", donc \"10\" passe en premier. C'est le piège d'un ORDER BY sur une colonne VARCHAR qui contient des numéros.")

r(10, "Lire une erreur", "Quand Python ne peut pas exécuter une ligne, il s'arrête et affiche une erreur avec son type. Savoir la lire, c'est la moitié du travail.",
  """
  prix = "10"
  print(prix + 5)
  """, ["Une erreur TypeError : texte et nombre ne s'additionnent pas", "15", "105"], 0,
  "TypeError = mauvais type. prix est un texte. Solution : int(prix) + 5. En migration, c'est l'erreur de la colonne mal typée.",
  q="Que se passe-t-il ?", expect="ERR:TypeError")
r(10, "Attraper une erreur", "try essaie un bloc. Si une erreur du type indiqué arrive, Python exécute except au lieu de planter.",
  """
  try:
      print(int("abc"))
  except ValueError:
      print("valeur invalide")
  """, ["valeur invalide", "abc", "Une erreur ValueError"], 0, "int(\"abc\") lève ValueError, qui est attrapée. C'est comme ça qu'on charge un fichier sale sans tout arrêter.")
r(10, "Ton premier contrôle de migration", "Un vrai mini-script : on cherche les ids de la source absents de la cible.",
  """
  source = [1, 2, 3, 4]
  cible = [1, 2, 4]
  manquants = [i for i in source if i not in cible]
  print(len(manquants), manquants)
  """, ["1 [3]", "3 [1, 2, 4]", "1 [4]"], 0, "C'est ton LEFT JOIN cible ... WHERE cible.id IS NULL. Tu sais maintenant lire un contrôle de réconciliation en Python.")

XR = []
def xr(code, options, answer, q="Qu'affiche ce code ?", expect=None):
    XR.append(dict(code=D(code), options=options, answer=answer, q=q, expect=expect))
xr("""
x = 10
x = x * 2
x = x - 5
print(x)
""", ["15", "5", "20"], 0)
xr('print("3" * 3)', ["333", "9", "Une erreur"], 0)
xr("""
s = "Data Quality"
print(s.lower().replace(" ", "_"))
""", ["data_quality", "Data_Quality", "data quality"], 0)
xr("""
t = [5, 8, 2]
print(t[1] + t[-1])
""", ["10", "7", "13"], 0)
xr("""
for c in "abc":
    print(c.upper())
""", ["A\nB\nC", "ABC", "a\nb\nc"], 0)
xr("""
total = 0
for i in range(1, 4):
    total += i
print(total)
""", ["6", "10", "3"], 0)
xr("""
d = {"a": 1}
d["b"] = 2
print(len(d))
""", ["2", "1", "3"], 0)
xr("""
def f(a, b=2):
    return a ** b

print(f(3))
""", ["9", "6", "8"], 0)
xr("""
v = [n for n in [4, 7, 10] if n % 2 == 0]
print(v)
""", ["[4, 10]", "[7]", "[4, 7, 10]"], 0)
xr("""
x = 0
if x > 0:
    print("positif")
elif x == 0:
    print("zéro")
else:
    print("négatif")
""", ["zéro", "positif", "négatif"], 0)
xr('print(sorted(["10", "2", "33"]))', ["['10', '2', '33']", "['2', '10', '33']", "Une erreur"], 0)
xr("""
try:
    print(int("12") + int("x"))
except ValueError:
    print("erreur")
""", ["erreur", "12", "12\nerreur"], 0)


# Entraînement d'examen (ajouté le 2026-12-06 après l'examen Débutant raté) : 12 QCM inédits,
# même format que l'examen, AVEC correction, rejouables sans limite. Accent sur les niveaux 6 à 10.
XD = []
def xd(code, options, answer, explain, q="Qu'affiche ce code ?", expect=None):
    XD.append(dict(code=D(code), options=options, answer=answer, explain=explain, q=q, expect=expect))
xd("""
a = 4
b = a
a = a + 1
print(a, b)
""", ["5 4", "5 5", "4 4"], 0, "b a copié la valeur 4. Modifier a ensuite ne touche pas b.")
xd('print("7" + "3", 7 + 3)', ["73 10", "10 10", "73 73"], 0, "Deux textes se collent, deux nombres s'additionnent. Le même piège que le montant stocké en VARCHAR.")
xd("""
code = "be-1000"
print(code.upper()[:2], code[-4:])
""", ["BE 1000", "be 1000", "BE -100"], 0, "upper() puis [:2] donne BE ; [-4:] prend les 4 derniers caractères.")
xd("""
n = 0
for x in [3, 8, 5, 12]:
    if x > 4:
        n += 1
print(n)
""", ["3", "2", "4"], 0, "8, 5 et 12 dépassent 4 : n vaut 3. C'est un COUNT(*) WHERE x > 4.")
xd("""
t = []
for i in range(3):
    t.append(i * 2)
print(t)
""", ["[0, 2, 4]", "[2, 4, 6]", "[0, 1, 2]"], 0, "range(3) donne 0, 1, 2 (le 3 est exclu), multipliés par 2.")
xd("""
c = {"PLA": 3}
c["PLA"] = c["PLA"] + 2
c["ABS"] = 1
print(c)
""", ["{'PLA': 5, 'ABS': 1}", "{'PLA': 3, 'ABS': 1}", "{'PLA': 5}"], 0, "La 1re affectation met à jour PLA, la 2e AJOUTE la clé ABS.")
xd("""
c = {"id": 1}
print(c.get("ville"), c.get("ville", "?"))
""", ["None ?", "? ?", "Une erreur"], 0, ".get sans défaut renvoie None au lieu de planter. Avec un défaut, c'est ton COALESCE.")
xd("""
def f(x, y=10):
    return x + y

print(f(1), f(1, 2))
""", ["11 3", "11 12", "3 3"], 0, "Sans 2e argument, y prend 10 ; avec, il prend la valeur donnée.")
xd("""
def g(x):
    print(x + 1)

print(g(1))
""", ["2\nNone", "2\n2", "None"], 0, "g affiche 2 mais ne renvoie rien : le print extérieur affiche None. print n'est pas return.")
xd('print([x.lower() for x in ["A", "b", "C"] if x.isupper()])', ["['a', 'c']", "['a', 'b', 'c']", "['A', 'C']"], 0, "Le filtre garde A et C (en majuscules), puis lower() les transforme.")
xd('print(sorted([10, 9, 100]), sorted(["10", "9", "100"]))', ["[9, 10, 100] ['10', '100', '9']", "[9, 10, 100] ['9', '10', '100']", "[10, 100, 9] ['10', '100', '9']"], 0, "Les nombres se trient par valeur, les textes caractère par caractère : '1' avant '9'. Le piège des codes stockés en texte.")
xd("""
ok = 0
for v in ["12", "x", "3"]:
    try:
        ok += int(v)
    except ValueError:
        print("rejet", v)
print(ok)
""", ["rejet x\n15", "15", "rejet x\n123"], 0, "La ligne sale est rejetée et signalée, les autres sont additionnées : 12 + 3. C'est un chargement avec table de rejets.")

# Renfort du 2026-12-07 (examen Débutant pas encore repassé) : 3 QCM de plus sur les conditions, les listes et les erreurs.
xd("""
note = 15
if note >= 18:
    print("A")
elif note >= 12:
    print("B")
elif note >= 10:
    print("C")
else:
    print("D")
""", ["B", "C", "B\nC"], 0, "Python s'arrête à la PREMIÈRE condition vraie : 15 >= 12, donc B, et les elif suivants sont ignorés. Comme un CASE WHEN qui prend la première branche qui colle.")
xd("""
l = [4, 7, 1, 9]
print(l[-1], l[1:3], len(l))
""", ["9 [7, 1] 4", "9 [7, 1, 9] 4", "1 [4, 7] 4"], 0, "l[-1] est le dernier, l[1:3] prend les positions 1 et 2 (la 3 est exclue).")
xd("""
lignes = ["10", "", "5"]
total = 0
for v in lignes:
    if v == "":
        continue
    total += int(v)
print(total)
""", ["15", "Une erreur", "105"], 0, "continue saute la ligne vide sans planter : int(\"\") aurait levé une erreur. C'est ton WHERE col <> '' avant le CAST.")

# Renfort du 2026-12-10 (examen Débutant raté à 8/12 le 2026-12-09) : 4 QCM de plus sur la division, les textes, la boucle while et les booléens.
xd("""
print(7 // 2, 7 % 2, 7 / 2)
""", ["3 1 3.5", "3.5 1 3.5", "3 1 3"], 0, "// donne la division entière (3), % le reste (1), / la division normale (3.5). En SQL, 7 / 2 entre deux entiers donne souvent 3 : attention aux moyennes.")
xd("""
ligne = "BE;1000;Bruxelles"
morceaux = ligne.split(";")
print(len(morceaux), morceaux[1])
""", ["3 1000", "3 BE", "2 1000"], 0, "split(\";\") coupe en 3 morceaux numérotés 0, 1, 2 : morceaux[1] est le 2e, 1000. C'est la lecture d'un CSV ligne par ligne.")
xd("""
stock = 3
while stock > 0:
    stock = stock - 1
print(stock)
""", ["0", "1", "-1"], 0, "La boucle tourne tant que stock > 0 : 3, 2, 1, puis s'arrête quand stock vaut 0. print est hors de la boucle, il n'affiche qu'une fois.")
xd("""
age = 17
pays = "BE"
print(age >= 18 or pays == "BE", age >= 18 and pays == "BE")
""", ["True False", "False False", "True True"], 0, "or : une seule condition vraie suffit (pays == \"BE\"). and : il faut les deux, et age >= 18 est faux. Même logique que OR et AND dans un WHERE.")

# ---------------- Grade 2 : compléter ----------------
LV2 = ["Texte : découper et recoller", "Valeurs vides", "Boucles plus fines", "Une table en Python", "Compter et grouper",
       "Trier", "Fonctions utiles", "Erreurs et validation", "Ensembles et réconciliation", "pandas, ton SQL en Python"]
C = []
def c(lv, title, base, code, want, options, answer, explain, pandas=False):
    C.append(dict(lv=lv, title=title, base=base, code=D(code), want=D(want), options=options, answer=answer, explain=explain, pandas=pandas))

c(1, "split : découper une ligne", "texte.split(\";\") découpe un texte à chaque ; et renvoie une liste.",
  """
  ligne = "Ana;Wavre;30"
  champs = ligne.___(";")
  print(champs[1])
  """, "Wavre", ["split", "strip", "join"], 0, "split découpe : [\"Ana\", \"Wavre\", \"30\"], et [1] prend le 2e champ. C'est ainsi qu'on lit un CSV à la main.")
c(1, "join : recoller", "\"-\".join(liste) recolle les éléments d'une liste de textes avec - entre eux.",
  """
  print("-".___(["2026", "12", "04"]))
  """, "2026-12-04", ["join", "split", "replace"], 0, "join est l'inverse de split. Pratique pour fabriquer une date ISO ou une clé composée.")
c(1, "replace : remplacer", "texte.replace(a, b) remplace chaque a par b.",
  """
  tel = "0470 12 34 56"
  print(tel.___(" ", ""))
  """, "0470123456", ["replace", "strip", "split"], 0, "Remplacer les espaces par rien : un nettoyage de numéro classique avant migration.")

c(2, "Un texte vide", "Un texte vide \"\", 0, une liste vide et None comptent comme faux dans un if. not inverse.",
  """
  email = ""
  if ___:
      print("manquant")
  else:
      print("ok")
  """, "manquant", ["not email", "email", "email == None"], 0, "not email est vrai quand email est vide. Attention : \"\" n'est pas None, d'où l'échec de la 3e option. Comme '' et NULL en SQL.")
c(2, "Tester None", "Pour tester None, on écrit is None (et pas == None, même si ça marche).",
  """
  v = None
  print(v ___ None)
  """, "True", ["is", "in", "="], 0, "is None est le test officiel. C'est ton IS NULL.")
c(2, "Pair ou impair", "% donne le reste d'une division. n % 2 vaut 0 pour un nombre pair.",
  """
  x = 7
  if x % 2 ___ 0:
      print("pair")
  else:
      print("impair")
  """, "impair", ["==", "!=", "="], 0, "7 % 2 vaut 1, donc x % 2 == 0 est faux : impair. Un seul = dans un if provoque une erreur de syntaxe.")

c(3, "while : tant que", "while répète tant que la condition est vraie. Attention à bien la faire évoluer, sinon la boucle ne s'arrête jamais.",
  """
  n = 1
  while n ___ 100:
      n = n * 2
  print(n)
  """, "128", ["<", ">", "=="], 0, "On double tant que n < 100 : 1, 2, 4, ... 64, 128. À 128, la condition est fausse et on sort.")
c(3, "enumerate : la position en plus", "enumerate(liste) donne à chaque tour la position et la valeur.",
  """
  for i, nom in ___(["Ana", "Bob"]):
      print(i, nom)
  """, "0 Ana\n1 Bob", ["enumerate", "range", "zip"], 0, "enumerate numérote à partir de 0. Comme un ROW_NUMBER() - 1.")
c(3, "break : sortir tout de suite", "break arrête la boucle immédiatement. continue passe au tour suivant.",
  """
  for x in [3, 12, 15]:
      if x > 10:
          print("trouvé", x)
          ___
  """, "trouvé 12", ["break", "continue", "pass"], 0, "break sort au premier trouvé. Avec continue ou pass, 15 serait aussi affiché.")

c(4, "Une liste de lignes", "Une liste de dictionnaires, c'est une table : chaque dictionnaire est une ligne.",
  """
  clients = [{"nom": "Ana", "ville": "Wavre"}, {"nom": "Bob", "ville": "Gand"}]
  for c in clients:
      print(c___)
  """, "Ana\nBob", ["[\"nom\"]", ".nom", "[0]"], 0, "On lit une colonne avec [\"nom\"]. .nom marche en JavaScript, pas sur un dictionnaire Python.")
c(4, "Filtrer la table", "Une compréhension de liste avec if, c'est un SELECT ... WHERE sur ta table.",
  """
  clients = [{"nom": "Ana", "ville": "Wavre"}, {"nom": "Bob", "ville": "Gand"}]
  wavre = [c["nom"] for c in clients if c["ville"] ___ "Wavre"]
  print(wavre)
  """, "['Ana']", ["==", "!=", "<"], 0, "SELECT nom FROM clients WHERE ville = 'Wavre'.")
c(4, "Ajouter une colonne", "On ajoute une clé à chaque dictionnaire : c'est un ALTER TABLE + UPDATE.",
  """
  clients = [{"nom": "Ana"}, {"nom": "Bob"}]
  for c in clients:
      c["pays"] = ___
  print(clients[1]["pays"])
  """, "BE", ["\"BE\"", "BE", "[\"BE\"]"], 0, "Sans guillemets, BE serait un nom de variable inconnue (NameError). Avec des crochets, ce serait une liste.")

c(5, "Compter par valeur", "dict.get(clé, 0) + 1 : la recette pour compter. C'est un GROUP BY ... COUNT(*) fait main.",
  """
  villes = ["Wavre", "Gand", "Wavre"]
  compte = {}
  for v in villes:
      compte[v] = compte.get(v, ___) + 1
  print(compte)
  """, "{'Wavre': 2, 'Gand': 1}", ["0", "1", "None"], 0, "La première fois, la clé n'existe pas : get renvoie 0, puis + 1. Avec 1, chaque compte serait gonflé d'un.")
c(5, "Counter, le compteur tout fait", "collections.Counter compte tout seul. .most_common(n) donne les n valeurs les plus fréquentes.",
  """
  from collections import Counter
  villes = ["Wavre", "Gand", "Wavre"]
  print(Counter(villes).___(1))
  """, "[('Wavre', 2)]", ["most_common", "count", "max"], 0, "Ta requête GROUP BY ville ORDER BY COUNT(*) DESC LIMIT 1, en une ligne.")
c(5, "Sommer par clé", "Même recette que pour compter, mais on ajoute une quantité au lieu de 1.",
  """
  ventes = [("PLA", 10), ("PETG", 5), ("PLA", 7)]
  tot = {}
  for mat, q in ventes:
      tot[mat] = tot.get(mat, 0) ___ q
  print(tot)
  """, "{'PLA': 17, 'PETG': 5}", ["+", "-", "*"], 0, "GROUP BY mat avec SUM(q). Le motif get(..., 0) + valeur revient partout en data.")

c(6, "Trier par une colonne", "sorted(lignes, key=lambda x: x[\"v\"]) trie selon la colonne v. lambda crée une mini-fonction en une ligne.",
  """
  prix = [{"p": "A", "v": 30}, {"p": "B", "v": 10}]
  print([x["p"] for x in sorted(prix, key=___)])
  """, "['B', 'A']", ["lambda x: x[\"v\"]", "x[\"v\"]", "\"v\""], 0, "key attend une fonction qui dit sur quoi trier. C'est ton ORDER BY v.")
c(6, "Du plus grand au plus petit", "reverse=True inverse l'ordre du tri.",
  """
  prix = [{"p": "A", "v": 30}, {"p": "B", "v": 10}]
  print([x["p"] for x in sorted(prix, key=lambda x: x["v"], reverse=___)])
  """, "['A', 'B']", ["True", "False", "None"], 0, "ORDER BY v DESC. reverse attend True ou False.")
c(6, "Trier sans tenir compte des majuscules", "Par défaut, les majuscules passent avant les minuscules. key=str.lower compare tout en minuscules.",
  """
  noms = ["bob", "Ana", "Carl", "dan"]
  print(sorted(noms, key=str.___))
  """, "['Ana', 'bob', 'Carl', 'dan']", ["lower", "swapcase", "len"], 0, "Sans key, on obtiendrait Ana, Carl, bob, dan : un tri « faux » pour un humain. Un vrai sujet de data quality.")

c(7, "Renvoyer deux valeurs", "return a, b renvoie deux valeurs. On les récupère avec x, y = f().",
  """
  def stats(l):
      return min(l), ___

  mn, mx = stats([4, 9, 1])
  print(mn, mx)
  """, "1 9", ["max(l)", "l[-1]", "sorted(l)"], 0, "La fonction renvoie le min et le max. l[-1] donnerait le dernier élément (1), pas le plus grand.")
c(7, "Une fonction qui teste", "Une fonction peut renvoyer directement le résultat d'un test : True ou False.",
  """
  def ok(email):
      return "@" ___ email

  print(ok("a@b.be"), ok("ab"))
  """, "True False", ["in", "not in", "=="], 0, "\"@\" in email répond vrai si l'arobase est présente. Ta première règle de qualité en Python.")
c(7, "Enchaîner dans une fonction", "On peut enchaîner des méthodes dans un return.",
  """
  def nettoie(s):
      return s.strip().___()

  print(nettoie("  WAVRE "))
  """, "wavre", ["lower", "upper", "title"], 0, "strip puis lower : la normalisation standard avant une comparaison de clés.")

c(8, "try / except dans une fonction", "On attrape le bon type d'erreur : int(\"x\") lève ValueError.",
  """
  def to_int(s):
      try:
          return int(s)
      except ___:
          return None

  print(to_int("x"))
  """, "None", ["ValueError", "TypeError", "KeyError"], 0, "Avec un autre type d'erreur, ValueError ne serait pas attrapée et le programme planterait.")
c(8, "Une clé qui manque", "Lire une clé absente d'un dictionnaire lève KeyError.",
  """
  d = {"a": 1}
  try:
      print(d["b"])
  except ___:
      print("clé absente")
  """, "clé absente", ["KeyError", "IndexError", "ValueError"], 0, "KeyError pour un dictionnaire, IndexError pour une position de liste qui n'existe pas.")
c(8, "Ignorer les lignes sales", "Dans une boucle, continue passe à la ligne suivante sans s'arrêter.",
  """
  montants = ["10", "x", "5"]
  ok = []
  for m in montants:
      try:
          ok.append(int(m))
      except ValueError:
          ___
  print(sum(ok))
  """, "15", ["continue", "break", "return"], 0, "continue saute la ligne sale et poursuit. break arrêterait tout à la première erreur (total 10).")

c(9, "La différence", "Un set (ensemble) n'a pas de doublons. a - b donne ce qui est dans a mais pas dans b.",
  """
  source = {1, 2, 3, 4}
  cible = {2, 3, 5}
  print(sorted(source ___ cible))
  """, "[1, 4]", ["-", "&", "|"], 0, "Les manquants de la migration. & donnerait l'intersection (dans les deux), | l'union.")
c(9, "Dédoublonner", "set(liste) supprime les doublons. C'est ton SELECT DISTINCT.",
  """
  ids = [3, 1, 3, 2, 1]
  print(len(___(ids)))
  """, "3", ["set", "list", "sorted"], 0, "Il reste 1, 2 et 3 : 3 valeurs distinctes, comme COUNT(DISTINCT id).")
c(9, "zip : avancer en parallèle", "zip(a, b) parcourt deux listes en même temps, élément par élément.",
  """
  noms = ["Ana", "Bob"]
  ages = [30, 25]
  for n, a in ___(noms, ages):
      print(n, a)
  """, "Ana 30\nBob 25", ["zip", "enumerate", "range"], 0, "zip colle les deux listes ligne à ligne, comme une jointure sur la position.")

c(10, "Filtrer un DataFrame", "pandas range les données en tableau (DataFrame). df[df[\"col\"] > x] garde les lignes qui respectent la condition.",
  """
  import pandas as pd
  df = pd.DataFrame({"ville": ["Wavre", "Gand", "Wavre"], "montant": [10, 20, 5]})
  print(df[df["montant"] ___ 8]["ville"].tolist())
  """, "['Wavre', 'Gand']", [">", "<", "=="], 0, "SELECT ville FROM df WHERE montant > 8.", pandas=True)
c(10, "groupby", "df.groupby(\"col\")[\"autre\"].sum() : ton GROUP BY avec SUM.",
  """
  import pandas as pd
  df = pd.DataFrame({"ville": ["Wavre", "Gand", "Wavre"], "montant": [10, 20, 5]})
  print(df.groupby("ville")["montant"].___().to_dict())
  """, "{'Gand': 20, 'Wavre': 15}", ["sum", "count", "max"], 0, "SELECT ville, SUM(montant) FROM df GROUP BY ville. pandas trie les groupes par ordre alphabétique.", pandas=True)
c(10, "Les valeurs distinctes", ".unique() donne les valeurs distinctes d'une colonne, dans l'ordre d'apparition.",
  """
  import pandas as pd
  df = pd.DataFrame({"ville": ["Wavre", "Gand", "Wavre"]})
  print(df["ville"].___().tolist())
  """, "['Wavre', 'Gand']", ["unique", "value_counts", "sort_values"], 0, "SELECT DISTINCT ville. value_counts compterait chaque ville, sort_values trierait sans dédoublonner.", pandas=True)

XC = []
def xc(code, want, options, answer, pandas=False):
    XC.append(dict(code=D(code), want=D(want), options=options, answer=answer, pandas=pandas))
xc("""
parts = [p for p in "a,b,,c".split(",") if ___]
print(parts)
""", "['a', 'b', 'c']", ["p", "not p", "p == \"\""], 0)
xc("""
print(" ".join(w.___() for w in "data quality lead".split()))
""", "Data Quality Lead", ["capitalize", "upper", "lower"], 0)
xc("""
n = 0
while n ___ 3:
    n += 1
print(n)
""", "3", ["<", "<=", ">"], 0)
xc("""
rows = [{"id": 1, "ok": True}, {"id": 2, "ok": False}]
print([r["id"] for r in rows if ___])
""", "[2]", ["not r[\"ok\"]", "r[\"ok\"]", "r[\"id\"] == 1"], 0)
xc("""
c = {}
for m in ["PLA", "PLA", "ABS"]:
    c[m] = c.___(m, 0) + 1
print(c["PLA"])
""", "2", ["get", "keys", "count"], 0)
xc("""
print(sorted([("b", 2), ("a", 3)], key=lambda t: t[___]))
""", "[('b', 2), ('a', 3)]", ["1", "0", "2"], 0)
xc("""
def f(x):
    ___ x * x

print(f(4))
""", "16", ["return", "print", "yield"], 0)
xc("""
try:
    print(1 / 0)
except ___:
    print("division")
""", "division", ["ZeroDivisionError", "ValueError", "TypeError"], 0)
xc("""
a = {1, 2}
b = {2, 3}
print(sorted(a ___ b))
""", "[1, 2, 3]", ["|", "&", "-"], 0)
xc("""
for i, v in ___(["x", "y"], start=1):
    print(i, v)
""", "1 x\n2 y", ["enumerate", "zip", "range"], 0)
xc("""
import pandas as pd
df = pd.DataFrame({"montant": [10, 20, 5]})
print(df["montant"].___())
""", "35", ["sum", "mean", "count"], 0, pandas=True)
xc("""
s = "BE68 5390"
print(s.replace(" ", "")[___])
""", "BE", [":2", "2:", "2"], 0)

# ---------------- Grade 3 : écrire ----------------
LV3 = ["Tes premières fonctions", "Nettoyer du texte", "Décider", "Boucles et listes", "Dictionnaires",
       "Requêtes sur une table", "Trier et classer", "Valider les données", "Réconcilier", "pandas en vrai"]
W = []
def w(lv, title, base, task, starter, tests, hint, solution, pkgs=None):
    W.append(dict(lv=lv, title=title, base=base, task=task, starter=D(starter) + "\n", tests=D(tests), hint=hint, solution=D(solution), pkgs=pkgs))

w(1, "Aire d'un plateau", "def nom(paramètres): puis return. Le code de la fonction est décalé de 4 espaces.",
  "Écris aire(l, h) qui renvoie l'aire d'un rectangle (l fois h).",
  "def aire(l, h):\n    # à toi\n    pass",
  "assert aire(2, 3) == 6\nassert aire(10, 0) == 0", "return l * h",
  "def aire(l, h):\n    return l * h")
w(1, "Prix TVA comprise", "round(x, 2) arrondit à 2 décimales.",
  "Écris ttc(ht) qui renvoie le prix TVA 21 % comprise, arrondi à 2 décimales.",
  "def ttc(ht):\n    # à toi\n    pass",
  "assert ttc(100) == 121\nassert ttc(9.99) == 12.09", "return round(ht * 1.21, 2)",
  "def ttc(ht):\n    return round(ht * 1.21, 2)")
w(1, "Initiales", "texte[0] donne la première lettre. On colle avec + ou une f-string.",
  "Écris initiales(prenom, nom) qui renvoie par exemple \"J.B.\" pour João Barqueiro.",
  "def initiales(prenom, nom):\n    # à toi\n    pass",
  "assert initiales('João', 'Barqueiro') == 'J.B.'\nassert initiales('ana', 'lima') == 'A.L.'", "Pense à .upper() sur chaque lettre : f\"{prenom[0].upper()}.{nom[0].upper()}.\"",
  "def initiales(prenom, nom):\n    return f\"{prenom[0].upper()}.{nom[0].upper()}.\"")

w(2, "Normaliser un téléphone", "Tu peux enchaîner plusieurs .replace().",
  "Écris normalise_tel(s) qui enlève les espaces, les points et les / d'un numéro.",
  "def normalise_tel(s):\n    # à toi\n    pass",
  "assert normalise_tel('0470 12.34/56') == '0470123456'\nassert normalise_tel('010 22 33 44') == '010223344'", "s.replace(' ', '').replace('.', '').replace('/', '')",
  "def normalise_tel(s):\n    return s.replace(' ', '').replace('.', '').replace('/', '')")
w(2, "Masquer un IBAN (RGPD)", "texte[:4] = les 4 premiers caractères, texte[-4:] = les 4 derniers. \"*\" * 3 donne \"***\".",
  "Écris masque_iban(s) qui garde les 4 premiers et les 4 derniers caractères, et remplace tout le milieu par des *.",
  "def masque_iban(s):\n    # à toi\n    pass",
  "assert masque_iban('BE68539007547034') == 'BE68********7034'\nassert len(masque_iban('BE68539007547034')) == 16", "s[:4] + '*' * (len(s) - 8) + s[-4:]",
  "def masque_iban(s):\n    return s[:4] + '*' * (len(s) - 8) + s[-4:]")
w(2, "Fabriquer un slug", "Un slug est un identifiant propre pour une URL ou un nom de fichier.",
  "Écris slug(titre) : enlève les espaces autour, met en minuscules et remplace les espaces par des -.",
  "def slug(titre):\n    # à toi\n    pass",
  "assert slug(' Data Quality Lead ') == 'data-quality-lead'\nassert slug('Kizuna') == 'kizuna'", "titre.strip().lower().replace(' ', '-')",
  "def slug(titre):\n    return titre.strip().lower().replace(' ', '-')")

w(3, "Catégoriser un montant", "if / elif / else, testés dans l'ordre.",
  "Écris categorie(m) : \"petit\" si m < 100, \"moyen\" si m < 1000, sinon \"gros\".",
  "def categorie(m):\n    # à toi\n    pass",
  "assert categorie(50) == 'petit'\nassert categorie(100) == 'moyen'\nassert categorie(999) == 'moyen'\nassert categorie(5000) == 'gros'", "if m < 100: return 'petit' puis elif m < 1000: ...",
  "def categorie(m):\n    if m < 100:\n        return 'petit'\n    elif m < 1000:\n        return 'moyen'\n    return 'gros'")
w(3, "Un âge plausible", "On peut écrire 0 <= a <= 120 en une seule comparaison.",
  "Écris age_valide(a) qui renvoie True si a est entre 0 et 120 inclus, sinon False.",
  "def age_valide(a):\n    # à toi\n    pass",
  "assert age_valide(0) is True\nassert age_valide(120) is True\nassert age_valide(-1) is False\nassert age_valide(150) is False", "return 0 <= a <= 120",
  "def age_valide(a):\n    return 0 <= a <= 120")
w(3, "Statut d'un comptage", "Un contrôle de migration compare le nombre de lignes source et cible.",
  "Écris statut(src, cible) : \"OK\" si égaux, \"MANQUANT\" si cible < src, sinon \"EN TROP\".",
  "def statut(src, cible):\n    # à toi\n    pass",
  "assert statut(10, 10) == 'OK'\nassert statut(10, 8) == 'MANQUANT'\nassert statut(10, 12) == 'EN TROP'", "if src == cible: ... elif cible < src: ...",
  "def statut(src, cible):\n    if src == cible:\n        return 'OK'\n    if cible < src:\n        return 'MANQUANT'\n    return 'EN TROP'")

w(4, "Total sans sum()", "Un accumulateur : total = 0, puis total += x dans la boucle.",
  "Écris total(liste) qui additionne les nombres SANS utiliser sum().",
  "def total(liste):\n    # à toi\n    pass",
  "assert total([1, 2, 3]) == 6\nassert total([]) == 0", "t = 0 ; for x in liste: t += x ; return t",
  "def total(liste):\n    t = 0\n    for x in liste:\n        t += x\n    return t")
w(4, "Garder les positifs", "Une nouvelle liste, remplie avec append dans une boucle, ou une compréhension de liste.",
  "Écris positifs(liste) qui renvoie seulement les nombres strictement positifs, dans le même ordre.",
  "def positifs(liste):\n    # à toi\n    pass",
  "assert positifs([3, -1, 0, 5]) == [3, 5]\nassert positifs([]) == []", "[x for x in liste if x > 0]",
  "def positifs(liste):\n    return [x for x in liste if x > 0]")
w(4, "Une moyenne sûre", "Diviser par len() d'une liste vide plante (ZeroDivisionError). On teste d'abord.",
  "Écris moyenne(liste) qui renvoie la moyenne, ou 0 si la liste est vide.",
  "def moyenne(liste):\n    # à toi\n    pass",
  "assert moyenne([10, 20]) == 15\nassert moyenne([]) == 0", "if not liste: return 0, puis sum(liste) / len(liste)",
  "def moyenne(liste):\n    if not liste:\n        return 0\n    return sum(liste) / len(liste)")

w(5, "Compter par ville", "La recette : d[k] = d.get(k, 0) + 1.",
  "Écris compte_villes(villes) qui renvoie un dictionnaire ville → nombre d'apparitions.",
  "def compte_villes(villes):\n    d = {}\n    # à toi\n    return d",
  "assert compte_villes(['Wavre', 'Gand', 'Wavre']) == {'Wavre': 2, 'Gand': 1}\nassert compte_villes([]) == {}", "for v in villes: d[v] = d.get(v, 0) + 1",
  "def compte_villes(villes):\n    d = {}\n    for v in villes:\n        d[v] = d.get(v, 0) + 1\n    return d")
w(5, "Une table de correspondance", "Une table de mapping (ancien code → nouveau code) est un dictionnaire.",
  "Écris convertit(codes, mapping) qui remplace chaque code par sa valeur dans mapping, et garde \"INCONNU\" si le code n'y est pas.",
  "def convertit(codes, mapping):\n    # à toi\n    pass",
  "assert convertit(['A', 'B', 'Z'], {'A': 'AUTO', 'B': 'HABITATION'}) == ['AUTO', 'HABITATION', 'INCONNU']", "[mapping.get(c, 'INCONNU') for c in codes]",
  "def convertit(codes, mapping):\n    return [mapping.get(c, 'INCONNU') for c in codes]")
w(5, "Inverser un dictionnaire", "for k, v in d.items() donne chaque paire.",
  "Écris inverse(d) qui renvoie un dictionnaire où les valeurs deviennent les clés et inversement.",
  "def inverse(d):\n    # à toi\n    pass",
  "assert inverse({'BE': 'Belgique', 'NL': 'Pays-Bas'}) == {'Belgique': 'BE', 'Pays-Bas': 'NL'}", "{v: k for k, v in d.items()}",
  "def inverse(d):\n    return {v: k for k, v in d.items()}")

w(6, "WHERE", "Une table = une liste de dictionnaires.",
  "Écris filtre(rows, ville) qui renvoie les lignes dont la clé \"ville\" vaut ville.",
  "def filtre(rows, ville):\n    # à toi\n    pass",
  "R = [{'id': 1, 'ville': 'Wavre'}, {'id': 2, 'ville': 'Gand'}, {'id': 3, 'ville': 'Wavre'}]\nassert filtre(R, 'Wavre') == [R[0], R[2]]\nassert filtre(R, 'Liège') == []", "[r for r in rows if r['ville'] == ville]",
  "def filtre(rows, ville):\n    return [r for r in rows if r['ville'] == ville]")
w(6, "SELECT une colonne", "On parcourt les lignes et on garde une seule clé.",
  "Écris colonne(rows, nom) qui renvoie la liste des valeurs de la colonne nom.",
  "def colonne(rows, nom):\n    # à toi\n    pass",
  "R = [{'id': 1, 'm': 10}, {'id': 2, 'm': 5}]\nassert colonne(R, 'm') == [10, 5]\nassert colonne(R, 'id') == [1, 2]", "[r[nom] for r in rows]",
  "def colonne(rows, nom):\n    return [r[nom] for r in rows]")
w(6, "GROUP BY + SUM", "Même recette que pour compter, avec une valeur au lieu de 1.",
  "Écris total_par(rows, cle, val) qui renvoie un dictionnaire valeur de cle → somme de val.",
  "def total_par(rows, cle, val):\n    d = {}\n    # à toi\n    return d",
  "R = [{'mat': 'PLA', 'g': 10}, {'mat': 'PETG', 'g': 5}, {'mat': 'PLA', 'g': 7}]\nassert total_par(R, 'mat', 'g') == {'PLA': 17, 'PETG': 5}", "for r in rows: d[r[cle]] = d.get(r[cle], 0) + r[val]",
  "def total_par(rows, cle, val):\n    d = {}\n    for r in rows:\n        d[r[cle]] = d.get(r[cle], 0) + r[val]\n    return d")

w(7, "Top N", "sorted(..., key=lambda r: r['montant'], reverse=True) puis [:n].",
  "Écris top(rows, n) qui renvoie les n lignes au plus gros \"montant\", du plus grand au plus petit.",
  "def top(rows, n):\n    # à toi\n    pass",
  "R = [{'id': 1, 'montant': 50}, {'id': 2, 'montant': 200}, {'id': 3, 'montant': 120}]\nassert [r['id'] for r in top(R, 2)] == [2, 3]\nassert top(R, 0) == []", "sorted(rows, key=lambda r: r['montant'], reverse=True)[:n]",
  "def top(rows, n):\n    return sorted(rows, key=lambda r: r['montant'], reverse=True)[:n]")
w(7, "Tri alphabétique humain", "key=str.lower ignore les majuscules.",
  "Écris trie_noms(noms) qui trie sans tenir compte des majuscules.",
  "def trie_noms(noms):\n    # à toi\n    pass",
  "assert trie_noms(['bob', 'Ana', 'Carl']) == ['Ana', 'bob', 'Carl']", "sorted(noms, key=str.lower)",
  "def trie_noms(noms):\n    return sorted(noms, key=str.lower)")
w(7, "Classement", "Un dictionnaire nom → score. sorted(d, key=d.get) trie les clés selon leur valeur.",
  "Écris classement(scores) qui renvoie la liste des noms, du meilleur score au moins bon.",
  "def classement(scores):\n    # à toi\n    pass",
  "assert classement({'Ana': 12, 'Bob': 18, 'Zoé': 15}) == ['Bob', 'Zoé', 'Ana']", "sorted(scores, key=scores.get, reverse=True)",
  "def classement(scores):\n    return sorted(scores, key=scores.get, reverse=True)")

w(8, "Un nombre à la belge", "En Belgique, on écrit souvent 12,5. float() attend 12.5.",
  "Écris to_float(s) : remplace la virgule par un point et convertit en float. Renvoie None si ce n'est pas un nombre.",
  "def to_float(s):\n    # à toi\n    pass",
  "assert to_float('12,5') == 12.5\nassert to_float('3') == 3.0\nassert to_float('abc') is None", "try: return float(s.replace(',', '.')) except ValueError: return None",
  "def to_float(s):\n    try:\n        return float(s.replace(',', '.'))\n    except ValueError:\n        return None")
w(8, "Règle de qualité : email", "texte.count(\"@\") compte les @. texte.split(\"@\") coupe en deux morceaux.",
  "Écris email_ok(s) : True si s contient exactement un @ et un point dans la partie après le @.",
  "def email_ok(s):\n    # à toi\n    pass",
  "assert email_ok('ana@mail.be') is True\nassert email_ok('ana@mail') is False\nassert email_ok('a@b@c.be') is False\nassert email_ok('ana.mail.be') is False", "if s.count('@') != 1: return False, puis '.' in s.split('@')[1]",
  "def email_ok(s):\n    if s.count('@') != 1:\n        return False\n    return '.' in s.split('@')[1]")
w(8, "Lister les lignes en défaut", "r.get(\"email\") renvoie None si la clé manque. not None et not \"\" sont vrais.",
  "Écris sans_email(rows) qui renvoie la liste des id dont l'email est absent ou vide.",
  "def sans_email(rows):\n    # à toi\n    pass",
  "R = [{'id': 1, 'email': 'a@b.be'}, {'id': 2, 'email': ''}, {'id': 3}]\nassert sans_email(R) == [2, 3]", "[r['id'] for r in rows if not r.get('email')]",
  "def sans_email(rows):\n    return [r['id'] for r in rows if not r.get('email')]")

w(9, "Les manquants", "set(a) - set(b) : ce qui est dans a et pas dans b.",
  "Écris manquants(src, cible) qui renvoie, triés, les id de src absents de cible.",
  "def manquants(src, cible):\n    # à toi\n    pass",
  "assert manquants([1, 2, 3, 4], [4, 1]) == [2, 3]\nassert manquants([1], [1]) == []", "sorted(set(src) - set(cible))",
  "def manquants(src, cible):\n    return sorted(set(src) - set(cible))")
w(9, "Les doublons", "Compte chaque id avec un dictionnaire, puis garde ceux vus plus d'une fois.",
  "Écris doublons(ids) qui renvoie, triés, les id présents plus d'une fois.",
  "def doublons(ids):\n    # à toi\n    pass",
  "assert doublons([3, 1, 3, 2, 1, 3]) == [1, 3]\nassert doublons([1, 2]) == []", "Compte avec d.get(i, 0) + 1, puis sorted(k for k, n in d.items() if n > 1)",
  "def doublons(ids):\n    d = {}\n    for i in ids:\n        d[i] = d.get(i, 0) + 1\n    return sorted(k for k, n in d.items() if n > 1)")
w(9, "Les écarts de montant", "Deux dictionnaires id → montant. d.get(k) renvoie None si l'id manque.",
  "Écris ecarts(src, cible) qui renvoie un dictionnaire id → (montant src, montant cible) pour chaque id où les deux diffèrent (un id absent compte comme None).",
  "def ecarts(src, cible):\n    # à toi\n    pass",
  "assert ecarts({1: 10, 2: 20, 3: 5}, {1: 10, 2: 25, 4: 7}) == {2: (20, 25), 3: (5, None), 4: (None, 7)}\nassert ecarts({}, {}) == {}", "Parcours set(src) | set(cible) et compare src.get(k) avec cible.get(k)",
  "def ecarts(src, cible):\n    out = {}\n    for k in set(src) | set(cible):\n        if src.get(k) != cible.get(k):\n            out[k] = (src.get(k), cible.get(k))\n    return out")

w(10, "Compter avec pandas", "df.groupby(\"ville\").size() compte les lignes par ville. .to_dict() transforme le résultat en dictionnaire. Premier lancement : pandas se télécharge (~15 s).",
  "Écris nb_par_ville(df) qui renvoie un dictionnaire ville → nombre de lignes.",
  "import pandas as pd\n\ndef nb_par_ville(df):\n    # à toi\n    pass",
  "df = pd.DataFrame({'ville': ['Wavre', 'Gand', 'Wavre']})\nassert nb_par_ville(df) == {'Gand': 1, 'Wavre': 2}", "return df.groupby('ville').size().to_dict()",
  "import pandas as pd\n\ndef nb_par_ville(df):\n    return df.groupby('ville').size().to_dict()", pkgs=["pandas"])
w(10, "Nettoyer avec pandas", "df[\"col\"].str.strip().str.lower() nettoie toute une colonne d'un coup. df.drop_duplicates(subset=[\"col\"]) supprime les doublons.",
  "Écris nettoie(df) : normalise la colonne email (strip + lower), supprime les doublons d'email et renvoie le DataFrame.",
  "import pandas as pd\n\ndef nettoie(df):\n    # à toi\n    return df",
  "df = pd.DataFrame({'id': [1, 2, 3], 'email': [' Ana@Mail.be', 'ana@mail.be ', 'bob@x.be']})\nr = nettoie(df)\nassert r['email'].tolist() == ['ana@mail.be', 'bob@x.be']\nassert r['id'].tolist() == [1, 3]", "df['email'] = df['email'].str.strip().str.lower(), puis return df.drop_duplicates(subset=['email'])",
  "import pandas as pd\n\ndef nettoie(df):\n    df = df.copy()\n    df['email'] = df['email'].str.strip().str.lower()\n    return df.drop_duplicates(subset=['email'])", pkgs=["pandas"])
w(10, "Réconcilier avec pandas", "df[\"id\"].isin(liste) répond True/False ligne par ligne. ~ inverse le test.",
  "Écris absents(src, cible) qui renvoie la liste des id de src absents de cible (deux DataFrames avec une colonne id).",
  "import pandas as pd\n\ndef absents(src, cible):\n    # à toi\n    pass",
  "s = pd.DataFrame({'id': [1, 2, 3, 4]})\nc = pd.DataFrame({'id': [1, 4]})\nassert absents(s, c) == [2, 3]", "src[~src['id'].isin(cible['id'])]['id'].tolist()",
  "import pandas as pd\n\ndef absents(src, cible):\n    return src[~src['id'].isin(cible['id'])]['id'].tolist()", pkgs=["pandas"])

XW = []
def xw(title, task, starter, tests, solution):
    XW.append(dict(title=title, task=task, starter=D(starter) + "\n", tests=D(tests), solution=D(solution)))
xw("Rapport de qualité", "Écris rapport(rows) qui renvoie {\"total\": nombre de lignes, \"sans_email\": lignes sans email ou email vide, \"doublons\": nombre de lignes en trop à cause d'un email répété}. Compare les emails après strip + lower.",
   "def rapport(rows):\n    # à toi\n    pass",
   "R = [{'id': 1, 'email': 'Ana@mail.be'}, {'id': 2, 'email': ' ana@mail.be'}, {'id': 3, 'email': ''}, {'id': 4}, {'id': 5, 'email': 'bob@x.be'}, {'id': 6, 'email': 'ANA@mail.be'}]\nassert rapport(R) == {'total': 6, 'sans_email': 2, 'doublons': 2}\nassert rapport([]) == {'total': 0, 'sans_email': 0, 'doublons': 0}",
   "def rapport(rows):\n    vus = {}\n    sans = 0\n    for r in rows:\n        e = (r.get('email') or '').strip().lower()\n        if not e:\n            sans += 1\n            continue\n        vus[e] = vus.get(e, 0) + 1\n    return {'total': len(rows), 'sans_email': sans, 'doublons': sum(n - 1 for n in vus.values())}")
xw("Migrer un ancien format", "Écris migre(rows) : chaque ligne {\"NOM\": ..., \"TEL\": ...} devient {\"nom\": nom sans espaces autour avec une majuscule au début (.title()), \"tel\": seulement les chiffres}. Ignore les lignes sans NOM ou avec un NOM vide.",
   "def migre(rows):\n    # à toi\n    pass",
   "R = [{'NOM': ' ana lima ', 'TEL': '0470 12.34'}, {'NOM': '', 'TEL': '1'}, {'TEL': '2'}, {'NOM': 'BOB', 'TEL': '+32 10/22'}]\nassert migre(R) == [{'nom': 'Ana Lima', 'tel': '04701234'}, {'nom': 'Bob', 'tel': '321022'}]",
   "def migre(rows):\n    out = []\n    for r in rows:\n        nom = (r.get('NOM') or '').strip()\n        if not nom:\n            continue\n        tel = ''.join(ch for ch in r.get('TEL', '') if ch.isdigit())\n        out.append({'nom': nom.title(), 'tel': tel})\n    return out")
xw("Réconciliation complète", "Écris reconcilie(src, cible), deux listes de lignes {\"id\", \"montant\"}. Renvoie {\"manquants\": id de src absents de cible, \"en_trop\": id de cible absents de src, \"ecarts\": id présents des deux côtés avec un montant différent}, chaque liste triée.",
   "def reconcilie(src, cible):\n    # à toi\n    pass",
   "S = [{'id': 1, 'montant': 10}, {'id': 2, 'montant': 20}, {'id': 3, 'montant': 30}]\nC = [{'id': 1, 'montant': 10}, {'id': 3, 'montant': 31}, {'id': 9, 'montant': 5}]\nassert reconcilie(S, C) == {'manquants': [2], 'en_trop': [9], 'ecarts': [3]}\nassert reconcilie([], []) == {'manquants': [], 'en_trop': [], 'ecarts': []}",
   "def reconcilie(src, cible):\n    s = {r['id']: r['montant'] for r in src}\n    c = {r['id']: r['montant'] for r in cible}\n    return {'manquants': sorted(set(s) - set(c)), 'en_trop': sorted(set(c) - set(s)), 'ecarts': sorted(k for k in set(s) & set(c) if s[k] != c[k])}")

# ---------------- Vérifications ----------------
def check_read(item, tag):
    got = run(item["code"])
    exp = item["expect"] or item["options"][item["answer"]]
    if got != exp:
        errors.append(f"{tag}: attendu {exp!r}, obtenu {got!r}")
    if not item["expect"]:
        for j, o in enumerate(item["options"]):
            if j != item["answer"] and o == got:
                errors.append(f"{tag}: option {j} identique à la bonne")
    if len(set(item["options"])) != len(item["options"]):
        errors.append(f"{tag}: options en double")

def check_fill(item, tag):
    assert item["code"].count("___") == 1, tag
    for j, o in enumerate(item["options"]):
        got = run(item["code"].replace("___", o))
        if j == item["answer"] and got != item["want"]:
            errors.append(f"{tag}: bonne option donne {got!r} au lieu de {item['want']!r}")
        if j != item["answer"] and got == item["want"]:
            errors.append(f"{tag}: option fausse {o!r} donne aussi le bon résultat")

def check_write(item, tag):
    if run(item["solution"] + "\n" + item["tests"]) != "":
        errors.append(f"{tag}: la solution ne passe pas les tests : {run(item['solution'] + chr(10) + item['tests'])}")
    if run(item["starter"] + "\n" + item["tests"]) == "":
        errors.append(f"{tag}: le code de départ passe déjà les tests")

for i, x in enumerate(R): check_read(x, f"lire {x['lv']}.{x['title']}")
for i, x in enumerate(XR): check_read(x, f"examen lire {i + 1}")
for i, x in enumerate(XD): check_read(x, f"entraînement {i + 1}")
assert len(XD) >= 12, len(XD)
for x in XD:
    if any(x["code"] == y["code"] for y in XR + R): errors.append("entraînement non inédit")
for i, x in enumerate(C): check_fill(x, f"compléter {x['lv']}.{x['title']}")
for i, x in enumerate(XC): check_fill(x, f"examen compléter {i + 1}")
for i, x in enumerate(W): check_write(x, f"écrire {x['lv']}.{x['title']}")
for i, x in enumerate(XW): check_write(x, f"examen écrire {i + 1}")
for name, arr in (("lire", R), ("compléter", C), ("écrire", W)):
    assert len(arr) == 30, (name, len(arr))
    for lv in range(1, 11):
        assert sum(1 for x in arr if x["lv"] == lv) == 3, (name, lv)
if errors:
    print("\n".join(errors)); sys.exit(1)

# ---------------- Export JS ----------------
def ids(prefix, arr):
    n = {}
    for x in arr:
        n[x["lv"]] = n.get(x["lv"], 0) + 1
        x["id"] = f"{prefix}{x['lv']:02d}{'abc'[n[x['lv']] - 1]}"

ids("vr", R); ids("vc", C); ids("vw", W)
grade1 = dict(n=1, key="vpy1", name="Débutant", verb="Lire le code", kanji="初", color="--fin", levels=LV1,
              intro="Tu lis du code et tu prédis ce qu'il fait. 10 niveaux, une notion par leçon, avec le pont vers le SQL. À la fin : l'examen de passage, 12 questions jamais vues, 10 bonnes réponses pour obtenir le grade.",
              lessons=[dict(id=x["id"], lv=x["lv"], title=x["title"], quiz=True, base=x["base"], code=x["code"], q=x["q"], options=x["options"], answer=x["answer"], explain=x["explain"]) for x in R],
              exam=dict(kind="quiz", pass_=10, items=[dict(code=x["code"], q=x["q"], options=x["options"], answer=x["answer"]) for x in XR]),
              drill=[dict(code=x["code"], q=x["q"], options=x["options"], answer=x["answer"], explain=x["explain"]) for x in XD])
grade2 = dict(n=2, key="vpy2", name="Intermédiaire", verb="Compléter le code", kanji="中", color="--ai", levels=LV2,
              intro="Le code a un trou ___ : tu choisis le morceau qui donne le résultat attendu. Les mauvaises options donnent un autre résultat ou une erreur, toutes vérifiées. Examen final : 12 trous inédits, 10 bonnes réponses pour passer.",
              lessons=[dict(id=x["id"], lv=x["lv"], title=x["title"], quiz=True, base=x["base"], code=x["code"], want=x["want"], q="Que mets-tu à la place de ___ ?", options=x["options"], answer=x["answer"], explain=x["explain"]) for x in C],
              exam=dict(kind="quiz", pass_=10, items=[dict(code=x["code"], want=x["want"], q="Que mets-tu à la place de ___ ?", options=x["options"], answer=x["answer"]) for x in XC]))
grade3 = dict(n=3, key="vpy3", name="Master", verb="Écrire le code", kanji="上", color="--accent", levels=LV3, runner="py",
              intro="C'est toi qui écris. Chaque exercice est vérifié par des tests, exécutés dans ton téléphone avec le vrai Python. Examen final : 3 scripts de data quality et de migration, sans indice. Les réussir = diplôme de maître.",
              lessons=[dict(id=x["id"], lv=x["lv"], title=x["title"], base=x["base"], task=x["task"], starter=x["starter"], tests=x["tests"], hint=x["hint"], **({"pkgs": x["pkgs"]} if x["pkgs"] else {})) for x in W],
              exam=dict(kind="write", pass_=3, items=[dict(id=f"xw{i + 1}", title=x["title"], task=x["task"], starter=x["starter"], tests=x["tests"]) for i, x in enumerate(XW)]))
for g in (grade1, grade2, grade3):
    g["exam"]["pass"] = g["exam"].pop("pass_")
cursus = dict(name="Voie du Python", kanji="道", color="--fin", stat="data", diploma="免許皆伝", grades=[grade1, grade2, grade3])
js = ("// Voie du Python : 3 grades (lire, compléter, écrire), 10 niveaux de 3 leçons, un examen de passage par grade.\n"
      "// GÉNÉRÉ par tools/cursus_py.py (toutes les réponses y sont vérifiées en exécutant le code). Modifier le script, pas ce fichier.\n"
      "window.CURSUS = window.CURSUS || {};\nwindow.CURSUS.py = " + json.dumps(cursus, ensure_ascii=False, indent=1) + ";\n")
open(os.path.join(ROOT, "data", "cursus-py.js"), "w").write(js)
print("OK", len(R), len(XR), len(XD), len(C), len(XC), len(W), len(XW))
