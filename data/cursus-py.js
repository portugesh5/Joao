// Voie du Python : 3 grades (lire, compléter, écrire), 10 niveaux de 3 leçons, un examen de passage par grade.
// GÉNÉRÉ par tools/cursus_py.py (toutes les réponses y sont vérifiées en exécutant le code). Modifier le script, pas ce fichier.
window.CURSUS = window.CURSUS || {};
window.CURSUS.py = {
 "name": "Voie du Python",
 "kanji": "道",
 "color": "--fin",
 "stat": "data",
 "diploma": "免許皆伝",
 "grades": [
  {
   "n": 1,
   "key": "vpy1",
   "name": "Débutant",
   "verb": "Lire le code",
   "kanji": "初",
   "color": "--fin",
   "levels": [
    "Variables et affichage",
    "Types : texte ou nombre",
    "Travailler le texte",
    "Conditions",
    "Listes",
    "Boucles",
    "Dictionnaires",
    "Fonctions",
    "Combiner les outils",
    "Erreurs et vrai script"
   ],
   "intro": "Tu lis du code et tu prédis ce qu'il fait. 10 niveaux, une notion par leçon, avec le pont vers le SQL. À la fin : l'examen de passage, 12 questions jamais vues, 10 bonnes réponses pour obtenir le grade.",
   "lessons": [
    {
     "id": "vr01a",
     "lv": 1,
     "title": "Une variable change de valeur",
     "quiz": true,
     "base": "Le signe = range une valeur dans une variable. On lit de haut en bas : la dernière valeur rangée gagne.",
     "code": "x = 3\nx = x + 2\nprint(x)",
     "q": "Qu'affiche ce code ?",
     "options": [
      "5",
      "3",
      "x + 2"
     ],
     "answer": 0,
     "explain": "x vaut 3, puis on range 3 + 2 dans x. Comme un UPDATE t SET x = x + 2."
    },
    {
     "id": "vr01b",
     "lv": 1,
     "title": "Afficher plusieurs valeurs",
     "quiz": true,
     "base": "print accepte plusieurs valeurs séparées par des virgules. Il les affiche avec un espace entre elles.",
     "code": "nom = \"Ana\"\nage = 30\nprint(nom, age)",
     "q": "Qu'affiche ce code ?",
     "options": [
      "Ana 30",
      "nom age",
      "Ana,30"
     ],
     "answer": 0,
     "explain": "Les virgules du print deviennent des espaces à l'affichage."
    },
    {
     "id": "vr01c",
     "lv": 1,
     "title": "Copier une valeur",
     "quiz": true,
     "base": "b = a copie la VALEUR de a dans b à cet instant. Changer a ensuite ne change pas b.",
     "code": "a = 1\nb = a\na = 5\nprint(b)",
     "q": "Qu'affiche ce code ?",
     "options": [
      "1",
      "5",
      "a"
     ],
     "answer": 0,
     "explain": "b a reçu 1 au moment de la copie. Pour les nombres et les textes, b vit sa vie."
    },
    {
     "id": "vr02a",
     "lv": 2,
     "title": "Diviser et puissance",
     "quiz": true,
     "base": "/ donne toujours un nombre à virgule (float). // donne la division entière, sans les décimales. ** élève à la puissance : 2 ** 3 = 2 × 2 × 2.",
     "code": "print(7 / 2)\nprint(7 // 2)\nprint(2 ** 3)",
     "q": "Qu'affiche ce code ?",
     "options": [
      "3.5\n3\n8",
      "3.5\n3.5\n6",
      "3\n3\n8"
     ],
     "answer": 0,
     "explain": "7 / 2 = 3.5 ; 7 // 2 = 3 ; 2 ** 3 = 8 (et pas 6 : ce n'est pas une multiplication). En Python, la virgule décimale s'écrit avec un point. En SQL, c'est POWER(2, 3)."
    },
    {
     "id": "vr02b",
     "lv": 2,
     "title": "Convertir texte et nombre",
     "quiz": true,
     "base": "int() transforme un texte en nombre entier. Un texte + un texte les colle. Un texte * un nombre le RÉPÈTE.",
     "code": "a = \"42\"\nprint(int(a) + 1)\nprint(a + \"1\")\nprint(a * 2)",
     "q": "Qu'affiche ce code ?",
     "options": [
      "43\n421\n4242",
      "43\n421\n84",
      "43\n43\n84"
     ],
     "answer": 0,
     "explain": "int(a) vaut 42, donc 43. a reste un texte : \"42\" + \"1\" = \"421\", et \"42\" * 2 = \"4242\" (répété, pas multiplié). Le piège classique d'un montant stocké en VARCHAR."
    },
    {
     "id": "vr02c",
     "lv": 2,
     "title": "Coller un nombre dans un texte",
     "quiz": true,
     "base": "str() transforme un nombre en texte, pour pouvoir le coller avec +.",
     "code": "montant = 1250\nprint(\"Total : \" + str(montant) + \" €\")",
     "q": "Qu'affiche ce code ?",
     "options": [
      "Total : 1250 €",
      "Total : montant €",
      "Une erreur"
     ],
     "answer": 0,
     "explain": "Sans str(), Python refuserait d'additionner du texte et un nombre. Comme CAST(montant AS VARCHAR) en SQL."
    },
    {
     "id": "vr03a",
     "lv": 3,
     "title": "Les f-strings",
     "quiz": true,
     "base": "Un texte précédé de f peut contenir des {variables} : Python les remplace par leur valeur.",
     "code": "nom = \"João\"\nn = 3\nprint(f\"{nom} a {n} imprimantes en tête\")",
     "q": "Qu'affiche ce code ?",
     "options": [
      "João a 3 imprimantes en tête",
      "{nom} a {n} imprimantes en tête",
      "nom a n imprimantes en tête"
     ],
     "answer": 0,
     "explain": "Le f devant les guillemets active le remplacement. C'est la façon moderne d'écrire des messages."
    },
    {
     "id": "vr03b",
     "lv": 3,
     "title": "Nettoyer un email",
     "quiz": true,
     "base": "Les textes ont des méthodes : .strip() enlève les espaces autour, .lower() met en minuscules, .replace(a, b) remplace chaque a par b. On peut les enchaîner, de gauche à droite.",
     "code": "email = \"  Ana@MAIL.be \"\nprint(email.strip().lower().replace(\".be\", \".com\"))",
     "q": "Qu'affiche ce code ?",
     "options": [
      "ana@mail.com",
      "Ana@MAIL.com",
      "ana@mail.be"
     ],
     "answer": 0,
     "explain": "strip, puis lower, puis replace : c'est ton REPLACE(LOWER(TRIM(email)), '.be', '.com') en SQL."
    },
    {
     "id": "vr03c",
     "lv": 3,
     "title": "Découper un texte",
     "quiz": true,
     "base": "texte[:2] prend les 2 premiers caractères. texte[-4:] prend les 4 derniers. len() compte les caractères.",
     "code": "iban = \"BE68539007547034\"\nprint(iban[:2], len(iban))",
     "q": "Qu'affiche ce code ?",
     "options": [
      "BE 16",
      "BE68 16",
      "BE 14"
     ],
     "answer": 0,
     "explain": "[:2] = du début jusqu'à la position 2 exclue, comme SUBSTR(iban, 1, 2). L'IBAN belge fait 16 caractères."
    },
    {
     "id": "vr04a",
     "lv": 4,
     "title": "Si, sinon",
     "quiz": true,
     "base": "if teste une condition. Si elle est fausse, Python exécute le bloc else. Les lignes décalées appartiennent au bloc.",
     "code": "montant = 80\nif montant > 100:\n    print(\"gros\")\nelse:\n    print(\"petit\")",
     "q": "Qu'affiche ce code ?",
     "options": [
      "petit",
      "gros",
      "gros\npetit"
     ],
     "answer": 0,
     "explain": "80 > 100 est faux, donc else. C'est ton CASE WHEN montant > 100 THEN 'gros' ELSE 'petit' END."
    },
    {
     "id": "vr04b",
     "lv": 4,
     "title": "Plusieurs cas avec elif",
     "quiz": true,
     "base": "elif (« sinon si ») ajoute des cas. Python s'arrête au PREMIER test vrai.",
     "code": "note = 15\nif note >= 16:\n    print(\"A\")\nelif note >= 12:\n    print(\"B\")\nelse:\n    print(\"C\")",
     "q": "Qu'affiche ce code ?",
     "options": [
      "B",
      "A",
      "B\nC"
     ],
     "answer": 0,
     "explain": "15 >= 16 est faux, 15 >= 12 est vrai : B, et Python ne regarde pas la suite."
    },
    {
     "id": "vr04c",
     "lv": 4,
     "title": "and et or",
     "quiz": true,
     "base": "and : les deux conditions doivent être vraies. or : une seule suffit. == compare (un seul = range une valeur).",
     "code": "age = 17\npays = \"BE\"\nif age >= 18 and pays == \"BE\":\n    print(\"accepté\")\nelse:\n    print(\"refusé\")",
     "q": "Qu'affiche ce code ?",
     "options": [
      "refusé",
      "accepté",
      "Une erreur"
     ],
     "answer": 0,
     "explain": "pays == \"BE\" est vrai mais age >= 18 est faux : avec and, tout est faux. Même logique qu'un WHERE avec AND."
    },
    {
     "id": "vr05a",
     "lv": 5,
     "title": "Compter depuis la fin",
     "quiz": true,
     "base": "liste[0] est le premier élément. liste[-1] est le dernier.",
     "code": "v = [\"a\", \"b\", \"c\"]\nprint(v[-1])",
     "q": "Qu'affiche ce code ?",
     "options": [
      "c",
      "a",
      "Une erreur"
     ],
     "answer": 0,
     "explain": "Les index négatifs comptent depuis la fin : -1 le dernier, -2 l'avant-dernier."
    },
    {
     "id": "vr05b",
     "lv": 5,
     "title": "Ajouter à une liste",
     "quiz": true,
     "base": ".append() ajoute un élément à la fin. len() donne la taille.",
     "code": "l = [1, 2]\nl.append(5)\nprint(len(l), l)",
     "q": "Qu'affiche ce code ?",
     "options": [
      "3 [1, 2, 5]",
      "2 [1, 2]",
      "3 [5, 1, 2]"
     ],
     "answer": 0,
     "explain": "append ajoute à la fin. Comme un INSERT d'une ligne."
    },
    {
     "id": "vr05c",
     "lv": 5,
     "title": "Est-ce dans la liste ?",
     "quiz": true,
     "base": "x in liste répond True (vrai) ou False (faux).",
     "code": "codes = [\"BE\", \"NL\", \"FR\"]\nprint(\"DE\" in codes)",
     "q": "Qu'affiche ce code ?",
     "options": [
      "False",
      "True",
      "DE"
     ],
     "answer": 0,
     "explain": "C'est ton WHERE code IN ('BE', 'NL', 'FR'), qui répond ici non."
    },
    {
     "id": "vr06a",
     "lv": 6,
     "title": "range",
     "quiz": true,
     "base": "range(3) produit 0, 1, 2 : trois nombres, en commençant à 0. range(1, 4) commence à 1 et s'arrête AVANT 4. Et for marche aussi sur un texte : une lettre par tour.",
     "code": "for i in range(1, 4):\n    print(i)",
     "q": "Qu'affiche ce code ?",
     "options": [
      "1\n2\n3",
      "0\n1\n2\n3",
      "1\n2\n3\n4"
     ],
     "answer": 0,
     "explain": "range(début, fin) inclut le début et exclut la fin : 1, 2, 3. Le contraire d'un BETWEEN 1 AND 4 en SQL, qui inclut les deux bornes."
    },
    {
     "id": "vr06b",
     "lv": 6,
     "title": "Accumuler",
     "quiz": true,
     "base": "On démarre un total à 0 et on ajoute chaque valeur dans la boucle. += veut dire « ajoute à ».",
     "code": "total = 0\nfor m in [10, 20, 5]:\n    total += m\nprint(total)",
     "q": "Qu'affiche ce code ?",
     "options": [
      "35",
      "5",
      "10\n30\n35"
     ],
     "answer": 0,
     "explain": "Le print est hors de la boucle (pas décalé) : il s'exécute une seule fois, à la fin. C'est ton SUM(m)."
    },
    {
     "id": "vr06c",
     "lv": 6,
     "title": "Compter avec une condition",
     "quiz": true,
     "base": "Une boucle peut contenir un if : on ne compte que les lignes qui respectent la condition.",
     "code": "n = 0\nfor s in [\"ok\", \"ko\", \"ok\"]:\n    if s == \"ok\":\n        n += 1\nprint(n)",
     "q": "Qu'affiche ce code ?",
     "options": [
      "2",
      "3",
      "1"
     ],
     "answer": 0,
     "explain": "C'est SELECT COUNT(*) ... WHERE s = 'ok'."
    },
    {
     "id": "vr07a",
     "lv": 7,
     "title": "Lire et ajouter une clé",
     "quiz": true,
     "base": "Un dictionnaire associe des clés à des valeurs, comme une ligne de table : colonne → valeur. c[\"clé\"] lit une valeur ; c[\"clé\"] = valeur AJOUTE la clé si elle n'existe pas encore. len() compte les clés.",
     "code": "c = {\"id\": 7, \"ville\": \"Wavre\"}\nprint(c[\"ville\"])\nc[\"tel\"] = \"010\"\nprint(len(c))",
     "q": "Qu'affiche ce code ?",
     "options": [
      "Wavre\n3",
      "Wavre\n2",
      "ville\n3"
     ],
     "answer": 0,
     "explain": "c[\"ville\"] lit la colonne ville. Puis c[\"tel\"] = \"010\" crée une 3e clé : len(c) passe de 2 à 3. Comme un ALTER TABLE ADD COLUMN, mais sur une seule ligne."
    },
    {
     "id": "vr07b",
     "lv": 7,
     "title": "Une clé absente",
     "quiz": true,
     "base": ".get(clé, défaut) renvoie le défaut si la clé n'existe pas, au lieu de planter.",
     "code": "c = {\"id\": 7, \"ville\": \"Wavre\"}\nprint(c.get(\"tel\", \"inconnu\"))",
     "q": "Qu'affiche ce code ?",
     "options": [
      "inconnu",
      "None",
      "Une erreur"
     ],
     "answer": 0,
     "explain": "C'est ton COALESCE(tel, 'inconnu'). Avec c[\"tel\"], Python lèverait une erreur KeyError."
    },
    {
     "id": "vr07c",
     "lv": 7,
     "title": "Parcourir un dictionnaire",
     "quiz": true,
     "base": ".items() donne les paires clé, valeur. On les récupère dans deux variables.",
     "code": "stock = {\"PLA\": 3, \"PETG\": 1}\nfor k, v in stock.items():\n    print(k, v)",
     "q": "Qu'affiche ce code ?",
     "options": [
      "PLA 3\nPETG 1",
      "PLA PETG\n3 1",
      "3\n1"
     ],
     "answer": 0,
     "explain": "Chaque tour donne une paire : k reçoit la clé, v la valeur."
    },
    {
     "id": "vr08a",
     "lv": 8,
     "title": "Une fonction qui renvoie",
     "quiz": true,
     "base": "def crée une fonction. return renvoie le résultat à celui qui l'appelle.",
     "code": "def double(x):\n    return x * 2\n\nprint(double(4))",
     "q": "Qu'affiche ce code ?",
     "options": [
      "8",
      "4",
      "x * 2"
     ],
     "answer": 0,
     "explain": "double(4) exécute le corps avec x = 4 et renvoie 8."
    },
    {
     "id": "vr08b",
     "lv": 8,
     "title": "Paramètre par défaut",
     "quiz": true,
     "base": "tva=21 donne une valeur par défaut : si on ne précise rien, c'est 21.",
     "code": "def ttc(ht, tva=21):\n    return ht * (1 + tva / 100)\n\nprint(ttc(100))",
     "q": "Qu'affiche ce code ?",
     "options": [
      "121.0",
      "121",
      "100"
     ],
     "answer": 0,
     "explain": "tva vaut 21 par défaut. Le / produit un float, d'où 121.0 et pas 121."
    },
    {
     "id": "vr08c",
     "lv": 8,
     "title": "print n'est pas return",
     "quiz": true,
     "base": "Une fonction sans return renvoie None (« rien »), même si elle affiche quelque chose.",
     "code": "def f(x):\n    print(x * 2)\n\nr = f(3)\nprint(r)",
     "q": "Qu'affiche ce code ?",
     "options": [
      "6\nNone",
      "6\n6",
      "None"
     ],
     "answer": 0,
     "explain": "f affiche 6, mais ne renvoie rien : r vaut None. Erreur très fréquente quand on débute."
    },
    {
     "id": "vr09a",
     "lv": 9,
     "title": "Une liste en une ligne",
     "quiz": true,
     "base": "[expression for x in liste if condition] construit une nouvelle liste. On l'appelle une compréhension de liste. Le signe % donne le reste d'une division : 7 % 2 = 1.",
     "code": "print([n * 10 for n in [1, 2, 3] if n > 1])\nprint([n for n in [3, 4, 9, 10] if n % 2 == 0])",
     "q": "Qu'affiche ce code ?",
     "options": [
      "[20, 30]\n[4, 10]",
      "[20, 30]\n[3, 9]",
      "[10, 20, 30]\n[4, 10]"
     ],
     "answer": 0,
     "explain": "C'est SELECT n * 10 FROM t WHERE n > 1, en une ligne. Puis % donne le RESTE de la division : n % 2 == 0 veut dire « n est pair », donc 4 et 10. En SQL : WHERE MOD(n, 2) = 0."
    },
    {
     "id": "vr09b",
     "lv": 9,
     "title": "max, min, sum",
     "quiz": true,
     "base": "max(), min() et sum() travaillent sur toute une liste, comme MAX, MIN et SUM en SQL.",
     "code": "notes = [12, 18, 9]\nprint(max(notes) - min(notes))",
     "q": "Qu'affiche ce code ?",
     "options": [
      "9",
      "18",
      "6"
     ],
     "answer": 0,
     "explain": "18 - 9 = 9 : l'écart entre la meilleure et la moins bonne note."
    },
    {
     "id": "vr09c",
     "lv": 9,
     "title": "Trier",
     "quiz": true,
     "base": "sorted() renvoie une liste triée. reverse=True trie du plus grand au plus petit. Attention : des TEXTES se trient caractère par caractère, comme dans un dictionnaire, même s'ils contiennent des chiffres.",
     "code": "print(sorted([3, 1, 2], reverse=True))\nprint(sorted([\"9\", \"10\", \"2\"]))",
     "q": "Qu'affiche ce code ?",
     "options": [
      "[3, 2, 1]\n['10', '2', '9']",
      "[3, 2, 1]\n['2', '9', '10']",
      "[1, 2, 3]\n['10', '2', '9']"
     ],
     "answer": 0,
     "explain": "Les nombres : ORDER BY ... DESC. Les textes : \"1\" vient avant \"2\" qui vient avant \"9\", donc \"10\" passe en premier. C'est le piège d'un ORDER BY sur une colonne VARCHAR qui contient des numéros."
    },
    {
     "id": "vr10a",
     "lv": 10,
     "title": "Lire une erreur",
     "quiz": true,
     "base": "Quand Python ne peut pas exécuter une ligne, il s'arrête et affiche une erreur avec son type. Savoir la lire, c'est la moitié du travail.",
     "code": "prix = \"10\"\nprint(prix + 5)",
     "q": "Que se passe-t-il ?",
     "options": [
      "Une erreur TypeError : texte et nombre ne s'additionnent pas",
      "15",
      "105"
     ],
     "answer": 0,
     "explain": "TypeError = mauvais type. prix est un texte. Solution : int(prix) + 5. En migration, c'est l'erreur de la colonne mal typée."
    },
    {
     "id": "vr10b",
     "lv": 10,
     "title": "Attraper une erreur",
     "quiz": true,
     "base": "try essaie un bloc. Si une erreur du type indiqué arrive, Python exécute except au lieu de planter.",
     "code": "try:\n    print(int(\"abc\"))\nexcept ValueError:\n    print(\"valeur invalide\")",
     "q": "Qu'affiche ce code ?",
     "options": [
      "valeur invalide",
      "abc",
      "Une erreur ValueError"
     ],
     "answer": 0,
     "explain": "int(\"abc\") lève ValueError, qui est attrapée. C'est comme ça qu'on charge un fichier sale sans tout arrêter."
    },
    {
     "id": "vr10c",
     "lv": 10,
     "title": "Ton premier contrôle de migration",
     "quiz": true,
     "base": "Un vrai mini-script : on cherche les ids de la source absents de la cible.",
     "code": "source = [1, 2, 3, 4]\ncible = [1, 2, 4]\nmanquants = [i for i in source if i not in cible]\nprint(len(manquants), manquants)",
     "q": "Qu'affiche ce code ?",
     "options": [
      "1 [3]",
      "3 [1, 2, 4]",
      "1 [4]"
     ],
     "answer": 0,
     "explain": "C'est ton LEFT JOIN cible ... WHERE cible.id IS NULL. Tu sais maintenant lire un contrôle de réconciliation en Python."
    }
   ],
   "exam": {
    "kind": "quiz",
    "items": [
     {
      "code": "x = 10\nx = x * 2\nx = x - 5\nprint(x)",
      "q": "Qu'affiche ce code ?",
      "options": [
       "15",
       "5",
       "20"
      ],
      "answer": 0
     },
     {
      "code": "print(\"3\" * 3)",
      "q": "Qu'affiche ce code ?",
      "options": [
       "333",
       "9",
       "Une erreur"
      ],
      "answer": 0
     },
     {
      "code": "s = \"Data Quality\"\nprint(s.lower().replace(\" \", \"_\"))",
      "q": "Qu'affiche ce code ?",
      "options": [
       "data_quality",
       "Data_Quality",
       "data quality"
      ],
      "answer": 0
     },
     {
      "code": "t = [5, 8, 2]\nprint(t[1] + t[-1])",
      "q": "Qu'affiche ce code ?",
      "options": [
       "10",
       "7",
       "13"
      ],
      "answer": 0
     },
     {
      "code": "for c in \"abc\":\n    print(c.upper())",
      "q": "Qu'affiche ce code ?",
      "options": [
       "A\nB\nC",
       "ABC",
       "a\nb\nc"
      ],
      "answer": 0
     },
     {
      "code": "total = 0\nfor i in range(1, 4):\n    total += i\nprint(total)",
      "q": "Qu'affiche ce code ?",
      "options": [
       "6",
       "10",
       "3"
      ],
      "answer": 0
     },
     {
      "code": "d = {\"a\": 1}\nd[\"b\"] = 2\nprint(len(d))",
      "q": "Qu'affiche ce code ?",
      "options": [
       "2",
       "1",
       "3"
      ],
      "answer": 0
     },
     {
      "code": "def f(a, b=2):\n    return a ** b\n\nprint(f(3))",
      "q": "Qu'affiche ce code ?",
      "options": [
       "9",
       "6",
       "8"
      ],
      "answer": 0
     },
     {
      "code": "v = [n for n in [4, 7, 10] if n % 2 == 0]\nprint(v)",
      "q": "Qu'affiche ce code ?",
      "options": [
       "[4, 10]",
       "[7]",
       "[4, 7, 10]"
      ],
      "answer": 0
     },
     {
      "code": "x = 0\nif x > 0:\n    print(\"positif\")\nelif x == 0:\n    print(\"zéro\")\nelse:\n    print(\"négatif\")",
      "q": "Qu'affiche ce code ?",
      "options": [
       "zéro",
       "positif",
       "négatif"
      ],
      "answer": 0
     },
     {
      "code": "print(sorted([\"10\", \"2\", \"33\"]))",
      "q": "Qu'affiche ce code ?",
      "options": [
       "['10', '2', '33']",
       "['2', '10', '33']",
       "Une erreur"
      ],
      "answer": 0
     },
     {
      "code": "try:\n    print(int(\"12\") + int(\"x\"))\nexcept ValueError:\n    print(\"erreur\")",
      "q": "Qu'affiche ce code ?",
      "options": [
       "erreur",
       "12",
       "12\nerreur"
      ],
      "answer": 0
     }
    ],
    "pass": 10
   },
   "drill": [
    {
     "code": "a = 4\nb = a\na = a + 1\nprint(a, b)",
     "q": "Qu'affiche ce code ?",
     "options": [
      "5 4",
      "5 5",
      "4 4"
     ],
     "answer": 0,
     "explain": "b a copié la valeur 4. Modifier a ensuite ne touche pas b."
    },
    {
     "code": "print(\"7\" + \"3\", 7 + 3)",
     "q": "Qu'affiche ce code ?",
     "options": [
      "73 10",
      "10 10",
      "73 73"
     ],
     "answer": 0,
     "explain": "Deux textes se collent, deux nombres s'additionnent. Le même piège que le montant stocké en VARCHAR."
    },
    {
     "code": "code = \"be-1000\"\nprint(code.upper()[:2], code[-4:])",
     "q": "Qu'affiche ce code ?",
     "options": [
      "BE 1000",
      "be 1000",
      "BE -100"
     ],
     "answer": 0,
     "explain": "upper() puis [:2] donne BE ; [-4:] prend les 4 derniers caractères."
    },
    {
     "code": "n = 0\nfor x in [3, 8, 5, 12]:\n    if x > 4:\n        n += 1\nprint(n)",
     "q": "Qu'affiche ce code ?",
     "options": [
      "3",
      "2",
      "4"
     ],
     "answer": 0,
     "explain": "8, 5 et 12 dépassent 4 : n vaut 3. C'est un COUNT(*) WHERE x > 4."
    },
    {
     "code": "t = []\nfor i in range(3):\n    t.append(i * 2)\nprint(t)",
     "q": "Qu'affiche ce code ?",
     "options": [
      "[0, 2, 4]",
      "[2, 4, 6]",
      "[0, 1, 2]"
     ],
     "answer": 0,
     "explain": "range(3) donne 0, 1, 2 (le 3 est exclu), multipliés par 2."
    },
    {
     "code": "c = {\"PLA\": 3}\nc[\"PLA\"] = c[\"PLA\"] + 2\nc[\"ABS\"] = 1\nprint(c)",
     "q": "Qu'affiche ce code ?",
     "options": [
      "{'PLA': 5, 'ABS': 1}",
      "{'PLA': 3, 'ABS': 1}",
      "{'PLA': 5}"
     ],
     "answer": 0,
     "explain": "La 1re affectation met à jour PLA, la 2e AJOUTE la clé ABS."
    },
    {
     "code": "c = {\"id\": 1}\nprint(c.get(\"ville\"), c.get(\"ville\", \"?\"))",
     "q": "Qu'affiche ce code ?",
     "options": [
      "None ?",
      "? ?",
      "Une erreur"
     ],
     "answer": 0,
     "explain": ".get sans défaut renvoie None au lieu de planter. Avec un défaut, c'est ton COALESCE."
    },
    {
     "code": "def f(x, y=10):\n    return x + y\n\nprint(f(1), f(1, 2))",
     "q": "Qu'affiche ce code ?",
     "options": [
      "11 3",
      "11 12",
      "3 3"
     ],
     "answer": 0,
     "explain": "Sans 2e argument, y prend 10 ; avec, il prend la valeur donnée."
    },
    {
     "code": "def g(x):\n    print(x + 1)\n\nprint(g(1))",
     "q": "Qu'affiche ce code ?",
     "options": [
      "2\nNone",
      "2\n2",
      "None"
     ],
     "answer": 0,
     "explain": "g affiche 2 mais ne renvoie rien : le print extérieur affiche None. print n'est pas return."
    },
    {
     "code": "print([x.lower() for x in [\"A\", \"b\", \"C\"] if x.isupper()])",
     "q": "Qu'affiche ce code ?",
     "options": [
      "['a', 'c']",
      "['a', 'b', 'c']",
      "['A', 'C']"
     ],
     "answer": 0,
     "explain": "Le filtre garde A et C (en majuscules), puis lower() les transforme."
    },
    {
     "code": "print(sorted([10, 9, 100]), sorted([\"10\", \"9\", \"100\"]))",
     "q": "Qu'affiche ce code ?",
     "options": [
      "[9, 10, 100] ['10', '100', '9']",
      "[9, 10, 100] ['9', '10', '100']",
      "[10, 100, 9] ['10', '100', '9']"
     ],
     "answer": 0,
     "explain": "Les nombres se trient par valeur, les textes caractère par caractère : '1' avant '9'. Le piège des codes stockés en texte."
    },
    {
     "code": "ok = 0\nfor v in [\"12\", \"x\", \"3\"]:\n    try:\n        ok += int(v)\n    except ValueError:\n        print(\"rejet\", v)\nprint(ok)",
     "q": "Qu'affiche ce code ?",
     "options": [
      "rejet x\n15",
      "15",
      "rejet x\n123"
     ],
     "answer": 0,
     "explain": "La ligne sale est rejetée et signalée, les autres sont additionnées : 12 + 3. C'est un chargement avec table de rejets."
    },
    {
     "code": "note = 15\nif note >= 18:\n    print(\"A\")\nelif note >= 12:\n    print(\"B\")\nelif note >= 10:\n    print(\"C\")\nelse:\n    print(\"D\")",
     "q": "Qu'affiche ce code ?",
     "options": [
      "B",
      "C",
      "B\nC"
     ],
     "answer": 0,
     "explain": "Python s'arrête à la PREMIÈRE condition vraie : 15 >= 12, donc B, et les elif suivants sont ignorés. Comme un CASE WHEN qui prend la première branche qui colle."
    },
    {
     "code": "l = [4, 7, 1, 9]\nprint(l[-1], l[1:3], len(l))",
     "q": "Qu'affiche ce code ?",
     "options": [
      "9 [7, 1] 4",
      "9 [7, 1, 9] 4",
      "1 [4, 7] 4"
     ],
     "answer": 0,
     "explain": "l[-1] est le dernier, l[1:3] prend les positions 1 et 2 (la 3 est exclue)."
    },
    {
     "code": "lignes = [\"10\", \"\", \"5\"]\ntotal = 0\nfor v in lignes:\n    if v == \"\":\n        continue\n    total += int(v)\nprint(total)",
     "q": "Qu'affiche ce code ?",
     "options": [
      "15",
      "Une erreur",
      "105"
     ],
     "answer": 0,
     "explain": "continue saute la ligne vide sans planter : int(\"\") aurait levé une erreur. C'est ton WHERE col <> '' avant le CAST."
    },
    {
     "code": "print(7 // 2, 7 % 2, 7 / 2)",
     "q": "Qu'affiche ce code ?",
     "options": [
      "3 1 3.5",
      "3.5 1 3.5",
      "3 1 3"
     ],
     "answer": 0,
     "explain": "// donne la division entière (3), % le reste (1), / la division normale (3.5). En SQL, 7 / 2 entre deux entiers donne souvent 3 : attention aux moyennes."
    },
    {
     "code": "ligne = \"BE;1000;Bruxelles\"\nmorceaux = ligne.split(\";\")\nprint(len(morceaux), morceaux[1])",
     "q": "Qu'affiche ce code ?",
     "options": [
      "3 1000",
      "3 BE",
      "2 1000"
     ],
     "answer": 0,
     "explain": "split(\";\") coupe en 3 morceaux numérotés 0, 1, 2 : morceaux[1] est le 2e, 1000. C'est la lecture d'un CSV ligne par ligne."
    },
    {
     "code": "stock = 3\nwhile stock > 0:\n    stock = stock - 1\nprint(stock)",
     "q": "Qu'affiche ce code ?",
     "options": [
      "0",
      "1",
      "-1"
     ],
     "answer": 0,
     "explain": "La boucle tourne tant que stock > 0 : 3, 2, 1, puis s'arrête quand stock vaut 0. print est hors de la boucle, il n'affiche qu'une fois."
    },
    {
     "code": "age = 17\npays = \"BE\"\nprint(age >= 18 or pays == \"BE\", age >= 18 and pays == \"BE\")",
     "q": "Qu'affiche ce code ?",
     "options": [
      "True False",
      "False False",
      "True True"
     ],
     "answer": 0,
     "explain": "or : une seule condition vraie suffit (pays == \"BE\"). and : il faut les deux, et age >= 18 est faux. Même logique que OR et AND dans un WHERE."
    }
   ]
  },
  {
   "n": 2,
   "key": "vpy2",
   "name": "Intermédiaire",
   "verb": "Compléter le code",
   "kanji": "中",
   "color": "--ai",
   "levels": [
    "Texte : découper et recoller",
    "Valeurs vides",
    "Boucles plus fines",
    "Une table en Python",
    "Compter et grouper",
    "Trier",
    "Fonctions utiles",
    "Erreurs et validation",
    "Ensembles et réconciliation",
    "pandas, ton SQL en Python"
   ],
   "intro": "Le code a un trou ___ : tu choisis le morceau qui donne le résultat attendu. Les mauvaises options donnent un autre résultat ou une erreur, toutes vérifiées. Examen final : 12 trous inédits, 10 bonnes réponses pour passer.",
   "lessons": [
    {
     "id": "vc01a",
     "lv": 1,
     "title": "split : découper une ligne",
     "quiz": true,
     "base": "texte.split(\";\") découpe un texte à chaque ; et renvoie une liste.",
     "code": "ligne = \"Ana;Wavre;30\"\nchamps = ligne.___(\";\")\nprint(champs[1])",
     "want": "Wavre",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "split",
      "strip",
      "join"
     ],
     "answer": 0,
     "explain": "split découpe : [\"Ana\", \"Wavre\", \"30\"], et [1] prend le 2e champ. C'est ainsi qu'on lit un CSV à la main."
    },
    {
     "id": "vc01b",
     "lv": 1,
     "title": "join : recoller",
     "quiz": true,
     "base": "\"-\".join(liste) recolle les éléments d'une liste de textes avec - entre eux.",
     "code": "print(\"-\".___([\"2026\", \"12\", \"04\"]))",
     "want": "2026-12-04",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "join",
      "split",
      "replace"
     ],
     "answer": 0,
     "explain": "join est l'inverse de split. Pratique pour fabriquer une date ISO ou une clé composée."
    },
    {
     "id": "vc01c",
     "lv": 1,
     "title": "replace : remplacer",
     "quiz": true,
     "base": "texte.replace(a, b) remplace chaque a par b.",
     "code": "tel = \"0470 12 34 56\"\nprint(tel.___(\" \", \"\"))",
     "want": "0470123456",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "replace",
      "strip",
      "split"
     ],
     "answer": 0,
     "explain": "Remplacer les espaces par rien : un nettoyage de numéro classique avant migration."
    },
    {
     "id": "vc02a",
     "lv": 2,
     "title": "Un texte vide",
     "quiz": true,
     "base": "Un texte vide \"\", 0, une liste vide et None comptent comme faux dans un if. not inverse.",
     "code": "email = \"\"\nif ___:\n    print(\"manquant\")\nelse:\n    print(\"ok\")",
     "want": "manquant",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "not email",
      "email",
      "email == None"
     ],
     "answer": 0,
     "explain": "not email est vrai quand email est vide. Attention : \"\" n'est pas None, d'où l'échec de la 3e option. Comme '' et NULL en SQL."
    },
    {
     "id": "vc02b",
     "lv": 2,
     "title": "Tester None",
     "quiz": true,
     "base": "Pour tester None, on écrit is None (et pas == None, même si ça marche).",
     "code": "v = None\nprint(v ___ None)",
     "want": "True",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "is",
      "in",
      "="
     ],
     "answer": 0,
     "explain": "is None est le test officiel. C'est ton IS NULL."
    },
    {
     "id": "vc02c",
     "lv": 2,
     "title": "Pair ou impair",
     "quiz": true,
     "base": "% donne le reste d'une division. n % 2 vaut 0 pour un nombre pair.",
     "code": "x = 7\nif x % 2 ___ 0:\n    print(\"pair\")\nelse:\n    print(\"impair\")",
     "want": "impair",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "==",
      "!=",
      "="
     ],
     "answer": 0,
     "explain": "7 % 2 vaut 1, donc x % 2 == 0 est faux : impair. Un seul = dans un if provoque une erreur de syntaxe."
    },
    {
     "id": "vc03a",
     "lv": 3,
     "title": "while : tant que",
     "quiz": true,
     "base": "while répète tant que la condition est vraie. Attention à bien la faire évoluer, sinon la boucle ne s'arrête jamais.",
     "code": "n = 1\nwhile n ___ 100:\n    n = n * 2\nprint(n)",
     "want": "128",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "<",
      ">",
      "=="
     ],
     "answer": 0,
     "explain": "On double tant que n < 100 : 1, 2, 4, ... 64, 128. À 128, la condition est fausse et on sort."
    },
    {
     "id": "vc03b",
     "lv": 3,
     "title": "enumerate : la position en plus",
     "quiz": true,
     "base": "enumerate(liste) donne à chaque tour la position et la valeur.",
     "code": "for i, nom in ___([\"Ana\", \"Bob\"]):\n    print(i, nom)",
     "want": "0 Ana\n1 Bob",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "enumerate",
      "range",
      "zip"
     ],
     "answer": 0,
     "explain": "enumerate numérote à partir de 0. Comme un ROW_NUMBER() - 1."
    },
    {
     "id": "vc03c",
     "lv": 3,
     "title": "break : sortir tout de suite",
     "quiz": true,
     "base": "break arrête la boucle immédiatement. continue passe au tour suivant.",
     "code": "for x in [3, 12, 15]:\n    if x > 10:\n        print(\"trouvé\", x)\n        ___",
     "want": "trouvé 12",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "break",
      "continue",
      "pass"
     ],
     "answer": 0,
     "explain": "break sort au premier trouvé. Avec continue ou pass, 15 serait aussi affiché."
    },
    {
     "id": "vc04a",
     "lv": 4,
     "title": "Une liste de lignes",
     "quiz": true,
     "base": "Une liste de dictionnaires, c'est une table : chaque dictionnaire est une ligne.",
     "code": "clients = [{\"nom\": \"Ana\", \"ville\": \"Wavre\"}, {\"nom\": \"Bob\", \"ville\": \"Gand\"}]\nfor c in clients:\n    print(c___)",
     "want": "Ana\nBob",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "[\"nom\"]",
      ".nom",
      "[0]"
     ],
     "answer": 0,
     "explain": "On lit une colonne avec [\"nom\"]. .nom marche en JavaScript, pas sur un dictionnaire Python."
    },
    {
     "id": "vc04b",
     "lv": 4,
     "title": "Filtrer la table",
     "quiz": true,
     "base": "Une compréhension de liste avec if, c'est un SELECT ... WHERE sur ta table.",
     "code": "clients = [{\"nom\": \"Ana\", \"ville\": \"Wavre\"}, {\"nom\": \"Bob\", \"ville\": \"Gand\"}]\nwavre = [c[\"nom\"] for c in clients if c[\"ville\"] ___ \"Wavre\"]\nprint(wavre)",
     "want": "['Ana']",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "==",
      "!=",
      "<"
     ],
     "answer": 0,
     "explain": "SELECT nom FROM clients WHERE ville = 'Wavre'."
    },
    {
     "id": "vc04c",
     "lv": 4,
     "title": "Ajouter une colonne",
     "quiz": true,
     "base": "On ajoute une clé à chaque dictionnaire : c'est un ALTER TABLE + UPDATE.",
     "code": "clients = [{\"nom\": \"Ana\"}, {\"nom\": \"Bob\"}]\nfor c in clients:\n    c[\"pays\"] = ___\nprint(clients[1][\"pays\"])",
     "want": "BE",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "\"BE\"",
      "BE",
      "[\"BE\"]"
     ],
     "answer": 0,
     "explain": "Sans guillemets, BE serait un nom de variable inconnue (NameError). Avec des crochets, ce serait une liste."
    },
    {
     "id": "vc05a",
     "lv": 5,
     "title": "Compter par valeur",
     "quiz": true,
     "base": "dict.get(clé, 0) + 1 : la recette pour compter. C'est un GROUP BY ... COUNT(*) fait main.",
     "code": "villes = [\"Wavre\", \"Gand\", \"Wavre\"]\ncompte = {}\nfor v in villes:\n    compte[v] = compte.get(v, ___) + 1\nprint(compte)",
     "want": "{'Wavre': 2, 'Gand': 1}",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "0",
      "1",
      "None"
     ],
     "answer": 0,
     "explain": "La première fois, la clé n'existe pas : get renvoie 0, puis + 1. Avec 1, chaque compte serait gonflé d'un."
    },
    {
     "id": "vc05b",
     "lv": 5,
     "title": "Counter, le compteur tout fait",
     "quiz": true,
     "base": "collections.Counter compte tout seul. .most_common(n) donne les n valeurs les plus fréquentes.",
     "code": "from collections import Counter\nvilles = [\"Wavre\", \"Gand\", \"Wavre\"]\nprint(Counter(villes).___(1))",
     "want": "[('Wavre', 2)]",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "most_common",
      "count",
      "max"
     ],
     "answer": 0,
     "explain": "Ta requête GROUP BY ville ORDER BY COUNT(*) DESC LIMIT 1, en une ligne."
    },
    {
     "id": "vc05c",
     "lv": 5,
     "title": "Sommer par clé",
     "quiz": true,
     "base": "Même recette que pour compter, mais on ajoute une quantité au lieu de 1.",
     "code": "ventes = [(\"PLA\", 10), (\"PETG\", 5), (\"PLA\", 7)]\ntot = {}\nfor mat, q in ventes:\n    tot[mat] = tot.get(mat, 0) ___ q\nprint(tot)",
     "want": "{'PLA': 17, 'PETG': 5}",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "+",
      "-",
      "*"
     ],
     "answer": 0,
     "explain": "GROUP BY mat avec SUM(q). Le motif get(..., 0) + valeur revient partout en data."
    },
    {
     "id": "vc06a",
     "lv": 6,
     "title": "Trier par une colonne",
     "quiz": true,
     "base": "sorted(lignes, key=lambda x: x[\"v\"]) trie selon la colonne v. lambda crée une mini-fonction en une ligne.",
     "code": "prix = [{\"p\": \"A\", \"v\": 30}, {\"p\": \"B\", \"v\": 10}]\nprint([x[\"p\"] for x in sorted(prix, key=___)])",
     "want": "['B', 'A']",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "lambda x: x[\"v\"]",
      "x[\"v\"]",
      "\"v\""
     ],
     "answer": 0,
     "explain": "key attend une fonction qui dit sur quoi trier. C'est ton ORDER BY v."
    },
    {
     "id": "vc06b",
     "lv": 6,
     "title": "Du plus grand au plus petit",
     "quiz": true,
     "base": "reverse=True inverse l'ordre du tri.",
     "code": "prix = [{\"p\": \"A\", \"v\": 30}, {\"p\": \"B\", \"v\": 10}]\nprint([x[\"p\"] for x in sorted(prix, key=lambda x: x[\"v\"], reverse=___)])",
     "want": "['A', 'B']",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "True",
      "False",
      "None"
     ],
     "answer": 0,
     "explain": "ORDER BY v DESC. reverse attend True ou False."
    },
    {
     "id": "vc06c",
     "lv": 6,
     "title": "Trier sans tenir compte des majuscules",
     "quiz": true,
     "base": "Par défaut, les majuscules passent avant les minuscules. key=str.lower compare tout en minuscules.",
     "code": "noms = [\"bob\", \"Ana\", \"Carl\", \"dan\"]\nprint(sorted(noms, key=str.___))",
     "want": "['Ana', 'bob', 'Carl', 'dan']",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "lower",
      "swapcase",
      "len"
     ],
     "answer": 0,
     "explain": "Sans key, on obtiendrait Ana, Carl, bob, dan : un tri « faux » pour un humain. Un vrai sujet de data quality."
    },
    {
     "id": "vc07a",
     "lv": 7,
     "title": "Renvoyer deux valeurs",
     "quiz": true,
     "base": "return a, b renvoie deux valeurs. On les récupère avec x, y = f().",
     "code": "def stats(l):\n    return min(l), ___\n\nmn, mx = stats([4, 9, 1])\nprint(mn, mx)",
     "want": "1 9",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "max(l)",
      "l[-1]",
      "sorted(l)"
     ],
     "answer": 0,
     "explain": "La fonction renvoie le min et le max. l[-1] donnerait le dernier élément (1), pas le plus grand."
    },
    {
     "id": "vc07b",
     "lv": 7,
     "title": "Une fonction qui teste",
     "quiz": true,
     "base": "Une fonction peut renvoyer directement le résultat d'un test : True ou False.",
     "code": "def ok(email):\n    return \"@\" ___ email\n\nprint(ok(\"a@b.be\"), ok(\"ab\"))",
     "want": "True False",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "in",
      "not in",
      "=="
     ],
     "answer": 0,
     "explain": "\"@\" in email répond vrai si l'arobase est présente. Ta première règle de qualité en Python."
    },
    {
     "id": "vc07c",
     "lv": 7,
     "title": "Enchaîner dans une fonction",
     "quiz": true,
     "base": "On peut enchaîner des méthodes dans un return.",
     "code": "def nettoie(s):\n    return s.strip().___()\n\nprint(nettoie(\"  WAVRE \"))",
     "want": "wavre",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "lower",
      "upper",
      "title"
     ],
     "answer": 0,
     "explain": "strip puis lower : la normalisation standard avant une comparaison de clés."
    },
    {
     "id": "vc08a",
     "lv": 8,
     "title": "try / except dans une fonction",
     "quiz": true,
     "base": "On attrape le bon type d'erreur : int(\"x\") lève ValueError.",
     "code": "def to_int(s):\n    try:\n        return int(s)\n    except ___:\n        return None\n\nprint(to_int(\"x\"))",
     "want": "None",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "ValueError",
      "TypeError",
      "KeyError"
     ],
     "answer": 0,
     "explain": "Avec un autre type d'erreur, ValueError ne serait pas attrapée et le programme planterait."
    },
    {
     "id": "vc08b",
     "lv": 8,
     "title": "Une clé qui manque",
     "quiz": true,
     "base": "Lire une clé absente d'un dictionnaire lève KeyError.",
     "code": "d = {\"a\": 1}\ntry:\n    print(d[\"b\"])\nexcept ___:\n    print(\"clé absente\")",
     "want": "clé absente",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "KeyError",
      "IndexError",
      "ValueError"
     ],
     "answer": 0,
     "explain": "KeyError pour un dictionnaire, IndexError pour une position de liste qui n'existe pas."
    },
    {
     "id": "vc08c",
     "lv": 8,
     "title": "Ignorer les lignes sales",
     "quiz": true,
     "base": "Dans une boucle, continue passe à la ligne suivante sans s'arrêter.",
     "code": "montants = [\"10\", \"x\", \"5\"]\nok = []\nfor m in montants:\n    try:\n        ok.append(int(m))\n    except ValueError:\n        ___\nprint(sum(ok))",
     "want": "15",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "continue",
      "break",
      "return"
     ],
     "answer": 0,
     "explain": "continue saute la ligne sale et poursuit. break arrêterait tout à la première erreur (total 10)."
    },
    {
     "id": "vc09a",
     "lv": 9,
     "title": "La différence",
     "quiz": true,
     "base": "Un set (ensemble) n'a pas de doublons. a - b donne ce qui est dans a mais pas dans b.",
     "code": "source = {1, 2, 3, 4}\ncible = {2, 3, 5}\nprint(sorted(source ___ cible))",
     "want": "[1, 4]",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "-",
      "&",
      "|"
     ],
     "answer": 0,
     "explain": "Les manquants de la migration. & donnerait l'intersection (dans les deux), | l'union."
    },
    {
     "id": "vc09b",
     "lv": 9,
     "title": "Dédoublonner",
     "quiz": true,
     "base": "set(liste) supprime les doublons. C'est ton SELECT DISTINCT.",
     "code": "ids = [3, 1, 3, 2, 1]\nprint(len(___(ids)))",
     "want": "3",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "set",
      "list",
      "sorted"
     ],
     "answer": 0,
     "explain": "Il reste 1, 2 et 3 : 3 valeurs distinctes, comme COUNT(DISTINCT id)."
    },
    {
     "id": "vc09c",
     "lv": 9,
     "title": "zip : avancer en parallèle",
     "quiz": true,
     "base": "zip(a, b) parcourt deux listes en même temps, élément par élément.",
     "code": "noms = [\"Ana\", \"Bob\"]\nages = [30, 25]\nfor n, a in ___(noms, ages):\n    print(n, a)",
     "want": "Ana 30\nBob 25",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "zip",
      "enumerate",
      "range"
     ],
     "answer": 0,
     "explain": "zip colle les deux listes ligne à ligne, comme une jointure sur la position."
    },
    {
     "id": "vc10a",
     "lv": 10,
     "title": "Filtrer un DataFrame",
     "quiz": true,
     "base": "pandas range les données en tableau (DataFrame). df[df[\"col\"] > x] garde les lignes qui respectent la condition.",
     "code": "import pandas as pd\ndf = pd.DataFrame({\"ville\": [\"Wavre\", \"Gand\", \"Wavre\"], \"montant\": [10, 20, 5]})\nprint(df[df[\"montant\"] ___ 8][\"ville\"].tolist())",
     "want": "['Wavre', 'Gand']",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      ">",
      "<",
      "=="
     ],
     "answer": 0,
     "explain": "SELECT ville FROM df WHERE montant > 8."
    },
    {
     "id": "vc10b",
     "lv": 10,
     "title": "groupby",
     "quiz": true,
     "base": "df.groupby(\"col\")[\"autre\"].sum() : ton GROUP BY avec SUM.",
     "code": "import pandas as pd\ndf = pd.DataFrame({\"ville\": [\"Wavre\", \"Gand\", \"Wavre\"], \"montant\": [10, 20, 5]})\nprint(df.groupby(\"ville\")[\"montant\"].___().to_dict())",
     "want": "{'Gand': 20, 'Wavre': 15}",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "sum",
      "count",
      "max"
     ],
     "answer": 0,
     "explain": "SELECT ville, SUM(montant) FROM df GROUP BY ville. pandas trie les groupes par ordre alphabétique."
    },
    {
     "id": "vc10c",
     "lv": 10,
     "title": "Les valeurs distinctes",
     "quiz": true,
     "base": ".unique() donne les valeurs distinctes d'une colonne, dans l'ordre d'apparition.",
     "code": "import pandas as pd\ndf = pd.DataFrame({\"ville\": [\"Wavre\", \"Gand\", \"Wavre\"]})\nprint(df[\"ville\"].___().tolist())",
     "want": "['Wavre', 'Gand']",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "unique",
      "value_counts",
      "sort_values"
     ],
     "answer": 0,
     "explain": "SELECT DISTINCT ville. value_counts compterait chaque ville, sort_values trierait sans dédoublonner."
    }
   ],
   "exam": {
    "kind": "quiz",
    "items": [
     {
      "code": "parts = [p for p in \"a,b,,c\".split(\",\") if ___]\nprint(parts)",
      "want": "['a', 'b', 'c']",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "p",
       "not p",
       "p == \"\""
      ],
      "answer": 0
     },
     {
      "code": "print(\" \".join(w.___() for w in \"data quality lead\".split()))",
      "want": "Data Quality Lead",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "capitalize",
       "upper",
       "lower"
      ],
      "answer": 0
     },
     {
      "code": "n = 0\nwhile n ___ 3:\n    n += 1\nprint(n)",
      "want": "3",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "<",
       "<=",
       ">"
      ],
      "answer": 0
     },
     {
      "code": "rows = [{\"id\": 1, \"ok\": True}, {\"id\": 2, \"ok\": False}]\nprint([r[\"id\"] for r in rows if ___])",
      "want": "[2]",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "not r[\"ok\"]",
       "r[\"ok\"]",
       "r[\"id\"] == 1"
      ],
      "answer": 0
     },
     {
      "code": "c = {}\nfor m in [\"PLA\", \"PLA\", \"ABS\"]:\n    c[m] = c.___(m, 0) + 1\nprint(c[\"PLA\"])",
      "want": "2",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "get",
       "keys",
       "count"
      ],
      "answer": 0
     },
     {
      "code": "print(sorted([(\"b\", 2), (\"a\", 3)], key=lambda t: t[___]))",
      "want": "[('b', 2), ('a', 3)]",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "1",
       "0",
       "2"
      ],
      "answer": 0
     },
     {
      "code": "def f(x):\n    ___ x * x\n\nprint(f(4))",
      "want": "16",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "return",
       "print",
       "yield"
      ],
      "answer": 0
     },
     {
      "code": "try:\n    print(1 / 0)\nexcept ___:\n    print(\"division\")",
      "want": "division",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "ZeroDivisionError",
       "ValueError",
       "TypeError"
      ],
      "answer": 0
     },
     {
      "code": "a = {1, 2}\nb = {2, 3}\nprint(sorted(a ___ b))",
      "want": "[1, 2, 3]",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "|",
       "&",
       "-"
      ],
      "answer": 0
     },
     {
      "code": "for i, v in ___([\"x\", \"y\"], start=1):\n    print(i, v)",
      "want": "1 x\n2 y",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "enumerate",
       "zip",
       "range"
      ],
      "answer": 0
     },
     {
      "code": "import pandas as pd\ndf = pd.DataFrame({\"montant\": [10, 20, 5]})\nprint(df[\"montant\"].___())",
      "want": "35",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "sum",
       "mean",
       "count"
      ],
      "answer": 0
     },
     {
      "code": "s = \"BE68 5390\"\nprint(s.replace(\" \", \"\")[___])",
      "want": "BE",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       ":2",
       "2:",
       "2"
      ],
      "answer": 0
     }
    ],
    "pass": 10
   }
  },
  {
   "n": 3,
   "key": "vpy3",
   "name": "Master",
   "verb": "Écrire le code",
   "kanji": "上",
   "color": "--accent",
   "levels": [
    "Tes premières fonctions",
    "Nettoyer du texte",
    "Décider",
    "Boucles et listes",
    "Dictionnaires",
    "Requêtes sur une table",
    "Trier et classer",
    "Valider les données",
    "Réconcilier",
    "pandas en vrai"
   ],
   "runner": "py",
   "intro": "C'est toi qui écris. Chaque exercice est vérifié par des tests, exécutés dans ton téléphone avec le vrai Python. Examen final : 3 scripts de data quality et de migration, sans indice. Les réussir = diplôme de maître.",
   "lessons": [
    {
     "id": "vw01a",
     "lv": 1,
     "title": "Aire d'un plateau",
     "base": "def nom(paramètres): puis return. Le code de la fonction est décalé de 4 espaces.",
     "task": "Écris aire(l, h) qui renvoie l'aire d'un rectangle (l fois h).",
     "starter": "def aire(l, h):\n    # à toi\n    pass\n",
     "tests": "assert aire(2, 3) == 6\nassert aire(10, 0) == 0",
     "hint": "return l * h"
    },
    {
     "id": "vw01b",
     "lv": 1,
     "title": "Prix TVA comprise",
     "base": "round(x, 2) arrondit à 2 décimales.",
     "task": "Écris ttc(ht) qui renvoie le prix TVA 21 % comprise, arrondi à 2 décimales.",
     "starter": "def ttc(ht):\n    # à toi\n    pass\n",
     "tests": "assert ttc(100) == 121\nassert ttc(9.99) == 12.09",
     "hint": "return round(ht * 1.21, 2)"
    },
    {
     "id": "vw01c",
     "lv": 1,
     "title": "Initiales",
     "base": "texte[0] donne la première lettre. On colle avec + ou une f-string.",
     "task": "Écris initiales(prenom, nom) qui renvoie par exemple \"J.B.\" pour João Barqueiro.",
     "starter": "def initiales(prenom, nom):\n    # à toi\n    pass\n",
     "tests": "assert initiales('João', 'Barqueiro') == 'J.B.'\nassert initiales('ana', 'lima') == 'A.L.'",
     "hint": "Pense à .upper() sur chaque lettre : f\"{prenom[0].upper()}.{nom[0].upper()}.\""
    },
    {
     "id": "vw02a",
     "lv": 2,
     "title": "Normaliser un téléphone",
     "base": "Tu peux enchaîner plusieurs .replace().",
     "task": "Écris normalise_tel(s) qui enlève les espaces, les points et les / d'un numéro.",
     "starter": "def normalise_tel(s):\n    # à toi\n    pass\n",
     "tests": "assert normalise_tel('0470 12.34/56') == '0470123456'\nassert normalise_tel('010 22 33 44') == '010223344'",
     "hint": "s.replace(' ', '').replace('.', '').replace('/', '')"
    },
    {
     "id": "vw02b",
     "lv": 2,
     "title": "Masquer un IBAN (RGPD)",
     "base": "texte[:4] = les 4 premiers caractères, texte[-4:] = les 4 derniers. \"*\" * 3 donne \"***\".",
     "task": "Écris masque_iban(s) qui garde les 4 premiers et les 4 derniers caractères, et remplace tout le milieu par des *.",
     "starter": "def masque_iban(s):\n    # à toi\n    pass\n",
     "tests": "assert masque_iban('BE68539007547034') == 'BE68********7034'\nassert len(masque_iban('BE68539007547034')) == 16",
     "hint": "s[:4] + '*' * (len(s) - 8) + s[-4:]"
    },
    {
     "id": "vw02c",
     "lv": 2,
     "title": "Fabriquer un slug",
     "base": "Un slug est un identifiant propre pour une URL ou un nom de fichier.",
     "task": "Écris slug(titre) : enlève les espaces autour, met en minuscules et remplace les espaces par des -.",
     "starter": "def slug(titre):\n    # à toi\n    pass\n",
     "tests": "assert slug(' Data Quality Lead ') == 'data-quality-lead'\nassert slug('Kizuna') == 'kizuna'",
     "hint": "titre.strip().lower().replace(' ', '-')"
    },
    {
     "id": "vw03a",
     "lv": 3,
     "title": "Catégoriser un montant",
     "base": "if / elif / else, testés dans l'ordre.",
     "task": "Écris categorie(m) : \"petit\" si m < 100, \"moyen\" si m < 1000, sinon \"gros\".",
     "starter": "def categorie(m):\n    # à toi\n    pass\n",
     "tests": "assert categorie(50) == 'petit'\nassert categorie(100) == 'moyen'\nassert categorie(999) == 'moyen'\nassert categorie(5000) == 'gros'",
     "hint": "if m < 100: return 'petit' puis elif m < 1000: ..."
    },
    {
     "id": "vw03b",
     "lv": 3,
     "title": "Un âge plausible",
     "base": "On peut écrire 0 <= a <= 120 en une seule comparaison.",
     "task": "Écris age_valide(a) qui renvoie True si a est entre 0 et 120 inclus, sinon False.",
     "starter": "def age_valide(a):\n    # à toi\n    pass\n",
     "tests": "assert age_valide(0) is True\nassert age_valide(120) is True\nassert age_valide(-1) is False\nassert age_valide(150) is False",
     "hint": "return 0 <= a <= 120"
    },
    {
     "id": "vw03c",
     "lv": 3,
     "title": "Statut d'un comptage",
     "base": "Un contrôle de migration compare le nombre de lignes source et cible.",
     "task": "Écris statut(src, cible) : \"OK\" si égaux, \"MANQUANT\" si cible < src, sinon \"EN TROP\".",
     "starter": "def statut(src, cible):\n    # à toi\n    pass\n",
     "tests": "assert statut(10, 10) == 'OK'\nassert statut(10, 8) == 'MANQUANT'\nassert statut(10, 12) == 'EN TROP'",
     "hint": "if src == cible: ... elif cible < src: ..."
    },
    {
     "id": "vw04a",
     "lv": 4,
     "title": "Total sans sum()",
     "base": "Un accumulateur : total = 0, puis total += x dans la boucle.",
     "task": "Écris total(liste) qui additionne les nombres SANS utiliser sum().",
     "starter": "def total(liste):\n    # à toi\n    pass\n",
     "tests": "assert total([1, 2, 3]) == 6\nassert total([]) == 0",
     "hint": "t = 0 ; for x in liste: t += x ; return t"
    },
    {
     "id": "vw04b",
     "lv": 4,
     "title": "Garder les positifs",
     "base": "Une nouvelle liste, remplie avec append dans une boucle, ou une compréhension de liste.",
     "task": "Écris positifs(liste) qui renvoie seulement les nombres strictement positifs, dans le même ordre.",
     "starter": "def positifs(liste):\n    # à toi\n    pass\n",
     "tests": "assert positifs([3, -1, 0, 5]) == [3, 5]\nassert positifs([]) == []",
     "hint": "[x for x in liste if x > 0]"
    },
    {
     "id": "vw04c",
     "lv": 4,
     "title": "Une moyenne sûre",
     "base": "Diviser par len() d'une liste vide plante (ZeroDivisionError). On teste d'abord.",
     "task": "Écris moyenne(liste) qui renvoie la moyenne, ou 0 si la liste est vide.",
     "starter": "def moyenne(liste):\n    # à toi\n    pass\n",
     "tests": "assert moyenne([10, 20]) == 15\nassert moyenne([]) == 0",
     "hint": "if not liste: return 0, puis sum(liste) / len(liste)"
    },
    {
     "id": "vw05a",
     "lv": 5,
     "title": "Compter par ville",
     "base": "La recette : d[k] = d.get(k, 0) + 1.",
     "task": "Écris compte_villes(villes) qui renvoie un dictionnaire ville → nombre d'apparitions.",
     "starter": "def compte_villes(villes):\n    d = {}\n    # à toi\n    return d\n",
     "tests": "assert compte_villes(['Wavre', 'Gand', 'Wavre']) == {'Wavre': 2, 'Gand': 1}\nassert compte_villes([]) == {}",
     "hint": "for v in villes: d[v] = d.get(v, 0) + 1"
    },
    {
     "id": "vw05b",
     "lv": 5,
     "title": "Une table de correspondance",
     "base": "Une table de mapping (ancien code → nouveau code) est un dictionnaire.",
     "task": "Écris convertit(codes, mapping) qui remplace chaque code par sa valeur dans mapping, et garde \"INCONNU\" si le code n'y est pas.",
     "starter": "def convertit(codes, mapping):\n    # à toi\n    pass\n",
     "tests": "assert convertit(['A', 'B', 'Z'], {'A': 'AUTO', 'B': 'HABITATION'}) == ['AUTO', 'HABITATION', 'INCONNU']",
     "hint": "[mapping.get(c, 'INCONNU') for c in codes]"
    },
    {
     "id": "vw05c",
     "lv": 5,
     "title": "Inverser un dictionnaire",
     "base": "for k, v in d.items() donne chaque paire.",
     "task": "Écris inverse(d) qui renvoie un dictionnaire où les valeurs deviennent les clés et inversement.",
     "starter": "def inverse(d):\n    # à toi\n    pass\n",
     "tests": "assert inverse({'BE': 'Belgique', 'NL': 'Pays-Bas'}) == {'Belgique': 'BE', 'Pays-Bas': 'NL'}",
     "hint": "{v: k for k, v in d.items()}"
    },
    {
     "id": "vw06a",
     "lv": 6,
     "title": "WHERE",
     "base": "Une table = une liste de dictionnaires.",
     "task": "Écris filtre(rows, ville) qui renvoie les lignes dont la clé \"ville\" vaut ville.",
     "starter": "def filtre(rows, ville):\n    # à toi\n    pass\n",
     "tests": "R = [{'id': 1, 'ville': 'Wavre'}, {'id': 2, 'ville': 'Gand'}, {'id': 3, 'ville': 'Wavre'}]\nassert filtre(R, 'Wavre') == [R[0], R[2]]\nassert filtre(R, 'Liège') == []",
     "hint": "[r for r in rows if r['ville'] == ville]"
    },
    {
     "id": "vw06b",
     "lv": 6,
     "title": "SELECT une colonne",
     "base": "On parcourt les lignes et on garde une seule clé.",
     "task": "Écris colonne(rows, nom) qui renvoie la liste des valeurs de la colonne nom.",
     "starter": "def colonne(rows, nom):\n    # à toi\n    pass\n",
     "tests": "R = [{'id': 1, 'm': 10}, {'id': 2, 'm': 5}]\nassert colonne(R, 'm') == [10, 5]\nassert colonne(R, 'id') == [1, 2]",
     "hint": "[r[nom] for r in rows]"
    },
    {
     "id": "vw06c",
     "lv": 6,
     "title": "GROUP BY + SUM",
     "base": "Même recette que pour compter, avec une valeur au lieu de 1.",
     "task": "Écris total_par(rows, cle, val) qui renvoie un dictionnaire valeur de cle → somme de val.",
     "starter": "def total_par(rows, cle, val):\n    d = {}\n    # à toi\n    return d\n",
     "tests": "R = [{'mat': 'PLA', 'g': 10}, {'mat': 'PETG', 'g': 5}, {'mat': 'PLA', 'g': 7}]\nassert total_par(R, 'mat', 'g') == {'PLA': 17, 'PETG': 5}",
     "hint": "for r in rows: d[r[cle]] = d.get(r[cle], 0) + r[val]"
    },
    {
     "id": "vw07a",
     "lv": 7,
     "title": "Top N",
     "base": "sorted(..., key=lambda r: r['montant'], reverse=True) puis [:n].",
     "task": "Écris top(rows, n) qui renvoie les n lignes au plus gros \"montant\", du plus grand au plus petit.",
     "starter": "def top(rows, n):\n    # à toi\n    pass\n",
     "tests": "R = [{'id': 1, 'montant': 50}, {'id': 2, 'montant': 200}, {'id': 3, 'montant': 120}]\nassert [r['id'] for r in top(R, 2)] == [2, 3]\nassert top(R, 0) == []",
     "hint": "sorted(rows, key=lambda r: r['montant'], reverse=True)[:n]"
    },
    {
     "id": "vw07b",
     "lv": 7,
     "title": "Tri alphabétique humain",
     "base": "key=str.lower ignore les majuscules.",
     "task": "Écris trie_noms(noms) qui trie sans tenir compte des majuscules.",
     "starter": "def trie_noms(noms):\n    # à toi\n    pass\n",
     "tests": "assert trie_noms(['bob', 'Ana', 'Carl']) == ['Ana', 'bob', 'Carl']",
     "hint": "sorted(noms, key=str.lower)"
    },
    {
     "id": "vw07c",
     "lv": 7,
     "title": "Classement",
     "base": "Un dictionnaire nom → score. sorted(d, key=d.get) trie les clés selon leur valeur.",
     "task": "Écris classement(scores) qui renvoie la liste des noms, du meilleur score au moins bon.",
     "starter": "def classement(scores):\n    # à toi\n    pass\n",
     "tests": "assert classement({'Ana': 12, 'Bob': 18, 'Zoé': 15}) == ['Bob', 'Zoé', 'Ana']",
     "hint": "sorted(scores, key=scores.get, reverse=True)"
    },
    {
     "id": "vw08a",
     "lv": 8,
     "title": "Un nombre à la belge",
     "base": "En Belgique, on écrit souvent 12,5. float() attend 12.5.",
     "task": "Écris to_float(s) : remplace la virgule par un point et convertit en float. Renvoie None si ce n'est pas un nombre.",
     "starter": "def to_float(s):\n    # à toi\n    pass\n",
     "tests": "assert to_float('12,5') == 12.5\nassert to_float('3') == 3.0\nassert to_float('abc') is None",
     "hint": "try: return float(s.replace(',', '.')) except ValueError: return None"
    },
    {
     "id": "vw08b",
     "lv": 8,
     "title": "Règle de qualité : email",
     "base": "texte.count(\"@\") compte les @. texte.split(\"@\") coupe en deux morceaux.",
     "task": "Écris email_ok(s) : True si s contient exactement un @ et un point dans la partie après le @.",
     "starter": "def email_ok(s):\n    # à toi\n    pass\n",
     "tests": "assert email_ok('ana@mail.be') is True\nassert email_ok('ana@mail') is False\nassert email_ok('a@b@c.be') is False\nassert email_ok('ana.mail.be') is False",
     "hint": "if s.count('@') != 1: return False, puis '.' in s.split('@')[1]"
    },
    {
     "id": "vw08c",
     "lv": 8,
     "title": "Lister les lignes en défaut",
     "base": "r.get(\"email\") renvoie None si la clé manque. not None et not \"\" sont vrais.",
     "task": "Écris sans_email(rows) qui renvoie la liste des id dont l'email est absent ou vide.",
     "starter": "def sans_email(rows):\n    # à toi\n    pass\n",
     "tests": "R = [{'id': 1, 'email': 'a@b.be'}, {'id': 2, 'email': ''}, {'id': 3}]\nassert sans_email(R) == [2, 3]",
     "hint": "[r['id'] for r in rows if not r.get('email')]"
    },
    {
     "id": "vw09a",
     "lv": 9,
     "title": "Les manquants",
     "base": "set(a) - set(b) : ce qui est dans a et pas dans b.",
     "task": "Écris manquants(src, cible) qui renvoie, triés, les id de src absents de cible.",
     "starter": "def manquants(src, cible):\n    # à toi\n    pass\n",
     "tests": "assert manquants([1, 2, 3, 4], [4, 1]) == [2, 3]\nassert manquants([1], [1]) == []",
     "hint": "sorted(set(src) - set(cible))"
    },
    {
     "id": "vw09b",
     "lv": 9,
     "title": "Les doublons",
     "base": "Compte chaque id avec un dictionnaire, puis garde ceux vus plus d'une fois.",
     "task": "Écris doublons(ids) qui renvoie, triés, les id présents plus d'une fois.",
     "starter": "def doublons(ids):\n    # à toi\n    pass\n",
     "tests": "assert doublons([3, 1, 3, 2, 1, 3]) == [1, 3]\nassert doublons([1, 2]) == []",
     "hint": "Compte avec d.get(i, 0) + 1, puis sorted(k for k, n in d.items() if n > 1)"
    },
    {
     "id": "vw09c",
     "lv": 9,
     "title": "Les écarts de montant",
     "base": "Deux dictionnaires id → montant. d.get(k) renvoie None si l'id manque.",
     "task": "Écris ecarts(src, cible) qui renvoie un dictionnaire id → (montant src, montant cible) pour chaque id où les deux diffèrent (un id absent compte comme None).",
     "starter": "def ecarts(src, cible):\n    # à toi\n    pass\n",
     "tests": "assert ecarts({1: 10, 2: 20, 3: 5}, {1: 10, 2: 25, 4: 7}) == {2: (20, 25), 3: (5, None), 4: (None, 7)}\nassert ecarts({}, {}) == {}",
     "hint": "Parcours set(src) | set(cible) et compare src.get(k) avec cible.get(k)"
    },
    {
     "id": "vw10a",
     "lv": 10,
     "title": "Compter avec pandas",
     "base": "df.groupby(\"ville\").size() compte les lignes par ville. .to_dict() transforme le résultat en dictionnaire. Premier lancement : pandas se télécharge (~15 s).",
     "task": "Écris nb_par_ville(df) qui renvoie un dictionnaire ville → nombre de lignes.",
     "starter": "import pandas as pd\n\ndef nb_par_ville(df):\n    # à toi\n    pass\n",
     "tests": "df = pd.DataFrame({'ville': ['Wavre', 'Gand', 'Wavre']})\nassert nb_par_ville(df) == {'Gand': 1, 'Wavre': 2}",
     "hint": "return df.groupby('ville').size().to_dict()",
     "pkgs": [
      "pandas"
     ]
    },
    {
     "id": "vw10b",
     "lv": 10,
     "title": "Nettoyer avec pandas",
     "base": "df[\"col\"].str.strip().str.lower() nettoie toute une colonne d'un coup. df.drop_duplicates(subset=[\"col\"]) supprime les doublons.",
     "task": "Écris nettoie(df) : normalise la colonne email (strip + lower), supprime les doublons d'email et renvoie le DataFrame.",
     "starter": "import pandas as pd\n\ndef nettoie(df):\n    # à toi\n    return df\n",
     "tests": "df = pd.DataFrame({'id': [1, 2, 3], 'email': [' Ana@Mail.be', 'ana@mail.be ', 'bob@x.be']})\nr = nettoie(df)\nassert r['email'].tolist() == ['ana@mail.be', 'bob@x.be']\nassert r['id'].tolist() == [1, 3]",
     "hint": "df['email'] = df['email'].str.strip().str.lower(), puis return df.drop_duplicates(subset=['email'])",
     "pkgs": [
      "pandas"
     ]
    },
    {
     "id": "vw10c",
     "lv": 10,
     "title": "Réconcilier avec pandas",
     "base": "df[\"id\"].isin(liste) répond True/False ligne par ligne. ~ inverse le test.",
     "task": "Écris absents(src, cible) qui renvoie la liste des id de src absents de cible (deux DataFrames avec une colonne id).",
     "starter": "import pandas as pd\n\ndef absents(src, cible):\n    # à toi\n    pass\n",
     "tests": "s = pd.DataFrame({'id': [1, 2, 3, 4]})\nc = pd.DataFrame({'id': [1, 4]})\nassert absents(s, c) == [2, 3]",
     "hint": "src[~src['id'].isin(cible['id'])]['id'].tolist()",
     "pkgs": [
      "pandas"
     ]
    }
   ],
   "exam": {
    "kind": "write",
    "items": [
     {
      "id": "xw1",
      "title": "Rapport de qualité",
      "task": "Écris rapport(rows) qui renvoie {\"total\": nombre de lignes, \"sans_email\": lignes sans email ou email vide, \"doublons\": nombre de lignes en trop à cause d'un email répété}. Compare les emails après strip + lower.",
      "starter": "def rapport(rows):\n    # à toi\n    pass\n",
      "tests": "R = [{'id': 1, 'email': 'Ana@mail.be'}, {'id': 2, 'email': ' ana@mail.be'}, {'id': 3, 'email': ''}, {'id': 4}, {'id': 5, 'email': 'bob@x.be'}, {'id': 6, 'email': 'ANA@mail.be'}]\nassert rapport(R) == {'total': 6, 'sans_email': 2, 'doublons': 2}\nassert rapport([]) == {'total': 0, 'sans_email': 0, 'doublons': 0}"
     },
     {
      "id": "xw2",
      "title": "Migrer un ancien format",
      "task": "Écris migre(rows) : chaque ligne {\"NOM\": ..., \"TEL\": ...} devient {\"nom\": nom sans espaces autour avec une majuscule au début (.title()), \"tel\": seulement les chiffres}. Ignore les lignes sans NOM ou avec un NOM vide.",
      "starter": "def migre(rows):\n    # à toi\n    pass\n",
      "tests": "R = [{'NOM': ' ana lima ', 'TEL': '0470 12.34'}, {'NOM': '', 'TEL': '1'}, {'TEL': '2'}, {'NOM': 'BOB', 'TEL': '+32 10/22'}]\nassert migre(R) == [{'nom': 'Ana Lima', 'tel': '04701234'}, {'nom': 'Bob', 'tel': '321022'}]"
     },
     {
      "id": "xw3",
      "title": "Réconciliation complète",
      "task": "Écris reconcilie(src, cible), deux listes de lignes {\"id\", \"montant\"}. Renvoie {\"manquants\": id de src absents de cible, \"en_trop\": id de cible absents de src, \"ecarts\": id présents des deux côtés avec un montant différent}, chaque liste triée.",
      "starter": "def reconcilie(src, cible):\n    # à toi\n    pass\n",
      "tests": "S = [{'id': 1, 'montant': 10}, {'id': 2, 'montant': 20}, {'id': 3, 'montant': 30}]\nC = [{'id': 1, 'montant': 10}, {'id': 3, 'montant': 31}, {'id': 9, 'montant': 5}]\nassert reconcilie(S, C) == {'manquants': [2], 'en_trop': [9], 'ecarts': [3]}\nassert reconcilie([], []) == {'manquants': [], 'en_trop': [], 'ecarts': []}"
     }
    ],
    "pass": 3
   }
  }
 ]
};
