// Voie de Claude : Claude et Claude Code au travail. 3 grades (comprendre, compléter, construire), 10 niveaux de 3 leçons, un examen par grade.
// GÉNÉRÉ par tools/cursus_claude.py (faits vérifiés sur la doc officielle, configs testées par simulateur, exercices exécutés). Modifier le script, pas ce fichier.
window.CURSUS = window.CURSUS || {};
window.CURSUS.claude = {
 "name": "Voie de Claude",
 "kanji": "匠",
 "color": "--accent",
 "stat": "ia",
 "diploma": "免許皆伝",
 "grades": [
  {
   "n": 1,
   "key": "vcl1",
   "name": "Débutant",
   "verb": "Comprendre",
   "kanji": "初",
   "color": "--accent",
   "levels": [
    "Claude au quotidien",
    "Brancher Claude au monde",
    "Skills, styles et contexte",
    "Structurer un prompt",
    "Réfléchir, puis coder",
    "La mémoire du projet",
    "Plan et permissions",
    "Sous-agents, skills, hooks",
    "MCP, git et méthode",
    "Sécurité"
   ],
   "intro": "Claude au quotidien, l'art du prompt, puis Claude Code : CLAUDE.md, permissions, sous-agents, skills, hooks, MCP et sécurité. 10 niveaux, une notion par leçon, chaque fait vérifié sur la doc officielle. À la fin : 12 questions jamais vues, 10 bonnes réponses pour obtenir le grade.",
   "lessons": [
    {
     "id": "vkr01a",
     "lv": 1,
     "title": "Les projets",
     "quiz": true,
     "base": "Un projet est un espace de travail avec son propre historique de chats, une base de connaissances (tes documents) et des instructions. Claude s'appuie sur ces connaissances dans chaque chat du projet.",
     "q": "Tu démarres un chantier de migration et tu veux que Claude connaisse ton mapping et ton glossaire dans tous les chats du chantier. Que fais-tu ?",
     "options": [
      "Un projet avec le mapping et le glossaire dans ses connaissances",
      "Tu recolles le mapping au début de chaque chat",
      "Tu actives la recherche web"
     ],
     "answer": 0,
     "explain": "Les connaissances d'un projet servent de contexte à tous ses chats : c'est ton dossier de chantier. La recherche web ne connaît pas ton mapping interne."
    },
    {
     "id": "vkr01b",
     "lv": 1,
     "title": "Les artifacts",
     "quiz": true,
     "base": "Un artifact est un contenu que Claude fabrique pour toi et que tu mettrais devant quelqu'un : document, code, page web, tableau de bord, petit outil. Il s'ouvre dans sa propre fenêtre à côté de la conversation et reste privé tant que tu ne le partages pas.",
     "q": "Tu demandes un petit tableau de bord de qualité des données à montrer à ton équipe. Sous quelle forme Claude le livre-t-il ?",
     "options": [
      "Un artifact, ouvert à côté de la conversation",
      "Un long message de texte dans le chat",
      "Un e-mail envoyé directement à l'équipe"
     ],
     "answer": 0,
     "explain": "L'artifact est fait pour être retravaillé et partagé. Il démarre privé : c'est toi qui décides de le partager."
    },
    {
     "id": "vkr01c",
     "lv": 1,
     "title": "Créer des fichiers",
     "quiz": true,
     "base": "Avec l'exécution de code activée dans les réglages, Claude travaille dans un environnement isolé et peut créer des fichiers Excel, Word, PowerPoint et PDF, ou analyser un CSV que tu lui donnes.",
     "q": "Quel risque la documentation signale-t-elle avec cette fonction ?",
     "options": [
      "Des instructions cachées dans un fichier ou un site peuvent pousser Claude à envoyer des données",
      "Claude efface le fichier original après l'avoir lu",
      "Les fichiers créés sont publics sur internet"
     ],
     "answer": 0,
     "explain": "Anthropic conseille de surveiller Claude et de l'arrêter s'il accède à des données de façon inattendue. En assurance ou en banque, ne lui donne que des fichiers anonymisés ou autorisés (RGPD)."
    },
    {
     "id": "vkr02a",
     "lv": 2,
     "title": "Les connecteurs",
     "quiz": true,
     "base": "Les connecteurs donnent à Claude l'accès à tes applications (Drive, Slack, outil de tickets...) pour y lire des données ou agir. Les connecteurs personnalisés passent par MCP, le Model Context Protocol.",
     "q": "Quel est le bon réflexe avant d'ajouter un connecteur ?",
     "options": [
      "Ne connecter que des services de confiance dont tu as besoin, et lire les accès demandés",
      "Tout connecter d'un coup pour que Claude ait le maximum de contexte",
      "Connecter d'abord, vérifier les droits plus tard"
     ],
     "answer": 0,
     "explain": "C'est la consigne de la doc, et le principe du moindre privilège, le même que pour un compte de service sur une base de production."
    },
    {
     "id": "vkr02b",
     "lv": 2,
     "title": "La recherche web",
     "quiz": true,
     "base": "La recherche web donne à Claude des informations en temps réel. Chaque réponse cite ses sources pour que tu puisses vérifier.",
     "q": "Claude te résume une nouvelle obligation de l'AI Act grâce à la recherche web. Que fais-tu avant de l'écrire dans un livrable ?",
     "options": [
      "J'ouvre les sources citées et je vérifie",
      "Rien : la recherche web garantit l'exactitude",
      "Je repose la question pour voir si la réponse change"
     ],
     "answer": 0,
     "explain": "Les citations sont là pour être lues. Un BA qui cite une source vérifiée vaut plus qu'un BA qui recopie un résumé."
    },
    {
     "id": "vkr02c",
     "lv": 2,
     "title": "La mémoire",
     "quiz": true,
     "base": "Claude peut retenir des sujets d'un chat à l'autre, et chaque projet a sa propre mémoire. Un chat incognito n'est enregistré ni dans la mémoire ni dans l'historique.",
     "q": "Tu veux poser une question ponctuelle que Claude ne doit pas retenir. Quelle option ?",
     "options": [
      "Un chat incognito",
      "Un nouveau projet",
      "Le style Concise"
     ],
     "answer": 0,
     "explain": "Incognito : rien en mémoire, rien dans l'historique. Un projet, lui, garde sa propre mémoire."
    },
    {
     "id": "vkr03a",
     "lv": 3,
     "title": "Les skills",
     "quiz": true,
     "base": "Un skill est un dossier d'instructions, de scripts et de ressources que Claude charge seulement quand la tâche s'y prête. Au départ, seuls son nom et sa description occupent le contexte.",
     "q": "Pourquoi la description d'un skill est-elle si importante ?",
     "options": [
      "C'est grâce à elle que Claude décide quand charger le skill",
      "Elle devient le titre des fichiers créés",
      "Elle sert de mot de passe pour activer le skill"
     ],
     "answer": 0,
     "explain": "Chargement progressif : la description est toujours visible, le reste n'arrive qu'au besoin. Une description floue, c'est un skill jamais utilisé."
    },
    {
     "id": "vkr03b",
     "lv": 3,
     "title": "Les styles",
     "quiz": true,
     "base": "Les styles changent la façon dont Claude communique : plus concis, plus formel, plus explicatif. Tu peux aussi créer un style à partir d'un exemple de ton écriture.",
     "q": "Tu veux que Claude rédige tes comptes rendus avec ton ton à toi. Que fais-tu ?",
     "options": [
      "Je crée un style personnalisé à partir d'un de mes comptes rendus",
      "Je choisis le style Formal et c'est tout",
      "Je branche mes comptes rendus via un connecteur"
     ],
     "answer": 0,
     "explain": "Claude analyse ton exemple et en tire un style qui te ressemble. Tu gardes la main sur le fond."
    },
    {
     "id": "vkr03c",
     "lv": 3,
     "title": "Le test du collègue",
     "quiz": true,
     "base": "Vois Claude comme un collègue brillant mais nouveau, qui ne connaît pas tes habitudes. Donne le contexte et la raison de tes consignes : plus tu es précis, meilleur est le résultat.",
     "q": "Lequel de ces prompts est le meilleur ?",
     "options": [
      "Compte les contrats actifs (statut = 'A') par produit dans la table contrats, du plus grand au plus petit : c'est pour le contrôle de volumes de la migration",
      "Fais-moi une requête sur les contrats",
      "Tu es un expert SQL. Requête contrats. Vite."
     ],
     "answer": 0,
     "explain": "Le test de la doc : montre ton prompt à un collègue sans contexte. S'il est perdu, Claude le sera aussi. La raison (contrôle de volumes) l'aide à viser juste."
    },
    {
     "id": "vkr04a",
     "lv": 4,
     "title": "Des exemples",
     "quiz": true,
     "base": "Quelques exemples bien choisis guident le format et le ton. La doc conseille 3 à 5 exemples variés, entourés de balises <example> (et <examples> autour).",
     "q": "Pourquoi entourer tes exemples de balises <example> ?",
     "options": [
      "Pour que Claude les distingue des instructions",
      "Parce que sans balise Claude ignore les exemples",
      "Pour que Claude les recopie mot pour mot"
     ],
     "answer": 0,
     "explain": "Les balises séparent ce qui est exemple de ce qui est consigne. Varie-les pour qu'il ne copie pas un détail par accident."
    },
    {
     "id": "vkr04b",
     "lv": 4,
     "title": "Dire quoi faire",
     "quiz": true,
     "base": "Pour contrôler le format, dis à Claude ce qu'il doit faire plutôt que ce qu'il ne doit pas faire.",
     "q": "Tu veux un tableau et pas de longues phrases. Quelle consigne suit ce conseil ?",
     "options": [
      "Réponds avec un tableau à 3 colonnes : colonne source, colonne cible, règle de transformation",
      "Ne fais pas de longues phrases",
      "SURTOUT PAS DE TEXTE"
     ],
     "answer": 0,
     "explain": "Une consigne positive et précise donne un format fiable. C'est aussi plus facile à relire pour toi."
    },
    {
     "id": "vkr04c",
     "lv": 4,
     "title": "Les balises XML",
     "quiz": true,
     "base": "Des balises comme <context>, <data> ou <instructions> découpent un prompt qui mélange consignes, contexte et données. Choisis des noms clairs et garde-les d'un prompt à l'autre.",
     "code": "<context>Migration des polices auto vers le nouveau système.</context>\n<data>\ncolonnes source : POL_NUM, POL_DT_EFF, POL_PRIME\n</data>\n<instructions>Propose un nom cible en snake_case pour chaque colonne.</instructions>",
     "q": "Qu'apportent ces balises ?",
     "options": [
      "Claude sait sans ambiguïté ce qui est contexte, donnée ou consigne",
      "Elles rendent le prompt exécutable comme du code",
      "Elles obligent Claude à répondre en XML"
     ],
     "answer": 0,
     "explain": "C'est le pont avec ton métier : séparer la donnée de la règle, comme dans une spec de mapping propre."
    },
    {
     "id": "vkr05a",
     "lv": 5,
     "title": "Laisser réfléchir",
     "quiz": true,
     "base": "Sur un problème difficile, laisse Claude réfléchir avant de répondre, et demande la réponse finale dans des balises <answer> pour la récupérer facilement. Une consigne générale comme « réfléchis bien » marche souvent mieux qu'un plan détaillé imposé.",
     "q": "Tu veux une analyse d'écarts fiable et une réponse facile à extraire. Quel prompt ?",
     "options": [
      "Réfléchis bien au problème, puis donne la requête finale dans des balises <answer>",
      "Réponds uniquement par la requête, sans réfléchir",
      "Suis exactement ces 25 étapes que j'ai écrites"
     ],
     "answer": 0,
     "explain": "La doc : une consigne générale donne souvent un meilleur raisonnement qu'un plan prescrit, et <answer> sépare le résultat du raisonnement."
    },
    {
     "id": "vkr05b",
     "lv": 5,
     "title": "C'est quoi, Claude Code ?",
     "quiz": true,
     "base": "Claude Code est un outil de code agentique : il lit ta base de code, modifie des fichiers, lance des commandes et se branche à tes outils. Il tourne dans le terminal, dans VS Code et JetBrains, dans l'appli de bureau et dans le navigateur.",
     "q": "Quelle est la grande différence avec un chat classique ?",
     "options": [
      "Il agit dans ton projet : il lit les fichiers, les modifie et exécute des commandes",
      "Il ne fait que répondre en texte, comme le chat",
      "Il ne comprend que le Python"
     ],
     "answer": 0,
     "explain": "C'est un collègue qui touche au code. D'où l'importance des permissions et de la relecture, qu'on verra plus loin."
    },
    {
     "id": "vkr05c",
     "lv": 5,
     "title": "Installer et lancer",
     "quiz": true,
     "base": "On l'installe avec la commande officielle, puis on lance claude depuis le dossier du projet. Au premier lancement, il demande de se connecter.",
     "code": "curl -fsSL https://claude.ai/install.sh | bash\ncd ~/projets/migration-crm\nclaude",
     "q": "Pourquoi faire cd dans le dossier du projet avant de taper claude ?",
     "options": [
      "Claude Code travaille dans le dossier où tu le lances",
      "Sinon l'installation échoue",
      "Pour que Claude ait accès à internet"
     ],
     "answer": 0,
     "explain": "Le dossier de lancement est son dossier de travail : c'est là qu'il lit le code, le CLAUDE.md et les réglages du projet."
    },
    {
     "id": "vkr06a",
     "lv": 6,
     "title": "CLAUDE.md",
     "quiz": true,
     "base": "CLAUDE.md contient des instructions que Claude Code charge au début de chaque session : commandes de test, conventions, pièges. Le fichier du projet (./CLAUDE.md ou .claude/CLAUDE.md) se partage via git ; tes notes perso vont dans CLAUDE.local.md, gardé hors de git.",
     "q": "Qu'est-ce qui a le plus sa place dans le CLAUDE.md d'un projet de migration ?",
     "options": [
      "La commande exacte pour lancer les tests de réconciliation",
      "Le mot de passe de la base de recette",
      "Le compte rendu de toutes les réunions"
     ],
     "answer": 0,
     "explain": "La doc : y mettre ce que Claude ne peut pas deviner en lisant le code, comme les commandes pour vérifier son travail. Un mot de passe n'a rien à faire dans un fichier commité."
    },
    {
     "id": "vkr06b",
     "lv": 6,
     "title": "/init",
     "quiz": true,
     "base": "/init analyse ta base de code et génère un premier CLAUDE.md (commandes, tests, conventions). Si le fichier existe déjà, il propose des améliorations au lieu de l'écraser.",
     "q": "Tu lances /init sur un projet qui a déjà un CLAUDE.md. Que se passe-t-il ?",
     "options": [
      "Claude propose des améliorations sans écraser le fichier",
      "Le fichier est remplacé par une version neuve",
      "/init refuse de démarrer"
     ],
     "answer": 0,
     "explain": "Tu complètes ensuite avec ce que Claude ne découvrirait pas seul : règles métier, pièges du système source."
    },
    {
     "id": "vkr06c",
     "lv": 6,
     "title": "Les commandes /",
     "quiz": true,
     "base": "Les commandes qui commencent par / pilotent la session. /clear démarre une conversation vide ; /compact résume la conversation pour libérer de la place.",
     "q": "Tu passes d'un bug d'import CSV à une tâche sans aucun rapport. Le bon réflexe ?",
     "options": [
      "/clear, puis un prompt neuf",
      "Continuer dans la même conversation",
      "/compact pour garder les deux sujets"
     ],
     "answer": 0,
     "explain": "La doc recommande /clear entre deux tâches sans lien : la nouvelle tâche ne traîne pas l'historique de l'ancienne."
    },
    {
     "id": "vkr07a",
     "lv": 7,
     "title": "Le mode plan",
     "quiz": true,
     "base": "En mode plan, Claude lit les fichiers et lance des commandes en lecture seule pour explorer, mais ne modifie pas tes fichiers sources. On y entre avec /plan ou en changeant de mode avec Shift+Tab.",
     "q": "Quand l'utiliser ?",
     "options": [
      "Avant un gros changement, pour valider l'approche avant toute modification",
      "Pour corriger plus vite une faute de frappe",
      "Pour que Claude pousse sur git sans demander"
     ],
     "answer": 0,
     "explain": "Explorer, planifier, puis coder : comme une analyse d'impact avant une migration."
    },
    {
     "id": "vkr07b",
     "lv": 7,
     "title": "allow, ask, deny",
     "quiz": true,
     "base": "Les règles de permission se rangent dans trois listes : allow (sans demander), ask (toujours demander), deny (interdit). Elles sont évaluées dans l'ordre deny, puis ask, puis allow : la première qui correspond décide, même si une règle allow est plus précise.",
     "code": "{\n  \"permissions\": {\n    \"allow\": [\"Bash(aws s3 ls)\"],\n    \"deny\": [\"Bash(aws *)\"]\n  }\n}",
     "q": "Claude veut lancer aws s3 ls. Résultat ?",
     "options": [
      "Refusé : la règle deny passe avant",
      "Autorisé : la règle allow est plus précise",
      "Claude te demande"
     ],
     "answer": 0,
     "explain": "Une règle allow ne peut pas creuser une exception dans une règle deny. Pour un accès fin, écris un deny plus étroit."
    },
    {
     "id": "vkr07c",
     "lv": 7,
     "title": "Quel fichier de réglages ?",
     "quiz": true,
     "base": "~/.claude/settings.json vaut pour tous tes projets. .claude/settings.json se commite et s'applique à toute l'équipe. .claude/settings.local.json est ton réglage perso pour ce projet, gardé hors de git.",
     "q": "Tu veux interdire la lecture du dossier secrets/ pour toute l'équipe du projet. Quel fichier ?",
     "options": [
      ".claude/settings.json",
      ".claude/settings.local.json",
      "~/.claude/settings.json"
     ],
     "answer": 0,
     "explain": "Le fichier partagé du projet est commité : chaque collègue reçoit la règle. Les règles deny y valent tout de suite."
    },
    {
     "id": "vkr08a",
     "lv": 8,
     "title": "Les sous-agents",
     "quiz": true,
     "base": "Un sous-agent travaille dans sa propre fenêtre de contexte, avec son prompt système et ses outils. On le décrit dans un fichier Markdown avec un en-tête YAML (name et description obligatoires), dans .claude/agents/. Claude Code en fournit déjà, comme Explore qui cherche dans le code sans le modifier.",
     "q": "Pourquoi confier une grosse recherche dans le code à un sous-agent ?",
     "options": [
      "Elle se fait dans son propre contexte et ta conversation principale reste légère",
      "Parce qu'un sous-agent ne consomme rien",
      "Parce que seul un sous-agent peut lire des fichiers"
     ],
     "answer": 0,
     "explain": "Il revient avec un résumé, pas avec les 200 fichiers lus. La doc précise que ses requêtes comptent quand même dans ton usage."
    },
    {
     "id": "vkr08b",
     "lv": 8,
     "title": "Un skill dans Claude Code",
     "quiz": true,
     "base": "Un skill de projet vit dans .claude/skills/<nom>/SKILL.md : un en-tête YAML entre deux lignes --- (avec surtout une description), puis les instructions. Tu le lances avec /<nom>, ou Claude le charge quand ta demande correspond à la description.",
     "q": "Tu as créé .claude/skills/controle-volumes/SKILL.md. Comment le lances-tu toi-même ?",
     "options": [
      "/controle-volumes",
      "claude skill controle-volumes",
      "@controle-volumes"
     ],
     "answer": 0,
     "explain": "Sans champ name, le nom vient du dossier. Une procédure d'équipe (contrôle de volumes, revue de mapping) devient un geste."
    },
    {
     "id": "vkr08c",
     "lv": 8,
     "title": "Les hooks",
     "quiz": true,
     "base": "Un hook lance ta commande à un moment précis : avant un outil (PreToolUse), après (PostToolUse), quand Claude veut s'arrêter (Stop)... C'est Claude Code qui l'exécute, pas le modèle : ça arrive à chaque fois.",
     "code": "{\n  \"hooks\": {\n    \"PostToolUse\": [\n      {\n        \"matcher\": \"Edit|Write\",\n        \"hooks\": [{ \"type\": \"command\", \"command\": \"npx prettier --write ...\" }]\n      }\n    ]\n  }\n}",
     "q": "Tu veux que le formateur tourne après CHAQUE modification de fichier, sans exception. Quel outil ?",
     "options": [
      "Un hook PostToolUse sur Edit|Write",
      "Une ligne dans CLAUDE.md",
      "Un skill"
     ],
     "answer": 0,
     "explain": "La doc distingue ce que Claude décide (prompt, CLAUDE.md, skills) de ce que Claude Code impose (hooks, règles deny)."
    },
    {
     "id": "vkr09a",
     "lv": 9,
     "title": "MCP",
     "quiz": true,
     "base": "MCP (Model Context Protocol) est un standard ouvert pour brancher l'IA sur des sources de données et des outils. On ajoute un serveur avec claude mcp add ; en portée projet, il est écrit dans .mcp.json et partagé avec l'équipe.",
     "q": "Tu veux que toute l'équipe ait le même serveur MCP de catalogue de données. Où le déclarer ?",
     "options": [
      "Dans .mcp.json à la racine du projet (portée project)",
      "Dans ton ~/.claude.json (portée local)",
      "Dans CLAUDE.md"
     ],
     "answer": 0,
     "explain": "La portée local, par défaut, reste chez toi. Claude Code demande une approbation avant d'utiliser un serveur venu d'un .mcp.json : sécurité oblige."
    },
    {
     "id": "vkr09b",
     "lv": 9,
     "title": "Git et revue",
     "quiz": true,
     "base": "Claude Code travaille directement avec git : il prépare les commits, écrit les messages, crée les branches. /diff montre les changements, /review relit le diff.",
     "q": "Claude a fini une modification. Que fais-tu avant de commiter ?",
     "options": [
      "Je relis le diff (/diff) et je lance une revue",
      "Je commite directement : il a dit que c'était fini",
      "Je supprime la branche pour repartir proprement"
     ],
     "answer": 0,
     "explain": "Tu restes responsable du code livré. Relire le diff, c'est comme relire un mapping avant une mise en production."
    },
    {
     "id": "vkr09c",
     "lv": 9,
     "title": "Donne-lui un test",
     "quiz": true,
     "base": "Claude s'arrête quand le travail a l'air fini. S'il a un test à lancer, il sait si c'est VRAIMENT fini : donne-lui des tâches précises et un moyen de vérifier, puis demande la preuve (la commande et sa sortie).",
     "q": "Quel prompt suit cette méthode ?",
     "options": [
      "Corrige le calcul de prime dans transfo.py, lance tests/test_reco.py et continue jusqu'à ce qu'il passe",
      "Améliore tout le projet",
      "Corrige le bug, je te fais confiance"
     ],
     "answer": 0,
     "explain": "Petite tâche, critère de fin clair, preuve. En data, ton test de réconciliation est la meilleure définition de « fini »."
    },
    {
     "id": "vkr10a",
     "lv": 10,
     "title": "Un guide, pas une loi",
     "quiz": true,
     "base": "Claude traite CLAUDE.md comme du contexte, pas comme une configuration imposée. Ce qui doit arriver à chaque fois va dans un hook, une règle deny ou un réglage géré : les règles deny tiennent dans tous les modes.",
     "q": "Tu ne veux JAMAIS que Claude lise le fichier .env. Où est la protection la plus sûre ?",
     "options": [
      "Une règle deny Read(./.env) dans .claude/settings.json",
      "Une ligne « Ne lis jamais .env » dans CLAUDE.md",
      "La même ligne en MAJUSCULES dans CLAUDE.md"
     ],
     "answer": 0,
     "explain": "Les permissions sont appliquées par Claude Code, pas par le modèle. Mettre IMPORTANT en majuscules ne transforme pas un conseil en règle."
    },
    {
     "id": "vkr10b",
     "lv": 10,
     "title": "Pas de secret dans les fichiers",
     "quiz": true,
     "base": "Un .mcp.json se commite : n'y écris jamais un jeton en clair. La doc permet ${VAR} ou ${VAR:-défaut} pour lire une variable d'environnement.",
     "q": "Quelle ligne d'en-tête est la bonne dans un .mcp.json partagé ?",
     "options": [
      "\"Authorization\": \"Bearer ${DWH_TOKEN}\"",
      "\"Authorization\": \"Bearer sk-live-8f2a9c\"",
      "\"Authorization\": \"Bearer DWH_TOKEN\""
     ],
     "answer": 0,
     "explain": "Le jeton reste dans ton environnement, le fichier commité n'a que le nom de la variable. Même logique que pour un mot de passe de base dans un script de migration."
    },
    {
     "id": "vkr10c",
     "lv": 10,
     "title": "Le moins de droits possible",
     "quiz": true,
     "base": "Le mode bypassPermissions saute les demandes d'autorisation : la doc le réserve aux environnements isolés (conteneur, VM). Ailleurs, autorise seulement les commandes précises dont Claude a besoin.",
     "q": "Quelle configuration respecte le moindre privilège ?",
     "options": [
      "\"allow\": [\"Bash(npm run test *)\"]",
      "\"allow\": [\"Bash\"]",
      "\"defaultMode\": \"bypassPermissions\" sur ton poste de travail"
     ],
     "answer": 0,
     "explain": "Bash tout court autorise toutes les commandes. Une règle étroite suffit pour lancer les tests. C'est le même principe que les droits d'un compte de migration."
    }
   ],
   "exam": {
    "kind": "quiz",
    "items": [
     {
      "q": "Hier tu as travaillé avec Claude Code dans ce dossier. Quelle commande reprend la conversation la plus récente ?",
      "options": [
       "claude -c",
       "claude -p",
       "claude /init"
      ],
      "answer": 0
     },
     {
      "q": "Tu veux des consignes perso pour ce projet (ton URL de bac à sable) sans les commiter. Quel fichier ?",
      "options": [
       "CLAUDE.local.md, hors de git",
       "CLAUDE.md à la racine",
       ".mcp.json"
      ],
      "answer": 0
     },
     {
      "code": "{\n  \"permissions\": {\n    \"allow\": [\"Bash(npm run *)\"],\n    \"ask\": [\"Bash(npm run deploy *)\"]\n  }\n}",
      "q": "Claude veut lancer npm run deploy prod. Résultat ?",
      "options": [
       "Il te demande",
       "Il le lance sans demander",
       "C'est interdit"
      ],
      "answer": 0
     },
     {
      "code": "{\n  \"permissions\": {\n    \"allow\": [\"Bash(git log *)\"]\n  }\n}",
      "q": "Laquelle de ces commandes passe sans demander grâce à cette règle ?",
      "options": [
       "git log --oneline",
       "git push origin main",
       "git commit -m 'fix'"
      ],
      "answer": 0
     },
     {
      "q": "Où est écrit un serveur MCP ajouté avec --scope project ?",
      "options": [
       ".mcp.json à la racine du projet",
       "~/.claude.json",
       "CLAUDE.md"
      ],
      "answer": 0
     },
     {
      "q": "À quoi sert le sous-agent intégré Explore ?",
      "options": [
       "Chercher et analyser dans le code, sans modifier de fichier",
       "Déployer en production",
       "Écrire les messages de commit"
      ],
      "answer": 0
     },
     {
      "q": "Un hook Stop lance les tests et sort avec le code 2 s'ils échouent. Effet ?",
      "options": [
       "Claude ne peut pas terminer : il reçoit l'erreur et continue à corriger",
       "Claude s'arrête immédiatement",
       "Les tests sont ignorés"
      ],
      "answer": 0
     },
     {
      "q": "Tu ne veux pas de puces dans ton résumé. Quelle consigne suit la doc ?",
      "options": [
       "Rédige le résumé en paragraphes de prose fluides",
       "N'utilise surtout pas de puces",
       "PAS DE PUCES !!!"
      ],
      "answer": 0
     },
     {
      "q": "Dans un projet, quelle mémoire Claude utilise-t-il ?",
      "options": [
       "Celle du projet, plus ta mémoire hors projets",
       "Celle de tous tes projets mélangés",
       "Aucune, jamais"
      ],
      "answer": 0
     },
     {
      "q": "Pour quel cadre la doc réserve-t-elle le mode bypassPermissions ?",
      "options": [
       "Un environnement isolé, comme un conteneur ou une VM",
       "Ton poste de travail habituel",
       "Les projets en production"
      ],
      "answer": 0
     },
     {
      "q": "Combien d'exemples la doc conseille-t-elle de mettre dans un prompt pour guider le format ?",
      "options": [
       "3 à 5 exemples variés",
       "Un seul, toujours le même",
       "Au moins 50"
      ],
      "answer": 0
     },
     {
      "q": "Quelle règle met un CLAUDE.md dans de bonnes conditions ?",
      "options": [
       "Court, avec ce que Claude ne peut pas deviner en lisant le code",
       "Le plus long possible, avec tout le wiki de l'équipe",
       "Uniquement des consignes en MAJUSCULES"
      ],
      "answer": 0
     }
    ],
    "pass": 10
   }
  },
  {
   "n": 2,
   "key": "vcl2",
   "name": "Intermédiaire",
   "verb": "Compléter la config",
   "kanji": "中",
   "color": "--ai",
   "levels": [
    "settings.json, la base",
    "Règles Bash",
    "Règles de fichiers",
    "Ordre et portée",
    "Web, MCP et sous-agents",
    ".mcp.json",
    "claude mcp add",
    "SKILL.md",
    "Sous-agents",
    "Hooks"
   ],
   "intro": "De vrais fichiers de configuration avec un trou ___ : settings.json, .mcp.json, SKILL.md, sous-agents, hooks, commandes CLI. Une seule option donne le comportement attendu : chaque option est testée contre les règles de la doc. Examen final : 12 trous inédits, 10 bonnes réponses pour passer.",
   "lessons": [
    {
     "id": "vkc01a",
     "lv": 1,
     "title": "La clé permissions",
     "quiz": true,
     "base": "Les règles se rangent sous la clé permissions d'un settings.json, dans des listes allow, ask et deny.",
     "code": "{\n  \"___\": {\n    \"allow\": [\"Bash(npm run lint)\"]\n  }\n}",
     "want": "Claude lance npm run lint sans te demander.",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "permissions",
      "allow",
      "rules"
     ],
     "answer": 0,
     "explain": "Sans la clé permissions, Claude Code ne trouve pas tes règles. Doc : « Each entry under permissions is a rule »."
    },
    {
     "id": "vkc01b",
     "lv": 1,
     "title": "Une liste de règles",
     "quiz": true,
     "base": "allow, ask et deny attendent une LISTE de règles entre crochets, même s'il n'y en a qu'une.",
     "code": "{\n  \"permissions\": {\n    \"deny\": ___\n  }\n}",
     "want": "Claude ne peut pas lire le fichier .env.",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "[\"Read(./.env)\"]",
      "\"Read(./.env)\"",
      "{\"Read(./.env)\"}"
     ],
     "answer": 0,
     "explain": "Un texte seul n'est pas une liste, et des accolades sans clé ne sont pas du JSON valide."
    },
    {
     "id": "vkc01c",
     "lv": 1,
     "title": "JSON strict",
     "quiz": true,
     "base": "Un settings.json est du JSON strict : un commentaire // ou une virgule en trop est une erreur de syntaxe.",
     "code": "{\n  \"permissions\": {\n    \"allow\": [\"Bash(npm run test *)\"___\n  }\n}",
     "want": "Un fichier valide : npm run test passe sans demander.",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "]",
      "],",
      "] // tests"
     ],
     "answer": 0,
     "explain": "La doc le dit : « a // comment or a trailing comma is a syntax error ». Claude Code signale alors une Settings Error au démarrage."
    },
    {
     "id": "vkc02a",
     "lv": 2,
     "title": "Une famille de commandes",
     "quiz": true,
     "base": "Dans une règle Bash, * remplace n'importe quel texte. Une règle sans * ne vise qu'une commande exacte.",
     "code": "{\n  \"permissions\": {\n    \"allow\": [\"Bash(npm run ___)\"]\n  }\n}",
     "want": "npm run build et npm run test passent sans demander, npm install demande toujours.",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "*",
      "build",
      "install *"
     ],
     "answer": 0,
     "explain": "Bash(npm run *) couvre tous les scripts npm. Bash(npm run build) ne vise que cette commande exacte."
    },
    {
     "id": "vkc02b",
     "lv": 2,
     "title": "L'espace avant *",
     "quiz": true,
     "base": "L'espace avant un * final fait partie de la règle. Bash(ls *) couvre ls et ls -la, mais pas lsof.",
     "code": "{\n  \"permissions\": {\n    \"allow\": [\"Bash(ls___)\"]\n  }\n}",
     "want": "ls et ls -la passent, mais pas lsof.",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      " *",
      "*",
      " "
     ],
     "answer": 0,
     "explain": "Doc : Bash(ls*) sans espace couvre aussi lsof. Un détail qui change ce que Claude peut lancer."
    },
    {
     "id": "vkc02c",
     "lv": 2,
     "title": "Bloquer git push",
     "quiz": true,
     "base": "Mets le * APRÈS la sous-commande : Bash(git push *) vise git push, Bash(git *) vise toutes les commandes git.",
     "code": "{\n  \"permissions\": {\n    \"deny\": [\"Bash(___)\"]\n  }\n}",
     "want": "git push origin main est interdit, git status reste possible.",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "git push *",
      "git *",
      "push"
     ],
     "answer": 0,
     "explain": "Ce qui précède le premier * limite la règle. Bash(git *) bloquerait aussi git status et git diff."
    },
    {
     "id": "vkc03a",
     "lv": 3,
     "title": "Protéger .env",
     "quiz": true,
     "base": "Pour empêcher Claude de lire un fichier, on écrit une règle deny Read sur son chemin.",
     "code": "{\n  \"permissions\": {\n    \"deny\": [\"___(./.env)\"]\n  }\n}",
     "want": "Claude ne peut pas lire .env.",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "Read",
      "Edit",
      "Bash"
     ],
     "answer": 0,
     "explain": "Read(./.env) bloque la lecture. Edit ne bloquerait que la modification. C'est l'exemple « Exclude sensitive files » de la doc."
    },
    {
     "id": "vkc03b",
     "lv": 3,
     "title": "Tout un dossier",
     "quiz": true,
     "base": "Les chemins suivent la syntaxe gitignore : ** couvre tout, à n'importe quelle profondeur.",
     "code": "{\n  \"permissions\": {\n    \"deny\": [\"Read(./secrets/___)\"]\n  }\n}",
     "want": "Tout le dossier secrets, sous-dossiers compris, est illisible.",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "**",
      "",
      "*.txt"
     ],
     "answer": 0,
     "explain": "Read(./secrets/**) est l'exemple de la doc. *.txt laisserait passer secrets/prod/cle.pem."
    },
    {
     "id": "vkc03c",
     "lv": 3,
     "title": "Un chemin absolu",
     "quiz": true,
     "base": "// = chemin absolu depuis la racine du disque. Un seul / part de l'emplacement du fichier de réglages, pas de la racine.",
     "code": "{\n  \"permissions\": {\n    \"deny\": [\"Read(___)\"]\n  }\n}",
     "want": "Le dossier absolu /data/prod est illisible, quel que soit le projet.",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "//data/prod/**",
      "/data/prod/**",
      "./data/prod/**"
     ],
     "answer": 0,
     "explain": "Piège documenté : /Users/alice/file n'est PAS absolu. Il faut //Users/alice/file."
    },
    {
     "id": "vkc04a",
     "lv": 4,
     "title": "deny gagne toujours",
     "quiz": true,
     "base": "Ordre d'évaluation : deny, puis ask, puis allow. La première règle qui correspond décide.",
     "code": "{\n  \"permissions\": {\n    \"allow\": [\"Bash(aws s3 ls)\"],\n    \"___\": [\"Bash(aws *)\"]\n  }\n}",
     "want": "aws s3 ls est bloqué malgré la règle allow plus précise.",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "deny",
      "ask",
      "allow"
     ],
     "answer": 0,
     "explain": "Doc : « An allow rule can't carve an exception out of a deny rule »."
    },
    {
     "id": "vkc04b",
     "lv": 4,
     "title": "ask passe avant allow",
     "quiz": true,
     "base": "Une règle ask demande toujours confirmation, même si une règle allow plus précise correspond aussi.",
     "code": "{\n  \"permissions\": {\n    \"allow\": [\"Bash(git push origin dev)\"],\n    \"___\": [\"Bash(git push *)\"]\n  }\n}",
     "want": "Claude te demande avant chaque git push, même vers dev.",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "ask",
      "deny",
      "allow"
     ],
     "answer": 0,
     "explain": "Même logique que deny : la spécificité ne change pas l'ordre deny, ask, allow."
    },
    {
     "id": "vkc04c",
     "lv": 4,
     "title": "Le fichier perso du projet",
     "quiz": true,
     "base": "Trois fichiers, trois portées : utilisateur (~/.claude/settings.json), projet partagé (.claude/settings.json), projet local (.claude/settings.local.json).",
     "code": "// Fichier : ___\n{\n  \"permissions\": { \"allow\": [\"Bash(make reco-local)\"] }\n}",
     "want": "Une règle pour toi seul, dans ce projet seulement, jamais commitée.",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      ".claude/settings.local.json",
      ".claude/settings.json",
      "~/.claude/settings.json"
     ],
     "answer": 0,
     "explain": "Le fichier local passe au-dessus du fichier partagé pour toi, et Claude Code le garde hors de tes commits quand il le crée."
    },
    {
     "id": "vkc05a",
     "lv": 5,
     "title": "Un domaine web",
     "quiz": true,
     "base": "WebFetch(domain:...) vise les pages d'un domaine précis.",
     "code": "{\n  \"permissions\": {\n    \"allow\": [\"WebFetch(___)\"]\n  }\n}",
     "want": "Claude lit docs.python.org sans te demander.",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "domain:docs.python.org",
      "https://docs.python.org",
      "docs.python.org"
     ],
     "answer": 0,
     "explain": "Le préfixe domain: est obligatoire : la règle se compare au nom d'hôte de l'URL."
    },
    {
     "id": "vkc05b",
     "lv": 5,
     "title": "Un serveur MCP entier",
     "quiz": true,
     "base": "mcp__<serveur>__* vise tous les outils d'un serveur MCP. Un joker non ancré comme mcp__* est ignoré dans allow.",
     "code": "{\n  \"permissions\": {\n    \"allow\": [\"___\"]\n  }\n}",
     "want": "Tous les outils du serveur MCP dwh passent sans demander, ceux des autres serveurs non.",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "mcp__dwh__*",
      "mcp__*",
      "dwh"
     ],
     "answer": 0,
     "explain": "Doc : « An unanchored allow glob such as \"mcp__*\" is skipped ». Le nom du serveur doit être écrit en clair."
    },
    {
     "id": "vkc05c",
     "lv": 5,
     "title": "Bloquer un sous-agent",
     "quiz": true,
     "base": "Agent(Nom) vise un sous-agent précis, par exemple Agent(Explore) ou Agent(Plan).",
     "code": "{\n  \"permissions\": {\n    \"deny\": [\"Agent(___)\"]\n  }\n}",
     "want": "Claude ne peut plus lancer le sous-agent Explore, Plan reste possible.",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "Explore",
      "Plan",
      "general-purpose"
     ],
     "answer": 0,
     "explain": "C'est l'exemple exact de la doc pour retirer un sous-agent."
    },
    {
     "id": "vkc06a",
     "lv": 6,
     "title": "La clé racine",
     "quiz": true,
     "base": "Un .mcp.json déclare ses serveurs sous la clé mcpServers.",
     "code": "{\n  \"___\": {\n    \"crm\": { \"type\": \"http\", \"url\": \"https://mcp.exemple.be/mcp\" }\n  }\n}",
     "want": "Le serveur crm est déclaré pour tout le projet.",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "mcpServers",
      "servers",
      "mcp"
     ],
     "answer": 0,
     "explain": "C'est le format de la doc pour la portée project."
    },
    {
     "id": "vkc06b",
     "lv": 6,
     "title": "Le type d'un serveur distant",
     "quiz": true,
     "base": "Un serveur distant a un type (http) et une url. Une entrée avec url mais sans type est lue comme stdio : erreur de configuration.",
     "code": "{\n  \"mcpServers\": {\n    \"crm\": { \"type\": \"___\", \"url\": \"https://mcp.exemple.be/mcp\" }\n  }\n}",
     "want": "Un serveur distant joint en HTTP.",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "http",
      "stdio",
      "url"
     ],
     "answer": 0,
     "explain": "stdio lance un programme local avec command : une url n'y a pas de sens."
    },
    {
     "id": "vkc06c",
     "lv": 6,
     "title": "Un jeton hors du fichier",
     "quiz": true,
     "base": "Dans .mcp.json, ${VAR} est remplacé par la variable d'environnement VAR. ${VAR:-défaut} donne une valeur de secours.",
     "code": "{\n  \"mcpServers\": {\n    \"dwh\": {\n      \"type\": \"http\",\n      \"url\": \"https://dwh.exemple.be/mcp\",\n      \"headers\": { \"Authorization\": \"Bearer ___\" }\n    }\n  }\n}",
     "want": "Le jeton vient de ta variable d'environnement DWH_TOKEN, jamais écrit dans le fichier commité.",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "${DWH_TOKEN}",
      "$DWH_TOKEN",
      "sk-live-8f2a9c"
     ],
     "answer": 0,
     "explain": "Seules les formes ${VAR} et ${VAR:-défaut} sont documentées. Un jeton en clair dans un fichier commité est une fuite."
    },
    {
     "id": "vkc07a",
     "lv": 7,
     "title": "Ajouter un serveur HTTP",
     "quiz": true,
     "base": "claude mcp add --transport http <nom> <url> ajoute un serveur distant.",
     "code": "claude mcp add --transport ___ notion https://mcp.notion.com/mcp",
     "want": "Le serveur distant notion est ajouté.",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "http",
      "stdio",
      "web"
     ],
     "answer": 0,
     "explain": "stdio attend une commande locale après --, et web n'est pas un transport."
    },
    {
     "id": "vkc07b",
     "lv": 7,
     "title": "Le séparateur --",
     "quiz": true,
     "base": "Pour un serveur local (stdio), -- sépare les options de Claude de la commande qui lance le serveur.",
     "code": "claude mcp add --transport stdio airtable ___ npx -y airtable-mcp-server",
     "want": "Tout ce qui suit est passé tel quel au serveur.",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "--",
      "-",
      "="
     ],
     "answer": 0,
     "explain": "Doc : « Everything after -- is passed to the server untouched ». Sans lui, -y serait lu comme une option de Claude."
    },
    {
     "id": "vkc07c",
     "lv": 7,
     "title": "Partager avec l'équipe",
     "quiz": true,
     "base": "--scope choisit où le serveur est rangé : local (par défaut, pour toi), project (.mcp.json, pour l'équipe), user (pour tous tes projets).",
     "code": "claude mcp add --transport http --scope ___ catalogue https://mcp.exemple.be/mcp",
     "want": "Le serveur est écrit dans .mcp.json et partagé avec l'équipe.",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "project",
      "local",
      "user"
     ],
     "answer": 0,
     "explain": "local et user sont rangés dans ton ~/.claude.json, que personne d'autre ne voit."
    },
    {
     "id": "vkc08a",
     "lv": 8,
     "title": "L'en-tête YAML",
     "quiz": true,
     "base": "Le frontmatter d'un SKILL.md est entre deux lignes ---, et la première ligne du fichier doit être ---.",
     "code": "___\nname: reco-migration\ndescription: Compare les volumes source et cible. À utiliser quand on demande une réconciliation.\n---\n\nCompte les lignes par table des deux côtés et liste les écarts.",
     "want": "Claude Code lit le nom et la description du skill.",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "---",
      "```yaml",
      "# reco-migration"
     ],
     "answer": 0,
     "explain": "Doc : « Claude Code reads the frontmatter only when the opening --- is the file's first line »."
    },
    {
     "id": "vkc08b",
     "lv": 8,
     "title": "Un nom valide",
     "quiz": true,
     "base": "Pour un Agent Skill, name fait 64 caractères au plus : minuscules, chiffres et tirets, sans les mots réservés anthropic ni claude.",
     "code": "---\nname: ___\ndescription: Compare les volumes source et cible. À utiliser quand on demande une réconciliation.\n---",
     "want": "Un nom accepté partout.",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "reco-migration",
      "Reco Migration",
      "claude-reco"
     ],
     "answer": 0,
     "explain": "Pas de majuscules ni d'espaces, et claude est un mot réservé."
    },
    {
     "id": "vkc08c",
     "lv": 8,
     "title": "Une description qui déclenche",
     "quiz": true,
     "base": "La description dit ce que fait le skill ET quand l'utiliser : c'est elle qui fait que Claude le charge au bon moment.",
     "code": "---\nname: reco-migration\ndescription: ___\n---",
     "want": "Claude charge le skill dès que tu parles de réconciliation.",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "Compare les volumes source et cible. À utiliser quand on demande une réconciliation.",
      "Skill de réconciliation",
      ""
     ],
     "answer": 0,
     "explain": "Doc Agent Skills : « The description must include both what the Skill does and when Claude should use it ». Vide, elle est refusée."
    },
    {
     "id": "vkc09a",
     "lv": 9,
     "title": "Où ranger un sous-agent",
     "quiz": true,
     "base": "Les sous-agents de projet vivent dans .claude/agents/ (à commiter), les tiens dans ~/.claude/agents/.",
     "code": "Fichier : ___/reviewer-sql.md",
     "want": "Un sous-agent de projet, partagé avec l'équipe.",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      ".claude/agents",
      ".claude/skills",
      ".claude/commands"
     ],
     "answer": 0,
     "explain": "skills et commands rangent des skills et des commandes, pas des sous-agents."
    },
    {
     "id": "vkc09b",
     "lv": 9,
     "title": "Limiter les outils",
     "quiz": true,
     "base": "Le champ tools liste les outils permis, séparés par des virgules. S'il est absent, le sous-agent hérite de tous les outils.",
     "code": "---\nname: reviewer-sql\ndescription: Relit les scripts SQL de migration. À utiliser après chaque nouveau script.\ntools: ___\n---",
     "want": "Le sous-agent peut lire et chercher, mais jamais modifier un fichier.",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "Read, Grep, Glob",
      "Read, Edit, Grep",
      "*"
     ],
     "answer": 0,
     "explain": "Un relecteur n'a pas besoin d'écrire : moindre privilège. Edit lui permettrait de modifier le code."
    },
    {
     "id": "vkc09c",
     "lv": 9,
     "title": "Le modèle du sous-agent",
     "quiz": true,
     "base": "model accepte sonnet, opus, haiku, un identifiant complet, ou inherit pour reprendre le modèle de la conversation.",
     "code": "---\nname: reviewer-sql\ndescription: Relit les scripts SQL de migration. À utiliser après chaque nouveau script.\nmodel: ___\n---",
     "want": "Le sous-agent utilise le même modèle que ta conversation principale.",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "inherit",
      "sonnet",
      "same"
     ],
     "answer": 0,
     "explain": "same n'existe pas ; sonnet imposerait un modèle précis."
    },
    {
     "id": "vkc10a",
     "lv": 10,
     "title": "Après chaque modification",
     "quiz": true,
     "base": "Un hook se range sous hooks, puis le nom de l'événement, puis un matcher et une liste de commandes.",
     "code": "{\n  \"hooks\": {\n    \"___\": [\n      {\n        \"matcher\": \"Edit|Write\",\n        \"hooks\": [{ \"type\": \"command\", \"command\": \"npx prettier --write .\" }]\n      }\n    ]\n  }\n}",
     "want": "Le formateur tourne APRÈS chaque modification de fichier.",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "PostToolUse",
      "PreToolUse",
      "Stop"
     ],
     "answer": 0,
     "explain": "PreToolUse tournerait avant la modification, Stop seulement à la fin du tour."
    },
    {
     "id": "vkc10b",
     "lv": 10,
     "title": "Le matcher",
     "quiz": true,
     "base": "matcher : lettres, chiffres et | = liste exacte d'outils. Avec d'autres caractères, c'est une expression régulière.",
     "code": "{\n  \"hooks\": {\n    \"PreToolUse\": [\n      {\n        \"matcher\": \"___\",\n        \"hooks\": [{ \"type\": \"command\", \"command\": \".claude/hooks/garde.sh\" }]\n      }\n    ]\n  }\n}",
     "want": "Le hook se déclenche pour Edit et pour Write, pas pour Bash.",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "Edit|Write",
      "Bash",
      "Edit+Write"
     ],
     "answer": 0,
     "explain": "Le + rend le matcher regex : Edit+Write ne correspond ni à Edit ni à Write."
    },
    {
     "id": "vkc10c",
     "lv": 10,
     "title": "Le code qui bloque",
     "quiz": true,
     "base": "Code de sortie 0 = succès. 2 = erreur bloquante : l'action est stoppée et stderr est renvoyé à Claude. Tout autre code = erreur non bloquante.",
     "code": "{\n  \"hooks\": {\n    \"Stop\": [\n      { \"hooks\": [{ \"type\": \"command\", \"command\": \"python -m pytest tests/reco 1>&2 || exit ___\" }] }\n    ]\n  }\n}",
     "want": "Si les tests échouent, Claude ne peut pas s'arrêter et reçoit l'erreur.",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "2",
      "1",
      "0"
     ],
     "answer": 0,
     "explain": "C'est la recette de la doc pour imposer un contrôle avant de finir. 1>&2 envoie la sortie sur stderr, que Claude lit."
    }
   ],
   "exam": {
    "kind": "quiz",
    "items": [
     {
      "code": "{\n  \"permissions\": {\n    \"allow\": [\"Bash(git ___ *)\"]\n  }\n}",
      "want": "git log --oneline passe sans demander, git push demande toujours.",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "log",
       "*",
       "push"
      ],
      "answer": 0
     },
     {
      "code": "{\n  \"permissions\": {\n    \"allow\": [\"Read(./src/**)\"],\n    \"deny\": [\"Read(___)\"]\n  }\n}",
      "want": "Aucun .env n'est lisible, à n'importe quelle profondeur du projet.",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       ".env",
       "/.env",
       "./config/.env"
      ],
      "answer": 0
     },
     {
      "code": "{\n  \"permissions\": {\n    \"allow\": [\"WebFetch(domain:___)\"]\n  }\n}",
      "want": "api.exemple.be et docs.exemple.be passent, mais pas exemple.be lui-même.",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "*.exemple.be",
       "exemple.be",
       "exemple.*"
      ],
      "answer": 0
     },
     {
      "code": "{\n  \"mcpServers\": {\n    \"dq\": { \"type\": \"stdio\", \"___\": \"python\", \"args\": [\"dq_server.py\"] }\n  }\n}",
      "want": "Claude Code lance python dq_server.py comme serveur local.",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "command",
       "url",
       "run"
      ],
      "answer": 0
     },
     {
      "code": "{\n  \"mcpServers\": {\n    \"api\": { \"type\": \"http\", \"url\": \"${API_URL:-___}/mcp\" }\n  }\n}",
      "want": "Sans variable API_URL, l'adresse devient https://mcp.exemple.be/mcp.",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "https://mcp.exemple.be",
       "API_URL",
       "${https://mcp.exemple.be}"
      ],
      "answer": 0
     },
     {
      "code": "claude mcp add ___ DB_URL=postgres://localhost/recette --transport stdio dwh -- python serveur.py",
      "want": "La variable DB_URL est passée au serveur local dwh.",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "--env",
       "--header",
       "--scope"
      ],
      "answer": 0
     },
     {
      "code": "---\n___: true\ndescription: Déploie en recette. À utiliser quand je lance /deploiement.\n---",
      "want": "Toi seul lances ce skill avec /deploiement : Claude ne le charge jamais tout seul.",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "disable-model-invocation",
       "user-invocable",
       "context"
      ],
      "answer": 0
     },
     {
      "code": "Fichier : .claude/skills/___/SKILL.md\n---\ndescription: Contrôle les volumes par table. À utiliser quand on parle de comptages.\n---",
      "want": "Tu lances ce skill avec /controle-volumes.",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "controle-volumes",
       "SKILL",
       "commands"
      ],
      "answer": 0
     },
     {
      "code": "---\nname: sql-reviewer\n___: Relit les requêtes SQL de migration. À utiliser après chaque nouveau script.\ntools: Read, Grep\n---",
      "want": "Un sous-agent valide : Claude sait quand lui déléguer.",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "description",
       "prompt",
       "summary"
      ],
      "answer": 0
     },
     {
      "code": "{\n  \"hooks\": {\n    \"___\": [\n      { \"matcher\": \"Bash\", \"hooks\": [{ \"type\": \"command\", \"command\": \".claude/hooks/bloque-rm.sh\" }] }\n    ]\n  }\n}",
      "want": "Le hook peut bloquer la commande AVANT qu'elle ne s'exécute.",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "PreToolUse",
       "PostToolUse",
       "SessionStart"
      ],
      "answer": 0
     },
     {
      "code": "{\n  \"hookSpecificOutput\": {\n    \"hookEventName\": \"PreToolUse\",\n    \"permissionDecision\": \"___\",\n    \"permissionDecisionReason\": \"Commande destructive bloquée\"\n  }\n}",
      "want": "La commande est refusée, avec la raison renvoyée à Claude.",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "deny",
       "block",
       "stop"
      ],
      "answer": 0
     },
     {
      "code": "{\n  \"hooks\": {\n    \"PreToolUse\": [\n      { \"matcher\": \"___\", \"hooks\": [{ \"type\": \"command\", \"command\": \"./journal.sh\" }] }\n    ]\n  }\n}",
      "want": "Le hook vise tous les outils du serveur MCP memory.",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "mcp__memory__.*",
       "mcp__memory",
       "memory"
      ],
      "answer": 0
     }
    ],
    "pass": 10
   }
  },
  {
   "n": 3,
   "key": "vcl3",
   "name": "Master",
   "verb": "Construire",
   "kanji": "上",
   "color": "--accent",
   "levels": [
    "Fabriquer des règles",
    "Un settings.json en Python",
    "Simuler les permissions",
    "Auditer les règles",
    "Chasser les secrets",
    ".mcp.json",
    "SKILL.md",
    "Sous-agents et hooks",
    "CLAUDE.md pour la data",
    "Prompter la réconciliation"
   ],
   "runner": "py",
   "intro": "Tu écris en Python les outils qui fabriquent et contrôlent une config Claude Code : règles de permission, .mcp.json sans secret, SKILL.md, sous-agents, hooks, CLAUDE.md et prompts de réconciliation. Tests exécutés dans ton téléphone. Examen final : 3 scripts sans indice, dont un projet de migration complet.",
   "lessons": [
    {
     "id": "vkw01a",
     "lv": 1,
     "title": "Une règle Bash",
     "base": "Une règle Bash qui couvre une famille de commandes s'écrit Bash(commande *), avec un espace avant le *.",
     "task": "Écris bash_rule(cmd) qui renvoie la règle couvrant cmd et toutes ses variantes. Exemple : bash_rule(\"npm run\") renvoie \"Bash(npm run *)\".",
     "starter": "def bash_rule(cmd):\n    # à toi\n    pass\n",
     "tests": "assert bash_rule('npm run') == 'Bash(npm run *)'\nassert bash_rule('git log') == 'Bash(git log *)'",
     "hint": "return f\"Bash({cmd} *)\""
    },
    {
     "id": "vkw01b",
     "lv": 1,
     "title": "Une règle de lecture",
     "base": "Un chemin relatif au projet commence par ./ dans une règle Read.",
     "task": "Écris read_deny(chemin) qui renvoie la règle Read pour ce chemin. read_deny(\".env\") renvoie \"Read(./.env)\".",
     "starter": "def read_deny(chemin):\n    # à toi\n    pass\n",
     "tests": "assert read_deny('.env') == 'Read(./.env)'\nassert read_deny('secrets/**') == 'Read(./secrets/**)'",
     "hint": "return \"Read(./\" + chemin + \")\""
    },
    {
     "id": "vkw01c",
     "lv": 1,
     "title": "Une règle de domaine",
     "base": "WebFetch(domain:exemple.be) vise exemple.be seul ; WebFetch(domain:*.exemple.be) vise ses sous-domaines.",
     "task": "Écris web_rule(domaine, sous=False) : sans sous, la règle du domaine ; avec sous=True, celle de ses sous-domaines.",
     "starter": "def web_rule(domaine, sous=False):\n    # à toi\n    pass\n",
     "tests": "assert web_rule('exemple.be') == 'WebFetch(domain:exemple.be)'\nassert web_rule('exemple.be', sous=True) == 'WebFetch(domain:*.exemple.be)'",
     "hint": "Préfixe \"*.\" si sous, puis f\"WebFetch(domain:{d})\""
    },
    {
     "id": "vkw02a",
     "lv": 2,
     "title": "Le dictionnaire des réglages",
     "base": "Un settings.json, c'est un dictionnaire : la clé permissions contient les listes allow et deny.",
     "task": "Écris settings(allow, deny) qui renvoie {\"permissions\": {\"allow\": allow, \"deny\": deny}}.",
     "starter": "def settings(allow, deny):\n    # à toi\n    pass\n",
     "tests": "s = settings(['Bash(npm run test *)'], ['Read(./.env)'])\nassert s == {'permissions': {'allow': ['Bash(npm run test *)'], 'deny': ['Read(./.env)']}}",
     "hint": "Un dictionnaire dans un dictionnaire."
    },
    {
     "id": "vkw02b",
     "lv": 2,
     "title": "Écrire le fichier JSON",
     "base": "json.dumps(d, indent=2) transforme un dictionnaire en texte JSON. La clé $schema active l'autocomplétion dans l'éditeur.",
     "task": "Écris settings_json(allow, deny) qui renvoie le TEXTE JSON (indent=2) avec d'abord \"$schema\": \"https://json.schemastore.org/claude-code-settings.json\", puis permissions.",
     "starter": "import json\n\ndef settings_json(allow, deny):\n    # à toi\n    pass\n",
     "tests": "import json\nt = settings_json(['Bash(npm run lint)'], ['Read(./.env)'])\no = json.loads(t)\nassert list(o)[0] == '$schema'\nassert o['$schema'] == 'https://json.schemastore.org/claude-code-settings.json'\nassert o['permissions']['deny'] == ['Read(./.env)']\nassert '\\n  ' in t",
     "hint": "d = {\"$schema\": ..., \"permissions\": {...}} puis return json.dumps(d, indent=2)"
    },
    {
     "id": "vkw02c",
     "lv": 2,
     "title": "Ajouter une règle",
     "base": "d.setdefault(cle, valeur) crée la clé si elle manque et renvoie sa valeur.",
     "task": "Écris ajoute(s, liste, regle) : ajoute regle dans s[\"permissions\"][liste] (en créant ce qui manque), sans doublon, et renvoie s.",
     "starter": "def ajoute(s, liste, regle):\n    # à toi\n    pass\n",
     "tests": "s = ajoute({}, 'deny', 'Read(./.env)')\nassert s == {'permissions': {'deny': ['Read(./.env)']}}\ns = ajoute(s, 'deny', 'Read(./.env)')\nassert s['permissions']['deny'] == ['Read(./.env)']\nassert ajoute(s, 'ask', 'Bash(git push *)')['permissions']['ask'] == ['Bash(git push *)']",
     "hint": "l = s.setdefault('permissions', {}).setdefault(liste, []) puis if regle not in l: l.append(regle)"
    },
    {
     "id": "vkw03a",
     "lv": 3,
     "title": "Une règle couvre-t-elle la commande ?",
     "base": "Bash(x *) couvre x et tout ce qui commence par « x » suivi d'un espace. Bash(x) ne couvre que x exactement.",
     "task": "Écris couvre(regle, cmd) pour ces deux formes. couvre(\"Bash(ls *)\", \"lsof\") vaut False.",
     "starter": "def couvre(regle, cmd):\n    # à toi\n    pass\n",
     "tests": "assert couvre('Bash(ls *)', 'ls') is True\nassert couvre('Bash(ls *)', 'ls -la') is True\nassert couvre('Bash(ls *)', 'lsof') is False\nassert couvre('Bash(npm run build)', 'npm run build') is True\nassert couvre('Bash(npm run build)', 'npm run build --watch') is False",
     "hint": "spec = regle[5:-1] ; si spec finit par ' *' : p = spec[:-2] et cmd == p or cmd.startswith(p + ' ')"
    },
    {
     "id": "vkw03b",
     "lv": 3,
     "title": "deny, puis ask, puis allow",
     "base": "La première liste qui contient une règle correspondante décide, dans l'ordre deny, ask, allow.",
     "task": "Écris decision(perms, cmd) qui renvoie \"deny\", \"ask\", \"allow\" ou \"defaut\" si aucune règle ne correspond. La fonction couvre est fournie.",
     "starter": "def couvre(regle, cmd):\n    spec = regle[5:-1]\n    if spec.endswith(' *'):\n        return cmd == spec[:-2] or cmd.startswith(spec[:-2] + ' ')\n    return cmd == spec\n\ndef decision(perms, cmd):\n    # à toi\n    pass\n",
     "tests": "P = {'allow': ['Bash(aws s3 ls)', 'Bash(npm run *)'], 'ask': ['Bash(npm run deploy *)'], 'deny': ['Bash(aws *)']}\nassert decision(P, 'aws s3 ls') == 'deny'\nassert decision(P, 'npm run deploy prod') == 'ask'\nassert decision(P, 'npm run test') == 'allow'\nassert decision(P, 'make') == 'defaut'\nassert decision({}, 'ls') == 'defaut'",
     "hint": "for liste in ('deny', 'ask', 'allow'): if any(couvre(r, cmd) for r in perms.get(liste, [])): return liste"
    },
    {
     "id": "vkw03c",
     "lv": 3,
     "title": "Fusionner les fichiers",
     "base": "Les listes de règles de plusieurs fichiers (utilisateur, projet, local) se combinent au lieu de se remplacer.",
     "task": "Écris fusionne(fichiers) : une liste de settings ; renvoie {\"allow\": [...], \"ask\": [...], \"deny\": [...]} avec toutes les règles, dans l'ordre, sans doublon.",
     "starter": "def fusionne(fichiers):\n    # à toi\n    pass\n",
     "tests": "u = {'permissions': {'allow': ['Bash(npm run *)']}}\np = {'permissions': {'deny': ['Read(./.env)'], 'allow': ['Bash(npm run *)', 'Bash(make *)']}}\nl = {}\nassert fusionne([u, p, l]) == {'allow': ['Bash(npm run *)', 'Bash(make *)'], 'ask': [], 'deny': ['Read(./.env)']}\nassert fusionne([]) == {'allow': [], 'ask': [], 'deny': []}",
     "hint": "out = {'allow': [], 'ask': [], 'deny': []} ; pour chaque fichier et chaque liste, ajoute les règles absentes"
    },
    {
     "id": "vkw04a",
     "lv": 4,
     "title": "Des règles trop larges",
     "base": "Un nom d'outil seul (Bash, Edit) ou Outil(*) autorise TOUT ce que fait l'outil.",
     "task": "Écris trop_larges(allow) qui renvoie les règles sans parenthèses ou qui finissent par (*).",
     "starter": "def trop_larges(allow):\n    # à toi\n    pass\n",
     "tests": "assert trop_larges(['Bash', 'Bash(npm run *)', 'Edit(*)', 'Read(./src/**)', 'WebFetch']) == ['Bash', 'Edit(*)', 'WebFetch']\nassert trop_larges([]) == []",
     "hint": "[r for r in allow if '(' not in r or r.endswith('(*)')]"
    },
    {
     "id": "vkw04b",
     "lv": 4,
     "title": "Un joker mal placé",
     "base": "Mets le * après la sous-commande. Dans Bash(git * main), le * remplace la sous-commande : la règle autorise aussi git push origin main.",
     "task": "Écris joker_mal_place(regles) : les règles Bash dont le 2e mot est * alors qu'il reste des mots après.",
     "starter": "def joker_mal_place(regles):\n    # à toi\n    pass\n",
     "tests": "assert joker_mal_place(['Bash(git * main)', 'Bash(git log *)', 'Bash(git *)', 'Read(./x)', 'Bash(npm * --force)']) == ['Bash(git * main)', 'Bash(npm * --force)']",
     "hint": "mots = r[5:-1].split() ; garde si r.startswith('Bash(') et len(mots) > 2 et mots[1] == '*'"
    },
    {
     "id": "vkw04c",
     "lv": 4,
     "title": ".env protégé ?",
     "base": "La doc protège .env avec une règle deny Read, par exemple Read(./.env), Read(.env) ou Read(**/.env).",
     "task": "Écris env_protege(s) : True si s[\"permissions\"][\"deny\"] contient l'une de ces trois règles.",
     "starter": "def env_protege(s):\n    # à toi\n    pass\n",
     "tests": "assert env_protege({'permissions': {'deny': ['Read(./.env)']}}) is True\nassert env_protege({'permissions': {'deny': ['Read(**/.env)', 'Bash(rm *)']}}) is True\nassert env_protege({'permissions': {'allow': ['Read(./.env)']}}) is False\nassert env_protege({}) is False",
     "hint": "deny = s.get('permissions', {}).get('deny', []) puis any(r in deny for r in (...))"
    },
    {
     "id": "vkw05a",
     "lv": 5,
     "title": "Une référence, pas un secret",
     "base": "Dans .mcp.json, ${VAR} ou ${VAR:-défaut} lit une variable d'environnement. re.fullmatch(motif, texte) teste tout le texte.",
     "task": "Écris est_reference(v) : True si v est \"${NOM}\" ou \"${NOM:-defaut}\", éventuellement précédé de \"Bearer \". NOM : majuscules, chiffres, _.",
     "starter": "import re\n\ndef est_reference(v):\n    # à toi\n    pass\n",
     "tests": "assert est_reference('${DWH_TOKEN}') is True\nassert est_reference('Bearer ${API_KEY}') is True\nassert est_reference('${URL:-https://x.be}') is True\nassert est_reference('Bearer sk-live-8f2a') is False\nassert est_reference('$TOKEN') is False",
     "hint": "re.fullmatch(r'(Bearer )?\\$\\{[A-Z_][A-Z0-9_]*(:-[^}]*)?\\}', v) is not None"
    },
    {
     "id": "vkw05b",
     "lv": 5,
     "title": "Secrets en clair dans .mcp.json",
     "base": "Les valeurs de headers et de env doivent être des références ${...}, jamais des jetons en clair.",
     "task": "Écris secrets_en_clair(cfg) : la liste triée des \"serveur.cle\" dont la valeur dans headers ou env ne contient pas \"${\".",
     "starter": "def secrets_en_clair(cfg):\n    # à toi\n    pass\n",
     "tests": "cfg = {'mcpServers': {'dwh': {'type': 'http', 'url': 'https://d.be/mcp', 'headers': {'Authorization': 'Bearer abc123'}}, 'dq': {'command': 'python', 'env': {'DB_URL': '${DB_URL}', 'PWD': 'hunter2'}}}}\nassert secrets_en_clair(cfg) == ['dq.PWD', 'dwh.Authorization']\nassert secrets_en_clair({'mcpServers': {}}) == []",
     "hint": "for nom, s in cfg['mcpServers'].items(): for zone in ('headers', 'env'): for k, v in s.get(zone, {}).items(): ..."
    },
    {
     "id": "vkw05c",
     "lv": 5,
     "title": "Lignes suspectes",
     "base": "Un CLAUDE.md se commite : un mot de passe ou un jeton n'a rien à y faire.",
     "task": "Écris lignes_suspectes(texte) : les numéros (à partir de 1) des lignes où password, token, api_key ou secret (sans tenir compte des majuscules) est suivi de = ou : puis d'une valeur qui ne commence pas par ${.",
     "starter": "import re\n\ndef lignes_suspectes(texte):\n    # à toi\n    pass\n",
     "tests": "t = '# Projet\\nDB_PASSWORD=Azerty123\\nAPI_KEY: ${API_KEY}\\nLancer les tests : make reco\\ntoken = abc'\nassert lignes_suspectes(t) == [2, 5]\nassert lignes_suspectes('') == []",
     "hint": "re.search(r'(?i)(password|token|api_key|secret)\\s*[=:]\\s*(\\S+)', ligne) puis vérifie que le groupe 2 ne commence pas par '${'"
    },
    {
     "id": "vkw06a",
     "lv": 6,
     "title": "Un serveur HTTP",
     "base": "Un serveur distant : {\"type\": \"http\", \"url\": ...} sous mcpServers.",
     "task": "Écris serveur_http(nom, url) qui renvoie le dictionnaire .mcp.json avec ce seul serveur.",
     "starter": "def serveur_http(nom, url):\n    # à toi\n    pass\n",
     "tests": "assert serveur_http('crm', 'https://mcp.x.be/mcp') == {'mcpServers': {'crm': {'type': 'http', 'url': 'https://mcp.x.be/mcp'}}}",
     "hint": "{'mcpServers': {nom: {'type': 'http', 'url': url}}}"
    },
    {
     "id": "vkw06b",
     "lv": 6,
     "title": "Un serveur local",
     "base": "Un serveur stdio a command, args et env. Chaque secret passe par ${VAR}.",
     "task": "Écris serveur_stdio(nom, commande, args, variables) : type stdio, command, args, et env où chaque variable V vaut \"${V}\".",
     "starter": "def serveur_stdio(nom, commande, args, variables):\n    # à toi\n    pass\n",
     "tests": "s = serveur_stdio('dq', 'python', ['dq.py'], ['DB_URL', 'DB_USER'])\nassert s == {'mcpServers': {'dq': {'type': 'stdio', 'command': 'python', 'args': ['dq.py'], 'env': {'DB_URL': '${DB_URL}', 'DB_USER': '${DB_USER}'}}}}",
     "hint": "env = {v: '${' + v + '}' for v in variables}"
    },
    {
     "id": "vkw06c",
     "lv": 6,
     "title": "Valider un .mcp.json",
     "base": "Une entrée avec url mais sans type est lue comme stdio : erreur. Un stdio sans command ou un http sans url ne marche pas non plus.",
     "task": "Écris erreurs_mcp(cfg) : la liste triée des serveurs en erreur selon ces trois cas.",
     "starter": "def erreurs_mcp(cfg):\n    # à toi\n    pass\n",
     "tests": "cfg = {'mcpServers': {'a': {'url': 'https://a.be/mcp'}, 'b': {'type': 'http', 'url': 'https://b.be'}, 'c': {'type': 'stdio'}, 'd': {'command': 'node'}, 'e': {'type': 'http'}}}\nassert erreurs_mcp(cfg) == ['a', 'c', 'e']",
     "hint": "t = s.get('type') ; erreur si ('url' in s and t is None) or (t in (None, 'stdio') and 'command' not in s) or (t == 'http' and 'url' not in s)"
    },
    {
     "id": "vkw07a",
     "lv": 7,
     "title": "Écrire l'en-tête",
     "base": "Un SKILL.md commence par ---, puis name et description, puis --- de nouveau.",
     "task": "Écris entete(nom, description) qui renvoie \"---\\nname: <nom>\\ndescription: <description>\\n---\\n\".",
     "starter": "def entete(nom, description):\n    # à toi\n    pass\n",
     "tests": "assert entete('reco', 'Compare. À utiliser quand...') == '---\\nname: reco\\ndescription: Compare. À utiliser quand...\\n---\\n'",
     "hint": "Une f-string avec des \\n."
    },
    {
     "id": "vkw07b",
     "lv": 7,
     "title": "Un nom de skill valide",
     "base": "name : 64 caractères au plus, minuscules, chiffres et tirets, sans anthropic ni claude.",
     "task": "Écris nom_valide(n) qui applique ces règles.",
     "starter": "import re\n\ndef nom_valide(n):\n    # à toi\n    pass\n",
     "tests": "assert nom_valide('reco-migration') is True\nassert nom_valide('Reco') is False\nassert nom_valide('mon skill') is False\nassert nom_valide('claude-helper') is False\nassert nom_valide('a' * 65) is False\nassert nom_valide('') is False",
     "hint": "re.fullmatch(r'[a-z0-9-]{1,64}', n) is not None and 'claude' not in n and 'anthropic' not in n"
    },
    {
     "id": "vkw07c",
     "lv": 7,
     "title": "Lire un en-tête",
     "base": "Claude Code ne lit le frontmatter que si la toute première ligne est ---.",
     "task": "Écris lire_entete(texte) : le dictionnaire des lignes \"cle: valeur\" entre les deux ---, ou None si la 1re ligne n'est pas --- ou s'il n'y a pas de --- de fermeture.",
     "starter": "def lire_entete(texte):\n    # à toi\n    pass\n",
     "tests": "assert lire_entete('---\\nname: reco\\ndescription: Compare: tout\\n---\\nCorps') == {'name': 'reco', 'description': 'Compare: tout'}\nassert lire_entete('# Titre\\n---\\nname: x\\n---') is None\nassert lire_entete('---\\nname: x') is None",
     "hint": "lignes = texte.split('\\n') ; lignes.index('---', 1) pour la fermeture ; split(': ', 1) pour chaque ligne"
    },
    {
     "id": "vkw08a",
     "lv": 8,
     "title": "Un sous-agent relecteur",
     "base": "Un sous-agent : frontmatter (name, description, tools séparés par des virgules, model), puis son prompt système.",
     "task": "Écris agent_md(nom, description, outils, prompt) avec model: inherit, au format : ---, name, description, tools, model, ---, ligne vide, prompt.",
     "starter": "def agent_md(nom, description, outils, prompt):\n    # à toi\n    pass\n",
     "tests": "t = agent_md('sql-reviewer', 'Relit le SQL. À utiliser après chaque script.', ['Read', 'Grep'], 'Tu relis des requêtes SQL.')\nassert t == '---\\nname: sql-reviewer\\ndescription: Relit le SQL. À utiliser après chaque script.\\ntools: Read, Grep\\nmodel: inherit\\n---\\n\\nTu relis des requêtes SQL.'",
     "hint": "', '.join(outils) pour la ligne tools"
    },
    {
     "id": "vkw08b",
     "lv": 8,
     "title": "Un hook après modification",
     "base": "Structure : hooks → événement → liste de {matcher, hooks: [{type: command, command}]}.",
     "task": "Écris hook_apres_modif(commande) : un hook PostToolUse avec le matcher \"Edit|Write\" qui lance commande.",
     "starter": "def hook_apres_modif(commande):\n    # à toi\n    pass\n",
     "tests": "assert hook_apres_modif('ruff format .') == {'hooks': {'PostToolUse': [{'matcher': 'Edit|Write', 'hooks': [{'type': 'command', 'command': 'ruff format .'}]}]}}",
     "hint": "Construis le dictionnaire de l'intérieur vers l'extérieur."
    },
    {
     "id": "vkw08c",
     "lv": 8,
     "title": "Le matcher d'un hook",
     "base": "\"*\" ou \"\" : tout. Seulement lettres, chiffres, _, -, espace, virgule et | : liste exacte. Sinon : expression régulière (re.search).",
     "task": "Écris matcher_ok(m, outil) qui dit si le matcher m se déclenche pour outil.",
     "starter": "import re\n\ndef matcher_ok(m, outil):\n    # à toi\n    pass\n",
     "tests": "assert matcher_ok('*', 'Bash') is True\nassert matcher_ok('Edit|Write', 'Write') is True\nassert matcher_ok('Edit, Write', 'Edit') is True\nassert matcher_ok('Edit|Write', 'Bash') is False\nassert matcher_ok('mcp__memory__.*', 'mcp__memory__create') is True\nassert matcher_ok('^Notebook', 'NotebookEdit') is True",
     "hint": "if re.fullmatch(r'[A-Za-z0-9_\\- ,|]+', m): liste = [x.strip() for x in re.split(r'[|,]', m)]"
    },
    {
     "id": "vkw09a",
     "lv": 9,
     "title": "Générer un CLAUDE.md",
     "base": "Un bon CLAUDE.md est court : les commandes pour vérifier le travail, les conventions, les pièges.",
     "task": "Écris claude_md(nom, commandes, regles) : \"# nom\", ligne vide, \"## Commandes\", une ligne \"- label : cmd\" par commande, ligne vide, \"## Règles\", une ligne \"- règle\" par règle. Lignes séparées par \\n, sans \\n final.",
     "starter": "def claude_md(nom, commandes, regles):\n    # à toi\n    pass\n",
     "tests": "t = claude_md('Migration CRM', {'Tests': 'pytest tests/reco', 'Lint': 'ruff check .'}, ['Clé client = id_client'])\nassert t == '# Migration CRM\\n\\n## Commandes\\n- Tests : pytest tests/reco\\n- Lint : ruff check .\\n\\n## Règles\\n- Clé client = id_client'",
     "hint": "Construis une liste de lignes puis '\\n'.join(lignes)."
    },
    {
     "id": "vkw09b",
     "lv": 9,
     "title": "Trop long ?",
     "base": "La doc vise moins de 200 lignes par CLAUDE.md : au-delà, l'adhérence aux consignes baisse.",
     "task": "Écris trop_long(texte, maxi=200) : True si le texte a maxi lignes ou plus.",
     "starter": "def trop_long(texte, maxi=200):\n    # à toi\n    pass\n",
     "tests": "assert trop_long('a\\n' * 250) is True\nassert trop_long('a\\nb') is False\nassert trop_long('x\\n' * 199 + 'x') is True\nassert trop_long('x\\n' * 198 + 'x') is False",
     "hint": "len(texte.split('\\n')) >= maxi"
    },
    {
     "id": "vkw09c",
     "lv": 9,
     "title": "Guide ou règle imposée ?",
     "base": "Ce qui doit arriver à CHAQUE fois va dans un hook ou une règle deny ; le reste, ce sont des conseils pour CLAUDE.md.",
     "task": "Écris trie_consignes(consignes) : {\"claude_md\": [...], \"a_imposer\": [...]}. Va dans a_imposer toute consigne contenant « jamais » ou « toujours » (sans tenir compte des majuscules).",
     "starter": "def trie_consignes(consignes):\n    # à toi\n    pass\n",
     "tests": "r = trie_consignes(['Ne jamais lire .env', 'Préférer les CTE', 'TOUJOURS lancer les tests avant de finir'])\nassert r == {'claude_md': ['Préférer les CTE'], 'a_imposer': ['Ne jamais lire .env', 'TOUJOURS lancer les tests avant de finir']}",
     "hint": "c.lower() puis 'jamais' in ... or 'toujours' in ..."
    },
    {
     "id": "vkw10a",
     "lv": 10,
     "title": "Une balise",
     "base": "Une balise XML entoure un bloc : <nom>, le contenu, </nom>.",
     "task": "Écris balise(nom, contenu) qui renvoie \"<nom>\\ncontenu\\n</nom>\".",
     "starter": "def balise(nom, contenu):\n    # à toi\n    pass\n",
     "tests": "assert balise('data', 'a;b') == '<data>\\na;b\\n</data>'",
     "hint": "f'<{nom}>\\n{contenu}\\n</{nom}>'"
    },
    {
     "id": "vkw10b",
     "lv": 10,
     "title": "Les données en haut, la question à la fin",
     "base": "Avec des données longues, la doc conseille de les placer en haut et la question à la fin.",
     "task": "Écris prompt_ddl(ddl_source, ddl_cible, question) : <source>, puis <cible>, puis <question>, chaque bloc au format \"<nom>\\ncontenu\\n</nom>\", séparés par une ligne vide.",
     "starter": "def prompt_ddl(ddl_source, ddl_cible, question):\n    # à toi\n    pass\n",
     "tests": "p = prompt_ddl('CREATE TABLE s (id INT)', 'CREATE TABLE c (id INT)', 'Quelles colonnes manquent ?')\nassert p == '<source>\\nCREATE TABLE s (id INT)\\n</source>\\n\\n<cible>\\nCREATE TABLE c (id INT)\\n</cible>\\n\\n<question>\\nQuelles colonnes manquent ?\\n</question>'\nassert p.index('<source>') < p.index('<question>')",
     "hint": "'\\n\\n'.join(...) de trois blocs."
    },
    {
     "id": "vkw10c",
     "lv": 10,
     "title": "Ajouter des exemples",
     "base": "Les exemples vont dans des balises <example>, toutes réunies dans <examples>.",
     "task": "Écris bloc_exemples(exemples) : \"<examples>\", puis une ligne \"<example>texte</example>\" par exemple, puis \"</examples>\", séparés par \\n.",
     "starter": "def bloc_exemples(exemples):\n    # à toi\n    pass\n",
     "tests": "assert bloc_exemples(['id manquant', 'montant différent']) == '<examples>\\n<example>id manquant</example>\\n<example>montant différent</example>\\n</examples>'\nassert bloc_exemples([]) == '<examples>\\n</examples>'",
     "hint": "['<examples>'] + [f'<example>{e}</example>' for e in exemples] + ['</examples>']"
    }
   ],
   "exam": {
    "kind": "write",
    "items": [
     {
      "id": "vkwx1",
      "title": "Projet de migration clé en main",
      "task": "Écris configure(nom, test_cmd) qui renvoie un dictionnaire chemin → contenu texte de 3 fichiers. \"CLAUDE.md\" : 1re ligne \"# nom\", contient test_cmd, moins de 200 lignes. \".claude/settings.json\" : JSON valide ; allow contient \"Bash(<test_cmd> *)\" ; ask contient \"Bash(git push *)\" ; deny contient \"Read(./.env)\" et \"Read(./secrets/**)\". \".claude/skills/reconciliation/SKILL.md\" : en-tête --- avec name: reconciliation et une description qui contient « quand ».",
      "starter": "import json\n\ndef configure(nom, test_cmd):\n    # à toi\n    pass\n",
      "tests": "import json\nf = configure('Migration CRM', 'pytest tests/reco')\nassert set(f) == {'CLAUDE.md', '.claude/settings.json', '.claude/skills/reconciliation/SKILL.md'}\nmd = f['CLAUDE.md']\nassert md.split('\\n')[0] == '# Migration CRM' and 'pytest tests/reco' in md and len(md.split('\\n')) < 200\ns = json.loads(f['.claude/settings.json'])['permissions']\nassert 'Bash(pytest tests/reco *)' in s['allow'] and 'Bash(git push *)' in s['ask']\nassert 'Read(./.env)' in s['deny'] and 'Read(./secrets/**)' in s['deny']\nassert not [r for r in s['allow'] if '(' not in r]\nsk = f['.claude/skills/reconciliation/SKILL.md'].split('\\n')\nassert sk[0] == '---' and '---' in sk[1:]\nfm = dict(l.split(': ', 1) for l in sk[1:sk.index('---', 1)] if ': ' in l)\nassert fm['name'] == 'reconciliation' and 'quand' in fm['description'].lower()"
     },
     {
      "id": "vkwx2",
      "title": "Auditeur de configuration",
      "task": "Écris audit(settings, mcp) qui renvoie la liste triée des problèmes : \"trop-large:<règle>\" pour chaque règle allow sans parenthèses ou finissant par (*) ; \"env-non-protege\" si deny ne contient ni Read(./.env), ni Read(.env), ni Read(**/.env) ; \"bypass\" si permissions.defaultMode vaut bypassPermissions ; \"sans-type:<serveur>\" pour un serveur MCP avec url mais sans type ; \"secret:<serveur>.<clé>\" pour une valeur de headers ou env sans ${.",
      "starter": "def audit(settings, mcp):\n    # à toi\n    pass\n",
      "tests": "S = {'permissions': {'allow': ['Bash', 'Bash(npm run *)', 'Edit(*)'], 'deny': ['Bash(rm *)'], 'defaultMode': 'bypassPermissions'}}\nM = {'mcpServers': {'crm': {'url': 'https://crm.be/mcp', 'headers': {'Authorization': 'Bearer abc'}}, 'dq': {'command': 'python', 'env': {'DB': '${DB}'}}}}\nassert audit(S, M) == ['bypass', 'env-non-protege', 'sans-type:crm', 'secret:crm.Authorization', 'trop-large:Bash', 'trop-large:Edit(*)']\nok = {'permissions': {'allow': ['Bash(make reco *)'], 'deny': ['Read(./.env)']}}\nassert audit(ok, {'mcpServers': {}}) == []"
     },
     {
      "id": "vkwx3",
      "title": "Prompt de réconciliation SQL",
      "task": "Écris prompt_reco(source, cible, cle, colonnes) ; source et cible sont des dictionnaires {\"nom\", \"ddl\"}. Le prompt commence par <tables>, avec un bloc <table nom=\"...\">ddl</table> par table, puis </tables>. Ensuite seulement <instructions> : demande une requête SQL qui compare les deux tables sur la clé cle, et liste les lignes absentes de la cible, les lignes en trop et les écarts sur chaque colonne de colonnes ; demande la requête seule dans des balises <answer>. Le prompt finit par </instructions>.",
      "starter": "def prompt_reco(source, cible, cle, colonnes):\n    # à toi\n    pass\n",
      "tests": "src = {'nom': 'polices_old', 'ddl': 'CREATE TABLE polices_old (num TEXT, prime REAL, statut TEXT)'}\ncib = {'nom': 'polices_new', 'ddl': 'CREATE TABLE polices_new (num TEXT, prime REAL, statut TEXT)'}\np = prompt_reco(src, cib, 'num', ['prime', 'statut'])\nassert p.startswith('<tables>') and p.rstrip().endswith('</instructions>')\nassert '<table nom=\"polices_old\">' in p and '<table nom=\"polices_new\">' in p\nassert p.index('</tables>') < p.index('<instructions>')\nassert src['ddl'] in p and cib['ddl'] in p\ni = p[p.index('<instructions>'):]\nassert 'num' in i and 'prime' in i and 'statut' in i and '<answer>' in i"
     }
    ],
    "pass": 3
   }
  }
 ]
};
