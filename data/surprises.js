// Une surprise par jour, affichée à la première ouverture de la journée.
// type : ref (héros d'enfance), fact (fun fact), defi (mini-défi avec réponse cachée), bonus (cadeau en jeu)
// Claude en ajoute chaque semaine.
window.SURPRISES = [
  { type: "ref", k: "猿", title: "Le vrai modèle de Goku", text: "Son Goku s'inspire de Sun Wukong, le Roi des singes du roman chinois « La Pérégrination vers l'Ouest » (XVIe siècle). Le bâton qui s'allonge et le nuage viennent de là." },
  { type: "fact", k: "蛇", title: "Python et le serpent", text: "Python ne doit pas son nom au serpent, mais aux Monty Python. Son créateur, Guido van Rossum, lisait leurs sketches quand il a lancé le langage." },
  { type: "ref", k: "菜", title: "Des Saiyans au potager", text: "Les noms des Saiyans sont des légumes : Vegeta vient de « vegetable », Kakarot de « carrot ». Toriyama adorait les jeux de mots." },
  { type: "bonus", k: "贈", title: "Cadeau !", text: "+2 jetons de combat. Un adversaire t'attend dans l'Arène.", tokens: 2 },
  { type: "ref", k: "乳", title: "Le commando… laitier", text: "En japonais, Ginyu vient de « gyūnyū », le lait. Ses membres s'inspirent du beurre, du fromage et du yaourt." },
  { type: "defi", k: "問", title: "Mini-défi 20 secondes", text: "De tête : quelle requête SQL compte le nombre de lignes de la table clients ?", reveal: "SELECT COUNT(*) FROM clients;" },
  { type: "ref", k: "八", title: "Plus de… 8000 ?", text: "Le fameux « plus de 9000 ! » vient du doublage anglais. En version japonaise, Vegeta dit « plus de 8000 »." },
  { type: "fact", k: "表", title: "SQL s'appelait SEQUEL", text: "SQL est né chez IBM dans les années 70 sous le nom de SEQUEL. Le nom a dû changer pour une histoire de marque déposée ; certains disent encore « sequel »." },
  { type: "ref", k: "鳥", title: "Avant Dragon Ball", text: "Akira Toriyama avait déjà cartonné avec Dr. Slump (1980), et il a dessiné les personnages de la série de jeux Dragon Quest." },
  { type: "ref", k: "波", title: "Kamehameha, un roi", text: "Le nom de la célèbre attaque vient du roi Kamehameha Ier d'Hawaï. C'est l'épouse de Toriyama qui aurait trouvé le nom." },
  { type: "defi", k: "日", title: "Mini-défi japonais", text: "Comment dit-on « merci » après l'entraînement au dojo ?", reveal: "Arigatō gozaimashita (ありがとうございました)" },
  { type: "ref", k: "星", title: "Les Chevaliers du Zodiaque", text: "Saint Seiya, c'est le manga de Masami Kurumada lancé en 1986. En France et en Belgique, la série animée est devenue culte sous le nom « Les Chevaliers du Zodiaque »." },
  { type: "fact", k: "機", title: "« Robot » veut dire corvée", text: "Le mot « robot » vient du tchèque « robota », le travail forcé. Il apparaît en 1920 dans une pièce de Karel Čapek." },
  { type: "ref", k: "拳", title: "Ken le survivant", text: "Hokuto no Ken (1983) : scénario de Buronson, dessin de Tetsuo Hara. Le style ultra musclé de Hara a marqué toute une génération." },
  { type: "bonus", k: "気", title: "Montée de ki", text: "+1 jeton de combat. Profites-en pour tenter le boss quand tu le croiseras.", tokens: 1 },
  { type: "ref", k: "球", title: "Olive et Tom", text: "En VO, c'est Captain Tsubasa, de Yōichi Takahashi (1981). Olivier Atton s'appelle en réalité Tsubasa Ōzora." },
  { type: "fact", k: "合", title: "Ō-Sensei", text: "Morihei Ueshiba, le fondateur de l'aïkido, est surnommé Ō-Sensei, « le grand maître ». Morihiro Saito s'est entraîné à ses côtés à Iwama pendant plus de 20 ans." },
  { type: "ref", k: "金", title: "Pourquoi les Super Saiyans sont blonds", text: "Toriyama l'a expliqué : des cheveux clairs, c'est moins d'encre noire à mettre. Ses assistants gagnaient du temps." },
  { type: "defi", k: "蘭", title: "Mini-défi néerlandais", text: "Comment dit-on « je ne comprends pas » ?", reveal: "Ik begrijp het niet." },
  { type: "ref", k: "銃", title: "Nicky Larson", text: "En VO, c'est City Hunter, de Tsukasa Hōjō (1985). Nicky Larson s'appelle en réalité Ryō Saeba." },
  { type: "ref", k: "笛", title: "Un orchestre de méchants", text: "Piccolo, Tambourine, Cymbal… les démons de Dragon Ball portent des noms d'instruments de musique." },
  { type: "fact", k: "棋", title: "Deep Blue, 1997", text: "En 1997, l'ordinateur Deep Blue d'IBM bat Garry Kasparov, champion du monde d'échecs, sur un match complet. Un tournant pour l'IA." },
  { type: "ref", k: "服", title: "Une famille de sous-vêtements", text: "Bulma vient de « bloomers » (une culotte bouffante) et son père s'appelle Dr. Brief. Toriyama assumait le gag." },
  { type: "fact", k: "食", title: "Itadakimasu", text: "Avant de manger, les Japonais disent « itadakimasu » : « je reçois humblement ». Un merci à tout ce qui a permis le repas." },
  { type: "ref", k: "跳", title: "Le Weekly Shōnen Jump", text: "Dragon Ball a démarré en 1984 dans le Weekly Shōnen Jump, le magazine qui publiait aussi Ken le survivant, Saint Seiya et City Hunter." }
];
