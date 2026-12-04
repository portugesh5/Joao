// Voie du JavaScript : 3 grades (lire, compléter, écrire), 10 niveaux de 3 leçons, un examen de passage par grade.
// GÉNÉRÉ par tools/cursus_js.py (toutes les réponses y sont vérifiées en exécutant le code avec node). Modifier le script, pas ce fichier.
window.CURSUS = window.CURSUS || {};
window.CURSUS.js = {
 "name": "Voie du JavaScript",
 "kanji": "築",
 "color": "--kiz",
 "stat": "build",
 "diploma": "免許皆伝",
 "grades": [
  {
   "n": 1,
   "key": "vjs1",
   "name": "Débutant",
   "verb": "Lire le code",
   "kanji": "初",
   "color": "--kiz",
   "levels": [
    "Variables let et const",
    "Types et pièges",
    "Travailler le texte",
    "Conditions",
    "Tableaux et boucles",
    "Objets, undefined et null",
    "Fonctions",
    "Transformer un tableau",
    "Trier et JSON",
    "La page web et l'attente"
   ],
   "intro": "Tu lis du JavaScript et tu prédis ce que console.log affiche. 10 niveaux, une notion par leçon, avec le pont vers le SQL, jusqu'à la page web et aux appels d'API. À la fin : l'examen de passage, 12 questions jamais vues, 10 bonnes réponses pour obtenir le grade.",
   "lessons": [
    {
     "id": "vjr01a",
     "lv": 1,
     "title": "Une variable change de valeur",
     "quiz": true,
     "base": "let crée une variable qu'on peut modifier. console.log affiche une valeur. On lit de haut en bas : la dernière valeur rangée gagne.",
     "code": "let x = 3;\nx = x + 2;\nconsole.log(x);",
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
     "id": "vjr01b",
     "lv": 1,
     "title": "const ne bouge pas",
     "quiz": true,
     "base": "const crée une constante : on ne peut plus lui donner une autre valeur. Si on essaie, JavaScript s'arrête avec une erreur.",
     "code": "const taux = 21;\ntaux = 6;\nconsole.log(taux);",
     "q": "Que se passe-t-il ?",
     "options": [
      "Une erreur TypeError : une const ne se réaffecte pas",
      "6",
      "21"
     ],
     "answer": 0,
     "explain": "Réaffecter une const lève TypeError et la ligne console.log n'est jamais atteinte. Règle d'or : const par défaut, let seulement si la valeur doit changer."
    },
    {
     "id": "vjr01c",
     "lv": 1,
     "title": "Ajouter et retirer",
     "quiz": true,
     "base": "total += 5 veut dire total = total + 5. De même, -= retire.",
     "code": "let total = 10;\ntotal += 5;\ntotal -= 3;\nconsole.log(total);",
     "q": "Qu'affiche ce code ?",
     "options": [
      "12",
      "15",
      "10"
     ],
     "answer": 0,
     "explain": "10 + 5 = 15, puis 15 - 3 = 12. C'est le geste de base d'un compteur."
    },
    {
     "id": "vjr02a",
     "lv": 2,
     "title": "Le + qui colle",
     "quiz": true,
     "base": "Avec un texte, + colle au lieu d'additionner. Le - , lui, convertit le texte en nombre.",
     "code": "console.log(\"5\" + 1);\nconsole.log(\"5\" - 1);",
     "q": "Qu'affiche ce code ?",
     "options": [
      "51\n4",
      "6\n4",
      "51\n51"
     ],
     "answer": 0,
     "explain": "\"5\" + 1 colle : \"51\". \"5\" - 1 calcule : 4. Le piège du montant reçu en texte depuis un CSV ou une API."
    },
    {
     "id": "vjr02b",
     "lv": 2,
     "title": "== ou ===",
     "quiz": true,
     "base": "=== compare la valeur ET le type. == convertit d'abord les types, ce qui donne des surprises. Utilise toujours ===.",
     "code": "console.log(0 == \"0\");\nconsole.log(0 === \"0\");",
     "q": "Qu'affiche ce code ?",
     "options": [
      "true\nfalse",
      "true\ntrue",
      "false\nfalse"
     ],
     "answer": 0,
     "explain": "== convertit \"0\" en 0, donc vrai. === voit un nombre et un texte, donc faux. En réconciliation, un id 42 et un id \"42\" ne sont pas la même chose."
    },
    {
     "id": "vjr02c",
     "lv": 2,
     "title": "typeof",
     "quiz": true,
     "base": "typeof dit le type d'une valeur : \"string\" (texte), \"number\", \"boolean\"... Number() convertit un texte en nombre.",
     "code": "const m = \"1250\";\nconsole.log(typeof m, typeof Number(m));",
     "q": "Qu'affiche ce code ?",
     "options": [
      "string number",
      "number number",
      "string string"
     ],
     "answer": 0,
     "explain": "m reste un texte, Number(m) est un nombre. C'est ton CAST(m AS INTEGER)."
    },
    {
     "id": "vjr03a",
     "lv": 3,
     "title": "Les template literals",
     "quiz": true,
     "base": "Entre accents graves ` ` , ${variable} est remplacé par sa valeur. C'est la façon moderne de fabriquer un texte.",
     "code": "const nom = \"João\";\nconst n = 3;\nconsole.log(`${nom} a ${n} imprimantes`);",
     "q": "Qu'affiche ce code ?",
     "options": [
      "João a 3 imprimantes",
      "${nom} a ${n} imprimantes",
      "nom a n imprimantes"
     ],
     "answer": 0,
     "explain": "Les accents graves activent le remplacement. Avec des guillemets normaux, ${nom} resterait tel quel."
    },
    {
     "id": "vjr03b",
     "lv": 3,
     "title": "Nettoyer un email",
     "quiz": true,
     "base": ".trim() enlève les espaces autour, .toLowerCase() met en minuscules. On peut les enchaîner.",
     "code": "const email = \"  Ana@MAIL.be \";\nconsole.log(email.trim().toLowerCase());",
     "q": "Qu'affiche ce code ?",
     "options": [
      "ana@mail.be",
      "Ana@MAIL.be",
      "  ana@mail.be "
     ],
     "answer": 0,
     "explain": "C'est ton LOWER(TRIM(email)) en SQL, appliqué de gauche à droite."
    },
    {
     "id": "vjr03c",
     "lv": 3,
     "title": "Découper un texte",
     "quiz": true,
     "base": ".slice(0, 2) prend les caractères de la position 0 à 2 exclue. .length compte les caractères.",
     "code": "const iban = \"BE68539007547034\";\nconsole.log(iban.slice(0, 2), iban.length);",
     "q": "Qu'affiche ce code ?",
     "options": [
      "BE 16",
      "BE6 16",
      "BE 14"
     ],
     "answer": 0,
     "explain": "slice(0, 2) = SUBSTR(iban, 1, 2) en SQL. L'IBAN belge fait 16 caractères."
    },
    {
     "id": "vjr04a",
     "lv": 4,
     "title": "Si, sinon si, sinon",
     "quiz": true,
     "base": "if teste une condition entre parenthèses. else if ajoute un cas. JavaScript s'arrête au PREMIER test vrai.",
     "code": "const note = 15;\nif (note >= 16) {\n  console.log(\"A\");\n} else if (note >= 12) {\n  console.log(\"B\");\n} else {\n  console.log(\"C\");\n}",
     "q": "Qu'affiche ce code ?",
     "options": [
      "B",
      "A",
      "B\nC"
     ],
     "answer": 0,
     "explain": "15 >= 16 est faux, 15 >= 12 est vrai : B, et la suite est ignorée. C'est ton CASE WHEN."
    },
    {
     "id": "vjr04b",
     "lv": 4,
     "title": "&& et ||",
     "quiz": true,
     "base": "&& (et) : les deux conditions doivent être vraies. || (ou) : une seule suffit.",
     "code": "const age = 17;\nconst pays = \"BE\";\nif (age >= 18 && pays === \"BE\") {\n  console.log(\"accepté\");\n} else {\n  console.log(\"refusé\");\n}",
     "q": "Qu'affiche ce code ?",
     "options": [
      "refusé",
      "accepté",
      "Une erreur"
     ],
     "answer": 0,
     "explain": "pays === \"BE\" est vrai mais age >= 18 est faux : avec &&, tout est faux. Même logique qu'un WHERE avec AND."
    },
    {
     "id": "vjr04c",
     "lv": 4,
     "title": "La condition en une ligne",
     "quiz": true,
     "base": "condition ? valeurSiVrai : valeurSiFaux choisit une valeur en une ligne. On l'appelle le ternaire.",
     "code": "const m = 80;\nconst cat = m > 100 ? \"gros\" : \"petit\";\nconsole.log(cat);",
     "q": "Qu'affiche ce code ?",
     "options": [
      "petit",
      "gros",
      "true"
     ],
     "answer": 0,
     "explain": "80 > 100 est faux, donc la valeur après les deux-points. Un CASE WHEN m > 100 THEN 'gros' ELSE 'petit' END en une ligne."
    },
    {
     "id": "vjr05a",
     "lv": 5,
     "title": "Lire un tableau",
     "quiz": true,
     "base": "Un tableau range des valeurs dans l'ordre. v[0] est le premier. Le dernier est v[v.length - 1].",
     "code": "const v = [\"a\", \"b\", \"c\"];\nconsole.log(v[0], v[v.length - 1]);",
     "q": "Qu'affiche ce code ?",
     "options": [
      "a c",
      "a b",
      "b c"
     ],
     "answer": 0,
     "explain": "Les positions commencent à 0 : avec 3 éléments, la dernière est 2, soit length - 1."
    },
    {
     "id": "vjr05b",
     "lv": 5,
     "title": "Ajouter à un tableau",
     "quiz": true,
     "base": ".push() ajoute à la fin. .join(\", \") colle les éléments en un texte, pratique pour les afficher.",
     "code": "const l = [1, 2];\nl.push(5);\nconsole.log(l.length, l.join(\", \"));",
     "q": "Qu'affiche ce code ?",
     "options": [
      "3 1, 2, 5",
      "2 1, 2",
      "3 5, 1, 2"
     ],
     "answer": 0,
     "explain": "push ajoute à la fin, comme un INSERT d'une ligne. Note : un tableau const peut changer de contenu, on ne peut juste pas le remplacer."
    },
    {
     "id": "vjr05c",
     "lv": 5,
     "title": "Parcourir avec for...of",
     "quiz": true,
     "base": "for (const m of tableau) { ... } exécute le bloc une fois par élément.",
     "code": "let total = 0;\nfor (const m of [10, 20, 5]) {\n  total += m;\n}\nconsole.log(total);",
     "q": "Qu'affiche ce code ?",
     "options": [
      "35",
      "5",
      "10\n30\n35"
     ],
     "answer": 0,
     "explain": "Le console.log est après l'accolade fermante : il s'exécute une seule fois, à la fin. C'est ton SUM(m)."
    },
    {
     "id": "vjr06a",
     "lv": 6,
     "title": "Lire une propriété",
     "quiz": true,
     "base": "Un objet associe des noms (clés) à des valeurs, comme une ligne de table. On lit avec c.ville ou c[\"ville\"].",
     "code": "const c = { id: 7, ville: \"Wavre\" };\nconsole.log(c.ville, c[\"id\"]);",
     "q": "Qu'affiche ce code ?",
     "options": [
      "Wavre 7",
      "ville id",
      "Wavre undefined"
     ],
     "answer": 0,
     "explain": "Les deux écritures marchent. Les crochets servent quand le nom de la colonne est dans une variable."
    },
    {
     "id": "vjr06b",
     "lv": 6,
     "title": "Une clé absente",
     "quiz": true,
     "base": "Lire une clé qui n'existe pas donne undefined, sans erreur. a ?? b donne b si a est undefined ou null.",
     "code": "const c = { id: 7 };\nconsole.log(c.tel ?? \"inconnu\");",
     "q": "Qu'affiche ce code ?",
     "options": [
      "inconnu",
      "undefined",
      "Une erreur"
     ],
     "answer": 0,
     "explain": "c.tel vaut undefined, donc ?? prend la valeur de secours. C'est ton COALESCE(tel, 'inconnu')."
    },
    {
     "id": "vjr06c",
     "lv": 6,
     "title": "null ou undefined",
     "quiz": true,
     "base": "null = vide exprès (quelqu'un a mis « rien »). undefined = jamais rempli. Collés à un texte, ils s'écrivent tels quels.",
     "code": "const client = { tel: null };\nconsole.log(\"tel: \" + client.tel + \", fax: \" + client.fax);",
     "q": "Qu'affiche ce code ?",
     "options": [
      "tel: null, fax: undefined",
      "tel: undefined, fax: undefined",
      "tel: null, fax: null"
     ],
     "answer": 0,
     "explain": "tel existe et vaut null ; fax n'existe pas. Une API renvoie souvent null pour un champ vide : c'est ton NULL SQL. Un undefined signale plutôt une clé mal orthographiée."
    },
    {
     "id": "vjr07a",
     "lv": 7,
     "title": "Une fonction qui renvoie",
     "quiz": true,
     "base": "function nom(paramètres) { ... } crée une fonction. return renvoie le résultat à celui qui l'appelle.",
     "code": "function double(x) {\n  return x * 2;\n}\nconsole.log(double(4));",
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
     "id": "vjr07b",
     "lv": 7,
     "title": "La fonction fléchée",
     "quiz": true,
     "base": "(prix) => prix - 10 est une fonction fléchée : paramètres, flèche, résultat. Sans accolades, le résultat est renvoyé tout seul.",
     "code": "const remise = (prix) => prix - 10;\nconsole.log(remise(50));",
     "q": "Qu'affiche ce code ?",
     "options": [
      "40",
      "50",
      "prix - 10"
     ],
     "answer": 0,
     "explain": "C'est la même chose que function remise(prix) { return prix - 10; }, en plus court. Tu la verras partout dans le code moderne."
    },
    {
     "id": "vjr07c",
     "lv": 7,
     "title": "Afficher n'est pas renvoyer",
     "quiz": true,
     "base": "Une fonction sans return renvoie undefined, même si elle affiche quelque chose.",
     "code": "function f(x) {\n  console.log(x * 2);\n}\nconst r = f(3);\nconsole.log(\"r = \" + r);",
     "q": "Qu'affiche ce code ?",
     "options": [
      "6\nr = undefined",
      "6\nr = 6",
      "r = undefined"
     ],
     "answer": 0,
     "explain": "f affiche 6 mais ne renvoie rien : r vaut undefined. Erreur très fréquente quand on débute."
    },
    {
     "id": "vjr08a",
     "lv": 8,
     "title": "map : transformer chaque élément",
     "quiz": true,
     "base": ".map(fonction) applique la fonction à chaque élément et renvoie un NOUVEAU tableau de même taille.",
     "code": "const m = [10, 20];\nconsole.log(m.map(x => x + 5).join(\", \"));",
     "q": "Qu'affiche ce code ?",
     "options": [
      "15, 25",
      "10, 20, 5",
      "30"
     ],
     "answer": 0,
     "explain": "C'est ton SELECT m + 5 FROM t : une valeur calculée par ligne."
    },
    {
     "id": "vjr08b",
     "lv": 8,
     "title": "filter : garder certaines lignes",
     "quiz": true,
     "base": ".filter(fonction) garde les éléments pour lesquels la fonction répond vrai.",
     "code": "const m = [120, 40, 300];\nconsole.log(m.filter(x => x > 100).join(\", \"));",
     "q": "Qu'affiche ce code ?",
     "options": [
      "120, 300",
      "40",
      "true, false, true"
     ],
     "answer": 0,
     "explain": "C'est ton WHERE m > 100. filter renvoie les éléments, pas les vrai/faux."
    },
    {
     "id": "vjr08c",
     "lv": 8,
     "title": "reduce : tout résumer",
     "quiz": true,
     "base": ".reduce((acc, x) => acc + x, 0) part de 0 et ajoute chaque élément à l'accumulateur acc.",
     "code": "const m = [10, 20, 5];\nconsole.log(m.reduce((acc, x) => acc + x, 0));",
     "q": "Qu'affiche ce code ?",
     "options": [
      "35",
      "0",
      "10,20,5"
     ],
     "answer": 0,
     "explain": "acc vaut 0, puis 10, 30, 35. C'est ton SUM(m) : reduce résume un tableau en une seule valeur."
    },
    {
     "id": "vjr09a",
     "lv": 9,
     "title": "Le piège de sort",
     "quiz": true,
     "base": ".sort() sans argument trie comme des TEXTES, même des nombres. Il modifie le tableau lui-même.",
     "code": "const v = [10, 9, 1];\nv.sort();\nconsole.log(v.join(\" \"));",
     "q": "Qu'affiche ce code ?",
     "options": [
      "1 10 9",
      "1 9 10",
      "10 9 1"
     ],
     "answer": 0,
     "explain": "En texte, \"10\" passe avant \"9\" car \"1\" < \"9\". Pour des nombres, on écrit v.sort((a, b) => a - b). Même piège qu'un ORDER BY sur une colonne VARCHAR."
    },
    {
     "id": "vjr09b",
     "lv": 9,
     "title": "JSON.stringify",
     "quiz": true,
     "base": "JSON.stringify(objet) transforme un objet en texte JSON, le format des API et des fichiers .json.",
     "code": "const c = { id: 7, actif: true };\nconst txt = JSON.stringify(c);\nconsole.log(txt, typeof txt);",
     "q": "Qu'affiche ce code ?",
     "options": [
      "{\"id\":7,\"actif\":true} string",
      "{id: 7, actif: true} object",
      "{\"id\":7,\"actif\":true} object"
     ],
     "answer": 0,
     "explain": "En JSON, les clés ont des guillemets doubles et il n'y a pas d'espace. Le résultat est un simple texte, prêt à être envoyé ou stocké."
    },
    {
     "id": "vjr09c",
     "lv": 9,
     "title": "JSON.parse",
     "quiz": true,
     "base": "JSON.parse(texte) fait l'inverse : un texte JSON redevient un objet qu'on peut lire.",
     "code": "const txt = '{\"nom\":\"Ana\",\"age\":30}';\nconst o = JSON.parse(txt);\nconsole.log(o.age + 1);",
     "q": "Qu'affiche ce code ?",
     "options": [
      "31",
      "301",
      "Une erreur"
     ],
     "answer": 0,
     "explain": "Après parse, age est un vrai nombre : 30 + 1 = 31. C'est ce que tu feras avec chaque réponse d'API."
    },
    {
     "id": "vjr10a",
     "lv": 10,
     "title": "Changer le texte de la page",
     "quiz": true,
     "base": "Dans une page web, document.querySelector(\"#total\") trouve l'élément d'id total. .textContent lit ou change son texte.",
     "code": "const el = document.querySelector(\"#total\");\nel.textContent = \"Total : \" + 42;\nconsole.log(el.textContent);",
     "q": "Qu'affiche ce code ?",
     "options": [
      "Total : 42",
      "#total",
      "Total : "
     ],
     "answer": 0,
     "explain": "C'est ainsi que ton appli affiche un score ou une pastille : on trouve l'élément, puis on change son texte."
    },
    {
     "id": "vjr10b",
     "lv": 10,
     "title": "Réagir à un clic",
     "quiz": true,
     "base": "addEventListener(\"click\", fonction) range la fonction : elle s'exécute PLUS TARD, à chaque clic. .click() simule un clic.",
     "code": "const bouton = document.querySelector(\"#ok\");\nlet n = 0;\nbouton.addEventListener(\"click\", () => { n++; });\nconsole.log(\"avant\", n);\nbouton.click();\nbouton.click();\nconsole.log(\"après\", n);",
     "q": "Qu'affiche ce code ?",
     "options": [
      "avant 0\naprès 2",
      "avant 1\naprès 2",
      "avant 0\naprès 0"
     ],
     "answer": 0,
     "explain": "Enregistrer l'écouteur n'exécute rien. Chaque clic lance la fonction, d'où 2. n++ veut dire n += 1."
    },
    {
     "id": "vjr10c",
     "lv": 10,
     "title": "Attendre une réponse : async et await",
     "quiz": true,
     "base": "Un appel réseau (fetch) prend du temps et renvoie une promesse. Dans une fonction async, await attend son résultat. Ici, fetchFaux imite fetch.",
     "code": "function fetchFaux(url) {\n  return Promise.resolve({ json: () => Promise.resolve([{ id: 1 }, { id: 2 }]) });\n}\nasync function charge() {\n  const rep = await fetchFaux(\"/api/clients\");\n  const data = await rep.json();\n  console.log(data.length + \" clients\");\n}\ncharge();",
     "q": "Qu'affiche ce code ?",
     "options": [
      "2 clients",
      "undefined clients",
      "[object Promise] clients"
     ],
     "answer": 0,
     "explain": "Deux attentes : la réponse, puis son contenu JSON (rep.json() est aussi une promesse). C'est le schéma de tout appel d'API en JavaScript."
    }
   ],
   "exam": {
    "kind": "quiz",
    "items": [
     {
      "code": "let a = 2;\nlet b = a;\na = 10;\nconsole.log(b);",
      "q": "Qu'affiche ce code ?",
      "options": [
       "2",
       "10",
       "a"
      ],
      "answer": 0
     },
     {
      "code": "console.log(\"3\" * \"4\", \"3\" + \"4\");",
      "q": "Qu'affiche ce code ?",
      "options": [
       "12 34",
       "34 34",
       "12 12"
      ],
      "answer": 0
     },
     {
      "code": "console.log(null == undefined);\nconsole.log(null === undefined);",
      "q": "Qu'affiche ce code ?",
      "options": [
       "true\nfalse",
       "false\nfalse",
       "true\ntrue"
      ],
      "answer": 0
     },
     {
      "code": "const s = \"Data Quality\";\nconsole.log(s.toLowerCase().replaceAll(\" \", \"_\"));",
      "q": "Qu'affiche ce code ?",
      "options": [
       "data_quality",
       "Data_Quality",
       "data quality"
      ],
      "answer": 0
     },
     {
      "code": "const t = [5, 8, 2];\nconsole.log(t[1] + t[t.length - 1]);",
      "q": "Qu'affiche ce code ?",
      "options": [
       "10",
       "7",
       "13"
      ],
      "answer": 0
     },
     {
      "code": "let n = 0;\nfor (let i = 1; i <= 3; i++) {\n  n += i;\n}\nconsole.log(n);",
      "q": "Qu'affiche ce code ?",
      "options": [
       "6",
       "3",
       "10"
      ],
      "answer": 0
     },
     {
      "code": "const codes = [\"BE\", \"NL\"];\nconsole.log(codes.includes(\"FR\"), codes.indexOf(\"NL\"));",
      "q": "Qu'affiche ce code ?",
      "options": [
       "false 1",
       "false 2",
       "true 1"
      ],
      "answer": 0
     },
     {
      "code": "const c = { a: 1 };\nc.b = 2;\nconsole.log(Object.keys(c).length);",
      "q": "Qu'affiche ce code ?",
      "options": [
       "2",
       "1",
       "3"
      ],
      "answer": 0
     },
     {
      "code": "const f = (a, b = 2) => a * b;\nconsole.log(f(3), f(3, 3));",
      "q": "Qu'affiche ce code ?",
      "options": [
       "6 9",
       "3 9",
       "6 6"
      ],
      "answer": 0
     },
     {
      "code": "const v = [3, 20, 100].sort((a, b) => b - a);\nconsole.log(v.join(\" \"));",
      "q": "Qu'affiche ce code ?",
      "options": [
       "100 20 3",
       "3 20 100",
       "20 3 100"
      ],
      "answer": 0
     },
     {
      "code": "async function go() {\n  console.log(\"B\");\n  await null;\n  console.log(\"D\");\n}\nconsole.log(\"A\");\ngo();\nconsole.log(\"C\");",
      "q": "Qu'affiche ce code ?",
      "options": [
       "A\nB\nC\nD",
       "A\nB\nD\nC",
       "A\nC\nB\nD"
      ],
      "answer": 0
     },
     {
      "code": "const el = document.querySelector(\"#inexistant\");\nconsole.log(el.textContent);",
      "q": "Que se passe-t-il ?",
      "options": [
       "Une erreur TypeError : el vaut null",
       "undefined",
       "Un texte vide"
      ],
      "answer": 0
     }
    ],
    "pass": 10
   }
  },
  {
   "n": 2,
   "key": "vjs2",
   "name": "Intermédiaire",
   "verb": "Compléter le code",
   "kanji": "中",
   "color": "--ai",
   "levels": [
    "Texte : découper et recoller",
    "Valeurs vides et comparaisons",
    "Boucles plus fines",
    "Une table en JavaScript",
    "Compter et grouper",
    "Trier",
    "Fonctions utiles",
    "Erreurs et validation",
    "Réconcilier",
    "JSON d'API et async"
   ],
   "intro": "Le code a un trou ___ : tu choisis le morceau qui donne le résultat attendu. Les mauvaises options donnent un autre résultat ou une erreur, toutes vérifiées avec node. Examen final : 12 trous inédits, 10 bonnes réponses pour passer.",
   "lessons": [
    {
     "id": "vjc01a",
     "lv": 1,
     "title": "split : découper une ligne",
     "quiz": true,
     "base": "texte.split(\";\") découpe un texte à chaque ; et renvoie un tableau.",
     "code": "const ligne = \"Ana;Wavre;30\";\nconst champs = ligne.___(\";\");\nconsole.log(champs[1]);",
     "want": "Wavre",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "split",
      "trim",
      "join"
     ],
     "answer": 0,
     "explain": "split découpe : [\"Ana\", \"Wavre\", \"30\"], et [1] prend le 2e champ. C'est ainsi qu'on lit une ligne de CSV à la main."
    },
    {
     "id": "vjc01b",
     "lv": 1,
     "title": "join : recoller",
     "quiz": true,
     "base": "tableau.join(\"-\") recolle les éléments avec - entre eux.",
     "code": "console.log([\"2026\", \"12\", \"04\"].___(\"-\"));",
     "want": "2026-12-04",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "join",
      "split",
      "concat"
     ],
     "answer": 0,
     "explain": "join est l'inverse de split. Pratique pour fabriquer une date ISO ou une clé composée."
    },
    {
     "id": "vjc01c",
     "lv": 1,
     "title": "replaceAll : remplacer partout",
     "quiz": true,
     "base": "texte.replaceAll(a, b) remplace CHAQUE a par b. replace ne remplace que le premier.",
     "code": "const tel = \"0470 12 34 56\";\nconsole.log(tel.___(\" \", \"\"));",
     "want": "0470123456",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "replaceAll",
      "replace",
      "split"
     ],
     "answer": 0,
     "explain": "replace(\" \", \"\") donnerait \"047012 34 56\" : seul le premier espace part. Un piège classique de nettoyage avant migration."
    },
    {
     "id": "vjc02a",
     "lv": 2,
     "title": "Un texte vide compte comme faux",
     "quiz": true,
     "base": "\"\", 0, null, undefined et NaN comptent comme faux dans un if. ! inverse.",
     "code": "const email = \"\";\nif (___) {\n  console.log(\"manquant\");\n} else {\n  console.log(\"ok\");\n}",
     "want": "manquant",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "!email",
      "email",
      "email === null"
     ],
     "answer": 0,
     "explain": "!email est vrai quand email est vide. Mais \"\" n'est pas null, d'où l'échec de la 3e option. Comme '' et NULL en SQL."
    },
    {
     "id": "vjc02b",
     "lv": 2,
     "title": "Une valeur de secours",
     "quiz": true,
     "base": "a ?? b vaut b seulement si a est null ou undefined.",
     "code": "const c = { ville: null };\nconsole.log(c.ville ___ \"inconnue\");",
     "want": "inconnue",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "??",
      "&&",
      "==="
     ],
     "answer": 0,
     "explain": "C'est ton COALESCE(ville, 'inconnue'). && renverrait null, === comparerait."
    },
    {
     "id": "vjc02c",
     "lv": 2,
     "title": "Comparer sans surprise",
     "quiz": true,
     "base": "=== compare valeur et type. Un code reçu en texte n'est pas égal au nombre.",
     "code": "const code = \"0\";\nif (code ___ 0) {\n  console.log(\"égal\");\n} else {\n  console.log(\"différent\");\n}",
     "want": "différent",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "===",
      "==",
      "="
     ],
     "answer": 0,
     "explain": "== convertirait et dirait égal. Un seul = essaie de ranger 0 dans la const : erreur. Toujours === pour comparer des clés."
    },
    {
     "id": "vjc03a",
     "lv": 3,
     "title": "while : tant que",
     "quiz": true,
     "base": "while (condition) { ... } répète tant que la condition est vraie. Fais-la évoluer, sinon la boucle ne s'arrête jamais.",
     "code": "let n = 1;\nwhile (n ___ 100) {\n  n = n * 2;\n}\nconsole.log(n);",
     "want": "128",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "<",
      ">",
      "==="
     ],
     "answer": 0,
     "explain": "On double tant que n < 100 : 1, 2, 4, ... 64, 128. À 128, la condition est fausse et on sort."
    },
    {
     "id": "vjc03b",
     "lv": 3,
     "title": "break : sortir tout de suite",
     "quiz": true,
     "base": "break arrête la boucle immédiatement. continue passe au tour suivant.",
     "code": "for (const x of [3, 12, 15]) {\n  if (x > 10) {\n    console.log(\"trouvé\", x);\n    ___;\n  }\n}",
     "want": "trouvé 12",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "break",
      "continue",
      "null"
     ],
     "answer": 0,
     "explain": "break sort au premier trouvé. Avec continue, ou une ligne qui ne fait rien, 15 serait aussi affiché."
    },
    {
     "id": "vjc03c",
     "lv": 3,
     "title": "La boucle for classique",
     "quiz": true,
     "base": "for (let i = 0; i < n; i++) compte de 0 à n - 1. Utile quand tu as besoin de la position.",
     "code": "const noms = [\"Ana\", \"Bob\"];\nfor (let i = 0; i ___ noms.length; i++) {\n  console.log(i, noms[i]);\n}",
     "want": "0 Ana\n1 Bob",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "<",
      "<=",
      ">"
     ],
     "answer": 0,
     "explain": "Avec <=, on irait jusqu'à la position 2, qui n'existe pas (undefined). L'erreur « un de trop » est la plus classique des boucles."
    },
    {
     "id": "vjc04a",
     "lv": 4,
     "title": "Une table en JavaScript",
     "quiz": true,
     "base": "Un tableau d'objets, c'est une table : chaque objet est une ligne. C'est exactement ce que renvoie une API.",
     "code": "const clients = [{ nom: \"Ana\", ville: \"Wavre\" }, { nom: \"Bob\", ville: \"Gand\" }];\nfor (const c of clients) {\n  console.log(c.___);\n}",
     "want": "Ana\nBob",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "nom",
      "ville",
      "[0]"
     ],
     "answer": 0,
     "explain": "c.nom lit la colonne nom de chaque ligne. c.[0] n'est pas du JavaScript valide."
    },
    {
     "id": "vjc04b",
     "lv": 4,
     "title": "Filtrer puis choisir une colonne",
     "quiz": true,
     "base": "filter garde des lignes, map garde une colonne : SELECT nom FROM clients WHERE ...",
     "code": "const clients = [{ nom: \"Ana\", ville: \"Wavre\" }, { nom: \"Bob\", ville: \"Gand\" }];\nconst noms = clients.filter(c => c.ville ___ \"Wavre\").map(c => c.nom);\nconsole.log(noms.join(\", \"));",
     "want": "Ana",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "===",
      "!==",
      "="
     ],
     "answer": 0,
     "explain": "Avec un seul =, on écrase la ville de chaque ligne et tout passe : un bug silencieux qui modifie tes données."
    },
    {
     "id": "vjc04c",
     "lv": 4,
     "title": "find : la première ligne",
     "quiz": true,
     "base": ".find(fonction) renvoie la PREMIÈRE ligne qui répond vrai (ou undefined).",
     "code": "const clients = [{ nom: \"Ana\", ville: \"Wavre\" }, { nom: \"Bob\", ville: \"Gand\" }];\nconst c = clients.___(c => c.nom === \"Bob\");\nconsole.log(c.ville);",
     "want": "Gand",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "find",
      "filter",
      "some"
     ],
     "answer": 0,
     "explain": "filter renverrait un tableau (sans propriété ville), some renverrait juste true. find = WHERE ... LIMIT 1."
    },
    {
     "id": "vjc05a",
     "lv": 5,
     "title": "Compter par valeur",
     "quiz": true,
     "base": "compte[v] = (compte[v] ?? 0) + 1 : la recette pour compter. C'est un GROUP BY ... COUNT(*) fait main.",
     "code": "const villes = [\"Wavre\", \"Gand\", \"Wavre\"];\nconst compte = {};\nfor (const v of villes) {\n  compte[v] = (compte[v] ___ 0) + 1;\n}\nconsole.log(JSON.stringify(compte));",
     "want": "{\"Wavre\":2,\"Gand\":1}",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "??",
      "&&",
      "+"
     ],
     "answer": 0,
     "explain": "La première fois, compte[v] est undefined : ?? donne 0, puis + 1. Sans ça, undefined + 1 donne NaN."
    },
    {
     "id": "vjc05b",
     "lv": 5,
     "title": "Sommer par clé",
     "quiz": true,
     "base": "Même recette que pour compter, mais on ajoute une quantité au lieu de 1.",
     "code": "const ventes = [{ mat: \"PLA\", g: 10 }, { mat: \"PETG\", g: 5 }, { mat: \"PLA\", g: 7 }];\nconst tot = {};\nfor (const v of ventes) {\n  tot[v.mat] = (tot[v.mat] ?? 0) ___ v.g;\n}\nconsole.log(JSON.stringify(tot));",
     "want": "{\"PLA\":17,\"PETG\":5}",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "+",
      "-",
      "*"
     ],
     "answer": 0,
     "explain": "GROUP BY mat avec SUM(g). Le motif (x ?? 0) + valeur revient partout en data."
    },
    {
     "id": "vjc05c",
     "lv": 5,
     "title": "La valeur de départ de reduce",
     "quiz": true,
     "base": "Le 2e argument de reduce est la valeur de départ de l'accumulateur.",
     "code": "const ventes = [{ g: 10 }, { g: 5 }, { g: 7 }];\nconst total = ventes.reduce((acc, v) => acc + v.g, ___);\nconsole.log(total);",
     "want": "22",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "0",
      "\"\"",
      "1"
     ],
     "answer": 0,
     "explain": "Avec \"\", on partirait d'un texte et + collerait : \"1057\". Avec 1, le total serait faux d'une unité."
    },
    {
     "id": "vjc06a",
     "lv": 6,
     "title": "Trier des nombres",
     "quiz": true,
     "base": "sort((a, b) => a - b) trie des nombres du plus petit au plus grand. b - a, du plus grand au plus petit.",
     "code": "console.log([10, 9, 1].sort(___).join(\" \"));",
     "want": "1 9 10",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "(a, b) => a - b",
      "(a, b) => b - a",
      ""
     ],
     "answer": 0,
     "explain": "Sans fonction, sort trie comme des textes : 1 10 9. La fonction dit qui passe devant."
    },
    {
     "id": "vjc06b",
     "lv": 6,
     "title": "Trier par une colonne",
     "quiz": true,
     "base": "Pour trier des lignes, on compare une colonne : (a, b) => a.v - b.v. C'est ton ORDER BY v.",
     "code": "const prix = [{ p: \"A\", v: 30 }, { p: \"B\", v: 10 }];\nprix.sort((a, b) => ___);\nconsole.log(prix.map(x => x.p).join(\" \"));",
     "want": "B A",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "a.v - b.v",
      "b.v - a.v",
      "a.p - b.p"
     ],
     "answer": 0,
     "explain": "a.p - b.p soustrait des textes : NaN, et rien ne bouge. Pour trier du texte, il faut localeCompare."
    },
    {
     "id": "vjc06c",
     "lv": 6,
     "title": "Trier du texte comme un humain",
     "quiz": true,
     "base": "a.localeCompare(b) compare deux textes selon la langue : les majuscules ne passent plus avant tout le reste.",
     "code": "const noms = [\"bob\", \"Ana\", \"Carl\"];\nnoms.sort((a, b) => a.___(b));\nconsole.log(noms.join(\" \"));",
     "want": "Ana bob Carl",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "localeCompare",
      "concat",
      "includes"
     ],
     "answer": 0,
     "explain": "Un sort() simple donnerait Ana Carl bob : les majuscules d'abord. Un vrai sujet de data quality sur des listes de noms."
    },
    {
     "id": "vjc07a",
     "lv": 7,
     "title": "Un paramètre par défaut",
     "quiz": true,
     "base": "(ht, tva = 21) : si on ne donne pas tva, elle vaut 21.",
     "code": "const ttc = (ht, tva ___ 21) => ht + ht * tva / 100;\nconsole.log(ttc(200));",
     "want": "242",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "=",
      "==",
      ":"
     ],
     "answer": 0,
     "explain": "200 + 200 × 21 / 100 = 242. Les valeurs par défaut évitent d'oublier un paramètre."
    },
    {
     "id": "vjc07b",
     "lv": 7,
     "title": "Une fonction qui teste",
     "quiz": true,
     "base": "Une fonction peut renvoyer directement le résultat d'un test : true ou false.",
     "code": "const estPair = n => n % 2 ___ 0;\nconsole.log(estPair(4), estPair(7));",
     "want": "true false",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "===",
      "!==",
      "="
     ],
     "answer": 0,
     "explain": "% donne le reste de la division. 4 % 2 vaut 0 : pair. Avec un seul =, le code ne se lance même pas."
    },
    {
     "id": "vjc07c",
     "lv": 7,
     "title": "Renvoyer un texte construit",
     "quiz": true,
     "base": "Une fonction fléchée peut renvoyer un template literal.",
     "code": "const salut = nom => ___;\nconsole.log(salut(\"Ana\"));",
     "want": "Bonjour Ana",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "`Bonjour ${nom}`",
      "\"Bonjour ${nom}\"",
      "`Bonjour nom`"
     ],
     "answer": 0,
     "explain": "Seuls les accents graves remplacent ${nom}. Avec des guillemets, tu obtiens le texte brut."
    },
    {
     "id": "vjc08a",
     "lv": 8,
     "title": "try / catch",
     "quiz": true,
     "base": "try essaie un bloc. Si une erreur arrive, catch (e) l'attrape au lieu de tout arrêter.",
     "code": "try {\n  JSON.parse(\"{pas du json}\");\n  console.log(\"ok\");\n} ___ (e) {\n  console.log(\"JSON invalide\");\n}",
     "want": "JSON invalide",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "catch",
      "except",
      "finally"
     ],
     "answer": 0,
     "explain": "except, c'est Python. En JavaScript, c'est catch. Indispensable quand tu lis un fichier ou une API que tu ne contrôles pas."
    },
    {
     "id": "vjc08b",
     "lv": 8,
     "title": "Lever sa propre erreur",
     "quiz": true,
     "base": "throw new Error(\"message\") arrête la fonction et signale le problème. e.message relit le texte.",
     "code": "function verifie(age) {\n  if (age < 0) ___ new Error(\"âge négatif\");\n  return age;\n}\ntry {\n  verifie(-1);\n} catch (e) {\n  console.log(e.message);\n}",
     "want": "âge négatif",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "throw",
      "return",
      "console.log"
     ],
     "answer": 0,
     "explain": "return renverrait l'erreur comme une valeur normale, sans rien arrêter. throw déclenche le catch : c'est ainsi qu'une règle de validation bloque une ligne."
    },
    {
     "id": "vjc08c",
     "lv": 8,
     "title": "Un nombre invalide",
     "quiz": true,
     "base": "Number(\"abc\") donne NaN (Not a Number). Number.isNaN(x) le détecte.",
     "code": "const m = Number(\"12,5\");\nconsole.log(___(m) ? \"invalide\" : m);",
     "want": "invalide",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "Number.isNaN",
      "Number.isInteger",
      "Boolean"
     ],
     "answer": 0,
     "explain": "JavaScript attend un point décimal : \"12,5\" donne NaN. Un montant belge non converti, c'est une ligne rejetée en migration."
    },
    {
     "id": "vjc09a",
     "lv": 9,
     "title": "Set et has",
     "quiz": true,
     "base": "new Set(tableau) crée un ensemble sans doublons. .has(x) répond s'il contient x, très vite.",
     "code": "const cible = new Set([1, 2, 4]);\nconst manquants = [1, 2, 3, 4].filter(id => !cible.___(id));\nconsole.log(manquants.join(\", \"));",
     "want": "3",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "has",
      "includes",
      "add"
     ],
     "answer": 0,
     "explain": "Un Set n'a pas includes (c'est pour les tableaux). Les manquants : ton LEFT JOIN cible ... WHERE cible.id IS NULL."
    },
    {
     "id": "vjc09b",
     "lv": 9,
     "title": "Dédoublonner",
     "quiz": true,
     "base": "Un Set ne garde chaque valeur qu'une fois. .size donne sa taille.",
     "code": "const ids = [3, 1, 3, 2, 1];\nconsole.log(new Set(ids).___);",
     "want": "3",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "size",
      "length",
      "count"
     ],
     "answer": 0,
     "explain": "Un Set a size, un tableau a length. Ici : COUNT(DISTINCT id) = 3."
    },
    {
     "id": "vjc09c",
     "lv": 9,
     "title": "Les lignes en trop",
     "quiz": true,
     "base": "!tableau.includes(x) répond vrai si x n'est PAS dans le tableau.",
     "code": "const src = [1, 2, 3];\nconst cible = [2, 3, 9];\nconsole.log(cible.filter(id => !src.___(id)).join(\", \"));",
     "want": "9",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "includes",
      "indexOf",
      "at"
     ],
     "answer": 0,
     "explain": "indexOf renvoie une position (0, 1, 2...) ou -1 : !indexOf ne veut rien dire. Les lignes de la cible absentes de la source : des lignes en trop."
    },
    {
     "id": "vjc10a",
     "lv": 10,
     "title": "Lire une réponse d'API",
     "quiz": true,
     "base": "Une API renvoie du texte JSON. JSON.parse le transforme en objet.",
     "code": "const rep = '{\"clients\":[{\"id\":1},{\"id\":2}]}';\nconst data = JSON.___(rep);\nconsole.log(data.clients.length);",
     "want": "2",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "parse",
      "stringify",
      "from"
     ],
     "answer": 0,
     "explain": "stringify va dans l'autre sens (objet vers texte). Après parse, data.clients est un vrai tableau."
    },
    {
     "id": "vjc10b",
     "lv": 10,
     "title": "Ne pas oublier await",
     "quiz": true,
     "base": "Sans await, on récupère la promesse, pas le résultat.",
     "code": "function apiFausse() {\n  return Promise.resolve({ total: 3 });\n}\nasync function main() {\n  const r = ___ apiFausse();\n  console.log(r.total);\n}\nmain();",
     "want": "3",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "await",
      "async",
      "return"
     ],
     "answer": 0,
     "explain": "Sans await, r est une promesse et r.total vaut undefined. C'est LE bug numéro un avec fetch."
    },
    {
     "id": "vjc10c",
     "lv": 10,
     "title": "Vérifier la réponse",
     "quiz": true,
     "base": "Une réponse fetch a .ok (vrai si le code HTTP est 200 à 299) et .status (le code).",
     "code": "async function charge(fetchFn) {\n  const rep = await fetchFn();\n  if (!rep.___) {\n    console.log(\"Erreur HTTP\", rep.status);\n    return;\n  }\n  console.log(\"ok\");\n}\ncharge(() => Promise.resolve({ ok: false, status: 404, json: () => Promise.resolve({}) }));",
     "want": "Erreur HTTP 404",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "ok",
      "status",
      "json"
     ],
     "answer": 0,
     "explain": "fetch ne lève pas d'erreur sur un 404 : c'est à toi de tester rep.ok. Sinon tu traites une page d'erreur comme des données."
    }
   ],
   "exam": {
    "kind": "quiz",
    "items": [
     {
      "code": "const nom = \"  ana  \";\nconsole.log(nom.___());",
      "want": "ana",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "trim",
       "toUpperCase",
       "slice"
      ],
      "answer": 0
     },
     {
      "code": "const t = \"data quality lead\".split(\" \").map(w => w[0].___() + w.slice(1));\nconsole.log(t.join(\" \"));",
      "want": "Data Quality Lead",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "toUpperCase",
       "toLowerCase",
       "trim"
      ],
      "answer": 0
     },
     {
      "code": "let n = 0;\nwhile (n ___ 3) {\n  n++;\n}\nconsole.log(n);",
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
      "code": "const rows = [{ id: 1, ok: true }, { id: 2, ok: false }];\nconsole.log(rows.filter(r => ___).map(r => r.id).join(\",\"));",
      "want": "2",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "!r.ok",
       "r.ok",
       "r.id === 1"
      ],
      "answer": 0
     },
     {
      "code": "const c = {};\nfor (const m of [\"PLA\", \"PLA\", \"ABS\"]) {\n  c[m] = (c[m] ?? 0) + 1;\n}\nconsole.log(c.___);",
      "want": "2",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "PLA",
       "ABS",
       "length"
      ],
      "answer": 0
     },
     {
      "code": "console.log([\"b\", \"a\", \"c\"].___().join(\"\"));",
      "want": "abc",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "sort",
       "reverse",
       "flat"
      ],
      "answer": 0
     },
     {
      "code": "const carre = x => ___;\nconsole.log(carre(4));",
      "want": "16",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "x * x",
       "{ x * x }",
       "x + x"
      ],
      "answer": 0
     },
     {
      "code": "try {\n  null.length;\n} catch (e) {\n  console.log(e.___);\n}",
      "want": "TypeError",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "name",
       "message",
       "type"
      ],
      "answer": 0
     },
     {
      "code": "const a = new Set([1, 2]);\nconst b = [2, 3];\nconsole.log(b.filter(x => a.___(x)).join(\",\"));",
      "want": "2",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "has",
       "add",
       "size"
      ],
      "answer": 0
     },
     {
      "code": "const txt = JSON.___({ id: 1 });\nconsole.log(txt);",
      "want": "{\"id\":1}",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "stringify",
       "parse",
       "toString"
      ],
      "answer": 0
     },
     {
      "code": "async function f() {\n  return 5;\n}\nf().___(v => console.log(v * 2));",
      "want": "10",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "then",
       "map",
       "catch"
      ],
      "answer": 0
     },
     {
      "code": "console.log([1, 2, 3].___((s, x) => s + x, 0));",
      "want": "6",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "reduce",
       "map",
       "filter"
      ],
      "answer": 0
     }
    ],
    "pass": 10
   }
  },
  {
   "n": 3,
   "key": "vjs3",
   "name": "Master",
   "verb": "Écrire le code",
   "kanji": "上",
   "color": "--accent",
   "levels": [
    "Tes premières fonctions",
    "Nettoyer du texte",
    "Décider",
    "Boucles et tableaux",
    "Objets et comptages",
    "Requêtes sur un tableau d'objets",
    "Trier et classer",
    "Valider les données",
    "Réconcilier",
    "JSON d'API et appli"
   ],
   "runner": "js",
   "intro": "C'est toi qui écris. Chaque exercice est vérifié par des tests eq(obtenu, attendu), exécutés dans ton téléphone. Nettoyage, groupement, réconciliation, JSON d'API, petites fonctions d'appli. Examen final : 3 scripts de travail, sans indice. Les réussir = diplôme de maître.",
   "lessons": [
    {
     "id": "vjw01a",
     "lv": 1,
     "title": "Aire d'un plateau",
     "base": "function nom(paramètres) { return ...; }. Les tests appellent ta fonction et comparent le résultat avec eq(obtenu, attendu).",
     "task": "Écris aire(l, h) qui renvoie l'aire d'un rectangle (l fois h).",
     "starter": "function aire(l, h) {\n  // à toi\n}\n",
     "tests": "eq(aire(2, 3), 6);\neq(aire(10, 0), 0);",
     "hint": "return l * h;"
    },
    {
     "id": "vjw01b",
     "lv": 1,
     "title": "Prix TVA comprise",
     "base": "Math.round(x * 100) / 100 arrondit à 2 décimales.",
     "task": "Écris ttc(ht) qui renvoie le prix TVA 21 % comprise, arrondi à 2 décimales.",
     "starter": "function ttc(ht) {\n  // à toi\n}\n",
     "tests": "eq(ttc(100), 121);\neq(ttc(9.99), 12.09);",
     "hint": "return Math.round(ht * 1.21 * 100) / 100;"
    },
    {
     "id": "vjw01c",
     "lv": 1,
     "title": "Initiales",
     "base": "texte[0] donne la première lettre. Un template literal colle le tout.",
     "task": "Écris initiales(prenom, nom) qui renvoie par exemple \"A.L.\" pour Ana Lima, en majuscules.",
     "starter": "function initiales(prenom, nom) {\n  // à toi\n}\n",
     "tests": "eq(initiales(\"Ana\", \"Lima\"), \"A.L.\");\neq(initiales(\"joão\", \"silva\"), \"J.S.\");",
     "hint": "return `${prenom[0].toUpperCase()}.${nom[0].toUpperCase()}.`;"
    },
    {
     "id": "vjw02a",
     "lv": 2,
     "title": "Normaliser un téléphone",
     "base": "Tu peux enchaîner plusieurs .replaceAll().",
     "task": "Écris normaliseTel(s) qui enlève les espaces, les points et les / d'un numéro.",
     "starter": "function normaliseTel(s) {\n  // à toi\n}\n",
     "tests": "eq(normaliseTel(\"0470 12.34/56\"), \"0470123456\");\neq(normaliseTel(\"010 22 33 44\"), \"010223344\");",
     "hint": "s.replaceAll(\" \", \"\").replaceAll(\".\", \"\").replaceAll(\"/\", \"\")"
    },
    {
     "id": "vjw02b",
     "lv": 2,
     "title": "Masquer un IBAN (RGPD)",
     "base": "s.slice(0, 4) = les 4 premiers caractères, s.slice(-4) = les 4 derniers. \"*\".repeat(3) donne \"***\".",
     "task": "Écris masqueIban(s) qui garde les 4 premiers et les 4 derniers caractères, et remplace tout le milieu par des *.",
     "starter": "function masqueIban(s) {\n  // à toi\n}\n",
     "tests": "eq(masqueIban(\"BE68539007547034\"), \"BE68********7034\");\neq(masqueIban(\"NL91ABNA0417164300\").length, 18);",
     "hint": "s.slice(0, 4) + \"*\".repeat(s.length - 8) + s.slice(-4)"
    },
    {
     "id": "vjw02c",
     "lv": 2,
     "title": "Fabriquer un slug",
     "base": "Un slug est un identifiant propre pour une URL ou un nom de fichier.",
     "task": "Écris slug(titre) : enlève les espaces autour, met en minuscules et remplace les espaces par des -.",
     "starter": "function slug(titre) {\n  // à toi\n}\n",
     "tests": "eq(slug(\" Data Quality Lead \"), \"data-quality-lead\");\neq(slug(\"Kizuna\"), \"kizuna\");",
     "hint": "titre.trim().toLowerCase().replaceAll(\" \", \"-\")"
    },
    {
     "id": "vjw03a",
     "lv": 3,
     "title": "Catégoriser un montant",
     "base": "if / else if / else, testés dans l'ordre. Un return sort de la fonction tout de suite.",
     "task": "Écris categorie(m) : \"petit\" si m < 100, \"moyen\" si m < 1000, sinon \"gros\".",
     "starter": "function categorie(m) {\n  // à toi\n}\n",
     "tests": "eq(categorie(50), \"petit\");\neq(categorie(100), \"moyen\");\neq(categorie(999), \"moyen\");\neq(categorie(5000), \"gros\");",
     "hint": "if (m < 100) return \"petit\"; puis if (m < 1000) ..."
    },
    {
     "id": "vjw03b",
     "lv": 3,
     "title": "Un âge plausible",
     "base": "a >= 0 && a <= 120 vaut directement true ou false.",
     "task": "Écris ageValide(a) qui renvoie true si a est entre 0 et 120 inclus, sinon false.",
     "starter": "function ageValide(a) {\n  // à toi\n}\n",
     "tests": "eq(ageValide(0), true);\neq(ageValide(120), true);\neq(ageValide(-1), false);\neq(ageValide(150), false);",
     "hint": "return a >= 0 && a <= 120;"
    },
    {
     "id": "vjw03c",
     "lv": 3,
     "title": "Statut d'un comptage",
     "base": "Un contrôle de migration compare le nombre de lignes source et cible.",
     "task": "Écris statut(src, cible) : \"OK\" si égaux, \"MANQUANT\" si cible < src, sinon \"EN TROP\".",
     "starter": "function statut(src, cible) {\n  // à toi\n}\n",
     "tests": "eq(statut(10, 10), \"OK\");\neq(statut(10, 8), \"MANQUANT\");\neq(statut(10, 12), \"EN TROP\");",
     "hint": "if (src === cible) return \"OK\"; puis if (cible < src) ..."
    },
    {
     "id": "vjw04a",
     "lv": 4,
     "title": "Total à la main",
     "base": "Un accumulateur : let t = 0, puis t += x dans une boucle for...of.",
     "task": "Écris total(liste) qui additionne les nombres avec une boucle.",
     "starter": "function total(liste) {\n  // à toi\n}\n",
     "tests": "eq(total([1, 2, 3]), 6);\neq(total([]), 0);",
     "hint": "let t = 0; for (const x of liste) t += x; return t;"
    },
    {
     "id": "vjw04b",
     "lv": 4,
     "title": "Garder les positifs",
     "base": "filter garde les éléments pour lesquels la fonction répond vrai.",
     "task": "Écris positifs(liste) qui renvoie seulement les nombres strictement positifs, dans le même ordre.",
     "starter": "function positifs(liste) {\n  // à toi\n}\n",
     "tests": "eq(positifs([3, -1, 0, 5]), [3, 5]);\neq(positifs([]), []);",
     "hint": "return liste.filter(x => x > 0);"
    },
    {
     "id": "vjw04c",
     "lv": 4,
     "title": "Une moyenne sûre",
     "base": "Diviser par la longueur d'un tableau vide donne NaN. On teste d'abord.",
     "task": "Écris moyenne(liste) qui renvoie la moyenne, ou 0 si la liste est vide.",
     "starter": "function moyenne(liste) {\n  // à toi\n}\n",
     "tests": "eq(moyenne([10, 20]), 15);\neq(moyenne([]), 0);",
     "hint": "if (liste.length === 0) return 0; puis la somme (reduce) divisée par liste.length"
    },
    {
     "id": "vjw05a",
     "lv": 5,
     "title": "Compter par ville",
     "base": "La recette : d[k] = (d[k] ?? 0) + 1.",
     "task": "Écris compteVilles(villes) qui renvoie un objet ville → nombre d'apparitions.",
     "starter": "function compteVilles(villes) {\n  const d = {};\n  // à toi\n  return d;\n}\n",
     "tests": "const r = compteVilles([\"Wavre\", \"Gand\", \"Wavre\"]);\neq(r.Wavre, 2);\neq(r.Gand, 1);\neq(Object.keys(r).length, 2);\neq(compteVilles([]), {});",
     "hint": "for (const v of villes) d[v] = (d[v] ?? 0) + 1;"
    },
    {
     "id": "vjw05b",
     "lv": 5,
     "title": "Une table de correspondance",
     "base": "Une table de mapping (ancien code → nouveau code) est un objet. mapping[code] lit la valeur dont le nom est dans la variable code.",
     "task": "Écris convertit(codes, mapping) qui remplace chaque code par sa valeur dans mapping, et met \"INCONNU\" si le code n'y est pas.",
     "starter": "function convertit(codes, mapping) {\n  // à toi\n}\n",
     "tests": "eq(convertit([\"A\", \"B\", \"Z\"], { A: \"AUTO\", B: \"HABITATION\" }), [\"AUTO\", \"HABITATION\", \"INCONNU\"]);\neq(convertit([], {}), []);",
     "hint": "return codes.map(c => mapping[c] ?? \"INCONNU\");"
    },
    {
     "id": "vjw05c",
     "lv": 5,
     "title": "Inverser un objet",
     "base": "Object.entries(o) donne les paires [clé, valeur]. for (const [k, v] of Object.entries(o)) les sépare.",
     "task": "Écris inverse(o) qui renvoie un objet où les valeurs deviennent les clés et inversement.",
     "starter": "function inverse(o) {\n  // à toi\n}\n",
     "tests": "eq(inverse({ BE: \"Belgique\", NL: \"Pays-Bas\" }), { Belgique: \"BE\", \"Pays-Bas\": \"NL\" });\neq(inverse({}), {});",
     "hint": "const out = {}; for (const [k, v] of Object.entries(o)) out[v] = k; return out;"
    },
    {
     "id": "vjw06a",
     "lv": 6,
     "title": "WHERE",
     "base": "Une table = un tableau d'objets. filter, c'est ton WHERE.",
     "task": "Écris filtre(rows, ville) qui renvoie les lignes dont la propriété ville vaut ville.",
     "starter": "function filtre(rows, ville) {\n  // à toi\n}\n",
     "tests": "const R = [{ id: 1, ville: \"Wavre\" }, { id: 2, ville: \"Gand\" }, { id: 3, ville: \"Wavre\" }];\neq(filtre(R, \"Wavre\"), [R[0], R[2]]);\neq(filtre(R, \"Liège\"), []);",
     "hint": "return rows.filter(r => r.ville === ville);"
    },
    {
     "id": "vjw06b",
     "lv": 6,
     "title": "SELECT une colonne",
     "base": "r[nom] lit la colonne dont le nom est dans la variable nom.",
     "task": "Écris colonne(rows, nom) qui renvoie le tableau des valeurs de la colonne nom.",
     "starter": "function colonne(rows, nom) {\n  // à toi\n}\n",
     "tests": "const R = [{ id: 1, m: 10 }, { id: 2, m: 5 }];\neq(colonne(R, \"m\"), [10, 5]);\neq(colonne(R, \"id\"), [1, 2]);",
     "hint": "return rows.map(r => r[nom]);"
    },
    {
     "id": "vjw06c",
     "lv": 6,
     "title": "GROUP BY + SUM",
     "base": "Même recette que pour compter, avec une valeur au lieu de 1.",
     "task": "Écris totalPar(rows, cle, val) qui renvoie un objet valeur de cle → somme de val.",
     "starter": "function totalPar(rows, cle, val) {\n  const d = {};\n  // à toi\n  return d;\n}\n",
     "tests": "const R = [{ mat: \"PLA\", g: 10 }, { mat: \"PETG\", g: 5 }, { mat: \"PLA\", g: 7 }];\nconst t = totalPar(R, \"mat\", \"g\");\neq(t.PLA, 17);\neq(t.PETG, 5);\neq(Object.keys(t).length, 2);",
     "hint": "for (const r of rows) d[r[cle]] = (d[r[cle]] ?? 0) + r[val];"
    },
    {
     "id": "vjw07a",
     "lv": 7,
     "title": "Top N",
     "base": "sort modifie le tableau d'origine : on trie une copie [...rows]. .slice(0, n) garde les n premiers.",
     "task": "Écris top(rows, n) qui renvoie les n lignes au plus gros montant, du plus grand au plus petit, sans modifier rows.",
     "starter": "function top(rows, n) {\n  // à toi\n}\n",
     "tests": "const R = [{ id: 1, montant: 50 }, { id: 2, montant: 200 }, { id: 3, montant: 120 }];\neq(top(R, 2).map(r => r.id), [2, 3]);\neq(top(R, 0), []);\neq(R[0].id, 1);",
     "hint": "return [...rows].sort((a, b) => b.montant - a.montant).slice(0, n);"
    },
    {
     "id": "vjw07b",
     "lv": 7,
     "title": "Tri alphabétique humain",
     "base": "a.localeCompare(b) compare deux textes sans mettre toutes les majuscules devant.",
     "task": "Écris trieNoms(noms) qui renvoie les noms triés sans tenir compte des majuscules.",
     "starter": "function trieNoms(noms) {\n  // à toi\n}\n",
     "tests": "eq(trieNoms([\"bob\", \"Ana\", \"Carl\"]), [\"Ana\", \"bob\", \"Carl\"]);",
     "hint": "return [...noms].sort((a, b) => a.localeCompare(b));"
    },
    {
     "id": "vjw07c",
     "lv": 7,
     "title": "Classement",
     "base": "Object.keys(o) donne la liste des clés. On la trie selon la valeur : (a, b) => o[b] - o[a].",
     "task": "Écris classement(scores), scores étant un objet nom → score, qui renvoie les noms du meilleur au moins bon.",
     "starter": "function classement(scores) {\n  // à toi\n}\n",
     "tests": "eq(classement({ Ana: 12, Bob: 18, Zoé: 15 }), [\"Bob\", \"Zoé\", \"Ana\"]);",
     "hint": "return Object.keys(scores).sort((a, b) => scores[b] - scores[a]);"
    },
    {
     "id": "vjw08a",
     "lv": 8,
     "title": "Un nombre à la belge",
     "base": "En Belgique, on écrit souvent 12,5. Number() attend 12.5 et renvoie NaN sinon.",
     "task": "Écris toNombre(s) : remplace la virgule par un point et convertit en nombre. Renvoie null si ce n'est pas un nombre.",
     "starter": "function toNombre(s) {\n  // à toi\n}\n",
     "tests": "eq(toNombre(\"12,5\"), 12.5);\neq(toNombre(\"3\"), 3);\neq(toNombre(\"abc\"), null);",
     "hint": "const n = Number(s.replace(\",\", \".\")); return Number.isNaN(n) ? null : n;"
    },
    {
     "id": "vjw08b",
     "lv": 8,
     "title": "Règle de qualité : email",
     "base": "s.split(\"@\") coupe au @ : un email correct donne exactement 2 morceaux.",
     "task": "Écris emailOk(s) : true si s contient exactement un @ et un point dans la partie après le @, sinon false.",
     "starter": "function emailOk(s) {\n  // à toi\n}\n",
     "tests": "eq(emailOk(\"ana@mail.be\"), true);\neq(emailOk(\"ana@mail\"), false);\neq(emailOk(\"a@b@c.be\"), false);\neq(emailOk(\"ana.mail.be\"), false);",
     "hint": "const p = s.split(\"@\"); return p.length === 2 && p[1].includes(\".\");"
    },
    {
     "id": "vjw08c",
     "lv": 8,
     "title": "Lister les lignes en défaut",
     "base": "!r.email est vrai si email est absent (undefined), null ou vide.",
     "task": "Écris sansEmail(rows) qui renvoie le tableau des id dont l'email est absent, null ou vide.",
     "starter": "function sansEmail(rows) {\n  // à toi\n}\n",
     "tests": "const R = [{ id: 1, email: \"a@b.be\" }, { id: 2, email: \"\" }, { id: 3 }, { id: 4, email: null }];\neq(sansEmail(R), [2, 3, 4]);",
     "hint": "return rows.filter(r => !r.email).map(r => r.id);"
    },
    {
     "id": "vjw09a",
     "lv": 9,
     "title": "Les manquants",
     "base": "new Set(cible) puis .has(id) : rapide même sur des milliers de lignes.",
     "task": "Écris manquants(src, cible) qui renvoie, triés du plus petit au plus grand, les id de src absents de cible.",
     "starter": "function manquants(src, cible) {\n  // à toi\n}\n",
     "tests": "eq(manquants([4, 1, 3, 2], [4, 1]), [2, 3]);\neq(manquants([1], [1]), []);\neq(manquants([10, 9], []), [9, 10]);",
     "hint": "const c = new Set(cible); return src.filter(id => !c.has(id)).sort((a, b) => a - b);"
    },
    {
     "id": "vjw09b",
     "lv": 9,
     "title": "Les doublons",
     "base": "Compte chaque id dans un objet, puis garde ceux vus plus d'une fois. Attention : les clés d'objet sont des textes, Number() les reconvertit.",
     "task": "Écris doublons(ids) qui renvoie, triés du plus petit au plus grand, les id (nombres) présents plus d'une fois.",
     "starter": "function doublons(ids) {\n  // à toi\n}\n",
     "tests": "eq(doublons([3, 1, 3, 2, 1, 3, 10, 10]), [1, 3, 10]);\neq(doublons([1, 2]), []);",
     "hint": "Compte avec d[i] = (d[i] ?? 0) + 1, puis Object.keys(d).filter(k => d[k] > 1).map(Number).sort((a, b) => a - b)"
    },
    {
     "id": "vjw09c",
     "lv": 9,
     "title": "Les écarts de montant",
     "base": "[...a, ...b] colle deux tableaux. new Set(...) enlève les doublons, [...set] le retransforme en tableau.",
     "task": "Écris ecarts(src, cible), deux objets numéro de contrat → montant. Renvoie, triés, les numéros dont le montant diffère ou qui manquent d'un côté.",
     "starter": "function ecarts(src, cible) {\n  // à toi\n}\n",
     "tests": "eq(ecarts({ A1: 10, A2: 20, A3: 5 }, { A1: 10, A2: 25, A4: 7 }), [\"A2\", \"A3\", \"A4\"]);\neq(ecarts({}, {}), []);",
     "hint": "Toutes les clés : new Set([...Object.keys(src), ...Object.keys(cible)]), puis garde k si src[k] !== cible[k], et .sort()"
    },
    {
     "id": "vjw10a",
     "lv": 10,
     "title": "Lire une réponse d'API",
     "base": "JSON.parse(texte) donne un objet. Ensuite filter et map font le reste.",
     "task": "Écris nomsActifs(json) : json est le texte d'une réponse d'API {\"data\": [{\"name\", \"active\"}, ...]}. Renvoie les name des utilisateurs dont active vaut true.",
     "starter": "function nomsActifs(json) {\n  // à toi\n}\n",
     "tests": "eq(nomsActifs('{\"data\":[{\"name\":\"Ana\",\"active\":true},{\"name\":\"Bob\",\"active\":false},{\"name\":\"Zoé\",\"active\":true}]}'), [\"Ana\", \"Zoé\"]);\neq(nomsActifs('{\"data\":[]}'), []);",
     "hint": "return JSON.parse(json).data.filter(u => u.active).map(u => u.name);"
    },
    {
     "id": "vjw10b",
     "lv": 10,
     "title": "Aplatir du JSON imbriqué",
     "base": "c.adresse?.ville lit ville seulement si adresse existe (sinon undefined, sans erreur). Pour renvoyer un objet depuis une flèche : c => ({ ... }).",
     "task": "Écris aPlat(clients) : chaque {id, adresse: {ville, cp}} devient {id, ville, cp}. Si adresse manque, ville et cp valent null.",
     "starter": "function aPlat(clients) {\n  // à toi\n}\n",
     "tests": "eq(aPlat([{ id: 1, adresse: { ville: \"Wavre\", cp: \"1300\" } }, { id: 2 }]), [{ id: 1, ville: \"Wavre\", cp: \"1300\" }, { id: 2, ville: null, cp: null }]);",
     "hint": "return clients.map(c => ({ id: c.id, ville: c.adresse?.ville ?? null, cp: c.adresse?.cp ?? null }));"
    },
    {
     "id": "vjw10c",
     "lv": 10,
     "title": "La pastille des non lus",
     "base": "Une petite fonction d'appli : elle calcule le texte d'une pastille, la page n'a plus qu'à l'afficher avec textContent.",
     "task": "Écris badge(ids, lus) : compte les id de ids absents de lus. Renvoie \"\" si 0, \"9+\" si plus de 9, sinon le nombre en texte.",
     "starter": "function badge(ids, lus) {\n  // à toi\n}\n",
     "tests": "eq(badge([1, 2, 3], [2]), \"2\");\neq(badge([1, 2], [1, 2]), \"\");\neq(badge([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], []), \"9+\");",
     "hint": "const n = ids.filter(id => !lus.includes(id)).length; puis n === 0 ? \"\" : n > 9 ? \"9+\" : String(n)"
    }
   ],
   "exam": {
    "kind": "write",
    "items": [
     {
      "id": "vjwx1",
      "title": "Rapport de qualité",
      "task": "Écris rapport(rows) qui renvoie un objet {total: nombre de lignes, sansEmail: lignes sans email (absent, null ou vide), doublons: nombre de lignes en trop à cause d'un email répété}. Compare les emails après trim et toLowerCase.",
      "starter": "function rapport(rows) {\n  // à toi\n}\n",
      "tests": "const R = [{ id: 1, email: \"Ana@mail.be\" }, { id: 2, email: \" ana@mail.be\" }, { id: 3, email: \"\" }, { id: 4 }, { id: 5, email: \"bob@x.be\" }, { id: 6, email: \"ANA@mail.be\" }, { id: 7, email: null }];\nconst r = rapport(R);\neq(r.total, 7);\neq(r.sansEmail, 3);\neq(r.doublons, 2);\nconst v = rapport([]);\neq([v.total, v.sansEmail, v.doublons], [0, 0, 0]);"
     },
     {
      "id": "vjwx2",
      "title": "Migrer un ancien format",
      "task": "Écris migre(rows) : chaque ligne {NOM, TEL} devient {nom, tel}. nom : sans espaces autour, chaque mot avec une majuscule puis des minuscules (\" ana LIMA \" donne \"Ana Lima\"). tel : seulement les chiffres. Ignore les lignes sans NOM ou avec un NOM vide.",
      "starter": "function migre(rows) {\n  // à toi\n}\n",
      "tests": "const R = [{ NOM: \" ana LIMA \", TEL: \"0470 12.34\" }, { NOM: \"\", TEL: \"1\" }, { TEL: \"2\" }, { NOM: \"BOB\", TEL: \"+32 10/22\" }, { NOM: \"zoé\" }];\nconst m = migre(R);\neq(m.map(x => x.nom), [\"Ana Lima\", \"Bob\", \"Zoé\"]);\neq(m.map(x => x.tel), [\"04701234\", \"321022\", \"\"]);"
     },
     {
      "id": "vjwx3",
      "title": "Réconciliation depuis deux API",
      "task": "Écris reconcilie(srcJson, cibleJson) : deux textes JSON, chacun un tableau de lignes {id, montant}. Renvoie {manquants: id de la source absents de la cible, enTrop: id de la cible absents de la source, ecarts: id présents des deux côtés avec un montant différent}, chaque tableau trié du plus petit au plus grand.",
      "starter": "function reconcilie(srcJson, cibleJson) {\n  // à toi\n}\n",
      "tests": "const S = JSON.stringify([{ id: 3, montant: 30 }, { id: 1, montant: 10 }, { id: 2, montant: 20 }, { id: 12, montant: 5 }]);\nconst C = JSON.stringify([{ id: 1, montant: 10 }, { id: 3, montant: 31 }, { id: 9, montant: 5 }, { id: 12, montant: 6 }]);\nconst r = reconcilie(S, C);\neq(r.manquants, [2]);\neq(r.enTrop, [9]);\neq(r.ecarts, [3, 12]);\nconst v = reconcilie(\"[]\", \"[]\");\neq([v.manquants, v.enTrop, v.ecarts], [[], [], []]);"
     }
    ],
    "pass": 3
   }
  }
 ]
};
