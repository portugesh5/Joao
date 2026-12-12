// Contenu de l'appli. Mis à jour par Claude.
// Rien de personnel ici : le dépôt est public. Les notes perso restent sur le téléphone.
window.CONTENT = {
  updated: "2026-12-12",

  home: [
    { id: "work", label: "Travail", sfx: "ドン", icon: "仕", color: "--work",
      title: "Assurance : les agents IA passent en production",
      teaser: "Sinistres, souscription, onboarding : où ils sont déjà.",
      items: [
        { h: "Où ils travaillent", p: "Capgemini (World Cloud Report in Financial Services 2026, plus de 1 000 répondants, cité par Computer Weekly) : chez les assureurs, les agents servent d'abord au service client (70 %), à la souscription (68 %), aux sinistres (65 %) et à l'onboarding (58 %)." },
        { h: "Mais rarement à grande échelle", p: "Selon la même étude, seulement 10 % des banques et assureurs déploient des agents à grande échelle, et 48 % des banques créent des rôles pour superviser l'IA. Le goulot, ce n'est pas le modèle : c'est la donnée et le contrôle." },
        { h: "Les leaders accélèrent", p: "CIO Dive (6 novembre 2026) : Allstate dit que 97 % de ses employés sont certifiés IA et prépare son propre agent pour 2027 ; Manulife vise 1 milliard de dollars de valeur IA d'ici 2027 et a donné Copilot à plus de 30 000 personnes." },
        { h: "Pour toi", p: "Un agent qui traite un sinistre lit des données migrées : si la police, le client ou la garantie sont mal mappés, il se trompe en série. Ta phrase d'entretien : « I make insurance data reliable enough for AI agents to act on it »." }
      ]},
    { id: "psy", label: "Psycho", sfx: "ピカッ", icon: "心", color: "--psy",
      title: "Mélanger les exercices : plus dur, mais ça reste",
      teaser: "Pourquoi 30 leçons d'affilée sur un seul thème trompent ton cerveau.",
      items: [
        { h: "L'expérience", p: "Rohrer et Taylor (Instructional Science, 2007) : des étudiants s'entraînent à calculer le volume de plusieurs sortes de solides, soit par blocs (une sorte à la fois), soit mélangés. Pendant l'entraînement, les « blocs » réussissent 89 %, les « mélangés » 60 %." },
        { h: "Le renversement", p: "Une semaine plus tard, au test : 63 % pour les mélangés, 20 % pour les blocs. Les blocs se sentaient forts parce qu'ils savaient déjà quelle méthode employer. Le mélange oblige à reconnaître le type de problème, et c'est ça qu'un examen demande." },
        { h: "Ce que ça veut dire pour toi", p: "Quand tu enchaînes 30 leçons SQL d'un coup, tu réussis parce que la notion est dans ta tête depuis 2 minutes. L'examen, lui, mélange NULL, jointures, fenêtres et dates sans prévenir. L'entraînement d'examen SQL (🥋 dans l'île) mélange justement 12 pièges inédits." },
        { h: "Le geste simple", p: "Le combat sauvage de l'Archipel et le Combat du jour mélangent déjà les voies. Avant de retenter un examen, fais un entraînement mélangé à 10/12 : si ça passe à froid, c'est acquis." }
      ],
      note: "Infos générales sur l'apprentissage, pas un avis médical." },
    { id: "kiz", label: "Kizuna", sfx: "ガチャ", icon: "絆", color: "--kiz",
      title: "AMS 2 Pro : tes 4 moteurs d'alimentation sont-ils du lot ?",
      teaser: "Bambu remplace gratuitement des pièces mal graissées. Vérifie avant le rush de Noël.",
      items: [
        { h: "Le problème", p: "Bambu Lab a publié le 27 octobre 2026 un avis de service : des unités d'alimentation (feeder units) de l'AMS 2 Pro fabriquées de mai à juillet 2026 ont reçu trop peu de graisse, et leurs engrenages s'usent vite (source : BambuHub, article mis à jour le 19 novembre 2026)." },
        { h: "Comment vérifier", p: "Le numéro de série est sur le cadre de l'AMS et sur l'écran de l'imprimante. Tu le saisis dans le formulaire d'enregistrement lié depuis la FAQ du wiki Bambu : le résultat est définitif, et un numéro ne s'enregistre qu'une fois. La date d'achat ne compte pas." },
        { h: "Ce que Bambu envoie", p: "Si ton AMS est concerné : les 4 unités remplacées, pièces et port payés, plus un code de réduction de 20 $ et 3 mois de garantie sur les nouvelles pièces. Envoi par lots en 3 à 5 semaines, sans date limite, et tu gardes les anciennes (source : Makers101, mis à jour le 2 décembre 2026)." },
        { h: "Pour Kizuna", p: "Bambu n'a pas confirmé si les AMS livrés avec un P2S Combo sont dans le lot : ça prend 2 minutes de vérifier. Si c'est le cas, demande le remplacement maintenant : livré en janvier, tu changes les pièces après tes commandes de Noël, pas au milieu." }
      ],
      note: "Sources : bambuhub.net/articles/ams-2-pro-feeder-replacement et makers101.com." },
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
      title: "Nintendo vendait des cartes à jouer en 1889",
      teaser: "Trois géants japonais et l'histoire de leur nom.",
      items: [
        { h: "Nintendo, 1889", p: "Avant Mario, Nintendo fabriquait des hanafuda, des cartes à jouer japonaises, à Kyoto.", more: "Fusajiro Yamauchi lance la fabrication en 1889. En 1902, l'entreprise fait les premières cartes occidentales du Japon, en 1959 des cartes Disney, et ne prend son nom actuel qu'en 1963. Les premières consoles de salon arrivent en 1977, la Famicom en 1983. Source : nintendo.co.jp, Company History." },
        { h: "Toyoda devient Toyota", p: "En 1936, la marque perd son « d » pour un « t ». Raison : le son et le nombre de traits.", more: "Après un concours public de logo en 1936, Toyoda devient Toyota : le « ta » sonne plus net que le « da », et トヨタ s'écrit en exactement 8 traits, un nombre associé à la prospérité au Japon. La famille fondatrice, elle, s'appelle toujours Toyoda. Source : global.toyota, l'histoire de l'emblème." },
        { h: "Sony = son + fiston", p: "Le nom mélange le latin « sonus » (le son) et « sonny », l'argot américain des années 50 pour un gamin.", more: "L'entreprise de Masaru Ibuka et Akio Morita s'appelait Tokyo Tsushin Kogyo : trop long pour l'export. Le nom Sony apparaît en 1955 sur la radio à transistors TR-55, puis devient le nom de la société en 1958. Source : Wikipédia, Sony." },
        { h: "Pour toi", p: "Un nom court et prononçable partout vaut de l'or. Kizuna_3D l'a déjà : garde-le identique partout.", more: "Sony a changé de nom pour vendre à l'étranger, Toyota pour un son plus net. Pour ta marque : le même nom, le même logo et la même photo de profil sur MakerWorld, Instagram et Vinted. C'est aussi une règle de qualité des données : une seule clé pour une même entité, sinon les doublons arrivent." }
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
