// Onglet 学 Cours : fiches avec exemples commentés et résultats en direct (cours.js).
// GÉNÉRÉ par tools/cours.py, qui exécute chaque exemple (node, python, sqlite sur SQL_SEED) et vérifie les explications. Modifier le script, pas ce fichier.
window.COURS_DATA = {
 "js": {
  "cid": "js",
  "name": "JavaScript",
  "kanji": "JS",
  "color": "--js",
  "lang": "js",
  "intro": "Le langage des pages web et de beaucoup d'outils. Tu lis l'exemple, tu le lances, tu changes une valeur, tu relances. console.log(...) = « affiche ça » : c'est ce qui apparaît dans le résultat.",
  "fiches": [
   {
    "id": "js1",
    "lv": 1,
    "t": "Variables let et const",
    "idea": "Une variable est une boîte avec un nom. const = la boîte ne change plus. let = tu peux mettre une autre valeur dedans plus tard.",
    "pont": "En SQL, c'est comme un alias : SELECT 42 AS total. Ici, total devient une boîte réutilisable.",
    "ex": [
     {
      "c": "const nom = \"João\";\nlet lignes = 120;\nconsole.log(nom, \"a migré\", lignes, \"lignes\");\nlignes = lignes + 30;\nconsole.log(\"Après le 2e lot :\", lignes);",
      "n": "Ligne 2 : let, car le nombre va changer. Ligne 4 : on remet une nouvelle valeur dans la même boîte (120 + 30). Le 2e affichage montre 150.",
      "out": {
       "text": "João a migré 120 lignes\nAprès le 2e lot : 150"
      }
     },
     {
      "c": "const taux = 0.21;\nconst prixHT = 100;\nconst prixTTC = prixHT * (1 + taux);\nconsole.log(\"TTC :\", prixTTC);",
      "n": "Les const se combinent comme des colonnes calculées. * = multiplier. 100 × 1,21 = 121.",
      "out": {
       "text": "TTC : 121"
      }
     }
    ],
    "essai": "Remplace 120 par 500 dans le premier exemple et relance : le 2e message doit dire 530.",
    "defi": {
     "id": "djs1",
     "t": "Compter les manquants",
     "consigne": "La source a 7 clients, la cible 4. Calcule combien manquent.",
     "pre": "",
     "starter": "const nbSource = 7;\nconst nbCible = 4;\nconst manquants = ___;\nconsole.log(\"Manquants :\", manquants);",
     "sol": "const nbSource = 7;\nconst nbCible = 4;\nconst manquants = nbSource - nbCible;\nconsole.log(\"Manquants :\", manquants);",
     "tests": [
      {
       "n": "manquants vaut 3",
       "e": "manquants === 3"
      }
     ],
     "indice": "Une soustraction entre les deux constantes."
    }
   },
   {
    "id": "js2",
    "lv": 2,
    "t": "Types et pièges",
    "idea": "Chaque valeur a un type : texte (string), nombre (number), vrai/faux (boolean). typeof te le dit. Piège classique : un nombre lu depuis un fichier arrive souvent en TEXTE.",
    "pont": "C'est le CAST de SQL : '5' et 5 ne sont pas la même chose, comme une colonne VARCHAR qui contient des chiffres.",
    "ex": [
     {
      "c": "console.log(typeof \"5\", typeof 5, typeof true);\nconsole.log(\"5\" + 1);\nconsole.log(Number(\"5\") + 1);",
      "n": "Ligne 2 : + entre un texte et un nombre COLLE les deux (\"51\"). Ligne 3 : Number(...) convertit d'abord, alors 5 + 1 = 6.",
      "out": {
       "text": "string number boolean\n51\n6"
      }
     },
     {
      "c": "console.log(\"10\" == 10);\nconsole.log(\"10\" === 10);",
      "n": "== compare en convertissant (true). === compare aussi le type (false). En data, prends toujours ===, sinon tu caches des erreurs de type.",
      "out": {
       "text": "true\nfalse"
      }
     }
    ],
    "essai": "Dans le 1er exemple, écris \"5\" * 2 à la place de \"5\" + 1 : le * convertit, tu obtiens 10, pas \"52\".",
    "defi": {
     "id": "djs2",
     "t": "Convertir un montant",
     "consigne": "Le CSV donne « 120 » en texte. Range-le en NOMBRE dans montant.",
     "pre": "",
     "starter": "const brut = \"120\";\nconst montant = ___;\nconsole.log(montant, typeof montant);",
     "sol": "const brut = \"120\";\nconst montant = Number(brut);\nconsole.log(montant, typeof montant);",
     "tests": [
      {
       "n": "montant est un nombre",
       "e": "typeof montant === 'number'"
      },
      {
       "n": "montant vaut 120",
       "e": "montant === 120"
      }
     ],
     "indice": "Number(...) transforme un texte en nombre."
    }
   },
   {
    "id": "js3",
    "lv": 3,
    "t": "Travailler le texte",
    "idea": "Le texte a des outils intégrés : trim() enlève les espaces autour, toUpperCase() met en majuscules, includes() cherche un morceau. Les backticks `...${x}...` insèrent une valeur dans un texte.",
    "pont": "C'est TRIM, UPPER et LIKE '%...%' de SQL.",
    "ex": [
     {
      "c": "const brut = \"  dupont@MAIL.be \";\nconst propre = brut.trim().toLowerCase();\nconsole.log(\"[\" + propre + \"]\");\nconsole.log(propre.includes(\"@\"));",
      "n": "On enchaîne : d'abord trim() (plus d'espaces), puis toLowerCase(). Les crochets montrent qu'il ne reste aucun espace.",
      "out": {
       "text": "[dupont@mail.be]\ntrue"
      }
     },
     {
      "c": "const nom = \"Peeters\", n = 3;\nconsole.log(`${nom} a ${n} contrats`);\nconsole.log(nom.length, nom.slice(0, 3));",
      "n": "Le texte entre backticks remplace ${nom} et ${n}. length = nombre de lettres (7). slice(0, 3) = les 3 premières.",
      "out": {
       "text": "Peeters a 3 contrats\n7 Pee"
      }
     }
    ],
    "essai": "Dans le 1er exemple, ajoute .replace(\"mail\", \"gmail\") après toLowerCase() et regarde le résultat.",
    "defi": {
     "id": "djs3",
     "t": "Nettoyer un email",
     "consigne": "Enlève les espaces autour et mets tout en minuscules.",
     "pre": "",
     "starter": "const emailBrut = \"  Dupont@Mail.BE \";\nconst email = ___;\nconsole.log(\"[\" + email + \"]\");",
     "sol": "const emailBrut = \"  Dupont@Mail.BE \";\nconst email = emailBrut.trim().toLowerCase();\nconsole.log(\"[\" + email + \"]\");",
     "tests": [
      {
       "n": "email vaut dupont@mail.be",
       "e": "email === 'dupont@mail.be'"
      }
     ],
     "indice": "trim() puis toLowerCase(), enchaînés avec des points."
    }
   },
   {
    "id": "js4",
    "lv": 4,
    "t": "Conditions",
    "idea": "if (condition) { ... } else { ... } : le code choisit un chemin. && = ET, || = OU, ! = NON.",
    "pont": "C'est le CASE WHEN ... THEN ... ELSE ... END de SQL.",
    "ex": [
     {
      "c": "const age = 17;\nif (age >= 18) {\n  console.log(\"majeur\");\n} else {\n  console.log(\"mineur\");\n}",
      "n": "17 >= 18 est faux, donc on passe dans le else.",
      "out": {
       "text": "mineur"
      }
     },
     {
      "c": "const email = \"j@mail.be\", pays = \"BE\";\nconst ok = email.includes(\"@\") && pays === \"BE\";\nconsole.log(ok ? \"ligne valide\" : \"à corriger\");",
      "n": "Les deux conditions sont vraies, donc && donne true. condition ? a : b = un if en une ligne.",
      "out": {
       "text": "ligne valide"
      }
     }
    ],
    "essai": "Mets pays = \"FR\" et relance : la ligne passe « à corriger ».",
    "defi": {
     "id": "djs4",
     "t": "Donner un statut",
     "consigne": "statut vaut « OK » s'il ne manque personne, sinon « À vérifier ».",
     "pre": "const manquants = 3;",
     "starter": "const statut = ___;\nconsole.log(\"Statut :\", statut);",
     "sol": "const statut = manquants === 0 ? \"OK\" : \"À vérifier\";\nconsole.log(\"Statut :\", statut);",
     "tests": [
      {
       "n": "statut vaut « À vérifier » (il manque 3 clients)",
       "e": "statut === 'À vérifier'"
      }
     ],
     "indice": "condition ? valeurSiVrai : valeurSiFaux. manquants vient du défi 1."
    }
   },
   {
    "id": "js5",
    "lv": 5,
    "t": "Tableaux et boucles",
    "idea": "Un tableau [a, b, c] range plusieurs valeurs dans l'ordre. for (const x of tableau) passe sur chaque élément, une ligne à la fois.",
    "pont": "Un tableau, c'est une colonne. La boucle, c'est ce que fait SQL en coulisse quand il lit chaque ligne.",
    "ex": [
     {
      "c": "const montants = [120, 80, 45];\nlet total = 0;\nfor (const m of montants) {\n  total = total + m;\n  console.log(\"après\", m, \":\", total);\n}",
      "n": "À chaque tour, m prend la valeur suivante et on l'ajoute. On voit le cumul monter : 120, 200, 245.",
      "out": {
       "text": "après 120 : 120\naprès 80 : 200\naprès 45 : 245"
      }
     },
     {
      "c": "const ids = [3, 7];\nids.push(9);\nconsole.log(ids, \"taille\", ids.length, \"premier\", ids[0]);",
      "n": "push ajoute à la fin. Les positions commencent à 0 : ids[0] est le premier.",
      "out": {
       "text": "[ 3, 7, 9 ] taille 3 premier 3"
      }
     }
    ],
    "essai": "Ajoute 1000 dans montants : le dernier cumul devient 1245.",
    "defi": {
     "id": "djs5",
     "t": "Additionner les montants",
     "consigne": "Complète la boucle pour que total soit la somme des montants.",
     "pre": "",
     "starter": "const montants = [120, 80, 45, 10];\nlet total = 0;\nfor (const m of montants) {\n  ___\n}\nconsole.log(\"Total :\", total);",
     "sol": "const montants = [120, 80, 45, 10];\nlet total = 0;\nfor (const m of montants) {\n  total = total + m;\n}\nconsole.log(\"Total :\", total);",
     "tests": [
      {
       "n": "total vaut 255",
       "e": "total === 255"
      }
     ],
     "indice": "À chaque tour, ajoute m à total."
    }
   },
   {
    "id": "js6",
    "lv": 6,
    "t": "Objets, undefined et null",
    "idea": "Un objet { cle: valeur } décrit UNE chose avec des champs nommés, lus avec un point : client.nom. Quand un champ manque, on obtient undefined ; null = vide, volontairement. ?? donne une valeur de secours, ?. évite le plantage.",
    "pont": "Un objet = une ligne de table, un tableau d'objets = une table. null = ton NULL de SQL, ?? = COALESCE.",
    "ex": [
     {
      "c": "const client = { id: 1, nom: \"Dupont\", email: \"dupont@mail.be\" };\nconsole.log(client.nom);\nclient.pays = \"BE\";\nconsole.log(client);",
      "n": "client.nom lit le champ. Ligne 3 : on ajoute un champ, comme une nouvelle colonne.",
      "out": {
       "text": "Dupont\n{ id: 1, nom: 'Dupont', email: 'dupont@mail.be', pays: 'BE' }"
      }
     },
     {
      "c": "const table = [\n  { nom: \"Dupont\", ca: 120 },\n  { nom: \"Maes\", ca: 80 },\n];\nfor (const l of table) console.log(l.nom, \"→\", l.ca);",
      "n": "Chaque l est une ligne de la table. On affiche deux colonnes.",
      "out": {
       "text": "Dupont → 120\nMaes → 80"
      }
     },
     {
      "c": "const c = { nom: \"Willems\", email: null };\nconsole.log(c.email, c.tel);\nconsole.log(c.email ?? \"inconnu\");",
      "n": "email vaut null (vide voulu), tel n'existe pas (undefined). ?? remplace les deux par « inconnu », comme COALESCE.",
      "out": {
       "text": "null undefined\ninconnu"
      }
     },
     {
      "c": "const c = { nom: \"Maes\" };\nconsole.log(c.adresse?.ville);\nconsole.log(c.adresse?.ville ?? \"ville manquante\");",
      "n": "Sans le ?., c.adresse.ville planterait (on lit dans quelque chose qui n'existe pas). Avec ?., on obtient undefined calmement.",
      "out": {
       "text": "undefined\nville manquante"
      }
     }
    ],
    "essai": "Ajoute une 3e ligne { nom: \"Claes\", ca: 45 } dans le 2e exemple, puis dans le dernier, retire le ? de c.adresse?.ville : tu vois l'erreur que ?. évite.",
    "defi": {
     "id": "djs6",
     "t": "Un contact même sans email",
     "consigne": "contact = l'email du client, ou « inconnu » s'il est vide.",
     "pre": "",
     "starter": "const client = { nom: \"Willems\", email: null };\nconst contact = ___;\nconsole.log(client.nom, \"→\", contact);",
     "sol": "const client = { nom: \"Willems\", email: null };\nconst contact = client.email ?? \"inconnu\";\nconsole.log(client.nom, \"→\", contact);",
     "tests": [
      {
       "n": "contact vaut « inconnu »",
       "e": "contact === 'inconnu'"
      }
     ],
     "indice": "?? donne la valeur de droite quand celle de gauche est null."
    }
   },
   {
    "id": "js7",
    "lv": 7,
    "t": "Fonctions",
    "idea": "Une fonction est une recette avec un nom : on lui donne des ingrédients (paramètres), elle rend un résultat (return). On l'écrit une fois, on l'utilise partout.",
    "pont": "Comme une fonction SQL UPPER(x) : tu en écris une à toi.",
    "ex": [
     {
      "c": "function ttc(prix, taux) {\n  return prix * (1 + taux);\n}\nconsole.log(ttc(100, 0.21));\nconsole.log(ttc(50, 0.06));",
      "n": "Même recette, deux appels avec d'autres valeurs : 121 puis 53.",
      "out": {
       "text": "121\n53"
      }
     },
     {
      "c": "const nettoie = t => t.trim().toLowerCase();\nconsole.log(nettoie(\"  MAES@Mail.be\"));",
      "n": "Une fonction flèche : t => ... est une version courte. Elle rend directement le résultat.",
      "out": {
       "text": "maes@mail.be"
      }
     }
    ],
    "essai": "Écris un 3e appel ttc(200, 0.21) dans le 1er exemple : tu dois voir 242.",
    "defi": {
     "id": "djs7",
     "t": "Ta première fonction",
     "consigne": "Écris nettoieEmail : elle rend « inconnu » si l'email est vide (null), sinon l'email sans espaces et en minuscules.",
     "pre": "",
     "starter": "function nettoieEmail(e) {\n  ___\n}\nconsole.log(nettoieEmail(\"  MAES@Mail.be\"), nettoieEmail(null));",
     "sol": "function nettoieEmail(e) {\n  if (e === null) return \"inconnu\";\n  return e.trim().toLowerCase();\n}\nconsole.log(nettoieEmail(\"  MAES@Mail.be\"), nettoieEmail(null));",
     "tests": [
      {
       "n": "« MAES@Mail.be » devient maes@mail.be",
       "e": "nettoieEmail('  MAES@Mail.be') === 'maes@mail.be'"
      },
      {
       "n": "null devient « inconnu »",
       "e": "nettoieEmail(null) === 'inconnu'"
      }
     ],
     "indice": "Deux lignes : un if pour le cas null avec return, puis le return du cas normal (défi 3)."
    }
   },
   {
    "id": "js8",
    "lv": 8,
    "t": "Transformer un tableau",
    "idea": "filter garde les lignes qui passent un test, map transforme chaque ligne, reduce résume tout en une valeur. Ce sont les trois outils data de JavaScript.",
    "pont": "filter = WHERE, map = SELECT d'une expression, reduce = SUM.",
    "ex": [
     {
      "c": "const ventes = [\n  { objet: \"Porte-clés\", prix: 4, vendu: true },\n  { objet: \"Boîte\", prix: 0, vendu: false },\n  { objet: \"Grip\", prix: 8, vendu: true },\n];\nconst vendues = ventes.filter(v => v.vendu);\nconsole.log(vendues.map(v => v.objet));\nconsole.log(vendues.reduce((total, v) => total + v.prix, 0));",
      "n": "filter garde les 2 vendues, map ne garde que le nom, reduce additionne les prix : 4 + 8 = 12. C'est SELECT objet ... WHERE vendu, puis SUM(prix).",
      "out": {
       "text": "[ 'Porte-clés', 'Grip' ]\n12"
      }
     }
    ],
    "essai": "Change prix: 8 en prix: 15 sur le Grip : la somme passe à 19.",
    "defi": {
     "id": "djs8",
     "t": "Trouver les clients sans email",
     "consigne": "Garde dans sansEmail les clients dont l'email est null.",
     "pre": "function nettoieEmail(e) { return e === null ? 'inconnu' : e.trim().toLowerCase(); }",
     "starter": "const clients = [\n  { nom: \"Dupont\", email: \" DUPONT@mail.be\" },\n  { nom: \"Willems\", email: null },\n  { nom: \"Claes\", email: \"j@mail.be\" },\n];\nconst sansEmail = ___;\nconsole.log(sansEmail);",
     "sol": "const clients = [\n  { nom: \"Dupont\", email: \" DUPONT@mail.be\" },\n  { nom: \"Willems\", email: null },\n  { nom: \"Claes\", email: \"j@mail.be\" },\n];\nconst sansEmail = clients.filter(c => c.email === null);\nconsole.log(sansEmail);",
     "tests": [
      {
       "n": "un seul client sans email",
       "e": "sansEmail.length === 1"
      },
      {
       "n": "c'est Willems",
       "e": "sansEmail[0] && sansEmail[0].nom === 'Willems'"
      }
     ],
     "indice": "filter(c => condition) : c'est un WHERE."
    }
   },
   {
    "id": "js9",
    "lv": 9,
    "t": "Trier et JSON",
    "idea": "sort((a, b) => a.x - b.x) trie par x croissant (b.x - a.x = décroissant). JSON est le format texte des API : JSON.stringify transforme un objet en texte, JSON.parse fait l'inverse.",
    "pont": "sort = ORDER BY. JSON = le fichier que t'envoie une API, à charger comme une table.",
    "ex": [
     {
      "c": "const t = [{ nom: \"A\", ca: 80 }, { nom: \"B\", ca: 120 }, { nom: \"C\", ca: 45 }];\nt.sort((a, b) => b.ca - a.ca);\nconsole.log(t.map(x => x.nom + \":\" + x.ca).join(\", \"));",
      "n": "b.ca - a.ca met le plus grand d'abord : ORDER BY ca DESC.",
      "out": {
       "text": "B:120, A:80, C:45"
      }
     },
     {
      "c": "const texte = '{\"id\": 7, \"statut\": \"actif\"}';\nconst obj = JSON.parse(texte);\nconsole.log(obj.statut);\nconsole.log(JSON.stringify({ id: 8, ok: true }));",
      "n": "parse lit un texte d'API et donne un objet, dont on lit le champ. stringify fait le chemin inverse.",
      "out": {
       "text": "actif\n{\"id\":8,\"ok\":true}"
      }
     }
    ],
    "essai": "Dans le 1er exemple, remplace b.ca - a.ca par a.ca - b.ca : l'ordre s'inverse.",
    "defi": {
     "id": "djs9",
     "t": "Sortir le rapport en JSON",
     "consigne": "Transforme l'objet rapport en texte JSON dans la constante json.",
     "pre": "const manquants = 3, total = 255, sansEmail = [{ nom: 'Willems' }];",
     "starter": "const rapport = { manquants, total, sansEmail: sansEmail.length };\nconst json = ___;\nconsole.log(json);",
     "sol": "const rapport = { manquants, total, sansEmail: sansEmail.length };\nconst json = JSON.stringify(rapport);\nconsole.log(json);",
     "tests": [
      {
       "n": "json est du texte",
       "e": "typeof json === 'string'"
      },
      {
       "n": "on y relit manquants = 3",
       "e": "JSON.parse(json).manquants === 3"
      }
     ],
     "indice": "JSON.stringify(objet)."
    }
   },
   {
    "id": "js10",
    "lv": 10,
    "t": "La page web et l'attente",
    "idea": "Certaines actions prennent du temps (appeler une API, lire un fichier). await attend la réponse sans bloquer le reste. Une fonction qui attend s'écrit async.",
    "pont": "Comme une requête longue sur Athena : tu la lances, tu attends le résultat, puis tu continues.",
    "ex": [
     {
      "c": "const attendre = ms => new Promise(ok => setTimeout(ok, ms));\nasync function charger() {\n  console.log(\"1. j'appelle l'API\");\n  await attendre(300);\n  console.log(\"2. réponse reçue\");\n  return 42;\n}\ncharger().then(n => console.log(\"3. lignes :\", n));\nconsole.log(\"pendant ce temps, le reste continue\");",
      "n": "Regarde l'ordre : la ligne « pendant ce temps » s'affiche AVANT « réponse reçue », car await laisse le reste tourner pendant l'attente.",
      "out": {
       "text": "1. j'appelle l'API\npendant ce temps, le reste continue\n2. réponse reçue\n3. lignes : 42"
      }
     }
    ],
    "essai": "Mets attendre(0) : l'ordre ne change pas, car await rend toujours la main d'abord.",
    "defi": {
     "id": "djs10",
     "t": "Envoyer en attendant la réponse",
     "consigne": "Complète la ligne pour ATTENDRE la fin de l'envoi avant de répondre.",
     "pre": "",
     "starter": "const attendre = ms => new Promise(ok => setTimeout(ok, ms));\nasync function envoyer(json) {\n  ___\n  return \"Rapport envoyé (\" + json.length + \" caractères)\";\n}\nenvoyer(\"{}\").then(console.log);",
     "sol": "const attendre = ms => new Promise(ok => setTimeout(ok, ms));\nasync function envoyer(json) {\n  await attendre(200);\n  return \"Rapport envoyé (\" + json.length + \" caractères)\";\n}\nenvoyer(\"{}\").then(console.log);",
     "tests": [
      {
       "n": "envoyer attend avant de répondre",
       "e": "__async:envoyer('{}').then(r => r === 'Rapport envoyé (2 caractères)')"
      },
      {
       "n": "le code utilise await",
       "e": "/await\\s+attendre/.test(__code)"
      }
     ],
     "indice": "await attendre(200); met la fonction en pause 200 ms."
    }
   }
  ],
  "projet": {
   "name": "Contrôleur de migration",
   "pitch": "Un script qui compare une source et une cible, nettoie les emails, repère les trous et sort un rapport JSON : exactement ce que tu fais au travail, en JavaScript.",
   "demo": "console.log(\"=== Rapport de migration ===\");\nconsole.log(\"Manquants :\", manquants, \"·\", statut);\nconsole.log(\"Total des montants :\", total);\nconsole.log(\"Contact de\", client.nom, \":\", contact);\nconsole.log(\"Emails propres :\", clients.map(c => nettoieEmail(c.email)));\nconsole.log(\"Clients sans email :\", sansEmail.map(c => c.nom));\nconsole.log(\"Rapport JSON :\", json);\nenvoyer(json).then(r => console.log(r));",
   "out": "Manquants : 3\n120 number\n[dupont@mail.be]\nStatut : À vérifier\nTotal : 255\nWillems → inconnu\nmaes@mail.be inconnu\n[ { nom: 'Willems', email: null } ]\n{\"manquants\":3,\"total\":255,\"sansEmail\":1}\n=== Rapport de migration ===\nManquants : 3 · À vérifier\nTotal des montants : 255\nContact de Willems : inconnu\nEmails propres : [ 'dupont@mail.be', 'inconnu', 'j@mail.be' ]\nClients sans email : [ 'Willems' ]\nRapport JSON : {\"manquants\":3,\"total\":255,\"sansEmail\":1}\nRapport envoyé (2 caractères)\nRapport envoyé (41 caractères)"
  }
 },
 "py": {
  "cid": "py",
  "name": "Python",
  "kanji": "Py",
  "color": "--py",
  "lang": "py",
  "intro": "Le langage n°1 de la data. print(...) affiche une valeur. Au premier lancement, Python se télécharge dans ton téléphone (environ 10 secondes), ensuite c'est instantané.",
  "fiches": [
   {
    "id": "py1",
    "lv": 1,
    "t": "Variables et affichage",
    "idea": "Une variable est un nom posé sur une valeur. Pas besoin de let ou const : nom = valeur suffit. print affiche, séparé par des espaces.",
    "pont": "Comme un alias SQL : SELECT 120 AS lignes.",
    "ex": [
     {
      "c": "nom = \"João\"\nlignes = 120\nprint(nom, \"a migré\", lignes, \"lignes\")\nlignes = lignes + 30\nprint(\"Après le 2e lot :\", lignes)",
      "n": "On réutilise le même nom : lignes vaut d'abord 120, puis 150.",
      "out": {
       "text": "João a migré 120 lignes\nAprès le 2e lot : 150"
      }
     }
    ],
    "essai": "Ajoute une ligne print(lignes * 2) à la fin : tu dois voir 300.",
    "defi": {
     "id": "dpy1",
     "t": "Compter les manquants",
     "consigne": "La source a 7 clients, la cible 4. Calcule combien manquent.",
     "pre": "",
     "starter": "nb_source = 7\nnb_cible = 4\nmanquants = ___\nprint(\"Manquants :\", manquants)",
     "sol": "nb_source = 7\nnb_cible = 4\nmanquants = nb_source - nb_cible\nprint(\"Manquants :\", manquants)",
     "tests": [
      {
       "n": "manquants vaut 3",
       "e": "manquants == 3"
      }
     ],
     "indice": "Une soustraction."
    }
   },
   {
    "id": "py2",
    "lv": 2,
    "t": "Types : texte ou nombre",
    "idea": "str = texte, int = entier, float = nombre à virgule. type(x) te le dit. Lire un fichier donne souvent du TEXTE : il faut convertir avec int() ou float().",
    "pont": "C'est le CAST(x AS INT) de SQL.",
    "ex": [
     {
      "c": "print(type(\"5\"), type(5), type(2.5))\nprint(\"5\" * 3)\nprint(int(\"5\") * 3)",
      "n": "Un texte multiplié se RÉPÈTE (\"555\"). Converti en int, on calcule : 15.",
      "out": {
       "text": "<class 'str'> <class 'int'> <class 'float'>\n555\n15"
      }
     },
     {
      "c": "total = \"120\"\ntry:\n    print(total + 1)\nexcept TypeError as e:\n    print(\"Erreur :\", e)\nprint(int(total) + 1)",
      "n": "Python refuse d'additionner du texte et un nombre (il ne devine pas, contrairement à JavaScript). Après conversion : 121.",
      "out": {
       "text": "Erreur : can only concatenate str (not \"int\") to str\n121"
      }
     }
    ],
    "essai": "Remplace int(total) par float(total) : tu obtiens 121.0, un nombre à virgule.",
    "defi": {
     "id": "dpy2",
     "t": "Convertir un montant",
     "consigne": "« 120 » est du texte : range-le en entier dans montant.",
     "pre": "",
     "starter": "brut = \"120\"\nmontant = ___\nprint(montant, type(montant))",
     "sol": "brut = \"120\"\nmontant = int(brut)\nprint(montant, type(montant))",
     "tests": [
      {
       "n": "montant est un entier qui vaut 120",
       "e": "montant == 120 and type(montant) is int"
      }
     ],
     "indice": "int(...)."
    }
   },
   {
    "id": "py3",
    "lv": 3,
    "t": "Travailler le texte",
    "idea": "strip() enlève les espaces autour, lower() / upper() changent la casse, split() découpe, et f\"...{x}...\" insère une valeur.",
    "pont": "TRIM, LOWER, UPPER de SQL. split = découper une colonne « nom;prénom ».",
    "ex": [
     {
      "c": "brut = \"  dupont@MAIL.be \"\npropre = brut.strip().lower()\nprint(\"[\" + propre + \"]\")\nprint(\"@\" in propre)",
      "n": "strip puis lower, enchaînés. « in » cherche un morceau, comme LIKE '%@%'.",
      "out": {
       "text": "[dupont@mail.be]\nTrue"
      }
     },
     {
      "c": "ligne = \"Peeters;Anne;BE\"\nnom, prenom, pays = ligne.split(\";\")\nprint(f\"{prenom} {nom} ({pays})\")",
      "n": "split découpe au point-virgule en 3 morceaux, rangés dans 3 variables d'un coup.",
      "out": {
       "text": "Anne Peeters (BE)"
      }
     }
    ],
    "essai": "Remplace le ; par une virgule dans la ligne, puis split(\",\") : même résultat.",
    "defi": {
     "id": "dpy3",
     "t": "Nettoyer un email",
     "consigne": "Enlève les espaces autour et mets en minuscules.",
     "pre": "",
     "starter": "email_brut = \"  Dupont@Mail.BE \"\nemail = ___\nprint(\"[\" + email + \"]\")",
     "sol": "email_brut = \"  Dupont@Mail.BE \"\nemail = email_brut.strip().lower()\nprint(\"[\" + email + \"]\")",
     "tests": [
      {
       "n": "email vaut dupont@mail.be",
       "e": "email == 'dupont@mail.be'"
      }
     ],
     "indice": "strip() puis lower()."
    }
   },
   {
    "id": "py4",
    "lv": 4,
    "t": "Conditions",
    "idea": "if / elif / else choisit un chemin. Attention : en Python, c'est l'INDENTATION (les espaces en début de ligne) qui dit ce qui est dans le if.",
    "pont": "C'est le CASE WHEN de SQL.",
    "ex": [
     {
      "c": "note = 7.9\nif note >= 9:\n    print(\"chef-d'œuvre\")\nelif note >= 8:\n    print(\"très bon\")\nelse:\n    print(\"correct\")",
      "n": "Python teste dans l'ordre et s'arrête au premier vrai. 7.9 n'est ni >= 9 ni >= 8 : on arrive au else.",
      "out": {
       "text": "correct"
      }
     },
     {
      "c": "email, pays = \"j@mail.be\", \"BE\"\nif \"@\" in email and pays == \"BE\":\n    print(\"ligne valide\")",
      "n": "and = ET (le && de JavaScript). == compare.",
      "out": {
       "text": "ligne valide"
      }
     }
    ],
    "essai": "Mets note = 8.5 : le résultat devient « très bon ».",
    "defi": {
     "id": "dpy4",
     "t": "Donner un statut",
     "consigne": "statut = « OK » s'il ne manque personne, sinon « À vérifier ». Écris un if / else sur 4 lignes, ou une ligne.",
     "pre": "manquants = 3",
     "starter": "___\nprint(\"Statut :\", statut)",
     "sol": "statut = \"OK\" if manquants == 0 else \"À vérifier\"\nprint(\"Statut :\", statut)",
     "tests": [
      {
       "n": "statut vaut « À vérifier »",
       "e": "statut == 'À vérifier'"
      }
     ],
     "indice": "statut = \"OK\" if manquants == 0 else \"À vérifier\""
    }
   },
   {
    "id": "py5",
    "lv": 5,
    "t": "Listes",
    "idea": "Une liste [a, b, c] range des valeurs dans l'ordre. Position 0 = la première. append ajoute, len compte, sum additionne.",
    "pont": "Une liste = une colonne. len = COUNT, sum = SUM.",
    "ex": [
     {
      "c": "montants = [120, 80, 45]\nmontants.append(10)\nprint(montants)\nprint(\"nb :\", len(montants), \"total :\", sum(montants), \"max :\", max(montants))\nprint(\"premier :\", montants[0], \"dernier :\", montants[-1])",
      "n": "[-1] = le dernier en partant de la fin. Total = 120 + 80 + 45 + 10 = 255.",
      "out": {
       "text": "[120, 80, 45, 10]\nnb : 4 total : 255 max : 120\npremier : 120 dernier : 10"
      }
     }
    ],
    "essai": "Ajoute montants.sort() avant le premier print : la liste s'affiche triée.",
    "defi": {
     "id": "dpy5",
     "t": "Compter les clients",
     "consigne": "nb_clients = le nombre d'éléments de la liste clients_noms.",
     "pre": "",
     "starter": "clients_noms = [\"Dupont\", \"Peeters\", \"Janssens\", \"Maes\"]\nnb_clients = ___\nprint(nb_clients, \"clients\")",
     "sol": "clients_noms = [\"Dupont\", \"Peeters\", \"Janssens\", \"Maes\"]\nnb_clients = len(clients_noms)\nprint(nb_clients, \"clients\")",
     "tests": [
      {
       "n": "nb_clients vaut 4",
       "e": "nb_clients == 4"
      }
     ],
     "indice": "len(liste)."
    }
   },
   {
    "id": "py6",
    "lv": 6,
    "t": "Boucles",
    "idea": "for x in liste: répète le bloc pour chaque élément. range(3) donne 0, 1, 2.",
    "pont": "La boucle, c'est ce que fait SQL en coulisse sur chaque ligne.",
    "ex": [
     {
      "c": "total = 0\nfor m in [120, 80, 45]:\n    total += m\n    print(\"après\", m, \":\", total)",
      "n": "total += m veut dire total = total + m. Le cumul monte : 120, 200, 245.",
      "out": {
       "text": "après 120 : 120\naprès 80 : 200\naprès 45 : 245"
      }
     },
     {
      "c": "noms = [\"Dupont\", \"Maes\", \"Claes\"]\nfor i, nom in enumerate(noms, start=1):\n    print(i, nom)",
      "n": "enumerate numérote les éléments pendant la boucle, comme ROW_NUMBER.",
      "out": {
       "text": "1 Dupont\n2 Maes\n3 Claes"
      }
     }
    ],
    "essai": "Dans le 1er exemple, ajoute 1000 dans la liste : le dernier cumul vaut 1245.",
    "defi": {
     "id": "dpy6",
     "t": "Additionner avec une boucle",
     "consigne": "Complète la boucle pour que total soit la somme (sans utiliser sum).",
     "pre": "",
     "starter": "montants = [120, 80, 45, 10]\ntotal = 0\nfor m in montants:\n    ___\nprint(\"Total :\", total)",
     "sol": "montants = [120, 80, 45, 10]\ntotal = 0\nfor m in montants:\n    total += m\nprint(\"Total :\", total)",
     "tests": [
      {
       "n": "total vaut 255",
       "e": "total == 255"
      }
     ],
     "indice": "total += m (4 espaces devant, c'est dans la boucle)."
    }
   },
   {
    "id": "py7",
    "lv": 7,
    "t": "Dictionnaires",
    "idea": "Un dictionnaire {clé: valeur} range des valeurs par nom. On lit avec d[\"clé\"], et d.get(\"clé\", défaut) évite l'erreur quand la clé manque.",
    "pont": "Un dictionnaire = une ligne de table. Une liste de dictionnaires = une table.",
    "ex": [
     {
      "c": "client = {\"id\": 1, \"nom\": \"Dupont\", \"email\": None}\nprint(client[\"nom\"])\nprint(client.get(\"tel\", \"pas de téléphone\"))\nclient[\"pays\"] = \"BE\"\nprint(client)",
      "n": "None est le NULL de Python. get donne une valeur de secours si la clé n'existe pas, comme COALESCE.",
      "out": {
       "text": "Dupont\npas de téléphone\n{'id': 1, 'nom': 'Dupont', 'email': None, 'pays': 'BE'}"
      }
     },
     {
      "c": "compte = {}\nfor f in [\"PLA\", \"PETG\", \"PLA\", \"TPU\", \"PLA\"]:\n    compte[f] = compte.get(f, 0) + 1\nprint(compte)",
      "n": "On compte chaque filament : c'est un GROUP BY filament avec COUNT(*), à la main. PLA apparaît 3 fois.",
      "out": {
       "text": "{'PLA': 3, 'PETG': 1, 'TPU': 1}"
      }
     }
    ],
    "essai": "Ajoute \"PETG\" dans la liste du 2e exemple : PETG passe à 2.",
    "defi": {
     "id": "dpy7",
     "t": "Compter par domaine",
     "consigne": "Remplis le dictionnaire domaines : combien d'emails par domaine.",
     "pre": "",
     "starter": "emails = [\"a@mail.be\", \"b@gmail.com\", \"c@mail.be\"]\ndomaines = {}\nfor e in emails:\n    d = e.split(\"@\")[1]\n    ___\nprint(domaines)",
     "sol": "emails = [\"a@mail.be\", \"b@gmail.com\", \"c@mail.be\"]\ndomaines = {}\nfor e in emails:\n    d = e.split(\"@\")[1]\n    domaines[d] = domaines.get(d, 0) + 1\nprint(domaines)",
     "tests": [
      {
       "n": "mail.be compté 2 fois",
       "e": "domaines.get('mail.be') == 2"
      },
      {
       "n": "gmail.com compté 1 fois",
       "e": "domaines.get('gmail.com') == 1"
      }
     ],
     "indice": "domaines[d] = domaines.get(d, 0) + 1 : le GROUP BY à la main de la fiche Dictionnaires."
    }
   },
   {
    "id": "py8",
    "lv": 8,
    "t": "Fonctions",
    "idea": "def nom(paramètres): définit une recette réutilisable, return rend le résultat.",
    "pont": "Comme une fonction SQL UPPER(x) : tu écris la tienne.",
    "ex": [
     {
      "c": "def ttc(prix, taux=0.21):\n    return round(prix * (1 + taux), 2)\n\nprint(ttc(100))\nprint(ttc(50, 0.06))",
      "n": "taux=0.21 est une valeur par défaut : si tu ne la donnes pas, elle est utilisée. 50 × 1,06 = 53.0.",
      "out": {
       "text": "121.0\n53.0"
      }
     },
     {
      "c": "def nettoie(email):\n    if email is None:\n        return \"inconnu\"\n    return email.strip().lower()\n\nfor e in [\"  MAES@Mail.be\", None]:\n    print(nettoie(e))",
      "n": "La fonction gère le cas vide d'abord : c'est la bonne habitude en data.",
      "out": {
       "text": "maes@mail.be\ninconnu"
      }
     }
    ],
    "essai": "Appelle ttc(200) dans le 1er exemple : tu dois voir 242.0.",
    "defi": {
     "id": "dpy8",
     "t": "Ta première fonction",
     "consigne": "Écris nettoie_email : « inconnu » si l'email est None, sinon sans espaces et en minuscules.",
     "pre": "",
     "starter": "def nettoie_email(e):\n    ___\n\nprint(nettoie_email(\"  MAES@Mail.be\"), nettoie_email(None))",
     "sol": "def nettoie_email(e):\n    if e is None:\n        return \"inconnu\"\n    return e.strip().lower()\n\nprint(nettoie_email(\"  MAES@Mail.be\"), nettoie_email(None))",
     "tests": [
      {
       "n": "« MAES@Mail.be » devient maes@mail.be",
       "e": "nettoie_email('  MAES@Mail.be') == 'maes@mail.be'"
      },
      {
       "n": "None devient « inconnu »",
       "e": "nettoie_email(None) == 'inconnu'"
      }
     ],
     "indice": "Un if e is None: avec return, puis return e.strip().lower(). Attention aux 4 espaces."
    }
   },
   {
    "id": "py9",
    "lv": 9,
    "t": "Combiner les outils",
    "idea": "Les compréhensions [expr for x in liste if condition] filtrent et transforment en une ligne. Avec sorted et une clé, tu as ton premier mini SQL en Python.",
    "pont": "[...] = SELECT expr FROM liste WHERE condition.",
    "ex": [
     {
      "c": "ventes = [\n    {\"objet\": \"Porte-clés\", \"prix\": 4, \"vendu\": True},\n    {\"objet\": \"Boîte\", \"prix\": 0, \"vendu\": False},\n    {\"objet\": \"Grip\", \"prix\": 8, \"vendu\": True},\n]\nnoms = [v[\"objet\"] for v in ventes if v[\"vendu\"]]\nprint(noms)\nprint(sum(v[\"prix\"] for v in ventes if v[\"vendu\"]))\nprint(sorted(ventes, key=lambda v: v[\"prix\"], reverse=True)[0][\"objet\"])",
      "n": "Ligne noms = SELECT objet WHERE vendu. sum(...) = SUM(prix). sorted(..., reverse=True) = ORDER BY prix DESC, et [0] prend le premier : le Grip.",
      "out": {
       "text": "['Porte-clés', 'Grip']\n12\nGrip"
      }
     }
    ],
    "essai": "Change le prix du Porte-clés à 20 : il devient le premier de la dernière ligne.",
    "defi": {
     "id": "dpy9",
     "t": "Trouver les clients sans email",
     "consigne": "sans_email = la liste des clients dont l'email est None (en une ligne).",
     "pre": "def nettoie_email(e):\n    return 'inconnu' if e is None else e.strip().lower()",
     "starter": "clients = [\n    {\"nom\": \"Dupont\", \"email\": \" DUPONT@mail.be\"},\n    {\"nom\": \"Willems\", \"email\": None},\n    {\"nom\": \"Claes\", \"email\": \"j@mail.be\"},\n]\nsans_email = ___\nprint(sans_email)",
     "sol": "clients = [\n    {\"nom\": \"Dupont\", \"email\": \" DUPONT@mail.be\"},\n    {\"nom\": \"Willems\", \"email\": None},\n    {\"nom\": \"Claes\", \"email\": \"j@mail.be\"},\n]\nsans_email = [c for c in clients if c[\"email\"] is None]\nprint(sans_email)",
     "tests": [
      {
       "n": "un seul client sans email, Willems",
       "e": "len(sans_email) == 1 and sans_email[0]['nom'] == 'Willems'"
      }
     ],
     "indice": "[c for c in clients if condition]."
    }
   },
   {
    "id": "py10",
    "lv": 10,
    "t": "Erreurs et vrai script",
    "idea": "Une erreur arrête le script. try: ... except: ... l'attrape pour continuer et noter le problème, au lieu de tout perdre.",
    "pont": "C'est ton fichier de rejets en migration : les lignes en erreur vont de côté, le reste passe.",
    "ex": [
     {
      "c": "lignes = [\"120\", \"80\", \"abc\", \"45\"]\nok, rejets = [], []\nfor l in lignes:\n    try:\n        ok.append(int(l))\n    except ValueError:\n        rejets.append(l)\nprint(\"chargées :\", ok, \"total\", sum(ok))\nprint(\"rejets :\", rejets)",
      "n": "« abc » ne se convertit pas : au lieu de planter, il part dans les rejets. Les 3 autres sont chargées (total 245).",
      "out": {
       "text": "chargées : [120, 80, 45] total 245\nrejets : ['abc']"
      }
     }
    ],
    "essai": "Ajoute \"12,5\" dans la liste : il part aussi en rejet (la virgule n'est pas un nombre pour Python).",
    "defi": {
     "id": "dpy10",
     "t": "Charger avec rejets",
     "consigne": "Complète le try / except : les lignes convertibles vont dans charges, les autres dans rejets.",
     "pre": "",
     "starter": "lignes = [\"120\", \"80\", \"abc\", \"45\"]\ncharges, rejets = [], []\nfor l in lignes:\n    try:\n        charges.append(int(l))\n    except ValueError:\n        ___\nprint(\"Chargées :\", charges, \"· rejets :\", rejets)",
     "sol": "lignes = [\"120\", \"80\", \"abc\", \"45\"]\ncharges, rejets = [], []\nfor l in lignes:\n    try:\n        charges.append(int(l))\n    except ValueError:\n        rejets.append(l)\nprint(\"Chargées :\", charges, \"· rejets :\", rejets)",
     "tests": [
      {
       "n": "3 lignes chargées",
       "e": "charges == [120, 80, 45]"
      },
      {
       "n": "« abc » est rejetée",
       "e": "rejets == ['abc']"
      }
     ],
     "indice": "rejets.append(l)."
    }
   }
  ],
  "projet": {
   "name": "Nettoyeur de fichier clients",
   "pitch": "Un script qui charge des lignes brutes, convertit, nettoie, compte et met de côté les rejets : le cœur d'un chargement de migration, en Python.",
   "demo": "print(\"=== Nettoyeur de fichier clients ===\")\nprint(\"Manquants :\", manquants, \"·\", statut)\nprint(\"Clients :\", nb_clients, \"· total des montants :\", total)\nprint(\"Domaines :\", domaines)\nprint(\"Emails propres :\", [nettoie_email(c[\"email\"]) for c in clients])\nprint(\"Sans email :\", [c[\"nom\"] for c in sans_email])\nprint(\"Chargées :\", charges, \"· rejets :\", rejets)",
   "out": "Manquants : 3\n120 <class 'int'>\n[dupont@mail.be]\nStatut : À vérifier\n4 clients\nTotal : 255\n{'mail.be': 2, 'gmail.com': 1}\nmaes@mail.be inconnu\n[{'nom': 'Willems', 'email': None}]\nChargées : [120, 80, 45] · rejets : ['abc']\n=== Nettoyeur de fichier clients ===\nManquants : 3 · À vérifier\nClients : 4 · total des montants : 255\nDomaines : {'mail.be': 2, 'gmail.com': 1}\nEmails propres : ['dupont@mail.be', 'inconnu', 'j@mail.be']\nSans email : ['Willems']\nChargées : [120, 80, 45] · rejets : ['abc']"
  }
 },
 "sql": {
  "cid": "sql",
  "name": "SQL",
  "kanji": "SQL",
  "color": "--sql",
  "lang": "sql",
  "intro": "Les exemples tournent sur les tables de l'appli : anime, impressions (tes objets 3D), clients_src et clients_cible (une petite migration). Change la requête et relance.",
  "fiches": [
   {
    "id": "sql1",
    "lv": 1,
    "t": "NULL et ses pièges",
    "idea": "NULL = valeur inconnue. Rien n'est égal à NULL, même pas NULL : on teste avec IS NULL. COUNT(colonne) ignore les NULL, COUNT(*) compte toutes les lignes.",
    "pont": "",
    "ex": [
     {
      "c": "SELECT COUNT(*) AS lignes, COUNT(prix) AS avec_prix\nFROM impressions;",
      "n": "6 objets, mais 2 n'ont pas de prix : COUNT(prix) n'en compte que 4.",
      "out": {
       "cols": [
        "lignes",
        "avec_prix"
       ],
       "rows": [
        [
         6,
         4
        ]
       ]
      }
     },
     {
      "c": "SELECT objet, prix, COALESCE(prix, 0) AS prix_ou_zero\nFROM impressions\nWHERE prix IS NULL;",
      "n": "WHERE prix = NULL ne renverrait RIEN. IS NULL trouve les 2 lignes, et COALESCE les remplace par 0.",
      "out": {
       "cols": [
        "objet",
        "prix",
        "prix_ou_zero"
       ],
       "rows": [
        [
         "Boîte à cartes",
         null,
         0
        ],
        [
         "Crochet mural",
         null,
         0
        ]
       ]
      }
     }
    ],
    "essai": "Dans le 2e exemple, écris WHERE prix = NULL : aucune ligne. C'est LE piège.",
    "defi": {
     "id": "dsql1",
     "t": "Emails vides",
     "consigne": "Compte les clients de la source qui n'ont PAS d'email.",
     "pre": "",
     "starter": "SELECT COUNT(*) AS sans_email\nFROM clients_src\nWHERE email ___;",
     "sol": "SELECT COUNT(*) AS sans_email\nFROM clients_src\nWHERE email IS NULL;",
     "tests": [],
     "indice": "Jamais = NULL : on écrit IS NULL.",
     "want": {
      "cols": [
       "sans_email"
      ],
      "rows": [
       [
        1
       ]
      ]
     }
    }
   },
   {
    "id": "sql2",
    "lv": 2,
    "t": "Jointures externes et doublons",
    "idea": "INNER JOIN garde les lignes présentes des deux côtés. LEFT JOIN garde TOUT le côté gauche, et met NULL quand il n'y a pas de correspondance : parfait pour trouver ce qui n'a pas été migré.",
    "pont": "",
    "ex": [
     {
      "c": "SELECT s.id, s.nom, c.id AS id_cible\nFROM clients_src s\nLEFT JOIN clients_cible c ON c.id = s.id\nORDER BY s.id;",
      "n": "Chaque client source apparaît. id_cible est vide pour 4, 6 et 7 : ils ne sont pas dans la cible.",
      "out": {
       "cols": [
        "id",
        "nom",
        "id_cible"
       ],
       "rows": [
        [
         1,
         "Dupont",
         1
        ],
        [
         2,
         "Peeters",
         2
        ],
        [
         3,
         "Janssens",
         3
        ],
        [
         4,
         "Dupont",
         null
        ],
        [
         5,
         "Maes",
         5
        ],
        [
         6,
         "Willems",
         null
        ],
        [
         7,
         "Claes",
         null
        ]
       ]
      }
     },
     {
      "c": "SELECT s.id, s.nom\nFROM clients_src s\nLEFT JOIN clients_cible c ON c.id = s.id\nWHERE c.id IS NULL;",
      "n": "Même jointure + WHERE c.id IS NULL = uniquement les manquants. C'est le contrôle de complétude d'une migration.",
      "out": {
       "cols": [
        "id",
        "nom"
       ],
       "rows": [
        [
         4,
         "Dupont"
        ],
        [
         6,
         "Willems"
        ],
        [
         7,
         "Claes"
        ]
       ]
      }
     }
    ],
    "essai": "Remplace LEFT JOIN par JOIN dans le 1er exemple : les 3 manquants disparaissent du résultat.",
    "defi": {
     "id": "dsql2",
     "t": "Les non migrés",
     "consigne": "Liste id et nom des clients de la source absents de la cible.",
     "pre": "",
     "starter": "SELECT s.id, s.nom\nFROM clients_src s\nLEFT JOIN clients_cible c ON c.id = s.id\nWHERE ___;",
     "sol": "SELECT s.id, s.nom\nFROM clients_src s\nLEFT JOIN clients_cible c ON c.id = s.id\nWHERE c.id IS NULL;",
     "tests": [],
     "indice": "Après un LEFT JOIN, le côté cible est NULL quand il n'y a pas de correspondance.",
     "want": {
      "cols": [
       "id",
       "nom"
      ],
      "rows": [
       [
        4,
        "Dupont"
       ],
       [
        6,
        "Willems"
       ],
       [
        7,
        "Claes"
       ]
      ]
     }
    }
   },
   {
    "id": "sql3",
    "lv": 3,
    "t": "GROUP BY et HAVING",
    "idea": "GROUP BY fait une ligne par groupe, avec un calcul (COUNT, SUM, AVG). WHERE filtre les lignes AVANT de grouper, HAVING filtre les groupes APRÈS.",
    "pont": "",
    "ex": [
     {
      "c": "SELECT studio, COUNT(*) AS nb, ROUND(AVG(note), 2) AS moyenne\nFROM anime\nGROUP BY studio\nORDER BY nb DESC;",
      "n": "Une ligne par studio. Bones et Madhouse ont 3 séries chacun.",
      "out": {
       "cols": [
        "studio",
        "nb",
        "moyenne"
       ],
       "rows": [
        [
         "Madhouse",
         3,
         8.8
        ],
        [
         "Bones",
         3,
         8.5
        ],
        [
         "White Fox",
         2,
         8.6
        ]
       ]
      }
     },
     {
      "c": "SELECT email, COUNT(*) AS fois\nFROM clients_src\nGROUP BY email\nHAVING COUNT(*) > 1;",
      "n": "HAVING garde les emails présents plusieurs fois : la détection de doublons classique.",
      "out": {
       "cols": [
        "email",
        "fois"
       ],
       "rows": [
        [
         "dupont@mail.be",
         2
        ],
        [
         "j@mail.be",
         2
        ]
       ]
      }
     }
    ],
    "essai": "Dans le 1er exemple, ajoute WHERE annee >= 2015 avant GROUP BY : les comptes changent.",
    "defi": {
     "id": "dsql3",
     "t": "Les emails en double",
     "consigne": "Les emails présents plus d'une fois dans la source, avec leur nombre.",
     "pre": "",
     "starter": "SELECT email, COUNT(*) AS fois\nFROM clients_src\nGROUP BY email\n___;",
     "sol": "SELECT email, COUNT(*) AS fois\nFROM clients_src\nGROUP BY email\nHAVING COUNT(*) > 1;",
     "tests": [],
     "indice": "HAVING filtre les groupes.",
     "want": {
      "cols": [
       "email",
       "fois"
      ],
      "rows": [
       [
        "dupont@mail.be",
        2
       ],
       [
        "j@mail.be",
        2
       ]
      ]
     }
    }
   },
   {
    "id": "sql4",
    "lv": 4,
    "t": "Sous-requêtes",
    "idea": "Une requête dans une requête : celle entre parenthèses calcule d'abord une valeur ou une liste, la requête principale l'utilise.",
    "pont": "",
    "ex": [
     {
      "c": "SELECT titre, note\nFROM anime\nWHERE note > (SELECT AVG(note) FROM anime)\nORDER BY note DESC;",
      "n": "La parenthèse calcule la moyenne (environ 8,64), puis on garde les séries au-dessus.",
      "out": {
       "cols": [
        "titre",
        "note"
       ],
       "rows": [
        [
         "Frieren",
         9.3
        ],
        [
         "Fullmetal Alchemist: Brotherhood",
         9.1
        ],
        [
         "Steins;Gate",
         9.0
        ]
       ]
      }
     },
     {
      "c": "SELECT nom FROM clients_src\nWHERE id NOT IN (SELECT id FROM clients_cible);",
      "n": "Autre façon de trouver les non migrés (Dupont n°4, Willems, Claes). Attention : si la sous-requête contenait un NULL, NOT IN ne renverrait rien.",
      "out": {
       "cols": [
        "nom"
       ],
       "rows": [
        [
         "Dupont"
        ],
        [
         "Willems"
        ],
        [
         "Claes"
        ]
       ]
      }
     }
    ],
    "essai": "Remplace > par < dans le 1er exemple pour voir les séries sous la moyenne.",
    "defi": {
     "id": "dsql4",
     "t": "Bien arrivés",
     "consigne": "Les noms des clients de la source dont l'id EST dans la cible.",
     "pre": "",
     "starter": "SELECT nom FROM clients_src\nWHERE id ___ (SELECT id FROM clients_cible);",
     "sol": "SELECT nom FROM clients_src\nWHERE id IN (SELECT id FROM clients_cible);",
     "tests": [],
     "indice": "IN (sous-requête).",
     "want": {
      "cols": [
       "nom"
      ],
      "rows": [
       [
        "Dupont"
       ],
       [
        "Peeters"
       ],
       [
        "Janssens"
       ],
       [
        "Maes"
       ]
      ]
     }
    }
   },
   {
    "id": "sql5",
    "lv": 5,
    "t": "CASE",
    "idea": "CASE WHEN condition THEN valeur ... ELSE valeur END crée une colonne calculée selon des règles. C'est ton outil de mapping.",
    "pont": "",
    "ex": [
     {
      "c": "SELECT objet, minutes,\n  CASE WHEN minutes < 60 THEN 'rapide'\n       WHEN minutes < 150 THEN 'moyen'\n       ELSE 'long' END AS duree\nFROM impressions;",
      "n": "SQL teste les WHEN dans l'ordre et prend le premier vrai.",
      "out": {
       "cols": [
        "objet",
        "minutes",
        "duree"
       ],
       "rows": [
        [
         "Porte-clés kanji",
         25,
         "rapide"
        ],
        [
         "Support manette",
         190,
         "long"
        ],
        [
         "Boîte à cartes",
         140,
         "moyen"
        ],
        [
         "Figurine mochi",
         160,
         "long"
        ],
        [
         "Crochet mural",
         55,
         "rapide"
        ],
        [
         "Grip téléphone",
         70,
         "moyen"
        ]
       ]
      }
     },
     {
      "c": "SELECT filament,\n  SUM(CASE WHEN vendu = 1 THEN 1 ELSE 0 END) AS vendus,\n  COUNT(*) AS total\nFROM impressions\nGROUP BY filament;",
      "n": "CASE dans un SUM = compter seulement certaines lignes : l'agrégat conditionnel.",
      "out": {
       "cols": [
        "filament",
        "vendus",
        "total"
       ],
       "rows": [
        [
         "PETG",
         1,
         2
        ],
        [
         "PLA",
         2,
         3
        ],
        [
         "TPU",
         1,
         1
        ]
       ]
      }
     }
    ],
    "essai": "Ajoute un WHEN minutes < 30 THEN 'éclair' en premier dans le 1er exemple.",
    "defi": {
     "id": "dsql5",
     "t": "Un statut par client",
     "consigne": "Pour chaque client source : son nom et un statut « migré » ou « manquant ».",
     "pre": "",
     "starter": "SELECT s.nom,\n  CASE WHEN ___ THEN 'manquant' ELSE 'migré' END AS statut\nFROM clients_src s\nLEFT JOIN clients_cible c ON c.id = s.id;",
     "sol": "SELECT s.nom,\n  CASE WHEN c.id IS NULL THEN 'manquant' ELSE 'migré' END AS statut\nFROM clients_src s\nLEFT JOIN clients_cible c ON c.id = s.id;",
     "tests": [],
     "indice": "La même condition que le défi 2, dans le CASE.",
     "want": {
      "cols": [
       "nom",
       "statut"
      ],
      "rows": [
       [
        "Dupont",
        "migré"
       ],
       [
        "Peeters",
        "migré"
       ],
       [
        "Janssens",
        "migré"
       ],
       [
        "Dupont",
        "manquant"
       ],
       [
        "Maes",
        "migré"
       ],
       [
        "Willems",
        "manquant"
       ],
       [
        "Claes",
        "manquant"
       ]
      ]
     }
    }
   },
   {
    "id": "sql6",
    "lv": 6,
    "t": "CTE avec WITH",
    "idea": "WITH nom AS (requête) donne un nom à un résultat intermédiaire. La requête se lit de haut en bas, comme une recette en étapes.",
    "pont": "",
    "ex": [
     {
      "c": "WITH manquants AS (\n  SELECT s.* FROM clients_src s\n  LEFT JOIN clients_cible c ON c.id = s.id\n  WHERE c.id IS NULL\n)\nSELECT COUNT(*) AS a_migrer,\n       SUM(CASE WHEN email IS NULL THEN 1 ELSE 0 END) AS sans_email\nFROM manquants;",
      "n": "Étape 1 : la CTE isole les 3 manquants. Étape 2 : on les résume. Bien plus lisible qu'une sous-requête imbriquée.",
      "out": {
       "cols": [
        "a_migrer",
        "sans_email"
       ],
       "rows": [
        [
         3,
         1
        ]
       ]
      }
     }
    ],
    "essai": "Remplace COUNT(*) par GROUP_CONCAT(nom) pour voir leurs noms.",
    "defi": {
     "id": "dsql6",
     "t": "Le résumé en étapes",
     "consigne": "Avec la CTE statuts, compte combien de clients par statut.",
     "pre": "",
     "starter": "WITH statuts AS (\n  SELECT s.nom, CASE WHEN c.id IS NULL THEN 'manquant' ELSE 'migré' END AS statut\n  FROM clients_src s LEFT JOIN clients_cible c ON c.id = s.id\n)\nSELECT statut, COUNT(*) AS n\nFROM statuts\n___ BY statut;",
     "sol": "WITH statuts AS (\n  SELECT s.nom, CASE WHEN c.id IS NULL THEN 'manquant' ELSE 'migré' END AS statut\n  FROM clients_src s LEFT JOIN clients_cible c ON c.id = s.id\n)\nSELECT statut, COUNT(*) AS n\nFROM statuts\nGROUP BY statut;",
     "tests": [],
     "indice": "Le mot qui regroupe : ___ BY.",
     "want": {
      "cols": [
       "statut",
       "n"
      ],
      "rows": [
       [
        "manquant",
        3
       ],
       [
        "migré",
        4
       ]
      ]
     }
    }
   },
   {
    "id": "sql7",
    "lv": 7,
    "t": "Fenêtres : classer",
    "idea": "Une fonction de fenêtre calcule sur un groupe SANS écraser les lignes. ROW_NUMBER() OVER (PARTITION BY x ORDER BY y) numérote dans chaque groupe.",
    "pont": "",
    "ex": [
     {
      "c": "SELECT studio, titre, note,\n  ROW_NUMBER() OVER (PARTITION BY studio ORDER BY note DESC) AS rang\nFROM anime;",
      "n": "Chaque studio a son propre classement : 1 = meilleure note du studio. Toutes les lignes restent.",
      "out": {
       "cols": [
        "studio",
        "titre",
        "note",
        "rang"
       ],
       "rows": [
        [
         "Bones",
         "Fullmetal Alchemist: Brotherhood",
         9.1,
         1
        ],
        [
         "Bones",
         "Mob Psycho 100",
         8.5,
         2
        ],
        [
         "Bones",
         "My Hero Academia",
         7.9,
         3
        ],
        [
         "Madhouse",
         "Frieren",
         9.3,
         1
        ],
        [
         "Madhouse",
         "Death Note",
         8.6,
         2
        ],
        [
         "Madhouse",
         "One Punch Man",
         8.5,
         3
        ],
        [
         "White Fox",
         "Steins;Gate",
         9.0,
         1
        ],
        [
         "White Fox",
         "Re:Zero",
         8.2,
         2
        ]
       ]
      }
     },
     {
      "c": "SELECT * FROM (\n  SELECT id, nom, email,\n    ROW_NUMBER() OVER (PARTITION BY email ORDER BY id) AS n\n  FROM clients_src\n) WHERE n = 1;",
      "n": "Le dédoublonnage de migration : on garde la 1re ligne de chaque email. Les doublons (n = 2) disparaissent.",
      "out": {
       "cols": [
        "id",
        "nom",
        "email",
        "n"
       ],
       "rows": [
        [
         6,
         "Willems",
         null,
         1
        ],
        [
         1,
         "Dupont",
         "dupont@mail.be",
         1
        ],
        [
         3,
         "Janssens",
         "j@mail.be",
         1
        ],
        [
         5,
         "Maes",
         "maes@mail.be",
         1
        ],
        [
         2,
         "Peeters",
         "peeters@mail.be",
         1
        ]
       ]
      }
     }
    ],
    "essai": "Dans le 2e exemple, mets WHERE n > 1 : tu vois les doublons qu'on écarte.",
    "defi": {
     "id": "dsql7",
     "t": "Dédoublonner",
     "consigne": "Garde UNE ligne par email (la plus petite id), en complétant le filtre.",
     "pre": "",
     "starter": "SELECT id, nom, email FROM (\n  SELECT id, nom, email,\n    ROW_NUMBER() OVER (PARTITION BY email ORDER BY id) AS n\n  FROM clients_src\n) WHERE ___;",
     "sol": "SELECT id, nom, email FROM (\n  SELECT id, nom, email,\n    ROW_NUMBER() OVER (PARTITION BY email ORDER BY id) AS n\n  FROM clients_src\n) WHERE n = 1;",
     "tests": [],
     "indice": "Le premier de chaque groupe porte le numéro 1.",
     "want": {
      "cols": [
       "id",
       "nom",
       "email"
      ],
      "rows": [
       [
        6,
        "Willems",
        null
       ],
       [
        1,
        "Dupont",
        "dupont@mail.be"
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
       ],
       [
        2,
        "Peeters",
        "peeters@mail.be"
       ]
      ]
     }
    }
   },
   {
    "id": "sql8",
    "lv": 8,
    "t": "Fenêtres : cumuls et LAG",
    "idea": "SUM(...) OVER (ORDER BY ...) fait un total cumulé. LAG(colonne) lit la valeur de la ligne précédente : utile pour comparer à la veille.",
    "pont": "",
    "ex": [
     {
      "c": "SELECT annee, titre,\n  SUM(episodes) OVER (ORDER BY annee, id) AS cumul_episodes\nFROM anime ORDER BY annee, id;",
      "n": "Le cumul grossit ligne après ligne. À la dernière : 215 épisodes au total.",
      "out": {
       "cols": [
        "annee",
        "titre",
        "cumul_episodes"
       ],
       "rows": [
        [
         2006,
         "Death Note",
         37
        ],
        [
         2009,
         "Fullmetal Alchemist: Brotherhood",
         101
        ],
        [
         2011,
         "Steins;Gate",
         125
        ],
        [
         2015,
         "One Punch Man",
         137
        ],
        [
         2016,
         "Mob Psycho 100",
         149
        ],
        [
         2016,
         "Re:Zero",
         174
        ],
        [
         2016,
         "My Hero Academia",
         187
        ],
        [
         2023,
         "Frieren",
         215
        ]
       ]
      }
     },
     {
      "c": "SELECT annee, titre, note,\n  LAG(note) OVER (ORDER BY annee, id) AS note_avant\nFROM anime ORDER BY annee, id;",
      "n": "LAG regarde une ligne plus haut. La première n'a pas de précédente : NULL.",
      "out": {
       "cols": [
        "annee",
        "titre",
        "note",
        "note_avant"
       ],
       "rows": [
        [
         2006,
         "Death Note",
         8.6,
         null
        ],
        [
         2009,
         "Fullmetal Alchemist: Brotherhood",
         9.1,
         8.6
        ],
        [
         2011,
         "Steins;Gate",
         9.0,
         9.1
        ],
        [
         2015,
         "One Punch Man",
         8.5,
         9.0
        ],
        [
         2016,
         "Mob Psycho 100",
         8.5,
         8.5
        ],
        [
         2016,
         "Re:Zero",
         8.2,
         8.5
        ],
        [
         2016,
         "My Hero Academia",
         7.9,
         8.2
        ],
        [
         2023,
         "Frieren",
         9.3,
         7.9
        ]
       ]
      }
     }
    ],
    "essai": "Remplace LAG par LEAD : tu lis la ligne suivante au lieu de la précédente.",
    "defi": {
     "id": "dsql8",
     "t": "Chiffre cumulé de Kizuna",
     "consigne": "Pour les objets vendus, le prix et le chiffre cumulé dans l'ordre des id.",
     "pre": "",
     "starter": "SELECT id, objet, prix,\n  ___ AS cumul\nFROM impressions\nWHERE vendu = 1;",
     "sol": "SELECT id, objet, prix,\n  SUM(prix) OVER (ORDER BY id) AS cumul\nFROM impressions\nWHERE vendu = 1;",
     "tests": [],
     "indice": "SUM(...) OVER (ORDER BY ...).",
     "want": {
      "cols": [
       "id",
       "objet",
       "prix",
       "cumul"
      ],
      "rows": [
       [
        1,
        "Porte-clés kanji",
        4.0,
        4.0
       ],
       [
        2,
        "Support manette",
        15.0,
        19.0
       ],
       [
        4,
        "Figurine mochi",
        12.0,
        31.0
       ],
       [
        6,
        "Grip téléphone",
        8.0,
        39.0
       ]
      ]
     }
    }
   },
   {
    "id": "sql9",
    "lv": 9,
    "t": "Dates et textes",
    "idea": "Fonctions de texte : UPPER, LOWER, TRIM, SUBSTR, || pour coller. Les dates en SQLite sont du texte AAAA-MM-JJ, et date(...) calcule dessus.",
    "pont": "",
    "ex": [
     {
      "c": "SELECT nom,\n  UPPER(nom) AS majuscules,\n  SUBSTR(email, INSTR(email, '@') + 1) AS domaine,\n  nom || ' <' || COALESCE(email, '?') || '>' AS etiquette\nFROM clients_src;",
      "n": "INSTR trouve la position du @, SUBSTR garde ce qui suit : le domaine. || colle des morceaux.",
      "out": {
       "cols": [
        "nom",
        "majuscules",
        "domaine",
        "etiquette"
       ],
       "rows": [
        [
         "Dupont",
         "DUPONT",
         "mail.be",
         "Dupont <dupont@mail.be>"
        ],
        [
         "Peeters",
         "PEETERS",
         "mail.be",
         "Peeters <peeters@mail.be>"
        ],
        [
         "Janssens",
         "JANSSENS",
         "mail.be",
         "Janssens <j@mail.be>"
        ],
        [
         "Dupont",
         "DUPONT",
         "mail.be",
         "Dupont <dupont@mail.be>"
        ],
        [
         "Maes",
         "MAES",
         "mail.be",
         "Maes <maes@mail.be>"
        ],
        [
         "Willems",
         "WILLEMS",
         null,
         "Willems <?>"
        ],
        [
         "Claes",
         "CLAES",
         "mail.be",
         "Claes <j@mail.be>"
        ]
       ]
      }
     },
     {
      "c": "SELECT date('2026-12-10') AS jour,\n       date('2026-12-10', '+30 days') AS echeance,\n       strftime('%Y', '2026-12-10') AS annee;",
      "n": "On ajoute 30 jours à une date : le 9 janvier 2027.",
      "out": {
       "cols": [
        "jour",
        "echeance",
        "annee"
       ],
       "rows": [
        [
         "2026-12-10",
         "2027-01-09",
         "2026"
        ]
       ]
      }
     }
    ],
    "essai": "Dans le 2e exemple, essaie '+1 month' à la place de '+30 days'.",
    "defi": {
     "id": "dsql9",
     "t": "Les domaines",
     "consigne": "Le domaine de chaque email non vide (ce qui suit le @).",
     "pre": "",
     "starter": "SELECT nom, ___ AS domaine\nFROM clients_src\nWHERE email IS NOT NULL;",
     "sol": "SELECT nom, SUBSTR(email, INSTR(email, '@') + 1) AS domaine\nFROM clients_src\nWHERE email IS NOT NULL;",
     "tests": [],
     "indice": "SUBSTR(email, INSTR(email, '@') + 1).",
     "want": {
      "cols": [
       "nom",
       "domaine"
      ],
      "rows": [
       [
        "Dupont",
        "mail.be"
       ],
       [
        "Peeters",
        "mail.be"
       ],
       [
        "Janssens",
        "mail.be"
       ],
       [
        "Dupont",
        "mail.be"
       ],
       [
        "Maes",
        "mail.be"
       ],
       [
        "Claes",
        "mail.be"
       ]
      ]
     }
    }
   },
   {
    "id": "sql10",
    "lv": 10,
    "t": "Ensembles et réconciliation",
    "idea": "UNION colle deux résultats (sans doublons), EXCEPT garde ce qui est dans le premier mais pas dans le second, INTERSECT ce qui est dans les deux. C'est la réconciliation source / cible en 3 mots.",
    "pont": "",
    "ex": [
     {
      "c": "SELECT id, nom, email FROM clients_src\nEXCEPT\nSELECT id, nom, email FROM clients_cible;",
      "n": "Toutes les lignes de la source absentes (ou différentes) dans la cible.",
      "out": {
       "cols": [
        "id",
        "nom",
        "email"
       ],
       "rows": [
        [
         4,
         "Dupont",
         "dupont@mail.be"
        ],
        [
         6,
         "Willems",
         null
        ],
        [
         7,
         "Claes",
         "j@mail.be"
        ]
       ]
      }
     },
     {
      "c": "SELECT 'source' AS cote, COUNT(*) AS n FROM clients_src\nUNION ALL\nSELECT 'cible', COUNT(*) FROM clients_cible;",
      "n": "Le contrôle de volumétrie : 7 lignes d'un côté, 4 de l'autre. UNION ALL garde tout, même les doublons.",
      "out": {
       "cols": [
        "cote",
        "n"
       ],
       "rows": [
        [
         "source",
         7
        ],
        [
         "cible",
         4
        ]
       ]
      }
     }
    ],
    "essai": "Remplace EXCEPT par INTERSECT dans le 1er exemple : tu obtiens ce qui a bien été migré.",
    "defi": {
     "id": "dsql10",
     "t": "La réconciliation finale",
     "consigne": "Les lignes (id, nom, email) de la source qui ne sont pas identiques dans la cible.",
     "pre": "",
     "starter": "SELECT id, nom, email FROM clients_src\n___\nSELECT id, nom, email FROM clients_cible;",
     "sol": "SELECT id, nom, email FROM clients_src\nEXCEPT\nSELECT id, nom, email FROM clients_cible;",
     "tests": [],
     "indice": "L'opérateur d'ensemble qui garde ce qui est à gauche et pas à droite.",
     "want": {
      "cols": [
       "id",
       "nom",
       "email"
      ],
      "rows": [
       [
        4,
        "Dupont",
        "dupont@mail.be"
       ],
       [
        6,
        "Willems",
        null
       ],
       [
        7,
        "Claes",
        "j@mail.be"
       ]
      ]
     }
    }
   }
  ],
  "projet": {
   "name": "Rapport de réconciliation",
   "pitch": "Dix requêtes qui, ensemble, font le rapport de contrôle d'une migration : volumes, manquants, doublons, mapping, dédoublonnage. Le livrable type d'un Data Migration Lead.",
   "demo": ""
  }
 }
};
