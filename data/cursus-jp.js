// Voie du japonais : 5 niveaux (hiragana et survie → conversation N4), 10 unités de 3 leçons (comprendre, grammaire, oral), un examen de passage par niveau.
// GÉNÉRÉ par tools/cursus_jp.py (comptes, doublons, écriture japonaise et romaji y sont vérifiés). Modifier le script, pas ce fichier.
window.CURSUS = window.CURSUS || {};
window.CURSUS.jp = {
 "name": "Voie du japonais",
 "kanji": "日",
 "color": "--jp",
 "stat": "lang",
 "lang": "jp",
 "diploma": "免許皆伝",
 "doneMsg": "Voie du japonais : tu tiens une conversation simple et polie",
 "grades": [
  {
   "n": 1,
   "key": "vjp1",
   "name": "Premiers pas",
   "verb": "Lire les hiragana, saluer et survivre",
   "kanji": "始",
   "color": "--jp",
   "levels": [
    "Saluer",
    "Se présenter",
    "Oui, non, politesse",
    "Les nombres",
    "Au restaurant",
    "Au dojo",
    "Trouver son chemin",
    "L'heure",
    "Les jours",
    "Survie et urgences"
   ],
   "intro": "Tu lis les hiragana et tu te débrouilles avec les phrases de survie : saluer, te présenter, commander, demander ton chemin et l'heure. À la fin : l'examen de passage, 15 questions inédites, 12 bonnes réponses pour ouvrir le niveau 2.",
   "lessons": [
    {
     "id": "jp101a",
     "lv": 1,
     "title": "Bonne nuit",
     "quiz": true,
     "base": "Le japonais a trois écritures. Tu commences par les hiragana : un signe = une syllabe. お・や・す・み = o・ya・su・mi.",
     "ex": "おやすみなさい",
     "exr": "oyasuminasai",
     "q": "Quand dis-tu おやすみなさい (oyasuminasai) ?",
     "options": [
      "Le soir, avant d'aller dormir",
      "Le matin, en arrivant",
      "En entrant dans un magasin"
     ],
     "answer": 0,
     "explain": "おやすみなさい (oyasuminasai) = bonne nuit (poli). Entre proches, おやすみ (oyasumi) suffit.",
     "words": [
      {
       "w": "おやすみなさい",
       "r": "oyasuminasai",
       "f": "bonne nuit (poli)",
       "t": "Saluer"
      },
      {
       "w": "ありがとうございます",
       "r": "arigatō gozaimasu",
       "f": "merci beaucoup (poli)",
       "t": "Saluer"
      },
      {
       "w": "じゃあ、またね",
       "r": "jā, mata ne",
       "f": "allez, à plus (entre amis)",
       "t": "Saluer"
      },
      {
       "w": "おやすみ",
       "r": "oyasumi",
       "f": "bonne nuit (entre proches)",
       "t": "Saluer"
      }
     ]
    },
    {
     "id": "jp101b",
     "lv": 1,
     "title": "Poli ou familier",
     "quiz": true,
     "base": "Ajouter ございます (gozaimasu) rend une formule plus polie. Au travail, au dojo ou avec un inconnu, prends la version longue.",
     "ex": "___ ございます。",
     "exr": "___ gozaimasu.",
     "q": "Le matin, au dojo, tu salues le sensei poliment. Que mets-tu dans le trou ?",
     "options": [
      "おはよう (ohayō)",
      "こんにちは (konnichi wa)",
      "こんばんは (konban wa)"
     ],
     "answer": 0,
     "explain": "おはようございます (ohayō gozaimasu) = bonjour du matin, version polie. こんにちは (konnichi wa) et こんばんは (konban wa) n'ont pas de version en ございます (gozaimasu).",
     "words": [
      {
       "w": "いってきます",
       "r": "ittekimasu",
       "f": "j'y vais (en quittant la maison)",
       "t": "Saluer"
      },
      {
       "w": "いってらっしゃい",
       "r": "itterasshai",
       "f": "vas-y, à tout à l'heure (à celui qui part)",
       "t": "Saluer"
      },
      {
       "w": "ただいま",
       "r": "tadaima",
       "f": "me voilà, je suis rentré",
       "t": "Saluer"
      },
      {
       "w": "おかえりなさい",
       "r": "okaerinasai",
       "f": "bon retour (à celui qui rentre)",
       "t": "Saluer"
      }
     ]
    },
    {
     "id": "jp101c",
     "lv": 1,
     "title": "Retrouver quelqu'un",
     "speak": true,
     "base": "Quand tu revois quelqu'un après des semaines, on ne dit pas juste bonjour : on dit que ça fait longtemps.",
     "fr": "Ça fait longtemps !",
     "target": "お久しぶりです",
     "alts": [
      "おひさしぶりです",
      "久しぶりです"
     ],
     "r": "ohisashiburi desu",
     "explain": "お久しぶりです (おひさしぶりです, ohisashiburi desu) = ça fait longtemps, version polie. Entre amis : ひさしぶり (hisashiburi) !",
     "words": [
      {
       "w": "おひさしぶりです",
       "r": "ohisashiburi desu",
       "f": "ça fait longtemps (poli)",
       "t": "Saluer"
      },
      {
       "w": "おかげさまで",
       "r": "okagesama de",
       "f": "ça va bien, merci (grâce à toi)",
       "t": "Saluer"
      },
      {
       "w": "では、また",
       "r": "dewa, mata",
       "f": "alors, à bientôt",
       "t": "Saluer"
      },
      {
       "w": "また",
       "r": "mata",
       "f": "encore, de nouveau",
       "t": "Saluer"
      },
      {
       "w": "おげんきで",
       "r": "ogenki de",
       "f": "porte-toi bien (en se quittant)",
       "t": "Saluer"
      }
     ]
    },
    {
     "id": "jp102a",
     "lv": 2,
     "title": "Enchanté",
     "quiz": true,
     "base": "Première rencontre : はじめまして (hajimemashite), puis ton nom + です (desu), et tu finis par よろしくおねがいします (yoroshiku onegaishimasu).",
     "ex": "はじめまして。ジョアンです。",
     "exr": "Hajimemashite. Joan desu.",
     "q": "Que dit cette personne ?",
     "options": [
      "Enchanté, je suis João.",
      "Au revoir, João.",
      "João, tu vas bien ?"
     ],
     "answer": 0,
     "explain": "はじめまして (hajimemashite) = enchanté (litt. « c'est la première fois »). です (desu) = c'est, je suis. Ton prénom s'écrit en katakana, l'écriture des noms étrangers : tu la verras au niveau 2.",
     "words": [
      {
       "w": "はじめまして",
       "r": "hajimemashite",
       "f": "enchanté",
       "t": "Se présenter"
      },
      {
       "w": "よろしくおねがいします",
       "r": "yoroshiku onegaishimasu",
       "f": "ravi de te connaître (je compte sur toi)",
       "t": "Se présenter"
      },
      {
       "w": "わたし",
       "r": "watashi",
       "f": "je, moi",
       "t": "Se présenter"
      },
      {
       "w": "なまえ",
       "r": "namae",
       "f": "nom, prénom",
       "t": "Se présenter"
      },
      {
       "w": "です",
       "r": "desu",
       "f": "c'est, je suis (poli)",
       "t": "Se présenter"
      }
     ]
    },
    {
     "id": "jp102b",
     "lv": 2,
     "title": "A は (wa) B です (desu)",
     "quiz": true,
     "base": "は (wa) marque le thème, « quant à moi ». Quand c'est une particule, は (wa) se lit wa. A は (wa) B です (desu) = A, c'est B.",
     "ex": "わたし ___ ジョアンです。",
     "exr": "Watashi ___ Joan desu.",
     "q": "« Je suis João. » Quelle particule va dans le trou ?",
     "options": [
      "は (wa)",
      "を (o)",
      "に (ni)"
     ],
     "answer": 0,
     "explain": "わたしはジョアンです (watashi wajoan desu). Le は (wa) particule se lit wa, pas ha. Souvent on omet même わたしは (watashi wa) : ジョアンです (joan desu) suffit.",
     "words": [
      {
       "w": "あなた",
       "r": "anata",
       "f": "tu, vous (on préfère le nom de la personne)",
       "t": "Se présenter"
      },
      {
       "w": "さん",
       "r": "san",
       "f": "M., Mme (après le nom d'un autre)",
       "t": "Se présenter"
      },
      {
       "w": "かいしゃいん",
       "r": "kaishain",
       "f": "employé de bureau",
       "t": "Se présenter"
      },
      {
       "w": "がくせい",
       "r": "gakusei",
       "f": "étudiant",
       "t": "Se présenter"
      },
      {
       "w": "なんさい",
       "r": "nansai",
       "f": "quel âge ?",
       "t": "Se présenter"
      }
     ]
    },
    {
     "id": "jp102c",
     "lv": 2,
     "title": "Te présenter",
     "speak": true,
     "base": "On ne met jamais さん (san) après son propre nom. Juste le nom, puis です (desu).",
     "fr": "Enchanté, je suis João.",
     "target": "はじめましてジョアンです",
     "r": "hajimemashite Joan desu",
     "explain": "はじめまして (hajimemashite)、ジョアンです (joan desu)。Puis une petite inclinaison de la tête.",
     "words": [
      {
       "w": "どうぞよろしく",
       "r": "dōzo yoroshiku",
       "f": "ravi de te connaître (plus court)",
       "t": "Se présenter"
      },
      {
       "w": "こちらこそ",
       "r": "kochira koso",
       "f": "moi de même",
       "t": "Se présenter"
      },
      {
       "w": "おなまえは",
       "r": "onamae wa",
       "f": "ton nom ? (comment tu t'appelles ?)",
       "t": "Se présenter"
      },
      {
       "w": "ええ",
       "r": "ee",
       "f": "oui (plus doux que はい)",
       "t": "Se présenter"
      },
      {
       "w": "どうも",
       "r": "dōmo",
       "f": "merci (court), salut",
       "t": "Se présenter"
      }
     ]
    },
    {
     "id": "jp103a",
     "lv": 3,
     "title": "Ça va, pas de souci",
     "quiz": true,
     "base": "Certaines formules servent partout. だいじょうぶです (daijōbu desu) en est la reine.",
     "ex": "だいじょうぶです。",
     "exr": "Daijōbu desu.",
     "q": "Que veut dire だいじょうぶです (daijōbu desu) ?",
     "options": [
      "Ça va, pas de problème.",
      "C'est délicieux.",
      "Je ne sais pas."
     ],
     "answer": 0,
     "explain": "だいじょうぶです (daijōbu desu) : « ça va », « non merci, pas besoin », « je n'ai rien ». Le contexte décide.",
     "words": [
      {
       "w": "だいじょうぶです",
       "r": "daijōbu desu",
       "f": "ça va, pas de souci",
       "t": "Oui, non, politesse"
      },
      {
       "w": "そうです",
       "r": "sō desu",
       "f": "c'est ça, oui",
       "t": "Oui, non, politesse"
      },
      {
       "w": "ちがいます",
       "r": "chigaimasu",
       "f": "non, ce n'est pas ça",
       "t": "Oui, non, politesse"
      },
      {
       "w": "ごめんなさい",
       "r": "gomennasai",
       "f": "pardon, désolé",
       "t": "Oui, non, politesse"
      },
      {
       "w": "しつれいします",
       "r": "shitsurei shimasu",
       "f": "excusez-moi (en entrant ou en partant)",
       "t": "Oui, non, politesse"
      }
     ]
    },
    {
     "id": "jp103b",
     "lv": 3,
     "title": "Poser une question avec か (ka)",
     "quiz": true,
     "base": "Ajoute か (ka) à la fin d'une phrase en です (desu) : elle devient une question. L'ordre des mots ne change pas.",
     "ex": "かいしゃいんです ___。",
     "exr": "Kaishain desu ___.",
     "q": "Comment demander « Tu es employé de bureau ? » ?",
     "options": [
      "か (ka)",
      "ね (ne)",
      "よ (yo)"
     ],
     "answer": 0,
     "explain": "です (desu) + か (ka) = question, comme une intonation montante. ね (ne) cherche l'accord (« hein ? ») et よ (yo) affirme (« je te le dis »).",
     "words": [
      {
       "w": "か",
       "r": "ka",
       "f": "(fin de phrase) marque la question",
       "t": "Oui, non, politesse"
      },
      {
       "w": "ね",
       "r": "ne",
       "f": "hein ? n'est-ce pas ?",
       "t": "Oui, non, politesse"
      },
      {
       "w": "よ",
       "r": "yo",
       "f": "je te le dis (affirme)",
       "t": "Oui, non, politesse"
      },
      {
       "w": "なに",
       "r": "nani",
       "f": "quoi ?",
       "t": "Oui, non, politesse"
      },
      {
       "w": "ほんとう",
       "r": "hontō",
       "f": "vrai, vraiment",
       "t": "Oui, non, politesse"
      }
     ]
    },
    {
     "id": "jp103c",
     "lv": 3,
     "title": "Faire répéter",
     "speak": true,
     "base": "Ta phrase de secours numéro 1 : faire répéter, poliment.",
     "fr": "Pardon, encore une fois s'il vous plaît.",
     "target": "すみませんもう一度お願いします",
     "alts": [
      "すみませんもういちどおねがいします",
      "すみませんもう一度おねがいします"
     ],
     "r": "sumimasen mō ichido onegaishimasu",
     "explain": "もういちど (mō ichido) = encore une fois. おねがいします (onegaishimasu) = s'il vous plaît (pour demander un service).",
     "words": [
      {
       "w": "もういちど",
       "r": "mō ichido",
       "f": "encore une fois",
       "t": "Oui, non, politesse"
      },
      {
       "w": "ゆっくり",
       "r": "yukkuri",
       "f": "lentement",
       "t": "Oui, non, politesse"
      },
      {
       "w": "ちょっと",
       "r": "chotto",
       "f": "un peu, un instant",
       "t": "Oui, non, politesse"
      },
      {
       "w": "ちょっとまってください",
       "r": "chotto matte kudasai",
       "f": "attends un instant, s'il te plaît",
       "t": "Oui, non, politesse"
      }
     ]
    },
    {
     "id": "jp104a",
     "lv": 4,
     "title": "De six à neuf",
     "quiz": true,
     "base": "Tu connais déjà いち (ichi), に (ni), さん (san), よん (yon), ご (go) et じゅう (jū). Il manque ろく (roku), なな (nana), はち (hachi), きゅう (kyū).",
     "ex": "ろく、なな、はち",
     "exr": "roku, nana, hachi",
     "q": "Quels nombres entends-tu ?",
     "options": [
      "6, 7, 8",
      "3, 4, 5",
      "7, 8, 9"
     ],
     "answer": 0,
     "explain": "ろく (roku) 6, なな (nana) 7 (aussi しち (shichi)), はち (hachi) 8. Le 9 se dit きゅう (kyū) (ou く (ku)).",
     "words": [
      {
       "w": "ろく",
       "r": "roku",
       "f": "six",
       "t": "Les nombres"
      },
      {
       "w": "なな",
       "r": "nana",
       "f": "sept",
       "t": "Les nombres"
      },
      {
       "w": "はち",
       "r": "hachi",
       "f": "huit",
       "t": "Les nombres"
      },
      {
       "w": "きゅう",
       "r": "kyū",
       "f": "neuf",
       "t": "Les nombres"
      },
      {
       "w": "しち",
       "r": "shichi",
       "f": "sept (autre lecture)",
       "t": "Les nombres"
      }
     ]
    },
    {
     "id": "jp104b",
     "lv": 4,
     "title": "Construire les grands nombres",
     "quiz": true,
     "base": "Les nombres s'empilent comme des blocs : にじゅう (nijū) = 2 × 10 = 20, にじゅうご (nijūgo) = 25. ひゃく (hyaku) = 100, せん (sen) = 1000.",
     "ex": "さんじゅうよん",
     "exr": "sanjūyon",
     "q": "Quel nombre est-ce ?",
     "options": [
      "34",
      "43",
      "304"
     ],
     "answer": 0,
     "explain": "さん (san) (3) じゅう (jū) (10) よん (yon) (4) = 3 × 10 + 4 = 34. Logique, comme un calcul.",
     "words": [
      {
       "w": "ひゃく",
       "r": "hyaku",
       "f": "cent",
       "t": "Les nombres"
      },
      {
       "w": "せん",
       "r": "sen",
       "f": "mille",
       "t": "Les nombres"
      },
      {
       "w": "にじゅう",
       "r": "nijū",
       "f": "vingt",
       "t": "Les nombres"
      },
      {
       "w": "いくつ",
       "r": "ikutsu",
       "f": "combien (d'objets) ?",
       "t": "Les nombres"
      },
      {
       "w": "はんぶん",
       "r": "hanbun",
       "f": "la moitié",
       "t": "Les nombres"
      }
     ]
    },
    {
     "id": "jp104c",
     "lv": 4,
     "title": "Commander deux choses",
     "speak": true,
     "base": "Pour compter des objets, on utilise une autre série : ひとつ (hitotsu), ふたつ (futatsu), みっつ (mittsu), よっつ (yottsu), いつつ (itsutsu).",
     "fr": "Deux, s'il vous plaît.",
     "target": "二つお願いします",
     "alts": [
      "ふたつおねがいします",
      "2つお願いします",
      "ふたつお願いします"
     ],
     "r": "futatsu onegaishimasu",
     "explain": "ふたつ (futatsu) = deux (objets). Pratique au comptoir : tu montres du doigt et tu dis le nombre.",
     "words": [
      {
       "w": "ひとつ",
       "r": "hitotsu",
       "f": "un (objet)",
       "t": "Les nombres"
      },
      {
       "w": "ふたつ",
       "r": "futatsu",
       "f": "deux (objets)",
       "t": "Les nombres"
      },
      {
       "w": "みっつ",
       "r": "mittsu",
       "f": "trois (objets)",
       "t": "Les nombres"
      },
      {
       "w": "よっつ",
       "r": "yottsu",
       "f": "quatre (objets)",
       "t": "Les nombres"
      },
      {
       "w": "いつつ",
       "r": "itsutsu",
       "f": "cinq (objets)",
       "t": "Les nombres"
      }
     ]
    },
    {
     "id": "jp105a",
     "lv": 5,
     "title": "C'est délicieux",
     "quiz": true,
     "base": "これ (kore) = ceci (près de moi), それ (sore) = cela (près de toi), あれ (are) = ça, là-bas (loin des deux).",
     "ex": "これ、おいしいです！",
     "exr": "Kore, oishii desu!",
     "q": "Que dit João ?",
     "options": [
      "C'est délicieux !",
      "C'est cher !",
      "C'est chaud !"
     ],
     "answer": 0,
     "explain": "おいしい (oishii) = bon, délicieux. Le compliment le plus utile du voyage.",
     "words": [
      {
       "w": "おいしい",
       "r": "oishii",
       "f": "bon, délicieux",
       "t": "Au restaurant"
      },
      {
       "w": "これ",
       "r": "kore",
       "f": "ceci (près de moi)",
       "t": "Au restaurant"
      },
      {
       "w": "それ",
       "r": "sore",
       "f": "cela (près de toi)",
       "t": "Au restaurant"
      },
      {
       "w": "あれ",
       "r": "are",
       "f": "ça, là-bas",
       "t": "Au restaurant"
      },
      {
       "w": "おかいけい",
       "r": "okaikei",
       "f": "l'addition",
       "t": "Au restaurant"
      }
     ]
    },
    {
     "id": "jp105b",
     "lv": 5,
     "title": "を ください (o kudasai)",
     "quiz": true,
     "base": "Pour commander : la chose + を (o) + ください (kudasai). を (o) se lit o et marque l'objet.",
     "ex": "これ ___ ください。",
     "exr": "Kore ___ kudasai.",
     "q": "« Je prends ceci, s'il vous plaît. » Quelle particule ?",
     "options": [
      "を (o)",
      "は (wa)",
      "の (no)"
     ],
     "answer": 0,
     "explain": "これをください (kore o kudasai). を (lu o) désigne ce que tu veux. Au resto, tu peux aussi dire これをおねがいします (kore oonegaishimasu).",
     "words": [
      {
       "w": "ください",
       "r": "kudasai",
       "f": "donnez-moi, s'il vous plaît",
       "t": "Au restaurant"
      },
      {
       "w": "を",
       "r": "o",
       "f": "(particule) marque l'objet",
       "t": "Au restaurant"
      },
      {
       "w": "おすすめ",
       "r": "osusume",
       "f": "ce que vous recommandez",
       "t": "Au restaurant"
      },
      {
       "w": "みせ",
       "r": "mise",
       "f": "magasin, restaurant",
       "t": "Au restaurant"
      },
      {
       "w": "おはし",
       "r": "ohashi",
       "f": "baguettes",
       "t": "Au restaurant"
      }
     ]
    },
    {
     "id": "jp105c",
     "lv": 5,
     "title": "Demander l'addition",
     "speak": true,
     "base": "Au Japon, on ne laisse pas de pourboire. On demande l'addition, puis on paie souvent à la caisse.",
     "fr": "L'addition, s'il vous plaît.",
     "target": "お会計お願いします",
     "alts": [
      "おかいけいおねがいします",
      "お会計おねがいします"
     ],
     "r": "okaikei onegaishimasu",
     "explain": "おかいけい (okaikei) = l'addition. Tu peux aussi croiser les index en X : tout le monde comprend.",
     "words": [
      {
       "w": "すし",
       "r": "sushi",
       "f": "sushi",
       "t": "Au restaurant"
      },
      {
       "w": "うどん",
       "r": "udon",
       "f": "nouilles épaisses de blé",
       "t": "Au restaurant"
      },
      {
       "w": "そば",
       "r": "soba",
       "f": "nouilles de sarrasin",
       "t": "Au restaurant"
      },
      {
       "w": "てんぷら",
       "r": "tenpura",
       "f": "beignets japonais",
       "t": "Au restaurant"
      },
      {
       "w": "やきとり",
       "r": "yakitori",
       "f": "brochettes de poulet grillé",
       "t": "Au restaurant"
      }
     ]
    },
    {
     "id": "jp106a",
     "lv": 6,
     "title": "Les consignes du sensei",
     "quiz": true,
     "base": "Au dojo, les consignes finissent souvent par ください (kudasai) : « fais ceci, s'il te plaît ».",
     "ex": "みてください。",
     "exr": "Mite kudasai.",
     "q": "Que te demande le sensei ?",
     "options": [
      "Regarde, s'il te plaît.",
      "Assieds-toi, s'il te plaît.",
      "Attends, s'il te plaît."
     ],
     "answer": 0,
     "explain": "みて (mite) vient de みます (mimasu) (voir). La forme en て (te) + ください (kudasai) = demande polie. La règle arrive au niveau 3.",
     "words": [
      {
       "w": "みてください",
       "r": "mite kudasai",
       "f": "regarde, s'il te plaît",
       "t": "Au dojo"
      },
      {
       "w": "すわってください",
       "r": "suwatte kudasai",
       "f": "assieds-toi, s'il te plaît",
       "t": "Au dojo"
      },
      {
       "w": "たってください",
       "r": "tatte kudasai",
       "f": "lève-toi, s'il te plaît",
       "t": "Au dojo"
      },
      {
       "w": "はやい",
       "r": "hayai",
       "f": "rapide, tôt",
       "t": "Au dojo"
      },
      {
       "w": "おそい",
       "r": "osoi",
       "f": "lent, tard",
       "t": "Au dojo"
      }
     ]
    },
    {
     "id": "jp106b",
     "lv": 6,
     "title": "Le の (no) de possession",
     "quiz": true,
     "base": "の (no) relie deux noms : A の (no) B = le B de A. L'ordre est l'inverse du français : le possesseur d'abord.",
     "ex": "せんせい ___ わざです。",
     "exr": "Sensei ___ waza desu.",
     "q": "« C'est la technique du sensei. » Quelle particule ?",
     "options": [
      "の (no)",
      "は (wa)",
      "を (o)"
     ],
     "answer": 0,
     "explain": "せんせいのわざ (senseinowaza) = la technique du sensei. わたしの (watashi no) = mon, à moi.",
     "words": [
      {
       "w": "わざ",
       "r": "waza",
       "f": "technique",
       "t": "Au dojo"
      },
      {
       "w": "どうぎ",
       "r": "dōgi",
       "f": "tenue d'entraînement",
       "t": "Au dojo"
      },
      {
       "w": "あいて",
       "r": "aite",
       "f": "partenaire",
       "t": "Au dojo"
      },
      {
       "w": "うけみ",
       "r": "ukemi",
       "f": "chute (brise-chute)",
       "t": "Au dojo"
      },
      {
       "w": "はかま",
       "r": "hakama",
       "f": "hakama (large pantalon plissé)",
       "t": "Au dojo"
      }
     ]
    },
    {
     "id": "jp106c",
     "lv": 6,
     "title": "Arriver en retard",
     "speak": true,
     "base": "On s'excuse avant même de saluer. Une phrase toute faite à garder en poche.",
     "fr": "Désolé d'être en retard.",
     "target": "遅れてすみません",
     "alts": [
      "おくれてすみません"
     ],
     "r": "okurete sumimasen",
     "explain": "おくれて (okurete) = en étant en retard, すみません (sumimasen) = pardon. Puis tu t'inclines et tu attends le signe du sensei.",
     "words": [
      {
       "w": "おくれてすみません",
       "r": "okurete sumimasen",
       "f": "désolé d'être en retard",
       "t": "Au dojo"
      },
      {
       "w": "もくそう",
       "r": "mokusō",
       "f": "méditation (yeux fermés)",
       "t": "Au dojo"
      },
      {
       "w": "わかりました",
       "r": "wakarimashita",
       "f": "compris, d'accord",
       "t": "Au dojo"
      },
      {
       "w": "まえ",
       "r": "mae",
       "f": "devant, avant",
       "t": "Au dojo"
      },
      {
       "w": "ひざ",
       "r": "hiza",
       "f": "genou",
       "t": "Au dojo"
      }
     ]
    },
    {
     "id": "jp107a",
     "lv": 7,
     "title": "Ici, là, là-bas",
     "quiz": true,
     "base": "ここ (koko) = ici (près de moi), そこ (soko) = là (près de toi), あそこ (asoko) = là-bas (loin des deux). Même logique que これ (kore), それ (sore), あれ (are).",
     "ex": "トイレは あそこです。",
     "exr": "Toire wa asoko desu.",
     "q": "Où sont les toilettes ?",
     "options": [
      "Là-bas, loin de nous deux",
      "Ici, près de moi",
      "Là, près de toi"
     ],
     "answer": 0,
     "explain": "あそこ (asoko) = là-bas. Et どこ (doko) = où ? : トイレはどこですか (toirehadoko desu ka).",
     "words": [
      {
       "w": "ここ",
       "r": "koko",
       "f": "ici",
       "t": "Trouver son chemin"
      },
      {
       "w": "そこ",
       "r": "soko",
       "f": "là (près de toi)",
       "t": "Trouver son chemin"
      },
      {
       "w": "あそこ",
       "r": "asoko",
       "f": "là-bas",
       "t": "Trouver son chemin"
      },
      {
       "w": "どこ",
       "r": "doko",
       "f": "où ?",
       "t": "Trouver son chemin"
      },
      {
       "w": "こちら",
       "r": "kochira",
       "f": "par ici (poli), ce côté-ci",
       "t": "Trouver son chemin"
      }
     ]
    },
    {
     "id": "jp107b",
     "lv": 7,
     "title": "Les mots questions",
     "quiz": true,
     "base": "どこ (doko) = où, なに (nani) = quoi, だれ (dare) = qui. La phrase garde son ordre : sujet は (wa) + mot question + ですか (desu ka).",
     "ex": "えきは ___ ですか。",
     "exr": "Eki wa ___ desu ka.",
     "q": "« Où est la gare ? » Que mets-tu ?",
     "options": [
      "どこ (doko)",
      "なに (nani)",
      "だれ (dare)"
     ],
     "answer": 0,
     "explain": "えきはどこですか (ekihadoko desu ka) = où est la gare ? Pas d'inversion comme en français.",
     "words": [
      {
       "w": "だれ",
       "r": "dare",
       "f": "qui ?",
       "t": "Trouver son chemin"
      },
      {
       "w": "みぎ",
       "r": "migi",
       "f": "droite",
       "t": "Trouver son chemin"
      },
      {
       "w": "ひだり",
       "r": "hidari",
       "f": "gauche",
       "t": "Trouver son chemin"
      },
      {
       "w": "まっすぐ",
       "r": "massugu",
       "f": "tout droit",
       "t": "Trouver son chemin"
      }
     ]
    },
    {
     "id": "jp107c",
     "lv": 7,
     "title": "Demander la gare",
     "speak": true,
     "base": "すみません (sumimasen) sert à attirer l'attention avant de poser ta question.",
     "fr": "Excusez-moi, où est la gare ?",
     "target": "すみません駅はどこですか",
     "alts": [
      "すみませんえきはどこですか",
      "すみません駅はどこ"
     ],
     "r": "sumimasen eki wa doko desu ka",
     "explain": "えき (eki) = gare. Si tu ne comprends pas la réponse, montre ton plan : ちず (chizu).",
     "words": [
      {
       "w": "ちかい",
       "r": "chikai",
       "f": "proche",
       "t": "Trouver son chemin"
      },
      {
       "w": "とおい",
       "r": "tōi",
       "f": "loin",
       "t": "Trouver son chemin"
      },
      {
       "w": "ちず",
       "r": "chizu",
       "f": "carte, plan",
       "t": "Trouver son chemin"
      },
      {
       "w": "こうばん",
       "r": "kōban",
       "f": "poste de police de quartier",
       "t": "Trouver son chemin"
      },
      {
       "w": "でぐち",
       "r": "deguchi",
       "f": "sortie",
       "t": "Trouver son chemin"
      },
      {
       "w": "いりぐち",
       "r": "iriguchi",
       "f": "entrée",
       "t": "Trouver son chemin"
      }
     ]
    },
    {
     "id": "jp108a",
     "lv": 8,
     "title": "Quelle heure est-il ?",
     "quiz": true,
     "base": "なん (nan) = quoi (devant certains mots), じ (ji) = heure. なんじ (nanji) = quelle heure.",
     "ex": "いま、なんじですか。",
     "exr": "Ima, nanji desu ka.",
     "q": "Que demande-t-on ?",
     "options": [
      "Quelle heure est-il ?",
      "Combien ça coûte ?",
      "Où est-ce ?"
     ],
     "answer": 0,
     "explain": "いま (ima) = maintenant. いまなんじですか (ima nanji desu ka) = quelle heure est-il maintenant ?",
     "words": [
      {
       "w": "いま",
       "r": "ima",
       "f": "maintenant",
       "t": "L'heure"
      },
      {
       "w": "なんじ",
       "r": "nanji",
       "f": "quelle heure ?",
       "t": "L'heure"
      },
      {
       "w": "じ",
       "r": "ji",
       "f": "heure (après un nombre)",
       "t": "L'heure"
      },
      {
       "w": "はん",
       "r": "han",
       "f": "et demie",
       "t": "L'heure"
      },
      {
       "w": "ふん",
       "r": "fun",
       "f": "minute (ex. ごふん)",
       "t": "L'heure"
      }
     ]
    },
    {
     "id": "jp108b",
     "lv": 8,
     "title": "Les heures pièges",
     "quiz": true,
     "base": "Trois heures ne suivent pas les nombres : 4 h = よじ (yoji), 7 h = しちじ (shichiji), 9 h = くじ (kuji).",
     "ex": "いま、___ です。",
     "exr": "Ima, ___ desu.",
     "q": "Il est 9 h. Que mets-tu ?",
     "options": [
      "くじ (kuji)",
      "きゅうじ (kyūji)",
      "よじ (yoji)"
     ],
     "answer": 0,
     "explain": "9 h se dit くじ (kuji), jamais きゅうじ (kyūji). よじ (yoji) = 4 h, しちじ (shichiji) = 7 h.",
     "words": [
      {
       "w": "くじ",
       "r": "kuji",
       "f": "neuf heures",
       "t": "L'heure"
      },
      {
       "w": "よじ",
       "r": "yoji",
       "f": "quatre heures",
       "t": "L'heure"
      },
      {
       "w": "しちじ",
       "r": "shichiji",
       "f": "sept heures",
       "t": "L'heure"
      },
      {
       "w": "ごぜん",
       "r": "gozen",
       "f": "le matin (a.m.)",
       "t": "L'heure"
      },
      {
       "w": "ごご",
       "r": "gogo",
       "f": "l'après-midi (p.m.)",
       "t": "L'heure"
      }
     ]
    },
    {
     "id": "jp108c",
     "lv": 8,
     "title": "Dire l'heure",
     "speak": true,
     "base": "はん (han) après l'heure = et demie.",
     "fr": "Il est trois heures et demie.",
     "target": "三時半です",
     "alts": [
      "さんじはんです",
      "3時半です",
      "3時30分です"
     ],
     "r": "sanji han desu",
     "explain": "さんじはんです (sanjihan desu). Pour « vers 15 h 30 » : さんじはんごろ (sanjihangoro).",
     "words": [
      {
       "w": "ちょうど",
       "r": "chōdo",
       "f": "pile, exactement",
       "t": "L'heure"
      },
      {
       "w": "ごろ",
       "r": "goro",
       "f": "vers (une heure)",
       "t": "L'heure"
      },
      {
       "w": "あさ",
       "r": "asa",
       "f": "matin",
       "t": "L'heure"
      },
      {
       "w": "よる",
       "r": "yoru",
       "f": "soir, nuit",
       "t": "L'heure"
      },
      {
       "w": "ひる",
       "r": "hiru",
       "f": "midi, journée",
       "t": "L'heure"
      }
     ]
    },
    {
     "id": "jp109a",
     "lv": 9,
     "title": "Tous les jours",
     "quiz": true,
     "base": "Les mots de temps se placent en début de phrase, sans particule.",
     "ex": "まいにち けいこです。",
     "exr": "Mainichi keiko desu.",
     "q": "Que veut dire cette phrase ?",
     "options": [
      "Il y a entraînement tous les jours.",
      "Il n'y a pas d'entraînement aujourd'hui.",
      "L'entraînement est demain."
     ],
     "answer": 0,
     "explain": "まいにち (mainichi) = tous les jours. けいこ (keiko) = l'entraînement (稽古 (keiko)).",
     "words": [
      {
       "w": "まいにち",
       "r": "mainichi",
       "f": "tous les jours",
       "t": "Les jours"
      },
      {
       "w": "きのう",
       "r": "kinō",
       "f": "hier",
       "t": "Les jours"
      },
      {
       "w": "あさって",
       "r": "asatte",
       "f": "après-demain",
       "t": "Les jours"
      },
      {
       "w": "おととい",
       "r": "ototoi",
       "f": "avant-hier",
       "t": "Les jours"
      },
      {
       "w": "こんばん",
       "r": "konban",
       "f": "ce soir",
       "t": "Les jours"
      }
     ]
    },
    {
     "id": "jp109b",
     "lv": 9,
     "title": "も (mo) = aussi",
     "quiz": true,
     "base": "も (mo) remplace は (wa) pour dire « aussi ». On ne dit jamais はも (hamo).",
     "ex": "あした ___ けいこです。",
     "exr": "Ashita ___ keiko desu.",
     "q": "« Demain aussi, il y a entraînement. » Quelle particule ?",
     "options": [
      "も (mo)",
      "は (wa)",
      "の (no)"
     ],
     "answer": 0,
     "explain": "あしたもけいこです (ashitamokeiko desu). わたしも (watashi mo) = moi aussi.",
     "words": [
      {
       "w": "も",
       "r": "mo",
       "f": "aussi (particule)",
       "t": "Les jours"
      },
      {
       "w": "やすみ",
       "r": "yasumi",
       "f": "congé, jour de repos",
       "t": "Les jours"
      },
      {
       "w": "しゅうまつ",
       "r": "shūmatsu",
       "f": "week-end",
       "t": "Les jours"
      },
      {
       "w": "らいしゅう",
       "r": "raishū",
       "f": "la semaine prochaine",
       "t": "Les jours"
      },
      {
       "w": "こんしゅう",
       "r": "konshū",
       "f": "cette semaine",
       "t": "Les jours"
      }
     ]
    },
    {
     "id": "jp109c",
     "lv": 9,
     "title": "Jour de congé",
     "speak": true,
     "base": "Phrase en は (wa) : le thème (demain), puis ce qu'on en dit.",
     "fr": "Demain, c'est un jour de congé.",
     "target": "明日は休みです",
     "alts": [
      "あしたはやすみです",
      "明日はやすみです"
     ],
     "r": "ashita wa yasumi desu",
     "explain": "あしたはやすみです (ashitahayasumi desu). Pratique pour refuser une réunion ou annoncer un week-end au dojo.",
     "words": [
      {
       "w": "ひま",
       "r": "hima",
       "f": "libre, disponible",
       "t": "Les jours"
      },
      {
       "w": "いそがしい",
       "r": "isogashii",
       "f": "occupé",
       "t": "Les jours"
      },
      {
       "w": "あとで",
       "r": "ato de",
       "f": "plus tard",
       "t": "Les jours"
      },
      {
       "w": "いつ",
       "r": "itsu",
       "f": "quand ?",
       "t": "Les jours"
      }
     ]
    },
    {
     "id": "jp110a",
     "lv": 10,
     "title": "À l'aide !",
     "quiz": true,
     "base": "Quelques mots qui peuvent tout changer en voyage.",
     "ex": "たすけて！",
     "exr": "Tasukete!",
     "q": "Que crie cette personne ?",
     "options": [
      "À l'aide !",
      "Attention !",
      "Arrête !"
     ],
     "answer": 0,
     "explain": "たすけて (tasukete) = aide-moi. あぶない (abunai) = attention, danger. いたい (itai) = j'ai mal.",
     "words": [
      {
       "w": "たすけて",
       "r": "tasukete",
       "f": "à l'aide !",
       "t": "Survie et urgences"
      },
      {
       "w": "あぶない",
       "r": "abunai",
       "f": "attention, dangereux",
       "t": "Survie et urgences"
      },
      {
       "w": "いたい",
       "r": "itai",
       "f": "j'ai mal, ça fait mal",
       "t": "Survie et urgences"
      },
      {
       "w": "びょういん",
       "r": "byōin",
       "f": "hôpital",
       "t": "Survie et urgences"
      },
      {
       "w": "くすり",
       "r": "kusuri",
       "f": "médicament",
       "t": "Survie et urgences"
      }
     ]
    },
    {
     "id": "jp110b",
     "lv": 10,
     "title": "Dire « ce n'est pas »",
     "quiz": true,
     "base": "La négation de です (desu) : じゃありません (ja arimasen) (oral) ou ではありません (dewa arimasen) (plus soigné).",
     "ex": "わたしは がくせい ___。",
     "exr": "Watashi wa gakusei ___.",
     "q": "« Je ne suis pas étudiant. » Que mets-tu ?",
     "options": [
      "じゃありません (ja arimasen)",
      "です (desu)",
      "ですか (desu ka)"
     ],
     "answer": 0,
     "explain": "がくせいじゃありません (gakusei ja arimasen) = je ne suis pas étudiant. Tu entendras aussi じゃないです (janai desu), plus relâché.",
     "words": [
      {
       "w": "じゃありません",
       "r": "ja arimasen",
       "f": "ce n'est pas (négation de です)",
       "t": "Survie et urgences"
      },
      {
       "w": "ではありません",
       "r": "dewa arimasen",
       "f": "ce n'est pas (soigné)",
       "t": "Survie et urgences"
      },
      {
       "w": "えいご",
       "r": "eigo",
       "f": "l'anglais (langue)",
       "t": "Survie et urgences"
      },
      {
       "w": "ひと",
       "r": "hito",
       "f": "personne, quelqu'un",
       "t": "Survie et urgences"
      },
      {
       "w": "おとこのひと",
       "r": "otoko no hito",
       "f": "homme",
       "t": "Survie et urgences"
      },
      {
       "w": "おんなのひと",
       "r": "onna no hito",
       "f": "femme",
       "t": "Survie et urgences"
      }
     ]
    },
    {
     "id": "jp110c",
     "lv": 10,
     "title": "Parlez-vous anglais ?",
     "speak": true,
     "base": "Phrase toute faite : はなせます (hanasemasu) = pouvoir parler. Tu la comprendras en détail plus tard.",
     "fr": "Vous parlez anglais ?",
     "target": "英語を話せますか",
     "alts": [
      "えいごをはなせますか",
      "英語話せますか",
      "英語をはなせますか"
     ],
     "r": "eigo o hanasemasu ka",
     "explain": "えいごをはなせますか (eigo o hanasemasu ka). Réponse fréquente : すこし (sukoshi) (un peu) avec un sourire gêné.",
     "words": [
      {
       "w": "はなせますか",
       "r": "hanasemasu ka",
       "f": "tu sais parler ... ?",
       "t": "Survie et urgences"
      },
      {
       "w": "すこし",
       "r": "sukoshi",
       "f": "un peu",
       "t": "Survie et urgences"
      },
      {
       "w": "ぜんぜん",
       "r": "zenzen",
       "f": "pas du tout (avec une négation)",
       "t": "Survie et urgences"
      },
      {
       "w": "たいしかん",
       "r": "taishikan",
       "f": "ambassade",
       "t": "Survie et urgences"
      },
      {
       "w": "つうやく",
       "r": "tsūyaku",
       "f": "interprète",
       "t": "Survie et urgences"
      }
     ]
    }
   ],
   "exam": {
    "kind": "quiz",
    "pass": 12,
    "items": [
     {
      "ex": "おはようございます。",
      "exr": "Ohayō gozaimasu.",
      "q": "À quel moment entends-tu cette phrase ?",
      "options": [
       "Le matin",
       "Le soir",
       "En partant dormir"
      ],
      "answer": 0
     },
     {
      "ex": "ただいま！",
      "exr": "Tadaima!",
      "q": "Qui dit ただいま (tadaima) ?",
      "options": [
       "Celui qui rentre à la maison",
       "Celui qui part au travail",
       "Celui qui commande au resto"
      ],
      "answer": 0
     },
     {
      "ex": "わたしは かいしゃいんです。",
      "exr": "Watashi wa kaishain desu.",
      "q": "Que veut dire cette phrase ?",
      "options": [
       "Je suis employé de bureau.",
       "Je suis étudiant.",
       "Je ne suis pas employé."
      ],
      "answer": 0
     },
     {
      "ex": "がくせいですか。",
      "exr": "Gakusei desu ka.",
      "q": "Que demande-t-on ?",
      "options": [
       "Tu es étudiant ?",
       "Je suis étudiant.",
       "Où sont les étudiants ?"
      ],
      "answer": 0
     },
     {
      "ex": "はちじゅうろく",
      "exr": "hachijūroku",
      "q": "Quel nombre est-ce ?",
      "options": [
       "86",
       "68",
       "806"
      ],
      "answer": 0
     },
     {
      "ex": "みっつ ください。",
      "exr": "Mittsu kudasai.",
      "q": "Combien d'objets demande-t-on ?",
      "options": [
       "Trois",
       "Deux",
       "Six"
      ],
      "answer": 0
     },
     {
      "ex": "それ ___ ください。",
      "exr": "Sore ___ kudasai.",
      "q": "« Je prends ça (près de toi). » Quelle particule ?",
      "options": [
       "を (o)",
       "も (mo)",
       "の (no)"
      ],
      "answer": 0
     },
     {
      "ex": "あいての どうぎです。",
      "exr": "Aite no dōgi desu.",
      "q": "Que veut dire cette phrase ?",
      "options": [
       "C'est la tenue du partenaire.",
       "Le partenaire est en tenue.",
       "C'est ma tenue."
      ],
      "answer": 0
     },
     {
      "ex": "トイレは ___ ですか。",
      "exr": "Toire wa ___ desu ka.",
      "q": "« Où sont les toilettes ? » Que mets-tu ?",
      "options": [
       "どこ (doko)",
       "だれ (dare)",
       "いつ (itsu)"
      ],
      "answer": 0
     },
     {
      "ex": "みぎです。まっすぐじゃありません。",
      "exr": "Migi desu. Massugu ja arimasen.",
      "q": "Où faut-il aller ?",
      "options": [
       "À droite",
       "Tout droit",
       "À gauche"
      ],
      "answer": 0
     },
     {
      "ex": "いま、よじはんです。",
      "exr": "Ima, yoji han desu.",
      "q": "Quelle heure est-il ?",
      "options": [
       "4 h 30",
       "4 h",
       "9 h 30"
      ],
      "answer": 0
     },
     {
      "ex": "わたしも ひまです。",
      "exr": "Watashi mo hima desu.",
      "q": "Que veut dire cette phrase ?",
      "options": [
       "Moi aussi, je suis libre.",
       "Moi, je suis occupé.",
       "Je ne suis pas libre."
      ],
      "answer": 0
     },
     {
      "ex": "A：コーヒーですか。B：いいえ、おちゃです。",
      "exr": "A: Kōhī desu ka. B: Iie, ocha desu.",
      "q": "Que boit B ?",
      "options": [
       "Du thé",
       "Du café",
       "De l'eau"
      ],
      "answer": 0
     },
     {
      "ex": "あさって、やすみです。",
      "exr": "Asatte, yasumi desu.",
      "q": "Quand est le congé ?",
      "options": [
       "Après-demain",
       "Avant-hier",
       "Ce soir"
      ],
      "answer": 0
     },
     {
      "ex": "いたい！びょういんは どこですか。",
      "exr": "Itai! Byōin wa doko desu ka.",
      "q": "Que cherche cette personne ?",
      "options": [
       "L'hôpital, elle a mal",
       "Le médicament le moins cher",
       "Le poste de police"
      ],
      "answer": 0
     }
    ]
   },
   "drill": [
    {
     "ex": "いってきます！",
     "exr": "Ittekimasu!",
     "q": "Quand dit-on いってきます (ittekimasu) ?",
     "options": [
      "En quittant la maison",
      "En rentrant à la maison",
      "En s'asseyant à table"
     ],
     "answer": 0,
     "explain": "いってきます (ittekimasu) = j'y vais (et je reviens). Celui qui reste répond いってらっしゃい (itterasshai). En rentrant, on dit ただいま (tadaima)."
    },
    {
     "ex": "おかえりなさい。",
     "exr": "Okaerinasai.",
     "q": "À qui dit-on おかえりなさい (okaerinasai) ?",
     "options": [
      "À quelqu'un qui rentre",
      "À quelqu'un qui part",
      "À un inconnu dans la rue"
     ],
     "answer": 0,
     "explain": "おかえりなさい (okaerinasai) = bon retour. C'est la réponse à ただいま (tadaima) (me voilà)."
    },
    {
     "ex": "いま、しちじ ちょうどです。",
     "exr": "Ima, shichiji chōdo desu.",
     "q": "Quelle heure est-il ?",
     "options": [
      "7 h pile",
      "4 h pile",
      "7 h 30"
     ],
     "answer": 0,
     "explain": "しちじ (shichiji) = 7 h (heure piège, pas なな (nana)). ちょうど (chōdo) = pile. 4 h se dit よじ (yoji), et 7 h 30 serait しちじはん (shichijihan)."
    },
    {
     "ex": "くじはん ごろです。",
     "exr": "Kujihan goro desu.",
     "q": "C'est quand ?",
     "options": [
      "Vers 9 h 30",
      "Vers 4 h 30",
      "À 9 h pile"
     ],
     "answer": 0,
     "explain": "くじ (kuji) = 9 h (pas きゅうじ (kyūji)), はん (han) = et demie, ごろ (goro) = vers. Pile se dirait ちょうど (chōdo)."
    },
    {
     "ex": "よんじゅうなな",
     "exr": "yonjūnana",
     "q": "Quel nombre est-ce ?",
     "options": [
      "47",
      "74",
      "407"
     ],
     "answer": 0,
     "explain": "よんじゅう (yonjū) = 4 × 10 = 40, puis なな (nana) = 7 : 47. Pour 74, l'ordre serait ななじゅうよん (nanajūyon)."
    },
    {
     "ex": "うどんを よっつ ください。",
     "exr": "Udon o yottsu kudasai.",
     "q": "Que commande-t-on ?",
     "options": [
      "Quatre bols d'udon",
      "Huit bols d'udon",
      "Quatre bols de soba"
     ],
     "answer": 0,
     "explain": "よっつ (yottsu) = quatre objets (compteur ひとつ (hitotsu), ふたつ (futatsu), みっつ (mittsu), よっつ (yottsu)). うどん (udon) = nouilles épaisses de blé, そば (soba) = sarrasin."
    },
    {
     "ex": "あれは だれの はかまですか。",
     "exr": "Are wa dare no hakama desu ka.",
     "q": "Que demande-t-on ?",
     "options": [
      "À qui est ce hakama, là-bas ?",
      "Où est mon hakama ?",
      "C'est ton hakama ?"
     ],
     "answer": 0,
     "explain": "あれ (are) = ça, là-bas. だれの (dare no) = de qui. A の (no) B = le B de A, donc だれの はかま (dare nohakama) = le hakama de qui."
    },
    {
     "ex": "らいしゅう ___ いそがしいです。",
     "exr": "Raishū ___ isogashii desu.",
     "q": "« La semaine prochaine aussi, je suis occupé. » Quelle particule ?",
     "options": [
      "も (mo)",
      "を (o)",
      "の (no)"
     ],
     "answer": 0,
     "explain": "も (mo) = aussi, il prend la place de は (wa). を (o) marque l'objet d'une action, の (no) relie deux noms."
    },
    {
     "ex": "わたしは がくせいじゃありません。",
     "exr": "Watashi wa gakusei ja arimasen.",
     "q": "Que veut dire cette phrase ?",
     "options": [
      "Je ne suis pas étudiant.",
      "Je suis étudiant.",
      "Tu es étudiant ?"
     ],
     "answer": 0,
     "explain": "じゃありません (ja arimasen) = négation de です (desu). Une question finirait par ですか (desu ka)."
    },
    {
     "ex": "でぐちは あそこです。",
     "exr": "Deguchi wa asoko desu.",
     "q": "Où est la sortie ?",
     "options": [
      "Là-bas, loin de nous deux",
      "Ici, près de moi",
      "Là, près de toi"
     ],
     "answer": 0,
     "explain": "あそこ (asoko) = là-bas, loin des deux. ここ (koko) = ici (près de moi), そこ (soko) = là (près de toi). でぐち (deguchi) = sortie, いりぐち (iriguchi) = entrée."
    },
    {
     "ex": "すわってください。もくそう。",
     "exr": "Suwatte kudasai. Mokusō.",
     "q": "Que demande le sensei ?",
     "options": [
      "De s'asseoir pour méditer",
      "De se lever pour saluer",
      "De regarder la technique"
     ],
     "answer": 0,
     "explain": "すわってください (suwatte kudasai) = assieds-toi. もくそう (mokusō) = méditation, yeux fermés. Se lever serait たってください (tatte kudasai), regarder みてください (mite kudasai)."
    },
    {
     "ex": "ゆっくり おねがいします。もういちど。",
     "exr": "Yukkuri onegaishimasu. Mō ichido.",
     "q": "Que demande cette personne ?",
     "options": [
      "De répéter plus lentement",
      "De parler plus vite",
      "D'attendre un instant"
     ],
     "answer": 0,
     "explain": "ゆっくり (yukkuri) = lentement, もういちど (mō ichido) = encore une fois. Attendre un instant serait ちょっとまってください (chotto matte kudasai)."
    },
    {
     "ex": "A：はじめまして。B：こちらこそ。",
     "exr": "A: Hajimemashite. B: Kochira koso.",
     "q": "Que répond B ?",
     "options": [
      "Moi de même",
      "Ça fait longtemps",
      "Porte-toi bien"
     ],
     "answer": 0,
     "explain": "こちらこそ (kochira koso) = moi de même, c'est moi qui suis ravi. Ça fait longtemps = おひさしぶりです (ohisashiburi desu), porte-toi bien = おげんきで (ogenki de)."
    },
    {
     "ex": "ちがいます。みぎじゃありません、ひだりです。",
     "exr": "Chigaimasu. Migi ja arimasen, hidari desu.",
     "q": "Où faut-il aller ?",
     "options": [
      "À gauche",
      "À droite",
      "Tout droit"
     ],
     "answer": 0,
     "explain": "ちがいます (chigaimasu) = non, ce n'est pas ça. みぎじゃありません (migi ja arimasen) = pas à droite. ひだり (hidari) = gauche, まっすぐ (massugu) = tout droit."
    },
    {
     "ex": "これ、おいしいですね。",
     "exr": "Kore, oishii desu ne.",
     "q": "Que dit-on ?",
     "options": [
      "C'est bon, hein ?",
      "C'est quoi, ça ?",
      "C'est loin, hein ?"
     ],
     "answer": 0,
     "explain": "おいしい (oishii) = bon, délicieux. ね (ne) en fin de phrase = hein ? C'est quoi se dirait なんですか (nan desu ka), loin = とおい (tōi)."
    }
   ]
  },
  {
   "n": 2,
   "key": "vjp2",
   "name": "Survie",
   "verb": "Lire les katakana et se débrouiller en voyage",
   "kanji": "旅",
   "color": "--accent",
   "levels": [
    "Pays et langues",
    "Boissons et café",
    "En ville",
    "Prendre le train",
    "Les verbes en -masu",
    "Manga et impression 3D",
    "Au bureau",
    "Décrire avec les adjectifs",
    "Faire des courses",
    "Inviter et proposer"
   ],
   "intro": "Tu lis les katakana, tu conjugues les verbes en -masu (présent, négatif, passé) et tu décris avec les adjectifs. Tu commandes, tu prends le train, tu invites un collègue. Examen : 15 questions inédites, 12 pour passer.",
   "lessons": [
    {
     "id": "jp201a",
     "lv": 1,
     "title": "Les katakana",
     "quiz": true,
     "base": "Les katakana écrivent les mots étrangers et les noms. Mêmes sons que les hiragana, traits plus anguleux. ー () allonge la voyelle.",
     "ex": "ベルギー",
     "exr": "Berugī",
     "q": "Quel pays est-ce ?",
     "options": [
      "La Belgique",
      "La Bulgarie",
      "La Bolivie"
     ],
     "answer": 0,
     "explain": "ベ・ル・ギ・ー = be・ru・gī. Le japonais n'a ni l ni consonnes collées : il remplace le l par r et ajoute des voyelles.",
     "words": [
      {
       "w": "ベルギー",
       "r": "Berugī",
       "f": "Belgique",
       "t": "Pays et langues"
      },
      {
       "w": "ブリュッセル",
       "r": "Buryusseru",
       "f": "Bruxelles",
       "t": "Pays et langues"
      },
      {
       "w": "フランス",
       "r": "Furansu",
       "f": "France",
       "t": "Pays et langues"
      },
      {
       "w": "オランダ",
       "r": "Oranda",
       "f": "Pays-Bas",
       "t": "Pays et langues"
      },
      {
       "w": "ヨーロッパ",
       "r": "Yōroppa",
       "f": "Europe",
       "t": "Pays et langues"
      }
     ]
    },
    {
     "id": "jp201b",
     "lv": 1,
     "title": "Nationalité et langue",
     "quiz": true,
     "base": "Pays + じん (jin) = la personne (nationalité). Pays + ご (go) = la langue.",
     "ex": "わたしは ベルギー ___ です。",
     "exr": "Watashi wa Berugī ___ desu.",
     "q": "« Je suis belge. » Que mets-tu ?",
     "options": [
      "じん (jin)",
      "ご (go)",
      "の (no)"
     ],
     "answer": 0,
     "explain": "ベルギーじん (berugījin) = un ou une Belge. フランスご (furansugo) = le français (langue). En kanji : 人 (じん) et 語 (go), au niveau 3.",
     "words": [
      {
       "w": "〜じん",
       "r": "jin",
       "f": "(après un pays) personne de ce pays",
       "t": "Pays et langues"
      },
      {
       "w": "〜ご",
       "r": "go",
       "f": "(après un pays) langue de ce pays",
       "t": "Pays et langues"
      },
      {
       "w": "フランスご",
       "r": "Furansugo",
       "f": "le français (langue)",
       "t": "Pays et langues"
      },
      {
       "w": "にほんじん",
       "r": "nihonjin",
       "f": "Japonais (personne)",
       "t": "Pays et langues"
      }
     ]
    },
    {
     "id": "jp201c",
     "lv": 1,
     "title": "Dire d'où tu viens",
     "speak": true,
     "base": "Au Japon, on te demandera souvent d'où tu viens : おくには どちらですか (okuni wadochira desu ka).",
     "fr": "Je suis belge.",
     "target": "ベルギー人です",
     "alts": [
      "ベルギーじんです"
     ],
     "r": "Berugījin desu",
     "explain": "ベルギーじんです (berugījin desu). Si on te parle en anglais, tu peux répondre en japonais : effet garanti.",
     "words": [
      {
       "w": "ドイツ",
       "r": "Doitsu",
       "f": "Allemagne",
       "t": "Pays et langues"
      },
      {
       "w": "イギリス",
       "r": "Igirisu",
       "f": "Royaume-Uni",
       "t": "Pays et langues"
      },
      {
       "w": "アメリカ",
       "r": "Amerika",
       "f": "États-Unis",
       "t": "Pays et langues"
      },
      {
       "w": "ポルトガル",
       "r": "Porutogaru",
       "f": "Portugal",
       "t": "Pays et langues"
      },
      {
       "w": "スペイン",
       "r": "Supein",
       "f": "Espagne",
       "t": "Pays et langues"
      }
     ]
    },
    {
     "id": "jp202a",
     "lv": 2,
     "title": "Chaud ou glacé",
     "quiz": true,
     "base": "Beaucoup de mots de café viennent de l'anglais : ホット (hot), アイス (aisu) (ice).",
     "ex": "ホットコーヒーと アイスティー",
     "exr": "Hotto kōhī to aisu tī",
     "q": "Qu'est-ce qui est commandé ?",
     "options": [
      "Un café chaud et un thé glacé",
      "Un café glacé et un thé chaud",
      "Deux cafés chauds"
     ],
     "answer": 0,
     "explain": "と (to) relie deux noms : « et ». ホットコーヒーとアイスティー (hotto kōhī to aisu tī) = un café chaud et un thé glacé.",
     "words": [
      {
       "w": "コーヒー",
       "r": "kōhī",
       "f": "café",
       "t": "Boissons et café"
      },
      {
       "w": "ホット",
       "r": "hotto",
       "f": "chaud (boisson)",
       "t": "Boissons et café"
      },
      {
       "w": "アイス",
       "r": "aisu",
       "f": "glacé, glace",
       "t": "Boissons et café"
      },
      {
       "w": "と",
       "r": "to",
       "f": "et (entre deux noms)",
       "t": "Boissons et café"
      },
      {
       "w": "ジュース",
       "r": "jūsu",
       "f": "jus",
       "t": "Boissons et café"
      },
      {
       "w": "こうちゃ",
       "r": "kōcha",
       "f": "thé noir",
       "t": "Boissons et café"
      }
     ]
    },
    {
     "id": "jp202b",
     "lv": 2,
     "title": "Choisir : に します (ni shimasu)",
     "quiz": true,
     "base": "Pour annoncer ton choix : X に します (ni shimasu) = je prends X (je me décide pour X).",
     "ex": "わたしは ビール ___ します。",
     "exr": "Watashi wa bīru ___ shimasu.",
     "q": "« Moi, je prends une bière. » Quelle particule ?",
     "options": [
      "に (ni)",
      "を (o)",
      "と (to)"
     ],
     "answer": 0,
     "explain": "ビールにします (bīru ni shimasu) = je prends une bière. Au resto, chacun annonce son choix comme ça.",
     "words": [
      {
       "w": "ビール",
       "r": "bīru",
       "f": "bière",
       "t": "Boissons et café"
      },
      {
       "w": "ワイン",
       "r": "wain",
       "f": "vin",
       "t": "Boissons et café"
      },
      {
       "w": "ミルク",
       "r": "miruku",
       "f": "lait",
       "t": "Boissons et café"
      },
      {
       "w": "〜にします",
       "r": "ni shimasu",
       "f": "je prends ..., je choisis ...",
       "t": "Boissons et café"
      },
      {
       "w": "さとう",
       "r": "satō",
       "f": "sucre",
       "t": "Boissons et café"
      }
     ]
    },
    {
     "id": "jp202c",
     "lv": 2,
     "title": "Commander un café glacé",
     "speak": true,
     "base": "Commande = la chose + を (o) + おねがいします (onegaishimasu).",
     "fr": "Un café glacé, s'il vous plaît.",
     "target": "アイスコーヒーをお願いします",
     "alts": [
      "アイスコーヒーをおねがいします",
      "アイスコーヒーお願いします"
     ],
     "r": "aisu kōhī o onegaishimasu",
     "explain": "アイスコーヒーをおねがいします (aisukōhī oonegaishimasu). On te demandera peut-être : サイズは (saizu wa) ? (quelle taille ?)",
     "words": [
      {
       "w": "カフェ",
       "r": "kafe",
       "f": "café (lieu)",
       "t": "Boissons et café"
      },
      {
       "w": "メニュー",
       "r": "menyū",
       "f": "menu, carte",
       "t": "Boissons et café"
      },
      {
       "w": "テイクアウト",
       "r": "teikuauto",
       "f": "à emporter",
       "t": "Boissons et café"
      },
      {
       "w": "ストロー",
       "r": "sutorō",
       "f": "paille",
       "t": "Boissons et café"
      },
      {
       "w": "ケーキ",
       "r": "kēki",
       "f": "gâteau",
       "t": "Boissons et café"
      }
     ]
    },
    {
     "id": "jp203a",
     "lv": 3,
     "title": "À côté de l'hôtel",
     "quiz": true,
     "base": "A の となり (notonari) = à côté de A. A の まえ (nomae) = devant A.",
     "ex": "コンビニは ホテルの となりです。",
     "exr": "Konbini wa hoteru no tonari desu.",
     "q": "Où est la supérette ?",
     "options": [
      "À côté de l'hôtel",
      "Devant l'hôtel",
      "Loin de l'hôtel"
     ],
     "answer": 0,
     "explain": "となり (tonari) = à côté. La コンビニ (konbini), ouverte 24 h sur 24, sera ta meilleure amie au Japon.",
     "words": [
      {
       "w": "コンビニ",
       "r": "konbini",
       "f": "supérette 24 h sur 24",
       "t": "En ville"
      },
      {
       "w": "ホテル",
       "r": "hoteru",
       "f": "hôtel",
       "t": "En ville"
      },
      {
       "w": "となり",
       "r": "tonari",
       "f": "à côté, voisin",
       "t": "En ville"
      },
      {
       "w": "デパート",
       "r": "depāto",
       "f": "grand magasin",
       "t": "En ville"
      },
      {
       "w": "レストラン",
       "r": "resutoran",
       "f": "restaurant",
       "t": "En ville"
      }
     ]
    },
    {
     "id": "jp203b",
     "lv": 3,
     "title": "Il y a : あります (arimasu)",
     "quiz": true,
     "base": "Pour dire qu'une chose se trouve quelque part : lieu に (ni) + chose が (ga) + あります (arimasu).",
     "ex": "えきの まえに コンビニ ___ あります。",
     "exr": "Eki no mae ni konbini ___ arimasu.",
     "q": "« Il y a une supérette devant la gare. » Quelle particule ?",
     "options": [
      "が (ga)",
      "を (o)",
      "の (no)"
     ],
     "answer": 0,
     "explain": "が (ga) marque ce qui existe, に (ni) marque le lieu. あります (arimasu) = pour les choses ; pour les êtres vivants, on dit います (imasu).",
     "words": [
      {
       "w": "あります",
       "r": "arimasu",
       "f": "il y a (choses, lieux)",
       "t": "En ville"
      },
      {
       "w": "います",
       "r": "imasu",
       "f": "il y a (personnes, animaux)",
       "t": "En ville"
      },
      {
       "w": "が",
       "r": "ga",
       "f": "(particule) marque le sujet",
       "t": "En ville"
      },
      {
       "w": "ぎんこう",
       "r": "ginkō",
       "f": "banque",
       "t": "En ville"
      },
      {
       "w": "ゆうびんきょく",
       "r": "yūbinkyoku",
       "f": "bureau de poste",
       "t": "En ville"
      },
      {
       "w": "くうこう",
       "r": "kūkō",
       "f": "aéroport",
       "t": "En ville"
      }
     ]
    },
    {
     "id": "jp203c",
     "lv": 3,
     "title": "Chercher une supérette",
     "speak": true,
     "base": "この (kono) + nom = ce ... -ci. このちかく (konochikaku) = les environs d'ici.",
     "fr": "Il y a une supérette près d'ici ?",
     "target": "この近くにコンビニはありますか",
     "alts": [
      "このちかくにコンビニはありますか",
      "この近くにコンビニありますか"
     ],
     "r": "kono chikaku ni konbini wa arimasu ka",
     "explain": "このちかくに (konochikaku ni) = près d'ici. Dans une question « est-ce qu'il y a ... ? », は (wa) remplace souvent が (ga).",
     "words": [
      {
       "w": "この",
       "r": "kono",
       "f": "ce ... -ci (devant un nom)",
       "t": "En ville"
      },
      {
       "w": "ちかく",
       "r": "chikaku",
       "f": "les environs, près de",
       "t": "En ville"
      },
      {
       "w": "タクシー",
       "r": "takushī",
       "f": "taxi",
       "t": "En ville"
      },
      {
       "w": "バス",
       "r": "basu",
       "f": "bus",
       "t": "En ville"
      },
      {
       "w": "バスてい",
       "r": "basutei",
       "f": "arrêt de bus",
       "t": "En ville"
      }
     ]
    },
    {
     "id": "jp204a",
     "lv": 4,
     "title": "Prochain arrêt",
     "quiz": true,
     "base": "Dans le train, l'annonce つぎは〜 (tsugi wa) donne le prochain arrêt. Souvent aussi en anglais, mais pas toujours.",
     "ex": "つぎは しぶやです。",
     "exr": "Tsugi wa Shibuya desu.",
     "q": "Qu'annonce le train ?",
     "options": [
      "Le prochain arrêt est Shibuya.",
      "Le train ne s'arrête pas à Shibuya.",
      "Shibuya est le terminus."
     ],
     "answer": 0,
     "explain": "つぎ (tsugi) = le suivant. つぎは しぶや (tsugi washibuya) = prochain arrêt : Shibuya.",
     "words": [
      {
       "w": "つぎ",
       "r": "tsugi",
       "f": "suivant, prochain",
       "t": "Prendre le train"
      },
      {
       "w": "きっぷ",
       "r": "kippu",
       "f": "billet",
       "t": "Prendre le train"
      },
      {
       "w": "ホーム",
       "r": "hōmu",
       "f": "quai",
       "t": "Prendre le train"
      },
      {
       "w": "のりば",
       "r": "noriba",
       "f": "point d'embarquement (quai, arrêt)",
       "t": "Prendre le train"
      },
      {
       "w": "ちかてつ",
       "r": "chikatetsu",
       "f": "métro",
       "t": "Prendre le train"
      }
     ]
    },
    {
     "id": "jp204b",
     "lv": 4,
     "title": "Aller quelque part en train",
     "quiz": true,
     "base": "Destination + へ (lu e) ou に (ni), puis いきます (ikimasu). Moyen de transport + で (de).",
     "ex": "でんしゃ ___ きょうとへ いきます。",
     "exr": "Densha ___ Kyōto e ikimasu.",
     "q": "« Je vais à Kyoto en train. » Quelle particule ?",
     "options": [
      "で (de)",
      "に (ni)",
      "を (o)"
     ],
     "answer": 0,
     "explain": "で (de) = au moyen de : でんしゃで (denshade) = en train, バスで (basu de) = en bus. へ (lu e) marque la direction.",
     "words": [
      {
       "w": "いきます",
       "r": "ikimasu",
       "f": "aller",
       "t": "Prendre le train"
      },
      {
       "w": "で",
       "r": "de",
       "f": "(particule) au moyen de, à (lieu d'une action)",
       "t": "Prendre le train"
      },
      {
       "w": "へ",
       "r": "e",
       "f": "(particule) vers, en direction de",
       "t": "Prendre le train"
      },
      {
       "w": "しんかんせん",
       "r": "shinkansen",
       "f": "train à grande vitesse japonais",
       "t": "Prendre le train"
      },
      {
       "w": "あるいて",
       "r": "aruite",
       "f": "à pied",
       "t": "Prendre le train"
      }
     ]
    },
    {
     "id": "jp204c",
     "lv": 4,
     "title": "Vérifier la destination",
     "speak": true,
     "base": "Avant de monter, une question sûre : この でんしゃは 〜に いきますか (konodenshahaniikimasu ka).",
     "fr": "Ce train va à Kyoto ?",
     "target": "この電車は京都に行きますか",
     "alts": [
      "このでんしゃはきょうとにいきますか",
      "この電車は京都へ行きますか"
     ],
     "r": "kono densha wa Kyōto ni ikimasu ka",
     "explain": "このでんしゃはきょうとにいきますか (konodenshahakyōto niikimasu ka). Si on te répond いいえ (ii e), demande : なんばんせんですか (nanbansen desu ka) (quel quai ?).",
     "words": [
      {
       "w": "きょうと",
       "r": "Kyōto",
       "f": "Kyoto",
       "t": "Prendre le train"
      },
      {
       "w": "おおさか",
       "r": "Ōsaka",
       "f": "Osaka",
       "t": "Prendre le train"
      },
      {
       "w": "とうきょう",
       "r": "Tōkyō",
       "f": "Tokyo",
       "t": "Prendre le train"
      },
      {
       "w": "ばんせん",
       "r": "bansen",
       "f": "voie, quai numéro ... (ex. さんばんせん)",
       "t": "Prendre le train"
      }
     ]
    },
    {
     "id": "jp205a",
     "lv": 5,
     "title": "Boire et manger",
     "quiz": true,
     "base": "Le verbe se met toujours à la FIN de la phrase. -ます (masu) = forme polie, présent ou futur.",
     "ex": "まいあさ コーヒーを のみます。",
     "exr": "Maiasa kōhī o nomimasu.",
     "q": "Que fait cette personne chaque matin ?",
     "options": [
      "Elle boit du café.",
      "Elle achète du café.",
      "Elle ne boit pas de café."
     ],
     "answer": 0,
     "explain": "のみます (nomimasu) = boire. まいあさ (maiasa) = chaque matin. Ordre : quand, quoi を (o), verbe.",
     "words": [
      {
       "w": "のみます",
       "r": "nomimasu",
       "f": "boire",
       "t": "Les verbes en -masu"
      },
      {
       "w": "たべます",
       "r": "tabemasu",
       "f": "manger",
       "t": "Les verbes en -masu"
      },
      {
       "w": "みます",
       "r": "mimasu",
       "f": "regarder, voir",
       "t": "Les verbes en -masu"
      },
      {
       "w": "ききます",
       "r": "kikimasu",
       "f": "écouter, demander",
       "t": "Les verbes en -masu"
      },
      {
       "w": "まいあさ",
       "r": "maiasa",
       "f": "chaque matin",
       "t": "Les verbes en -masu"
      }
     ]
    },
    {
     "id": "jp205b",
     "lv": 5,
     "title": "Le négatif : -masen",
     "quiz": true,
     "base": "Pour nier un verbe : -ます (masu) devient -ません (masen). のみます (nomimasu) → のみません (nomimasen).",
     "ex": "わたしは おさけを ___。",
     "exr": "Watashi wa osake o ___.",
     "q": "« Je ne bois pas d'alcool. » Que mets-tu ?",
     "options": [
      "のみません (nomimasen)",
      "のみます (nomimasu)",
      "のみませんか (nomi masen ka)"
     ],
     "answer": 0,
     "explain": "-ません (masen) = négation polie. -ませんか (masen ka) serait une invitation (« tu ne boirais pas ? ») : on la voit en unité 10.",
     "words": [
      {
       "w": "おさけ",
       "r": "osake",
       "f": "alcool, saké",
       "t": "Les verbes en -masu"
      },
      {
       "w": "かえります",
       "r": "kaerimasu",
       "f": "rentrer (chez soi)",
       "t": "Les verbes en -masu"
      },
      {
       "w": "きます",
       "r": "kimasu",
       "f": "venir",
       "t": "Les verbes en -masu"
      },
      {
       "w": "ねます",
       "r": "nemasu",
       "f": "dormir, se coucher",
       "t": "Les verbes en -masu"
      },
      {
       "w": "おきます",
       "r": "okimasu",
       "f": "se lever",
       "t": "Les verbes en -masu"
      }
     ]
    },
    {
     "id": "jp205c",
     "lv": 5,
     "title": "Dire à quelle heure tu rentres",
     "speak": true,
     "base": "Heure précise + に (ni) : ろくじに (rokujini) = à 6 h. Pas de に (ni) avec まいにち (mainichi) ou あした (ashita).",
     "fr": "Je rentre à la maison à six heures.",
     "target": "六時に家に帰ります",
     "alts": [
      "ろくじにいえにかえります",
      "6時に家に帰ります",
      "6時にうちに帰ります",
      "ろくじにうちにかえります"
     ],
     "r": "rokuji ni ie ni kaerimasu",
     "explain": "ろくじに いえに かえります (rokujiniie nikaerimasu). Deux に (ni) : l'heure, puis la destination.",
     "words": [
      {
       "w": "いえ",
       "r": "ie",
       "f": "maison",
       "t": "Les verbes en -masu"
      },
      {
       "w": "うち",
       "r": "uchi",
       "f": "chez moi, la maison (familier)",
       "t": "Les verbes en -masu"
      },
      {
       "w": "かいしゃ",
       "r": "kaisha",
       "f": "entreprise, bureau",
       "t": "Les verbes en -masu"
      },
      {
       "w": "まいばん",
       "r": "maiban",
       "f": "chaque soir",
       "t": "Les verbes en -masu"
      }
     ]
    },
    {
     "id": "jp206a",
     "lv": 6,
     "title": "Mes passe-temps",
     "quiz": true,
     "base": "しゅみ (shumi) = passe-temps. Question classique pour lancer la conversation : しゅみは なんですか (shumi wanan desu ka).",
     "ex": "しゅみは まんがと アニメです。",
     "exr": "Shumi wa manga to anime desu.",
     "q": "De quoi parle-t-on ?",
     "options": [
      "De ses passe-temps : manga et anime",
      "De son travail dans le manga",
      "D'un magasin de manga"
     ],
     "answer": 0,
     "explain": "しゅみは〜です (shumi wa desu) = mes passe-temps, c'est ... Le mot まんが (manga) s'écrit aussi マンガ (manga) ou 漫画 (manga).",
     "words": [
      {
       "w": "しゅみ",
       "r": "shumi",
       "f": "passe-temps, hobby",
       "t": "Manga et impression 3D"
      },
      {
       "w": "まんが",
       "r": "manga",
       "f": "manga, BD",
       "t": "Manga et impression 3D"
      },
      {
       "w": "アニメ",
       "r": "anime",
       "f": "dessin animé japonais",
       "t": "Manga et impression 3D"
      },
      {
       "w": "ゲーム",
       "r": "gēmu",
       "f": "jeu vidéo",
       "t": "Manga et impression 3D"
      },
      {
       "w": "ほん",
       "r": "hon",
       "f": "livre",
       "t": "Manga et impression 3D"
      }
     ]
    },
    {
     "id": "jp206b",
     "lv": 6,
     "title": "Fabriquer avec : で (de) et を (o)",
     "quiz": true,
     "base": "で (de) = avec (l'outil), を (o) = ce que tu fabriques. Ordre : outil で (de) + objet を (o) + verbe.",
     "ex": "スリーディープリンターで フィギュア ___ つくります。",
     "exr": "Surīdī purintā de figyua ___ tsukurimasu.",
     "q": "« Je fabrique des figurines avec l'imprimante 3D. » Quelle particule ?",
     "options": [
      "を (o)",
      "で (de)",
      "が (ga)"
     ],
     "answer": 0,
     "explain": "フィギュアを つくります (figyua otsukurimasu). Tu entendras aussi スリーディー (surīdeī) écrit 3D : on le lit pareil.",
     "words": [
      {
       "w": "つくります",
       "r": "tsukurimasu",
       "f": "fabriquer, faire",
       "t": "Manga et impression 3D"
      },
      {
       "w": "プリンター",
       "r": "purintā",
       "f": "imprimante",
       "t": "Manga et impression 3D"
      },
      {
       "w": "フィギュア",
       "r": "figyua",
       "f": "figurine",
       "t": "Manga et impression 3D"
      },
      {
       "w": "モデル",
       "r": "moderu",
       "f": "modèle",
       "t": "Manga et impression 3D"
      },
      {
       "w": "プラスチック",
       "r": "purasuchikku",
       "f": "plastique",
       "t": "Manga et impression 3D"
      }
     ]
    },
    {
     "id": "jp206c",
     "lv": 6,
     "title": "Je lis des mangas",
     "speak": true,
     "base": "Rappel : を (o) marque l'objet, le verbe est à la fin.",
     "fr": "Je lis des mangas.",
     "target": "漫画を読みます",
     "alts": [
      "まんがをよみます",
      "マンガを読みます",
      "まんがを読みます"
     ],
     "r": "manga o yomimasu",
     "explain": "まんがを よみます (manga oyomimasu). Au Japon, beaucoup lisent dans le train, sur téléphone.",
     "words": [
      {
       "w": "よみます",
       "r": "yomimasu",
       "f": "lire",
       "t": "Manga et impression 3D"
      },
      {
       "w": "かきます",
       "r": "kakimasu",
       "f": "écrire, dessiner",
       "t": "Manga et impression 3D"
      },
      {
       "w": "えいが",
       "r": "eiga",
       "f": "film, cinéma",
       "t": "Manga et impression 3D"
      },
      {
       "w": "おんがく",
       "r": "ongaku",
       "f": "musique",
       "t": "Manga et impression 3D"
      }
     ]
    },
    {
     "id": "jp207a",
     "lv": 7,
     "title": "L'heure de la réunion",
     "quiz": true,
     "base": "から (kara) = à partir de, まで (made) = jusqu'à. Ils suivent l'heure ou le lieu.",
     "ex": "あしたの ミーティングは ごぜん くじからです。",
     "exr": "Ashita no mītingu wa gozen kuji kara desu.",
     "q": "Quand commence la réunion ?",
     "options": [
      "Demain à 9 h",
      "Aujourd'hui à 9 h",
      "Demain à 21 h"
     ],
     "answer": 0,
     "explain": "ごぜんくじから (gozenkujikara) = à partir de 9 h du matin. ミーティング (mītingu) est plus moderne que かいぎ (会議, kaigi).",
     "words": [
      {
       "w": "ミーティング",
       "r": "mītingu",
       "f": "réunion",
       "t": "Au bureau"
      },
      {
       "w": "から",
       "r": "kara",
       "f": "à partir de, depuis",
       "t": "Au bureau"
      },
      {
       "w": "まで",
       "r": "made",
       "f": "jusqu'à",
       "t": "Au bureau"
      },
      {
       "w": "パソコン",
       "r": "pasokon",
       "f": "ordinateur",
       "t": "Au bureau"
      },
      {
       "w": "メール",
       "r": "mēru",
       "f": "mail",
       "t": "Au bureau"
      }
     ]
    },
    {
     "id": "jp207b",
     "lv": 7,
     "title": "Le passé : -mashita",
     "quiz": true,
     "base": "Passé poli : -ます (masu) devient -ました (mashita). Passé négatif : -ませんでした (masendeshita).",
     "ex": "きのう メールを ___。",
     "exr": "Kinō mēru o ___.",
     "q": "« Hier, j'ai envoyé un mail. » Que mets-tu ?",
     "options": [
      "おくりました (okurimashita)",
      "おくります (okurimasu)",
      "おくりません (okurimasen)"
     ],
     "answer": 0,
     "explain": "おくります (okurimasu) (envoyer) → おくりました (okurimashita). Avec きのう (kinō), le verbe doit être au passé.",
     "words": [
      {
       "w": "おくります",
       "r": "okurimasu",
       "f": "envoyer",
       "t": "Au bureau"
      },
      {
       "w": "します",
       "r": "shimasu",
       "f": "faire",
       "t": "Au bureau"
      },
      {
       "w": "しました",
       "r": "shimashita",
       "f": "j'ai fait",
       "t": "Au bureau"
      },
      {
       "w": "チーム",
       "r": "chīmu",
       "f": "équipe",
       "t": "Au bureau"
      },
      {
       "w": "プロジェクト",
       "r": "purojekuto",
       "f": "projet",
       "t": "Au bureau"
      }
     ]
    },
    {
     "id": "jp207c",
     "lv": 7,
     "title": "Le fichier est parti",
     "speak": true,
     "base": "Une phrase de tous les jours dans une équipe data.",
     "fr": "J'ai envoyé le fichier.",
     "target": "ファイルを送りました",
     "alts": [
      "ファイルをおくりました"
     ],
     "r": "fairu o okurimashita",
     "explain": "ファイルをおくりました (fairu ookurimashita). Pour vérifier : ファイルを みましたか (fairu omimashita ka) (tu as vu le fichier ?).",
     "words": [
      {
       "w": "ファイル",
       "r": "fairu",
       "f": "fichier",
       "t": "Au bureau"
      },
      {
       "w": "システム",
       "r": "shisutemu",
       "f": "système",
       "t": "Au bureau"
      },
      {
       "w": "テスト",
       "r": "tesuto",
       "f": "test",
       "t": "Au bureau"
      },
      {
       "w": "エラー",
       "r": "erā",
       "f": "erreur",
       "t": "Au bureau"
      },
      {
       "w": "レポート",
       "r": "repōto",
       "f": "rapport",
       "t": "Au bureau"
      }
     ]
    },
    {
     "id": "jp208a",
     "lv": 8,
     "title": "C'est cher",
     "quiz": true,
     "base": "Les adjectifs en い (i) se placent devant です (desu) ou devant un nom : たかい プリンター (takaipurintā).",
     "ex": "この プリンターは たかいです。",
     "exr": "Kono purintā wa takai desu.",
     "q": "Que dit-on de l'imprimante ?",
     "options": [
      "Elle est chère.",
      "Elle est bon marché.",
      "Elle est grande."
     ],
     "answer": 0,
     "explain": "たかい (takai) = cher (et aussi haut). やすい (yasui) = bon marché.",
     "words": [
      {
       "w": "たかい",
       "r": "takai",
       "f": "cher, haut",
       "t": "Décrire avec les adjectifs"
      },
      {
       "w": "やすい",
       "r": "yasui",
       "f": "bon marché",
       "t": "Décrire avec les adjectifs"
      },
      {
       "w": "おおきい",
       "r": "ōkii",
       "f": "grand",
       "t": "Décrire avec les adjectifs"
      },
      {
       "w": "ちいさい",
       "r": "chiisai",
       "f": "petit",
       "t": "Décrire avec les adjectifs"
      },
      {
       "w": "あたらしい",
       "r": "atarashii",
       "f": "nouveau, neuf",
       "t": "Décrire avec les adjectifs"
      },
      {
       "w": "ふるい",
       "r": "furui",
       "f": "vieux (objet)",
       "t": "Décrire avec les adjectifs"
      }
     ]
    },
    {
     "id": "jp208b",
     "lv": 8,
     "title": "Adjectifs en い (i) au négatif",
     "quiz": true,
     "base": "い (i) → くないです (kunai desu) : たかい (takai) → たかくないです (takakunai desu). Exception : いい (ii) → よくないです (yoku nai desu).",
     "ex": "この へやは ___。",
     "exr": "Kono heya wa ___.",
     "q": "« Cette chambre n'est pas grande. » Que mets-tu ?",
     "options": [
      "おおきくないです (ōkikunai desu)",
      "おおきいじゃありません (ōkii ja arimasen)",
      "おおきいないです (ōkiinai desu)"
     ],
     "answer": 0,
     "explain": "おおきい (ōkii) → おおきくないです (ōkikunai desu). じゃありません (ja arimasen) va avec les noms et les adjectifs en な (na), pas avec ceux en い (i).",
     "words": [
      {
       "w": "へや",
       "r": "heya",
       "f": "chambre, pièce",
       "t": "Décrire avec les adjectifs"
      },
      {
       "w": "いい",
       "r": "ii",
       "f": "bien, bon",
       "t": "Décrire avec les adjectifs"
      },
      {
       "w": "よくないです",
       "r": "yoku nai desu",
       "f": "ce n'est pas bien",
       "t": "Décrire avec les adjectifs"
      },
      {
       "w": "おもしろい",
       "r": "omoshiroi",
       "f": "intéressant, drôle",
       "t": "Décrire avec les adjectifs"
      },
      {
       "w": "むずかしい",
       "r": "muzukashii",
       "f": "difficile",
       "t": "Décrire avec les adjectifs"
      }
     ]
    },
    {
     "id": "jp208c",
     "lv": 8,
     "title": "Adjectifs en な (na)",
     "speak": true,
     "base": "Certains adjectifs prennent な (na) devant un nom : きれいな くに (kireinakuni). Devant です (desu), pas de な (na).",
     "fr": "Le Japon est un beau pays.",
     "target": "日本はきれいな国です",
     "alts": [
      "にほんはきれいなくにです"
     ],
     "r": "Nihon wa kirei na kuni desu",
     "explain": "にほんは きれいな くにです (nihon wakireinakuni desu). きれい (kirei) finit par い (i) mais c'est un adjectif en な (na) : piège classique.",
     "words": [
      {
       "w": "きれい",
       "r": "kirei",
       "f": "beau, propre",
       "t": "Décrire avec les adjectifs"
      },
      {
       "w": "しずか",
       "r": "shizuka",
       "f": "calme",
       "t": "Décrire avec les adjectifs"
      },
      {
       "w": "にぎやか",
       "r": "nigiyaka",
       "f": "animé, vivant",
       "t": "Décrire avec les adjectifs"
      },
      {
       "w": "くに",
       "r": "kuni",
       "f": "pays",
       "t": "Décrire avec les adjectifs"
      },
      {
       "w": "べんり",
       "r": "benri",
       "f": "pratique",
       "t": "Décrire avec les adjectifs"
      }
     ]
    },
    {
     "id": "jp209a",
     "lv": 9,
     "title": "En tout",
     "quiz": true,
     "base": "ぜんぶで (zenbu de) = en tout. Les prix se disent avec えん (en) (yen).",
     "ex": "ぜんぶで ごせんえんです。",
     "exr": "Zenbu de gosen en desu.",
     "q": "Combien faut-il payer ?",
     "options": [
      "5000 yens en tout",
      "500 yens en tout",
      "5000 yens chacun"
     ],
     "answer": 0,
     "explain": "ごせん (gosen) = 5 × 1000. Attention : 3000 = さんぜん (sanzen) et 8000 = はっせん (hasen), le son change.",
     "words": [
      {
       "w": "えん",
       "r": "en",
       "f": "yen",
       "t": "Faire des courses"
      },
      {
       "w": "ぜんぶで",
       "r": "zenbu de",
       "f": "en tout",
       "t": "Faire des courses"
      },
      {
       "w": "カード",
       "r": "kādo",
       "f": "carte (bancaire)",
       "t": "Faire des courses"
      },
      {
       "w": "げんきん",
       "r": "genkin",
       "f": "espèces, cash",
       "t": "Faire des courses"
      },
      {
       "w": "レシート",
       "r": "reshīto",
       "f": "ticket de caisse",
       "t": "Faire des courses"
      }
     ]
    },
    {
     "id": "jp209b",
     "lv": 9,
     "title": "この (kono), その (sono), あの (ano) + nom",
     "quiz": true,
     "base": "これ (kore), それ (sore), あれ (are) s'utilisent seuls. Devant un nom : この (kono), その (sono), あの (ano).",
     "ex": "___ かばんは いくらですか。",
     "exr": "___ kaban wa ikura desu ka.",
     "q": "« Combien coûte ce sac (près de toi) ? » Que mets-tu ?",
     "options": [
      "その (sono)",
      "それ (sore)",
      "そこ (soko)"
     ],
     "answer": 0,
     "explain": "その (sono) + nom = ce ... près de toi. それ (sore) ne prend pas de nom après. そこ (soko) = là (un lieu).",
     "words": [
      {
       "w": "その",
       "r": "sono",
       "f": "ce ... (près de toi), devant un nom",
       "t": "Faire des courses"
      },
      {
       "w": "あの",
       "r": "ano",
       "f": "ce ... là-bas, devant un nom",
       "t": "Faire des courses"
      },
      {
       "w": "かばん",
       "r": "kaban",
       "f": "sac",
       "t": "Faire des courses"
      },
      {
       "w": "くつ",
       "r": "kutsu",
       "f": "chaussures",
       "t": "Faire des courses"
      },
      {
       "w": "ふく",
       "r": "fuku",
       "f": "vêtements",
       "t": "Faire des courses"
      }
     ]
    },
    {
     "id": "jp209c",
     "lv": 9,
     "title": "Payer par carte",
     "speak": true,
     "base": "で (de) = au moyen de, encore lui : カードで (kādo de) = par carte.",
     "fr": "Je peux payer par carte ?",
     "target": "カードで払えますか",
     "alts": [
      "カードではらえますか",
      "カードは使えますか",
      "カードはつかえますか"
     ],
     "r": "kādo de haraemasu ka",
     "explain": "カードで はらえますか (kādodeharaemasu ka). はらえます (haraemasu) = pouvoir payer (de はらいます (haraimasu), payer).",
     "words": [
      {
       "w": "はらいます",
       "r": "haraimasu",
       "f": "payer",
       "t": "Faire des courses"
      },
      {
       "w": "ふくろ",
       "r": "fukuro",
       "f": "sac (plastique, papier)",
       "t": "Faire des courses"
      },
      {
       "w": "セール",
       "r": "sēru",
       "f": "soldes",
       "t": "Faire des courses"
      },
      {
       "w": "サイズ",
       "r": "saizu",
       "f": "taille",
       "t": "Faire des courses"
      }
     ]
    },
    {
     "id": "jp210a",
     "lv": 10,
     "title": "Tu ne voudrais pas ... ?",
     "quiz": true,
     "base": "-ませんか (masen ka) transforme un verbe en invitation polie : « tu ne voudrais pas ... ? ».",
     "ex": "いっしょに えいがを みませんか。",
     "exr": "Issho ni eiga o mimasen ka.",
     "q": "Que propose-t-on ?",
     "options": [
      "De voir un film ensemble",
      "De ne pas voir de film",
      "D'aller seul au cinéma"
     ],
     "answer": 0,
     "explain": "みませんか (mi masen ka) = tu ne voudrais pas voir ? いっしょに (issho ni) = ensemble.",
     "words": [
      {
       "w": "いっしょに",
       "r": "issho ni",
       "f": "ensemble",
       "t": "Inviter et proposer"
      },
      {
       "w": "〜ませんか",
       "r": "masen ka",
       "f": "tu ne voudrais pas ... ? (invitation)",
       "t": "Inviter et proposer"
      },
      {
       "w": "こんど",
       "r": "kondo",
       "f": "la prochaine fois",
       "t": "Inviter et proposer"
      },
      {
       "w": "ざんねん",
       "r": "zannen",
       "f": "dommage",
       "t": "Inviter et proposer"
      },
      {
       "w": "ぜひ",
       "r": "zehi",
       "f": "volontiers, absolument",
       "t": "Inviter et proposer"
      }
     ]
    },
    {
     "id": "jp210b",
     "lv": 10,
     "title": "Allons-y : -mashō",
     "quiz": true,
     "base": "-ましょう (mashō) = faisons ... ! Pour accepter une invitation ou proposer avec entrain.",
     "ex": "いいですね。いき ___！",
     "exr": "Ii desu ne. Iki ___!",
     "q": "« Bonne idée, allons-y ! » Que mets-tu ?",
     "options": [
      "ましょう (mashō)",
      "ません (masen)",
      "ました (mashita)"
     ],
     "answer": 0,
     "explain": "いきましょう (ikimashō) = allons-y. Réponse naturelle à une invitation en -ませんか (masen ka).",
     "words": [
      {
       "w": "〜ましょう",
       "r": "mashō",
       "f": "faisons ... !",
       "t": "Inviter et proposer"
      },
      {
       "w": "どうですか",
       "r": "dō desu ka",
       "f": "qu'en dis-tu ? ça te va ?",
       "t": "Inviter et proposer"
      },
      {
       "w": "きょうはちょっと",
       "r": "kyō wa chotto",
       "f": "aujourd'hui, ce sera difficile (refus poli)",
       "t": "Inviter et proposer"
      },
      {
       "w": "パーティー",
       "r": "pātī",
       "f": "fête, soirée",
       "t": "Inviter et proposer"
      },
      {
       "w": "のみかい",
       "r": "nomikai",
       "f": "soirée entre collègues",
       "t": "Inviter et proposer"
      }
     ]
    },
    {
     "id": "jp210c",
     "lv": 10,
     "title": "Proposer un verre",
     "speak": true,
     "base": "Le but + に (ni) + いきます (ikimasu) : のみに いきます (nominiikimasu) = aller boire.",
     "fr": "Si on allait boire un verre ensemble ?",
     "target": "一緒に飲みに行きませんか",
     "alts": [
      "いっしょにのみにいきませんか",
      "一緒にのみにいきませんか"
     ],
     "r": "issho ni nomi ni ikimasen ka",
     "explain": "いっしょに のみに いきませんか (issho ninominiiki masen ka). L'invitation classique entre collègues après le travail.",
     "words": [
      {
       "w": "やくそく",
       "r": "yakusoku",
       "f": "rendez-vous, promesse",
       "t": "Inviter et proposer"
      },
      {
       "w": "まちあわせ",
       "r": "machiawase",
       "f": "lieu et heure de rendez-vous",
       "t": "Inviter et proposer"
      },
      {
       "w": "おごります",
       "r": "ogorimasu",
       "f": "offrir, payer pour quelqu'un",
       "t": "Inviter et proposer"
      },
      {
       "w": "わりかん",
       "r": "warikan",
       "f": "partager l'addition",
       "t": "Inviter et proposer"
      }
     ]
    }
   ],
   "exam": {
    "kind": "quiz",
    "pass": 12,
    "items": [
     {
      "ex": "ポルトガルじんです。",
      "exr": "Porutogarujin desu.",
      "q": "Que dit cette personne ?",
      "options": [
       "Je suis portugais.",
       "Je parle portugais.",
       "Je vais au Portugal."
      ],
      "answer": 0
     },
     {
      "ex": "ホットミルクを ふたつ おねがいします。",
      "exr": "Hotto miruku o futatsu onegaishimasu.",
      "q": "Que commande-t-on ?",
      "options": [
       "Deux laits chauds",
       "Deux laits glacés",
       "Un lait chaud"
      ],
      "answer": 0
     },
     {
      "ex": "わたしは ワイン ___ します。",
      "exr": "Watashi wa wain ___ shimasu.",
      "q": "« Je prends du vin. » Quelle particule ?",
      "options": [
       "に (ni)",
       "で (de)",
       "へ (e)"
      ],
      "answer": 0
     },
     {
      "ex": "ぎんこうは ゆうびんきょくの となりです。",
      "exr": "Ginkō wa yūbinkyoku no tonari desu.",
      "q": "Où est la banque ?",
      "options": [
       "À côté de la poste",
       "Devant la poste",
       "Dans la poste"
      ],
      "answer": 0
     },
     {
      "ex": "バスで くうこうへ いきます。",
      "exr": "Basu de kūkō e ikimasu.",
      "q": "Comment va-t-on à l'aéroport ?",
      "options": [
       "En bus",
       "En train",
       "À pied"
      ],
      "answer": 0
     },
     {
      "ex": "きのう えいがを みませんでした。",
      "exr": "Kinō eiga o mimasen deshita.",
      "q": "Qu'a fait la personne hier ?",
      "options": [
       "Elle n'a pas vu de film.",
       "Elle a vu un film.",
       "Elle verra un film."
      ],
      "answer": 0
     },
     {
      "ex": "あさごはんを ___。",
      "exr": "Asagohan o ___.",
      "q": "« Je ne mange pas de petit-déjeuner. » Que mets-tu ?",
      "options": [
       "たべません (tabemasen)",
       "たべました (tabemashita)",
       "たべましょう (tabemashō)"
      ],
      "answer": 0
     },
     {
      "ex": "スリーディープリンターで ほんだなを つくりました。",
      "exr": "Surīdī purintā de hondana o tsukurimashita.",
      "q": "Qu'a fait João ?",
      "options": [
       "Il a fabriqué une étagère avec son imprimante 3D.",
       "Il a acheté une imprimante 3D.",
       "Il a lu un livre sur la 3D."
      ],
      "answer": 0
     },
     {
      "ex": "この まんがは おもしろくないです。",
      "exr": "Kono manga wa omoshirokunai desu.",
      "q": "Que pense la personne de ce manga ?",
      "options": [
       "Il n'est pas intéressant.",
       "Il est très drôle.",
       "Il est cher."
      ],
      "answer": 0
     },
     {
      "ex": "この まちは ___ です。",
      "exr": "Kono machi wa ___ desu.",
      "q": "« Cette ville est calme. » Que mets-tu ?",
      "options": [
       "しずか (shizuka)",
       "しずかな (shizukana)",
       "しずかだ (shizukada)"
      ],
      "answer": 0
     },
     {
      "ex": "A：カードで いいですか。B：すみません、げんきんだけです。",
      "exr": "A: Kādo de ii desu ka. B: Sumimasen, genkin dake desu.",
      "q": "Comment peut-on payer ?",
      "options": [
       "Seulement en espèces",
       "Seulement par carte",
       "Par carte ou en espèces"
      ],
      "answer": 0
     },
     {
      "ex": "___ くつは いくらですか。",
      "exr": "___ kutsu wa ikura desu ka.",
      "q": "« Combien coûtent ces chaussures là-bas ? » Que mets-tu ?",
      "options": [
       "あの (ano)",
       "あれ (are)",
       "あそこ (asoko)"
      ],
      "answer": 0
     },
     {
      "ex": "A：どようび、いっしょに のみかいに いきませんか。B：いいですね。いきましょう。",
      "exr": "A: Doyōbi, issho ni nomikai ni ikimasen ka. B: Ii desu ne. Ikimashō.",
      "q": "Que répond B ?",
      "options": [
       "Il accepte avec plaisir.",
       "Il refuse poliment.",
       "Il propose un autre jour."
      ],
      "answer": 0
     },
     {
      "ex": "A：こんばん、えいがは どうですか。B：こんばんは ちょっと…",
      "exr": "A: Konban, eiga wa dō desu ka. B: Konban wa chotto...",
      "q": "Que répond B ?",
      "options": [
       "Il refuse poliment.",
       "Il accepte.",
       "Il demande l'heure."
      ],
      "answer": 0
     },
     {
      "ex": "メールを おくりましたか。",
      "exr": "Mēru o okurimashita ka.",
      "q": "Que demande-t-on ?",
      "options": [
       "Tu as envoyé le mail ?",
       "Tu envoies le mail ?",
       "Tu n'as pas envoyé le mail ?"
      ],
      "answer": 0
     }
    ]
   }
  },
  {
   "n": 3,
   "key": "vjp3",
   "name": "Quotidien",
   "verb": "Parler de sa journée, sa famille et ses goûts",
   "kanji": "毎",
   "color": "--ai",
   "levels": [
    "Les jours de la semaine",
    "La famille",
    "Ma journée",
    "Au travail",
    "Météo et saisons",
    "Où sont les choses",
    "Directions en ville",
    "Situations durables",
    "Mon week-end",
    "Goûts et envies"
   ],
   "intro": "Tu lis tes premiers kanji et tu racontes ton quotidien : jours, famille, météo, travail, week-end. Tu enchaînes les actions avec la forme en て et tu dis ce que tu aimes et ce que tu veux. Examen : 15 questions inédites, 12 pour passer.",
   "lessons": [
    {
     "id": "jp301a",
     "lv": 1,
     "title": "Les jours et les éléments",
     "quiz": true,
     "base": "Les jours suivent les éléments : 月 (gatsu) lune, 火 (hi) feu, 水 (mizu) eau, 木 (ki) bois, 金 (kin) or, 土 (tsuchi) terre, 日 (nichi) soleil. On ajoute 曜日 (ようび, yōbi).",
     "ex": "月曜日に会議があります。",
     "exr": "Getsuyōbi ni kaigi ga arimasu.",
     "q": "Quand est la réunion ?",
     "options": [
      "Lundi",
      "Dimanche",
      "Mercredi"
     ],
     "answer": 0,
     "explain": "月曜日 (げつようび, getsuyōbi) = lundi. 日曜日 (にちようび, nichiyōbi) = dimanche, 水曜日 (すいようび, suiyōbi) = mercredi.",
     "words": [
      {
       "w": "月曜日",
       "r": "getsuyōbi",
       "f": "lundi",
       "t": "Les jours de la semaine"
      },
      {
       "w": "火曜日",
       "r": "kayōbi",
       "f": "mardi",
       "t": "Les jours de la semaine"
      },
      {
       "w": "水曜日",
       "r": "suiyōbi",
       "f": "mercredi",
       "t": "Les jours de la semaine"
      },
      {
       "w": "木曜日",
       "r": "mokuyōbi",
       "f": "jeudi",
       "t": "Les jours de la semaine"
      },
      {
       "w": "金曜日",
       "r": "kin'yōbi",
       "f": "vendredi",
       "t": "Les jours de la semaine"
      }
     ]
    },
    {
     "id": "jp301b",
     "lv": 1,
     "title": "に (ni) avec un jour précis",
     "quiz": true,
     "base": "Un jour ou une heure précise + に (ni) : 土曜日に (doyōbi ni) = samedi. Pas de に (ni) avec 今日 (kyō), 明日 (ashita), 毎日 (mainichi).",
     "ex": "土曜日 ___ 道場へ行きます。",
     "exr": "Doyōbi ___ dōjō e ikimasu.",
     "q": "« Samedi, je vais au dojo. » Que mets-tu ?",
     "options": [
      "に (ni)",
      "を (o)",
      "で (de)"
     ],
     "answer": 0,
     "explain": "土曜日に (どようびに, doyōbini). Les mots relatifs (明日 (ashita), 来週 (らいしゅう), 毎週 (maishū)) se passent de に (ni).",
     "words": [
      {
       "w": "土曜日",
       "r": "doyōbi",
       "f": "samedi",
       "t": "Les jours de la semaine"
      },
      {
       "w": "日曜日",
       "r": "nichiyōbi",
       "f": "dimanche",
       "t": "Les jours de la semaine"
      },
      {
       "w": "何曜日",
       "r": "nan'yōbi",
       "f": "quel jour (de la semaine) ?",
       "t": "Les jours de la semaine"
      },
      {
       "w": "毎週",
       "r": "maishū",
       "f": "chaque semaine",
       "t": "Les jours de la semaine"
      },
      {
       "w": "先週",
       "r": "senshū",
       "f": "la semaine dernière",
       "t": "Les jours de la semaine"
      }
     ]
    },
    {
     "id": "jp301c",
     "lv": 1,
     "title": "Les jours d'aïkido",
     "speak": true,
     "base": "と (to) relie les deux jours : 火曜日と木曜日 (kayōbi to mokuyōbi) = mardi et jeudi.",
     "fr": "L'entraînement d'aïkido, c'est le mardi et le jeudi.",
     "target": "合気道の稽古は火曜日と木曜日です",
     "alts": [
      "あいきどうのけいこはかようびともくようびです",
      "合気道の稽古は火曜日と木曜日"
     ],
     "r": "aikidō no keiko wa kayōbi to mokuyōbi desu",
     "explain": "合気道 (あいきどう, aikidō) の 稽古 (けいこ, keiko). Tu peux dire aussi : 火曜日と木曜日に稽古があります (kayōbi to mokuyōbi ni keiko ga arimasu).",
     "words": [
      {
       "w": "合気道",
       "r": "aikidō",
       "f": "aïkido",
       "t": "Les jours de la semaine"
      },
      {
       "w": "曜日",
       "r": "yōbi",
       "f": "jour de la semaine",
       "t": "Les jours de la semaine"
      },
      {
       "w": "平日",
       "r": "heijitsu",
       "f": "jour de semaine (ouvrable)",
       "t": "Les jours de la semaine"
      },
      {
       "w": "祝日",
       "r": "shukujitsu",
       "f": "jour férié",
       "t": "Les jours de la semaine"
      }
     ]
    },
    {
     "id": "jp302a",
     "lv": 2,
     "title": "Mon père, ta mère",
     "quiz": true,
     "base": "Pour TA famille, mots simples : 父 (ちち, chichi), 母 (はは, haha). Pour la famille des autres, version polie : お父さん (otōsan), お母さん (okāsan).",
     "ex": "これは父と母です。",
     "exr": "Kore wa chichi to haha desu.",
     "q": "Qui présente-t-on ?",
     "options": [
      "Mon père et ma mère",
      "Mon frère et ma sœur",
      "Le père et la mère de mon ami"
     ],
     "answer": 0,
     "explain": "父 (chichi) et 母 (haha) = mes parents à moi. お父さん (otōsan), お母さん (okāsan) pour ceux des autres, ou pour appeler les siens.",
     "words": [
      {
       "w": "父",
       "r": "chichi",
       "f": "mon père",
       "t": "La famille"
      },
      {
       "w": "母",
       "r": "haha",
       "f": "ma mère",
       "t": "La famille"
      },
      {
       "w": "お父さん",
       "r": "otōsan",
       "f": "père (de quelqu'un d'autre)",
       "t": "La famille"
      },
      {
       "w": "お母さん",
       "r": "okāsan",
       "f": "mère (de quelqu'un d'autre)",
       "t": "La famille"
      },
      {
       "w": "両親",
       "r": "ryōshin",
       "f": "parents",
       "t": "La famille"
      }
     ]
    },
    {
     "id": "jp302b",
     "lv": 2,
     "title": "Compter les personnes",
     "quiz": true,
     "base": "Personnes : 一人 (ひとり, hitori), 二人 (ふたり, futari), puis 三人 (さんにん, sannin), 四人 (よにん, yonin), 五人 (ごにん, gonin).",
     "ex": "家族は ___ です。",
     "exr": "Kazoku wa ___ desu.",
     "q": "« Nous sommes quatre dans ma famille. » Que mets-tu ?",
     "options": [
      "四人 (よにん, yonin)",
      "四つ (よっつ, yottsu)",
      "四人 (よんにん, yonnin)"
     ],
     "answer": 0,
     "explain": "四人 (yonin) se lit よにん (yonin). よっつ (yottsu) compte des objets, pas des gens. 何人 (なんにん, nannin) = combien de personnes ?",
     "words": [
      {
       "w": "一人",
       "r": "hitori",
       "f": "une personne, seul",
       "t": "La famille"
      },
      {
       "w": "二人",
       "r": "futari",
       "f": "deux personnes",
       "t": "La famille"
      },
      {
       "w": "何人",
       "r": "nannin",
       "f": "combien de personnes ?",
       "t": "La famille"
      },
      {
       "w": "兄弟",
       "r": "kyōdai",
       "f": "frères et sœurs",
       "t": "La famille"
      },
      {
       "w": "子供",
       "r": "kodomo",
       "f": "enfant",
       "t": "La famille"
      }
     ]
    },
    {
     "id": "jp302c",
     "lv": 2,
     "title": "Frères et sœurs",
     "speak": true,
     "base": "Pour les personnes, « il y a » = います (imasu). 兄 (ani) = grand frère, 妹 (imōto) = petite sœur (les tiens).",
     "fr": "J'ai un grand frère et une petite sœur.",
     "target": "兄と妹がいます",
     "alts": [
      "あにといもうとがいます"
     ],
     "r": "ani to imōto ga imasu",
     "explain": "兄 (あに, ani) と 妹 (いもうと, imō to) が います (gaimasu). Pour ceux d'un autre : お兄さん (oniisan), 妹さん (imōtosan).",
     "words": [
      {
       "w": "兄",
       "r": "ani",
       "f": "mon grand frère",
       "t": "La famille"
      },
      {
       "w": "姉",
       "r": "ane",
       "f": "ma grande sœur",
       "t": "La famille"
      },
      {
       "w": "弟",
       "r": "otōto",
       "f": "mon petit frère",
       "t": "La famille"
      },
      {
       "w": "妹",
       "r": "imōto",
       "f": "ma petite sœur",
       "t": "La famille"
      },
      {
       "w": "息子",
       "r": "musuko",
       "f": "mon fils",
       "t": "La famille"
      },
      {
       "w": "娘",
       "r": "musume",
       "f": "ma fille",
       "t": "La famille"
      }
     ]
    },
    {
     "id": "jp303a",
     "lv": 3,
     "title": "Les repas",
     "quiz": true,
     "base": "朝 (あさ, asa) matin, 昼 (ひる, hiru) midi, 晩 (ばん, ban) soir + ご飯 (repas).",
     "ex": "七時に朝ご飯を食べます。",
     "exr": "Shichiji ni asagohan o tabemasu.",
     "q": "Que fait-on à 7 h ?",
     "options": [
      "On prend le petit-déjeuner.",
      "On dîne.",
      "On se lève."
     ],
     "answer": 0,
     "explain": "朝ご飯 (あさごはん, asagohan) = petit-déjeuner. 食べます (tabemasu) s'écrit avec 食 (shoku), le kanji de « manger ».",
     "words": [
      {
       "w": "朝ご飯",
       "r": "asagohan",
       "f": "petit-déjeuner",
       "t": "Ma journée"
      },
      {
       "w": "昼ご飯",
       "r": "hirugohan",
       "f": "déjeuner (midi)",
       "t": "Ma journée"
      },
      {
       "w": "晩ご飯",
       "r": "bangohan",
       "f": "dîner",
       "t": "Ma journée"
      },
      {
       "w": "歯を磨きます",
       "r": "ha o migakimasu",
       "f": "se brosser les dents",
       "t": "Ma journée"
      },
      {
       "w": "シャワーを浴びます",
       "r": "shawā o abimasu",
       "f": "prendre une douche",
       "t": "Ma journée"
      }
     ]
    },
    {
     "id": "jp303b",
     "lv": 3,
     "title": "Enchaîner avec て (te)",
     "quiz": true,
     "base": "Pour enchaîner des actions : verbe en て (te), puis la suite. Verbes en -e/-i (groupe 2) : ます (masu) → て (te). 浴びます (abimasu) → 浴びて (abite).",
     "ex": "シャワーを ___、会社へ行きます。",
     "exr": "Shawā o ___, kaisha e ikimasu.",
     "q": "« Je prends une douche, puis je vais au bureau. » Que mets-tu ?",
     "options": [
      "浴びて (abite)",
      "浴びます (abimasu)",
      "浴びるて (abirute)"
     ],
     "answer": 0,
     "explain": "浴びます (abimasu) → 浴びて (abite). Le dernier verbe porte le temps (présent, passé) pour toute la phrase.",
     "words": [
      {
       "w": "出かけます",
       "r": "dekakemasu",
       "f": "sortir (de chez soi)",
       "t": "Ma journée"
      },
      {
       "w": "着きます",
       "r": "tsukimasu",
       "f": "arriver",
       "t": "Ma journée"
      },
      {
       "w": "始まります",
       "r": "hajimarimasu",
       "f": "commencer (ça commence)",
       "t": "Ma journée"
      },
      {
       "w": "終わります",
       "r": "owarimasu",
       "f": "finir, se terminer",
       "t": "Ma journée"
      },
      {
       "w": "それから",
       "r": "sorekara",
       "f": "ensuite, et puis",
       "t": "Ma journée"
      }
     ]
    },
    {
     "id": "jp303c",
     "lv": 3,
     "title": "Après le travail",
     "speak": true,
     "base": "Nom + の後で (no ato de) = après ... ; nom + の前に (no mae ni) = avant ...",
     "fr": "Après le travail, je vais au dojo.",
     "target": "仕事の後で道場に行きます",
     "alts": [
      "仕事のあとで道場に行きます",
      "しごとのあとでどうじょうにいきます",
      "仕事の後道場に行きます"
     ],
     "r": "shigoto no ato de dōjō ni ikimasu",
     "explain": "仕事の後で (しごとのあとで, shigotono ato de). Pour « avant le travail » : 仕事の前に (shigoto no mae ni).",
     "words": [
      {
       "w": "〜の後で",
       "r": "no ato de",
       "f": "après (+ nom)",
       "t": "Ma journée"
      },
      {
       "w": "〜の前に",
       "r": "no mae ni",
       "f": "avant (+ nom)",
       "t": "Ma journée"
      },
      {
       "w": "帰り",
       "r": "kaeri",
       "f": "le retour",
       "t": "Ma journée"
      },
      {
       "w": "途中",
       "r": "tochū",
       "f": "en chemin",
       "t": "Ma journée"
      },
      {
       "w": "疲れます",
       "r": "tsukaremasu",
       "f": "se fatiguer",
       "t": "Ma journée"
      }
     ]
    },
    {
     "id": "jp304a",
     "lv": 4,
     "title": "Où tu travailles",
     "quiz": true,
     "base": "で (de) marque le lieu d'une action : 会社で働きます (kaisha de hatarakimasu) = je travaille dans une entreprise.",
     "ex": "私はデータの会社で働いています。",
     "exr": "Watashi wa dēta no kaisha de hataraite imasu.",
     "q": "Que dit João ?",
     "options": [
      "Je travaille dans une entreprise de données.",
      "Je cherche du travail dans les données.",
      "J'ai quitté une entreprise de données."
     ],
     "answer": 0,
     "explain": "働いています (はたらいています, hataraiteimasu) = je travaille (c'est ma situation). 私 (わたし, watashi) = je, en kanji.",
     "words": [
      {
       "w": "働きます",
       "r": "hatarakimasu",
       "f": "travailler",
       "t": "Au travail"
      },
      {
       "w": "同僚",
       "r": "dōryō",
       "f": "collègue",
       "t": "Au travail"
      },
      {
       "w": "上司",
       "r": "jōshi",
       "f": "supérieur, chef",
       "t": "Au travail"
      },
      {
       "w": "部長",
       "r": "buchō",
       "f": "chef de département",
       "t": "Au travail"
      },
      {
       "w": "事務所",
       "r": "jimusho",
       "f": "bureau (lieu)",
       "t": "Au travail"
      }
     ]
    },
    {
     "id": "jp304b",
     "lv": 4,
     "title": "En train de : ています (teimasu)",
     "quiz": true,
     "base": "Verbe en て (te) + います (imasu) = action en cours ou situation durable. 書きます (kakimasu) → 書いて (kaite) → 書いています (kaiteimasu).",
     "ex": "今、メールを ___。",
     "exr": "Ima, mēru o ___.",
     "q": "« Là, je suis en train d'écrire un mail. » Que mets-tu ?",
     "options": [
      "書いています (kaiteimasu)",
      "書きます (kakimasu)",
      "書いてください (kaite kudasai)"
     ],
     "answer": 0,
     "explain": "書いています (kaiteimasu) = je suis en train d'écrire. 書きます (kakimasu) seul = j'écris (en général, ou tout à l'heure).",
     "words": [
      {
       "w": "電話します",
       "r": "denwa shimasu",
       "f": "téléphoner",
       "t": "Au travail"
      },
      {
       "w": "手伝います",
       "r": "tetsudaimasu",
       "f": "aider",
       "t": "Au travail"
      },
      {
       "w": "調べます",
       "r": "shirabemasu",
       "f": "vérifier, chercher une info",
       "t": "Au travail"
      },
      {
       "w": "準備",
       "r": "junbi",
       "f": "préparation",
       "t": "Au travail"
      }
     ]
    },
    {
     "id": "jp304c",
     "lv": 4,
     "title": "Ton métier",
     "speak": true,
     "base": "〜の仕事をしています (no shigoto o shiteimasu) = je travaille dans ... La phrase pour te présenter au travail.",
     "fr": "Je travaille dans la migration de données.",
     "target": "データ移行の仕事をしています",
     "alts": [
      "データいこうのしごとをしています"
     ],
     "r": "dēta ikō no shigoto o shite imasu",
     "explain": "データ移行 (データいこう, dētaikō) = migration de données. 品質 (ひんしつ, hinshitsu) = qualité : データ品質 (dēta hinshitsu) = data quality.",
     "words": [
      {
       "w": "移行",
       "r": "ikō",
       "f": "migration, transition",
       "t": "Au travail"
      },
      {
       "w": "品質",
       "r": "hinshitsu",
       "f": "qualité",
       "t": "Au travail"
      },
      {
       "w": "顧客",
       "r": "kokyaku",
       "f": "client (données client)",
       "t": "Au travail"
      },
      {
       "w": "保険",
       "r": "hoken",
       "f": "assurance",
       "t": "Au travail"
      },
      {
       "w": "担当",
       "r": "tantō",
       "f": "en charge de, responsable",
       "t": "Au travail"
      }
     ]
    },
    {
     "id": "jp305a",
     "lv": 5,
     "title": "Il pleut",
     "quiz": true,
     "base": "雨 (あめ, ame) pluie, 雪 (ゆき, yuki) neige, 晴れ (はれ, hare) beau temps. Les Japonais parlent météo autant que les Belges.",
     "ex": "今日は雨ですね。",
     "exr": "Kyō wa ame desu ne.",
     "q": "Quel temps fait-il ?",
     "options": [
      "Il pleut.",
      "Il neige.",
      "Il fait beau."
     ],
     "answer": 0,
     "explain": "雨ですね (amedesune) = il pleut, hein. Le ね (ne) cherche l'accord : la phrase parfaite pour briser la glace.",
     "words": [
      {
       "w": "天気",
       "r": "tenki",
       "f": "temps (météo)",
       "t": "Météo et saisons"
      },
      {
       "w": "雨",
       "r": "ame",
       "f": "pluie",
       "t": "Météo et saisons"
      },
      {
       "w": "雪",
       "r": "yuki",
       "f": "neige",
       "t": "Météo et saisons"
      },
      {
       "w": "晴れ",
       "r": "hare",
       "f": "beau temps",
       "t": "Météo et saisons"
      },
      {
       "w": "曇り",
       "r": "kumori",
       "f": "nuageux",
       "t": "Météo et saisons"
      },
      {
       "w": "傘",
       "r": "kasa",
       "f": "parapluie",
       "t": "Météo et saisons"
      }
     ]
    },
    {
     "id": "jp305b",
     "lv": 5,
     "title": "Le passé des adjectifs en い (i)",
     "quiz": true,
     "base": "い (i) → かったです (katta desu) : 寒い (samui) → 寒かったです (samukatta desu). いい (ii) → よかったです (yokatta desu).",
     "ex": "昨日はとても ___。",
     "exr": "Kinō wa totemo ___.",
     "q": "« Hier, il faisait très froid. » Que mets-tu ?",
     "options": [
      "寒かったです (samukatta desu)",
      "寒いでした (samui deshita)",
      "寒くないです (samukunai desu)"
     ],
     "answer": 0,
     "explain": "寒い (さむい, samui) → 寒かったです (samukatta desu). 寒いでした (samui deshita) n'existe pas : でした (deshita) va avec les noms et les adjectifs en な (na).",
     "words": [
      {
       "w": "暑い",
       "r": "atsui",
       "f": "chaud (météo)",
       "t": "Météo et saisons"
      },
      {
       "w": "寒い",
       "r": "samui",
       "f": "froid (météo)",
       "t": "Météo et saisons"
      },
      {
       "w": "暖かい",
       "r": "atatakai",
       "f": "doux, tiède",
       "t": "Météo et saisons"
      },
      {
       "w": "涼しい",
       "r": "suzushii",
       "f": "frais",
       "t": "Météo et saisons"
      },
      {
       "w": "とても",
       "r": "totemo",
       "f": "très",
       "t": "Météo et saisons"
      }
     ]
    },
    {
     "id": "jp305c",
     "lv": 5,
     "title": "L'été japonais",
     "speak": true,
     "base": "A の (no) B : 日本の夏 (nihon no natsu) = l'été du Japon.",
     "fr": "Au Japon, l'été est très chaud.",
     "target": "日本の夏はとても暑いです",
     "alts": [
      "にほんのなつはとてもあついです"
     ],
     "r": "Nihon no natsu wa totemo atsui desu",
     "explain": "夏 (なつ, natsu) = été. En juillet-août, c'est humide et souvent au-dessus de 35 °C.",
     "words": [
      {
       "w": "春",
       "r": "haru",
       "f": "printemps",
       "t": "Météo et saisons"
      },
      {
       "w": "夏",
       "r": "natsu",
       "f": "été",
       "t": "Météo et saisons"
      },
      {
       "w": "秋",
       "r": "aki",
       "f": "automne",
       "t": "Météo et saisons"
      },
      {
       "w": "冬",
       "r": "fuyu",
       "f": "hiver",
       "t": "Météo et saisons"
      },
      {
       "w": "季節",
       "r": "kisetsu",
       "f": "saison",
       "t": "Météo et saisons"
      }
     ]
    },
    {
     "id": "jp306a",
     "lv": 6,
     "title": "Sur, sous, dans",
     "quiz": true,
     "base": "A の 上 (うえ, ue) = sur A. 下 (した, shita) = sous, 中 (なか, naka) = dans.",
     "ex": "鍵は机の上にあります。",
     "exr": "Kagi wa tsukue no ue ni arimasu.",
     "q": "Où sont les clés ?",
     "options": [
      "Sur le bureau",
      "Sous le bureau",
      "Dans le bureau"
     ],
     "answer": 0,
     "explain": "机の上に (tsukue no ueni) = sur le bureau. Ordre japonais : l'objet de référence, の (no), la position, に (ni).",
     "words": [
      {
       "w": "上",
       "r": "ue",
       "f": "dessus, sur",
       "t": "Où sont les choses"
      },
      {
       "w": "下",
       "r": "shita",
       "f": "dessous, sous",
       "t": "Où sont les choses"
      },
      {
       "w": "中",
       "r": "naka",
       "f": "dedans, dans",
       "t": "Où sont les choses"
      },
      {
       "w": "机",
       "r": "tsukue",
       "f": "bureau (meuble)",
       "t": "Où sont les choses"
      },
      {
       "w": "鍵",
       "r": "kagi",
       "f": "clé",
       "t": "Où sont les choses"
      }
     ]
    },
    {
     "id": "jp306b",
     "lv": 6,
     "title": "います (imasu) ou あります (arimasu)",
     "quiz": true,
     "base": "あります (arimasu) pour les choses et les plantes, います (imasu) pour les personnes et les animaux.",
     "ex": "道場に先生が ___。",
     "exr": "Dōjō ni sensei ga ___.",
     "q": "« Le sensei est au dojo. » Que mets-tu ?",
     "options": [
      "います (imasu)",
      "あります (arimasu)",
      "です (desu)"
     ],
     "answer": 0,
     "explain": "Le sensei est vivant : います (imasu). Un bokken posé au dojo : あります (arimasu).",
     "words": [
      {
       "w": "後ろ",
       "r": "ushiro",
       "f": "derrière",
       "t": "Où sont les choses"
      },
      {
       "w": "横",
       "r": "yoko",
       "f": "à côté, sur le côté",
       "t": "Où sont les choses"
      },
      {
       "w": "間",
       "r": "aida",
       "f": "entre",
       "t": "Où sont les choses"
      },
      {
       "w": "外",
       "r": "soto",
       "f": "dehors",
       "t": "Où sont les choses"
      },
      {
       "w": "箱",
       "r": "hako",
       "f": "boîte",
       "t": "Où sont les choses"
      }
     ]
    },
    {
     "id": "jp306c",
     "lv": 6,
     "title": "Où est le chat ?",
     "speak": true,
     "base": "Un animal, donc います (imasu).",
     "fr": "Le chat est sous la table.",
     "target": "猫はテーブルの下にいます",
     "alts": [
      "ねこはテーブルのしたにいます"
     ],
     "r": "neko wa tēburu no shita ni imasu",
     "explain": "猫 (ねこ, neko) は テーブルの 下 (した, shita) に います (niimasu).",
     "words": [
      {
       "w": "テーブル",
       "r": "tēburu",
       "f": "table",
       "t": "Où sont les choses"
      },
      {
       "w": "いす",
       "r": "isu",
       "f": "chaise",
       "t": "Où sont les choses"
      },
      {
       "w": "ベッド",
       "r": "beddo",
       "f": "lit",
       "t": "Où sont les choses"
      },
      {
       "w": "本棚",
       "r": "hondana",
       "f": "étagère, bibliothèque",
       "t": "Où sont les choses"
      },
      {
       "w": "窓",
       "r": "mado",
       "f": "fenêtre",
       "t": "Où sont les choses"
      }
     ]
    },
    {
     "id": "jp307a",
     "lv": 7,
     "title": "Au deuxième feu",
     "quiz": true,
     "base": "二つ目 (ふたつめ, futatsume) = le deuxième. 信号 (しんごう, shingō) = feu de circulation.",
     "ex": "二つ目の信号を右に曲がってください。",
     "exr": "Futatsume no shingō o migi ni magatte kudasai.",
     "q": "Que faut-il faire ?",
     "options": [
      "Tourner à droite au deuxième feu",
      "Tourner à gauche au deuxième feu",
      "Tourner à droite au premier feu"
     ],
     "answer": 0,
     "explain": "右 (みぎ, migi) = droite, 左 (ひだり, hidari) = gauche. 曲がってください (magatte kudasai) = tourne, s'il te plaît.",
     "words": [
      {
       "w": "信号",
       "r": "shingō",
       "f": "feu (de circulation)",
       "t": "Directions en ville"
      },
      {
       "w": "曲がります",
       "r": "magarimasu",
       "f": "tourner",
       "t": "Directions en ville"
      },
      {
       "w": "二つ目",
       "r": "futatsume",
       "f": "le deuxième",
       "t": "Directions en ville"
      },
      {
       "w": "角",
       "r": "kado",
       "f": "coin (de rue)",
       "t": "Directions en ville"
      },
      {
       "w": "交差点",
       "r": "kōsaten",
       "f": "carrefour",
       "t": "Directions en ville"
      }
     ]
    },
    {
     "id": "jp307b",
     "lv": 7,
     "title": "Demander : て (te) + ください (kudasai)",
     "quiz": true,
     "base": "Verbe en て (te) + ください (kudasai) = demande polie. Groupe 1 : 待ちます (machimasu) → 待って (matte), 曲がります (magarimasu) → 曲がって (magatte), 書きます (kakimasu) → 書いて (kaite).",
     "ex": "ここで少し ___ ください。",
     "exr": "Koko de sukoshi ___ kudasai.",
     "q": "« Attends un peu ici, s'il te plaît. » Que mets-tu ?",
     "options": [
      "待って (matte)",
      "待ち (machi)",
      "待ちて (machite)"
     ],
     "answer": 0,
     "explain": "待ちます (machimasu) → 待って (matte). Les verbes en -ち (chi), -り (ri), -い (i) (groupe 1) font -って (tte).",
     "words": [
      {
       "w": "待ちます",
       "r": "machimasu",
       "f": "attendre",
       "t": "Directions en ville"
      },
      {
       "w": "渡ります",
       "r": "watarimasu",
       "f": "traverser",
       "t": "Directions en ville"
      },
      {
       "w": "止まります",
       "r": "tomarimasu",
       "f": "s'arrêter",
       "t": "Directions en ville"
      },
      {
       "w": "橋",
       "r": "hashi",
       "f": "pont",
       "t": "Directions en ville"
      },
      {
       "w": "道",
       "r": "michi",
       "f": "rue, chemin",
       "t": "Directions en ville"
      }
     ]
    },
    {
     "id": "jp307c",
     "lv": 7,
     "title": "En taxi",
     "speak": true,
     "base": "行きます (ikimasu) fait 行って (itte) : la seule exception de son groupe.",
     "fr": "Allez tout droit, s'il vous plaît.",
     "target": "まっすぐ行ってください",
     "alts": [
      "まっすぐいってください",
      "真っ直ぐ行ってください"
     ],
     "r": "massugu itte kudasai",
     "explain": "まっすぐ いって ください (massuguitte kudasai). Pour descendre : ここで止めてください (kokode tomete kudasai).",
     "words": [
      {
       "w": "運転手",
       "r": "untenshu",
       "f": "chauffeur",
       "t": "Directions en ville"
      },
      {
       "w": "止めてください",
       "r": "tomete kudasai",
       "f": "arrêtez la voiture, s'il vous plaît",
       "t": "Directions en ville"
      },
      {
       "w": "この辺",
       "r": "kono hen",
       "f": "par ici, dans le coin",
       "t": "Directions en ville"
      },
      {
       "w": "降ります",
       "r": "orimasu",
       "f": "descendre (d'un véhicule)",
       "t": "Directions en ville"
      }
     ]
    },
    {
     "id": "jp308a",
     "lv": 8,
     "title": "Où tu habites",
     "quiz": true,
     "base": "Verbes en -み (mi), -び (bi), -に (ni) : て (te) devient んで (nde). 住みます (sumimasu) → 住んで (sun de) → 住んでいます (sun de imasu).",
     "ex": "ベルギーに住んでいます。",
     "exr": "Berugī ni sunde imasu.",
     "q": "Que dit cette personne ?",
     "options": [
      "J'habite en Belgique.",
      "Je vais en Belgique.",
      "J'ai habité en Belgique."
     ],
     "answer": 0,
     "explain": "住んでいます (sun de imasu) = j'habite (situation qui dure). Le lieu prend に (ni).",
     "words": [
      {
       "w": "住みます",
       "r": "sumimasu",
       "f": "habiter",
       "t": "Situations durables"
      },
      {
       "w": "知っています",
       "r": "shitte imasu",
       "f": "savoir, connaître",
       "t": "Situations durables"
      },
      {
       "w": "結婚しています",
       "r": "kekkon shite imasu",
       "f": "être marié",
       "t": "Situations durables"
      },
      {
       "w": "持っています",
       "r": "motte imasu",
       "f": "avoir, posséder",
       "t": "Situations durables"
      },
      {
       "w": "練習",
       "r": "renshū",
       "f": "pratique, exercice",
       "t": "Situations durables"
      }
     ]
    },
    {
     "id": "jp308b",
     "lv": 8,
     "title": "Je connais, je ne connais pas",
     "quiz": true,
     "base": "Connaître = 知っています (shitte imasu). Au négatif, piège : on dit 知りません (shirimasen).",
     "ex": "その先生を ___。",
     "exr": "Sono sensei o ___.",
     "q": "« Je connais ce sensei. » Que mets-tu ?",
     "options": [
      "知っています (shitte imasu)",
      "知ります (shirimasu)",
      "知っていません (shitteimasen)"
     ],
     "answer": 0,
     "explain": "知っています (しっています, shitteimasu) = je connais. Le négatif est 知りません (shirimasen), jamais 知っていません (shitteimasen).",
     "words": [
      {
       "w": "覚えます",
       "r": "oboemasu",
       "f": "retenir, mémoriser",
       "t": "Situations durables"
      },
      {
       "w": "忘れます",
       "r": "wasuremasu",
       "f": "oublier",
       "t": "Situations durables"
      },
      {
       "w": "番号",
       "r": "bangō",
       "f": "numéro",
       "t": "Situations durables"
      },
      {
       "w": "電話番号",
       "r": "denwa bangō",
       "f": "numéro de téléphone",
       "t": "Situations durables"
      },
      {
       "w": "住所",
       "r": "jūsho",
       "f": "adresse",
       "t": "Situations durables"
      }
     ]
    },
    {
     "id": "jp308c",
     "lv": 8,
     "title": "Depuis combien de temps",
     "speak": true,
     "base": "前から (mae kara) = depuis (litt. depuis ... avant). 三年前から (sannenmaekara) = depuis trois ans.",
     "fr": "Je pratique l'aïkido depuis trois ans.",
     "target": "三年前から合気道をしています",
     "alts": [
      "3年前から合気道をしています",
      "さんねんまえからあいきどうをしています"
     ],
     "r": "sannen mae kara aikidō o shite imasu",
     "explain": "Une action commencée et qui continue : ています (teimasu). 合気道をしています (aikidō o shiteimasu) = je pratique l'aïkido.",
     "words": [
      {
       "w": "〜年",
       "r": "nen",
       "f": "an, année (après un nombre)",
       "t": "Situations durables"
      },
      {
       "w": "前から",
       "r": "mae kara",
       "f": "depuis",
       "t": "Situations durables"
      },
      {
       "w": "黒帯",
       "r": "kuro obi",
       "f": "ceinture noire",
       "t": "Situations durables"
      },
      {
       "w": "段",
       "r": "dan",
       "f": "grade dan",
       "t": "Situations durables"
      }
     ]
    },
    {
     "id": "jp309a",
     "lv": 9,
     "title": "Ce que j'ai fait",
     "quiz": true,
     "base": "と (to) après une personne = avec. 友達と (tomodachi to) = avec un ami.",
     "ex": "週末は友達と映画を見ました。",
     "exr": "Shūmatsu wa tomodachi to eiga o mimashita.",
     "q": "Qu'a fait la personne ?",
     "options": [
      "Elle a vu un film avec un ami.",
      "Elle a vu un film seule.",
      "Elle verra un film avec un ami."
     ],
     "answer": 0,
     "explain": "週末 (しゅうまつ, shūmatsu) = week-end. 見ました (mimashita) = a vu. 映画 (えいが, eiga) = film.",
     "words": [
      {
       "w": "映画館",
       "r": "eigakan",
       "f": "cinéma (salle)",
       "t": "Mon week-end"
      },
      {
       "w": "買い物",
       "r": "kaimono",
       "f": "courses, shopping",
       "t": "Mon week-end"
      },
      {
       "w": "公園",
       "r": "kōen",
       "f": "parc",
       "t": "Mon week-end"
      },
      {
       "w": "散歩",
       "r": "sanpo",
       "f": "promenade",
       "t": "Mon week-end"
      },
      {
       "w": "〜と",
       "r": "to",
       "f": "avec (une personne)",
       "t": "Mon week-end"
      }
     ]
    },
    {
     "id": "jp309b",
     "lv": 9,
     "title": "Comment c'était ?",
     "quiz": true,
     "base": "Passé : nom ou adjectif en な (na) + でした (deshita) ; adjectif en い (i) : 〜かったです (katta desu).",
     "ex": "旅行はどうでしたか。…とても ___。",
     "exr": "Ryokō wa dō deshita ka. ... Totemo ___.",
     "q": "« Comment était le voyage ? Très sympa. » Que mets-tu ?",
     "options": [
      "楽しかったです (tanoshikatta desu)",
      "楽しいでした (tanoshii deshita)",
      "楽しかったでした (tanoshikatta deshita)"
     ],
     "answer": 0,
     "explain": "楽しい (たのしい, tanoshii) → 楽しかったです (tanoshikatta desu). Un seul marqueur de passé suffit.",
     "words": [
      {
       "w": "旅行",
       "r": "ryokō",
       "f": "voyage",
       "t": "Mon week-end"
      },
      {
       "w": "楽しい",
       "r": "tanoshii",
       "f": "agréable, amusant",
       "t": "Mon week-end"
      },
      {
       "w": "どうでしたか",
       "r": "dō deshita ka",
       "f": "comment c'était ?",
       "t": "Mon week-end"
      },
      {
       "w": "大変",
       "r": "taihen",
       "f": "dur, pénible",
       "t": "Mon week-end"
      },
      {
       "w": "有名",
       "r": "yūmei",
       "f": "célèbre",
       "t": "Mon week-end"
      }
     ]
    },
    {
     "id": "jp309c",
     "lv": 9,
     "title": "Raconter une sortie",
     "speak": true,
     "base": "Lieu + に (ni) + 行きました (ikimashita) = je suis allé à ...",
     "fr": "Le week-end dernier, je suis allé à Bruges.",
     "target": "先週末はブルージュに行きました",
     "alts": [
      "先週末ブルージュに行きました",
      "せんしゅうまつはブルージュにいきました"
     ],
     "r": "senshūmatsu wa Burūju ni ikimashita",
     "explain": "先週末 (せんしゅうまつ, senshūmatsu) = le week-end dernier. Les villes étrangères s'écrivent en katakana.",
     "words": [
      {
       "w": "先週末",
       "r": "senshūmatsu",
       "f": "le week-end dernier",
       "t": "Mon week-end"
      },
      {
       "w": "海",
       "r": "umi",
       "f": "mer",
       "t": "Mon week-end"
      },
      {
       "w": "山",
       "r": "yama",
       "f": "montagne",
       "t": "Mon week-end"
      },
      {
       "w": "美術館",
       "r": "bijutsukan",
       "f": "musée d'art",
       "t": "Mon week-end"
      }
     ]
    },
    {
     "id": "jp310a",
     "lv": 10,
     "title": "J'adore",
     "quiz": true,
     "base": "Aimer = が好きです (ga suki desu). On dit 料理が好き (ryōri ga suki), avec が (ga), pas を (o).",
     "ex": "私は日本料理が大好きです。",
     "exr": "Watashi wa Nihon ryōri ga daisuki desu.",
     "q": "Que dit cette personne ?",
     "options": [
      "J'adore la cuisine japonaise.",
      "Je n'aime pas la cuisine japonaise.",
      "Je sais cuisiner japonais."
     ],
     "answer": 0,
     "explain": "大好き (だいすき, daisuki) = adorer. 嫌い (きらい, kirai) = ne pas aimer, à dire avec douceur.",
     "words": [
      {
       "w": "好き",
       "r": "suki",
       "f": "aimer, apprécier",
       "t": "Goûts et envies"
      },
      {
       "w": "大好き",
       "r": "daisuki",
       "f": "adorer",
       "t": "Goûts et envies"
      },
      {
       "w": "嫌い",
       "r": "kirai",
       "f": "ne pas aimer",
       "t": "Goûts et envies"
      },
      {
       "w": "料理",
       "r": "ryōri",
       "f": "cuisine, plat",
       "t": "Goûts et envies"
      },
      {
       "w": "上手",
       "r": "jōzu",
       "f": "doué, habile",
       "t": "Goûts et envies"
      },
      {
       "w": "下手",
       "r": "heta",
       "f": "pas doué",
       "t": "Goûts et envies"
      }
     ]
    },
    {
     "id": "jp310b",
     "lv": 10,
     "title": "Vouloir faire : たい (tai)",
     "quiz": true,
     "base": "Envie : verbe sans ます (masu) + たいです (tai desu). 行きます (ikimasu) → 行きたいです (ikitai desu).",
     "ex": "いつか京都に ___。",
     "exr": "Itsuka Kyōto ni ___.",
     "q": "« Un jour, je veux aller à Kyoto. » Que mets-tu ?",
     "options": [
      "行きたいです (ikitai desu)",
      "行きますたい (ikimasutai)",
      "行くたいです (ikutai desu)"
     ],
     "answer": 0,
     "explain": "行き (iki) + たい (tai) + です (desu). Ça se conjugue comme un adjectif en い (i) : 行きたくないです (ikitakunai desu) = je ne veux pas y aller.",
     "words": [
      {
       "w": "いつか",
       "r": "itsuka",
       "f": "un jour (futur)",
       "t": "Goûts et envies"
      },
      {
       "w": "〜たい",
       "r": "tai",
       "f": "vouloir faire ...",
       "t": "Goûts et envies"
      },
      {
       "w": "夢",
       "r": "yume",
       "f": "rêve",
       "t": "Goûts et envies"
      },
      {
       "w": "将来",
       "r": "shōrai",
       "f": "avenir",
       "t": "Goûts et envies"
      },
      {
       "w": "留学",
       "r": "ryūgaku",
       "f": "études à l'étranger",
       "t": "Goûts et envies"
      }
     ]
    },
    {
     "id": "jp310c",
     "lv": 10,
     "title": "Vouloir un objet",
     "speak": true,
     "base": "Pour un objet : が欲しいです (ga hoshii desu). Pour une action : 〜たいです (tai desu).",
     "fr": "Je veux une nouvelle imprimante.",
     "target": "新しいプリンターが欲しいです",
     "alts": [
      "あたらしいプリンターがほしいです",
      "新しいプリンターがほしいです"
     ],
     "r": "atarashii purintā ga hoshii desu",
     "explain": "欲しい (ほしい, hoshii) = vouloir (une chose). Avec が (ga), comme 好き (suki).",
     "words": [
      {
       "w": "欲しい",
       "r": "hoshii",
       "f": "vouloir (un objet)",
       "t": "Goûts et envies"
      },
      {
       "w": "買います",
       "r": "kaimasu",
       "f": "acheter",
       "t": "Goûts et envies"
      },
      {
       "w": "値段",
       "r": "nedan",
       "f": "prix",
       "t": "Goûts et envies"
      },
      {
       "w": "特に",
       "r": "toku ni",
       "f": "surtout, en particulier",
       "t": "Goûts et envies"
      },
      {
       "w": "もっと",
       "r": "motto",
       "f": "plus, davantage",
       "t": "Goûts et envies"
      }
     ]
    }
   ],
   "exam": {
    "kind": "quiz",
    "pass": 12,
    "items": [
     {
      "ex": "金曜日の夜は道場で稽古です。",
      "exr": "Kin'yōbi no yoru wa dōjō de keiko desu.",
      "q": "Quand est l'entraînement ?",
      "options": [
       "Vendredi soir",
       "Lundi soir",
       "Vendredi matin"
      ],
      "answer": 0
     },
     {
      "ex": "A：何曜日に来ますか。B：水曜日に来ます。",
      "exr": "A: Nan'yōbi ni kimasu ka. B: Suiyōbi ni kimasu.",
      "q": "Quand vient B ?",
      "options": [
       "Mercredi",
       "Jeudi",
       "Mardi"
      ],
      "answer": 0
     },
     {
      "ex": "兄が二人います。",
      "exr": "Ani ga futari imasu.",
      "q": "Que dit cette personne ?",
      "options": [
       "J'ai deux grands frères.",
       "J'ai deux petits frères.",
       "Mon frère a deux enfants."
      ],
      "answer": 0
     },
     {
      "ex": "お母さんはお元気ですか。",
      "exr": "Okāsan wa ogenki desu ka.",
      "q": "De qui parle-t-on ?",
      "options": [
       "De la mère de l'autre personne",
       "De ma propre mère",
       "De la grand-mère"
      ],
      "answer": 0
     },
     {
      "ex": "晩ご飯を食べて、テレビを見ます。",
      "exr": "Bangohan o tabete, terebi o mimasu.",
      "q": "Dans quel ordre ?",
      "options": [
       "Dîner, puis télé",
       "Télé, puis dîner",
       "Petit-déjeuner, puis télé"
      ],
      "answer": 0
     },
     {
      "ex": "今、上司と電話しています。",
      "exr": "Ima, jōshi to denwa shite imasu.",
      "q": "Que fait la personne ?",
      "options": [
       "Elle est au téléphone avec son chef.",
       "Elle va appeler son chef.",
       "Elle a appelé un collègue."
      ],
      "answer": 0
     },
     {
      "ex": "昨日は ___。",
      "exr": "Kinō wa ___.",
      "q": "« Hier, il faisait beau. » Que mets-tu ?",
      "options": [
       "晴れでした (hare deshita)",
       "晴れかったです (harekatta desu)",
       "晴れいでした (harei deshita)"
      ],
      "answer": 0
     },
     {
      "ex": "傘は窓の横にあります。",
      "exr": "Kasa wa mado no yoko ni arimasu.",
      "q": "Où est le parapluie ?",
      "options": [
       "À côté de la fenêtre",
       "Sous la fenêtre",
       "Devant la porte"
      ],
      "answer": 0
     },
     {
      "ex": "公園に子供が ___。",
      "exr": "Kōen ni kodomo ga ___.",
      "q": "« Il y a des enfants au parc. » Que mets-tu ?",
      "options": [
       "います (imasu)",
       "あります (arimasu)",
       "でした (deshita)"
      ],
      "answer": 0
     },
     {
      "ex": "橋を渡って、左に曲がってください。",
      "exr": "Hashi o watatte, hidari ni magatte kudasai.",
      "q": "Que faut-il faire ?",
      "options": [
       "Traverser le pont, puis tourner à gauche",
       "Tourner à gauche avant le pont",
       "Traverser le pont, puis tourner à droite"
      ],
      "answer": 0
     },
     {
      "ex": "ここで ___ ください。",
      "exr": "Koko de ___ kudasai.",
      "q": "« Arrête-toi ici, s'il te plaît. » Que mets-tu ?",
      "options": [
       "止まって (tomatte)",
       "止まりて (とまりて)",
       "止まて (tomate)"
      ],
      "answer": 0
     },
     {
      "ex": "田中さんの電話番号を知っていますか。",
      "exr": "Tanaka san no denwa bangō o shitte imasu ka.",
      "q": "Que demande-t-on ?",
      "options": [
       "Tu connais le numéro de Tanaka ?",
       "Tu as appelé Tanaka ?",
       "Tanaka a ton numéro ?"
      ],
      "answer": 0
     },
     {
      "ex": "A：週末はどうでしたか。B：海に行きました。楽しかったです。",
      "exr": "A: Shūmatsu wa dō deshita ka. B: Umi ni ikimashita. Tanoshikatta desu.",
      "q": "Qu'a fait B ?",
      "options": [
       "Il est allé à la mer, c'était sympa.",
       "Il est allé à la montagne.",
       "Il est resté chez lui, c'était ennuyeux."
      ],
      "answer": 0
     },
     {
      "ex": "私は料理が ___ です。",
      "exr": "Watashi wa ryōri ga ___ desu.",
      "q": "« Je suis nul en cuisine. » Que mets-tu ?",
      "options": [
       "下手 (heta)",
       "上手 (jōzu)",
       "好き (suki)"
      ],
      "answer": 0
     },
     {
      "ex": "日本で桜を見たいです。",
      "exr": "Nihon de sakura o mitai desu.",
      "q": "Que veut faire cette personne ?",
      "options": [
       "Voir les cerisiers en fleur au Japon",
       "Planter des cerisiers",
       "Voir le Japon en hiver"
      ],
      "answer": 0
     }
    ]
   }
  },
  {
   "n": 4,
   "key": "vjp4",
   "name": "Autonome",
   "verb": "Se débrouiller seul en voyage et au travail",
   "kanji": "自",
   "color": "--fin",
   "levels": [
    "Train et shinkansen",
    "Hôtel et ryokan",
    "Chez le médecin",
    "Les règles du dojo",
    "Réunion de travail",
    "Téléphone et mails",
    "La forme du dictionnaire",
    "Comparer",
    "Expériences",
    "Conseils et obligations"
   ],
   "intro": "Tu voyages seul (train, hôtel, médecin), tu respectes les règles du dojo, tu donnes ton avis en réunion et tu gères un appel pro. Tu compares, tu racontes tes expériences, tu conseilles. Examen : 15 questions inédites, 12 pour passer.",
   "lessons": [
    {
     "id": "jp401a",
     "lv": 1,
     "title": "La correspondance",
     "quiz": true,
     "base": "乗り換えます (のりかえます, norikaemasu) = changer de train. 乗り換え (norikae) = la correspondance.",
     "ex": "東京で乗り換えてください。",
     "exr": "Tōkyō de norikaete kudasai.",
     "q": "Que faut-il faire à Tokyo ?",
     "options": [
      "Changer de train",
      "Descendre et sortir de la gare",
      "Acheter un billet"
     ],
     "answer": 0,
     "explain": "乗り換えてください (norikaete kudasai) = change de train, s'il te plaît. Suis les panneaux 乗り換え (norikae) (en jaune ou orange selon les gares).",
     "words": [
      {
       "w": "乗り換え",
       "r": "norikae",
       "f": "correspondance",
       "t": "Train et shinkansen"
      },
      {
       "w": "乗ります",
       "r": "norimasu",
       "f": "monter (dans un transport), prendre",
       "t": "Train et shinkansen"
      },
      {
       "w": "改札",
       "r": "kaisatsu",
       "f": "portique de contrôle des billets",
       "t": "Train et shinkansen"
      },
      {
       "w": "終電",
       "r": "shūden",
       "f": "dernier train",
       "t": "Train et shinkansen"
      },
      {
       "w": "遅れ",
       "r": "okure",
       "f": "retard",
       "t": "Train et shinkansen"
      }
     ]
    },
    {
     "id": "jp401b",
     "lv": 1,
     "title": "Combien de temps ?",
     "quiz": true,
     "base": "かかります (kakarimasu) = prendre (du temps, de l'argent). Pour une durée approximative : どのくらい (dono kurai) et ぐらい (gurai).",
     "ex": "京都まで新幹線で ___ かかりますか。",
     "exr": "Kyōto made shinkansen de ___ kakarimasu ka.",
     "q": "« Combien de temps faut-il jusqu'à Kyoto en shinkansen ? » Que mets-tu ?",
     "options": [
      "どのくらい (dono kurai)",
      "どこ (doko)",
      "どちら (dochira)"
     ],
     "answer": 0,
     "explain": "どのくらい (dono kurai) = combien, à peu près. Réponse : 二時間ぐらいかかります (nijikanguraikakarimasu) (environ deux heures).",
     "words": [
      {
       "w": "かかります",
       "r": "kakarimasu",
       "f": "prendre (du temps, de l'argent)",
       "t": "Train et shinkansen"
      },
      {
       "w": "どのくらい",
       "r": "dono kurai",
       "f": "combien (environ) ?",
       "t": "Train et shinkansen"
      },
      {
       "w": "〜時間",
       "r": "jikan",
       "f": "... heure(s) de durée",
       "t": "Train et shinkansen"
      },
      {
       "w": "ぐらい",
       "r": "gurai",
       "f": "environ",
       "t": "Train et shinkansen"
      },
      {
       "w": "片道",
       "r": "katamichi",
       "f": "aller simple",
       "t": "Train et shinkansen"
      },
      {
       "w": "往復",
       "r": "ōfuku",
       "f": "aller-retour",
       "t": "Train et shinkansen"
      }
     ]
    },
    {
     "id": "jp401c",
     "lv": 1,
     "title": "Acheter un billet",
     "speak": true,
     "base": "〜枚 (まい, mai) compte les objets plats : billets, feuilles, tickets.",
     "fr": "Un aller simple pour Osaka, s'il vous plaît.",
     "target": "大阪まで片道一枚お願いします",
     "alts": [
      "大阪まで片道1枚お願いします",
      "おおさかまでかたみちいちまいおねがいします"
     ],
     "r": "Ōsaka made katamichi ichimai onegaishimasu",
     "explain": "大阪まで (ōsakamade) (jusqu'à Osaka) 片道 (katamichi) (aller simple) 一枚 (ichimai) (un billet). Au guichet, ajoute 指定席で (shiteiseki de) si tu veux une place réservée.",
     "words": [
      {
       "w": "〜枚",
       "r": "mai",
       "f": "(compteur) objets plats, billets",
       "t": "Train et shinkansen"
      },
      {
       "w": "指定席",
       "r": "shiteiseki",
       "f": "place réservée",
       "t": "Train et shinkansen"
      },
      {
       "w": "自由席",
       "r": "jiyūseki",
       "f": "place non réservée",
       "t": "Train et shinkansen"
      },
      {
       "w": "窓側",
       "r": "madogawa",
       "f": "côté fenêtre",
       "t": "Train et shinkansen"
      },
      {
       "w": "通路側",
       "r": "tsūrogawa",
       "f": "côté couloir",
       "t": "Train et shinkansen"
      }
     ]
    },
    {
     "id": "jp402a",
     "lv": 2,
     "title": "L'heure d'arrivée",
     "quiz": true,
     "base": "Beaucoup de mots d'hôtel viennent de l'anglais : チェックイン (chekkuin), チェックアウト (chekkuauto).",
     "ex": "チェックインは三時からです。",
     "exr": "Chekkuin wa sanji kara desu.",
     "q": "Quand peut-on s'enregistrer ?",
     "options": [
      "À partir de 15 h",
      "Jusqu'à 15 h",
      "À partir de 13 h"
     ],
     "answer": 0,
     "explain": "三時から (sanjikara) = à partir de 3 h (de l'après-midi, ici). Les hôtels japonais respectent l'heure à la minute.",
     "words": [
      {
       "w": "チェックイン",
       "r": "chekkuin",
       "f": "enregistrement (hôtel)",
       "t": "Hôtel et ryokan"
      },
      {
       "w": "チェックアウト",
       "r": "chekkuauto",
       "f": "départ (hôtel)",
       "t": "Hôtel et ryokan"
      },
      {
       "w": "予約",
       "r": "yoyaku",
       "f": "réservation",
       "t": "Hôtel et ryokan"
      },
      {
       "w": "旅館",
       "r": "ryokan",
       "f": "auberge traditionnelle",
       "t": "Hôtel et ryokan"
      },
      {
       "w": "温泉",
       "r": "onsen",
       "f": "source chaude, bains",
       "t": "Hôtel et ryokan"
      },
      {
       "w": "浴衣",
       "r": "yukata",
       "f": "kimono léger (été, ryokan)",
       "t": "Hôtel et ryokan"
      }
     ]
    },
    {
     "id": "jp402b",
     "lv": 2,
     "title": "Je peux ... ? : てもいいですか (temoii desu ka)",
     "quiz": true,
     "base": "Demander la permission : verbe en て (te) + もいいですか (moii desu ka).",
     "ex": "荷物をここに ___ もいいですか。",
     "exr": "Nimotsu o koko ni ___ mo ii desu ka.",
     "q": "« Je peux laisser mes bagages ici ? » Que mets-tu ?",
     "options": [
      "置いて (oite)",
      "置き (oki)",
      "置く (oku)"
     ],
     "answer": 0,
     "explain": "置きます (okimasu) (おきます (okimasu), poser) → 置いて (oite). Réponse positive : どうぞ (dōzo). Refus poli : すみません (sumimasen)、ちょっと (chotto)…",
     "words": [
      {
       "w": "荷物",
       "r": "nimotsu",
       "f": "bagages",
       "t": "Hôtel et ryokan"
      },
      {
       "w": "置きます",
       "r": "okimasu",
       "f": "poser, laisser",
       "t": "Hôtel et ryokan"
      },
      {
       "w": "写真",
       "r": "shashin",
       "f": "photo",
       "t": "Hôtel et ryokan"
      },
      {
       "w": "撮ります",
       "r": "torimasu",
       "f": "prendre (une photo)",
       "t": "Hôtel et ryokan"
      },
      {
       "w": "預かります",
       "r": "azukarimasu",
       "f": "garder (en dépôt)",
       "t": "Hôtel et ryokan"
      }
     ]
    },
    {
     "id": "jp402c",
     "lv": 2,
     "title": "Ta réservation",
     "speak": true,
     "base": "で (de) marque le moyen ou la base : 名前で (namae de) = au nom de.",
     "fr": "J'ai réservé au nom de João.",
     "target": "ジョアンの名前で予約しています",
     "alts": [
      "ジョアンのなまえでよやくしています",
      "ジョアンの名前で予約しました"
     ],
     "r": "Joan no namae de yoyaku shite imasu",
     "explain": "予約しています (yoyakushiteimasu) = j'ai une réservation (situation en cours). On te demandera ton passeport : パスポート (pasupōto).",
     "words": [
      {
       "w": "〜の名前で",
       "r": "no namae de",
       "f": "au nom de",
       "t": "Hôtel et ryokan"
      },
      {
       "w": "一泊",
       "r": "ippaku",
       "f": "une nuit (d'hôtel)",
       "t": "Hôtel et ryokan"
      },
      {
       "w": "朝食",
       "r": "chōshoku",
       "f": "petit-déjeuner (à l'hôtel)",
       "t": "Hôtel et ryokan"
      },
      {
       "w": "大浴場",
       "r": "daiyokujō",
       "f": "grand bain commun",
       "t": "Hôtel et ryokan"
      },
      {
       "w": "布団",
       "r": "futon",
       "f": "futon (matelas)",
       "t": "Hôtel et ryokan"
      }
     ]
    },
    {
     "id": "jp403a",
     "lv": 3,
     "title": "Les symptômes",
     "quiz": true,
     "base": "〜があります (gaarimasu) pour la fièvre ou la toux, 〜が痛いです (ga itai desu) pour une douleur.",
     "ex": "熱があって、喉が痛いです。",
     "exr": "Netsu ga atte, nodo ga itai desu.",
     "q": "Quels sont les symptômes ?",
     "options": [
      "De la fièvre et mal à la gorge",
      "Mal à la tête et à la gorge",
      "De la fièvre et mal au ventre"
     ],
     "answer": 0,
     "explain": "熱 (ねつ, netsu) = fièvre. 喉 (のど, nodo) = gorge. あって (atte) = forme en て (te) de あります (arimasu).",
     "words": [
      {
       "w": "熱",
       "r": "netsu",
       "f": "fièvre",
       "t": "Chez le médecin"
      },
      {
       "w": "喉",
       "r": "nodo",
       "f": "gorge",
       "t": "Chez le médecin"
      },
      {
       "w": "頭",
       "r": "atama",
       "f": "tête",
       "t": "Chez le médecin"
      },
      {
       "w": "お腹",
       "r": "onaka",
       "f": "ventre",
       "t": "Chez le médecin"
      },
      {
       "w": "咳",
       "r": "seki",
       "f": "toux",
       "t": "Chez le médecin"
      },
      {
       "w": "風邪",
       "r": "kaze",
       "f": "rhume",
       "t": "Chez le médecin"
      }
     ]
    },
    {
     "id": "jp403b",
     "lv": 3,
     "title": "Expliquer : んです (n desu)",
     "quiz": true,
     "base": "Pour expliquer ta situation, ajoute んです (n desu) : 頭が痛いんです (atama ga itain desu) = c'est que j'ai mal à la tête. Avec un nom : なんです (nan desu).",
     "ex": "どうしましたか。…お腹が ___。",
     "exr": "Dō shimashita ka. ... Onaka ga ___.",
     "q": "« Qu'est-ce qui ne va pas ? C'est que j'ai mal au ventre. » Que mets-tu ?",
     "options": [
      "痛いんです (itain desu)",
      "痛いなんです (itainan desu)",
      "痛くないんです (itakunain desu)"
     ],
     "answer": 0,
     "explain": "Adjectif en い (i) + んです (n desu) directement. Nom ou adjectif en な (na) : なんです (nan desu) (風邪なんです (kazenan desu) = c'est un rhume).",
     "words": [
      {
       "w": "どうしましたか",
       "r": "dō shimashita ka",
       "f": "qu'est-ce qui ne va pas ?",
       "t": "Chez le médecin"
      },
      {
       "w": "気分",
       "r": "kibun",
       "f": "état, humeur",
       "t": "Chez le médecin"
      },
      {
       "w": "気分が悪い",
       "r": "kibun ga warui",
       "f": "se sentir mal",
       "t": "Chez le médecin"
      },
      {
       "w": "吐き気",
       "r": "hakike",
       "f": "nausée",
       "t": "Chez le médecin"
      },
      {
       "w": "怪我",
       "r": "kega",
       "f": "blessure",
       "t": "Chez le médecin"
      }
     ]
    },
    {
     "id": "jp403c",
     "lv": 3,
     "title": "Depuis hier",
     "speak": true,
     "base": "から (kara) après un moment = depuis.",
     "fr": "J'ai de la fièvre depuis hier.",
     "target": "昨日から熱があります",
     "alts": [
      "きのうからねつがあります",
      "昨日から熱が出ています"
     ],
     "r": "kinō kara netsu ga arimasu",
     "explain": "昨日から (きのうから, kinōkara) = depuis hier. Montre aussi ta carte d'assurance si tu en as une.",
     "words": [
      {
       "w": "薬局",
       "r": "yakkyoku",
       "f": "pharmacie",
       "t": "Chez le médecin"
      },
      {
       "w": "保険証",
       "r": "hokenshō",
       "f": "carte d'assurance maladie",
       "t": "Chez le médecin"
      },
      {
       "w": "診察",
       "r": "shinsatsu",
       "f": "consultation médicale",
       "t": "Chez le médecin"
      },
      {
       "w": "受付",
       "r": "uketsuke",
       "f": "accueil, réception",
       "t": "Chez le médecin"
      },
      {
       "w": "救急車",
       "r": "kyūkyūsha",
       "f": "ambulance",
       "t": "Chez le médecin"
      }
     ]
    },
    {
     "id": "jp404a",
     "lv": 4,
     "title": "Interdit : てはいけません (te wa ikemasen)",
     "quiz": true,
     "base": "Verbe en て (te) + はいけません (haikemasen) = il est interdit de.",
     "ex": "道場の中で靴を履いてはいけません。",
     "exr": "Dōjō no naka de kutsu o haite wa ikemasen.",
     "q": "Quelle est la règle ?",
     "options": [
      "Interdit de porter des chaussures dans le dojo",
      "Il faut enlever ses chaussettes",
      "On peut garder ses chaussures"
     ],
     "answer": 0,
     "explain": "履きます (はきます, hakimasu) = porter, mettre (chaussures, pantalon). 履いてはいけません (haitehaikemasen) = interdit de les porter.",
     "words": [
      {
       "w": "〜てはいけません",
       "r": "te wa ikemasen",
       "f": "il est interdit de ...",
       "t": "Les règles du dojo"
      },
      {
       "w": "履きます",
       "r": "hakimasu",
       "f": "mettre (chaussures, pantalon)",
       "t": "Les règles du dojo"
      },
      {
       "w": "脱ぎます",
       "r": "nugimasu",
       "f": "enlever (vêtement, chaussures)",
       "t": "Les règles du dojo"
      },
      {
       "w": "礼儀",
       "r": "reigi",
       "f": "étiquette, politesse",
       "t": "Les règles du dojo"
      },
      {
       "w": "畳",
       "r": "tatami",
       "f": "tatami",
       "t": "Les règles du dojo"
      }
     ]
    },
    {
     "id": "jp404b",
     "lv": 4,
     "title": "Ne fais pas : ないでください (naide kudasai)",
     "quiz": true,
     "base": "Forme en ない (nai) : 話します (hanashimasu) → 話さない (hanasanai), 見ます (mimasu) → 見ない (minai), します (shimasu) → しない (shinai). Puis ないでください (naide kudasai) = ne ... pas, s'il te plaît.",
     "ex": "稽古中は ___ でください。",
     "exr": "Keikochū wa ___ de kudasai.",
     "q": "« Pendant l'entraînement, ne parle pas, s'il te plaît. » Que mets-tu ?",
     "options": [
      "話さない (hanasanai)",
      "話しない (hanashinai)",
      "話すない (hanasunai)"
     ],
     "answer": 0,
     "explain": "話します (hanashimasu) (groupe 1) : す (su) → さ (sa) + ない (nai) = 話さない (hanasanai). Groupe 2 : 見ます (mimasu) → 見ない (minai).",
     "words": [
      {
       "w": "〜ないでください",
       "r": "naide kudasai",
       "f": "ne ... pas, s'il te plaît",
       "t": "Les règles du dojo"
      },
      {
       "w": "〜中",
       "r": "chū",
       "f": "pendant (ex. 稽古中)",
       "t": "Les règles du dojo"
      },
      {
       "w": "話します",
       "r": "hanashimasu",
       "f": "parler",
       "t": "Les règles du dojo"
      },
      {
       "w": "指輪",
       "r": "yubiwa",
       "f": "bague",
       "t": "Les règles du dojo"
      },
      {
       "w": "外します",
       "r": "hazushimasu",
       "f": "retirer (bijou, montre)",
       "t": "Les règles du dojo"
      }
     ]
    },
    {
     "id": "jp404c",
     "lv": 4,
     "title": "Demander à s'entraîner",
     "speak": true,
     "base": "て (te) + もいいですか (moii desu ka), avec します (shimasu) : して (shite).",
     "fr": "Je peux m'entraîner avec vous ?",
     "target": "一緒に稽古してもいいですか",
     "alts": [
      "いっしょにけいこしてもいいですか",
      "一緒に稽古してもよろしいですか"
     ],
     "r": "issho ni keiko shite mo ii desu ka",
     "explain": "Parfait en stage ou dans un dojo à l'étranger. Réponse typique : どうぞ (dōzo)、どうぞ (dōzo).",
     "words": [
      {
       "w": "投げ技",
       "r": "nagewaza",
       "f": "technique de projection",
       "t": "Les règles du dojo"
      },
      {
       "w": "固め技",
       "r": "katamewaza",
       "f": "technique d'immobilisation",
       "t": "Les règles du dojo"
      },
      {
       "w": "気をつけて",
       "r": "ki o tsukete",
       "f": "fais attention",
       "t": "Les règles du dojo"
      },
      {
       "w": "型",
       "r": "kata",
       "f": "forme, enchaînement codifié",
       "t": "Les règles du dojo"
      }
     ]
    },
    {
     "id": "jp405a",
     "lv": 5,
     "title": "Une question",
     "quiz": true,
     "base": "〜について (ni tsuite) = à propos de, concernant.",
     "ex": "この資料について質問があります。",
     "exr": "Kono shiryō ni tsuite shitsumon ga arimasu.",
     "q": "Que dit la personne ?",
     "options": [
      "J'ai une question sur ce document.",
      "J'ai fini ce document.",
      "Je n'ai pas de question."
     ],
     "answer": 0,
     "explain": "資料 (しりょう, shiryō) = document de travail. 質問があります (shitsumon ga arimasu) = j'ai une question.",
     "words": [
      {
       "w": "資料",
       "r": "shiryō",
       "f": "document (de travail)",
       "t": "Réunion de travail"
      },
      {
       "w": "質問",
       "r": "shitsumon",
       "f": "question",
       "t": "Réunion de travail"
      },
      {
       "w": "〜について",
       "r": "ni tsuite",
       "f": "à propos de, concernant",
       "t": "Réunion de travail"
      },
      {
       "w": "説明",
       "r": "setsumei",
       "f": "explication",
       "t": "Réunion de travail"
      },
      {
       "w": "会議室",
       "r": "kaigishitsu",
       "f": "salle de réunion",
       "t": "Réunion de travail"
      }
     ]
    },
    {
     "id": "jp405b",
     "lv": 5,
     "title": "Donner son avis : と思います (to omoimasu)",
     "quiz": true,
     "base": "Phrase en forme neutre + と思います (to omoimasu) = je pense que ...",
     "ex": "このデータは正しくない ___ 思います。",
     "exr": "Kono dēta wa tadashikunai ___ omoimasu.",
     "q": "« Je pense que ces données ne sont pas correctes. » Que mets-tu ?",
     "options": [
      "と (to)",
      "を (o)",
      "が (ga)"
     ],
     "answer": 0,
     "explain": "と (to) cite ta pensée. 正しくない (tadashikunai) = forme neutre de 正しくないです (tadashikunai desu) : pas de です (desu) avant と思います (to omoimasu).",
     "words": [
      {
       "w": "思います",
       "r": "omoimasu",
       "f": "penser",
       "t": "Réunion de travail"
      },
      {
       "w": "正しい",
       "r": "tadashii",
       "f": "correct, juste",
       "t": "Réunion de travail"
      },
      {
       "w": "問題",
       "r": "mondai",
       "f": "problème",
       "t": "Réunion de travail"
      },
      {
       "w": "意見",
       "r": "iken",
       "f": "avis, opinion",
       "t": "Réunion de travail"
      },
      {
       "w": "賛成",
       "r": "sansei",
       "f": "d'accord, pour",
       "t": "Réunion de travail"
      }
     ]
    },
    {
     "id": "jp405c",
     "lv": 5,
     "title": "S'engager sur un délai",
     "speak": true,
     "base": "までに (made ni) = au plus tard (échéance). まで (made) = jusqu'à (durée).",
     "fr": "Je vérifie les données d'ici vendredi.",
     "target": "金曜日までにデータを確認します",
     "alts": [
      "きんようびまでにデータをかくにんします"
     ],
     "r": "kin'yōbi made ni dēta o kakunin shimasu",
     "explain": "金曜日までに (kinyōbimadeni) = d'ici vendredi. 確認します (kakuninshimasu) = je vérifie, je confirme.",
     "words": [
      {
       "w": "〜までに",
       "r": "made ni",
       "f": "d'ici à, avant (échéance)",
       "t": "Réunion de travail"
      },
      {
       "w": "締め切り",
       "r": "shimekiri",
       "f": "date limite",
       "t": "Réunion de travail"
      },
      {
       "w": "報告",
       "r": "hōkoku",
       "f": "compte rendu",
       "t": "Réunion de travail"
      },
      {
       "w": "修正",
       "r": "shūsei",
       "f": "correction",
       "t": "Réunion de travail"
      },
      {
       "w": "完了",
       "r": "kanryō",
       "f": "terminé, achèvement",
       "t": "Réunion de travail"
      }
     ]
    },
    {
     "id": "jp406a",
     "lv": 6,
     "title": "Un instant, s'il vous plaît",
     "quiz": true,
     "base": "Au téléphone, on passe au langage très poli. お (o) + verbe + ください (kudasai) = demande respectueuse.",
     "ex": "少々お待ちください。",
     "exr": "Shōshō omachi kudasai.",
     "q": "Que te dit-on au téléphone ?",
     "options": [
      "Patientez un instant, s'il vous plaît.",
      "Rappelez plus tard, s'il vous plaît.",
      "Parlez plus fort, s'il vous plaît."
     ],
     "answer": 0,
     "explain": "少々 (しょうしょう, shōshō) = un instant, en langage soigné. お待ちください (omachi kudasai) = veuillez patienter.",
     "words": [
      {
       "w": "少々お待ちください",
       "r": "shōshō omachi kudasai",
       "f": "patientez un instant (très poli)",
       "t": "Téléphone et mails"
      },
      {
       "w": "もしもし",
       "r": "moshi moshi",
       "f": "allô",
       "t": "Téléphone et mails"
      },
      {
       "w": "伝言",
       "r": "dengon",
       "f": "message (à transmettre)",
       "t": "Téléphone et mails"
      },
      {
       "w": "折り返し",
       "r": "orikaeshi",
       "f": "rappel (en retour)",
       "t": "Téléphone et mails"
      },
      {
       "w": "席を外しています",
       "r": "seki o hazushite imasu",
       "f": "il n'est pas à son poste",
       "t": "Téléphone et mails"
      }
     ]
    },
    {
     "id": "jp406b",
     "lv": 6,
     "title": "Se présenter : と申します (to mōshimasu)",
     "quiz": true,
     "base": "Au téléphone et en réunion : nom + と申します (もうします, mōshimasu), forme humble de « s'appeler ».",
     "ex": "はじめまして。ジョアン ___ 申します。",
     "exr": "Hajimemashite. Joan ___ mōshimasu.",
     "q": "Quelle particule va dans le trou ?",
     "options": [
      "と (to)",
      "は (wa)",
      "が (ga)"
     ],
     "answer": 0,
     "explain": "ジョアンと申します (joan to mōshimasu) = je m'appelle João (humble). Plus respectueux que ジョアンです (joan desu).",
     "words": [
      {
       "w": "申します",
       "r": "mōshimasu",
       "f": "s'appeler (humble)",
       "t": "Téléphone et mails"
      },
      {
       "w": "お世話になっております",
       "r": "osewa ni natte orimasu",
       "f": "merci pour votre collaboration (début de mail ou d'appel pro)",
       "t": "Téléphone et mails"
      },
      {
       "w": "よろしくお願いいたします",
       "r": "yoroshiku onegai itashimasu",
       "f": "merci d'avance (fin de mail, très poli)",
       "t": "Téléphone et mails"
      },
      {
       "w": "件名",
       "r": "kenmei",
       "f": "objet (d'un mail)",
       "t": "Téléphone et mails"
      },
      {
       "w": "添付",
       "r": "tenpu",
       "f": "pièce jointe",
       "t": "Téléphone et mails"
      }
     ]
    },
    {
     "id": "jp406c",
     "lv": 6,
     "title": "Rappeler plus tard",
     "speak": true,
     "base": "また (mata) = de nouveau. 後でまた (atodemata) = encore une fois, plus tard.",
     "fr": "Je rappellerai plus tard.",
     "target": "後でまた電話します",
     "alts": [
      "あとでまたでんわします",
      "後でまたお電話します",
      "あとでまた電話します"
     ],
     "r": "ato de mata denwa shimasu",
     "explain": "後でまた電話します (ato de mata denwa shimasu). Version plus soignée : 後ほどお電話します (nochihodo odenwa shimasu).",
     "words": [
      {
       "w": "留守番電話",
       "r": "rusuban denwa",
       "f": "répondeur",
       "t": "Téléphone et mails"
      },
      {
       "w": "携帯",
       "r": "keitai",
       "f": "téléphone portable",
       "t": "Téléphone et mails"
      },
      {
       "w": "間違えます",
       "r": "machigaemasu",
       "f": "se tromper",
       "t": "Téléphone et mails"
      },
      {
       "w": "聞こえます",
       "r": "kikoemasu",
       "f": "entendre (être audible)",
       "t": "Téléphone et mails"
      }
     ]
    },
    {
     "id": "jp407a",
     "lv": 7,
     "title": "Le fait de ... : こと (koto)",
     "quiz": true,
     "base": "La forme du dictionnaire est la forme neutre du verbe : 撮ります (torimasu) → 撮る (toru). + こと (koto) = le fait de ...",
     "ex": "私の趣味は写真を撮ることです。",
     "exr": "Watashi no shumi wa shashin o toru koto desu.",
     "q": "Quel est son passe-temps ?",
     "options": [
      "Prendre des photos",
      "Regarder des photos",
      "Acheter des appareils photo"
     ],
     "answer": 0,
     "explain": "撮る (toru) + こと (koto) = le fait de prendre (des photos). Groupe 1 : -ります (rimasu) → -る (ru), -きます (kimasu) → -く (ku), -ぎます (gimasu) → -ぐ (gu).",
     "words": [
      {
       "w": "〜こと",
       "r": "koto",
       "f": "le fait de (verbe → nom)",
       "t": "La forme du dictionnaire"
      },
      {
       "w": "泳ぐ",
       "r": "oyogu",
       "f": "nager",
       "t": "La forme du dictionnaire"
      },
      {
       "w": "走る",
       "r": "hashiru",
       "f": "courir",
       "t": "La forme du dictionnaire"
      },
      {
       "w": "歌う",
       "r": "utau",
       "f": "chanter",
       "t": "La forme du dictionnaire"
      },
      {
       "w": "料理する",
       "r": "ryōri suru",
       "f": "cuisiner",
       "t": "La forme du dictionnaire"
      }
     ]
    },
    {
     "id": "jp407b",
     "lv": 7,
     "title": "Savoir faire : ことができます (koto gadekimasu)",
     "quiz": true,
     "base": "Forme du dictionnaire + ことができます (koto gadekimasu) = pouvoir, savoir faire.",
     "ex": "私は漢字を少し読む ___ できます。",
     "exr": "Watashi wa kanji o sukoshi yomu ___ dekimasu.",
     "q": "« Je sais lire un peu de kanji. » Que mets-tu ?",
     "options": [
      "ことが (koto ga)",
      "のを (noo)",
      "ことを (koto o)"
     ],
     "answer": 0,
     "explain": "読む (yomu) + ことができます (koto gadekimasu). Version courte : 読めます (yomemasu) (forme potentielle), que tu croiseras souvent.",
     "words": [
      {
       "w": "できます",
       "r": "dekimasu",
       "f": "pouvoir, savoir faire",
       "t": "La forme du dictionnaire"
      },
      {
       "w": "漢字",
       "r": "kanji",
       "f": "kanji (caractère chinois)",
       "t": "La forme du dictionnaire"
      },
      {
       "w": "ひらがな",
       "r": "hiragana",
       "f": "hiragana",
       "t": "La forme du dictionnaire"
      },
      {
       "w": "カタカナ",
       "r": "katakana",
       "f": "katakana",
       "t": "La forme du dictionnaire"
      },
      {
       "w": "運転",
       "r": "unten",
       "f": "conduite (voiture)",
       "t": "La forme du dictionnaire"
      }
     ]
    },
    {
     "id": "jp407c",
     "lv": 7,
     "title": "Ton savoir-faire 3D",
     "speak": true,
     "base": "Outil で (de) + objet を (o) + forme du dictionnaire + ことができます (koto gadekimasu).",
     "fr": "Je sais fabriquer des pièces avec mon imprimante.",
     "target": "プリンターで部品を作ることができます",
     "alts": [
      "プリンターでぶひんをつくることができます"
     ],
     "r": "purintā de buhin o tsukuru koto ga dekimasu",
     "explain": "作る (つくる, tsukuru) = forme du dictionnaire de 作ります (tsukurimasu). 部品 (ぶひん, buhin) = pièce détachée.",
     "words": [
      {
       "w": "部品",
       "r": "buhin",
       "f": "pièce (détachée)",
       "t": "La forme du dictionnaire"
      },
      {
       "w": "設計",
       "r": "sekkei",
       "f": "conception technique",
       "t": "La forme du dictionnaire"
      },
      {
       "w": "印刷",
       "r": "insatsu",
       "f": "impression",
       "t": "La forme du dictionnaire"
      },
      {
       "w": "材料",
       "r": "zairyō",
       "f": "matériau",
       "t": "La forme du dictionnaire"
      },
      {
       "w": "作る",
       "r": "tsukuru",
       "f": "fabriquer (forme du dictionnaire)",
       "t": "La forme du dictionnaire"
      }
     ]
    },
    {
     "id": "jp408a",
     "lv": 8,
     "title": "Plus ... que : より (yori)",
     "quiz": true,
     "base": "A は (wa) B より (yori) + adjectif = A est plus ... que B.",
     "ex": "電車はバスより便利です。",
     "exr": "Densha wa basu yori benri desu.",
     "q": "Que compare-t-on ?",
     "options": [
      "Le train est plus pratique que le bus.",
      "Le bus est plus pratique que le train.",
      "Le train est aussi pratique que le bus."
     ],
     "answer": 0,
     "explain": "より (yori) = que (dans une comparaison). Le japonais n'a pas de mot pour « plus » ici : より (yori) suffit.",
     "words": [
      {
       "w": "〜より",
       "r": "yori",
       "f": "que (comparaison)",
       "t": "Comparer"
      },
      {
       "w": "軽い",
       "r": "karui",
       "f": "léger",
       "t": "Comparer"
      },
      {
       "w": "重い",
       "r": "omoi",
       "f": "lourd",
       "t": "Comparer"
      },
      {
       "w": "広い",
       "r": "hiroi",
       "f": "large, spacieux",
       "t": "Comparer"
      },
      {
       "w": "狭い",
       "r": "semai",
       "f": "étroit, petit (espace)",
       "t": "Comparer"
      },
      {
       "w": "安全",
       "r": "anzen",
       "f": "sûr, sécurité",
       "t": "Comparer"
      }
     ]
    },
    {
     "id": "jp408b",
     "lv": 8,
     "title": "Le plus : 一番 (ichiban)",
     "quiz": true,
     "base": "Entre deux : A と (to) B と どちらが〜 (todochira ga) ? → A のほうが〜 (no hō ga). Parmi plusieurs : 〜が一番〜 (ga ichiban).",
     "ex": "この中で、どれが ___ 安いですか。",
     "exr": "Kono naka de, dore ga ___ yasui desu ka.",
     "q": "« Parmi celles-ci, laquelle est la moins chère ? » Que mets-tu ?",
     "options": [
      "一番 (ichiban)",
      "より (yori)",
      "ほうが (hōga)"
     ],
     "answer": 0,
     "explain": "一番 (いちばん, ichiban) = le plus. 一番安い (ichiban yasui) = le meilleur marché. どれ (dore) = lequel parmi plusieurs, どちら (dochira) = lequel des deux.",
     "words": [
      {
       "w": "一番",
       "r": "ichiban",
       "f": "le plus, numéro un",
       "t": "Comparer"
      },
      {
       "w": "どちら",
       "r": "dochira",
       "f": "lequel (des deux) ?",
       "t": "Comparer"
      },
      {
       "w": "どれ",
       "r": "dore",
       "f": "lequel (parmi plusieurs) ?",
       "t": "Comparer"
      },
      {
       "w": "〜のほうが",
       "r": "no hō ga",
       "f": "plutôt ..., davantage",
       "t": "Comparer"
      },
      {
       "w": "同じ",
       "r": "onaji",
       "f": "pareil, le même",
       "t": "Comparer"
      }
     ]
    },
    {
     "id": "jp408c",
     "lv": 8,
     "title": "Comparer deux imprimantes",
     "speak": true,
     "base": "前の (mae no) = l'ancien (litt. celui d'avant). Adjectif en な (na) sans な (na) devant です (desu).",
     "fr": "Cette imprimante est plus silencieuse que l'ancienne.",
     "target": "このプリンターは前のより静かです",
     "alts": [
      "このプリンターはまえのよりしずかです"
     ],
     "r": "kono purintā wa mae no yori shizuka desu",
     "explain": "前のより (mae no yori) = que l'ancienne. 静か (しずか, shizuka) = calme, silencieux.",
     "words": [
      {
       "w": "前の",
       "r": "mae no",
       "f": "l'ancien, le précédent",
       "t": "Comparer"
      },
      {
       "w": "性能",
       "r": "seinō",
       "f": "performances",
       "t": "Comparer"
      },
      {
       "w": "速度",
       "r": "sokudo",
       "f": "vitesse",
       "t": "Comparer"
      },
      {
       "w": "音",
       "r": "oto",
       "f": "bruit, son",
       "t": "Comparer"
      },
      {
       "w": "比べます",
       "r": "kurabemasu",
       "f": "comparer",
       "t": "Comparer"
      }
     ]
    },
    {
     "id": "jp409a",
     "lv": 9,
     "title": "Avoir déjà fait",
     "quiz": true,
     "base": "Forme en た (ta) = forme en て (te) avec a : 登って (nobotte) → 登った (nobotta). + ことがあります (koto gaarimasu) = avoir déjà fait.",
     "ex": "富士山に登ったことがあります。",
     "exr": "Fujisan ni nobotta koto ga arimasu.",
     "q": "Que dit cette personne ?",
     "options": [
      "J'ai déjà gravi le mont Fuji.",
      "Je veux gravir le mont Fuji.",
      "Je n'ai jamais vu le mont Fuji."
     ],
     "answer": 0,
     "explain": "登ったことがあります (nobotta koto ga arimasu) = j'ai déjà grimpé (une expérience de vie). La saison officielle d'ascension : juillet à début septembre.",
     "words": [
      {
       "w": "富士山",
       "r": "Fujisan",
       "f": "mont Fuji",
       "t": "Expériences"
      },
      {
       "w": "登ります",
       "r": "noborimasu",
       "f": "grimper, gravir",
       "t": "Expériences"
      },
      {
       "w": "〜たことがあります",
       "r": "ta koto ga arimasu",
       "f": "avoir déjà fait ...",
       "t": "Expériences"
      },
      {
       "w": "初めて",
       "r": "hajimete",
       "f": "pour la première fois",
       "t": "Expériences"
      },
      {
       "w": "一度も",
       "r": "ichido mo",
       "f": "jamais (avec négation)",
       "t": "Expériences"
      }
     ]
    },
    {
     "id": "jp409b",
     "lv": 9,
     "title": "Jamais : ことがありません (kotogaarimasen)",
     "quiz": true,
     "base": "Au négatif, ことがありません (kotogaarimasen) = je n'ai jamais ... Le verbe reste à la forme en た (ta).",
     "ex": "着物を ___ ことがありません。",
     "exr": "Kimono o ___ koto ga arimasen.",
     "q": "« Je n'ai jamais porté de kimono. » Que mets-tu ?",
     "options": [
      "着た (kita)",
      "着て (kite)",
      "着る (kiru)"
     ],
     "answer": 0,
     "explain": "着ます (kimasu) (きます (kimasu), porter un vêtement) → 着て (kite) → 着た (kita). 着たことがありません (kita koto ga arimasen) = je n'en ai jamais porté.",
     "words": [
      {
       "w": "着物",
       "r": "kimono",
       "f": "kimono",
       "t": "Expériences"
      },
      {
       "w": "着ます",
       "r": "kimasu",
       "f": "porter, mettre (un haut, un kimono)",
       "t": "Expériences"
      },
      {
       "w": "経験",
       "r": "keiken",
       "f": "expérience",
       "t": "Expériences"
      },
      {
       "w": "外国",
       "r": "gaikoku",
       "f": "pays étranger",
       "t": "Expériences"
      },
      {
       "w": "お寺",
       "r": "otera",
       "f": "temple bouddhiste",
       "t": "Expériences"
      },
      {
       "w": "神社",
       "r": "jinja",
       "f": "sanctuaire shinto",
       "t": "Expériences"
      }
     ]
    },
    {
     "id": "jp409c",
     "lv": 9,
     "title": "Pas encore le Japon",
     "speak": true,
     "base": "行きます (ikimasu) → 行って (itte) → 行った (itta) (exception).",
     "fr": "Je ne suis jamais allé au Japon.",
     "target": "日本に行ったことがありません",
     "alts": [
      "にほんにいったことがありません",
      "まだ日本に行ったことがありません"
     ],
     "r": "Nihon ni itta koto ga arimasen",
     "explain": "Variante : まだ日本に行ったことがありません (mada nihon ni itta koto ga arimasen) (je n'y suis pas encore allé).",
     "words": [
      {
       "w": "まだ",
       "r": "mada",
       "f": "pas encore, encore",
       "t": "Expériences"
      },
      {
       "w": "もう",
       "r": "mō",
       "f": "déjà",
       "t": "Expériences"
      },
      {
       "w": "一度",
       "r": "ichido",
       "f": "une fois",
       "t": "Expériences"
      },
      {
       "w": "〜回",
       "r": "kai",
       "f": "... fois (ex. 二回)",
       "t": "Expériences"
      },
      {
       "w": "今度こそ",
       "r": "kondo koso",
       "f": "cette fois, c'est la bonne",
       "t": "Expériences"
      }
     ]
    },
    {
     "id": "jp410a",
     "lv": 10,
     "title": "Tu ferais mieux de",
     "quiz": true,
     "base": "Forme en た (ta) + ほうがいいです (hōgaii desu) = tu ferais mieux de. Au négatif : ないほうがいいです (naihōgaii desu).",
     "ex": "早く寝たほうがいいですよ。",
     "exr": "Hayaku neta hō ga ii desu yo.",
     "q": "Quel conseil donne-t-on ?",
     "options": [
      "Tu ferais mieux de te coucher tôt.",
      "Tu ne dois pas te coucher tôt.",
      "Tu t'es couché tôt."
     ],
     "answer": 0,
     "explain": "寝た (neta) (forme en た (ta) de 寝ます (nemasu)) + ほうがいい (hōgaii). Le よ (yo) final insiste gentiment.",
     "words": [
      {
       "w": "〜たほうがいい",
       "r": "ta hō ga ii",
       "f": "tu ferais mieux de ...",
       "t": "Conseils et obligations"
      },
      {
       "w": "早く",
       "r": "hayaku",
       "f": "tôt, vite",
       "t": "Conseils et obligations"
      },
      {
       "w": "無理",
       "r": "muri",
       "f": "impossible, trop dur",
       "t": "Conseils et obligations"
      },
      {
       "w": "休みます",
       "r": "yasumimasu",
       "f": "se reposer, prendre congé",
       "t": "Conseils et obligations"
      },
      {
       "w": "体",
       "r": "karada",
       "f": "corps, santé",
       "t": "Conseils et obligations"
      }
     ]
    },
    {
     "id": "jp410b",
     "lv": 10,
     "title": "Il faut : なければなりません (nakereba narimasen)",
     "quiz": true,
     "base": "Obligation : forme en ない (nai) sans い (i) + ければなりません (kerebanarimasen). 出す (dasu) → 出さない (dasanai) → 出さなければなりません (dasanakerebanarimasen).",
     "ex": "明日までに報告書を ___。",
     "exr": "Ashita made ni hōkokusho o ___.",
     "q": "« Je dois rendre le rapport d'ici demain. » Que mets-tu ?",
     "options": [
      "出さなければなりません (dasanakerebanarimasen)",
      "出さないでください (dasanaide kudasai)",
      "出してもいいです (dashitemoii desu)"
     ],
     "answer": 0,
     "explain": "出さなければなりません (dasanakerebanarimasen) = je dois rendre. À l'oral, tu entendras le raccourci 出さないと (dasanaito).",
     "words": [
      {
       "w": "出します",
       "r": "dashimasu",
       "f": "rendre, sortir, envoyer",
       "t": "Conseils et obligations"
      },
      {
       "w": "報告書",
       "r": "hōkokusho",
       "f": "rapport (écrit)",
       "t": "Conseils et obligations"
      },
      {
       "w": "〜なければなりません",
       "r": "nakereba narimasen",
       "f": "devoir, il faut",
       "t": "Conseils et obligations"
      },
      {
       "w": "〜なくてもいいです",
       "r": "nakute mo ii desu",
       "f": "pas besoin de ...",
       "t": "Conseils et obligations"
      },
      {
       "w": "必ず",
       "r": "kanarazu",
       "f": "absolument, sans faute",
       "t": "Conseils et obligations"
      }
     ]
    },
    {
     "id": "jp410c",
     "lv": 10,
     "title": "Pas besoin de venir",
     "speak": true,
     "base": "Forme en ない (nai) sans い (i) + くてもいいです (kutemoii desu) = pas besoin de. 来る (kuru) → 来ない (konai) → 来なくてもいいです (konakutemoii desu).",
     "fr": "Tu n'as pas besoin de venir demain.",
     "target": "明日は来なくてもいいです",
     "alts": [
      "あしたはこなくてもいいです",
      "明日は来なくていいです"
     ],
     "r": "ashita wa konakute mo ii desu",
     "explain": "来る (くる, kuru) devient 来ない (こない, konai) : verbe irrégulier, comme する (suru) → しない (shinai).",
     "words": [
      {
       "w": "来る",
       "r": "kuru",
       "f": "venir (forme du dictionnaire)",
       "t": "Conseils et obligations"
      },
      {
       "w": "する",
       "r": "suru",
       "f": "faire (forme du dictionnaire)",
       "t": "Conseils et obligations"
      },
      {
       "w": "心配",
       "r": "shinpai",
       "f": "inquiétude",
       "t": "Conseils et obligations"
      },
      {
       "w": "急ぎます",
       "r": "isogimasu",
       "f": "se dépêcher",
       "t": "Conseils et obligations"
      },
      {
       "w": "遅刻",
       "r": "chikoku",
       "f": "retard (au travail, en cours)",
       "t": "Conseils et obligations"
      }
     ]
    }
   ],
   "exam": {
    "kind": "quiz",
    "pass": 12,
    "items": [
     {
      "ex": "新宿で山手線に乗り換えます。",
      "exr": "Shinjuku de Yamanotesen ni norikaemasu.",
      "q": "Que fait-on à Shinjuku ?",
      "options": [
       "On change pour la ligne Yamanote.",
       "On descend du train.",
       "On achète un billet pour la Yamanote."
      ],
      "answer": 0
     },
     {
      "ex": "東京から大阪まで新幹線で二時間半ぐらいかかります。",
      "exr": "Tōkyō kara Ōsaka made shinkansen de nijikan han gurai kakarimasu.",
      "q": "Combien de temps dure le trajet ?",
      "options": [
       "Environ 2 h 30",
       "Environ 2 h",
       "Environ 12 h 30"
      ],
      "answer": 0
     },
     {
      "ex": "ここで写真を撮っても ___。",
      "exr": "Koko de shashin o totte mo ___.",
      "q": "« Je peux prendre une photo ici ? » Que mets-tu ?",
      "options": [
       "いいですか (ii desu ka)",
       "いけません (ikemasen)",
       "ください (kudasai)"
      ],
      "answer": 0
     },
     {
      "ex": "A：どうしましたか。B：昨日から頭が痛いんです。",
      "exr": "A: Dō shimashita ka. B: Kinō kara atama ga itai n desu.",
      "q": "Qu'est-ce qui ne va pas chez B ?",
      "options": [
       "Il a mal à la tête depuis hier.",
       "Il a eu mal à la tête hier seulement.",
       "Il a de la fièvre depuis hier."
      ],
      "answer": 0
     },
     {
      "ex": "畳の上で靴を ___ はいけません。",
      "exr": "Tatami no ue de kutsu o ___ wa ikemasen.",
      "q": "« Interdit de porter des chaussures sur le tatami. » Que mets-tu ?",
      "options": [
       "履いて (haite)",
       "履き (haki)",
       "履く (haku)"
      ],
      "answer": 0
     },
     {
      "ex": "ここで写真を撮らないでください。",
      "exr": "Koko de shashin o toranaide kudasai.",
      "q": "Que te demande-t-on ?",
      "options": [
       "Ne prends pas de photo ici.",
       "Prends une photo ici.",
       "Tu peux prendre une photo ici."
      ],
      "answer": 0
     },
     {
      "ex": "この計画について、どう思いますか。",
      "exr": "Kono keikaku ni tsuite, dō omoimasu ka.",
      "q": "Que demande-t-on ?",
      "options": [
       "Ton avis sur ce plan",
       "La date de ce plan",
       "Qui a fait ce plan"
      ],
      "answer": 0
     },
     {
      "ex": "締め切りは来週の月曜日です。",
      "exr": "Shimekiri wa raishū no getsuyōbi desu.",
      "q": "Quelle est la date limite ?",
      "options": [
       "Lundi prochain",
       "Ce lundi",
       "Lundi dernier"
      ],
      "answer": 0
     },
     {
      "ex": "申し訳ありません。田中は今、席を外しております。",
      "exr": "Mōshiwake arimasen. Tanaka wa ima, seki o hazushite orimasu.",
      "q": "Que t'apprend-on ?",
      "options": [
       "Tanaka n'est pas à son poste pour le moment.",
       "Tanaka ne travaille pas aujourd'hui.",
       "Tanaka a quitté l'entreprise."
      ],
      "answer": 0
     },
     {
      "ex": "私は泳ぐことができません。",
      "exr": "Watashi wa oyogu koto ga dekimasen.",
      "q": "Que dit la personne ?",
      "options": [
       "Je ne sais pas nager.",
       "Je n'aime pas nager.",
       "Je ne nage plus."
      ],
      "answer": 0
     },
     {
      "ex": "A：紅茶とコーヒーと、どちらが好きですか。B：コーヒーのほうが好きです。",
      "exr": "A: Kōcha to kōhī to, dochira ga suki desu ka. B: Kōhī no hō ga suki desu.",
      "q": "Que préfère B ?",
      "options": [
       "Le café",
       "Le thé",
       "Les deux autant"
      ],
      "answer": 0
     },
     {
      "ex": "この中で、どれが一番軽いですか。",
      "exr": "Kono naka de, dore ga ichiban karui desu ka.",
      "q": "Que demande-t-on ?",
      "options": [
       "Lequel est le plus léger ?",
       "Lequel est le plus lourd ?",
       "Lequel est le moins cher ?"
      ],
      "answer": 0
     },
     {
      "ex": "お寺に行ったことがありますか。",
      "exr": "Otera ni itta koto ga arimasu ka.",
      "q": "Que demande-t-on ?",
      "options": [
       "Tu es déjà allé dans un temple ?",
       "Tu veux aller dans un temple ?",
       "Tu vas au temple demain ?"
      ],
      "answer": 0
     },
     {
      "ex": "無理をしないほうがいいですよ。",
      "exr": "Muri o shinai hō ga ii desu yo.",
      "q": "Quel conseil donne-t-on ?",
      "options": [
       "Ne te force pas trop.",
       "Force-toi un peu plus.",
       "Tu ne peux pas le faire."
      ],
      "answer": 0
     },
     {
      "ex": "会議に出なくてもいいです。",
      "exr": "Kaigi ni denakute mo ii desu.",
      "q": "Que veut dire cette phrase ?",
      "options": [
       "Tu n'as pas besoin d'aller à la réunion.",
       "Tu dois aller à la réunion.",
       "Tu ne peux pas aller à la réunion."
      ],
      "answer": 0
     }
    ]
   }
  },
  {
   "n": 5,
   "key": "vjp5",
   "name": "Conversation",
   "verb": "Tenir une conversation simple et polie",
   "kanji": "話",
   "color": "--jp",
   "levels": [
    "Parler entre amis",
    "Raconter au passé neutre",
    "Nuancer son avis",
    "Expliquer une raison",
    "Projets et intentions",
    "Si et quand",
    "Donner et recevoir",
    "La data au travail",
    "Manga et 3D",
    "Politesse au travail"
   ],
   "intro": "Tu passes de la forme polie à la forme neutre entre amis, tu nuances ton avis, tu expliques, tu racontes tes projets et tu demandes très poliment au travail. À la fin, tu tiens une vraie conversation simple. Examen final : 15 questions, 12 pour le diplôme.",
   "lessons": [
    {
     "id": "jp501a",
     "lv": 1,
     "title": "La forme neutre",
     "quiz": true,
     "base": "Entre amis, on lâche -ます (masu) : 行きます (ikimasu) → 行く (iku), 食べます (tabemasu) → 食べる (taberu), です (desu) → だ (da) (ou rien).",
     "ex": "明日、映画行く？",
     "exr": "Ashita, eiga iku?",
     "q": "Que demande l'ami ?",
     "options": [
      "Tu vas au cinéma demain ?",
      "Tu es allé au cinéma hier ?",
      "On va au cinéma ce soir ?"
     ],
     "answer": 0,
     "explain": "行く (iku) + intonation montante = question familière. À l'oral, les particules (に (ni), を (o)) tombent souvent.",
     "words": [
      {
       "w": "うん",
       "r": "un",
       "f": "oui (familier)",
       "t": "Parler entre amis"
      },
      {
       "w": "ううん",
       "r": "uun",
       "f": "non (familier)",
       "t": "Parler entre amis"
      },
      {
       "w": "行く",
       "r": "iku",
       "f": "aller (forme neutre)",
       "t": "Parler entre amis"
      },
      {
       "w": "食べる",
       "r": "taberu",
       "f": "manger (forme neutre)",
       "t": "Parler entre amis"
      },
      {
       "w": "見る",
       "r": "miru",
       "f": "voir, regarder (forme neutre)",
       "t": "Parler entre amis"
      },
      {
       "w": "〜だ",
       "r": "da",
       "f": "c'est (forme neutre de です)",
       "t": "Parler entre amis"
      }
     ]
    },
    {
     "id": "jp501b",
     "lv": 1,
     "title": "Le négatif neutre : ない (nai)",
     "quiz": true,
     "base": "Groupe 1 : 行く (iku) → 行かない (ikanai), 飲む (nomu) → 飲まない (nomanai). Groupe 2 : 食べる (taberu) → 食べない (tabenai). する (suru) → しない (shinai), 来る (kuru) → 来ない (konai), ある (aru) → ない (nai).",
     "ex": "今日はお酒 ___。",
     "exr": "Kyō wa osake ___.",
     "q": "« Aujourd'hui, je ne bois pas d'alcool. » (entre amis) Que mets-tu ?",
     "options": [
      "飲まない (nomanai)",
      "飲むない (nomunai)",
      "飲みない (nominai)"
     ],
     "answer": 0,
     "explain": "飲む (nomu) → 飲まない (nomanai) : on passe au son a, puis ない (nai). Piège : ある (aru) → ない (nai) tout court.",
     "words": [
      {
       "w": "飲む",
       "r": "nomu",
       "f": "boire (forme neutre)",
       "t": "Parler entre amis"
      },
      {
       "w": "分かる",
       "r": "wakaru",
       "f": "comprendre (forme neutre)",
       "t": "Parler entre amis"
      },
      {
       "w": "分からない",
       "r": "wakaranai",
       "f": "je ne comprends pas (familier)",
       "t": "Parler entre amis"
      },
      {
       "w": "ある",
       "r": "aru",
       "f": "il y a, avoir (forme neutre)",
       "t": "Parler entre amis"
      },
      {
       "w": "ない",
       "r": "nai",
       "f": "il n'y a pas (forme neutre)",
       "t": "Parler entre amis"
      }
     ]
    },
    {
     "id": "jp501c",
     "lv": 1,
     "title": "Moi aussi !",
     "speak": true,
     "base": "僕 (ぼく, boku) = je, à l'oral décontracté, très courant chez les hommes. Entre potes : 俺 (おれ, ore).",
     "fr": "Moi aussi, j'y vais !",
     "target": "僕も行く",
     "alts": [
      "ぼくもいく",
      "僕も行くよ"
     ],
     "r": "boku mo iku",
     "explain": "僕も行く (boku mo iku). Au bureau, reste sur 私も行きます (watashi mo ikimasu).",
     "words": [
      {
       "w": "僕",
       "r": "boku",
       "f": "je, moi (décontracté)",
       "t": "Parler entre amis"
      },
      {
       "w": "君",
       "r": "kimi",
       "f": "tu (familier)",
       "t": "Parler entre amis"
      },
      {
       "w": "俺",
       "r": "ore",
       "f": "je, moi (très familier)",
       "t": "Parler entre amis"
      },
      {
       "w": "すごい",
       "r": "sugoi",
       "f": "génial, incroyable",
       "t": "Parler entre amis"
      },
      {
       "w": "やばい",
       "r": "yabai",
       "f": "dingue (en bien ou en mal, familier)",
       "t": "Parler entre amis"
      }
     ]
    },
    {
     "id": "jp502a",
     "lv": 2,
     "title": "J'ai acheté",
     "quiz": true,
     "base": "Passé neutre = forme en た (ta), la même que dans たことがあります (ta koto ga arimasu). 買う (kau) → 買って (katte) → 買った (katta).",
     "ex": "昨日、新しいフィラメントを買った。",
     "exr": "Kinō, atarashii firamento o katta.",
     "q": "Qu'a fait la personne hier ?",
     "options": [
      "Elle a acheté un nouveau filament.",
      "Elle va acheter du filament.",
      "Elle n'a pas acheté de filament."
     ],
     "answer": 0,
     "explain": "買った (katta) = j'ai acheté (familier). Poli : 買いました (kaimashita).",
     "words": [
      {
       "w": "フィラメント",
       "r": "firamento",
       "f": "filament (impression 3D)",
       "t": "Raconter au passé neutre"
      },
      {
       "w": "買った",
       "r": "katta",
       "f": "j'ai acheté (familier)",
       "t": "Raconter au passé neutre"
      },
      {
       "w": "行った",
       "r": "itta",
       "f": "je suis allé (familier)",
       "t": "Raconter au passé neutre"
      },
      {
       "w": "寝た",
       "r": "neta",
       "f": "j'ai dormi (familier)",
       "t": "Raconter au passé neutre"
      },
      {
       "w": "楽しかった",
       "r": "tanoshikatta",
       "f": "c'était sympa",
       "t": "Raconter au passé neutre"
      }
     ]
    },
    {
     "id": "jp502b",
     "lv": 2,
     "title": "Je n'y suis pas allé",
     "quiz": true,
     "base": "Passé négatif neutre : ない (nai) → なかった (nakatta). 行かない (ikanai) → 行かなかった (ikanakatta).",
     "ex": "週末は道場に ___。",
     "exr": "Shūmatsu wa dōjō ni ___.",
     "q": "« Ce week-end, je ne suis pas allé au dojo. » (entre amis) Que mets-tu ?",
     "options": [
      "行かなかった (ikanakatta)",
      "行かないだった (ikanaidatta)",
      "行きませんだった (ikimasendatta)"
     ],
     "answer": 0,
     "explain": "ない (nai) se conjugue comme un adjectif en い (i) : ない (nai) → なかった (nakatta). Pour un nom : 雨だった (amedatta) (il a plu).",
     "words": [
      {
       "w": "〜なかった",
       "r": "nakatta",
       "f": "ne ... pas (passé familier)",
       "t": "Raconter au passé neutre"
      },
      {
       "w": "だった",
       "r": "datta",
       "f": "c'était (passé de だ)",
       "t": "Raconter au passé neutre"
      },
      {
       "w": "ずっと",
       "r": "zutto",
       "f": "tout le temps, depuis longtemps",
       "t": "Raconter au passé neutre"
      },
      {
       "w": "ゆっくりした",
       "r": "yukkuri shita",
       "f": "je me suis reposé tranquillement",
       "t": "Raconter au passé neutre"
      }
     ]
    },
    {
     "id": "jp502c",
     "lv": 2,
     "title": "Trop",
     "speak": true,
     "base": "Verbe sans ます (masu) + すぎる (sugiru) = trop faire. 食べます (tabemasu) → 食べすぎる (tabesugiru) → 食べすぎた (tabesugita).",
     "fr": "Hier, j'ai trop mangé.",
     "target": "昨日食べすぎた",
     "alts": [
      "きのうたべすぎた",
      "昨日食べ過ぎた",
      "昨日食べすぎちゃった"
     ],
     "r": "kinō tabesugita",
     "explain": "食べすぎた (tabesugita) = j'ai trop mangé. Ça marche aussi avec les adjectifs : 高すぎる (takasugiru) = trop cher.",
     "words": [
      {
       "w": "〜すぎる",
       "r": "sugiru",
       "f": "trop (faire, être)",
       "t": "Raconter au passé neutre"
      },
      {
       "w": "飲みすぎ",
       "r": "nomisugi",
       "f": "le fait de trop boire",
       "t": "Raconter au passé neutre"
      },
      {
       "w": "頑張った",
       "r": "ganbatta",
       "f": "j'ai fait de mon mieux",
       "t": "Raconter au passé neutre"
      },
      {
       "w": "遅くなった",
       "r": "osoku natta",
       "f": "il s'est fait tard",
       "t": "Raconter au passé neutre"
      }
     ]
    },
    {
     "id": "jp503a",
     "lv": 3,
     "title": "Peut-être",
     "quiz": true,
     "base": "かもしれません (kamo shiremasen) = peut-être (une chance sur deux). でしょう (deshō) = sans doute (plus sûr).",
     "ex": "明日は雨が降るかもしれません。",
     "exr": "Ashita wa ame ga furu kamo shiremasen.",
     "q": "Que dit-on du temps demain ?",
     "options": [
      "Il va peut-être pleuvoir.",
      "Il va sûrement pleuvoir.",
      "Il ne pleuvra pas."
     ],
     "answer": 0,
     "explain": "降る (furu) (forme neutre de 降ります (orimasu)) + かもしれません (kamo shiremasen). Utile en réunion pour ne pas promettre trop vite.",
     "words": [
      {
       "w": "降る",
       "r": "furu",
       "f": "tomber (pluie, neige), forme neutre",
       "t": "Nuancer son avis"
      },
      {
       "w": "〜かもしれません",
       "r": "kamo shiremasen",
       "f": "peut-être",
       "t": "Nuancer son avis"
      },
      {
       "w": "〜でしょう",
       "r": "deshō",
       "f": "sans doute, probablement",
       "t": "Nuancer son avis"
      },
      {
       "w": "たぶん",
       "r": "tabun",
       "f": "probablement",
       "t": "Nuancer son avis"
      },
      {
       "w": "きっと",
       "r": "kitto",
       "f": "sûrement",
       "t": "Nuancer son avis"
      }
     ]
    },
    {
     "id": "jp503b",
     "lv": 3,
     "title": "Je pense que c'est ...",
     "quiz": true,
     "base": "Avant と思います (to omoimasu) : forme neutre. Avec un nom ou un adjectif en な (na), on ajoute だ (da).",
     "ex": "その方法は危険 ___ と思います。",
     "exr": "Sono hōhō wa kiken ___ to omoimasu.",
     "q": "« Je pense que cette méthode est dangereuse. » Que mets-tu ?",
     "options": [
      "だ (da)",
      "です (desu)",
      "な (na)"
     ],
     "answer": 0,
     "explain": "危険だと思います (kikendato omoimasu). です (desu) ne se met jamais avant と思います (to omoimasu), et な (na) ne s'utilise que devant un nom.",
     "words": [
      {
       "w": "方法",
       "r": "hōhō",
       "f": "méthode, moyen",
       "t": "Nuancer son avis"
      },
      {
       "w": "危険",
       "r": "kiken",
       "f": "dangereux, danger",
       "t": "Nuancer son avis"
      },
      {
       "w": "必要",
       "r": "hitsuyō",
       "f": "nécessaire",
       "t": "Nuancer son avis"
      },
      {
       "w": "可能性",
       "r": "kanōsei",
       "f": "possibilité",
       "t": "Nuancer son avis"
      },
      {
       "w": "結果",
       "r": "kekka",
       "f": "résultat",
       "t": "Nuancer son avis"
      }
     ]
    },
    {
     "id": "jp503c",
     "lv": 3,
     "title": "Approuver une idée",
     "speak": true,
     "base": "Nom + だと思います (dato omoimasu).",
     "fr": "Je pense que c'est une bonne idée.",
     "target": "いいアイデアだと思います",
     "alts": [
      "いいアイディアだと思います",
      "いいアイデアだとおもいます"
     ],
     "r": "ii aidea da to omoimasu",
     "explain": "いいアイデアだと思います (ii aidea da to omoimasu). Pour réfléchir à voix haute avant de répondre : そうですね (sō desu ne)…",
     "words": [
      {
       "w": "アイデア",
       "r": "aidea",
       "f": "idée",
       "t": "Nuancer son avis"
      },
      {
       "w": "反対",
       "r": "hantai",
       "f": "contre, opposé",
       "t": "Nuancer son avis"
      },
      {
       "w": "なるほど",
       "r": "naruhodo",
       "f": "je vois, effectivement",
       "t": "Nuancer son avis"
      },
      {
       "w": "そうですね",
       "r": "sō desu ne",
       "f": "c'est vrai, voyons ...",
       "t": "Nuancer son avis"
      },
      {
       "w": "確かに",
       "r": "tashika ni",
       "f": "c'est vrai, certes",
       "t": "Nuancer son avis"
      }
     ]
    },
    {
     "id": "jp504a",
     "lv": 4,
     "title": "Parce que : ので (node)",
     "quiz": true,
     "base": "ので (node) = parce que, ton neutre et poli, parfait pour s'excuser. から (kara) = parce que, plus direct.",
     "ex": "電車が遅れたので、会議に遅刻しました。",
     "exr": "Densha ga okureta node, kaigi ni chikoku shimashita.",
     "q": "Pourquoi la personne est-elle en retard ?",
     "options": [
      "Parce que le train avait du retard",
      "Parce qu'elle s'est levée tard",
      "Parce que la réunion a commencé tôt"
     ],
     "answer": 0,
     "explain": "La raison vient d'abord, puis ので (node), puis la conséquence. L'inverse du français « je suis en retard parce que ».",
     "words": [
      {
       "w": "〜ので",
       "r": "node",
       "f": "parce que (poli, explication)",
       "t": "Expliquer une raison"
      },
      {
       "w": "〜から",
       "r": "kara",
       "f": "parce que (direct)",
       "t": "Expliquer une raison"
      },
      {
       "w": "理由",
       "r": "riyū",
       "f": "raison",
       "t": "Expliquer une raison"
      },
      {
       "w": "遅れます",
       "r": "okuremasu",
       "f": "être en retard",
       "t": "Expliquer une raison"
      },
      {
       "w": "事故",
       "r": "jiko",
       "f": "accident",
       "t": "Expliquer une raison"
      }
     ]
    },
    {
     "id": "jp504b",
     "lv": 4,
     "title": "Avec un nom : なので (nanode)",
     "quiz": true,
     "base": "Nom ou adjectif en な (na) + なので (nanode). Avec から (kara) : だから (dakara).",
     "ex": "今日は休み ___、ゆっくりします。",
     "exr": "Kyō wa yasumi ___, yukkuri shimasu.",
     "q": "« Comme aujourd'hui c'est congé, je me repose. » Que mets-tu ?",
     "options": [
      "なので (nanode)",
      "ので (node)",
      "だので (danode)"
     ],
     "answer": 0,
     "explain": "休みなので (yasuminanode). Les verbes et adjectifs en い (i) prennent ので (node) directement : 痛いので (itai no de).",
     "words": [
      {
       "w": "ゆっくりします",
       "r": "yukkuri shimasu",
       "f": "prendre son temps, se reposer",
       "t": "Expliquer une raison"
      },
      {
       "w": "都合",
       "r": "tsugō",
       "f": "disponibilité, convenance",
       "t": "Expliquer une raison"
      },
      {
       "w": "用事",
       "r": "yōji",
       "f": "engagement, une affaire à régler",
       "t": "Expliquer une raison"
      },
      {
       "w": "残業",
       "r": "zangyō",
       "f": "heures supplémentaires",
       "t": "Expliquer une raison"
      },
      {
       "w": "体調",
       "r": "taichō",
       "f": "forme physique, santé",
       "t": "Expliquer une raison"
      }
     ]
    },
    {
     "id": "jp504c",
     "lv": 4,
     "title": "Décliner poliment",
     "speak": true,
     "base": "行けません (ikemasen) = je ne peux pas y aller (forme potentielle de 行く (iku)).",
     "fr": "J'ai un empêchement, donc je ne peux pas y aller.",
     "target": "用事があるので行けません",
     "alts": [
      "ようじがあるのでいけません",
      "用事があるから行けません"
     ],
     "r": "yōji ga aru node ikemasen",
     "explain": "用事があるので (yōji ga arunode) = comme j'ai un engagement. Pas besoin de détailler : c'est l'excuse polie universelle.",
     "words": [
      {
       "w": "行けません",
       "r": "ikemasen",
       "f": "je ne peux pas y aller",
       "t": "Expliquer une raison"
      },
      {
       "w": "来られません",
       "r": "koraremasen",
       "f": "je ne peux pas venir",
       "t": "Expliquer une raison"
      },
      {
       "w": "申し訳ありません",
       "r": "mōshiwake arimasen",
       "f": "je suis vraiment désolé (très poli)",
       "t": "Expliquer une raison"
      },
      {
       "w": "急に",
       "r": "kyū ni",
       "f": "soudain, à l'improviste",
       "t": "Expliquer une raison"
      }
     ]
    },
    {
     "id": "jp505a",
     "lv": 5,
     "title": "J'ai l'intention de",
     "quiz": true,
     "base": "Forme du dictionnaire + つもりです (tsumori desu) = avoir l'intention de. 予定です (yotei desu) = c'est prévu (plus officiel).",
     "ex": "来年、日本へ行くつもりです。",
     "exr": "Rainen, Nihon e iku tsumori desu.",
     "q": "Que dit la personne ?",
     "options": [
      "J'ai l'intention d'aller au Japon l'an prochain.",
      "Je suis allé au Japon l'an dernier.",
      "Je ne veux pas aller au Japon."
     ],
     "answer": 0,
     "explain": "行くつもりです (ikutsumori desu) = j'ai l'intention d'y aller. Au négatif : 行かないつもりです (ikanaitsumori desu).",
     "words": [
      {
       "w": "つもり",
       "r": "tsumori",
       "f": "intention",
       "t": "Projets et intentions"
      },
      {
       "w": "予定",
       "r": "yotei",
       "f": "programme, ce qui est prévu",
       "t": "Projets et intentions"
      },
      {
       "w": "来年",
       "r": "rainen",
       "f": "l'année prochaine",
       "t": "Projets et intentions"
      },
      {
       "w": "去年",
       "r": "kyonen",
       "f": "l'année dernière",
       "t": "Projets et intentions"
      },
      {
       "w": "今年",
       "r": "kotoshi",
       "f": "cette année",
       "t": "Projets et intentions"
      }
     ]
    },
    {
     "id": "jp505b",
     "lv": 5,
     "title": "J'envisage de : la forme volitive",
     "quiz": true,
     "base": "Forme volitive : 行く (iku) → 行こう (ikō), 食べる (taberu) → 食べよう (tabeyō), する (suru) → しよう (shiyō). + と思っています (to omotteimasu) = j'envisage de.",
     "ex": "来月から新しいプロジェクトを ___ と思っています。",
     "exr": "Raigetsu kara atarashii purojekuto o ___ to omotte imasu.",
     "q": "« J'envisage de lancer un nouveau projet le mois prochain. » Que mets-tu ?",
     "options": [
      "始めよう (hajimeyō)",
      "始めた (hajimeta)",
      "始めましょう (hajimemashō)"
     ],
     "answer": 0,
     "explain": "始める (hajimeru) → 始めよう (hajimeyō) (volitif) + と思っています (to omotteimasu). ましょう (mashō) ne va pas avant と思います (to omoimasu) : c'est une forme polie.",
     "words": [
      {
       "w": "始めます",
       "r": "hajimemasu",
       "f": "commencer (quelque chose)",
       "t": "Projets et intentions"
      },
      {
       "w": "来月",
       "r": "raigetsu",
       "f": "le mois prochain",
       "t": "Projets et intentions"
      },
      {
       "w": "先月",
       "r": "sengetsu",
       "f": "le mois dernier",
       "t": "Projets et intentions"
      },
      {
       "w": "〜ようと思っています",
       "r": "yō to omotte imasu",
       "f": "j'envisage de ...",
       "t": "Projets et intentions"
      },
      {
       "w": "計画",
       "r": "keikaku",
       "f": "plan, projet",
       "t": "Projets et intentions"
      }
     ]
    },
    {
     "id": "jp505c",
     "lv": 5,
     "title": "Ton objectif",
     "speak": true,
     "base": "受けます (ukemasu) = passer (un examen). Forme du dictionnaire : 受ける (ukeru).",
     "fr": "Je compte passer un examen de japonais l'an prochain.",
     "target": "来年日本語の試験を受けるつもりです",
     "alts": [
      "らいねんにほんごのしけんをうけるつもりです"
     ],
     "r": "rainen nihongo no shiken o ukeru tsumori desu",
     "explain": "試験 (しけん, shiken) = examen. Le JLPT se dit 日本語能力試験 (にほんごのうりょくしけん, nihongonōryokushiken).",
     "words": [
      {
       "w": "試験",
       "r": "shiken",
       "f": "examen",
       "t": "Projets et intentions"
      },
      {
       "w": "受けます",
       "r": "ukemasu",
       "f": "passer (un examen), recevoir",
       "t": "Projets et intentions"
      },
      {
       "w": "合格",
       "r": "gōkaku",
       "f": "réussite (à un examen)",
       "t": "Projets et intentions"
      },
      {
       "w": "頑張ります",
       "r": "ganbarimasu",
       "f": "faire de son mieux",
       "t": "Projets et intentions"
      },
      {
       "w": "目標",
       "r": "mokuhyō",
       "f": "objectif",
       "t": "Projets et intentions"
      }
     ]
    },
    {
     "id": "jp506a",
     "lv": 6,
     "title": "Une fois que : たら (tara)",
     "quiz": true,
     "base": "Forme en た (ta) + ら (ra) = si, quand (une fois que). 着いた (tsuita) → 着いたら (tsuitara).",
     "ex": "駅に着いたら、電話してください。",
     "exr": "Eki ni tsuitara, denwa shite kudasai.",
     "q": "Quand faut-il appeler ?",
     "options": [
      "Quand tu arrives à la gare",
      "Avant d'aller à la gare",
      "Si tu ne trouves pas la gare"
     ],
     "answer": 0,
     "explain": "着いたら (tsuitara) = une fois arrivé. たら (tara) fait d'abord l'action 1, puis l'action 2.",
     "words": [
      {
       "w": "〜たら",
       "r": "tara",
       "f": "si, quand (une fois que)",
       "t": "Si et quand"
      },
      {
       "w": "着いたら",
       "r": "tsuitara",
       "f": "une fois arrivé",
       "t": "Si et quand"
      },
      {
       "w": "もし",
       "r": "moshi",
       "f": "si (renforce l'hypothèse)",
       "t": "Si et quand"
      },
      {
       "w": "時間があったら",
       "r": "jikan ga attara",
       "f": "si j'ai le temps",
       "t": "Si et quand"
      },
      {
       "w": "終わったら",
       "r": "owattara",
       "f": "quand c'est fini",
       "t": "Si et quand"
      }
     ]
    },
    {
     "id": "jp506b",
     "lv": 6,
     "title": "Quand : とき (toki)",
     "quiz": true,
     "base": "Nom + のとき (notoki), adjectif en な (na) + なとき (natoki), verbe ou adjectif en い (i) + とき (toki) = quand, au moment où.",
     "ex": "子供 ___ とき、柔道をしていました。",
     "exr": "Kodomo ___ toki, jūdō o shite imashita.",
     "q": "« Quand j'étais enfant, je faisais du judo. » Que mets-tu ?",
     "options": [
      "の (no)",
      "な (na)",
      "が (ga)"
     ],
     "answer": 0,
     "explain": "子供のとき (kodomo no toki) = quand j'étais enfant. 暇なとき (hima na toki) = quand j'ai du temps, 寒いとき (samuitoki) = quand il fait froid.",
     "words": [
      {
       "w": "とき",
       "r": "toki",
       "f": "quand, moment",
       "t": "Si et quand"
      },
      {
       "w": "柔道",
       "r": "jūdō",
       "f": "judo",
       "t": "Si et quand"
      },
      {
       "w": "若い",
       "r": "wakai",
       "f": "jeune",
       "t": "Si et quand"
      },
      {
       "w": "暇なとき",
       "r": "hima na toki",
       "f": "quand j'ai du temps libre",
       "t": "Si et quand"
      },
      {
       "w": "昔",
       "r": "mukashi",
       "f": "autrefois",
       "t": "Si et quand"
      }
     ]
    },
    {
     "id": "jp506c",
     "lv": 6,
     "title": "S'il pleut",
     "speak": true,
     "base": "降る (furu) → 降った (futta) → 降ったら (futtara).",
     "fr": "S'il pleut, je reste à la maison.",
     "target": "雨が降ったら家にいます",
     "alts": [
      "あめがふったらいえにいます",
      "雨が降ったらうちにいます"
     ],
     "r": "ame ga futtara ie ni imasu",
     "explain": "雨が降ったら (ame ga futtara) = s'il pleut. Pour un événement : 雨が降ったら中止です (ame ga futtara chūshi desu) (annulé s'il pleut).",
     "words": [
      {
       "w": "降ったら",
       "r": "futtara",
       "f": "s'il pleut, s'il neige",
       "t": "Si et quand"
      },
      {
       "w": "晴れたら",
       "r": "haretara",
       "f": "s'il fait beau",
       "t": "Si et quand"
      },
      {
       "w": "中止",
       "r": "chūshi",
       "f": "annulation",
       "t": "Si et quand"
      },
      {
       "w": "延期",
       "r": "enki",
       "f": "report",
       "t": "Si et quand"
      },
      {
       "w": "天気予報",
       "r": "tenki yohō",
       "f": "prévisions météo",
       "t": "Si et quand"
      }
     ]
    },
    {
     "id": "jp507a",
     "lv": 7,
     "title": "Recevoir : もらいます (moraimasu)",
     "quiz": true,
     "base": "もらいます (moraimasu) = recevoir. Celui qui donne prend に (ni) ou から (kara).",
     "ex": "誕生日に友達から漫画をもらいました。",
     "exr": "Tanjōbi ni tomodachi kara manga o moraimashita.",
     "q": "Que s'est-il passé ?",
     "options": [
      "J'ai reçu un manga d'un ami pour mon anniversaire.",
      "J'ai offert un manga à un ami.",
      "J'ai acheté un manga pour mon anniversaire."
     ],
     "answer": 0,
     "explain": "友達から漫画をもらいました (tomodachikara manga o moraimashita) = un ami m'a donné un manga (litt. j'ai reçu de mon ami).",
     "words": [
      {
       "w": "もらいます",
       "r": "moraimasu",
       "f": "recevoir",
       "t": "Donner et recevoir"
      },
      {
       "w": "あげます",
       "r": "agemasu",
       "f": "donner (à quelqu'un d'autre)",
       "t": "Donner et recevoir"
      },
      {
       "w": "くれます",
       "r": "kuremasu",
       "f": "donner (à moi)",
       "t": "Donner et recevoir"
      },
      {
       "w": "誕生日",
       "r": "tanjōbi",
       "f": "anniversaire",
       "t": "Donner et recevoir"
      },
      {
       "w": "プレゼント",
       "r": "purezento",
       "f": "cadeau",
       "t": "Donner et recevoir"
      }
     ]
    },
    {
     "id": "jp507b",
     "lv": 7,
     "title": "Vers moi : くれます (kuremasu)",
     "quiz": true,
     "base": "あげます (agemasu) = donner vers l'extérieur. くれます (kuremasu) = quelqu'un me donne, à moi ou à mes proches.",
     "ex": "先輩がお土産を ___。",
     "exr": "Senpai ga omiyage o ___.",
     "q": "« Mon senpai m'a offert un souvenir. » Que mets-tu ?",
     "options": [
      "くれました (kuremashita)",
      "あげました (agemashita)",
      "もらいました (moraimashita)"
     ],
     "answer": 0,
     "explain": "Le cadeau vient vers moi : くれました (kuremashita). Avec もらいました (moraimashita), il faudrait dire 先輩に (senpai ni) (de mon senpai), moi étant celui qui reçoit.",
     "words": [
      {
       "w": "先輩",
       "r": "senpai",
       "f": "aîné (au dojo, au travail)",
       "t": "Donner et recevoir"
      },
      {
       "w": "後輩",
       "r": "kōhai",
       "f": "cadet, junior",
       "t": "Donner et recevoir"
      },
      {
       "w": "お土産",
       "r": "omiyage",
       "f": "souvenir (cadeau de voyage)",
       "t": "Donner et recevoir"
      },
      {
       "w": "お礼",
       "r": "orei",
       "f": "remerciement",
       "t": "Donner et recevoir"
      },
      {
       "w": "〜てくれます",
       "r": "te kuremasu",
       "f": "faire ... pour moi",
       "t": "Donner et recevoir"
      }
     ]
    },
    {
     "id": "jp507c",
     "lv": 7,
     "title": "Un collègue t'aide",
     "speak": true,
     "base": "Verbe en て (te) + くれました (kuremashita) = quelqu'un a fait ... pour moi. Une marque de gratitude.",
     "fr": "Un collègue m'a aidé.",
     "target": "同僚が手伝ってくれました",
     "alts": [
      "どうりょうがてつだってくれました"
     ],
     "r": "dōryō ga tetsudatte kuremashita",
     "explain": "手伝って (tetsudatte) (aider, forme en て (te)) + くれました (kuremashita). Sans くれました (kuremashita), la phrase sonne froide.",
     "words": [
      {
       "w": "〜てもらいます",
       "r": "te moraimasu",
       "f": "obtenir que quelqu'un fasse ...",
       "t": "Donner et recevoir"
      },
      {
       "w": "助かります",
       "r": "tasukarimasu",
       "f": "ça m'aide beaucoup, merci",
       "t": "Donner et recevoir"
      },
      {
       "w": "親切",
       "r": "shinsetsu",
       "f": "gentil, serviable",
       "t": "Donner et recevoir"
      },
      {
       "w": "感謝",
       "r": "kansha",
       "f": "gratitude",
       "t": "Donner et recevoir"
      }
     ]
    },
    {
     "id": "jp508a",
     "lv": 8,
     "title": "Contrôler la qualité",
     "quiz": true,
     "base": "Le vocabulaire de ton métier : 移行 (ikō) (migration), 品質 (hinshitsu) (qualité), plus quelques mots de contrôle.",
     "ex": "移行の前に、データの品質をチェックします。",
     "exr": "Ikō no mae ni, dēta no hinshitsu o chekku shimasu.",
     "q": "Que fait-on avant la migration ?",
     "options": [
      "On contrôle la qualité des données.",
      "On supprime les données.",
      "On achète un nouveau système."
     ],
     "answer": 0,
     "explain": "チェックします (chekkushimasu) = vérifier. 移行の前に (ikō no mae ni) = avant la migration.",
     "words": [
      {
       "w": "チェック",
       "r": "chekku",
       "f": "vérification",
       "t": "La data au travail"
      },
      {
       "w": "重複",
       "r": "chōfuku",
       "f": "doublon",
       "t": "La data au travail"
      },
      {
       "w": "欠損",
       "r": "kesson",
       "f": "manque (donnée manquante)",
       "t": "La data au travail"
      },
      {
       "w": "項目",
       "r": "kōmoku",
       "f": "champ, rubrique",
       "t": "La data au travail"
      },
      {
       "w": "件数",
       "r": "kensū",
       "f": "nombre d'enregistrements",
       "t": "La data au travail"
      }
     ]
    },
    {
     "id": "jp508b",
     "lv": 8,
     "title": "Oups : てしまいました (te shimaimashita)",
     "quiz": true,
     "base": "Verbe en て (te) + しまいました (shimaimashita) = c'est fait, et souvent on le regrette.",
     "ex": "古いデータが ___。",
     "exr": "Furui dēta ga ___.",
     "q": "« Oups, les anciennes données ont disparu. » Que mets-tu ?",
     "options": [
      "消えてしまいました (kieteshimaimashita)",
      "消えてしまいます (kieteshimaimasu)",
      "消してしまいました (keshiteshimaimashita)"
     ],
     "answer": 0,
     "explain": "消えます (kiemasu) = disparaître (avec が (ga)). 消します (keshimasu) = effacer (quelqu'un efface quelque chose を (o)). Ici, les données sont le sujet : 消えて (kiete).",
     "words": [
      {
       "w": "消えます",
       "r": "kiemasu",
       "f": "disparaître, s'éteindre",
       "t": "La data au travail"
      },
      {
       "w": "消します",
       "r": "keshimasu",
       "f": "effacer, éteindre",
       "t": "La data au travail"
      },
      {
       "w": "〜てしまいました",
       "r": "te shimaimashita",
       "f": "(oups) c'est fait",
       "t": "La data au travail"
      },
      {
       "w": "バックアップ",
       "r": "bakkuappu",
       "f": "sauvegarde",
       "t": "La data au travail"
      },
      {
       "w": "復元",
       "r": "fukugen",
       "f": "restauration",
       "t": "La data au travail"
      }
     ]
    },
    {
     "id": "jp508c",
     "lv": 8,
     "title": "Les chiffres ne collent pas",
     "speak": true,
     "base": "合います (aimasu) = correspondre. Ta phrase de réconciliation de données.",
     "fr": "Les chiffres ne correspondent pas.",
     "target": "数字が合いません",
     "alts": [
      "すうじがあいません"
     ],
     "r": "sūji ga aimasen",
     "explain": "数字が合いません (sūji ga aimasen). Pour enchaîner : 原因を調べます (genin o shirabemasu) (je cherche la cause).",
     "words": [
      {
       "w": "数字",
       "r": "sūji",
       "f": "chiffres",
       "t": "La data au travail"
      },
      {
       "w": "合います",
       "r": "aimasu",
       "f": "correspondre, concorder",
       "t": "La data au travail"
      },
      {
       "w": "原因",
       "r": "gen'in",
       "f": "cause",
       "t": "La data au travail"
      },
      {
       "w": "不具合",
       "r": "fuguai",
       "f": "anomalie, bug",
       "t": "La data au travail"
      },
      {
       "w": "調査",
       "r": "chōsa",
       "f": "enquête, analyse",
       "t": "La data au travail"
      }
     ]
    },
    {
     "id": "jp509a",
     "lv": 9,
     "title": "Tout en : ながら (nagara)",
     "quiz": true,
     "base": "Verbe sans ます (masu) + ながら (nagara) = tout en faisant. L'action principale vient à la fin.",
     "ex": "音楽を聞きながら、模型を作ります。",
     "exr": "Ongaku o kikinagara, mokei o tsukurimasu.",
     "q": "Que fait la personne ?",
     "options": [
      "Elle fabrique des maquettes en écoutant de la musique.",
      "Elle écoute de la musique après les maquettes.",
      "Elle achète des maquettes et de la musique."
     ],
     "answer": 0,
     "explain": "聞きながら (kikinagara) = en écoutant. 模型 (もけい, mokei) = maquette, modèle réduit.",
     "words": [
      {
       "w": "〜ながら",
       "r": "nagara",
       "f": "tout en (faisant)",
       "t": "Manga et 3D"
      },
      {
       "w": "模型",
       "r": "mokei",
       "f": "maquette, modèle réduit",
       "t": "Manga et 3D"
      },
      {
       "w": "作品",
       "r": "sakuhin",
       "f": "œuvre, création",
       "t": "Manga et 3D"
      },
      {
       "w": "色",
       "r": "iro",
       "f": "couleur",
       "t": "Manga et 3D"
      },
      {
       "w": "塗ります",
       "r": "nurimasu",
       "f": "peindre, enduire",
       "t": "Manga et 3D"
      }
     ]
    },
    {
     "id": "jp509b",
     "lv": 9,
     "title": "Et en plus : し (shi)",
     "quiz": true,
     "base": "Pour aligner des raisons : forme neutre + し (shi). Nom ou adjectif en な (na) : だし (dashi).",
     "ex": "このプリンターは静かだ ___、速いし、おすすめです。",
     "exr": "Kono purintā wa shizuka da ___, hayai shi, osusume desu.",
     "q": "Que mets-tu pour aligner les qualités ?",
     "options": [
      "し (shi)",
      "から (kara)",
      "ので (node)"
     ],
     "answer": 0,
     "explain": "静かだし (shizukadashi)、速いし (hayaishi) = elle est silencieuse, et en plus rapide. Parfait pour défendre un choix.",
     "words": [
      {
       "w": "〜し",
       "r": "shi",
       "f": "et en plus (aligne des raisons)",
       "t": "Manga et 3D"
      },
      {
       "w": "作者",
       "r": "sakusha",
       "f": "auteur",
       "t": "Manga et 3D"
      },
      {
       "w": "新刊",
       "r": "shinkan",
       "f": "nouveau volume, nouveauté",
       "t": "Manga et 3D"
      },
      {
       "w": "続き",
       "r": "tsuzuki",
       "f": "la suite",
       "t": "Manga et 3D"
      },
      {
       "w": "連載",
       "r": "rensai",
       "f": "publication en feuilleton",
       "t": "Manga et 3D"
      }
     ]
    },
    {
     "id": "jp509c",
     "lv": 9,
     "title": "Vendre tes créations",
     "speak": true,
     "base": "Verbe sans ます (masu) + たいです (tai desu) : 売ります (urimasu) → 売りたいです (uritai desu).",
     "fr": "Je voudrais vendre mes créations en ligne.",
     "target": "自分の作品をネットで売りたいです",
     "alts": [
      "じぶんのさくひんをネットでうりたいです"
     ],
     "r": "jibun no sakuhin o netto de uritai desu",
     "explain": "自分の (じぶんの, jibunno) = mes propres. ネットで (netto de) = en ligne.",
     "words": [
      {
       "w": "自分",
       "r": "jibun",
       "f": "soi-même",
       "t": "Manga et 3D"
      },
      {
       "w": "ネット",
       "r": "netto",
       "f": "internet, en ligne",
       "t": "Manga et 3D"
      },
      {
       "w": "売ります",
       "r": "urimasu",
       "f": "vendre",
       "t": "Manga et 3D"
      },
      {
       "w": "注文",
       "r": "chūmon",
       "f": "commande",
       "t": "Manga et 3D"
      },
      {
       "w": "送料",
       "r": "sōryō",
       "f": "frais de port",
       "t": "Manga et 3D"
      }
     ]
    },
    {
     "id": "jp510a",
     "lv": 10,
     "title": "Partir avant les autres",
     "quiz": true,
     "base": "Au Japon, on ne quitte pas le bureau en silence : il y a une formule pour ça.",
     "ex": "お疲れさまでした。お先に失礼します。",
     "exr": "Otsukaresama deshita. Osaki ni shitsurei shimasu.",
     "q": "Quand dit-on ça ?",
     "options": [
      "En quittant le bureau avant les collègues",
      "En arrivant le matin",
      "En commençant une réunion"
     ],
     "answer": 0,
     "explain": "お先に失礼します (osaki ni shitsurei shimasu) = je pars avant vous, excusez-moi. Réponse : お疲れさまでした (otsukaresama deshita).",
     "words": [
      {
       "w": "お疲れさまです",
       "r": "otsukaresama desu",
       "f": "bon travail, salut (entre collègues)",
       "t": "Politesse au travail"
      },
      {
       "w": "お先に失礼します",
       "r": "osaki ni shitsurei shimasu",
       "f": "je pars avant vous, excusez-moi",
       "t": "Politesse au travail"
      },
      {
       "w": "ご苦労さま",
       "r": "gokurōsama",
       "f": "merci pour ta peine (d'un supérieur)",
       "t": "Politesse au travail"
      },
      {
       "w": "失礼",
       "r": "shitsurei",
       "f": "impolitesse, pardon",
       "t": "Politesse au travail"
      },
      {
       "w": "退社",
       "r": "taisha",
       "f": "départ du bureau",
       "t": "Politesse au travail"
      }
     ]
    },
    {
     "id": "jp510b",
     "lv": 10,
     "title": "Pourriez-vous ... ?",
     "quiz": true,
     "base": "Verbe en て (te) + いただけますか (itadakemasu ka) = pourriez-vous ... ? Plus poli que てください (te kudasai).",
     "ex": "もう一度説明して ___。",
     "exr": "Mō ichido setsumei shite ___.",
     "q": "« Pourriez-vous réexpliquer encore une fois ? » Que mets-tu ?",
     "options": [
      "いただけますか (itadakemasu ka)",
      "いただきますか (itadakimasu ka)",
      "いただきます (itadakimasu)"
     ],
     "answer": 0,
     "explain": "いただけますか (itadakemasu ka) = pourriez-vous (litt. puis-je recevoir de vous ...). Entre collègues proches : 〜てもらえますか (te moraemasu ka).",
     "words": [
      {
       "w": "〜ていただけますか",
       "r": "te itadakemasu ka",
       "f": "pourriez-vous ... ?",
       "t": "Politesse au travail"
      },
      {
       "w": "〜てもらえますか",
       "r": "te moraemasu ka",
       "f": "tu pourrais ... ? (moins formel)",
       "t": "Politesse au travail"
      },
      {
       "w": "恐れ入りますが",
       "r": "osoreirimasu ga",
       "f": "navré de vous déranger, mais",
       "t": "Politesse au travail"
      },
      {
       "w": "ご確認ください",
       "r": "gokakunin kudasai",
       "f": "merci de vérifier",
       "t": "Politesse au travail"
      },
      {
       "w": "至急",
       "r": "shikyū",
       "f": "urgent",
       "t": "Politesse au travail"
      }
     ]
    },
    {
     "id": "jp510c",
     "lv": 10,
     "title": "Ta décision",
     "speak": true,
     "base": "Forme du dictionnaire + ことにしました (koto ni shimashita) = j'ai décidé de (ma décision à moi).",
     "fr": "J'ai décidé d'étudier le japonais tous les jours.",
     "target": "毎日日本語を勉強することにしました",
     "alts": [
      "まいにちにほんごをべんきょうすることにしました"
     ],
     "r": "mainichi nihongo o benkyō suru koto ni shimashita",
     "explain": "ことにしました (koto ni shimashita) = j'ai pris la décision. Ce que tu fais déjà avec cette appli.",
     "words": [
      {
       "w": "〜ことにしました",
       "r": "koto ni shimashita",
       "f": "j'ai décidé de ...",
       "t": "Politesse au travail"
      },
      {
       "w": "勉強",
       "r": "benkyō",
       "f": "étude, travail scolaire",
       "t": "Politesse au travail"
      },
      {
       "w": "続けます",
       "r": "tsuzukemasu",
       "f": "continuer",
       "t": "Politesse au travail"
      },
      {
       "w": "これからも",
       "r": "korekara mo",
       "f": "à l'avenir aussi",
       "t": "Politesse au travail"
      },
      {
       "w": "また会いましょう",
       "r": "mata aimashō",
       "f": "on se revoit !",
       "t": "Politesse au travail"
      }
     ]
    }
   ],
   "exam": {
    "kind": "quiz",
    "pass": 12,
    "items": [
     {
      "ex": "A：明日、飲みに行く？B：ううん、行かない。",
      "exr": "A: Ashita, nomi ni iku? B: Uun, ikanai.",
      "q": "Que répond B ?",
      "options": [
       "Non, il n'y va pas.",
       "Oui, il y va.",
       "Il ne sait pas encore."
      ],
      "answer": 0
     },
     {
      "ex": "昨日は疲れたから、早く寝た。",
      "exr": "Kinō wa tsukareta kara, hayaku neta.",
      "q": "Que s'est-il passé hier ?",
      "options": [
       "Fatigué, il s'est couché tôt.",
       "Il s'est couché tard, il est fatigué.",
       "Il n'a pas dormi."
      ],
      "answer": 0
     },
     {
      "ex": "この問題は来週までに解決できないかもしれません。",
      "exr": "Kono mondai wa raishū made ni kaiketsu dekinai kamo shiremasen.",
      "q": "Que dit-on du problème ?",
      "options": [
       "Il ne sera peut-être pas résolu d'ici la semaine prochaine.",
       "Il sera sûrement résolu la semaine prochaine.",
       "Il est déjà résolu."
      ],
      "answer": 0
     },
     {
      "ex": "あのみせは おいしい ___ おもいます。",
      "exr": "Ano mise wa oishii ___ omoimasu.",
      "q": "« Je pense que ce resto est bon. » Que mets-tu ?",
      "options": [
       "と (to)",
       "だと (dato)",
       "です (desu)"
      ],
      "answer": 0
     },
     {
      "ex": "頭が痛いので、今日は休みます。",
      "exr": "Atama ga itai node, kyō wa yasumimasu.",
      "q": "Pourquoi la personne prend-elle congé ?",
      "options": [
       "Elle a mal à la tête.",
       "Elle part en voyage.",
       "Elle a trop de travail."
      ],
      "answer": 0
     },
     {
      "ex": "夏休みに北海道を旅行する予定です。",
      "exr": "Natsuyasumi ni Hokkaidō o ryokō suru yotei desu.",
      "q": "Quel est le projet ?",
      "options": [
       "Voyager à Hokkaido pendant les vacances d'été",
       "Quitter Hokkaido cet été",
       "Travailler à Hokkaido cet hiver"
      ],
      "answer": 0
     },
     {
      "ex": "週末は部屋を掃除 ___ と思っています。",
      "exr": "Shūmatsu wa heya o sōji ___ to omotte imasu.",
      "q": "« Ce week-end, j'envisage de faire le ménage. » Que mets-tu ?",
      "options": [
       "しよう (shiyō)",
       "した (shita)",
       "しましょう (shimashō)"
      ],
      "answer": 0
     },
     {
      "ex": "仕事が終わったら、ジムに行きます。",
      "exr": "Shigoto ga owattara, jimu ni ikimasu.",
      "q": "Quand va-t-il à la salle de sport ?",
      "options": [
       "Après le travail",
       "Avant le travail",
       "Pendant la pause"
      ],
      "answer": 0
     },
     {
      "ex": "ひまなとき、なにを しますか。",
      "exr": "Hima na toki, nani o shimasu ka.",
      "q": "Que demande-t-on ?",
      "options": [
       "Ce que tu fais quand tu es libre",
       "Quand tu es libre",
       "Si tu es libre maintenant"
      ],
      "answer": 0
     },
     {
      "ex": "妹が誕生日にケーキを作ってくれました。",
      "exr": "Imōto ga tanjōbi ni kēki o tsukutte kuremashita.",
      "q": "Que s'est-il passé ?",
      "options": [
       "Ma petite sœur m'a fait un gâteau pour mon anniversaire.",
       "J'ai fait un gâteau pour ma petite sœur.",
       "Ma petite sœur a acheté un gâteau."
      ],
      "answer": 0
     },
     {
      "ex": "せんせいに ほんを ___。",
      "exr": "Sensei ni hon o ___.",
      "q": "« J'ai reçu un livre du sensei. » Que mets-tu ?",
      "options": [
       "もらいました (moraimashita)",
       "くれました (kuremashita)",
       "あげました (agemashita)"
      ],
      "answer": 0
     },
     {
      "ex": "顧客データに重複がたくさんあります。",
      "exr": "Kokyaku dēta ni chōfuku ga takusan arimasu.",
      "q": "Quel est le problème ?",
      "options": [
       "Il y a beaucoup de doublons dans les données clients.",
       "Il manque beaucoup de clients.",
       "Les clients ont trop de données."
      ],
      "answer": 0
     },
     {
      "ex": "ファイルを間違えて消してしまいました。",
      "exr": "Fairu o machigaete keshite shimaimashita.",
      "q": "Que s'est-il passé ?",
      "options": [
       "J'ai effacé le fichier par erreur.",
       "Le fichier a été sauvegardé.",
       "J'ai envoyé le mauvais fichier."
      ],
      "answer": 0
     },
     {
      "ex": "テレビを見ながら、ご飯を食べます。",
      "exr": "Terebi o minagara, gohan o tabemasu.",
      "q": "Que fait la personne ?",
      "options": [
       "Elle mange en regardant la télé.",
       "Elle regarde la télé après le repas.",
       "Elle ne mange jamais devant la télé."
      ],
      "answer": 0
     },
     {
      "ex": "すみません、この書類を確認していただけますか。",
      "exr": "Sumimasen, kono shorui o kakunin shite itadakemasu ka.",
      "q": "Que demande-t-on ?",
      "options": [
       "De vérifier ce document (très poliment)",
       "De rédiger ce document",
       "De jeter ce document"
      ],
      "answer": 0
     }
    ]
   }
  }
 ]
};
