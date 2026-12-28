// Contenu de l'appli. Mis à jour par Claude.
// Rien de personnel ici : le dépôt est public. Les notes perso restent sur le téléphone.
window.CONTENT = {
  updated: "2026-12-28",

  home: [
    { id: "work", label: "Travail", sfx: "ドン", icon: "仕", color: "--work",
      title: "Banques et assureurs : la gouvernance avant l'agent",
      teaser: "Deux analyses de la semaine disent la même chose : l'agent vaut ce que vaut l'accès aux données.",
      items: [
        { h: "Chez les banques", p: "EY (« Five hallmarks of effective AI strategies in banking », 22 décembre 2026) : selon son enquête Responsible AI Pulse de mai 2025, 52 % des banques citent la gouvernance comme premier frein à l'IA, et seules 44 % investissent dans la technologie qui encadre son usage. Hallucinations, mauvaise qualité des données et fuites restent les obstacles au passage à l'échelle." },
        { h: "Chez les assureurs", p: "Le CTO d'EnterpriseDB (Digital Insurance, 17 décembre 2026) : pour bien gouverner ses agents IA, un assureur doit d'abord bien gouverner ses bases (qui lit quoi, avec quelle trace). Il prévient que le secteur devra arbitrer entre gouvernance et vitesse." },
        { h: "Le rappel belge", p: "La fuite au SPF Finances (L'Echo, 21 décembre 2026 : environ 600 000 personnes, numéros de compte pour environ 27 000) montre l'autre face : chaque copie de données en plus est une surface d'attaque. Minimiser ce qu'on garde et ce qu'un agent peut lire, c'est la même règle." },
        { h: "Pour toi", p: "EY cite le lignage et l'auditabilité comme ce que les agents doivent préserver : c'est ton quotidien de migration (mapping documenté, contrôles, recette). Ta phrase d'entretien : « Before an agent touches production data, I make sure we know where every field comes from and who may read it »." }
      ]},
    { id: "psy", label: "Psycho", sfx: "ピカッ", icon: "心", color: "--psy",
      title: "L'effet nouveau départ : le 1er janvier n'est pas magique, il est utile",
      teaser: "Les débuts de semaine, de mois ou d'année font redémarrer les objectifs. À toi d'en choisir.",
      items: [
        { h: "L'étude", p: "Dai, Milkman et Riis (Management Science, 2014) ont regardé trois choses : les recherches Google du mot « diet », la fréquentation d'une salle de sport universitaire et les engagements pris sur un site de contrats d'objectifs. Les trois montent juste après des « repères temporels » : début de semaine, de mois, d'année, de semestre, anniversaire, jour férié." },
        { h: "Les chiffres", p: "Les recherches « diet » augmentent de 14,4 % en début de semaine, et les engagements à poursuivre un objectif de 62,9 % en début de semaine. Les étudiants vont plus à la salle en début de semaine, de mois et de semestre, et dans le mois qui suit un anniversaire." },
        { h: "Pourquoi", p: "Selon les auteurs, ces dates découpent le temps en « périodes comptables » mentales : les ratés passent dans l'ancienne période, et on regarde sa vie de plus haut. Une étude suivante (Dai et al., 2015) montre que présenter un jour ordinaire comme un début (le premier jour du printemps) suffit à donner plus envie de démarrer." },
        { h: "Le geste simple", p: "N'attends pas le 1er janvier pour tout : choisis UN objectif pour lundi prochain, déjà découpé (par exemple : la première leçon de SQL Master). Et si une semaine déraille, le lundi suivant est un nouveau départ, pas un échec à rattraper." }
      ],
      note: "Infos générales sur la motivation, pas un avis médical. Source : Dai, Milkman, Riis, Management Science 60(10), 2014." },
    { id: "kiz", label: "Kizuna", sfx: "ガチャ", icon: "絆", color: "--kiz",
      title: "Sur Etsy, seul ton propre design se vend",
      teaser: "Depuis juin 2025, un fichier téléchargé, même payé, ne suffit plus pour vendre une impression.",
      items: [
        { h: "La règle", p: "Le 10 juin 2025, Etsy a changé ses « Creativity Standards » sans annonce. Avant, un objet fait avec un outil informatique (imprimante 3D, laser) pouvait partir d'un design du vendeur OU d'un modèle conçu par quelqu'un d'autre. Depuis, il doit être produit « à partir du design original du vendeur »." },
        { h: "Ce qui tombe", p: "La clause qui couvrait les fichiers achetés avec licence commerciale sur des plateformes de modèles a disparu. Les photos doivent être les tiennes, de l'objet fini : les images fournies par le créateur du fichier sont interdites, et pour un objet personnalisé, la 1re image montre le produit terminé, pas un gabarit vide." },
        { h: "Pourquoi c'est une chance", p: "La règle vide le marché des copies du même dragon articulé vendu par mille boutiques. Ce qui reste visible, c'est ce que personne d'autre ne peut proposer : un objet dessiné par toi." },
        { h: "Pour Kizuna", p: "Fais la liste de tes objets en vente et coche ceux que tu as dessinés toi-même. Pour les autres, deux options : les vendre ailleurs, là où la licence du fichier le permet (lis-la), ou en faire une version à toi. Tes porte-clés kanji sont exactement le bon type d'objet : simples à dessiner, impossibles à confondre." }
      ],
      note: "Sources : Value Added Resource, « Etsy Creativity Standards Update June 10, 2025 » (13 juin 2025) ; 3D Printing Industry, « Etsy's new 3D printing rules: original designs only » (16 juin 2025). Vérifie les règles actuelles d'Etsy avant de mettre en vente." },
    { id: "aiki", label: "Aïkido", sfx: "シュッ", icon: "合", color: "--aiki",
      title: "Les plis du hakama : une leçon dans le vêtement",
      teaser: "袴, la jupe-pantalon du budō, porte des vertus dans ses plis.",
      items: [
        { h: "Ce qu'on raconte", p: "Le hakama a sept plis : cinq devant, deux derrière. Mitsugi Saotome, ancien uchi deshi, raconte dans « The Principles of Aikido » qu'un jour où il avait oublié son hakama, Ō-Sensei a expliqué à ses élèves que chaque pli représente une vertu du budō. (source : Aikido of Ashland, d'après Saotome)" },
        { h: "Les sept vertus", p: "Jin (la bienveillance), gi (l'honneur, la justice), rei (la courtoisie, l'étiquette), chi (la sagesse), shin (la sincérité), chū (la loyauté) et kō (la piété). Une autre fiche d'aïkido (scnf.org) note qu'il existe d'autres lectures, dont une à cinq vertus seulement : c'est une tradition transmise, pas une règle écrite. (sources : aikidoofashland.net ; scnf.org)" },
        { h: "Qui le porte", p: "Aikido Journal rappelle qu'à l'Aikikai, le hakama était officiellement réservé aux hommes à partir du 1er dan et aux femmes à partir du 3e kyu, et que les règles varient beaucoup selon les styles, les dojos et les professeurs. Au début il était obligatoire pour tous ; pendant et après la guerre, son prix l'a rendu facultatif. (source : aikidojournal.com, « Hakama 101 »)" },
        { h: "Ton geste", p: "Au prochain cours, quand tu plies ton keikogi ou ton hakama, choisis UNE des sept vertus pour ta séance (rei, par exemple : saluer chaque partenaire en le regardant). Après le cours, note dans le carnet d'aïkido si tu l'as tenue : c'est un objectif simple pour ton premier keiko de 2027." }
      ]},
    { id: "fin", label: "Finance", sfx: "チャリン", icon: "金", color: "--fin",
      title: "Inflation à 5,15 % : comment lire ce chiffre",
      teaser: "L'indice-pivot est dépassé. Ce qui augmente, quand, et pour qui.",
      items: [
        { h: "Le chiffre", p: "Statbel a publié le 23 décembre 2026 une inflation de 5,15 % sur un an. Mais l'inflation « sous-jacente » (sans énergie ni alimentation fraîche) n'est que de 2,38 %, en baisse. La différence vient presque toute de l'énergie : +35 % sur un an, avec l'électricité à +32,6 % et le gaz à +65 %. (source : La Libre, dépêche Belga du 23 décembre 2026)" },
        { h: "L'indice-pivot", p: "La Belgique indexe automatiquement certains revenus. On suit l'« indice santé lissé » (moyenne de 4 mois, sans tabac, alcool ni carburants) : quand il dépasse un seuil, l'indice-pivot, les allocations sociales, les pensions et les salaires de la fonction publique montent de 2 %. Il vaut 102,81 pour un pivot à 102,29 : la hausse arrive en mars 2027, et le prochain pivot est fixé à 104,34. (source : La Libre / Belga)" },
        { h: "Et ton salaire ?", p: "Dans le privé, l'indice-pivot ne joue pas directement : c'est ta commission paritaire qui fixe quand et comment ton salaire est indexé (souvent une fois par an, en janvier pour beaucoup d'employés). Le projet de réforme qui voulait plafonner l'indexation des hauts salaires dépend d'un gouvernement qui est tombé le 12 décembre : rien n'est voté." },
        { h: "Ton geste", p: "Lis le chiffre comme un data analyst : une moyenne de 5,15 % cache un poste à +35 % et le reste vers 2 %. Ton action utile n'est donc pas « tout est cher » mais « regarde ta facture d'énergie » : compare ton contrat sur le comparateur de la CWaPE, et vérifie sur ta fiche de paie de janvier si l'indexation de ta commission paritaire est passée." }
      ],
      note: "Infos éducatives, pas un conseil financier." },
    { id: "fun", label: "Fun fact", sfx: "ワクワク", icon: "楽", color: "--fun",
      title: "Le Nouvel An japonais, mode d'emploi",
      teaser: "Un mouton, deux dates interdites et des cartes qui arrivent toutes le même matin.",
      items: [
        { h: "2027, année du mouton 未", p: "Au Japon, le nouveau signe du zodiaque démarre le 1er janvier : 2027 est l'année du mouton, hitsuji.", more: "Le Japon fête le Nouvel An au calendrier solaire depuis 1873, donc le signe change le 1er janvier et pas au Nouvel An lunaire comme en Chine. Le kanji 未 (hitsuji) s'écrit sur les cartes et les porte-bonheur des sanctuaires, et le mouton évoque la douceur et la famille. Les trois premiers jours, des millions de gens font le hatsumōde, la première visite de l'année au sanctuaire ou au temple." },
        { h: "Jamais le 29, jamais le 31", p: "On installe les décorations du Nouvel An (kadomatsu, shimekazari) avant le 29 décembre, et surtout pas le 31.", more: "Le 29 se lit ni-jū-ku, et ku sonne comme 苦, la souffrance. Le 31, c'est l'ichiya kazari, « la décoration d'une seule nuit » : préparer l'accueil du dieu de l'année la veille au soir passe pour un manque de respect, comme on bâclerait un rendez-vous. Le 28 est le jour préféré, car 8 (hachi) évoque l'éventail qui s'ouvre, signe de prospérité." },
        { h: "Les cartes arrivent toutes le 1er janvier", p: "Les nengajō, cartes de vœux, sont gardées par la poste et distribuées ensemble le matin du 1er janvier.", more: "C'est un service unique : on poste fin décembre et tout le monde reçoit ses cartes le même matin. Les cartes officielles sont aussi des billets de loterie. Mais la tradition recule : selon Japan Today, Japan Post a raccourci la période de dépôt et repoussé la date conseillée pour une livraison le 1er janvier du 25 au 27 décembre, parce que la demande baisse." },
        { h: "Pour toi", p: "Une seule date de livraison pour des millions de cartes : c'est une bascule de migration, version postale.", more: "Japan Post accepte tout en avance, stocke, trie, puis livre tout d'un coup à une date fixe : exactement le principe d'un « big bang » de migration, avec une date limite de chargement (le 27) avant le jour J. Et en aïkido, le premier cours de l'année, le keiko hajime, suit la même logique : on prépare avant, on commence ensemble." }
      ]}
  ],

  // Training IA du jour : une leçon Claude Academy (5-10 min), du lundi au vendredi
  training: {
    1: { t: "Claude 101", d: "Les bases : bien formuler une demande.", url: "https://academy.claude.com/courses/claude-101" },
    2: { t: "AI Fluency for builders", d: "Travailler avec l'IA pour construire.", url: "https://academy.claude.com/courses/ai-fluency-for-builders" },
    3: { t: "Introduction to agent skills", d: "Comprendre les skills (ceux que tu utilises déjà).", url: "https://academy.claude.com/courses/introduction-to-agent-skills" },
    4: { t: "Claude Code 101", d: "Coder avec un agent, comme pour tes applis.", url: "https://academy.claude.com/courses/claude-code-101" },
    5: { t: "AI capabilities and limitations", d: "Savoir quand faire confiance à l'IA.", url: "https://academy.claude.com/courses/ai-capabilities-and-limitations" }
  },

  jp: [
    { w: "お願いします", r: "onegaishimasu", f: "s'il vous plaît (avant de pratiquer)" },
    { w: "ありがとうございました", r: "arigatō gozaimashita", f: "merci (après la pratique)" },
    { w: "道場", r: "dōjō", f: "le lieu de la voie" },
    { w: "受け", r: "uke", f: "celui qui reçoit" },
    { w: "入身", r: "irimi", f: "entrer" },
    { w: "転換", r: "tenkan", f: "tourner" },
    { w: "表 / 裏", r: "omote / ura", f: "devant / derrière" },
    { w: "先生", r: "sensei", f: "professeur" }
  ],

  nl: [
    { w: "Goedemorgen", f: "Bonjour (le matin)" },
    { w: "Hoe gaat het?", f: "Comment ça va ?" },
    { w: "Dank je wel", f: "Merci" },
    { w: "Ik begrijp het niet", f: "Je ne comprends pas" },
    { w: "Kunt u dat herhalen, alstublieft?", f: "Pouvez-vous répéter, s'il vous plaît ?" },
    { w: "Ik werk in de verzekeringen", f: "Je travaille dans les assurances" },
    { w: "de gegevens", f: "les données" },
    { w: "Tot morgen!", f: "À demain !" }
  ],

  radar: [
    { h: "Ton mois en 3 lignes", p: "Chaque fin de mois : une mission, un outil, un résultat chiffré. C'est la matière brute de ton CV." },
    { h: "Prouver plutôt que raconter", p: "Ce que tu construis (cette appli, Mes Monstres) montre que tu sais livrer avec l'IA. Garde une capture et une phrase de résultat pour chaque projet." },
    { h: "Signal à suivre", p: "Le nombre de propositions reçues sans chercher. Note-les ici quand elles arrivent." }
  ]
};
