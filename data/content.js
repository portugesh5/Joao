// Contenu de l'appli. Mis à jour par Claude.
// Rien de personnel ici : le dépôt est public. Les notes perso restent sur le téléphone.
window.CONTENT = {
  updated: "2026-12-19",

  home: [
    { id: "work", label: "Travail", sfx: "ドン", icon: "仕", color: "--work",
      title: "Agents IA : la donnée décide, l'humain valide",
      teaser: "Trois enquêtes, un même goulot : la qualité et le contrôle.",
      items: [
        { h: "Chez les assureurs", p: "Geneva Association (rapport du 10 décembre 2026, 53 assureurs et réassureurs interrogés de mai à août) : environ 6 sur 10 ont des agents IA en production ou en déploiement, mais 71 % restent en semi-autonome, avec une validation humaine à des points de contrôle fixés." },
        { h: "Le frein numéro un", p: "The Modern Data Company (enquête relayée par IT Brief, 21 août 2026, plus de 540 réponses) : 75,9 % des responsables data placent la qualité et la confiance dans la donnée parmi leurs 3 premiers freins aux agents en production, et seuls 8,4 % jugent leurs données assez fiables." },
        { h: "Le coût caché", p: "Collibra et Harris Poll (CIO Dive, 17 septembre 2026) : 72 % des décideurs IA disent qu'un échec de projet IA vient d'une base de données mal tenue, et plus de la moitié voient leurs équipes passer des heures à relire à la main ce que produisent les agents." },
        { h: "Pour toi", p: "Les points de contrôle humains, c'est ton métier depuis toujours : règles de réconciliation, seuils, recette. Ta phrase d'entretien : « I design the checkpoints that let an AI agent act on migrated data safely »." }
      ]},
    { id: "psy", label: "Psycho", sfx: "ピカッ", icon: "心", color: "--psy",
      title: "Te tester bat relire, même si ça fait moins plaisir",
      teaser: "Le groupe qui relisait se croyait le meilleur. Une semaine après, il était le pire.",
      items: [
        { h: "L'expérience", p: "Roediger et Karpicke (Psychological Science, 2006) : 180 étudiants apprennent un texte. Un groupe le lit 4 fois (SSSS), un autre le lit 3 fois puis se teste une fois (SSST), le dernier le lit une seule fois puis se teste 3 fois de mémoire (STTT), sans aucune correction." },
        { h: "Le renversement", p: "Après 5 minutes, ceux qui relisaient gagnent : 83 % contre 71 %. Après une semaine, tout s'inverse : 61 % pour STTT, 56 % pour SSST, 40 % pour SSSS. Et c'est le groupe qui relisait qui prédisait le mieux retenir (4,8 sur 7 contre 4,0)." },
        { h: "Pourquoi ça trompe", p: "Relire donne une impression de facilité : le texte semble familier, donc on croit le savoir. Aller le chercher dans sa mémoire est plus pénible, mais c'est cet effort qui l'ancre. Le confort du moment n'est pas un bon indicateur de ce qui restera." },
        { h: "Le geste simple", p: "Avant de relire une fiche du Cours, ferme-la et écris de tête ce que tu en retiens, puis compare. Les combats de révision font exactement ça : une question ratée vaut plus qu'une fiche relue trois fois." }
      ],
      note: "Infos générales sur l'apprentissage, pas un avis médical." },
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
      title: "La taxe boursière : 0,12 % ou 1,32 %, selon une case",
      teaser: "La TOB, le petit frais belge qui change selon le type de fonds.",
      items: [
        { h: "C'est quoi", p: "En Belgique, chaque achat et chaque vente en bourse paie la taxe sur les opérations de bourse (TOB). Le taux dépend de ce que tu achètes : 0,35 % pour une action, 0,12 % pour la plupart des ETF, 1,32 % pour certains fonds de capitalisation. Plafonds par opération : 1 300 €, 1 600 € et 4 000 €. (sources : Curvo, guide TOB du 3 novembre 2026 ; KBC, aperçu des taxes boursières, juillet 2026)" },
        { h: "Le piège de la case", p: "Pour un ETF de capitalisation, tout dépend de son enregistrement : enregistré dans un autre pays de l'EEE, c'est 0,12 % ; enregistré en Belgique, 1,32 %. Sur 3 000 €, ça fait 3,60 € ou 39,60 €, à chaque achat et à chaque vente. Même produit en apparence, un champ de métadonnée différent : c'est du data quality appliqué à ton argent." },
        { h: "Courtier étranger", p: "Les courtiers belges retiennent et déclarent la TOB eux-mêmes. Avec certains courtiers étrangers, c'est à toi de la déclarer et de la payer, avant le dernier jour ouvrable du 2e mois qui suit l'opération (source : Curvo). Les règles peuvent changer : vérifie toujours sur le site du SPF Finances." },
        { h: "Ton geste", p: "Si tu investis déjà, regarde un relevé d'opération et trouve la ligne TOB : quel taux, et est-ce que ton courtier l'a payée pour toi ? Juste pour comprendre ta facture, la décision reste la tienne." }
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
