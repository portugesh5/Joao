// Contenu de l'appli. Mis à jour par Claude.
// Rien de personnel ici : le dépôt est public. Les notes perso restent sur le téléphone.
window.CONTENT = {
  updated: "2026-12-08",

  home: [
    { id: "work", label: "Travail", sfx: "ドン", icon: "仕", color: "--work",
      title: "Agents IA : la qualité des données bloque tout",
      teaser: "76 % des responsables data le disent.",
      items: [
        { h: "Le chiffre", p: "Enquête de The Modern Data Company (août 2026, plus de 540 réponses, 66 pays) : 75,9 % citent la qualité et la confiance dans les données parmi les 3 premiers freins aux agents IA. Seuls 8,4 % jugent leurs données assez fiables pour la production. Source : IT Brief, 20 août 2026." },
        { h: "Le contexte manque", p: "63,5 % citent l'absence de contexte et de lignage (d'où vient la donnée, qui l'a transformée). 60,9 % disent qu'une couche de contexte fiable est indispensable, mais 16 % seulement en construisent une vraiment." },
        { h: "Explicable ou rien", p: "65,1 % exigent que les décisions de l'IA soient explicables, mais 39 % seulement gardent une piste d'audit ou un lien vers la donnée source. C'est l'écart entre l'envie et la réalité." },
        { h: "Pour toi", p: "Réconciliation, règles de qualité, lignage d'une migration : c'est exactement ce qui manque pour mettre un agent en production. Une phrase pour ton CV : « je rends les données prêtes pour l'IA »." }
      ]},
    { id: "psy", label: "Psycho", sfx: "ピカッ", icon: "心", color: "--psy",
      title: "Rater un examen, c'est de l'entraînement",
      teaser: "Ce que la science de l'apprentissage dit d'un échec.",
      items: [
        { h: "Se tester fait retenir", p: "Étude de Roediger et Karpicke (Psychological Science, 2006) : des étudiants qui se testaient sur un texte en retenaient nettement plus une semaine après que ceux qui le relisaient. Chercher la réponse grave la notion, relire donne seulement l'impression de savoir." },
        { h: "Le piège de la vitesse", p: "Enchaîner 30 leçons d'affilée donne une sensation de maîtrise, mais la mémoire consolide entre les séances. Mieux vaut 2 ou 3 niveaux par jour, puis y revenir le lendemain : c'est l'effet d'espacement, le principe de tes révisions." },
        { h: "Lire l'erreur, pas le score", p: "Après un examen raté, note les 2 ou 3 questions qui t'ont surpris et la notion derrière chacune. Un échec qui pointe une notion précise vaut plus qu'une réussite au hasard." },
        { h: "Comme un passage de grade", p: "En aïkido, on ne repasse pas un grade le jour même : on retourne au tatami. Ton examen de Python se retente demain, et les leçons ont été enrichies des notions qui manquaient." }
      ],
      note: "Infos générales, pas un avis médical." },
    { id: "kiz", label: "Kizuna", sfx: "ガチャ", icon: "絆", color: "--kiz",
      title: "Trois semaines avant Noël : la checklist Kizuna",
      teaser: "Ce qui fait vendre une pièce imprimée en décembre.",
      items: [
        { h: "La licence d'abord", p: "Sur MakerWorld, chaque modèle a sa licence : certains interdisent l'usage commercial. Avant de vendre l'impression d'un modèle qui n'est pas le tien, vérifie la licence, ou vends uniquement tes propres designs." },
        { h: "Le lot de trois", p: "En décembre, on achète pour offrir. Trois petites pièces assorties (porte-clés, marque-places, décorations) dans un même sachet se vendent plus facilement qu'une pièce seule, et tu imprimes les trois sur le même plateau." },
        { h: "Annonce le délai", p: "Écris noir sur blanc ton délai d'impression et la dernière date de commande pour Noël. Un acheteur rassuré achète plus vite, et toi tu planifies les plateaux de la P2S." },
        { h: "Idée de la semaine", p: "Une boule de sapin plate avec un kanji en relief (絆, 夢 ou 和) en deux couleurs, et une petite carte qui explique le sens du kanji. C'est l'histoire qui fait le cadeau." }
      ]},
    { id: "aiki", label: "Aïkido", sfx: "シュッ", icon: "合", color: "--aiki",
      title: "Kangeiko : s'entraîner au plus froid de l'hiver",
      teaser: "寒稽古, dix jours de tatami quand il gèle.",
      items: [
        { h: "Le mot", p: "Kan (寒) = le froid, keiko (稽古) = l'entraînement. Le kangeiko est une période spéciale d'entraînement pendant les jours les plus froids de l'hiver, à l'origine un test d'endurance et de discipline, lié aux rituels de purification comme le misogi, que Morihei Ueshiba pratiquait lui-même. (source : guillaumeerard.com, Kangeiko 2012 au Hombu Dojo)" },
        { h: "Au Hombu Dojo", p: "À l'Aikikai de Tokyo, il dure 10 jours fin janvier (du 23 janvier au 1er février en 2012, 115 participants). On vient au moins une fois par jour, et à la fin on reçoit un certificat et un tenugui imprimé au motif de l'année. L'été, son pendant s'appelle shochugeiko." },
        { h: "Au Kodokan", p: "En judo, le kangeiko existe depuis 1884 : 10 jours consécutifs en janvier, de 5 h 30 à 7 h 30 du matin, avant le travail. Le 9e jour, on fête le Kagami Biraki par un randori traditionnel. (source : IJF, Inside judo's toughest course)" },
        { h: "Ton kangeiko", p: "Pas besoin d'aller à Tokyo : choisis 10 jours en janvier et fais chaque matin 10 minutes de suburi au bokken ou au jo, puis note-les dans ton carnet d'aïkido. Le vrai test, c'est la régularité, comme pour tes voies du code." }
      ]},
    { id: "fin", label: "Finance", sfx: "チャリン", icon: "金", color: "--fin",
      title: "Inflation à 4 % : ce qu'elle fait à ton épargne",
      teaser: "Le taux réel, la seule chose qui compte.",
      items: [
        { h: "Le chiffre du moment", p: "Le Bureau fédéral du Plan prévoit 3,7 % d'inflation en 2026 et 4 % en 2027, avec un indice pivot dépassé en décembre puis en mars (source : Paris Match Belgique, Belga, 1er décembre 2026). Les salaires suivent grâce à l'index, mais l'épargne, elle, n'est pas indexée." },
        { h: "Le taux réel", p: "Taux réel ≈ taux d'intérêt moins inflation. Un compte à 1,5 % avec 4 % d'inflation, c'est environ −2,5 % par an en pouvoir d'achat. C'est comme une réconciliation : le montant affiché est juste, mais sa valeur a bougé." },
        { h: "La règle de 72", p: "Divise 72 par le taux d'inflation pour estimer en combien d'années ton argent perd la moitié de sa valeur : 72 / 4 = 18 ans. Pratique pour comparer deux taux de tête, sans calculatrice." },
        { h: "Ton geste", p: "Calcule le taux réel de ton épargne actuelle (taux net moins 4 %). Juste pour savoir où tu en es : ce que tu en fais reste ta décision." }
      ],
      note: "Infos éducatives, pas un conseil financier." },
    { id: "fun", label: "Fun fact", sfx: "ワクワク", icon: "楽", color: "--fun",
      title: "« Karaoké » veut dire « orchestre vide »",
      teaser: "Kara = vide, oke = orchestre.",
      items: [
        { h: "Karaoké", p: "空 (kara) = vide, オケ (oke) = abréviation d'orchestre. Un orchestre sans chanteur.", more: "Le musicien Daisuke Inoue a fabriqué en 1971 à Kobe une machine pour accompagner les clients des bars quand il n'était pas là. Il ne l'a jamais brevetée, et n'a donc presque rien touché sur un marché mondial." },
        { h: "Le premier « bug »", p: "En 1947, l'équipe de Grace Hopper a trouvé une vraie mite coincée dans un relais du Mark II, et l'a collée dans le journal de bord.", more: "La note dit « First actual case of bug being found » : le mot « bug » existait déjà chez les ingénieurs, l'équipe a trouvé drôle d'en avoir un vrai. La page du journal est conservée au musée Smithsonian. Grace Hopper a ensuite inspiré COBOL, le langage de beaucoup de systèmes d'assurance que l'on migre encore aujourd'hui." },
        { h: "Fender Mustang", p: "La Mustang est sortie en 1964, pensée comme une guitare d'étudiant. Elle est devenue culte dans le rock alternatif.", more: "Petit manche, prix bas : parfaite pour débuter. Dans les années 90, Kurt Cobain en joue une dans le clip de « Smells Like Teen Spirit », et la guitare d'étudiant devient une icône grunge. Même nom que ton ampli : Fender recycle ses noms cultes." },
        { h: "Shinkansen", p: "Le premier train à grande vitesse japonais a été inauguré en 1964, juste avant les JO de Tokyo.", more: "Ouverture le 1er octobre 1964 entre Tokyo et Osaka, à 210 km/h, neuf jours avant les Jeux. Son surnom à l'étranger, « bullet train », vient de son nez arrondi. Le réseau est célèbre pour ses retards moyens comptés en secondes." }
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
