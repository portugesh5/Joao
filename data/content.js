// Contenu de l'appli. Mis à jour par Claude.
// Rien de personnel ici : le dépôt est public. Les notes perso restent sur le téléphone.
window.CONTENT = {
  updated: "2026-12-26",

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
      title: "Gouvernement tombé : ce qui continue, ce qui gèle",
      teaser: "Affaires courantes et douzièmes provisoires, expliqués simplement.",
      items: [
        { h: "Ce qui s'est passé", p: "Le 12 décembre 2026, le Roi a accepté la démission du gouvernement De Wever, faute d'accord sur le budget 2027 (objectif : environ 10 milliards d'économies d'ici 2029). Le gouvernement reste en place « en affaires courantes ». Des élections anticipées demandent un vote de dissolution à la Chambre (au moins 76 députés sur 150), puis un scrutin dans les 40 jours. (sources : L'Avenir/Belga, 12 décembre ; Les Frontaliers, 14 décembre 2026)" },
        { h: "Affaires courantes", p: "Ce statut n'est écrit dans aucune loi, c'est une coutume. Le gouvernement gère le quotidien, les dossiers déjà en cours et les urgences, mais ne lance rien de neuf qui engage l'État durablement. Sur la table des ministres, 52 points ont été gelés d'un coup. (source : RTBF, 13 décembre 2026)" },
        { h: "Les douzièmes provisoires", p: "Sans budget voté, l'État dépense chaque mois un douzième du dernier budget validé, à partir de janvier, pour janvier à mars 2027 d'abord. Salaires des fonctionnaires, pensions, soins de santé et allocations continuent, les impôts existants sont toujours perçus, mais pas de nouvelles dépenses. Les projets de gel de l'indexation et de hausse de la TVA (21 à 22 %) ont été abandonnés pendant les négociations. (sources : RTBF ; VRT NWS, 5 novembre ; L'Avenir/Belga)" },
        { h: "Ton geste", p: "C'est un cas réel de « mode dégradé » : le système tourne sur la dernière version validée en attendant la suivante, comme une migration qui garde l'ancien système en lecture. Pour ton argent, rien ne bouge tout seul : quand une mesure te concerne (pension, impôt), vérifie si elle a été VOTÉE ou seulement annoncée avant d'y croire." }
      ],
      note: "Infos éducatives, pas un conseil financier." },
    { id: "fun", label: "Fun fact", sfx: "ワクワク", icon: "楽", color: "--fun",
      title: "Trois mots pour résumer 2026",
      teaser: "Une tempête au Japon, une carte au frais en Flandre, une aura en France.",
      items: [
        { h: "Japon : 嵐 (arashi)", p: "Le kanji de l'année 2026 est « tempête », dévoilé le 14 décembre au Kiyomizu-dera de Kyoto.", more: "Il a gagné le vote national organisé depuis octobre par la fondation du test de kanji, et le grand prêtre Seihan Mori l'a tracé au pinceau géant. Il renvoie à la fin des activités du groupe Arashi en mai et aux pluies torrentielles de Chiba en août. Derrière : 高 (haut, les prix), 雨 (pluie), puis 漏 (fuite, les fuites de données). Source : Nippon.com (Jiji Press), 14 décembre 2026." },
        { h: "Belgique et Pays-Bas : koeltekaart", p: "Van Dale a élu « koeltekaart », la carte des endroits frais où s'abriter pendant une canicule.", more: "Annoncé le 15 décembre, après l'été le plus chaud jamais mesuré dans les deux pays. Van Dale souligne que le mot parle de trouver ou de garder la fraîcheur plutôt que de combattre la chaleur : on s'adapte. Le mot se lit tout seul : koel (frais) + kaart (carte). Source : Belgium Now, d'après De Standaard et HLN, 15 décembre 2026." },
        { h: "France : aura", p: "Le Robert a retenu « aura », choisi à partir de ce que les gens cherchent dans son dictionnaire en ligne.", more: "La sélection s'appuie sur 33 millions de pages consultées du 1er janvier au 1er décembre 2026. Le mot vit une seconde jeunesse chez les plus jeunes, pour parler du charisme ou du style de quelqu'un. Source : Belgium Now, 15 décembre 2026." },
        { h: "Pour toi", p: "Trois méthodes : un vote, un jury d'éditeurs, des logs de consultation. Même question, trois façons de mesurer.", more: "C'est une bonne question d'entretien data déguisée : « comment mesurer ce qui compte ? ». Le vote dit ce que les gens déclarent, les logs disent ce qu'ils font, le jury ajoute du jugement. En qualité de données, c'est pareil : un indicateur dit toujours d'où il vient. Et ton appli fait comme Le Robert : elle apprend de ton usage réel, pas de ce que tu dis vouloir faire." }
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
