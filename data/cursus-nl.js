// Voie du néerlandais (néerlandais de Belgique) : 5 grades de A1 à B1, 10 unités de 3 leçons (comprendre, construire, oral), un examen par grade.
// GÉNÉRÉ par tools/cursus_nl.py (structure, options, doublons de mots et typographie vérifiés). Modifier le script, pas ce fichier.
window.CURSUS = window.CURSUS || {};
window.CURSUS.nl = {
 "name": "Voie du néerlandais",
 "kanji": "蘭",
 "color": "--nl",
 "stat": "lang",
 "lang": "nl",
 "diploma": "免許皆伝",
 "doneMsg": "Voie du néerlandais : tu tiens une vraie conversation en néerlandais",
 "grades": [
  {
   "n": 1,
   "key": "vnl1",
   "name": "Premiers pas",
   "verb": "Se présenter et se débrouiller",
   "kanji": "初",
   "color": "--nl",
   "levels": [
    "Saluer et se présenter",
    "Chiffres et heure",
    "La famille",
    "Au café",
    "Jours et semaine",
    "En ville et en train",
    "Au bureau",
    "La maison",
    "Faire les courses",
    "Loisirs"
   ],
   "intro": "Tu remets en route tes bases scolaires : te présenter, compter, commander, parler de ta famille, de ton boulot et de tes loisirs. À la fin, l'examen : 15 questions jamais vues, 12 bonnes réponses pour passer.",
   "lessons": [
    {
     "id": "nl101a",
     "lv": 1,
     "title": "Goeiendag !",
     "quiz": true,
     "base": "En Flandre, « goeiendag » est la salutation polie passe-partout, à toute heure. « Dag ! » tout court sert à dire bonjour ET au revoir.",
     "ex": "Goeiendag, ik ben João. Aangenaam!",
     "q": "Que dit cette personne ?",
     "options": [
      "Bonjour, je suis João. Enchanté !",
      "Bonne journée, João s'en va !",
      "Au revoir João, à bientôt !"
     ],
     "answer": 0,
     "explain": "« Goeiendag » = bonjour (poli, très flamand). « Ik ben » = je suis. « Aangenaam » = enchanté, quand on te présente quelqu'un.",
     "words": [
      {
       "w": "goeiendag",
       "f": "bonjour (poli, flamand, toute la journée)",
       "t": "Saluer et se présenter"
      },
      {
       "w": "Dag!",
       "f": "salut ! (bonjour ou au revoir)",
       "t": "Saluer et se présenter"
      },
      {
       "w": "ik ben",
       "f": "je suis",
       "t": "Saluer et se présenter"
      },
      {
       "w": "aangenaam",
       "f": "enchanté",
       "t": "Saluer et se présenter"
      },
      {
       "w": "En jij?",
       "f": "et toi ?",
       "t": "Saluer et se présenter"
      },
      {
       "w": "tot straks",
       "f": "à tout à l'heure",
       "t": "Saluer et se présenter"
      }
     ]
    },
    {
     "id": "nl101b",
     "lv": 1,
     "title": "Le verbe zijn",
     "quiz": true,
     "base": "zijn = être. ik ben, jij bent, u bent, hij/zij/het is, wij zijn, jullie zijn, zij zijn.",
     "ex": "Wij ___ collega's.",
     "q": "Quelle forme complète la phrase ?",
     "options": [
      "is",
      "bent",
      "zijn"
     ],
     "answer": 2,
     "explain": "wij, jullie, zij (pluriel) → zijn. « is » va avec hij/zij/het, « bent » avec jij/u.",
     "words": [
      {
       "w": "zijn",
       "f": "être",
       "t": "Saluer et se présenter"
      },
      {
       "w": "wij",
       "f": "nous",
       "t": "Saluer et se présenter"
      },
      {
       "w": "jullie",
       "f": "vous (à plusieurs)",
       "t": "Saluer et se présenter"
      },
      {
       "w": "u",
       "f": "vous (politesse, une personne)",
       "t": "Saluer et se présenter"
      },
      {
       "w": "de buurman",
       "f": "le voisin",
       "t": "Saluer et se présenter"
      }
     ]
    },
    {
     "id": "nl101c",
     "lv": 1,
     "title": "D'où tu viens",
     "speak": true,
     "base": "Pour ton origine : « Ik kom uit ... ». Pour ton lieu de vie : « Ik woon in ... ».",
     "fr": "Je viens de Belgique et j'habite en Wallonie.",
     "target": "Ik kom uit België en ik woon in Wallonië",
     "alts": [
      "Ik kom uit België en woon in Wallonië"
     ],
     "explain": "« uit » = de (origine), « in » = à, en (lieu). Le verbe reste en 2e position dans chaque partie de la phrase.",
     "words": [
      {
       "w": "Ik kom uit ...",
       "f": "je viens de ...",
       "t": "Saluer et se présenter"
      },
      {
       "w": "Ik woon in ...",
       "f": "j'habite à ...",
       "t": "Saluer et se présenter"
      },
      {
       "w": "België",
       "f": "la Belgique",
       "t": "Saluer et se présenter"
      },
      {
       "w": "Wallonië",
       "f": "la Wallonie",
       "t": "Saluer et se présenter"
      },
      {
       "w": "Vlaanderen",
       "f": "la Flandre",
       "t": "Saluer et se présenter"
      },
      {
       "w": "Brussel",
       "f": "Bruxelles",
       "t": "Saluer et se présenter"
      }
     ]
    },
    {
     "id": "nl102a",
     "lv": 2,
     "title": "Compter comme un Flamand",
     "quiz": true,
     "base": "De 13 à 19 : -tien (dertien). Les dizaines : -tig (twintig). L'unité vient AVANT la dizaine : vierentwintig = quatre-et-vingt.",
     "ex": "vierentwintig",
     "q": "Quel nombre est-ce ?",
     "options": [
      "24",
      "42",
      "14"
     ],
     "answer": 0,
     "explain": "vier-en-twintig = quatre et vingt = 24. Comme en allemand, l'unité d'abord.",
     "words": [
      {
       "w": "twintig",
       "f": "vingt",
       "t": "Chiffres et heure"
      },
      {
       "w": "dertig",
       "f": "trente",
       "t": "Chiffres et heure"
      },
      {
       "w": "veertig",
       "f": "quarante",
       "t": "Chiffres et heure"
      },
      {
       "w": "vijftig",
       "f": "cinquante",
       "t": "Chiffres et heure"
      },
      {
       "w": "honderd",
       "f": "cent",
       "t": "Chiffres et heure"
      },
      {
       "w": "duizend",
       "f": "mille",
       "t": "Chiffres et heure"
      }
     ]
    },
    {
     "id": "nl102b",
     "lv": 2,
     "title": "Le piège de « half »",
     "quiz": true,
     "base": "« half drie » = 2 h 30 : la demi-heure AVANT trois heures. « kwart over drie » = 3 h 15, « kwart voor drie » = 2 h 45.",
     "ex": "Het is half vier.",
     "q": "Quelle heure est-il ?",
     "options": [
      "4 h 30",
      "4 h 15",
      "3 h 30"
     ],
     "answer": 2,
     "explain": "half vier = à mi-chemin vers quatre heures = 3 h 30. Le francophone répond 4 h 30 : c'est LE piège.",
     "words": [
      {
       "w": "half",
       "f": "demi (half drie = 2 h 30)",
       "t": "Chiffres et heure"
      },
      {
       "w": "kwart over",
       "f": "et quart",
       "t": "Chiffres et heure"
      },
      {
       "w": "kwart voor",
       "f": "moins le quart",
       "t": "Chiffres et heure"
      },
      {
       "w": "het uur",
       "f": "l'heure",
       "t": "Chiffres et heure"
      },
      {
       "w": "de minuut",
       "f": "la minute",
       "t": "Chiffres et heure"
      }
     ]
    },
    {
     "id": "nl102c",
     "lv": 2,
     "title": "À quelle heure",
     "speak": true,
     "base": "« om » + heure = à telle heure. « 's ochtends » = le matin, « 's avonds » = le soir.",
     "fr": "La réunion commence à neuf heures.",
     "target": "De vergadering begint om negen uur",
     "alts": [
      "De vergadering begint om 9 uur",
      "De vergadering begint om 9:00"
     ],
     "explain": "« om negen uur » = à 9 h. Le verbe conjugué « begint » est en 2e position.",
     "words": [
      {
       "w": "beginnen",
       "f": "commencer",
       "t": "Chiffres et heure"
      },
      {
       "w": "om ... uur",
       "f": "à ... heures",
       "t": "Chiffres et heure"
      },
      {
       "w": "'s ochtends",
       "f": "le matin",
       "t": "Chiffres et heure"
      },
      {
       "w": "'s middags",
       "f": "l'après-midi, le midi",
       "t": "Chiffres et heure"
      },
      {
       "w": "'s avonds",
       "f": "le soir",
       "t": "Chiffres et heure"
      }
     ]
    },
    {
     "id": "nl103a",
     "lv": 3,
     "title": "Qui est qui ?",
     "quiz": true,
     "base": "Famille de base : de broer (frère), de zus (sœur), de zoon (fils), de dochter (fille), de ouders (parents).",
     "ex": "Mijn zus woont in Gent en heeft een dochter.",
     "q": "Que dit-on ?",
     "options": [
      "Ma sœur habite à Gand et a une fille.",
      "Ma fille habite à Gand avec sa sœur.",
      "Mon frère habite à Gand et a une fille."
     ],
     "answer": 0,
     "explain": "zus = sœur, dochter = fille (l'enfant). « heeft » = a (hebben à la 3e personne).",
     "words": [
      {
       "w": "de zus",
       "f": "la sœur",
       "t": "La famille"
      },
      {
       "w": "de broer",
       "f": "le frère",
       "t": "La famille"
      },
      {
       "w": "de dochter",
       "f": "la fille (l'enfant)",
       "t": "La famille"
      },
      {
       "w": "de zoon",
       "f": "le fils",
       "t": "La famille"
      },
      {
       "w": "de ouders",
       "f": "les parents",
       "t": "La famille"
      },
      {
       "w": "Gent",
       "f": "Gand",
       "t": "La famille"
      }
     ]
    },
    {
     "id": "nl103b",
     "lv": 3,
     "title": "Son ou sa ?",
     "quiz": true,
     "base": "Le possessif suit le POSSESSEUR, pas l'objet : zijn = son/sa (à lui), haar = son/sa (à elle). Comme his/her en anglais.",
     "ex": "Marie belt ___ moeder elke dag.",
     "q": "Quelle forme complète la phrase ?",
     "options": [
      "zijn",
      "hun",
      "haar"
     ],
     "answer": 2,
     "explain": "Marie est une femme → haar moeder. « zijn moeder » voudrait dire la mère d'un homme. hun = leur.",
     "words": [
      {
       "w": "de moeder",
       "f": "la mère",
       "t": "La famille"
      },
      {
       "w": "de vader",
       "f": "le père",
       "t": "La famille"
      },
      {
       "w": "haar",
       "f": "son, sa (à elle)",
       "t": "La famille"
      },
      {
       "w": "elke dag",
       "f": "chaque jour",
       "t": "La famille"
      },
      {
       "w": "bellen",
       "f": "appeler, téléphoner",
       "t": "La famille"
      }
     ]
    },
    {
     "id": "nl103c",
     "lv": 3,
     "title": "Ta famille en une phrase",
     "speak": true,
     "base": "hebben = avoir : ik heb, jij hebt, hij heeft, wij hebben.",
     "fr": "J'ai un frère et deux sœurs.",
     "target": "Ik heb een broer en twee zussen",
     "alts": [
      "Ik heb een broer en 2 zussen"
     ],
     "explain": "Pluriel de zus : zussen (la consonne se double pour garder le u court).",
     "words": [
      {
       "w": "hebben",
       "f": "avoir",
       "t": "La famille"
      },
      {
       "w": "getrouwd",
       "f": "marié",
       "t": "La famille"
      },
      {
       "w": "de vriendin",
       "f": "l'amie, la copine",
       "t": "La famille"
      },
      {
       "w": "het gezin",
       "f": "la famille (le foyer)",
       "t": "La famille"
      },
      {
       "w": "de grootouders",
       "f": "les grands-parents",
       "t": "La famille"
      }
     ]
    },
    {
     "id": "nl104a",
     "lv": 4,
     "title": "Commander à la flamande",
     "quiz": true,
     "base": "« Mag ik ... ? » = puis-je avoir ... ? En Flandre, « een pintje » = une bière pression.",
     "ex": "Mag ik een pintje en een plat water, alstublieft?",
     "q": "Que commande-t-on ?",
     "options": [
      "Une bière pression et une eau plate.",
      "Un petit pain et une eau plate.",
      "Deux bières et une eau pétillante."
     ],
     "answer": 0,
     "explain": "pintje = bière pression (très flamand). plat water = eau plate, bruisend water = eau pétillante.",
     "words": [
      {
       "w": "Mag ik ...?",
       "f": "puis-je avoir ... ?",
       "t": "Au café"
      },
      {
       "w": "een pintje",
       "f": "une bière pression (Flandre)",
       "t": "Au café"
      },
      {
       "w": "het water",
       "f": "l'eau",
       "t": "Au café"
      },
      {
       "w": "plat water",
       "f": "eau plate",
       "t": "Au café"
      },
      {
       "w": "bruisend water",
       "f": "eau pétillante",
       "t": "Au café"
      }
     ]
    },
    {
     "id": "nl104b",
     "lv": 4,
     "title": "De ou het ?",
     "quiz": true,
     "base": "De pour la majorité des mots. Het pour tous les diminutifs en -je et pour une liste de mots à apprendre. Au pluriel, toujours de.",
     "ex": "___ broodje is lekker.",
     "q": "Quelle forme complète la phrase ?",
     "options": [
      "De",
      "Die",
      "Het"
     ],
     "answer": 2,
     "explain": "broodje finit par -je (diminutif) → toujours het. Au pluriel : de broodjes.",
     "words": [
      {
       "w": "het broodje",
       "f": "le petit pain, le sandwich",
       "t": "Au café"
      },
      {
       "w": "de kaas",
       "f": "le fromage",
       "t": "Au café"
      },
      {
       "w": "de ham",
       "f": "le jambon",
       "t": "Au café"
      },
      {
       "w": "lekker",
       "f": "bon, délicieux",
       "t": "Au café"
      },
      {
       "w": "de thee",
       "f": "le thé",
       "t": "Au café"
      }
     ]
    },
    {
     "id": "nl104c",
     "lv": 4,
     "title": "Je voudrais",
     "speak": true,
     "base": "« Ik wil graag ... » = je voudrais. C'est poli et très courant au comptoir.",
     "fr": "Je voudrais un café avec du lait.",
     "target": "Ik wil graag een koffie met melk",
     "alts": [
      "Ik zou graag een koffie met melk willen",
      "Graag een koffie met melk"
     ],
     "explain": "Encore plus poli : « Ik zou graag een koffie met melk willen ». Pas d'article devant melk (du lait).",
     "words": [
      {
       "w": "Ik wil graag ...",
       "f": "je voudrais ...",
       "t": "Au café"
      },
      {
       "w": "de melk",
       "f": "le lait",
       "t": "Au café"
      },
      {
       "w": "de suiker",
       "f": "le sucre",
       "t": "Au café"
      },
      {
       "w": "met",
       "f": "avec",
       "t": "Au café"
      },
      {
       "w": "zonder",
       "f": "sans",
       "t": "Au café"
      }
     ]
    },
    {
     "id": "nl105a",
     "lv": 5,
     "title": "Ta semaine",
     "quiz": true,
     "base": "Les jours : maandag, dinsdag, woensdag, donderdag, vrijdag, zaterdag, zondag. « op woensdag » = le mercredi.",
     "ex": "Op woensdag werk ik thuis.",
     "q": "Que dit cette personne ?",
     "options": [
      "Le mercredi, je travaille à la maison.",
      "Mercredi, je travaille au bureau.",
      "Le jeudi, je travaille à la maison."
     ],
     "answer": 0,
     "explain": "woensdag = mercredi (donderdag = jeudi, piège fréquent). thuis = à la maison.",
     "words": [
      {
       "w": "maandag",
       "f": "lundi",
       "t": "Jours et semaine"
      },
      {
       "w": "dinsdag",
       "f": "mardi",
       "t": "Jours et semaine"
      },
      {
       "w": "woensdag",
       "f": "mercredi",
       "t": "Jours et semaine"
      },
      {
       "w": "donderdag",
       "f": "jeudi",
       "t": "Jours et semaine"
      },
      {
       "w": "vrijdag",
       "f": "vendredi",
       "t": "Jours et semaine"
      },
      {
       "w": "thuis",
       "f": "à la maison",
       "t": "Jours et semaine"
      }
     ]
    },
    {
     "id": "nl105b",
     "lv": 5,
     "title": "Le verbe en 2e place",
     "quiz": true,
     "base": "Le verbe conjugué est TOUJOURS le 2e élément de la phrase. Si tu commences par un mot de temps, le sujet passe derrière le verbe.",
     "ex": "Morgen ___ naar Gent.",
     "q": "Quelle forme complète la phrase ?",
     "options": [
      "ik ga",
      "ik gaan",
      "ga ik"
     ],
     "answer": 2,
     "explain": "Morgen (1) + ga (2) + ik. « Morgen ik ga » est LA faute typique du francophone.",
     "words": [
      {
       "w": "morgen",
       "f": "demain",
       "t": "Jours et semaine"
      },
      {
       "w": "gaan",
       "f": "aller",
       "t": "Jours et semaine"
      },
      {
       "w": "naar",
       "f": "vers, à (direction)",
       "t": "Jours et semaine"
      },
      {
       "w": "zaterdag",
       "f": "samedi",
       "t": "Jours et semaine"
      },
      {
       "w": "zondag",
       "f": "dimanche",
       "t": "Jours et semaine"
      }
     ]
    },
    {
     "id": "nl105c",
     "lv": 5,
     "title": "Ton week-end",
     "speak": true,
     "base": "Même règle : « In het weekend » occupe la 1re place, donc verbe puis sujet.",
     "fr": "Le week-end, je fais de l'aïkido.",
     "target": "In het weekend doe ik aikido",
     "alts": [
      "In het weekend doe ik aan aikido"
     ],
     "explain": "In het weekend (1) + doe (2) + ik. On dit aussi « aan aikido doen ».",
     "words": [
      {
       "w": "doen",
       "f": "faire",
       "t": "Jours et semaine"
      },
      {
       "w": "de week",
       "f": "la semaine",
       "t": "Jours et semaine"
      },
      {
       "w": "soms",
       "f": "parfois",
       "t": "Jours et semaine"
      },
      {
       "w": "altijd",
       "f": "toujours",
       "t": "Jours et semaine"
      },
      {
       "w": "nooit",
       "f": "jamais",
       "t": "Jours et semaine"
      }
     ]
    },
    {
     "id": "nl106a",
     "lv": 6,
     "title": "Au guichet",
     "quiz": true,
     "base": "« een retourtje » = un aller-retour, « een enkele reis » = un aller simple.",
     "ex": "Een retourtje naar Leuven, alstublieft.",
     "q": "Que demande-t-on ?",
     "options": [
      "Un aller-retour pour Louvain, s'il vous plaît.",
      "Un aller simple pour Louvain, s'il vous plaît.",
      "Le retour depuis Louvain, s'il vous plaît."
     ],
     "answer": 0,
     "explain": "retourtje = aller-retour. Leuven = Louvain.",
     "words": [
      {
       "w": "een retourtje",
       "f": "un aller-retour",
       "t": "En ville et en train"
      },
      {
       "w": "een enkele reis",
       "f": "un aller simple",
       "t": "En ville et en train"
      },
      {
       "w": "de trein",
       "f": "le train",
       "t": "En ville et en train"
      },
      {
       "w": "het spoor",
       "f": "la voie (à la gare)",
       "t": "En ville et en train"
      },
      {
       "w": "Leuven",
       "f": "Louvain",
       "t": "En ville et en train"
      }
     ]
    },
    {
     "id": "nl106b",
     "lv": 6,
     "title": "Poser une question",
     "quiz": true,
     "base": "Question oui/non : le verbe passe en tête. Le -t ne tombe qu'avec jij : « Ga jij ? » mais « Gaat deze trein ? ».",
     "ex": "___ deze trein naar Brussel?",
     "q": "Quelle forme complète la phrase ?",
     "options": [
      "Gaan",
      "Ga",
      "Gaat"
     ],
     "answer": 2,
     "explain": "Sujet = deze trein (il) → gaat. « Ga » seulement avec ik, ou avec jij placé après le verbe.",
     "words": [
      {
       "w": "deze",
       "f": "ce, cette (mots en de)",
       "t": "En ville et en train"
      },
      {
       "w": "de bus",
       "f": "le bus",
       "t": "En ville et en train"
      },
      {
       "w": "de tram",
       "f": "le tram",
       "t": "En ville et en train"
      },
      {
       "w": "de halte",
       "f": "l'arrêt",
       "t": "En ville et en train"
      },
      {
       "w": "overstappen",
       "f": "changer (de train, de bus)",
       "t": "En ville et en train"
      }
     ]
    },
    {
     "id": "nl106c",
     "lv": 6,
     "title": "L'horaire du train",
     "speak": true,
     "base": "« Hoe laat ... ? » = à quelle heure ... ? Le verbe suit directement.",
     "fr": "À quelle heure part le train pour Bruxelles ?",
     "target": "Hoe laat vertrekt de trein naar Brussel",
     "explain": "Mot interrogatif (1) + verbe (2) + sujet. vertrekken = partir.",
     "words": [
      {
       "w": "hoe laat",
       "f": "à quelle heure",
       "t": "En ville et en train"
      },
      {
       "w": "vertrekken",
       "f": "partir",
       "t": "En ville et en train"
      },
      {
       "w": "de vertraging",
       "f": "le retard",
       "t": "En ville et en train"
      },
      {
       "w": "afgeschaft",
       "f": "supprimé (train)",
       "t": "En ville et en train"
      },
      {
       "w": "het perron",
       "f": "le quai",
       "t": "En ville et en train"
      }
     ]
    },
    {
     "id": "nl107a",
     "lv": 7,
     "title": "Ton métier",
     "quiz": true,
     "base": "« werken als ... » = travailler comme ... En Flandre, les offres d'emploi écrivent souvent « business analist ».",
     "ex": "Ik werk als business analist in een datateam.",
     "q": "Que dit cette personne ?",
     "options": [
      "Je travaille comme business analyst dans une équipe data.",
      "Je cherche un business analyst pour mon équipe.",
      "Je travaille avec un analyste sur des données."
     ],
     "answer": 0,
     "explain": "werken als = travailler comme. Pas d'article devant le métier : « Ik ben analist ».",
     "words": [
      {
       "w": "werken als",
       "f": "travailler comme",
       "t": "Au bureau"
      },
      {
       "w": "het team",
       "f": "l'équipe",
       "t": "Au bureau"
      },
      {
       "w": "het kantoor",
       "f": "le bureau (le lieu)",
       "t": "Au bureau"
      },
      {
       "w": "de baas",
       "f": "le chef",
       "t": "Au bureau"
      },
      {
       "w": "de laptop",
       "f": "l'ordinateur portable",
       "t": "Au bureau"
      }
     ]
    },
    {
     "id": "nl107b",
     "lv": 7,
     "title": "Le présent",
     "quiz": true,
     "base": "Radical + rien pour ik, + t pour jij/u/hij/zij, + en au pluriel. werken : ik werk, hij werkt, wij werken.",
     "ex": "Mijn collega ___ vandaag thuis.",
     "q": "Quelle forme complète la phrase ?",
     "options": [
      "werk",
      "werken",
      "werkt"
     ],
     "answer": 2,
     "explain": "mijn collega = hij/zij → werk + t = werkt.",
     "words": [
      {
       "w": "maken",
       "f": "faire, fabriquer",
       "t": "Au bureau"
      },
      {
       "w": "schrijven",
       "f": "écrire",
       "t": "Au bureau"
      },
      {
       "w": "lezen",
       "f": "lire",
       "t": "Au bureau"
      },
      {
       "w": "controleren",
       "f": "vérifier, contrôler",
       "t": "Au bureau"
      },
      {
       "w": "het rapport",
       "f": "le rapport",
       "t": "Au bureau"
      }
     ]
    },
    {
     "id": "nl107c",
     "lv": 7,
     "title": "Ton agenda",
     "speak": true,
     "base": "Ordre habituel en néerlandais : quand, puis quoi. « om tien uur » vient avant « een vergadering ».",
     "fr": "J'ai une réunion avec l'équipe à dix heures.",
     "target": "Ik heb om tien uur een vergadering met het team",
     "alts": [
      "Om tien uur heb ik een vergadering met het team",
      "Ik heb om 10 uur een vergadering met het team"
     ],
     "explain": "On peut aussi commencer par le temps : « Om tien uur heb ik ... » (inversion).",
     "words": [
      {
       "w": "de afspraak",
       "f": "le rendez-vous",
       "t": "Au bureau"
      },
      {
       "w": "de agenda",
       "f": "l'agenda",
       "t": "Au bureau"
      },
      {
       "w": "de pauze",
       "f": "la pause",
       "t": "Au bureau"
      },
      {
       "w": "de lunch",
       "f": "le repas de midi",
       "t": "Au bureau"
      }
     ]
    },
    {
     "id": "nl108a",
     "lv": 8,
     "title": "Où tu vis",
     "quiz": true,
     "base": "het huis (maison), het appartement, de tuin (jardin), de keuken (cuisine), de slaapkamer (chambre).",
     "ex": "We wonen in een huis met een kleine tuin.",
     "q": "Que dit-on ?",
     "options": [
      "Nous habitons dans une maison avec un petit jardin.",
      "Nous habitons un appartement avec une terrasse.",
      "Nous cherchons une maison avec un grand jardin."
     ],
     "answer": 0,
     "explain": "klein = petit (kleine devant un mot en de), groot = grand. we = wij en version courte.",
     "words": [
      {
       "w": "het huis",
       "f": "la maison",
       "t": "La maison"
      },
      {
       "w": "de tuin",
       "f": "le jardin",
       "t": "La maison"
      },
      {
       "w": "het appartement",
       "f": "l'appartement",
       "t": "La maison"
      },
      {
       "w": "de keuken",
       "f": "la cuisine",
       "t": "La maison"
      },
      {
       "w": "de slaapkamer",
       "f": "la chambre",
       "t": "La maison"
      },
      {
       "w": "klein",
       "f": "petit",
       "t": "La maison"
      },
      {
       "w": "groot",
       "f": "grand",
       "t": "La maison"
      }
     ]
    },
    {
     "id": "nl108b",
     "lv": 8,
     "title": "Niet ou geen ?",
     "quiz": true,
     "base": "geen = pas de / aucun, à la place de « een » ou devant un nom sans article. niet = pas, pour tout le reste.",
     "ex": "Ik heb ___ auto.",
     "q": "Quelle forme complète la phrase ?",
     "options": [
      "niet",
      "niet een",
      "geen"
     ],
     "answer": 2,
     "explain": "« een auto » devient « geen auto ». « Ik heb niet een auto » sonne comme du français traduit.",
     "words": [
      {
       "w": "geen",
       "f": "pas de, aucun",
       "t": "La maison"
      },
      {
       "w": "niet",
       "f": "pas, ne ... pas",
       "t": "La maison"
      },
      {
       "w": "de auto",
       "f": "la voiture",
       "t": "La maison"
      },
      {
       "w": "de fiets",
       "f": "le vélo",
       "t": "La maison"
      },
      {
       "w": "de trap",
       "f": "l'escalier",
       "t": "La maison"
      }
     ]
    },
    {
     "id": "nl108c",
     "lv": 8,
     "title": "Ta maison en deux mots",
     "speak": true,
     "base": "« maar wel » = mais quand même : un contraste chaleureux après une négation.",
     "fr": "Ma maison n'est pas grande, mais elle est accueillante.",
     "target": "Mijn huis is niet groot maar wel gezellig",
     "alts": [
      "Mijn huis is niet groot maar het is gezellig"
     ],
     "explain": "gezellig : convivial, chaleureux, où on se sent bien. Un mot que les Flamands adorent.",
     "words": [
      {
       "w": "maar",
       "f": "mais",
       "t": "La maison"
      },
      {
       "w": "wel",
       "f": "bien, quand même (contraste)",
       "t": "La maison"
      },
      {
       "w": "gezellig",
       "f": "convivial, chaleureux",
       "t": "La maison"
      },
      {
       "w": "de woonkamer",
       "f": "le salon",
       "t": "La maison"
      },
      {
       "w": "oud",
       "f": "vieux",
       "t": "La maison"
      },
      {
       "w": "nieuw",
       "f": "nouveau",
       "t": "La maison"
      }
     ]
    },
    {
     "id": "nl109a",
     "lv": 9,
     "title": "Combien ?",
     "quiz": true,
     "base": "« Hoeveel kost ... ? » = combien coûte ... ? kosten = coûter.",
     "ex": "Hoeveel kost een kilo appels?",
     "q": "Que demande-t-on ?",
     "options": [
      "Combien coûte un kilo de pommes ?",
      "Combien de pommes y a-t-il dans un kilo ?",
      "Un kilo de pommes, s'il vous plaît."
     ],
     "answer": 0,
     "explain": "hoeveel = combien. Pas de « de » après kilo : een kilo appels.",
     "words": [
      {
       "w": "hoeveel",
       "f": "combien",
       "t": "Faire les courses"
      },
      {
       "w": "kosten",
       "f": "coûter",
       "t": "Faire les courses"
      },
      {
       "w": "de appel",
       "f": "la pomme",
       "t": "Faire les courses"
      },
      {
       "w": "de winkel",
       "f": "le magasin",
       "t": "Faire les courses"
      },
      {
       "w": "de supermarkt",
       "f": "le supermarché",
       "t": "Faire les courses"
      },
      {
       "w": "de bakker",
       "f": "le boulanger",
       "t": "Faire les courses"
      }
     ]
    },
    {
     "id": "nl109b",
     "lv": 9,
     "title": "Le pluriel en -en",
     "quiz": true,
     "base": "Pluriel le plus courant : -en. Une voyelle longue écrite double (aa, oo) s'écrit simple quand la syllabe s'ouvre : tomaat → to-ma-ten.",
     "ex": "Ik koop drie ___.",
     "q": "Quelle forme complète la phrase ?",
     "options": [
      "tomaats",
      "tomaaten",
      "tomaten"
     ],
     "answer": 2,
     "explain": "tomaat → tomaten : on ajoute -en et aa devient a, car la syllabe « ma » est ouverte. Même chose : brood → broden.",
     "words": [
      {
       "w": "kopen",
       "f": "acheter",
       "t": "Faire les courses"
      },
      {
       "w": "de tomaat",
       "f": "la tomate",
       "t": "Faire les courses"
      },
      {
       "w": "het brood",
       "f": "le pain",
       "t": "Faire les courses"
      },
      {
       "w": "de groenten",
       "f": "les légumes",
       "t": "Faire les courses"
      },
      {
       "w": "het fruit",
       "f": "les fruits",
       "t": "Faire les courses"
      }
     ]
    },
    {
     "id": "nl109c",
     "lv": 9,
     "title": "Payer par carte",
     "speak": true,
     "base": "Avec un verbe modal (kunnen, willen, mogen), l'infinitif part à la FIN de la phrase.",
     "fr": "Je peux payer par carte ?",
     "target": "Kan ik met de kaart betalen",
     "alts": [
      "Kan ik met kaart betalen",
      "Mag ik met de kaart betalen"
     ],
     "explain": "kan (2e position, ici en tête car c'est une question) ... betalen (à la fin). En Belgique on entend aussi « met Bancontact betalen ».",
     "words": [
      {
       "w": "betalen",
       "f": "payer",
       "t": "Faire les courses"
      },
      {
       "w": "de kaart",
       "f": "la carte",
       "t": "Faire les courses"
      },
      {
       "w": "cash",
       "f": "en liquide",
       "t": "Faire les courses"
      },
      {
       "w": "de kassa",
       "f": "la caisse",
       "t": "Faire les courses"
      },
      {
       "w": "het kasticket",
       "f": "le ticket de caisse (Belgique)",
       "t": "Faire les courses"
      }
     ]
    },
    {
     "id": "nl110a",
     "lv": 10,
     "title": "Ton temps libre",
     "quiz": true,
     "base": "« in mijn vrije tijd » = pendant mon temps libre. Le verbe reste en 2e position : « In mijn vrije tijd lees ik ».",
     "ex": "In mijn vrije tijd lees ik manga en maak ik dingen met mijn 3D-printer.",
     "q": "Que dit cette personne ?",
     "options": [
      "Pendant mon temps libre, je lis des mangas et je fabrique des objets avec mon imprimante 3D.",
      "Pendant mon temps libre, je dessine des mangas et j'imprime des livres.",
      "Pendant mon temps libre, je vends des mangas et des imprimantes 3D."
     ],
     "answer": 0,
     "explain": "lezen = lire, maken = faire, fabriquer. dingen = des choses, des objets.",
     "words": [
      {
       "w": "de vrije tijd",
       "f": "le temps libre",
       "t": "Loisirs"
      },
      {
       "w": "de hobby",
       "f": "le hobby, le loisir",
       "t": "Loisirs"
      },
      {
       "w": "de 3D-printer",
       "f": "l'imprimante 3D",
       "t": "Loisirs"
      },
      {
       "w": "het ding",
       "f": "la chose, l'objet",
       "t": "Loisirs"
      },
      {
       "w": "de strip",
       "f": "la bande dessinée",
       "t": "Loisirs"
      }
     ]
    },
    {
     "id": "nl110b",
     "lv": 10,
     "title": "Aimer faire : graag",
     "quiz": true,
     "base": "Aimer FAIRE quelque chose = verbe + graag : « Ik lees graag » = j'aime lire. Aimer une chose ou une personne = « Ik hou van ... ».",
     "ex": "Ik kook ___.",
     "q": "Quelle forme complète la phrase ?",
     "options": [
      "leuk",
      "hou van",
      "graag"
     ],
     "answer": 2,
     "explain": "« Ik kook graag » = j'aime cuisiner. graag se place juste après le verbe conjugué.",
     "words": [
      {
       "w": "graag",
       "f": "volontiers (aimer faire)",
       "t": "Loisirs"
      },
      {
       "w": "Ik hou van ...",
       "f": "j'aime ... (une chose, une personne)",
       "t": "Loisirs"
      },
      {
       "w": "koken",
       "f": "cuisiner",
       "t": "Loisirs"
      },
      {
       "w": "leuk",
       "f": "chouette, sympa",
       "t": "Loisirs"
      },
      {
       "w": "sporten",
       "f": "faire du sport",
       "t": "Loisirs"
      }
     ]
    },
    {
     "id": "nl110c",
     "lv": 10,
     "title": "Ce que tu aimes regarder",
     "speak": true,
     "base": "kijken naar = regarder ; luisteren naar = écouter. graag vient juste après le verbe.",
     "fr": "J'aime regarder des films japonais.",
     "target": "Ik kijk graag naar Japanse films",
     "alts": [
      "Ik kijk graag Japanse films"
     ],
     "explain": "kijk (verbe) + graag + naar Japanse films. Japans devient Japanse devant un nom au pluriel.",
     "words": [
      {
       "w": "kijken naar",
       "f": "regarder",
       "t": "Loisirs"
      },
      {
       "w": "de film",
       "f": "le film",
       "t": "Loisirs"
      },
      {
       "w": "Japans",
       "f": "japonais",
       "t": "Loisirs"
      },
      {
       "w": "de muziek",
       "f": "la musique",
       "t": "Loisirs"
      },
      {
       "w": "luisteren naar",
       "f": "écouter",
       "t": "Loisirs"
      }
     ]
    }
   ],
   "exam": {
    "kind": "quiz",
    "pass": 12,
    "items": [
     {
      "ex": "drieëndertig",
      "q": "Quel nombre est-ce ?",
      "options": [
       "23",
       "13",
       "33"
      ],
      "answer": 2
     },
     {
      "ex": "Het is half negen.",
      "q": "Quelle heure est-il ?",
      "options": [
       "9 h 15",
       "8 h 30",
       "9 h 30"
      ],
      "answer": 1
     },
     {
      "ex": "Jullie ___ te laat.",
      "q": "Quelle forme complète la phrase ?",
      "options": [
       "zijn",
       "is",
       "bent"
      ],
      "answer": 0
     },
     {
      "ex": "Vrijdag ___ thuis.",
      "q": "Quelle forme complète la phrase ?",
      "options": [
       "ik werk",
       "ik werkt",
       "werk ik"
      ],
      "answer": 2
     },
     {
      "ex": "Ik heb vandaag ___ tijd.",
      "q": "Quelle forme complète la phrase ?",
      "options": [
       "nee",
       "geen",
       "niet"
      ],
      "answer": 1
     },
     {
      "ex": "Peter belt ___ dochter.",
      "q": "Quelle forme complète la phrase ?",
      "options": [
       "zijn",
       "haar",
       "hun"
      ],
      "answer": 0
     },
     {
      "ex": "___ huisje is klein.",
      "q": "Quelle forme complète la phrase ?",
      "options": [
       "De",
       "Die",
       "Het"
      ],
      "answer": 2
     },
     {
      "ex": "Kan ik hier met Bancontact betalen?",
      "q": "Que demande-t-on ?",
      "options": [
       "Combien coûte un paiement par carte.",
       "Si on peut payer avec Bancontact ici.",
       "Où se trouve le distributeur Bancontact."
      ],
      "answer": 1
     },
     {
      "ex": "Een enkele reis naar Gent, alstublieft.",
      "q": "Que demande-t-on ?",
      "options": [
       "Un aller simple pour Gand, s'il vous plaît.",
       "Un aller-retour pour Gand, s'il vous plaît.",
       "Le prochain train pour Gand, s'il vous plaît."
      ],
      "answer": 0
     },
     {
      "q": "Comment dire « J'aime cuisiner » ?",
      "options": [
       "Ik graag kook.",
       "Ik hou koken.",
       "Ik kook graag."
      ],
      "answer": 2
     },
     {
      "ex": "A: Hoe laat begint de vergadering? B: Om kwart over tien.",
      "q": "À quelle heure commence la réunion ?",
      "options": [
       "10 h 30",
       "10 h 15",
       "9 h 45"
      ],
      "answer": 1
     },
     {
      "ex": "Mijn ouders wonen in Vlaanderen, maar mijn broer woont in Brussel.",
      "q": "Où habite le frère ?",
      "options": [
       "À Bruxelles",
       "En Flandre",
       "En Wallonie"
      ],
      "answer": 0
     },
     {
      "ex": "___ jij morgen op kantoor?",
      "q": "Quelle forme complète la phrase ?",
      "options": [
       "Bent",
       "Is",
       "Ben"
      ],
      "answer": 2
     },
     {
      "ex": "Ik koop twee ___.",
      "q": "Quelle forme complète la phrase ?",
      "options": [
       "brooden",
       "broden",
       "broods"
      ],
      "answer": 1
     },
     {
      "ex": "A: Wil je een koffie? B: Nee, liever een thee met citroen.",
      "q": "Que veut B ?",
      "options": [
       "Un thé au citron",
       "Un café au lait",
       "Rien du tout"
      ],
      "answer": 0
     }
    ]
   }
  },
  {
   "n": 2,
   "key": "vnl2",
   "name": "Survie",
   "verb": "Se débrouiller au quotidien",
   "kanji": "歩",
   "color": "--ai",
   "levels": [
    "Demander son chemin",
    "Au restaurant",
    "Chez le médecin",
    "Au téléphone",
    "La météo",
    "Rendez-vous et agenda",
    "Au magasin",
    "Le logement",
    "Transports",
    "Mon travail data"
   ],
   "intro": "Tu te débrouilles seul en Flandre : trouver ton chemin, manger au resto, aller chez le médecin, téléphoner, prendre rendez-vous, parler de ton boulot data. À la fin, 15 questions inédites, 12 bonnes réponses pour passer.",
   "lessons": [
    {
     "id": "nl201a",
     "lv": 1,
     "title": "Suivre un itinéraire",
     "quiz": true,
     "base": "rechtdoor = tout droit, links = à gauche, rechts = à droite. « de tweede straat » = la deuxième rue.",
     "ex": "Ga rechtdoor en neem de tweede straat links.",
     "q": "Que te dit-on ?",
     "options": [
      "Va tout droit et prends la deuxième rue à gauche.",
      "Va tout droit et prends la deuxième rue à droite.",
      "Tourne à gauche, puis va tout droit jusqu'à la deuxième rue."
     ],
     "answer": 0,
     "explain": "links = à gauche, rechts = à droite (proche de l'anglais « right »). nemen = prendre.",
     "words": [
      {
       "w": "rechtdoor",
       "f": "tout droit",
       "t": "Demander son chemin"
      },
      {
       "w": "links",
       "f": "à gauche",
       "t": "Demander son chemin"
      },
      {
       "w": "rechts",
       "f": "à droite",
       "t": "Demander son chemin"
      },
      {
       "w": "de straat",
       "f": "la rue",
       "t": "Demander son chemin"
      },
      {
       "w": "de hoek",
       "f": "le coin",
       "t": "Demander son chemin"
      },
      {
       "w": "nemen",
       "f": "prendre",
       "t": "Demander son chemin"
      }
     ]
    },
    {
     "id": "nl201b",
     "lv": 1,
     "title": "L'impératif",
     "quiz": true,
     "base": "Pour une consigne : le radical seul, sans sujet. gaan → Ga !, nemen → Neem !, slaan → Sla ! Pas de -t.",
     "ex": "___ hier rechtsaf, alstublieft.",
     "q": "Quelle forme complète la phrase ?",
     "options": [
      "Slaat",
      "Slaan",
      "Sla"
     ],
     "answer": 2,
     "explain": "Impératif = radical : Sla rechtsaf (tourne à droite). « Slaat » ou « Slaan » gardent une terminaison, c'est faux ici.",
     "words": [
      {
       "w": "rechtsaf",
       "f": "(tourner) à droite",
       "t": "Demander son chemin"
      },
      {
       "w": "linksaf",
       "f": "(tourner) à gauche",
       "t": "Demander son chemin"
      },
      {
       "w": "het kruispunt",
       "f": "le carrefour",
       "t": "Demander son chemin"
      },
      {
       "w": "de rotonde",
       "f": "le rond-point",
       "t": "Demander son chemin"
      },
      {
       "w": "het verkeerslicht",
       "f": "le feu de circulation",
       "t": "Demander son chemin"
      }
     ]
    },
    {
     "id": "nl201c",
     "lv": 1,
     "title": "Trouver une pharmacie",
     "speak": true,
     "base": "« Is er ... ? » = est-ce qu'il y a ... ? « in de buurt » = près d'ici, dans le coin.",
     "fr": "Pardon, il y a une pharmacie près d'ici ?",
     "target": "Pardon, is er hier een apotheek in de buurt",
     "alts": [
      "Is er hier een apotheek in de buurt"
     ],
     "explain": "er is = il y a ; dans la question, le verbe passe devant : is er ... ?",
     "words": [
      {
       "w": "pardon",
       "f": "pardon, excusez-moi",
       "t": "Demander son chemin"
      },
      {
       "w": "de apotheek",
       "f": "la pharmacie",
       "t": "Demander son chemin"
      },
      {
       "w": "in de buurt",
       "f": "près d'ici, dans le coin",
       "t": "Demander son chemin"
      },
      {
       "w": "er is",
       "f": "il y a",
       "t": "Demander son chemin"
      },
      {
       "w": "ver",
       "f": "loin",
       "t": "Demander son chemin"
      },
      {
       "w": "dichtbij",
       "f": "près",
       "t": "Demander son chemin"
      }
     ]
    },
    {
     "id": "nl202a",
     "lv": 2,
     "title": "Lire la carte",
     "quiz": true,
     "base": "het voorgerecht (entrée), het hoofdgerecht (plat), het dessert. De ober (serveur) demande : « Wat neemt u? »",
     "ex": "Wat neemt u als hoofdgerecht?",
     "q": "Que demande le serveur ?",
     "options": [
      "Que prenez-vous comme plat principal ?",
      "Que prenez-vous comme dessert ?",
      "Vous prenez une entrée ?"
     ],
     "answer": 0,
     "explain": "hoofd = tête, principal ; gerecht = plat. « als » = comme (en tant que).",
     "words": [
      {
       "w": "het voorgerecht",
       "f": "l'entrée (plat)",
       "t": "Au restaurant"
      },
      {
       "w": "het hoofdgerecht",
       "f": "le plat principal",
       "t": "Au restaurant"
      },
      {
       "w": "het dessert",
       "f": "le dessert",
       "t": "Au restaurant"
      },
      {
       "w": "de ober",
       "f": "le serveur",
       "t": "Au restaurant"
      },
      {
       "w": "de menukaart",
       "f": "la carte (au restaurant)",
       "t": "Au restaurant"
      },
      {
       "w": "bestellen",
       "f": "commander",
       "t": "Au restaurant"
      }
     ]
    },
    {
     "id": "nl202b",
     "lv": 2,
     "title": "L'adjectif prend -e",
     "quiz": true,
     "base": "Devant un nom, l'adjectif prend -e : de rustige tafel, een rustige tafel. Seule exception : un mot en het avec een (ou sans article) : een rustig plekje.",
     "ex": "We willen graag een ___ tafel voor vier.",
     "q": "Quelle forme complète la phrase ?",
     "options": [
      "rustig",
      "rustigen",
      "rustige"
     ],
     "answer": 2,
     "explain": "tafel est un mot en de → rustige, même après een. -en n'existe pas pour les adjectifs en néerlandais moderne.",
     "words": [
      {
       "w": "rustig",
       "f": "calme",
       "t": "Au restaurant"
      },
      {
       "w": "de tafel",
       "f": "la table",
       "t": "Au restaurant"
      },
      {
       "w": "reserveren",
       "f": "réserver",
       "t": "Au restaurant"
      },
      {
       "w": "vrij",
       "f": "libre",
       "t": "Au restaurant"
      },
      {
       "w": "bezet",
       "f": "occupé",
       "t": "Au restaurant"
      }
     ]
    },
    {
     "id": "nl202c",
     "lv": 2,
     "title": "Payer séparément",
     "speak": true,
     "base": "apart = séparément, samen = ensemble. En Belgique, le service est en principe compris.",
     "fr": "Nous payons séparément, s'il vous plaît.",
     "target": "We betalen apart, alstublieft",
     "alts": [
      "Wij betalen apart, alstublieft",
      "We betalen apart"
     ],
     "explain": "Le verbe « betalen » en 2e position, « apart » juste après.",
     "words": [
      {
       "w": "apart",
       "f": "séparément",
       "t": "Au restaurant"
      },
      {
       "w": "samen",
       "f": "ensemble",
       "t": "Au restaurant"
      },
      {
       "w": "de fooi",
       "f": "le pourboire",
       "t": "Au restaurant"
      },
      {
       "w": "inbegrepen",
       "f": "compris",
       "t": "Au restaurant"
      },
      {
       "w": "Het was heerlijk",
       "f": "c'était délicieux",
       "t": "Au restaurant"
      }
     ]
    },
    {
     "id": "nl203a",
     "lv": 3,
     "title": "Dire où tu as mal",
     "quiz": true,
     "base": "« Ik heb ...pijn » : hoofdpijn (tête), buikpijn (ventre), keelpijn (gorge). de koorts = la fièvre.",
     "ex": "Ik heb hoofdpijn en een beetje koorts.",
     "q": "Que dit le patient ?",
     "options": [
      "J'ai mal à la tête et un peu de fièvre.",
      "J'ai mal au ventre et un peu froid.",
      "J'ai mal à la tête depuis un peu de temps."
     ],
     "answer": 0,
     "explain": "hoofd = tête + pijn = douleur. « een beetje » = un peu.",
     "words": [
      {
       "w": "de hoofdpijn",
       "f": "le mal de tête",
       "t": "Chez le médecin"
      },
      {
       "w": "de koorts",
       "f": "la fièvre",
       "t": "Chez le médecin"
      },
      {
       "w": "de buikpijn",
       "f": "le mal de ventre",
       "t": "Chez le médecin"
      },
      {
       "w": "ziek",
       "f": "malade",
       "t": "Chez le médecin"
      },
      {
       "w": "de dokter",
       "f": "le médecin",
       "t": "Chez le médecin"
      },
      {
       "w": "hoesten",
       "f": "tousser",
       "t": "Chez le médecin"
      }
     ]
    },
    {
     "id": "nl203b",
     "lv": 3,
     "title": "Moeten + infinitif",
     "quiz": true,
     "base": "moeten = devoir : ik moet, jij moet, hij moet, wij moeten. Après un modal, l'infinitif part à la FIN, sans « te ».",
     "ex": "De dokter zegt: u moet in bed ___.",
     "q": "Quelle forme complète la phrase ?",
     "options": [
      "blijft",
      "te blijven",
      "blijven"
     ],
     "answer": 2,
     "explain": "moet (2e place) ... blijven (infinitif à la fin). Pas de « te » après moeten, kunnen, willen, mogen.",
     "words": [
      {
       "w": "blijven",
       "f": "rester",
       "t": "Chez le médecin"
      },
      {
       "w": "de pil",
       "f": "le comprimé",
       "t": "Chez le médecin"
      },
      {
       "w": "drie keer per dag",
       "f": "trois fois par jour",
       "t": "Chez le médecin"
      },
      {
       "w": "het voorschrift",
       "f": "l'ordonnance",
       "t": "Chez le médecin"
      },
      {
       "w": "rusten",
       "f": "se reposer",
       "t": "Chez le médecin"
      }
     ]
    },
    {
     "id": "nl203c",
     "lv": 3,
     "title": "Prendre rendez-vous",
     "speak": true,
     "base": "« een afspraak maken » = prendre rendez-vous. « bij de dokter » = chez le médecin.",
     "fr": "Je voudrais prendre rendez-vous chez le médecin.",
     "target": "Ik wil graag een afspraak maken bij de dokter",
     "alts": [
      "Ik wil graag een afspraak bij de dokter maken",
      "Ik zou graag een afspraak maken bij de dokter"
     ],
     "explain": "En Belgique, la salle d'attente se dit « de wachtzaal » (aux Pays-Bas : wachtkamer).",
     "words": [
      {
       "w": "een afspraak maken",
       "f": "prendre rendez-vous",
       "t": "Chez le médecin"
      },
      {
       "w": "de wachtzaal",
       "f": "la salle d'attente (Belgique)",
       "t": "Chez le médecin"
      },
      {
       "w": "de huisarts",
       "f": "le médecin généraliste",
       "t": "Chez le médecin"
      },
      {
       "w": "het ziekenhuis",
       "f": "l'hôpital",
       "t": "Chez le médecin"
      },
      {
       "w": "de mutualiteit",
       "f": "la mutuelle (Belgique)",
       "t": "Chez le médecin"
      }
     ]
    },
    {
     "id": "nl204a",
     "lv": 4,
     "title": "Décrocher",
     "quiz": true,
     "base": "Au téléphone, on se présente avec « Met + nom » = c'est ... à l'appareil.",
     "ex": "Met Sarah van de helpdesk. Waarmee kan ik u helpen?",
     "q": "Que dit Sarah ?",
     "options": [
      "Sarah du helpdesk. En quoi puis-je vous aider ?",
      "Avec Sarah du helpdesk. Qui voulez-vous aider ?",
      "Sarah cherche le helpdesk. Pouvez-vous l'aider ?"
     ],
     "answer": 0,
     "explain": "« Met Sarah » = c'est Sarah (à l'appareil). « Waarmee » = avec quoi, en quoi.",
     "words": [
      {
       "w": "Met (+ ton nom)",
       "f": "c'est ... à l'appareil",
       "t": "Au téléphone"
      },
      {
       "w": "Waarmee kan ik u helpen?",
       "f": "en quoi puis-je vous aider ?",
       "t": "Au téléphone"
      },
      {
       "w": "helpen",
       "f": "aider",
       "t": "Au téléphone"
      },
      {
       "w": "de gsm",
       "f": "le portable (Belgique)",
       "t": "Au téléphone"
      },
      {
       "w": "het nummer",
       "f": "le numéro",
       "t": "Au téléphone"
      }
     ]
    },
    {
     "id": "nl204b",
     "lv": 4,
     "title": "Verbes séparables",
     "quiz": true,
     "base": "Beaucoup de verbes ont une particule qui se détache au présent et part à la FIN : terugbellen → « Ik bel je terug ». opbellen → « Ik bel je op ».",
     "ex": "Ik bel u straks ___.",
     "q": "Quelle forme complète la phrase ?",
     "options": [
      "terugbellen",
      "om terug",
      "terug"
     ],
     "answer": 2,
     "explain": "terugbellen se coupe : bel (2e place) ... terug (à la fin).",
     "words": [
      {
       "w": "opbellen",
       "f": "appeler (au téléphone)",
       "t": "Au téléphone"
      },
      {
       "w": "terugbellen",
       "f": "rappeler",
       "t": "Au téléphone"
      },
      {
       "w": "straks",
       "f": "tout à l'heure, plus tard",
       "t": "Au téléphone"
      },
      {
       "w": "doorverbinden",
       "f": "transférer (un appel)",
       "t": "Au téléphone"
      },
      {
       "w": "ophangen",
       "f": "raccrocher",
       "t": "Au téléphone"
      }
     ]
    },
    {
     "id": "nl204c",
     "lv": 4,
     "title": "Demander quelqu'un",
     "speak": true,
     "base": "« spreken met » = parler à. meneer = monsieur, mevrouw = madame.",
     "fr": "Je peux parler à monsieur Peeters ?",
     "target": "Kan ik met meneer Peeters spreken",
     "alts": [
      "Mag ik meneer Peeters spreken",
      "Kan ik meneer Peeters spreken"
     ],
     "explain": "Modal en tête (question), infinitif « spreken » à la fin.",
     "words": [
      {
       "w": "spreken met",
       "f": "parler à",
       "t": "Au téléphone"
      },
      {
       "w": "meneer",
       "f": "monsieur",
       "t": "Au téléphone"
      },
      {
       "w": "mevrouw",
       "f": "madame",
       "t": "Au téléphone"
      },
      {
       "w": "even",
       "f": "un instant, rapidement",
       "t": "Au téléphone"
      },
      {
       "w": "Blijft u even aan de lijn?",
       "f": "restez en ligne un instant ?",
       "t": "Au téléphone"
      }
     ]
    },
    {
     "id": "nl205a",
     "lv": 5,
     "title": "Le temps qu'il fait",
     "quiz": true,
     "base": "het weer = le temps (météo). het regent = il pleut. zonnig = ensoleillé. « morgen wordt het ... » = demain il fera ...",
     "ex": "Het regent al de hele dag, maar morgen wordt het zonnig.",
     "q": "Que dit-on ?",
     "options": [
      "Il pleut toute la journée, mais demain il fera beau.",
      "Il a plu hier, mais aujourd'hui il fait beau.",
      "Il pleut toute la journée, et demain aussi."
     ],
     "answer": 0,
     "explain": "« al de hele dag » = déjà toute la journée. worden = devenir : « het wordt zonnig ».",
     "words": [
      {
       "w": "het regent",
       "f": "il pleut",
       "t": "La météo"
      },
      {
       "w": "zonnig",
       "f": "ensoleillé",
       "t": "La météo"
      },
      {
       "w": "het weer",
       "f": "le temps (météo)",
       "t": "La météo"
      },
      {
       "w": "koud",
       "f": "froid",
       "t": "La météo"
      },
      {
       "w": "warm",
       "f": "chaud",
       "t": "La météo"
      },
      {
       "w": "de wind",
       "f": "le vent",
       "t": "La météo"
      }
     ]
    },
    {
     "id": "nl205b",
     "lv": 5,
     "title": "Comparer : -er dan",
     "quiz": true,
     "base": "Comparatif : adjectif + er (koud → kouder). Après un -r : + der (duur → duurder). « que » = dan.",
     "ex": "Vandaag is het ___ dan gisteren.",
     "q": "Quelle forme complète la phrase ?",
     "options": [
      "meer koud",
      "kouder als",
      "kouder"
     ],
     "answer": 2,
     "explain": "kouder dan = plus froid que. « als » après un comparatif s'entend souvent, mais la norme est « dan ».",
     "words": [
      {
       "w": "dan",
       "f": "que (comparaison)",
       "t": "La météo"
      },
      {
       "w": "duur",
       "f": "cher",
       "t": "La météo"
      },
      {
       "w": "goedkoop",
       "f": "bon marché",
       "t": "La météo"
      },
      {
       "w": "beter",
       "f": "mieux, meilleur",
       "t": "La météo"
      },
      {
       "w": "meer",
       "f": "plus",
       "t": "La météo"
      }
     ]
    },
    {
     "id": "nl205c",
     "lv": 5,
     "title": "Prends un parapluie",
     "speak": true,
     "base": "meenemen = emporter : verbe séparable, « mee » part à la fin.",
     "fr": "Il fait mauvais, prends un parapluie.",
     "target": "Het is slecht weer, neem een paraplu mee",
     "alts": [
      "Het is slecht weer, neem een paraplu",
      "Het is slecht weer, neem je paraplu mee"
     ],
     "explain": "« Neem ... mee » : impératif + particule à la fin.",
     "words": [
      {
       "w": "slecht",
       "f": "mauvais",
       "t": "La météo"
      },
      {
       "w": "de paraplu",
       "f": "le parapluie",
       "t": "La météo"
      },
      {
       "w": "meenemen",
       "f": "emporter",
       "t": "La météo"
      },
      {
       "w": "de jas",
       "f": "la veste, le manteau",
       "t": "La météo"
      },
      {
       "w": "het sneeuwt",
       "f": "il neige",
       "t": "La météo"
      },
      {
       "w": "nat",
       "f": "mouillé",
       "t": "La météo"
      }
     ]
    },
    {
     "id": "nl206a",
     "lv": 6,
     "title": "Ça te va ?",
     "quiz": true,
     "base": "passen = convenir : « Past dat? » = ça te va ? En Belgique : de voormiddag (matinée), de namiddag (après-midi).",
     "ex": "Past donderdagnamiddag voor jou?",
     "q": "Que demande-t-on ?",
     "options": [
      "Jeudi après-midi, ça te va ?",
      "Tu passes jeudi après-midi ?",
      "Jeudi midi, tu es libre ?"
     ],
     "answer": 0,
     "explain": "passen = convenir, pas « passer ». namiddag : mot belge pour l'après-midi.",
     "words": [
      {
       "w": "passen",
       "f": "convenir (Past dat?)",
       "t": "Rendez-vous et agenda"
      },
      {
       "w": "de namiddag",
       "f": "l'après-midi (Belgique)",
       "t": "Rendez-vous et agenda"
      },
      {
       "w": "de voormiddag",
       "f": "la matinée (Belgique)",
       "t": "Rendez-vous et agenda"
      },
      {
       "w": "volgende",
       "f": "prochain",
       "t": "Rendez-vous et agenda"
      },
      {
       "w": "vorige",
       "f": "dernier, précédent",
       "t": "Rendez-vous et agenda"
      }
     ]
    },
    {
     "id": "nl206b",
     "lv": 6,
     "title": "Le futur proche : gaan",
     "quiz": true,
     "base": "Projet proche : gaan + infinitif à la fin. Avec un mot de temps en tête, inversion : « Volgende maand gaan we ... ».",
     "ex": "Volgende maand ___ verhuizen.",
     "q": "Quelle forme complète la phrase ?",
     "options": [
      "we gaan",
      "we gaat",
      "gaan we"
     ],
     "answer": 2,
     "explain": "Volgende maand (1) + gaan (2) + we. L'infinitif verhuizen reste à la fin.",
     "words": [
      {
       "w": "de maand",
       "f": "le mois",
       "t": "Rendez-vous et agenda"
      },
      {
       "w": "verhuizen",
       "f": "déménager",
       "t": "Rendez-vous et agenda"
      },
      {
       "w": "het jaar",
       "f": "l'année",
       "t": "Rendez-vous et agenda"
      },
      {
       "w": "binnenkort",
       "f": "bientôt",
       "t": "Rendez-vous et agenda"
      },
      {
       "w": "later",
       "f": "plus tard",
       "t": "Rendez-vous et agenda"
      }
     ]
    },
    {
     "id": "nl206c",
     "lv": 6,
     "title": "Proposer un autre jour",
     "speak": true,
     "base": "« niet » se place à la fin, après le verbe : « Vrijdag kan ik niet ».",
     "fr": "Vendredi je ne peux pas, mais lundi c'est bon.",
     "target": "Vrijdag kan ik niet maar maandag is goed",
     "alts": [
      "Vrijdag kan ik niet, maar maandag is goed",
      "Ik kan vrijdag niet, maar maandag is goed"
     ],
     "explain": "Vrijdag (1) kan (2) ik niet. Après maar, ordre normal : maandag is goed.",
     "words": [
      {
       "w": "verplaatsen",
       "f": "déplacer",
       "t": "Rendez-vous et agenda"
      },
      {
       "w": "annuleren",
       "f": "annuler",
       "t": "Rendez-vous et agenda"
      },
      {
       "w": "bevestigen",
       "f": "confirmer",
       "t": "Rendez-vous et agenda"
      },
      {
       "w": "de datum",
       "f": "la date",
       "t": "Rendez-vous et agenda"
      },
      {
       "w": "Dat komt goed uit",
       "f": "ça tombe bien",
       "t": "Rendez-vous et agenda"
      }
     ]
    },
    {
     "id": "nl207a",
     "lv": 7,
     "title": "Une autre taille ?",
     "quiz": true,
     "base": "de maat = la taille (vêtement), de kleur = la couleur. kleiner = plus petit.",
     "ex": "Heeft u deze trui ook in een kleinere maat?",
     "q": "Que demande le client ?",
     "options": [
      "Vous avez ce pull aussi en plus petite taille ?",
      "Vous avez ce pull aussi dans une autre couleur ?",
      "Ce pull est-il plus petit que l'autre ?"
     ],
     "answer": 0,
     "explain": "trui = pull, maat = taille. kleinere : comparatif + -e devant le nom.",
     "words": [
      {
       "w": "de trui",
       "f": "le pull",
       "t": "Au magasin"
      },
      {
       "w": "de maat",
       "f": "la taille (vêtement)",
       "t": "Au magasin"
      },
      {
       "w": "de kleur",
       "f": "la couleur",
       "t": "Au magasin"
      },
      {
       "w": "het pashokje",
       "f": "la cabine d'essayage",
       "t": "Au magasin"
      },
      {
       "w": "de broek",
       "f": "le pantalon",
       "t": "Au magasin"
      },
      {
       "w": "het hemd",
       "f": "la chemise",
       "t": "Au magasin"
      }
     ]
    },
    {
     "id": "nl207b",
     "lv": 7,
     "title": "Le, la, les : hem, haar, ze",
     "quiz": true,
     "base": "Pronoms compléments : mij/me, jou/je, hem, haar, ons, jullie, ze. Pour des CHOSES au pluriel : toujours ze (hen/hun = personnes).",
     "ex": "Die schoenen zijn mooi. Ik neem ___.",
     "q": "Quelle forme complète la phrase ?",
     "options": [
      "hen",
      "hun",
      "ze"
     ],
     "answer": 2,
     "explain": "Les chaussures sont des choses → ze. hen et hun ne s'utilisent que pour des personnes.",
     "words": [
      {
       "w": "de schoenen",
       "f": "les chaussures",
       "t": "Au magasin"
      },
      {
       "w": "mooi",
       "f": "beau, joli",
       "t": "Au magasin"
      },
      {
       "w": "hem",
       "f": "le, lui (complément)",
       "t": "Au magasin"
      },
      {
       "w": "ons",
       "f": "nous (complément)",
       "t": "Au magasin"
      },
      {
       "w": "ruilen",
       "f": "échanger",
       "t": "Au magasin"
      }
     ]
    },
    {
     "id": "nl207c",
     "lv": 7,
     "title": "Je regarde juste",
     "speak": true,
     "base": "rondkijken = regarder un peu partout. « gewoon even » adoucit : juste un instant.",
     "fr": "Je regarde juste, merci.",
     "target": "Ik kijk gewoon even rond, dank u",
     "alts": [
      "Ik kijk gewoon even rond, merci",
      "Ik kijk even rond, dank u"
     ],
     "explain": "rondkijken est séparable : kijk ... rond. En Flandre, « merci » s'entend aussi très souvent.",
     "words": [
      {
       "w": "rondkijken",
       "f": "jeter un œil, regarder",
       "t": "Au magasin"
      },
      {
       "w": "gewoon",
       "f": "simplement, juste",
       "t": "Au magasin"
      },
      {
       "w": "de korting",
       "f": "la réduction",
       "t": "Au magasin"
      },
      {
       "w": "de solden",
       "f": "les soldes (Belgique)",
       "t": "Au magasin"
      },
      {
       "w": "merci",
       "f": "merci (courant en Flandre)",
       "t": "Au magasin"
      }
     ]
    },
    {
     "id": "nl208a",
     "lv": 8,
     "title": "Lire une annonce",
     "quiz": true,
     "base": "de huur = le loyer, huren = louer, de huisbaas = le propriétaire. « per maand » = par mois.",
     "ex": "Het appartement heeft twee slaapkamers en de huur is negenhonderd euro per maand.",
     "q": "Que dit l'annonce ?",
     "options": [
      "L'appartement a deux chambres et le loyer est de 900 euros par mois.",
      "L'appartement a deux pièces et coûte 900 euros à l'achat.",
      "L'appartement a deux chambres et les charges sont de 900 euros."
     ],
     "answer": 0,
     "explain": "de huur = le loyer (pas l'achat). Les charges se disent « de kosten ».",
     "words": [
      {
       "w": "de huur",
       "f": "le loyer",
       "t": "Le logement"
      },
      {
       "w": "huren",
       "f": "louer",
       "t": "Le logement"
      },
      {
       "w": "de huisbaas",
       "f": "le propriétaire (bailleur)",
       "t": "Le logement"
      },
      {
       "w": "de kosten",
       "f": "les charges, les frais",
       "t": "Le logement"
      },
      {
       "w": "per maand",
       "f": "par mois",
       "t": "Le logement"
      }
     ]
    },
    {
     "id": "nl208b",
     "lv": 8,
     "title": "Il y a : er is, er zijn",
     "quiz": true,
     "base": "il y a = er is (singulier), er zijn (pluriel). Si la phrase commence par un lieu, le verbe vient juste après : « In de straat zijn er ... ».",
     "ex": "In de straat ___ twee bakkers.",
     "q": "Quelle forme complète la phrase ?",
     "options": [
      "is er",
      "er zijn",
      "zijn er"
     ],
     "answer": 2,
     "explain": "Deux boulangers = pluriel → zijn. Le lieu est en 1re place, donc le verbe passe devant er.",
     "words": [
      {
       "w": "de buren",
       "f": "les voisins",
       "t": "Le logement"
      },
      {
       "w": "de lift",
       "f": "l'ascenseur",
       "t": "Le logement"
      },
      {
       "w": "de parking",
       "f": "le parking",
       "t": "Le logement"
      },
      {
       "w": "het dak",
       "f": "le toit",
       "t": "Le logement"
      },
      {
       "w": "de verwarming",
       "f": "le chauffage",
       "t": "Le logement"
      }
     ]
    },
    {
     "id": "nl208c",
     "lv": 8,
     "title": "Une panne",
     "speak": true,
     "base": "werken = travailler, mais aussi fonctionner : « Het werkt niet » = ça ne marche pas.",
     "fr": "Le chauffage ne marche pas.",
     "target": "De verwarming werkt niet",
     "explain": "niet à la fin, après le verbe conjugué.",
     "words": [
      {
       "w": "kapot",
       "f": "cassé, en panne",
       "t": "Le logement"
      },
      {
       "w": "herstellen",
       "f": "réparer",
       "t": "Le logement"
      },
      {
       "w": "de loodgieter",
       "f": "le plombier",
       "t": "Le logement"
      },
      {
       "w": "de sleutel",
       "f": "la clé",
       "t": "Le logement"
      },
      {
       "w": "het lek",
       "f": "la fuite",
       "t": "Le logement"
      }
     ]
    },
    {
     "id": "nl209a",
     "lv": 9,
     "title": "Annonce en gare",
     "quiz": true,
     "base": "Les villes ont un nom néerlandais : Antwerpen (Anvers), Luik (Liège), Bergen (Mons), Mechelen (Malines).",
     "ex": "De trein naar Antwerpen heeft tien minuten vertraging.",
     "q": "Qu'annonce-t-on ?",
     "options": [
      "Le train pour Anvers a dix minutes de retard.",
      "Le train pour Anvers part dans dix minutes.",
      "Le train d'Anvers est arrivé avec dix minutes d'avance."
     ],
     "answer": 0,
     "explain": "vertraging = retard. « op tijd » = à l'heure.",
     "words": [
      {
       "w": "Antwerpen",
       "f": "Anvers",
       "t": "Transports"
      },
      {
       "w": "Luik",
       "f": "Liège",
       "t": "Transports"
      },
      {
       "w": "Bergen",
       "f": "Mons",
       "t": "Transports"
      },
      {
       "w": "Mechelen",
       "f": "Malines",
       "t": "Transports"
      },
      {
       "w": "aankomen",
       "f": "arriver",
       "t": "Transports"
      },
      {
       "w": "op tijd",
       "f": "à l'heure",
       "t": "Transports"
      }
     ]
    },
    {
     "id": "nl209b",
     "lv": 9,
     "title": "Want ou omdat ?",
     "quiz": true,
     "base": "want (car) garde l'ordre normal : sujet + verbe. omdat (parce que) envoie le verbe à la fin.",
     "ex": "Ik neem de bus, ___ de trein is afgeschaft.",
     "q": "Quelle forme complète la phrase ?",
     "options": [
      "omdat",
      "dus",
      "want"
     ],
     "answer": 2,
     "explain": "Ici, l'ordre est normal (de trein IS afgeschaft) → want. Avec omdat il faudrait : omdat de trein afgeschaft is.",
     "words": [
      {
       "w": "want",
       "f": "car",
       "t": "Transports"
      },
      {
       "w": "of",
       "f": "ou",
       "t": "Transports"
      },
      {
       "w": "omdat",
       "f": "parce que",
       "t": "Transports"
      },
      {
       "w": "de staking",
       "f": "la grève",
       "t": "Transports"
      },
      {
       "w": "de file",
       "f": "l'embouteillage",
       "t": "Transports"
      }
     ]
    },
    {
     "id": "nl209c",
     "lv": 9,
     "title": "Excuse de retard",
     "speak": true,
     "base": "« Er staat file » = il y a des bouchons : expression très courante en Flandre.",
     "fr": "Je suis en retard, il y a des bouchons.",
     "target": "Ik ben te laat want er staat file",
     "alts": [
      "Ik ben te laat, er staat file",
      "Ik ben te laat want er is file"
     ],
     "explain": "te laat = en retard (pour une personne). want garde l'ordre normal.",
     "words": [
      {
       "w": "te laat",
       "f": "en retard",
       "t": "Transports"
      },
      {
       "w": "vroeg",
       "f": "tôt",
       "t": "Transports"
      },
      {
       "w": "de snelweg",
       "f": "l'autoroute",
       "t": "Transports"
      },
      {
       "w": "de ring",
       "f": "le ring (périphérique)",
       "t": "Transports"
      },
      {
       "w": "het verkeer",
       "f": "la circulation",
       "t": "Transports"
      }
     ]
    },
    {
     "id": "nl210a",
     "lv": 10,
     "title": "Ce que tu fais",
     "quiz": true,
     "base": "En Belgique, on dit souvent « de databank » pour la base de données. de klantgegevens = les données clients.",
     "ex": "Ik controleer de kwaliteit van de klantgegevens.",
     "q": "Que fait cette personne ?",
     "options": [
      "Je vérifie la qualité des données clients.",
      "Je contrôle les clients de qualité.",
      "Je corrige les données des clients en retard."
     ],
     "answer": 0,
     "explain": "kwaliteit = qualité ; klant + gegevens = données clients (les mots se collent en néerlandais).",
     "words": [
      {
       "w": "de kwaliteit",
       "f": "la qualité",
       "t": "Mon travail data"
      },
      {
       "w": "de klantgegevens",
       "f": "les données clients",
       "t": "Mon travail data"
      },
      {
       "w": "de databank",
       "f": "la base de données",
       "t": "Mon travail data"
      },
      {
       "w": "de tabel",
       "f": "la table, le tableau",
       "t": "Mon travail data"
      },
      {
       "w": "het bestand",
       "f": "le fichier",
       "t": "Mon travail data"
      }
     ]
    },
    {
     "id": "nl210b",
     "lv": 10,
     "title": "Pour + infinitif : om ... te",
     "quiz": true,
     "base": "« pour faire » = om ... te + infinitif à la fin. Le francophone dit « voor » : c'est faux devant un verbe.",
     "ex": "Ik gebruik SQL ___ fouten te vinden.",
     "q": "Quelle forme complète la phrase ?",
     "options": [
      "voor",
      "naar",
      "om"
     ],
     "answer": 2,
     "explain": "om fouten te vinden = pour trouver des erreurs. voor + verbe est un calque du français.",
     "words": [
      {
       "w": "gebruiken",
       "f": "utiliser",
       "t": "Mon travail data"
      },
      {
       "w": "de fout",
       "f": "l'erreur",
       "t": "Mon travail data"
      },
      {
       "w": "vinden",
       "f": "trouver",
       "t": "Mon travail data"
      },
      {
       "w": "dubbel",
       "f": "en double",
       "t": "Mon travail data"
      },
      {
       "w": "zoeken",
       "f": "chercher",
       "t": "Mon travail data"
      }
     ]
    },
    {
     "id": "nl210c",
     "lv": 10,
     "title": "Ton projet",
     "speak": true,
     "base": "werken aan = travailler sur (un projet, une tâche).",
     "fr": "Je travaille sur la migration des données.",
     "target": "Ik werk aan de migratie van de gegevens",
     "alts": [
      "Ik werk aan de datamigratie"
     ],
     "explain": "aan, pas « op » : werken aan iets.",
     "words": [
      {
       "w": "werken aan",
       "f": "travailler sur",
       "t": "Mon travail data"
      },
      {
       "w": "de migratie",
       "f": "la migration",
       "t": "Mon travail data"
      },
      {
       "w": "het systeem",
       "f": "le système",
       "t": "Mon travail data"
      },
      {
       "w": "de deadline",
       "f": "l'échéance",
       "t": "Mon travail data"
      },
      {
       "w": "testen",
       "f": "tester",
       "t": "Mon travail data"
      }
     ]
    }
   ],
   "exam": {
    "kind": "quiz",
    "pass": 12,
    "items": [
     {
      "ex": "Ga hier linksaf en dan rechtdoor tot aan de kerk.",
      "q": "Que faut-il faire ?",
      "options": [
       "Tourner à droite, puis tout droit jusqu'à l'église.",
       "Aller tout droit, puis à gauche après l'église.",
       "Tourner à gauche, puis tout droit jusqu'à l'église."
      ],
      "answer": 2
     },
     {
      "ex": "Mijn broer is ___ dan ik.",
      "q": "Quelle forme complète la phrase ?",
      "options": [
       "ouder als",
       "ouder",
       "meer oud"
      ],
      "answer": 1
     },
     {
      "ex": "Wij hebben een ___ huis.",
      "q": "Quelle forme complète la phrase ?",
      "options": [
       "groot",
       "grote",
       "groten"
      ],
      "answer": 0
     },
     {
      "ex": "Het is een ___ straat.",
      "q": "Quelle forme complète la phrase ?",
      "options": [
       "druk",
       "drukken",
       "drukke"
      ],
      "answer": 2
     },
     {
      "ex": "Ik bel je morgen ___.",
      "q": "Quelle forme complète la phrase ?",
      "options": [
       "aan",
       "op",
       "om"
      ],
      "answer": 1
     },
     {
      "ex": "U ___ dit medicijn twee keer per dag nemen.",
      "q": "Quelle forme complète la phrase ?",
      "options": [
       "moet",
       "moeten",
       "moet te"
      ],
      "answer": 0
     },
     {
      "ex": "Ik ga naar de bakker ___ brood te kopen.",
      "q": "Quelle forme complète la phrase ?",
      "options": [
       "voor",
       "naar",
       "om"
      ],
      "answer": 2
     },
     {
      "ex": "Waar zijn mijn sleutels? Ik zie ___ niet.",
      "q": "Quelle forme complète la phrase ?",
      "options": [
       "hun",
       "ze",
       "hen"
      ],
      "answer": 1
     },
     {
      "ex": "A: Past dinsdagvoormiddag? B: Nee, dan heb ik een afspraak bij de tandarts. Woensdag kan wel.",
      "q": "Quand B est-il libre ?",
      "options": [
       "Mercredi",
       "Mardi matin",
       "Mardi après-midi"
      ],
      "answer": 0
     },
     {
      "ex": "In de wachtzaal ___ vijf mensen.",
      "q": "Quelle forme complète la phrase ?",
      "options": [
       "zit er",
       "er zitten",
       "zitten er"
      ],
      "answer": 2
     },
     {
      "q": "« Ik bel je terug » veut dire :",
      "options": [
       "Je t'ai appelé hier.",
       "Je te rappelle.",
       "Je t'appelle derrière."
      ],
      "answer": 1
     },
     {
      "ex": "Neem je jas mee, het wordt kouder.",
      "q": "Que conseille-t-on ?",
      "options": [
       "Prendre sa veste, il va faire plus froid.",
       "Enlever sa veste, il va faire plus chaud.",
       "Acheter une veste plus chaude."
      ],
      "answer": 0
     },
     {
      "ex": "Volgende week ___ naar Japan.",
      "q": "Quelle forme complète la phrase ?",
      "options": [
       "we gaan",
       "we gaat",
       "gaan we"
      ],
      "answer": 2
     },
     {
      "ex": "Ik kom niet, ___ ik ben ziek.",
      "q": "Quelle forme complète la phrase ?",
      "options": [
       "dus",
       "want",
       "omdat"
      ],
      "answer": 1
     },
     {
      "ex": "A: Met de helpdesk, goeiemiddag. B: Dag, mijn laptop start niet meer op.",
      "q": "Quel est le problème de B ?",
      "options": [
       "Son ordinateur portable ne démarre plus.",
       "Il a perdu son gsm.",
       "Il n'arrive pas à joindre le helpdesk."
      ],
      "answer": 0
     }
    ]
   }
  },
  {
   "n": 3,
   "key": "vnl3",
   "name": "Quotidien",
   "verb": "Raconter et s'organiser",
   "kanji": "常",
   "color": "--fin",
   "levels": [
    "Raconter son week-end",
    "Le passé avec zijn",
    "Tâches au travail",
    "Mails simples",
    "Santé et corps",
    "Faire des projets",
    "Sport et aïkido",
    "Fêtes en Belgique",
    "Impression 3D",
    "Voyage au Japon"
   ],
   "intro": "Tu racontes ce que tu as fait, tu écris des mails simples, tu fais des projets et tu parles de tes passions : aïkido, impression 3D, Japon. À la fin, 15 questions inédites, 12 bonnes réponses pour passer.",
   "lessons": [
    {
     "id": "nl301a",
     "lv": 1,
     "title": "Samedi dernier",
     "quiz": true,
     "base": "Pour raconter : hebben + participe à la FIN. « Ik heb gefietst » = j'ai fait du vélo.",
     "ex": "Zaterdag heb ik met vrienden langs de Schelde gefietst.",
     "q": "Qu'a fait cette personne ?",
     "options": [
      "Samedi, j'ai fait du vélo avec des amis le long de l'Escaut.",
      "Samedi, je vais faire du vélo avec des amis le long de l'Escaut.",
      "Samedi, des amis m'ont prêté un vélo près de l'Escaut."
     ],
     "answer": 0,
     "explain": "heb ... gefietst = passé composé. de Schelde = l'Escaut, qui traverse Anvers et Gand.",
     "words": [
      {
       "w": "fietsen",
       "f": "faire du vélo",
       "t": "Raconter son week-end"
      },
      {
       "w": "de vrienden",
       "f": "les amis",
       "t": "Raconter son week-end"
      },
      {
       "w": "langs",
       "f": "le long de",
       "t": "Raconter son week-end"
      },
      {
       "w": "de Schelde",
       "f": "l'Escaut",
       "t": "Raconter son week-end"
      },
      {
       "w": "wandelen",
       "f": "se promener, marcher",
       "t": "Raconter son week-end"
      }
     ]
    },
    {
     "id": "nl301b",
     "lv": 1,
     "title": "Le participe : ge...t ou ge...d ?",
     "quiz": true,
     "base": "Participe régulier : ge + radical + t ou d. Retiens « 't kofschip » : radical qui finit par t, k, f, s, ch ou p → t ; sinon → d.",
     "ex": "Gisteren heb ik tot laat ___.",
     "q": "Quelle forme complète la phrase ?",
     "options": [
      "gewerkd",
      "werkte",
      "gewerkt"
     ],
     "answer": 2,
     "explain": "werk finit par k (dans 't kofschip) → gewerkt. « werkte » est le prétérit, pas le participe.",
     "words": [
      {
       "w": "'t kofschip",
       "f": "moyen mnémotechnique (ge...t ou ge...d)",
       "t": "Raconter son week-end"
      },
      {
       "w": "gisteravond",
       "f": "hier soir",
       "t": "Raconter son week-end"
      },
      {
       "w": "vorig weekend",
       "f": "le week-end dernier",
       "t": "Raconter son week-end"
      },
      {
       "w": "laat",
       "f": "tard",
       "t": "Raconter son week-end"
      },
      {
       "w": "uitrusten",
       "f": "se reposer",
       "t": "Raconter son week-end"
      }
     ]
    },
    {
     "id": "nl301c",
     "lv": 1,
     "title": "Hier soir",
     "speak": true,
     "base": "Beaucoup de participes sont irréguliers : kijken → gekeken, eten → gegeten, zien → gezien.",
     "fr": "J'ai regardé un film hier soir.",
     "target": "Ik heb gisteravond naar een film gekeken",
     "alts": [
      "Ik heb gisteravond een film gekeken",
      "Gisteravond heb ik naar een film gekeken",
      "Ik heb gisteravond een film gezien"
     ],
     "explain": "heb (2e place) ... gekeken (à la fin). On entend aussi « een film gekeken » ou « een film gezien ».",
     "words": [
      {
       "w": "gekeken",
       "f": "regardé (kijken)",
       "t": "Raconter son week-end"
      },
      {
       "w": "gegeten",
       "f": "mangé (eten)",
       "t": "Raconter son week-end"
      },
      {
       "w": "gedronken",
       "f": "bu (drinken)",
       "t": "Raconter son week-end"
      },
      {
       "w": "geslapen",
       "f": "dormi (slapen)",
       "t": "Raconter son week-end"
      },
      {
       "w": "gezien",
       "f": "vu (zien)",
       "t": "Raconter son week-end"
      }
     ]
    },
    {
     "id": "nl302a",
     "lv": 2,
     "title": "Retour tardif",
     "quiz": true,
     "base": "Avec les verbes de déplacement vers un but, le passé composé se fait avec zijn : « We zijn gegaan ».",
     "ex": "We zijn naar de zee gegaan en zijn pas om middernacht thuisgekomen.",
     "q": "Que dit-on ?",
     "options": [
      "Nous sommes allés à la mer et ne sommes rentrés qu'à minuit.",
      "Nous allons à la mer et nous rentrerons à minuit.",
      "Nous sommes allés à la mer et sommes rentrés avant minuit."
     ],
     "answer": 0,
     "explain": "pas = seulement, pas avant (pour le temps). thuiskomen = rentrer à la maison.",
     "words": [
      {
       "w": "de zee",
       "f": "la mer",
       "t": "Le passé avec zijn"
      },
      {
       "w": "middernacht",
       "f": "minuit",
       "t": "Le passé avec zijn"
      },
      {
       "w": "pas",
       "f": "seulement, pas avant (temps)",
       "t": "Le passé avec zijn"
      },
      {
       "w": "thuiskomen",
       "f": "rentrer à la maison",
       "t": "Le passé avec zijn"
      },
      {
       "w": "de kust",
       "f": "la côte (belge)",
       "t": "Le passé avec zijn"
      }
     ]
    },
    {
     "id": "nl302b",
     "lv": 2,
     "title": "Zijn ou hebben ?",
     "quiz": true,
     "base": "zijn : déplacement vers un but ou changement d'état (gaan, komen, vertrekken, blijven, worden, vallen). hebben : presque tout le reste.",
     "ex": "Ik ___ gisteren naar Antwerpen gegaan.",
     "q": "Quelle forme complète la phrase ?",
     "options": [
      "heb",
      "was",
      "ben"
     ],
     "answer": 2,
     "explain": "gaan → zijn : ik ben gegaan. « ik heb gegaan » est la faute classique, calquée sur « j'ai ».",
     "words": [
      {
       "w": "gegaan",
       "f": "allé (gaan)",
       "t": "Le passé avec zijn"
      },
      {
       "w": "gekomen",
       "f": "venu (komen)",
       "t": "Le passé avec zijn"
      },
      {
       "w": "gebleven",
       "f": "resté (blijven)",
       "t": "Le passé avec zijn"
      },
      {
       "w": "geworden",
       "f": "devenu (worden)",
       "t": "Le passé avec zijn"
      },
      {
       "w": "gevallen",
       "f": "tombé (vallen)",
       "t": "Le passé avec zijn"
      }
     ]
    },
    {
     "id": "nl302c",
     "lv": 2,
     "title": "La grève",
     "speak": true,
     "base": "door = à cause de (ou par). aankomen → ik ben aangekomen.",
     "fr": "Je suis arrivé en retard à cause de la grève.",
     "target": "Ik ben te laat aangekomen door de staking",
     "alts": [
      "Door de staking ben ik te laat aangekomen",
      "Ik ben door de staking te laat aangekomen"
     ],
     "explain": "aankomen prend zijn. Le participe d'un verbe séparable : aan + ge + komen.",
     "words": [
      {
       "w": "door",
       "f": "à cause de, par",
       "t": "Le passé avec zijn"
      },
      {
       "w": "aangekomen",
       "f": "arrivé (aankomen)",
       "t": "Le passé avec zijn"
      },
      {
       "w": "vertrokken",
       "f": "parti (vertrekken)",
       "t": "Le passé avec zijn"
      },
      {
       "w": "gebeuren",
       "f": "se passer, arriver",
       "t": "Le passé avec zijn"
      },
      {
       "w": "Wat is er gebeurd?",
       "f": "qu'est-ce qui s'est passé ?",
       "t": "Le passé avec zijn"
      }
     ]
    },
    {
     "id": "nl303a",
     "lv": 3,
     "title": "Une petite demande",
     "quiz": true,
     "base": "nakijken = vérifier, relire. « voor » + moment = avant.",
     "ex": "Kun je deze lijst nakijken voor de vergadering van morgen?",
     "q": "Que demande ton collègue ?",
     "options": [
      "Tu peux vérifier cette liste avant la réunion de demain ?",
      "Tu peux envoyer cette liste après la réunion de demain ?",
      "Tu peux faire cette liste pendant la réunion de demain ?"
     ],
     "answer": 0,
     "explain": "nakijken est séparable : « Ik kijk het na ». voor = avant, na = après.",
     "words": [
      {
       "w": "nakijken",
       "f": "vérifier, relire",
       "t": "Tâches au travail"
      },
      {
       "w": "de lijst",
       "f": "la liste",
       "t": "Tâches au travail"
      },
      {
       "w": "voor",
       "f": "avant (temps), pour",
       "t": "Tâches au travail"
      },
      {
       "w": "na",
       "f": "après",
       "t": "Tâches au travail"
      },
      {
       "w": "klaar",
       "f": "prêt, fini",
       "t": "Tâches au travail"
      }
     ]
    },
    {
     "id": "nl303b",
     "lv": 3,
     "title": "Was et had",
     "quiz": true,
     "base": "Pour un état passé, on utilise le prétérit : zijn → was / waren, hebben → had / hadden.",
     "ex": "Gisteren ___ ik geen tijd voor de rapporten.",
     "q": "Quelle forme complète la phrase ?",
     "options": [
      "heb",
      "hadden",
      "had"
     ],
     "answer": 2,
     "explain": "Hier = passé → had. ik → singulier, donc pas hadden.",
     "words": [
      {
       "w": "druk",
       "f": "occupé, chargé",
       "t": "Tâches au travail"
      },
      {
       "w": "de taak",
       "f": "la tâche",
       "t": "Tâches au travail"
      },
      {
       "w": "de prioriteit",
       "f": "la priorité",
       "t": "Tâches au travail"
      },
      {
       "w": "dringend",
       "f": "urgent",
       "t": "Tâches au travail"
      },
      {
       "w": "eerst",
       "f": "d'abord",
       "t": "Tâches au travail"
      }
     ]
    },
    {
     "id": "nl303c",
     "lv": 3,
     "title": "Presque fini",
     "speak": true,
     "base": "klaar zijn met = avoir fini (quelque chose). bijna = presque.",
     "fr": "J'ai presque fini le rapport.",
     "target": "Ik ben bijna klaar met het rapport",
     "explain": "Pas de « hebben » ici : on est « prêt avec » le rapport.",
     "words": [
      {
       "w": "bijna",
       "f": "presque",
       "t": "Tâches au travail"
      },
      {
       "w": "klaar zijn met",
       "f": "avoir fini",
       "t": "Tâches au travail"
      },
      {
       "w": "afwerken",
       "f": "terminer, finaliser (Belgique)",
       "t": "Tâches au travail"
      },
      {
       "w": "de versie",
       "f": "la version",
       "t": "Tâches au travail"
      },
      {
       "w": "aanpassen",
       "f": "adapter, modifier",
       "t": "Tâches au travail"
      }
     ]
    },
    {
     "id": "nl304a",
     "lv": 4,
     "title": "Un mail de collègue",
     "quiz": true,
     "base": "Début : « Beste ... ». Fin pro : « Met vriendelijke groeten ». Fin entre collègues proches : « Groetjes ».",
     "ex": "Beste Sofie, in bijlage vind je het verslag van de vergadering. Met vriendelijke groeten, João",
     "q": "Que dit ce mail ?",
     "options": [
      "Chère Sofie, tu trouveras en pièce jointe le compte rendu de la réunion. Cordialement, João",
      "Chère Sofie, je joins la liste des participants à la réunion. Bises, João",
      "Chère Sofie, peux-tu m'envoyer le compte rendu de la réunion ? Merci, João"
     ],
     "answer": 0,
     "explain": "in bijlage = en pièce jointe (très belge). het verslag = le compte rendu.",
     "words": [
      {
       "w": "Beste ...",
       "f": "cher, chère ... (début de mail)",
       "t": "Mails simples"
      },
      {
       "w": "in bijlage",
       "f": "en pièce jointe",
       "t": "Mails simples"
      },
      {
       "w": "het verslag",
       "f": "le compte rendu",
       "t": "Mails simples"
      },
      {
       "w": "Met vriendelijke groeten",
       "f": "cordialement",
       "t": "Mails simples"
      },
      {
       "w": "Groetjes",
       "f": "bises, à plus (familier)",
       "t": "Mails simples"
      }
     ]
    },
    {
     "id": "nl304b",
     "lv": 4,
     "title": "Subordonnée : verbe à la fin",
     "quiz": true,
     "base": "Après dat, omdat, als, of... le verbe conjugué va à la FIN de la subordonnée.",
     "ex": "Ik schrijf je omdat ___.",
     "q": "Quelle forme complète la phrase ?",
     "options": [
      "ik heb een vraag",
      "heb ik een vraag",
      "ik een vraag heb"
     ],
     "answer": 2,
     "explain": "omdat → verbe à la fin : omdat ik een vraag heb. C'est LA règle qui fait sonner ton néerlandais juste.",
     "words": [
      {
       "w": "dat",
       "f": "que (conjonction)",
       "t": "Mails simples"
      },
      {
       "w": "de vraag",
       "f": "la question",
       "t": "Mails simples"
      },
      {
       "w": "het antwoord",
       "f": "la réponse",
       "t": "Mails simples"
      },
      {
       "w": "laten weten",
       "f": "faire savoir",
       "t": "Mails simples"
      },
      {
       "w": "Laat je iets weten?",
       "f": "tu me tiens au courant ?",
       "t": "Mails simples"
      }
     ]
    },
    {
     "id": "nl304c",
     "lv": 4,
     "title": "Remercier",
     "speak": true,
     "base": "bedankt voor = merci pour. Avec un possessif (je, mijn), l'adjectif prend -e, même devant un mot en het.",
     "fr": "Merci pour ta réponse rapide.",
     "target": "Bedankt voor je snelle antwoord",
     "alts": [
      "Bedankt voor jouw snelle antwoord",
      "Bedankt voor het snelle antwoord"
     ],
     "explain": "je snelle antwoord : possessif + adjectif en -e. Sans possessif : een snel antwoord.",
     "words": [
      {
       "w": "bedankt voor",
       "f": "merci pour",
       "t": "Mails simples"
      },
      {
       "w": "snel",
       "f": "rapide",
       "t": "Mails simples"
      },
      {
       "w": "zo snel mogelijk",
       "f": "dès que possible",
       "t": "Mails simples"
      },
      {
       "w": "alvast bedankt",
       "f": "merci d'avance",
       "t": "Mails simples"
      },
      {
       "w": "de herinnering",
       "f": "le rappel",
       "t": "Mails simples"
      }
     ]
    },
    {
     "id": "nl305a",
     "lv": 5,
     "title": "Une blessure",
     "quiz": true,
     "base": "Le corps : de enkel (cheville), de knie (genou), de rug (dos), de schouder (épaule).",
     "ex": "Ik heb mijn enkel verstuikt tijdens de training.",
     "q": "Que s'est-il passé ?",
     "options": [
      "Je me suis tordu la cheville pendant l'entraînement.",
      "Je me suis cassé le genou pendant l'entraînement.",
      "J'ai mal à la cheville depuis l'entraînement."
     ],
     "answer": 0,
     "explain": "verstuiken = se fouler, se tordre. tijdens = pendant.",
     "words": [
      {
       "w": "de enkel",
       "f": "la cheville",
       "t": "Santé et corps"
      },
      {
       "w": "de knie",
       "f": "le genou",
       "t": "Santé et corps"
      },
      {
       "w": "de rug",
       "f": "le dos",
       "t": "Santé et corps"
      },
      {
       "w": "de schouder",
       "f": "l'épaule",
       "t": "Santé et corps"
      },
      {
       "w": "verstuiken",
       "f": "se fouler, se tordre",
       "t": "Santé et corps"
      },
      {
       "w": "tijdens",
       "f": "pendant",
       "t": "Santé et corps"
      }
     ]
    },
    {
     "id": "nl305b",
     "lv": 5,
     "title": "Verbes réfléchis",
     "quiz": true,
     "base": "zich voelen = se sentir : ik voel me, jij voelt je, hij/zij voelt zich, wij voelen ons, jullie voelen je, zij voelen zich.",
     "ex": "Mijn collega voelt ___ niet goed.",
     "q": "Quelle forme complète la phrase ?",
     "options": [
      "hem",
      "haar",
      "zich"
     ],
     "answer": 2,
     "explain": "3e personne → zich, pour il comme pour elle. hem et haar désignent une autre personne.",
     "words": [
      {
       "w": "zich voelen",
       "f": "se sentir",
       "t": "Santé et corps"
      },
      {
       "w": "beter worden",
       "f": "guérir, aller mieux",
       "t": "Santé et corps"
      },
      {
       "w": "moe",
       "f": "fatigué",
       "t": "Santé et corps"
      },
      {
       "w": "zich haasten",
       "f": "se dépêcher",
       "t": "Santé et corps"
      },
      {
       "w": "zich vergissen",
       "f": "se tromper",
       "t": "Santé et corps"
      }
     ]
    },
    {
     "id": "nl305c",
     "lv": 5,
     "title": "Malade aujourd'hui",
     "speak": true,
     "base": "Ordre : ik voel me (réfléchi) + niet goed.",
     "fr": "Je ne me sens pas bien, je reste à la maison.",
     "target": "Ik voel me niet goed, ik blijf thuis",
     "alts": [
      "Ik voel me niet goed dus ik blijf thuis",
      "Ik voel me niet lekker, ik blijf thuis"
     ],
     "explain": "Au boulot, on « meldt zich ziek » : on se déclare malade.",
     "words": [
      {
       "w": "de griep",
       "f": "la grippe",
       "t": "Santé et corps"
      },
      {
       "w": "verkouden",
       "f": "enrhumé",
       "t": "Santé et corps"
      },
      {
       "w": "zich ziek melden",
       "f": "se déclarer malade",
       "t": "Santé et corps"
      },
      {
       "w": "Beterschap!",
       "f": "bon rétablissement !",
       "t": "Santé et corps"
      },
      {
       "w": "het doktersbriefje",
       "f": "le certificat médical",
       "t": "Santé et corps"
      }
     ]
    },
    {
     "id": "nl306a",
     "lv": 6,
     "title": "S'il fait beau",
     "quiz": true,
     "base": "als = si (condition) ou quand (habitude). « van plan zijn » = avoir l'intention.",
     "ex": "Als het mooi weer is, gaan we zondag picknicken.",
     "q": "Que dit-on ?",
     "options": [
      "S'il fait beau, nous irons pique-niquer dimanche.",
      "Quand il faisait beau, nous pique-niquions le dimanche.",
      "Même s'il fait beau, nous n'irons pas pique-niquer dimanche."
     ],
     "answer": 0,
     "explain": "Le présent néerlandais sert souvent de futur. als = si.",
     "words": [
      {
       "w": "als",
       "f": "si, quand",
       "t": "Faire des projets"
      },
      {
       "w": "picknicken",
       "f": "pique-niquer",
       "t": "Faire des projets"
      },
      {
       "w": "het plan",
       "f": "le plan, le projet",
       "t": "Faire des projets"
      },
      {
       "w": "van plan zijn",
       "f": "avoir l'intention",
       "t": "Faire des projets"
      },
      {
       "w": "misschien",
       "f": "peut-être",
       "t": "Faire des projets"
      }
     ]
    },
    {
     "id": "nl306b",
     "lv": 6,
     "title": "Subordonnée en tête",
     "quiz": true,
     "base": "Si la phrase commence par une subordonnée (Als ..., Omdat ...), elle occupe la 1re place : la principale commence par le VERBE.",
     "ex": "Als ik tijd heb, ___ je.",
     "q": "Quelle forme complète la phrase ?",
     "options": [
      "ik help",
      "ik helpen",
      "help ik"
     ],
     "answer": 2,
     "explain": "[Als ik tijd heb] (1) + help (2) + ik. Le verbe reste toujours en 2e position.",
     "words": [
      {
       "w": "tijd hebben",
       "f": "avoir le temps",
       "t": "Faire des projets"
      },
      {
       "w": "zin hebben in",
       "f": "avoir envie de",
       "t": "Faire des projets"
      },
      {
       "w": "uitnodigen",
       "f": "inviter",
       "t": "Faire des projets"
      },
      {
       "w": "afspreken",
       "f": "se donner rendez-vous",
       "t": "Faire des projets"
      },
      {
       "w": "het feest",
       "f": "la fête",
       "t": "Faire des projets"
      }
     ]
    },
    {
     "id": "nl306c",
     "lv": 6,
     "title": "Le Japon l'an prochain",
     "speak": true,
     "base": "van plan zijn om ... te + infinitif = avoir l'intention de ...",
     "fr": "J'ai l'intention d'aller au Japon l'année prochaine.",
     "target": "Ik ben van plan om volgend jaar naar Japan te gaan",
     "alts": [
      "Ik ben van plan volgend jaar naar Japan te gaan",
      "Volgend jaar ben ik van plan om naar Japan te gaan"
     ],
     "explain": "om ... te gaan : l'infinitif à la toute fin, précédé de te.",
     "words": [
      {
       "w": "volgend jaar",
       "f": "l'année prochaine",
       "t": "Faire des projets"
      },
      {
       "w": "Japan",
       "f": "le Japon",
       "t": "Faire des projets"
      },
      {
       "w": "de reis",
       "f": "le voyage",
       "t": "Faire des projets"
      },
      {
       "w": "sparen",
       "f": "économiser",
       "t": "Faire des projets"
      },
      {
       "w": "boeken",
       "f": "réserver (un voyage)",
       "t": "Faire des projets"
      }
     ]
    },
    {
     "id": "nl307a",
     "lv": 7,
     "title": "L'esprit de l'aïkido",
     "quiz": true,
     "base": "leren = apprendre. de tegenstander = l'adversaire. de kracht = la force.",
     "ex": "Bij aikido leer je de kracht van je tegenstander te gebruiken.",
     "q": "Que dit-on de l'aïkido ?",
     "options": [
      "En aïkido, tu apprends à utiliser la force de ton adversaire.",
      "En aïkido, tu apprends à être plus fort que ton adversaire.",
      "En aïkido, ton adversaire t'apprend à utiliser ta force."
     ],
     "answer": 0,
     "explain": "« je » = on, tu (sens général). leren + te + infinitif.",
     "words": [
      {
       "w": "leren",
       "f": "apprendre",
       "t": "Sport et aïkido"
      },
      {
       "w": "de kracht",
       "f": "la force",
       "t": "Sport et aïkido"
      },
      {
       "w": "de tegenstander",
       "f": "l'adversaire",
       "t": "Sport et aïkido"
      },
      {
       "w": "de vechtsport",
       "f": "le sport de combat, l'art martial",
       "t": "Sport et aïkido"
      },
      {
       "w": "de les",
       "f": "le cours, la leçon",
       "t": "Sport et aïkido"
      }
     ]
    },
    {
     "id": "nl307b",
     "lv": 7,
     "title": "J'en ai trois : er",
     "quiz": true,
     "base": "Avec un nombre sans nom, on ajoute er : « Ik heb er drie » = j'en ai trois.",
     "ex": "Hoeveel trainingen heb je per week? Ik heb ___ drie.",
     "q": "Quelle forme complète la phrase ?",
     "options": [
      "het",
      "ze",
      "er"
     ],
     "answer": 2,
     "explain": "er remplace le nom après un nombre, comme « en » en français. Sans er, la phrase sonne incomplète.",
     "words": [
      {
       "w": "er (+ nombre)",
       "f": "en (j'en ai deux)",
       "t": "Sport et aïkido"
      },
      {
       "w": "per week",
       "f": "par semaine",
       "t": "Sport et aïkido"
      },
      {
       "w": "de gordel",
       "f": "la ceinture (sport)",
       "t": "Sport et aïkido"
      },
      {
       "w": "zwart",
       "f": "noir",
       "t": "Sport et aïkido"
      },
      {
       "w": "de leraar",
       "f": "le professeur",
       "t": "Sport et aïkido"
      }
     ]
    },
    {
     "id": "nl307c",
     "lv": 7,
     "title": "Ton rythme",
     "speak": true,
     "base": "« twee keer per week » = deux fois par semaine.",
     "fr": "Je m'entraîne deux fois par semaine au dojo.",
     "target": "Ik train twee keer per week in de dojo",
     "alts": [
      "Ik train 2 keer per week in de dojo",
      "Ik train twee keer per week in de dojo"
     ],
     "explain": "trainen : ik train. Le complément de temps avant le lieu.",
     "words": [
      {
       "w": "trainen",
       "f": "s'entraîner",
       "t": "Sport et aïkido"
      },
      {
       "w": "de dojo",
       "f": "le dojo",
       "t": "Sport et aïkido"
      },
      {
       "w": "de keer",
       "f": "la fois",
       "t": "Sport et aïkido"
      },
      {
       "w": "in vorm",
       "f": "en forme",
       "t": "Sport et aïkido"
      },
      {
       "w": "zweten",
       "f": "transpirer",
       "t": "Sport et aïkido"
      }
     ]
    },
    {
     "id": "nl308a",
     "lv": 8,
     "title": "Le 6 décembre",
     "quiz": true,
     "base": "En Belgique, Sinterklaas (saint Nicolas) passe dans la nuit du 5 au 6 décembre et les enfants trouvent leurs cadeaux le matin du 6.",
     "ex": "Op zes december brengt Sinterklaas cadeautjes voor de kinderen.",
     "q": "Que dit-on ?",
     "options": [
      "Le 6 décembre, saint Nicolas apporte des cadeaux aux enfants.",
      "Le 6 décembre, les enfants offrent des cadeaux à saint Nicolas.",
      "Le 25 décembre, saint Nicolas apporte des cadeaux aux enfants."
     ],
     "answer": 0,
     "explain": "brengen = apporter. Op + date. Noël = Kerstmis, le 25.",
     "words": [
      {
       "w": "Sinterklaas",
       "f": "saint Nicolas",
       "t": "Fêtes en Belgique"
      },
      {
       "w": "het cadeau",
       "f": "le cadeau",
       "t": "Fêtes en Belgique"
      },
      {
       "w": "december",
       "f": "décembre",
       "t": "Fêtes en Belgique"
      },
      {
       "w": "Kerstmis",
       "f": "Noël",
       "t": "Fêtes en Belgique"
      },
      {
       "w": "Nieuwjaar",
       "f": "le Nouvel An",
       "t": "Fêtes en Belgique"
      }
     ]
    },
    {
     "id": "nl308b",
     "lv": 8,
     "title": "Qui, que : die ou dat",
     "quiz": true,
     "base": "Pronom relatif : die pour un mot en de ou un pluriel, dat pour un mot en het. Verbe à la fin de la relative.",
     "ex": "Het cadeau ___ ik kreeg, is een boek over Japan.",
     "q": "Quelle forme complète la phrase ?",
     "options": [
      "die",
      "wat",
      "dat"
     ],
     "answer": 2,
     "explain": "het cadeau → dat. « die » irait avec un mot en de (de trui die ik kreeg).",
     "words": [
      {
       "w": "krijgen",
       "f": "recevoir",
       "t": "Fêtes en Belgique"
      },
      {
       "w": "die",
       "f": "qui, que (mot en de, pluriel)",
       "t": "Fêtes en Belgique"
      },
      {
       "w": "het boek",
       "f": "le livre",
       "t": "Fêtes en Belgique"
      },
      {
       "w": "vieren",
       "f": "fêter",
       "t": "Fêtes en Belgique"
      },
      {
       "w": "de verjaardag",
       "f": "l'anniversaire",
       "t": "Fêtes en Belgique"
      }
     ]
    },
    {
     "id": "nl308c",
     "lv": 8,
     "title": "Les vœux",
     "speak": true,
     "base": "Entre le 1er et la mi-janvier, tout le monde se souhaite « Gelukkig nieuwjaar » au bureau.",
     "fr": "Bonne année et meilleurs vœux !",
     "target": "Gelukkig nieuwjaar en de beste wensen",
     "alts": [
      "Gelukkig nieuwjaar en beste wensen"
     ],
     "explain": "« Proficiat » sert à féliciter pour tout : un diplôme, une naissance, un anniversaire.",
     "words": [
      {
       "w": "Gelukkig nieuwjaar!",
       "f": "bonne année !",
       "t": "Fêtes en Belgique"
      },
      {
       "w": "de beste wensen",
       "f": "meilleurs vœux",
       "t": "Fêtes en Belgique"
      },
      {
       "w": "Vrolijk kerstfeest!",
       "f": "joyeux Noël !",
       "t": "Fêtes en Belgique"
      },
      {
       "w": "proficiat",
       "f": "félicitations",
       "t": "Fêtes en Belgique"
      },
      {
       "w": "Gelukkige verjaardag!",
       "f": "joyeux anniversaire !",
       "t": "Fêtes en Belgique"
      }
     ]
    },
    {
     "id": "nl309a",
     "lv": 9,
     "title": "Impression ratée",
     "quiz": true,
     "base": "lukken = réussir (ça marche), mislukken = rater. de laag = la couche.",
     "ex": "De print is mislukt: de eerste laag bleef niet aan de plaat plakken.",
     "q": "Que s'est-il passé ?",
     "options": [
      "L'impression a raté : la première couche n'adhérait pas au plateau.",
      "L'impression est réussie : la première couche est bien collée.",
      "L'imprimante est en panne : le plateau ne chauffe pas."
     ],
     "answer": 0,
     "explain": "mislukken prend zijn : de print IS mislukt. plakken = coller.",
     "words": [
      {
       "w": "mislukken",
       "f": "rater, échouer",
       "t": "Impression 3D"
      },
      {
       "w": "lukken",
       "f": "réussir (ça marche)",
       "t": "Impression 3D"
      },
      {
       "w": "de laag",
       "f": "la couche",
       "t": "Impression 3D"
      },
      {
       "w": "plakken",
       "f": "coller",
       "t": "Impression 3D"
      },
      {
       "w": "de plaat",
       "f": "le plateau",
       "t": "Impression 3D"
      }
     ]
    },
    {
     "id": "nl309b",
     "lv": 9,
     "title": "Les diminutifs",
     "quiz": true,
     "base": "Diminutif : + je (doos → doosje), + tje après une voyelle ou -l, -n, -r (la → laatje, stoel → stoeltje), + pje après -m (boom → boompje). Toujours het.",
     "ex": "Ik heb een klein ___ gemaakt voor mijn sleutels.",
     "q": "Quelle forme complète la phrase ?",
     "options": [
      "doostje",
      "doosie",
      "doosje"
     ],
     "answer": 2,
     "explain": "doos finit par s → simplement + je. « doosie » est de l'oral néerlandais, pas de l'écrit.",
     "words": [
      {
       "w": "de doos",
       "f": "la boîte",
       "t": "Impression 3D"
      },
      {
       "w": "de sleutelhanger",
       "f": "le porte-clés",
       "t": "Impression 3D"
      },
      {
       "w": "het onderdeel",
       "f": "la pièce (détachée)",
       "t": "Impression 3D"
      },
      {
       "w": "ontwerpen",
       "f": "concevoir",
       "t": "Impression 3D"
      },
      {
       "w": "verkopen",
       "f": "vendre",
       "t": "Impression 3D"
      }
     ]
    },
    {
     "id": "nl309c",
     "lv": 9,
     "title": "Ta petite boutique",
     "speak": true,
     "base": "online = en ligne. de bestelling = la commande.",
     "fr": "Je vends mes créations en ligne.",
     "target": "Ik verkoop mijn creaties online",
     "alts": [
      "Ik verkoop mijn creaties op het internet"
     ],
     "explain": "verkopen : ik verkoop. online se met en fin de phrase.",
     "words": [
      {
       "w": "online",
       "f": "en ligne",
       "t": "Impression 3D"
      },
      {
       "w": "de creatie",
       "f": "la création",
       "t": "Impression 3D"
      },
      {
       "w": "de bestelling",
       "f": "la commande",
       "t": "Impression 3D"
      },
      {
       "w": "versturen",
       "f": "envoyer (un colis)",
       "t": "Impression 3D"
      },
      {
       "w": "het pakje",
       "f": "le colis",
       "t": "Impression 3D"
      }
     ]
    },
    {
     "id": "nl310a",
     "lv": 10,
     "title": "Réserver un hôtel",
     "quiz": true,
     "base": "de kamer = la chambre (d'hôtel), la pièce. de nacht = la nuit. Les dates : « van tien tot dertien mei ».",
     "ex": "Ik wil graag een kamer reserveren voor drie nachten, van tien tot dertien mei.",
     "q": "Que demande-t-on ?",
     "options": [
      "Je voudrais réserver une chambre pour trois nuits, du 10 au 13 mai.",
      "Je voudrais réserver trois chambres pour une nuit, le 10 mai.",
      "Je voudrais annuler ma chambre du 10 au 13 mai."
     ],
     "answer": 0,
     "explain": "van ... tot ... = de ... à ... nachten = pluriel de nacht.",
     "words": [
      {
       "w": "de kamer",
       "f": "la chambre, la pièce",
       "t": "Voyage au Japon"
      },
      {
       "w": "de nacht",
       "f": "la nuit",
       "t": "Voyage au Japon"
      },
      {
       "w": "het hotel",
       "f": "l'hôtel",
       "t": "Voyage au Japon"
      },
      {
       "w": "mei",
       "f": "mai",
       "t": "Voyage au Japon"
      },
      {
       "w": "het paspoort",
       "f": "le passeport",
       "t": "Voyage au Japon"
      }
     ]
    },
    {
     "id": "nl310b",
     "lv": 10,
     "title": "Le plus beau : -ste",
     "quiz": true,
     "base": "Superlatif : adjectif + st, avec de/het : de mooiste, het grootste. Irréguliers : goed → beter → best, veel → meer → meest.",
     "ex": "Kyoto is de ___ stad die ik ken.",
     "q": "Quelle forme complète la phrase ?",
     "options": [
      "mooist",
      "mooister",
      "mooiste"
     ],
     "answer": 2,
     "explain": "mooi → mooiste : -st, puis le -e de l'adjectif devant le nom. Sans -e (mooist), il manque la terminaison.",
     "words": [
      {
       "w": "de stad",
       "f": "la ville",
       "t": "Voyage au Japon"
      },
      {
       "w": "de tempel",
       "f": "le temple",
       "t": "Voyage au Japon"
      },
      {
       "w": "best",
       "f": "le meilleur",
       "t": "Voyage au Japon"
      },
      {
       "w": "het meest",
       "f": "le plus",
       "t": "Voyage au Japon"
      },
      {
       "w": "beroemd",
       "f": "célèbre",
       "t": "Voyage au Japon"
      }
     ]
    },
    {
     "id": "nl310c",
     "lv": 10,
     "title": "Ton bilan",
     "speak": true,
     "base": "Prétérit de zijn : ik was, het was. maar = mais.",
     "fr": "Le voyage était fatigant mais génial.",
     "target": "De reis was vermoeiend maar fantastisch",
     "alts": [
      "De reis was vermoeiend maar geweldig",
      "De reis was vermoeiend, maar fantastisch"
     ],
     "explain": "vermoeiend = fatigant (qui fatigue), moe = fatigué (la personne).",
     "words": [
      {
       "w": "vermoeiend",
       "f": "fatigant",
       "t": "Voyage au Japon"
      },
      {
       "w": "fantastisch",
       "f": "génial, fantastique",
       "t": "Voyage au Japon"
      },
      {
       "w": "geweldig",
       "f": "formidable",
       "t": "Voyage au Japon"
      },
      {
       "w": "de vlucht",
       "f": "le vol",
       "t": "Voyage au Japon"
      },
      {
       "w": "het vliegtuig",
       "f": "l'avion",
       "t": "Voyage au Japon"
      }
     ]
    }
   ],
   "exam": {
    "kind": "quiz",
    "pass": 12,
    "items": [
     {
      "ex": "Gisteren ___ ik de hele dag gewerkt.",
      "q": "Quelle forme complète la phrase ?",
      "options": [
       "ben",
       "had",
       "heb"
      ],
      "answer": 2
     },
     {
      "ex": "Ze ___ om acht uur vertrokken.",
      "q": "Quelle forme complète la phrase ?",
      "options": [
       "heeft",
       "zijn",
       "hebben"
      ],
      "answer": 1
     },
     {
      "ex": "Ik heb gisteren een pizza ___.",
      "q": "Quelle forme complète la phrase ?",
      "options": [
       "gegeten",
       "geëet",
       "geeten"
      ],
      "answer": 0
     },
     {
      "ex": "Hij zegt dat hij morgen ___.",
      "q": "Quelle forme complète la phrase ?",
      "options": [
       "komt niet",
       "niet kom",
       "niet komt"
      ],
      "answer": 2
     },
     {
      "ex": "Als het regent, ___ thuis.",
      "q": "Quelle forme complète la phrase ?",
      "options": [
       "we blijft",
       "blijven we",
       "we blijven"
      ],
      "answer": 1
     },
     {
      "ex": "De collega ___ ik bel, werkt in Gent.",
      "q": "Quelle forme complète la phrase ?",
      "options": [
       "die",
       "dat",
       "wat"
      ],
      "answer": 0
     },
     {
      "ex": "Hij voelt ___ moe.",
      "q": "Quelle forme complète la phrase ?",
      "options": [
       "hem",
       "zijn",
       "zich"
      ],
      "answer": 2
     },
     {
      "ex": "Hoeveel broers heb je? Ik heb ___ twee.",
      "q": "Quelle forme complète la phrase ?",
      "options": [
       "het",
       "er",
       "ze"
      ],
      "answer": 1
     },
     {
      "ex": "Dat is het ___ restaurant van Gent.",
      "q": "Quelle forme complète la phrase ?",
      "options": [
       "beste",
       "goedste",
       "meest goede"
      ],
      "answer": 0
     },
     {
      "q": "Comment terminer poliment un mail professionnel ?",
      "options": [
       "Dikke kus",
       "Tot de volgende",
       "Met vriendelijke groeten"
      ],
      "answer": 2
     },
     {
      "ex": "Beste Tom, kun je me het bestand vóór vrijdag bezorgen? Alvast bedankt, Lien",
      "q": "Que demande Lien ?",
      "options": [
       "Recevoir le fichier après vendredi.",
       "Recevoir le fichier avant vendredi.",
       "Envoyer le fichier à Tom vendredi."
      ],
      "answer": 1
     },
     {
      "ex": "A: Wat heb je in het weekend gedaan? B: Ik ben naar de kust gereden en heb veel gewandeld.",
      "q": "Qu'a fait B ?",
      "options": [
       "Il est allé à la côte et s'est beaucoup promené.",
       "Il est resté chez lui et a beaucoup lu.",
       "Il ira à la côte le week-end prochain."
      ],
      "answer": 0
     },
     {
      "ex": "Ik ben van plan ___ meer te sporten.",
      "q": "Quelle forme complète la phrase ?",
      "options": [
       "voor",
       "te om",
       "om"
      ],
      "answer": 2
     },
     {
      "q": "« Proficiat ! » se dit pour :",
      "options": [
       "dire au revoir",
       "féliciter quelqu'un",
       "s'excuser"
      ],
      "answer": 1
     },
     {
      "ex": "We hadden geen tijd omdat de trein vertraging had.",
      "q": "Pourquoi n'avaient-ils pas le temps ?",
      "options": [
       "Parce que le train avait du retard.",
       "Parce qu'ils ont raté le train.",
       "Parce que le train était supprimé."
      ],
      "answer": 0
     }
    ]
   }
  },
  {
   "n": 4,
   "key": "vnl4",
   "name": "Autonome",
   "verb": "Travailler et téléphoner en néerlandais",
   "kanji": "自",
   "color": "--accent",
   "levels": [
    "Participer à une réunion",
    "Téléphone pro",
    "Mails pro",
    "Expliquer un problème data",
    "Donner son avis",
    "Planning et délais",
    "Raconter au passé",
    "Administration",
    "Médias et actualité",
    "Small talk avec les collègues"
   ],
   "intro": "Tu participes à une réunion, tu passes un coup de fil pro, tu écris un mail de suivi et tu expliques un problème de données à un collègue flamand. À la fin, 15 questions inédites, 12 bonnes réponses pour passer.",
   "lessons": [
    {
     "id": "nl401a",
     "lv": 1,
     "title": "Prendre la parole",
     "quiz": true,
     "base": "« Mag ik even ... ? » = je peux juste ... ? : la façon polie d'intervenir. herbekijken = revoir, réexaminer (très belge).",
     "ex": "Mag ik even iets toevoegen? Ik denk dat we de planning moeten herbekijken.",
     "q": "Que dit ce collègue ?",
     "options": [
      "Je peux ajouter quelque chose ? Je pense qu'on doit revoir le planning.",
      "Je peux partir un moment ? Je pense que le planning est bon.",
      "Je peux poser une question ? Qui a fait le planning ?"
     ],
     "answer": 0,
     "explain": "toevoegen = ajouter. Dans « dat we de planning moeten herbekijken », tous les verbes sont à la fin.",
     "words": [
      {
       "w": "toevoegen",
       "f": "ajouter",
       "t": "Participer à une réunion"
      },
      {
       "w": "de planning",
       "f": "le planning",
       "t": "Participer à une réunion"
      },
      {
       "w": "herbekijken",
       "f": "revoir, réexaminer (Belgique)",
       "t": "Participer à une réunion"
      },
      {
       "w": "Mag ik even ...?",
       "f": "je peux juste ... ?",
       "t": "Participer à une réunion"
      },
      {
       "w": "het agendapunt",
       "f": "le point à l'ordre du jour",
       "t": "Participer à une réunion"
      }
     ]
    },
    {
     "id": "nl401b",
     "lv": 1,
     "title": "Donner son avis : ik vind dat",
     "quiz": true,
     "base": "Opinion : Ik vind dat ... (je trouve que). Supposition : Ik denk dat ... Après dat, tous les verbes à la fin.",
     "ex": "Ik vind dat we meer tijd ___.",
     "q": "Quelle forme complète la phrase ?",
     "options": [
      "hebben nodig",
      "nodig heb",
      "nodig hebben"
     ],
     "answer": 2,
     "explain": "dat → verbe à la fin : ... meer tijd nodig hebben. « nodig hebben » = avoir besoin de.",
     "words": [
      {
       "w": "Ik vind dat ...",
       "f": "je trouve que ... (avis)",
       "t": "Participer à une réunion"
      },
      {
       "w": "nodig hebben",
       "f": "avoir besoin de",
       "t": "Participer à une réunion"
      },
      {
       "w": "denken",
       "f": "penser, croire",
       "t": "Participer à une réunion"
      },
      {
       "w": "het voorstel",
       "f": "la proposition",
       "t": "Participer à une réunion"
      },
      {
       "w": "de beslissing",
       "f": "la décision",
       "t": "Participer à une réunion"
      }
     ]
    },
    {
     "id": "nl401c",
     "lv": 1,
     "title": "Pas tout à fait d'accord",
     "speak": true,
     "base": "« het eens zijn met » = être d'accord avec. Avec un pronom : « Ik ben het daar (niet) mee eens ».",
     "fr": "Je ne suis pas tout à fait d'accord.",
     "target": "Ik ben het daar niet helemaal mee eens",
     "alts": [
      "Ik ben het niet helemaal eens",
      "Daar ben ik het niet helemaal mee eens",
      "Ik ben het er niet helemaal mee eens"
     ],
     "explain": "Une façon polie et très courante de nuancer en réunion.",
     "words": [
      {
       "w": "helemaal",
       "f": "tout à fait, complètement",
       "t": "Participer à une réunion"
      },
      {
       "w": "het eens zijn met",
       "f": "être d'accord avec",
       "t": "Participer à une réunion"
      },
      {
       "w": "het standpunt",
       "f": "le point de vue",
       "t": "Participer à une réunion"
      },
      {
       "w": "Dat is een goed punt",
       "f": "c'est un bon point",
       "t": "Participer à une réunion"
      },
      {
       "w": "nuanceren",
       "f": "nuancer",
       "t": "Participer à une réunion"
      }
     ]
    },
    {
     "id": "nl402a",
     "lv": 2,
     "title": "Il n'est pas là",
     "quiz": true,
     "base": "momenteel = en ce moment. de boodschap = le message. doorgeven = transmettre.",
     "ex": "Hij zit momenteel in een vergadering. Kan ik een boodschap doorgeven?",
     "q": "Que dit la personne au téléphone ?",
     "options": [
      "Il est en réunion en ce moment. Puis-je transmettre un message ?",
      "Il est assis dans la salle de réunion. Puis-je le déranger ?",
      "Il arrive à la réunion. Vous voulez attendre ?"
     ],
     "answer": 0,
     "explain": "« in een vergadering zitten » = être en réunion. bereikbaar = joignable.",
     "words": [
      {
       "w": "momenteel",
       "f": "en ce moment",
       "t": "Téléphone pro"
      },
      {
       "w": "de boodschap",
       "f": "le message",
       "t": "Téléphone pro"
      },
      {
       "w": "doorgeven",
       "f": "transmettre",
       "t": "Téléphone pro"
      },
      {
       "w": "bereikbaar",
       "f": "joignable",
       "t": "Téléphone pro"
      },
      {
       "w": "de voicemail",
       "f": "la messagerie vocale",
       "t": "Téléphone pro"
      }
     ]
    },
    {
     "id": "nl402b",
     "lv": 2,
     "title": "Poli : zou + infinitif",
     "quiz": true,
     "base": "Demande polie : Zou u ... kunnen + infinitif ? Tous les infinitifs à la fin, sans te.",
     "ex": "Zou u mij morgen kunnen ___?",
     "q": "Quelle forme complète la phrase ?",
     "options": [
      "terugbelt",
      "terug te bellen",
      "terugbellen"
     ],
     "answer": 2,
     "explain": "zou ... kunnen terugbellen : deux infinitifs à la fin. Pas de te après kunnen.",
     "words": [
      {
       "w": "Zou u ...?",
       "f": "pourriez-vous ... ?",
       "t": "Téléphone pro"
      },
      {
       "w": "het telefoontje",
       "f": "le coup de fil",
       "t": "Téléphone pro"
      },
      {
       "w": "bereiken",
       "f": "joindre",
       "t": "Téléphone pro"
      },
      {
       "w": "Ik hoor u slecht",
       "f": "je vous entends mal",
       "t": "Téléphone pro"
      },
      {
       "w": "de verbinding",
       "f": "la communication, la connexion",
       "t": "Téléphone pro"
      }
     ]
    },
    {
     "id": "nl402c",
     "lv": 2,
     "title": "Je vous rappelle",
     "speak": true,
     "base": "« over een uur » = dans une heure. « binnen het uur » = d'ici une heure.",
     "fr": "Je vous rappelle dans une heure.",
     "target": "Ik bel u over een uur terug",
     "alts": [
      "Ik bel u binnen het uur terug",
      "Ik bel je over een uur terug"
     ],
     "explain": "terugbellen se coupe : bel ... terug. Le complément de temps se glisse au milieu.",
     "words": [
      {
       "w": "over een uur",
       "f": "dans une heure",
       "t": "Téléphone pro"
      },
      {
       "w": "binnen",
       "f": "dans (un délai), à l'intérieur",
       "t": "Téléphone pro"
      },
      {
       "w": "de lijn",
       "f": "la ligne",
       "t": "Téléphone pro"
      },
      {
       "w": "wegvallen",
       "f": "couper (communication)",
       "t": "Téléphone pro"
      },
      {
       "w": "het toestel",
       "f": "l'appareil, le poste",
       "t": "Téléphone pro"
      }
     ]
    },
    {
     "id": "nl403a",
     "lv": 3,
     "title": "Suite à notre échange",
     "quiz": true,
     "base": "naar aanleiding van = suite à. de offerte = le devis. doorsturen = transférer, transmettre.",
     "ex": "Naar aanleiding van ons gesprek stuur ik u de offerte door.",
     "q": "Que dit ce mail ?",
     "options": [
      "Suite à notre conversation, je vous transmets le devis.",
      "Avant notre conversation, je vous envoie la facture.",
      "Pendant notre conversation, vous m'avez envoyé le devis."
     ],
     "answer": 0,
     "explain": "het gesprek = la conversation. de factuur = la facture (à ne pas confondre avec l'offerte).",
     "words": [
      {
       "w": "naar aanleiding van",
       "f": "suite à",
       "t": "Mails pro"
      },
      {
       "w": "het gesprek",
       "f": "la conversation, l'entretien",
       "t": "Mails pro"
      },
      {
       "w": "de offerte",
       "f": "le devis, l'offre",
       "t": "Mails pro"
      },
      {
       "w": "doorsturen",
       "f": "transférer, transmettre",
       "t": "Mails pro"
      },
      {
       "w": "de factuur",
       "f": "la facture",
       "t": "Mails pro"
      }
     ]
    },
    {
     "id": "nl403b",
     "lv": 3,
     "title": "Le passif : worden",
     "quiz": true,
     "base": "Passif présent : worden + participe à la fin. « Het rapport wordt verstuurd » = le rapport est envoyé. Avec door = par.",
     "ex": "De gegevens ___ elke nacht geladen.",
     "q": "Quelle forme complète la phrase ?",
     "options": [
      "wordt",
      "hebben",
      "worden"
     ],
     "answer": 2,
     "explain": "de gegevens = pluriel → worden. Le passif décrit bien un traitement batch : on ne dit pas qui le fait.",
     "words": [
      {
       "w": "laden",
       "f": "charger (des données)",
       "t": "Mails pro"
      },
      {
       "w": "worden",
       "f": "devenir, être (passif)",
       "t": "Mails pro"
      },
      {
       "w": "het verzoek",
       "f": "la demande (formelle)",
       "t": "Mails pro"
      },
      {
       "w": "goedkeuren",
       "f": "approuver",
       "t": "Mails pro"
      },
      {
       "w": "de ontvanger",
       "f": "le destinataire",
       "t": "Mails pro"
      }
     ]
    },
    {
     "id": "nl403c",
     "lv": 3,
     "title": "Je vous tiens au courant",
     "speak": true,
     "base": "« tegen vrijdag » = d'ici vendredi (usage belge). iets laten weten = faire savoir.",
     "fr": "Je vous tiens au courant d'ici vendredi.",
     "target": "Ik laat u tegen vrijdag iets weten",
     "alts": [
      "Ik laat u voor vrijdag iets weten",
      "Ik laat je tegen vrijdag iets weten"
     ],
     "explain": "laten ... weten : le 2e verbe à la fin. Très courant en fin de mail.",
     "words": [
      {
       "w": "tegen (+ jour)",
       "f": "d'ici (délai, Belgique)",
       "t": "Mails pro"
      },
      {
       "w": "iets laten weten",
       "f": "tenir au courant",
       "t": "Mails pro"
      },
      {
       "w": "op de hoogte houden",
       "f": "tenir informé",
       "t": "Mails pro"
      },
      {
       "w": "de opvolging",
       "f": "le suivi",
       "t": "Mails pro"
      }
     ]
    },
    {
     "id": "nl404a",
     "lv": 4,
     "title": "Des clients manquants",
     "quiz": true,
     "base": "ontbreken = manquer. ongeveer = environ. « Er ontbreken ... » = il manque ...",
     "ex": "Er ontbreken ongeveer tweehonderd klanten in de nieuwe databank.",
     "q": "Quel est le problème ?",
     "options": [
      "Il manque environ deux cents clients dans la nouvelle base de données.",
      "Il y a environ deux cents clients en double dans la nouvelle base.",
      "Environ deux cents clients ont quitté la nouvelle base de données."
     ],
     "answer": 0,
     "explain": "« er ontbreken » : le verbe s'accorde avec ce qui manque (pluriel). Ton quotidien de réconciliation.",
     "words": [
      {
       "w": "ontbreken",
       "f": "manquer",
       "t": "Expliquer un problème data"
      },
      {
       "w": "ongeveer",
       "f": "environ",
       "t": "Expliquer un problème data"
      },
      {
       "w": "het verschil",
       "f": "la différence",
       "t": "Expliquer un problème data"
      },
      {
       "w": "de oorzaak",
       "f": "la cause",
       "t": "Expliquer un problème data"
      },
      {
       "w": "oplossen",
       "f": "résoudre",
       "t": "Expliquer un problème data"
      }
     ]
    },
    {
     "id": "nl404b",
     "lv": 4,
     "title": "Question indirecte : of",
     "quiz": true,
     "base": "Question indirecte oui/non : of (si) + verbe à la fin. « als » est la faute typique : il veut dire si (condition) ou quand.",
     "ex": "Weet jij ___ de export klaar is?",
     "q": "Quelle forme complète la phrase ?",
     "options": [
      "als",
      "dat",
      "of"
     ],
     "answer": 2,
     "explain": "« Est-ce que tu sais SI ... » → of. Et le verbe « is » part à la fin.",
     "words": [
      {
       "w": "Weet jij of ...?",
       "f": "tu sais si ... ?",
       "t": "Expliquer un problème data"
      },
      {
       "w": "waarom",
       "f": "pourquoi",
       "t": "Expliquer un problème data"
      },
      {
       "w": "het script",
       "f": "le script",
       "t": "Expliquer un problème data"
      },
      {
       "w": "de export",
       "f": "l'export",
       "t": "Expliquer un problème data"
      },
      {
       "w": "nagaan",
       "f": "vérifier, examiner",
       "t": "Expliquer un problème data"
      }
     ]
    },
    {
     "id": "nl404c",
     "lv": 4,
     "title": "La source du problème",
     "speak": true,
     "base": "« zitten » sert souvent à situer quelque chose : « Het probleem zit in ... » = le problème est dans ...",
     "fr": "Le problème se trouve dans le fichier source.",
     "target": "Het probleem zit in het bronbestand",
     "alts": [
      "Het probleem komt van het bronbestand",
      "Het probleem ligt bij het bronbestand"
     ],
     "explain": "bron (source) + bestand (fichier) = bronbestand. Les mots composés prennent l'article du dernier mot.",
     "words": [
      {
       "w": "het probleem",
       "f": "le problème",
       "t": "Expliquer un problème data"
      },
      {
       "w": "de bron",
       "f": "la source",
       "t": "Expliquer un problème data"
      },
      {
       "w": "het bronbestand",
       "f": "le fichier source",
       "t": "Expliquer un problème data"
      },
      {
       "w": "de kolom",
       "f": "la colonne",
       "t": "Expliquer un problème data"
      },
      {
       "w": "leeg",
       "f": "vide",
       "t": "Expliquer un problème data"
      }
     ]
    },
    {
     "id": "nl405a",
     "lv": 5,
     "title": "Oui, mais",
     "quiz": true,
     "base": "volgens mij = à mon avis. « op voorwaarde dat » = à condition que (+ verbe à la fin).",
     "ex": "Volgens mij is dat een goed idee, op voorwaarde dat er genoeg budget is.",
     "q": "Quel est l'avis ?",
     "options": [
      "À mon avis, c'est une bonne idée, à condition qu'il y ait assez de budget.",
      "Selon moi, c'est une mauvaise idée, il n'y a pas de budget.",
      "D'après le budget, c'est une bonne idée d'attendre."
     ],
     "answer": 0,
     "explain": "Volgens mij (1) + is (2) : inversion. eigenlijk = en fait.",
     "words": [
      {
       "w": "volgens mij",
       "f": "à mon avis",
       "t": "Donner son avis"
      },
      {
       "w": "het idee",
       "f": "l'idée",
       "t": "Donner son avis"
      },
      {
       "w": "op voorwaarde dat",
       "f": "à condition que",
       "t": "Donner son avis"
      },
      {
       "w": "het budget",
       "f": "le budget",
       "t": "Donner son avis"
      },
      {
       "w": "eigenlijk",
       "f": "en fait",
       "t": "Donner son avis"
      }
     ]
    },
    {
     "id": "nl405b",
     "lv": 5,
     "title": "Want : l'ordre ne bouge pas",
     "quiz": true,
     "base": "want = car : ordre normal (sujet + verbe). omdat = parce que : verbe à la fin. Ne mélange pas les deux.",
     "ex": "Ik ben ertegen, want ___.",
     "q": "Quelle forme complète la phrase ?",
     "options": [
      "het te duur is",
      "is het te duur",
      "het is te duur"
     ],
     "answer": 2,
     "explain": "want → ordre normal : het is te duur. « omdat het te duur is » serait la version avec omdat.",
     "words": [
      {
       "w": "ertegen zijn",
       "f": "être contre",
       "t": "Donner son avis"
      },
      {
       "w": "ervoor zijn",
       "f": "être pour",
       "t": "Donner son avis"
      },
      {
       "w": "te duur",
       "f": "trop cher",
       "t": "Donner son avis"
      },
      {
       "w": "het nadeel",
       "f": "l'inconvénient",
       "t": "Donner son avis"
      },
      {
       "w": "het voordeel",
       "f": "l'avantage",
       "t": "Donner son avis"
      }
     ]
    },
    {
     "id": "nl405c",
     "lv": 5,
     "title": "Une bonne solution",
     "speak": true,
     "base": "« Ik vind dat een goede oplossing » : vinden + objet + adjectif, sans « dat ... is ».",
     "fr": "Je trouve que c'est une bonne solution.",
     "target": "Ik vind dat een goede oplossing",
     "alts": [
      "Ik vind dat dit een goede oplossing is",
      "Ik vind het een goede oplossing",
      "Ik vind dat het een goede oplossing is"
     ],
     "explain": "Version longue aussi correcte : « Ik vind dat dit een goede oplossing is ».",
     "words": [
      {
       "w": "de oplossing",
       "f": "la solution",
       "t": "Donner son avis"
      },
      {
       "w": "overtuigd",
       "f": "convaincu",
       "t": "Donner son avis"
      },
      {
       "w": "twijfelen",
       "f": "hésiter, douter",
       "t": "Donner son avis"
      },
      {
       "w": "gelijk hebben",
       "f": "avoir raison",
       "t": "Donner son avis"
      },
      {
       "w": "Daar heb je gelijk in",
       "f": "tu as raison là-dessus",
       "t": "Donner son avis"
      }
     ]
    },
    {
     "id": "nl406a",
     "lv": 6,
     "title": "On glisse",
     "quiz": true,
     "base": "achterlopen op schema = être en retard sur le planning. opschuiven = glisser, décaler. de oplevering = la livraison d'un projet.",
     "ex": "We lopen een week achter op schema, dus de oplevering schuift op naar eind maart.",
     "q": "Que se passe-t-il ?",
     "options": [
      "Nous avons une semaine de retard, donc la livraison glisse à fin mars.",
      "Nous avons une semaine d'avance, donc la livraison est avancée à fin mars.",
      "Nous avons une semaine pour finir avant fin mars."
     ],
     "answer": 0,
     "explain": "Deux verbes séparables : lopen ... achter, schuift ... op.",
     "words": [
      {
       "w": "achterlopen",
       "f": "être en retard (planning)",
       "t": "Planning et délais"
      },
      {
       "w": "het schema",
       "f": "le calendrier",
       "t": "Planning et délais"
      },
      {
       "w": "de oplevering",
       "f": "la livraison (projet)",
       "t": "Planning et délais"
      },
      {
       "w": "opschuiven",
       "f": "glisser, décaler",
       "t": "Planning et délais"
      },
      {
       "w": "eind maart",
       "f": "fin mars",
       "t": "Planning et délais"
      }
     ]
    },
    {
     "id": "nl406b",
     "lv": 6,
     "title": "Toen ou als ?",
     "quiz": true,
     "base": "toen = quand, pour UN moment du passé. als (ou wanneer) = quand, pour le présent, le futur ou une habitude.",
     "ex": "___ het project begon, hadden we geen testdata.",
     "q": "Quelle forme complète la phrase ?",
     "options": [
      "Als",
      "Dan",
      "Toen"
     ],
     "answer": 2,
     "explain": "Un moment unique du passé → toen. « Als het project begon » voudrait dire « chaque fois que ».",
     "words": [
      {
       "w": "toen",
       "f": "quand (une fois, au passé)",
       "t": "Planning et délais"
      },
      {
       "w": "de testdata",
       "f": "les données de test",
       "t": "Planning et délais"
      },
      {
       "w": "vroeger",
       "f": "avant, autrefois",
       "t": "Planning et délais"
      },
      {
       "w": "ondertussen",
       "f": "entre-temps",
       "t": "Planning et délais"
      },
      {
       "w": "tijdig",
       "f": "à temps",
       "t": "Planning et délais"
      }
     ]
    },
    {
     "id": "nl406c",
     "lv": 6,
     "title": "Reporter la deadline",
     "speak": true,
     "base": "uitstellen = reporter. vervroegen = avancer (une date).",
     "fr": "On peut reporter la deadline d'une semaine ?",
     "target": "Kunnen we de deadline een week uitstellen",
     "alts": [
      "Kunnen we de deadline met een week uitstellen"
     ],
     "explain": "Modal en tête (question), infinitif à la fin. « een week » sans préposition.",
     "words": [
      {
       "w": "uitstellen",
       "f": "reporter",
       "t": "Planning et délais"
      },
      {
       "w": "vervroegen",
       "f": "avancer (une date)",
       "t": "Planning et délais"
      },
      {
       "w": "haalbaar",
       "f": "faisable",
       "t": "Planning et délais"
      },
      {
       "w": "de mijlpaal",
       "f": "le jalon",
       "t": "Planning et délais"
      },
      {
       "w": "realistisch",
       "f": "réaliste",
       "t": "Planning et délais"
      }
     ]
    },
    {
     "id": "nl407a",
     "lv": 7,
     "title": "Avant, j'habitais à Bruxelles",
     "quiz": true,
     "base": "Pour décrire une habitude passée, on utilise le prétérit (imperfectum). Beaucoup de verbes courants sont irréguliers : nemen → nam, gaan → ging.",
     "ex": "Vroeger woonde ik in Brussel en nam ik elke dag de trein.",
     "q": "Que dit cette personne ?",
     "options": [
      "Avant, j'habitais à Bruxelles et je prenais le train tous les jours.",
      "Bientôt, j'habiterai à Bruxelles et je prendrai le train.",
      "Avant, j'habitais à Bruxelles, mais je ne prenais jamais le train."
     ],
     "answer": 0,
     "explain": "woonde = prétérit régulier de wonen ; nam = prétérit irrégulier de nemen.",
     "words": [
      {
       "w": "woonde",
       "f": "habitais (wonen)",
       "t": "Raconter au passé"
      },
      {
       "w": "nam",
       "f": "prenais (nemen)",
       "t": "Raconter au passé"
      },
      {
       "w": "ging",
       "f": "allais (gaan)",
       "t": "Raconter au passé"
      },
      {
       "w": "kwam",
       "f": "venais (komen)",
       "t": "Raconter au passé"
      },
      {
       "w": "zag",
       "f": "voyais (zien)",
       "t": "Raconter au passé"
      }
     ]
    },
    {
     "id": "nl407b",
     "lv": 7,
     "title": "Prétérit régulier",
     "quiz": true,
     "base": "Radical + te / ten ou de / den. Même règle que le participe : 't kofschip → te, sinon de. werken → werkte, wonen → woonde.",
     "ex": "Vorig jaar ___ ik in een bank.",
     "q": "Quelle forme complète la phrase ?",
     "options": [
      "werkde",
      "werkten",
      "werkte"
     ],
     "answer": 2,
     "explain": "werk finit par k → werkte. ik → singulier, donc pas werkten.",
     "words": [
      {
       "w": "werkte",
       "f": "travaillais (werken)",
       "t": "Raconter au passé"
      },
      {
       "w": "de bank",
       "f": "la banque",
       "t": "Raconter au passé"
      },
      {
       "w": "vorig jaar",
       "f": "l'an dernier",
       "t": "Raconter au passé"
      },
      {
       "w": "studeren",
       "f": "étudier",
       "t": "Raconter au passé"
      },
      {
       "w": "de opleiding",
       "f": "la formation",
       "t": "Raconter au passé"
      }
     ]
    },
    {
     "id": "nl407c",
     "lv": 7,
     "title": "Ton enfance",
     "speak": true,
     "base": "toen ... was = quand j'étais. lezen → las (prétérit irrégulier).",
     "fr": "Quand j'étais enfant, je lisais beaucoup de mangas.",
     "target": "Toen ik een kind was, las ik veel manga's",
     "alts": [
      "Toen ik klein was, las ik veel manga's",
      "Toen ik een kind was, las ik veel manga"
     ],
     "explain": "Subordonnée en tête : la principale commence par le verbe (las ik).",
     "words": [
      {
       "w": "het kind",
       "f": "l'enfant",
       "t": "Raconter au passé"
      },
      {
       "w": "las",
       "f": "lisais (lezen)",
       "t": "Raconter au passé"
      },
      {
       "w": "veel",
       "f": "beaucoup",
       "t": "Raconter au passé"
      },
      {
       "w": "de jeugd",
       "f": "la jeunesse",
       "t": "Raconter au passé"
      },
      {
       "w": "opgroeien",
       "f": "grandir",
       "t": "Raconter au passé"
      }
     ]
    },
    {
     "id": "nl408a",
     "lv": 8,
     "title": "À la commune",
     "quiz": true,
     "base": "het gemeentehuis = la maison communale. de identiteitskaart = la carte d'identité (en Belgique on dit aussi « eID »).",
     "ex": "Voor een nieuwe identiteitskaart moet je naar het gemeentehuis gaan.",
     "q": "Que faut-il faire ?",
     "options": [
      "Pour une nouvelle carte d'identité, tu dois aller à la maison communale.",
      "Pour une nouvelle carte d'identité, tu dois aller à la police.",
      "La nouvelle carte d'identité est envoyée à la maison."
     ],
     "answer": 0,
     "explain": "moet (2e place) ... gaan (à la fin).",
     "words": [
      {
       "w": "de identiteitskaart",
       "f": "la carte d'identité",
       "t": "Administration"
      },
      {
       "w": "het gemeentehuis",
       "f": "la maison communale",
       "t": "Administration"
      },
      {
       "w": "de gemeente",
       "f": "la commune",
       "t": "Administration"
      },
      {
       "w": "het formulier",
       "f": "le formulaire",
       "t": "Administration"
      },
      {
       "w": "invullen",
       "f": "remplir (un formulaire)",
       "t": "Administration"
      }
     ]
    },
    {
     "id": "nl408b",
     "lv": 8,
     "title": "Te + infinitif",
     "quiz": true,
     "base": "Après proberen, vergeten, beginnen, hopen : te + infinitif. Après les modaux (moeten, kunnen, willen, mogen) : PAS de te.",
     "ex": "Ik ben vergeten het formulier ___.",
     "q": "Quelle forme complète la phrase ?",
     "options": [
      "ondertekenen",
      "ondertekend",
      "te ondertekenen"
     ],
     "answer": 2,
     "explain": "vergeten + te + infinitif. Sans te, la phrase est boiteuse ; « ondertekend » est un participe.",
     "words": [
      {
       "w": "vergeten",
       "f": "oublier",
       "t": "Administration"
      },
      {
       "w": "proberen",
       "f": "essayer",
       "t": "Administration"
      },
      {
       "w": "ondertekenen",
       "f": "signer",
       "t": "Administration"
      },
      {
       "w": "hopen",
       "f": "espérer",
       "t": "Administration"
      },
      {
       "w": "de belastingen",
       "f": "les impôts",
       "t": "Administration"
      }
     ]
    },
    {
     "id": "nl408c",
     "lv": 8,
     "title": "Une attestation",
     "speak": true,
     "base": "het attest = l'attestation : mot belge très courant (aux Pays-Bas : de verklaring).",
     "fr": "J'ai besoin d'une attestation pour mon employeur.",
     "target": "Ik heb een attest nodig voor mijn werkgever",
     "explain": "nodig hebben encadre l'objet : heb ... nodig.",
     "words": [
      {
       "w": "het attest",
       "f": "l'attestation (Belgique)",
       "t": "Administration"
      },
      {
       "w": "de werkgever",
       "f": "l'employeur",
       "t": "Administration"
      },
      {
       "w": "de werknemer",
       "f": "le salarié",
       "t": "Administration"
      },
      {
       "w": "het loket",
       "f": "le guichet",
       "t": "Administration"
      },
      {
       "w": "de wachtrij",
       "f": "la file d'attente",
       "t": "Administration"
      }
     ]
    },
    {
     "id": "nl409a",
     "lv": 9,
     "title": "Les infos",
     "quiz": true,
     "base": "het nieuws = les infos. de regering = le gouvernement. de verkiezingen = les élections.",
     "ex": "Volgens het nieuws komt er volgende week een nationale staking.",
     "q": "Qu'annoncent les infos ?",
     "options": [
      "Une grève nationale la semaine prochaine.",
      "La fin de la grève nationale.",
      "Des élections la semaine prochaine."
     ],
     "answer": 0,
     "explain": "« er komt » = il va y avoir. nationaal → nationale devant un mot en de.",
     "words": [
      {
       "w": "het nieuws",
       "f": "les infos, les nouvelles",
       "t": "Médias et actualité"
      },
      {
       "w": "nationaal",
       "f": "national",
       "t": "Médias et actualité"
      },
      {
       "w": "de krant",
       "f": "le journal",
       "t": "Médias et actualité"
      },
      {
       "w": "de regering",
       "f": "le gouvernement",
       "t": "Médias et actualité"
      },
      {
       "w": "de verkiezingen",
       "f": "les élections",
       "t": "Médias et actualité"
      }
     ]
    },
    {
     "id": "nl409b",
     "lv": 9,
     "title": "Dont : waarover",
     "quiz": true,
     "base": "Relatif avec préposition, pour une CHOSE : waar + préposition. « De wet waarover iedereen praat » = la loi dont tout le monde parle.",
     "ex": "Dat is de wet ___ iedereen praat.",
     "q": "Quelle forme complète la phrase ?",
     "options": [
      "over die",
      "over wat",
      "waarover"
     ],
     "answer": 2,
     "explain": "Pour une chose : waarover (praten over). « over wie » serait réservé à une personne.",
     "words": [
      {
       "w": "de wet",
       "f": "la loi",
       "t": "Médias et actualité"
      },
      {
       "w": "het artikel",
       "f": "l'article",
       "t": "Médias et actualité"
      },
      {
       "w": "praten over",
       "f": "parler de",
       "t": "Médias et actualité"
      },
      {
       "w": "waarover",
       "f": "dont, sur lequel",
       "t": "Médias et actualité"
      },
      {
       "w": "de mening",
       "f": "l'opinion",
       "t": "Médias et actualité"
      }
     ]
    },
    {
     "id": "nl409c",
     "lv": 9,
     "title": "L'article sur l'IA",
     "speak": true,
     "base": "En Belgique on dit souvent « artificiële intelligentie », aux Pays-Bas « kunstmatige intelligentie ». Et « AI » partout.",
     "fr": "Tu as lu l'article sur l'intelligence artificielle ?",
     "target": "Heb je het artikel over artificiële intelligentie gelezen",
     "alts": [
      "Heb je het artikel over kunstmatige intelligentie gelezen",
      "Heb je het artikel over AI gelezen"
     ],
     "explain": "heb ... gelezen : participe à la fin, même dans une question.",
     "words": [
      {
       "w": "artificiële intelligentie",
       "f": "intelligence artificielle (Belgique)",
       "t": "Médias et actualité"
      },
      {
       "w": "kunstmatige intelligentie",
       "f": "intelligence artificielle (Pays-Bas)",
       "t": "Médias et actualité"
      },
      {
       "w": "gelezen",
       "f": "lu (lezen)",
       "t": "Médias et actualité"
      },
      {
       "w": "de podcast",
       "f": "le podcast",
       "t": "Médias et actualité"
      },
      {
       "w": "het onderwerp",
       "f": "le sujet",
       "t": "Médias et actualité"
      }
     ]
    },
    {
     "id": "nl410a",
     "lv": 10,
     "title": "Amai, la file !",
     "quiz": true,
     "base": "« Amai ! » = waouh ! (très flamand, surprise ou admiration). « er ... over doen » = mettre (du temps) pour.",
     "ex": "Amai, wat een file vanochtend! Ik heb er anderhalf uur over gedaan.",
     "q": "Que raconte ce collègue ?",
     "options": [
      "Waouh, quels bouchons ce matin ! J'ai mis une heure et demie.",
      "Ouf, pas de bouchons ce matin ! J'ai mis une demi-heure.",
      "Zut, j'ai raté le train ce matin, j'arrive dans une heure et demie."
     ],
     "answer": 0,
     "explain": "anderhalf = un et demi. « Wat een ...! » = quel ... !",
     "words": [
      {
       "w": "Amai!",
       "f": "waouh ! (Flandre, familier)",
       "t": "Small talk avec les collègues"
      },
      {
       "w": "vanochtend",
       "f": "ce matin",
       "t": "Small talk avec les collègues"
      },
      {
       "w": "anderhalf",
       "f": "un et demi",
       "t": "Small talk avec les collègues"
      },
      {
       "w": "er lang over doen",
       "f": "mettre longtemps",
       "t": "Small talk avec les collègues"
      },
      {
       "w": "Allez",
       "f": "allez, bon (Flandre, sert à tout)",
       "t": "Small talk avec les collègues"
      }
     ]
    },
    {
     "id": "nl410b",
     "lv": 10,
     "title": "Les petits mots : toch",
     "quiz": true,
     "base": "« toch » demande confirmation (= hein ?) : « Je komt toch? ». « eens » et « even » adoucissent une demande : « Kijk eens », « Kun je even ... ? ».",
     "ex": "Je komt ___ naar de teamlunch vrijdag?",
     "q": "Quelle forme complète la phrase ?",
     "options": [
      "eens",
      "al",
      "toch"
     ],
     "answer": 2,
     "explain": "Tu viens, hein ? → toch. Ces petits mots rendent ton néerlandais naturel et chaleureux.",
     "words": [
      {
       "w": "toch",
       "f": "hein ? (confirmation), quand même",
       "t": "Small talk avec les collègues"
      },
      {
       "w": "eens",
       "f": "donc, un peu (adoucit)",
       "t": "Small talk avec les collègues"
      },
      {
       "w": "al",
       "f": "déjà",
       "t": "Small talk avec les collègues"
      },
      {
       "w": "nog",
       "f": "encore",
       "t": "Small talk avec les collègues"
      },
      {
       "w": "de teamlunch",
       "f": "le lunch d'équipe",
       "t": "Small talk avec les collègues"
      }
     ]
    },
    {
     "id": "nl410c",
     "lv": 10,
     "title": "Bon week-end",
     "speak": true,
     "base": "Le vendredi à 17 h : « Fijn weekend! Tot maandag! ». Le lundi : « Hoe was je weekend? ».",
     "fr": "Bon week-end, à lundi !",
     "target": "Fijn weekend, tot maandag",
     "alts": [
      "Een fijn weekend, tot maandag",
      "Prettig weekend, tot maandag",
      "Fijn weekend en tot maandag"
     ],
     "explain": "plezant = agréable, chouette : mot belge courant (aux Pays-Bas : leuk).",
     "words": [
      {
       "w": "Fijn weekend!",
       "f": "bon week-end !",
       "t": "Small talk avec les collègues"
      },
      {
       "w": "Tot maandag!",
       "f": "à lundi !",
       "t": "Small talk avec les collègues"
      },
      {
       "w": "Prettige avond!",
       "f": "bonne soirée !",
       "t": "Small talk avec les collègues"
      },
      {
       "w": "Hoe was je weekend?",
       "f": "comment était ton week-end ?",
       "t": "Small talk avec les collègues"
      },
      {
       "w": "plezant",
       "f": "chouette, agréable (Belgique)",
       "t": "Small talk avec les collègues"
      }
     ]
    }
   ],
   "exam": {
    "kind": "quiz",
    "pass": 12,
    "items": [
     {
      "ex": "Zou je mij het verslag kunnen ___?",
      "q": "Quelle forme complète la phrase ?",
      "options": [
       "doorstuurt",
       "door te sturen",
       "doorsturen"
      ],
      "answer": 2
     },
     {
      "ex": "Het rapport ___ elke maandag verstuurd.",
      "q": "Quelle forme complète la phrase ?",
      "options": [
       "heeft",
       "wordt",
       "worden"
      ],
      "answer": 1
     },
     {
      "ex": "Weet u ___ meneer Janssens vandaag op kantoor is?",
      "q": "Quelle forme complète la phrase ?",
      "options": [
       "of",
       "als",
       "dat"
      ],
      "answer": 0
     },
     {
      "ex": "___ ik jong was, speelde ik voetbal.",
      "q": "Quelle forme complète la phrase ?",
      "options": [
       "Als",
       "Wanneer",
       "Toen"
      ],
      "answer": 2
     },
     {
      "ex": "Gisteren ___ we tot zes uur.",
      "q": "Quelle forme complète la phrase ?",
      "options": [
       "werkte",
       "werkten",
       "werkden"
      ],
      "answer": 1
     },
     {
      "ex": "Ik probeer het probleem vandaag ___.",
      "q": "Quelle forme complète la phrase ?",
      "options": [
       "op te lossen",
       "oplossen",
       "te oplossen"
      ],
      "answer": 0
     },
     {
      "ex": "Dat is het programma ___ we werken.",
      "q": "Quelle forme complète la phrase ?",
      "options": [
       "met die",
       "met wat",
       "waarmee"
      ],
      "answer": 2
     },
     {
      "ex": "Hij zegt ___.",
      "q": "Quelle forme complète la phrase ?",
      "options": [
       "dat kan hij morgen niet",
       "dat hij morgen niet kan",
       "dat hij kan niet morgen"
      ],
      "answer": 1
     },
     {
      "ex": "A: Kunnen we de demo naar donderdag verplaatsen? B: Dat is moeilijk, maar vrijdagvoormiddag is haalbaar.",
      "q": "Que propose B ?",
      "options": [
       "Vendredi matin",
       "Jeudi",
       "Vendredi après-midi"
      ],
      "answer": 0
     },
     {
      "ex": "Er ontbreken veertig records in de doeltabel.",
      "q": "Quel est le problème ?",
      "options": [
       "Il y a 40 enregistrements en double dans la table cible.",
       "40 enregistrements sont vides dans la table source.",
       "Il manque 40 enregistrements dans la table cible."
      ],
      "answer": 2
     },
     {
      "q": "Que veut dire « Ik laat u tegen woensdag iets weten » ?",
      "options": [
       "Je vous ai écrit mercredi.",
       "Je vous tiens au courant d'ici mercredi.",
       "Je vous laisse tranquille jusqu'à mercredi."
      ],
      "answer": 1
     },
     {
      "ex": "Ik ben het ___ niet mee eens.",
      "q": "Quelle forme complète la phrase ?",
      "options": [
       "daar",
       "dat",
       "die"
      ],
      "answer": 0
     },
     {
      "ex": "Amai, wat een regen!",
      "q": "Que dit cette personne ?",
      "options": [
       "Heureusement, il ne pleut plus !",
       "Il va pleuvoir, hein ?",
       "Waouh, quelle pluie !"
      ],
      "answer": 2
     },
     {
      "ex": "Door de staking wordt de oplevering een week uitgesteld.",
      "q": "Que se passe-t-il ?",
      "options": [
       "La livraison est annulée.",
       "La livraison est reportée.",
       "La livraison est avancée."
      ],
      "answer": 1
     },
     {
      "ex": "Hij is vergeten de klant ___.",
      "q": "Quelle forme complète la phrase ?",
      "options": [
       "te bellen",
       "bellen",
       "gebeld"
      ],
      "answer": 0
     }
    ]
   }
  },
  {
   "n": 5,
   "key": "vnl5",
   "name": "Conversation",
   "verb": "Tenir une conversation et une réunion",
   "kanji": "話",
   "color": "--nl",
   "levels": [
    "Animer une réunion",
    "Présenter des résultats",
    "Négocier et convaincre",
    "Désaccord poli",
    "Raconter une expérience",
    "Entretien d'embauche",
    "Apprendre et se former",
    "Expliquer au client",
    "Débattre : IA et télétravail",
    "Expressions flamandes"
   ],
   "intro": "Tu animes une réunion, tu présentes des résultats, tu négocies, tu nuances ton désaccord et tu racontes une expérience, comme un collègue flamand. À la fin, 15 questions inédites, 12 bonnes réponses pour décrocher le diplôme.",
   "lessons": [
    {
     "id": "nl501a",
     "lv": 1,
     "title": "Ouvrir la réunion",
     "quiz": true,
     "base": "« Laten we beginnen » = commençons. de stand van zaken = l'état d'avancement.",
     "ex": "Laten we beginnen. Het eerste agendapunt is de stand van zaken van de migratie.",
     "q": "Que dit l'animateur ?",
     "options": [
      "Commençons. Le premier point à l'ordre du jour est l'état d'avancement de la migration.",
      "Terminons. Le dernier point est le budget de la migration.",
      "Attendons. Le premier point est reporté à la prochaine migration."
     ],
     "answer": 0,
     "explain": "Formule d'ouverture standard. Pour clôturer : « Laten we afronden ».",
     "words": [
      {
       "w": "Laten we beginnen",
       "f": "commençons",
       "t": "Animer une réunion"
      },
      {
       "w": "de stand van zaken",
       "f": "l'état d'avancement",
       "t": "Animer une réunion"
      },
      {
       "w": "samenvatten",
       "f": "résumer",
       "t": "Animer une réunion"
      },
      {
       "w": "het woord geven",
       "f": "donner la parole",
       "t": "Animer une réunion"
      },
      {
       "w": "afronden",
       "f": "conclure, clôturer",
       "t": "Animer une réunion"
      }
     ]
    },
    {
     "id": "nl501b",
     "lv": 1,
     "title": "Faisons... : laten we",
     "quiz": true,
     "base": "Proposer au groupe : Laten we + infinitif à la fin = faisons ...",
     "ex": "Laten we dit punt volgende week ___.",
     "q": "Quelle forme complète la phrase ?",
     "options": [
      "bespreekt",
      "te bespreken",
      "bespreken"
     ],
     "answer": 2,
     "explain": "laten + infinitif sans te, à la fin. bespreken = discuter de, aborder.",
     "words": [
      {
       "w": "bespreken",
       "f": "discuter de, aborder",
       "t": "Animer une réunion"
      },
      {
       "w": "het punt",
       "f": "le point",
       "t": "Animer une réunion"
      },
      {
       "w": "de actiepunten",
       "f": "les actions à suivre",
       "t": "Animer une réunion"
      },
      {
       "w": "de verantwoordelijke",
       "f": "le responsable",
       "t": "Animer une réunion"
      },
      {
       "w": "de volgende stap",
       "f": "la prochaine étape",
       "t": "Animer une réunion"
      }
     ]
    },
    {
     "id": "nl501c",
     "lv": 1,
     "title": "Des questions ?",
     "speak": true,
     "base": "iemand = quelqu'un, niemand = personne, iedereen = tout le monde.",
     "fr": "Quelqu'un a encore une question ?",
     "target": "Heeft iemand nog een vraag",
     "alts": [
      "Heeft er iemand nog een vraag",
      "Zijn er nog vragen"
     ],
     "explain": "nog = encore. Verbe en tête pour la question.",
     "words": [
      {
       "w": "iemand",
       "f": "quelqu'un",
       "t": "Animer une réunion"
      },
      {
       "w": "niemand",
       "f": "personne",
       "t": "Animer une réunion"
      },
      {
       "w": "iedereen",
       "f": "tout le monde",
       "t": "Animer une réunion"
      },
      {
       "w": "Zijn er nog vragen?",
       "f": "il y a encore des questions ?",
       "t": "Animer une réunion"
      },
      {
       "w": "Bedankt voor jullie aandacht",
       "f": "merci pour votre attention",
       "t": "Animer une réunion"
      }
     ]
    },
    {
     "id": "nl502a",
     "lv": 2,
     "title": "Ce que montre l'analyse",
     "quiz": true,
     "base": "« Uit ... blijkt dat ... » = il ressort de ... que ... : la formule des rapports et des présentations.",
     "ex": "Uit de analyse blijkt dat vijf procent van de adressen onvolledig is.",
     "q": "Que montre l'analyse ?",
     "options": [
      "Cinq pour cent des adresses sont incomplètes.",
      "L'analyse a corrigé cinq pour cent des adresses.",
      "Cinq pour cent des adresses sont en double."
     ],
     "answer": 0,
     "explain": "blijken = s'avérer. onvolledig = incomplet. Ta phrase type de data quality.",
     "words": [
      {
       "w": "uit ... blijkt dat",
       "f": "il ressort de ... que",
       "t": "Présenter des résultats"
      },
      {
       "w": "de analyse",
       "f": "l'analyse",
       "t": "Présenter des résultats"
      },
      {
       "w": "het procent",
       "f": "le pour cent",
       "t": "Présenter des résultats"
      },
      {
       "w": "het adres",
       "f": "l'adresse",
       "t": "Présenter des résultats"
      },
      {
       "w": "onvolledig",
       "f": "incomplet",
       "t": "Présenter des résultats"
      }
     ]
    },
    {
     "id": "nl502b",
     "lv": 2,
     "title": "Monter, baisser",
     "quiz": true,
     "base": "dalen = baisser, stijgen = augmenter. Passé composé avec zijn. « met de helft » = de moitié.",
     "ex": "Het aantal fouten is met de helft ___.",
     "q": "Quelle forme complète la phrase ?",
     "options": [
      "gedaalt",
      "gedaalden",
      "gedaald"
     ],
     "answer": 2,
     "explain": "daal finit par l (pas dans 't kofschip) → gedaald avec d.",
     "words": [
      {
       "w": "dalen",
       "f": "baisser",
       "t": "Présenter des résultats"
      },
      {
       "w": "stijgen",
       "f": "augmenter",
       "t": "Présenter des résultats"
      },
      {
       "w": "het aantal",
       "f": "le nombre",
       "t": "Présenter des résultats"
      },
      {
       "w": "de helft",
       "f": "la moitié",
       "t": "Présenter des résultats"
      },
      {
       "w": "aanzienlijk",
       "f": "considérablement",
       "t": "Présenter des résultats"
      }
     ]
    },
    {
     "id": "nl502c",
     "lv": 2,
     "title": "Commenter un graphique",
     "speak": true,
     "base": "zoals = comme. Subordonnée en tête, donc la principale commence par le verbe.",
     "fr": "Comme vous le voyez sur ce graphique, la qualité s'améliore.",
     "target": "Zoals u op deze grafiek ziet, verbetert de kwaliteit",
     "alts": [
      "Zoals je op deze grafiek ziet, verbetert de kwaliteit",
      "Zoals u op deze grafiek kunt zien, verbetert de kwaliteit"
     ],
     "explain": "[Zoals u ... ziet] (1) + verbetert (2) + de kwaliteit.",
     "words": [
      {
       "w": "zoals",
       "f": "comme",
       "t": "Présenter des résultats"
      },
      {
       "w": "de grafiek",
       "f": "le graphique",
       "t": "Présenter des résultats"
      },
      {
       "w": "verbeteren",
       "f": "améliorer, s'améliorer",
       "t": "Présenter des résultats"
      },
      {
       "w": "de trend",
       "f": "la tendance",
       "t": "Présenter des résultats"
      },
      {
       "w": "het resultaat",
       "f": "le résultat",
       "t": "Présenter des résultats"
      }
     ]
    },
    {
     "id": "nl503a",
     "lv": 3,
     "title": "L'argument qui porte",
     "quiz": true,
     "base": "investeren = investir, besparen = économiser. « op lange termijn » = à long terme.",
     "ex": "Als we nu investeren in datakwaliteit, besparen we later veel kosten.",
     "q": "Quel est l'argument ?",
     "options": [
      "Investir maintenant dans la qualité des données fait économiser beaucoup plus tard.",
      "La qualité des données coûte trop cher maintenant.",
      "Il faut économiser maintenant pour investir plus tard."
     ],
     "answer": 0,
     "explain": "Als-phrase en tête, puis verbe : besparen we. L'argument classique de la data quality.",
     "words": [
      {
       "w": "investeren",
       "f": "investir",
       "t": "Négocier et convaincre"
      },
      {
       "w": "besparen",
       "f": "économiser (des coûts)",
       "t": "Négocier et convaincre"
      },
      {
       "w": "de datakwaliteit",
       "f": "la qualité des données",
       "t": "Négocier et convaincre"
      },
      {
       "w": "op lange termijn",
       "f": "à long terme",
       "t": "Négocier et convaincre"
      },
      {
       "w": "het risico",
       "f": "le risque",
       "t": "Négocier et convaincre"
      }
     ]
    },
    {
     "id": "nl503b",
     "lv": 3,
     "title": "Hypothèse : als ... zou",
     "quiz": true,
     "base": "Hypothèse irréelle : Als + prétérit, puis zou/zouden + infinitif. « Als we meer tijd hadden, zouden we alles testen. »",
     "ex": "Als we meer budget hadden, ___ we een extra tester aannemen.",
     "q": "Quelle forme complète la phrase ?",
     "options": [
      "zullen",
      "hadden",
      "zouden"
     ],
     "answer": 2,
     "explain": "Irréel → zouden (conditionnel). zullen = futur, il ne va pas avec « hadden ».",
     "words": [
      {
       "w": "aannemen",
       "f": "engager (quelqu'un), accepter",
       "t": "Négocier et convaincre"
      },
      {
       "w": "extra",
       "f": "supplémentaire",
       "t": "Négocier et convaincre"
      },
      {
       "w": "het compromis",
       "f": "le compromis",
       "t": "Négocier et convaincre"
      },
      {
       "w": "voorstellen",
       "f": "proposer",
       "t": "Négocier et convaincre"
      },
      {
       "w": "de investering",
       "f": "l'investissement",
       "t": "Négocier et convaincre"
      }
     ]
    },
    {
     "id": "nl503c",
     "lv": 3,
     "title": "Proposer un pilote",
     "speak": true,
     "base": "« Ik stel voor dat ... » = je propose que ... (verbe à la fin). En Belgique : het pilootproject.",
     "fr": "Je propose qu'on commence par un projet pilote.",
     "target": "Ik stel voor dat we met een pilootproject beginnen",
     "alts": [
      "Ik stel voor om met een pilootproject te beginnen",
      "Ik stel voor dat we beginnen met een pilootproject"
     ],
     "explain": "voorstellen est séparable : ik stel ... voor.",
     "words": [
      {
       "w": "het pilootproject",
       "f": "le projet pilote (Belgique)",
       "t": "Négocier et convaincre"
      },
      {
       "w": "Ik stel voor dat ...",
       "f": "je propose que ...",
       "t": "Négocier et convaincre"
      },
      {
       "w": "overtuigen",
       "f": "convaincre",
       "t": "Négocier et convaincre"
      },
      {
       "w": "het argument",
       "f": "l'argument",
       "t": "Négocier et convaincre"
      },
      {
       "w": "de meerwaarde",
       "f": "la valeur ajoutée",
       "t": "Négocier et convaincre"
      }
     ]
    },
    {
     "id": "nl504a",
     "lv": 4,
     "title": "Nuancer",
     "quiz": true,
     "base": "« Ik zie het anders » = je le vois autrement. « toch een beetje » adoucit le désaccord.",
     "ex": "Ik begrijp je standpunt, maar ik zie het toch een beetje anders.",
     "q": "Que dit cette personne ?",
     "options": [
      "Je comprends ton point de vue, mais je le vois quand même un peu autrement.",
      "Je ne comprends pas ton point de vue, explique-le autrement.",
      "Je comprends ton point de vue et je suis entièrement d'accord."
     ],
     "answer": 0,
     "explain": "Reconnaître d'abord (Ik begrijp ...), nuancer ensuite (maar ...) : la méthode flamande du consensus.",
     "words": [
      {
       "w": "begrijpen",
       "f": "comprendre",
       "t": "Désaccord poli"
      },
      {
       "w": "Ik zie het anders",
       "f": "je le vois autrement",
       "t": "Désaccord poli"
      },
      {
       "w": "het misverstand",
       "f": "le malentendu",
       "t": "Désaccord poli"
      },
      {
       "w": "eerlijk gezegd",
       "f": "honnêtement",
       "t": "Désaccord poli"
      },
      {
       "w": "de consensus",
       "f": "le consensus",
       "t": "Désaccord poli"
      }
     ]
    },
    {
     "id": "nl504b",
     "lv": 4,
     "title": "Bien que : hoewel",
     "quiz": true,
     "base": "hoewel (bien que) et terwijl (alors que, pendant que) : subordonnée, verbe à la fin.",
     "ex": "___ het plan goed is, is de timing te krap.",
     "q": "Quelle forme complète la phrase ?",
     "options": [
      "Maar",
      "Want",
      "Hoewel"
     ],
     "answer": 2,
     "explain": "Subordonnée en tête puis verbe (is de timing) : seul hoewel construit cette phrase. maar et want ne lancent pas de subordonnée.",
     "words": [
      {
       "w": "hoewel",
       "f": "bien que",
       "t": "Désaccord poli"
      },
      {
       "w": "terwijl",
       "f": "alors que, pendant que",
       "t": "Désaccord poli"
      },
      {
       "w": "krap",
       "f": "serré, juste",
       "t": "Désaccord poli"
      },
      {
       "w": "de timing",
       "f": "le timing",
       "t": "Désaccord poli"
      },
      {
       "w": "nochtans",
       "f": "pourtant (Belgique)",
       "t": "Désaccord poli"
      }
     ]
    },
    {
     "id": "nl504c",
     "lv": 4,
     "title": "Je me suis mal exprimé",
     "speak": true,
     "base": "zich uitdrukken = s'exprimer. excuseer = excusez-moi (très belge).",
     "fr": "Désolé, je me suis mal exprimé.",
     "target": "Sorry, ik heb me slecht uitgedrukt",
     "alts": [
      "Excuseer, ik heb me slecht uitgedrukt",
      "Sorry, ik heb het slecht uitgedrukt"
     ],
     "explain": "Verbe réfléchi au passé composé : ik heb me ... uitgedrukt.",
     "words": [
      {
       "w": "zich uitdrukken",
       "f": "s'exprimer",
       "t": "Désaccord poli"
      },
      {
       "w": "excuseer",
       "f": "excusez-moi (Belgique)",
       "t": "Désaccord poli"
      },
      {
       "w": "bedoelen",
       "f": "vouloir dire",
       "t": "Désaccord poli"
      },
      {
       "w": "Dat bedoelde ik niet",
       "f": "ce n'est pas ce que je voulais dire",
       "t": "Désaccord poli"
      },
      {
       "w": "verduidelijken",
       "f": "clarifier",
       "t": "Désaccord poli"
      }
     ]
    },
    {
     "id": "nl505a",
     "lv": 5,
     "title": "Après le nettoyage",
     "quiz": true,
     "base": "nadat = après que (+ verbe à la fin). opkuisen = nettoyer (Belgique). vlot = fluide, sans accroc.",
     "ex": "Nadat we de oude gegevens hadden opgekuist, liep de migratie veel vlotter.",
     "q": "Que raconte-t-on ?",
     "options": [
      "Après le nettoyage des anciennes données, la migration s'est déroulée beaucoup plus facilement.",
      "Avant de nettoyer les anciennes données, la migration était plus rapide.",
      "Pendant le nettoyage des données, la migration a échoué."
     ],
     "answer": 0,
     "explain": "hadden opgekuist = plus-que-parfait (avant une autre action passée).",
     "words": [
      {
       "w": "nadat",
       "f": "après que",
       "t": "Raconter une expérience"
      },
      {
       "w": "opkuisen",
       "f": "nettoyer (Belgique)",
       "t": "Raconter une expérience"
      },
      {
       "w": "vlot",
       "f": "fluide, facile",
       "t": "Raconter une expérience"
      },
      {
       "w": "verlopen",
       "f": "se dérouler",
       "t": "Raconter une expérience"
      },
      {
       "w": "de ervaring",
       "f": "l'expérience",
       "t": "Raconter une expérience"
      }
     ]
    },
    {
     "id": "nl505b",
     "lv": 5,
     "title": "Le plus-que-parfait",
     "quiz": true,
     "base": "Action antérieure à une autre au passé : had / was + participe. Même choix zijn/hebben qu'au passé composé.",
     "ex": "Toen ik aankwam, ___ de vergadering al begonnen.",
     "q": "Quelle forme complète la phrase ?",
     "options": [
      "had",
      "is",
      "was"
     ],
     "answer": 2,
     "explain": "beginnen prend zijn → was begonnen. « is » ne va pas avec le récit au passé (toen ... aankwam).",
     "words": [
      {
       "w": "toevallig",
       "f": "par hasard",
       "t": "Raconter une expérience"
      },
      {
       "w": "plotseling",
       "f": "soudain",
       "t": "Raconter une expérience"
      },
      {
       "w": "uiteindelijk",
       "f": "finalement",
       "t": "Raconter une expérience"
      },
      {
       "w": "achteraf",
       "f": "après coup",
       "t": "Raconter une expérience"
      },
      {
       "w": "het voorval",
       "f": "l'incident",
       "t": "Raconter une expérience"
      }
     ]
    },
    {
     "id": "nl505c",
     "lv": 5,
     "title": "Bien terminé",
     "speak": true,
     "base": "aflopen = se terminer. « goed aflopen » = bien finir.",
     "fr": "Finalement, tout s'est bien terminé.",
     "target": "Uiteindelijk is alles goed afgelopen",
     "alts": [
      "Uiteindelijk is alles goed gekomen",
      "Alles is uiteindelijk goed afgelopen"
     ],
     "explain": "aflopen prend zijn. Inversion après Uiteindelijk.",
     "words": [
      {
       "w": "aflopen",
       "f": "se terminer",
       "t": "Raconter une expérience"
      },
      {
       "w": "alles",
       "f": "tout",
       "t": "Raconter une expérience"
      },
      {
       "w": "gelukkig",
       "f": "heureusement",
       "t": "Raconter une expérience"
      },
      {
       "w": "spannend",
       "f": "palpitant, tendu",
       "t": "Raconter une expérience"
      },
      {
       "w": "Ik heb er veel van geleerd",
       "f": "j'en ai beaucoup appris",
       "t": "Raconter une expérience"
      }
     ]
    },
    {
     "id": "nl506a",
     "lv": 6,
     "title": "La question classique",
     "quiz": true,
     "base": "de sterke punten = les points forts. « waar ziet u zichzelf over vijf jaar? » = où vous voyez-vous dans cinq ans ?",
     "ex": "Wat zijn uw sterke punten en waar ziet u zichzelf over vijf jaar?",
     "q": "Que demande le recruteur ?",
     "options": [
      "Quels sont vos points forts et où vous voyez-vous dans cinq ans ?",
      "Quels sont vos points faibles et pourquoi partez-vous dans cinq ans ?",
      "Quelles sont vos qualifications et depuis combien de temps travaillez-vous ?"
     ],
     "answer": 0,
     "explain": "En Belgique, on parle aussi de « werkpunten » (points à améliorer) plutôt que de faiblesses.",
     "words": [
      {
       "w": "de sterke punten",
       "f": "les points forts",
       "t": "Entretien d'embauche"
      },
      {
       "w": "de werkpunten",
       "f": "les points à améliorer",
       "t": "Entretien d'embauche"
      },
      {
       "w": "het sollicitatiegesprek",
       "f": "l'entretien d'embauche",
       "t": "Entretien d'embauche"
      },
      {
       "w": "de vacature",
       "f": "l'offre d'emploi",
       "t": "Entretien d'embauche"
      },
      {
       "w": "solliciteren",
       "f": "postuler",
       "t": "Entretien d'embauche"
      }
     ]
    },
    {
     "id": "nl506b",
     "lv": 6,
     "title": "Depuis : al",
     "quiz": true,
     "base": "Durée qui continue : présent + al + durée. « Ik werk al tien jaar in de data » = je travaille dans la data depuis dix ans. « sinds » va avec une date (sinds 2018).",
     "ex": "Ik werk ___ acht jaar als analist.",
     "q": "Quelle forme complète la phrase ?",
     "options": [
      "sinds",
      "geleden",
      "al"
     ],
     "answer": 2,
     "explain": "Durée → al. On entend « sinds acht jaar » en Belgique, mais la forme standard est « al acht jaar ». geleden = il y a.",
     "words": [
      {
       "w": "sinds",
       "f": "depuis (+ date)",
       "t": "Entretien d'embauche"
      },
      {
       "w": "geleden",
       "f": "il y a (temps)",
       "t": "Entretien d'embauche"
      },
      {
       "w": "de sector",
       "f": "le secteur",
       "t": "Entretien d'embauche"
      },
      {
       "w": "verantwoordelijk voor",
       "f": "responsable de",
       "t": "Entretien d'embauche"
      },
      {
       "w": "leidinggeven",
       "f": "diriger (une équipe)",
       "t": "Entretien d'embauche"
      }
     ]
    },
    {
     "id": "nl506c",
     "lv": 6,
     "title": "Ton expérience",
     "speak": true,
     "base": "ervaring met = expérience en. En néerlandais, data + migratie se collent : datamigratie.",
     "fr": "J'ai beaucoup d'expérience en migration de données.",
     "target": "Ik heb veel ervaring met datamigratie",
     "alts": [
      "Ik heb veel ervaring in datamigratie",
      "Ik heb veel ervaring met gegevensmigratie",
      "Ik heb veel ervaring met data migratie"
     ],
     "explain": "« ervaring in » se dit aussi. Ta phrase d'accroche en entretien.",
     "words": [
      {
       "w": "het cv",
       "f": "le CV",
       "t": "Entretien d'embauche"
      },
      {
       "w": "de motivatiebrief",
       "f": "la lettre de motivation",
       "t": "Entretien d'embauche"
      },
      {
       "w": "het loon",
       "f": "le salaire",
       "t": "Entretien d'embauche"
      },
      {
       "w": "de voorwaarden",
       "f": "les conditions",
       "t": "Entretien d'embauche"
      },
      {
       "w": "de opzegtermijn",
       "f": "le préavis",
       "t": "Entretien d'embauche"
      }
     ]
    },
    {
     "id": "nl507a",
     "lv": 7,
     "title": "Plus..., plus...",
     "quiz": true,
     "base": "« hoe meer ..., hoe ... » = plus ..., plus ... Les deux parties ont le verbe à la fin.",
     "ex": "Hoe meer ik oefen, hoe vlotter ik Nederlands spreek.",
     "q": "Que dit cette personne ?",
     "options": [
      "Plus je m'entraîne, plus je parle néerlandais facilement.",
      "Plus je parle néerlandais, moins je m'entraîne.",
      "Je m'entraîne plus pour parler néerlandais plus tard."
     ],
     "answer": 0,
     "explain": "vlotter = plus fluide (comparatif de vlot). oefenen = s'exercer.",
     "words": [
      {
       "w": "hoe meer ..., hoe ...",
       "f": "plus ..., plus ...",
       "t": "Apprendre et se former"
      },
      {
       "w": "oefenen",
       "f": "s'exercer",
       "t": "Apprendre et se former"
      },
      {
       "w": "de taal",
       "f": "la langue",
       "t": "Apprendre et se former"
      },
      {
       "w": "de woordenschat",
       "f": "le vocabulaire",
       "t": "Apprendre et se former"
      },
      {
       "w": "de uitspraak",
       "f": "la prononciation",
       "t": "Apprendre et se former"
      }
     ]
    },
    {
     "id": "nl507b",
     "lv": 7,
     "title": "Prépositions fixes",
     "quiz": true,
     "base": "Certaines prépositions s'apprennent avec le mot : geïnteresseerd in, goed in, denken aan, zich interesseren voor.",
     "ex": "Ik ben vooral geïnteresseerd ___ data en AI.",
     "q": "Quelle forme complète la phrase ?",
     "options": [
      "voor",
      "aan",
      "in"
     ],
     "answer": 2,
     "explain": "geïnteresseerd IN (comme interested in). Attention : zich interesseren VOOR.",
     "words": [
      {
       "w": "geïnteresseerd in",
       "f": "intéressé par",
       "t": "Apprendre et se former"
      },
      {
       "w": "goed in",
       "f": "bon en",
       "t": "Apprendre et se former"
      },
      {
       "w": "zich interesseren voor",
       "f": "s'intéresser à",
       "t": "Apprendre et se former"
      },
      {
       "w": "denken aan",
       "f": "penser à",
       "t": "Apprendre et se former"
      },
      {
       "w": "de cursus",
       "f": "le cours, la formation",
       "t": "Apprendre et se former"
      }
     ]
    },
    {
     "id": "nl507c",
     "lv": 7,
     "title": "Pourquoi tu apprends",
     "speak": true,
     "base": "om ... te + infinitif à la fin = pour ...",
     "fr": "J'apprends le néerlandais pour mieux comprendre mes collègues.",
     "target": "Ik leer Nederlands om mijn collega's beter te begrijpen",
     "alts": [
      "Ik leer Nederlands om mijn collega's beter te verstaan"
     ],
     "explain": "beter te begrijpen : adverbe, puis te + infinitif.",
     "words": [
      {
       "w": "de vooruitgang",
       "f": "le progrès",
       "t": "Apprendre et se former"
      },
      {
       "w": "vooruitgaan",
       "f": "progresser",
       "t": "Apprendre et se former"
      },
      {
       "w": "het doel",
       "f": "l'objectif",
       "t": "Apprendre et se former"
      },
      {
       "w": "de moeite waard",
       "f": "qui en vaut la peine",
       "t": "Apprendre et se former"
      },
      {
       "w": "doorzetten",
       "f": "persévérer",
       "t": "Apprendre et se former"
      }
     ]
    },
    {
     "id": "nl508a",
     "lv": 8,
     "title": "Avant de migrer",
     "quiz": true,
     "base": "samenvoegen = fusionner. dubbele records = enregistrements en double. voordat = avant que (verbe à la fin).",
     "ex": "Voordat we migreren, moeten we de dubbele klantenrecords samenvoegen.",
     "q": "Qu'explique-t-on au client ?",
     "options": [
      "Avant de migrer, nous devons fusionner les fiches clients en double.",
      "Après la migration, nous supprimerons les fiches clients en double.",
      "Avant de migrer, nous devons dédoubler chaque fiche client."
     ],
     "answer": 0,
     "explain": "Subordonnée (Voordat ...) en tête, puis verbe : moeten we.",
     "words": [
      {
       "w": "migreren",
       "f": "migrer",
       "t": "Expliquer au client"
      },
      {
       "w": "samenvoegen",
       "f": "fusionner",
       "t": "Expliquer au client"
      },
      {
       "w": "het record",
       "f": "l'enregistrement",
       "t": "Expliquer au client"
      },
      {
       "w": "de bedrijfsregel",
       "f": "la règle métier",
       "t": "Expliquer au client"
      },
      {
       "w": "voordat",
       "f": "avant que",
       "t": "Expliquer au client"
      }
     ]
    },
    {
     "id": "nl508b",
     "lv": 8,
     "title": "Passif au passé",
     "quiz": true,
     "base": "Passif au passé composé : zijn + participe (worden disparaît). « De data zijn gisteren geladen. »",
     "ex": "Alle records ___ gisteren gecontroleerd.",
     "q": "Quelle forme complète la phrase ?",
     "options": [
      "hebben",
      "worden",
      "zijn"
     ],
     "answer": 2,
     "explain": "Passif passé → zijn gecontroleerd. « worden » serait le présent, il ne va pas avec gisteren.",
     "words": [
      {
       "w": "de reconciliatie",
       "f": "la réconciliation (des données)",
       "t": "Expliquer au client"
      },
      {
       "w": "de steekproef",
       "f": "l'échantillon (contrôle)",
       "t": "Expliquer au client"
      },
      {
       "w": "de afwijking",
       "f": "l'écart, l'anomalie",
       "t": "Expliquer au client"
      },
      {
       "w": "nauwkeurig",
       "f": "précis",
       "t": "Expliquer au client"
      },
      {
       "w": "volledig",
       "f": "complet",
       "t": "Expliquer au client"
      }
     ]
    },
    {
     "id": "nl508c",
     "lv": 8,
     "title": "La validation",
     "speak": true,
     "base": "valideren = valider. voordat + verbe à la fin.",
     "fr": "Le client doit valider les données avant qu'on migre.",
     "target": "De klant moet de gegevens valideren voordat we migreren",
     "alts": [
      "De klant moet de gegevens valideren voor we migreren",
      "De klant moet de data valideren voordat we migreren"
     ],
     "explain": "moet ... valideren encadrent la phrase principale ; migreren à la fin de la subordonnée.",
     "words": [
      {
       "w": "valideren",
       "f": "valider",
       "t": "Expliquer au client"
      },
      {
       "w": "de gebruiker",
       "f": "l'utilisateur",
       "t": "Expliquer au client"
      },
      {
       "w": "de toegang",
       "f": "l'accès",
       "t": "Expliquer au client"
      },
      {
       "w": "de go-live",
       "f": "la mise en production",
       "t": "Expliquer au client"
      },
      {
       "w": "de productie",
       "f": "la production",
       "t": "Expliquer au client"
      }
     ]
    },
    {
     "id": "nl509a",
     "lv": 9,
     "title": "Peur ou chance ?",
     "quiz": true,
     "base": "sommigen = certains, anderen = d'autres. vrezen = craindre. de kans = la chance, l'occasion.",
     "ex": "Sommigen vrezen dat AI banen zal vervangen, anderen zien het als een kans.",
     "q": "Que dit-on ?",
     "options": [
      "Certains craignent que l'IA remplace des emplois, d'autres y voient une chance.",
      "Tout le monde pense que l'IA va créer des emplois.",
      "Certains pensent que l'IA est une chance de remplacer les autres."
     ],
     "answer": 0,
     "explain": "zal vervangen : futur avec zullen, tous les verbes à la fin après dat.",
     "words": [
      {
       "w": "sommigen",
       "f": "certains",
       "t": "Débattre : IA et télétravail"
      },
      {
       "w": "vrezen",
       "f": "craindre",
       "t": "Débattre : IA et télétravail"
      },
      {
       "w": "de baan",
       "f": "l'emploi, le poste",
       "t": "Débattre : IA et télétravail"
      },
      {
       "w": "vervangen",
       "f": "remplacer",
       "t": "Débattre : IA et télétravail"
      },
      {
       "w": "de kans",
       "f": "la chance, l'occasion",
       "t": "Débattre : IA et télétravail"
      }
     ]
    },
    {
     "id": "nl509b",
     "lv": 9,
     "title": "Le futur : zullen",
     "quiz": true,
     "base": "zullen + infinitif = futur (plus formel que gaan) : ik zal, jij zult/zal, hij zal, wij zullen.",
     "ex": "AI ___ ons werk sterk veranderen.",
     "q": "Quelle forme complète la phrase ?",
     "options": [
      "zullen",
      "gaat te",
      "zal"
     ],
     "answer": 2,
     "explain": "AI = singulier → zal. « gaat te » n'existe pas : gaan + infinitif, sans te.",
     "words": [
      {
       "w": "zullen",
       "f": "(futur) aller faire",
       "t": "Débattre : IA et télétravail"
      },
      {
       "w": "veranderen",
       "f": "changer",
       "t": "Débattre : IA et télétravail"
      },
      {
       "w": "de toekomst",
       "f": "l'avenir",
       "t": "Débattre : IA et télétravail"
      },
      {
       "w": "sterk",
       "f": "fortement",
       "t": "Débattre : IA et télétravail"
      },
      {
       "w": "de werkdruk",
       "f": "la charge de travail",
       "t": "Débattre : IA et télétravail"
      }
     ]
    },
    {
     "id": "nl509c",
     "lv": 9,
     "title": "Ton avis sur le télétravail",
     "speak": true,
     "base": "En Belgique on dit souvent « telewerken » pour le télétravail.",
     "fr": "Selon moi, le télétravail a plus d'avantages que d'inconvénients.",
     "target": "Volgens mij heeft telewerken meer voordelen dan nadelen",
     "alts": [
      "Volgens mij heeft thuiswerken meer voordelen dan nadelen"
     ],
     "explain": "Volgens mij (1) + heeft (2) : inversion. meer ... dan = plus de ... que.",
     "words": [
      {
       "w": "telewerken",
       "f": "télétravailler (Belgique)",
       "t": "Débattre : IA et télétravail"
      },
      {
       "w": "het evenwicht",
       "f": "l'équilibre",
       "t": "Débattre : IA et télétravail"
      },
      {
       "w": "de privacy",
       "f": "la vie privée",
       "t": "Débattre : IA et télétravail"
      },
      {
       "w": "aan de ene kant",
       "f": "d'un côté",
       "t": "Débattre : IA et télétravail"
      },
      {
       "w": "aan de andere kant",
       "f": "de l'autre côté",
       "t": "Débattre : IA et télétravail"
      }
     ]
    },
    {
     "id": "nl510a",
     "lv": 10,
     "title": "Ambetant !",
     "quiz": true,
     "base": "ambetant = embêtant : mot familier très courant en Flandre (du français). net = juste (à l'instant).",
     "ex": "Dat is nu echt ambetant: mijn laptop is gecrasht net voor de demo.",
     "q": "Que se passe-t-il ?",
     "options": [
      "C'est vraiment embêtant : mon portable a planté juste avant la démo.",
      "C'est vraiment génial : mon portable a fini juste à temps pour la démo.",
      "C'est bizarre : mon portable redémarre après chaque démo."
     ],
     "answer": 0,
     "explain": "crashen → is gecrasht (avec zijn, comme un changement d'état).",
     "words": [
      {
       "w": "ambetant",
       "f": "embêtant (Belgique, familier)",
       "t": "Expressions flamandes"
      },
      {
       "w": "net",
       "f": "juste (à l'instant)",
       "t": "Expressions flamandes"
      },
      {
       "w": "crashen",
       "f": "planter (informatique)",
       "t": "Expressions flamandes"
      },
      {
       "w": "Dat is pech",
       "f": "c'est la poisse",
       "t": "Expressions flamandes"
      },
      {
       "w": "de demo",
       "f": "la démo",
       "t": "Expressions flamandes"
      }
     ]
    },
    {
     "id": "nl510b",
     "lv": 10,
     "title": "Un jeu d'enfant",
     "quiz": true,
     "base": "Le néerlandais adore les images : « een koud kunstje » = un jeu d'enfant, « door de bomen het bos niet meer zien » = ne plus s'y retrouver.",
     "ex": "Die query aanpassen? Dat is een koud ___.",
     "q": "Complète l'expression.",
     "options": [
      "kunst",
      "stukje",
      "kunstje"
     ],
     "answer": 2,
     "explain": "« een koud kunstje » : expression figée, toujours au diminutif.",
     "words": [
      {
       "w": "Dat is een koud kunstje",
       "f": "c'est un jeu d'enfant",
       "t": "Expressions flamandes"
      },
      {
       "w": "door de bomen het bos niet meer zien",
       "f": "ne plus s'y retrouver",
       "t": "Expressions flamandes"
      },
      {
       "w": "de kat uit de boom kijken",
       "f": "attendre de voir",
       "t": "Expressions flamandes"
      },
      {
       "w": "met de deur in huis vallen",
       "f": "aller droit au but",
       "t": "Expressions flamandes"
      },
      {
       "w": "de druppel die de emmer doet overlopen",
       "f": "la goutte d'eau qui fait déborder le vase",
       "t": "Expressions flamandes"
      }
     ]
    },
    {
     "id": "nl510c",
     "lv": 10,
     "title": "Allez, on y va",
     "speak": true,
     "base": "« Allez » sert à tout en Flandre : encourager, conclure, s'impatienter.",
     "fr": "Allez, on y va, sinon on sera en retard !",
     "target": "Allez, we gaan, anders zijn we te laat",
     "alts": [
      "Allez, kom, anders zijn we te laat",
      "Allez, we vertrekken, anders zijn we te laat"
     ],
     "explain": "anders = sinon. Présent pour le futur proche.",
     "words": [
      {
       "w": "anders",
       "f": "sinon, autrement",
       "t": "Expressions flamandes"
      },
      {
       "w": "Allez, we gaan!",
       "f": "allez, on y va !",
       "t": "Expressions flamandes"
      },
      {
       "w": "Het is in orde",
       "f": "c'est en ordre, c'est réglé",
       "t": "Expressions flamandes"
      },
      {
       "w": "Zeg maar jij",
       "f": "tu peux me tutoyer",
       "t": "Expressions flamandes"
      },
      {
       "w": "Tot de volgende!",
       "f": "à la prochaine !",
       "t": "Expressions flamandes"
      }
     ]
    }
   ],
   "exam": {
    "kind": "quiz",
    "pass": 12,
    "items": [
     {
      "ex": "Als ik meer tijd had, ___ ik vaker sporten.",
      "q": "Quelle forme complète la phrase ?",
      "options": [
       "zal",
       "had",
       "zou"
      ],
      "answer": 2
     },
     {
      "ex": "___ het regende, zijn we toch gaan wandelen.",
      "q": "Quelle forme complète la phrase ?",
      "options": [
       "Want",
       "Hoewel",
       "Omdat"
      ],
      "answer": 1
     },
     {
      "ex": "Toen we aankwamen, ___ de trein al vertrokken.",
      "q": "Quelle forme complète la phrase ?",
      "options": [
       "was",
       "had",
       "is"
      ],
      "answer": 0
     },
     {
      "q": "Comment dire « Je travaille ici depuis trois ans » en néerlandais standard ?",
      "options": [
       "Ik werk hier drie jaar geleden.",
       "Ik heb hier drie jaar geleden gewerkt.",
       "Ik werk hier al drie jaar."
      ],
      "answer": 2
     },
     {
      "ex": "Het aantal klachten is sterk ___.",
      "q": "Quelle forme complète la phrase ?",
      "options": [
       "gesteegd",
       "gestegen",
       "gestijgd"
      ],
      "answer": 1
     },
     {
      "ex": "Laten we om drie uur ___.",
      "q": "Quelle forme complète la phrase ?",
      "options": [
       "afronden",
       "afrondt",
       "af te ronden"
      ],
      "answer": 0
     },
     {
      "ex": "Ik ben geïnteresseerd ___ de functie van data lead.",
      "q": "Quelle forme complète la phrase ?",
      "options": [
       "voor",
       "aan",
       "in"
      ],
      "answer": 2
     },
     {
      "ex": "Hoe sneller we beginnen, ___ we klaar zijn.",
      "q": "Quelle forme complète la phrase ?",
      "options": [
       "dan eerder",
       "hoe eerder",
       "hoe meer eerder"
      ],
      "answer": 1
     },
     {
      "ex": "A: Kunnen we de migratie in één weekend doen? B: Dat lijkt me riskant. Ik zou eerst een proefmigratie doen.",
      "q": "Que conseille B ?",
      "options": [
       "Faire d'abord une migration test.",
       "Migrer en un seul week-end.",
       "Annuler la migration."
      ],
      "answer": 0
     },
     {
      "ex": "Uit de cijfers blijkt dat de kwaliteit erop vooruitgaat.",
      "q": "Que montrent les chiffres ?",
      "options": [
       "La qualité baisse.",
       "Les chiffres sont faux.",
       "La qualité s'améliore."
      ],
      "answer": 2
     },
     {
      "q": "« Dat is een koud kunstje » veut dire :",
      "options": [
       "C'est un travail ingrat.",
       "C'est un jeu d'enfant.",
       "C'est une œuvre d'art glaciale."
      ],
      "answer": 1
     },
     {
      "ex": "De gegevens ___ door de klant gevalideerd.",
      "q": "Quelle forme complète la phrase ?",
      "options": [
       "worden",
       "wordt",
       "hebben"
      ],
      "answer": 0
     },
     {
      "ex": "Ik wil zeker zijn dat ik je goed begrijp. Bedoel je dat de deadline niet haalbaar is?",
      "q": "Que fait la personne ?",
      "options": [
       "Elle refuse la deadline.",
       "Elle accepte la deadline sans discuter.",
       "Elle vérifie qu'elle a bien compris."
      ],
      "answer": 2
     },
     {
      "q": "En Belgique, « opkuisen » veut dire :",
      "options": [
       "acheter",
       "nettoyer",
       "cuisiner"
      ],
      "answer": 1
     },
     {
      "ex": "Ik stel voor dat we het pilootproject eerst met één afdeling testen.",
      "q": "Que propose-t-on ?",
      "options": [
       "Tester d'abord le projet pilote avec un seul service.",
       "Lancer le projet dans tous les services.",
       "Arrêter le projet pilote."
      ],
      "answer": 0
     }
    ]
   }
  }
 ]
};
