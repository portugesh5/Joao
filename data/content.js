// Contenu de l'appli. Mis à jour par Claude.
// Rien de personnel ici : le dépôt est public. Les notes perso restent sur le téléphone.
window.CONTENT = {
  updated: "2026-12-24",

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
      title: "Le filament marge plus que la machine",
      teaser: "Les comptes de Creality montrent où se fait l'argent de l'impression 3D.",
      items: [
        { h: "Les chiffres", p: "Revue de fin d'année de 3D Printing Industry (16 décembre 2026), d'après les comptes 2025 de Creality, entrée en bourse à Hong Kong : les imprimantes ont rapporté 506,2 millions de yuans de marge brute (28,4 % de marge), les consommables 148,7 millions (35,5 %)." },
        { h: "Ce que ça veut dire", p: "En volume, l'argent vient des machines. Mais chaque yuan de filament vendu rapporte plus que chaque yuan d'imprimante : c'est ce qui revient, achat après achat, qui paie le mieux." },
        { h: "Le même modèle en petit", p: "Une boutique d'objets imprimés vit pareil : une pièce unique se vend une fois, une recharge, une pièce d'usure ou une série se revend. Ce qui compte, c'est la marge par gramme et par heure de machine, pas seulement le prix affiché." },
        { h: "Pour Kizuna", p: "Prends tes 3 objets les plus vendus et calcule pour chacun : prix moins (grammes × prix du gramme) moins frais de plateforme, divisé par les heures d'impression. Celui qui rapporte le plus par heure mérite une variante ou un pack, l'autre une hausse de prix ou un arrêt." }
      ],
      note: "Source : 3dprintingindustry.com, « Review of the year: where the money went », 16 décembre 2026." },
    { id: "aiki", label: "Aïkido", sfx: "シュッ", icon: "合", color: "--aiki",
      title: "Kagami biraki : l'année du dojo commence en janvier",
      teaser: "鏡開き, « l'ouverture du miroir », la reprise des cours au Japon.",
      items: [
        { h: "Le rituel", p: "Kagami biraki veut dire « ouvrir le miroir ». On brise au maillet le kagami mochi, deux galettes de riz posées l'une sur l'autre comme un miroir rond, puis on partage les morceaux avec de l'oshiruko, une soupe sucrée aux haricots azuki. On le brise, on ne le coupe pas : un couteau, chez les samouraïs, portait malheur. (source : Guillaume Erard, 6e dan Aikikai, guillaumeerard.com)" },
        { h: "Des arts martiaux", p: "C'était au départ une fête shinto. Jigorō Kanō l'a adoptée au Kodokan en 1884, et elle est passée au judo, au karaté puis à l'aïkido. Au Nippon Budokan, la journée réunit les démonstrations de kyūdō, kendo, judo, aïkido et d'autres écoles. (source : guillaumeerard.com)" },
        { h: "À l'Aikikai", p: "Le 11 janvier 2026, au Hombu Dojo de Tokyo, le Doshu Moriteru Ueshiba et le Dojocho Mitsuteru Ueshiba ont fait la démonstration traditionnelle, et 1 064 pratiquants du monde entier ont été promus en dan ce jour-là. (sources : International Aikido Federation, aikido-international.org ; guillaumeerard.com)" },
        { h: "Ton geste", p: "Ton dernier cours de 2026 approche : choisis maintenant UN objectif pour ton kagami biraki à toi, au premier cours de janvier (une technique à revoir, une arme, une chute). Note-le dans le carnet d'aïkido de l'appli après le cours." }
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
