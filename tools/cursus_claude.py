# Génère data/cursus-claude.js : la Voie de Claude (Claude et Claude Code au travail) en 3 grades.
# Faits vérifiés sur la doc officielle (décembre 2026) :
#   code.claude.com/docs/en/{overview,quickstart,memory,settings,permissions,skills,sub-agents,hooks,mcp,commands,best-practices}
#   platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices
#   platform.claude.com/docs/en/agents-and-tools/agent-skills/overview
#   support.claude.com (projets, artifacts, fichiers, connecteurs, recherche web, mémoire, skills, styles)
# Grade 2 : chaque option est insérée dans le fichier, le JSON est parsé, puis un simulateur des règles
# documentées (ordre deny > ask > allow, jokers Bash, chemins, domaines, matchers de hooks, CLI mcp add)
# vérifie que SEULE la bonne option donne le comportement attendu. Grade 3 : solution exécutée contre les tests.
# Usage : python3 tools/cursus_claude.py
import json, subprocess, sys, textwrap, os, re, shlex

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def run(code):
    p = subprocess.run([sys.executable, "-I", "-c", code], capture_output=True, text=True, timeout=60)
    if p.returncode:
        last = [l for l in p.stderr.strip().split("\n") if l][-1]
        return "ERR:" + last
    return p.stdout.rstrip("\n")

D = lambda s: textwrap.dedent(s).strip("\n")
errors = []

# ================= Simulateur des règles documentées =================
def parse_rule(r):
    m = re.fullmatch(r"([A-Za-z_*][\w*-]*)(?:\((.*)\))?", r, re.S)
    return (m.group(1), m.group(2)) if m else (None, None)

def bash_match(spec, cmd):
    # permissions : "*" = n'importe quel texte ; " *" final seul joker = couvre aussi la commande nue ; ":*" final = " *"
    if spec is None or spec == "*":
        return True
    if spec.endswith(":*"):
        spec = spec[:-2] + " *"
    if spec.count("*") == 1 and spec.endswith(" *"):
        p = spec[:-2]
        return cmd == p or cmd.startswith(p + " ")
    rx = "^" + ".*".join(re.escape(x) for x in spec.split("*")) + "$"
    return re.match(rx, cmd, re.S) is not None

def glob_rx(p):
    out, i = "", 0
    while i < len(p):
        if p.startswith("**", i):
            out += ".*"; i += 2
        elif p[i] == "*":
            out += "[^/]*"; i += 1
        else:
            out += re.escape(p[i]); i += 1
    return out

def abs_pattern(spec, root="/work/projet", home="/home/ana"):
    # permissions, « How path patterns match » : //chemin absolu, ~/ maison, /chemin = racine des réglages, ./ ou rien = dossier courant
    if spec.startswith("//"):
        return spec[1:], True
    if spec.startswith("~/"):
        return home + spec[1:], True
    if spec.startswith("/"):
        return root + spec, True
    if spec.startswith("./"):
        return root + spec[1:], True
    if "/" not in spec:
        return spec, False  # nom nu : n'importe quelle profondeur
    return root + "/" + spec, True

def path_match(spec, path, root="/work/projet"):
    if spec is None:
        return True
    full = path if path.startswith("/") else root + "/" + path
    pat, anchored = abs_pattern(spec, root)
    if not anchored:
        return full.startswith(root + "/") and re.fullmatch(glob_rx(pat), full.rsplit("/", 1)[1]) is not None
    return re.fullmatch(glob_rx(pat), full) is not None

def domain_match(spec, host):
    if spec is None:
        return True
    if not spec.startswith("domain:"):
        return False
    d = spec[7:].lower().rstrip(".")
    host = host.lower().rstrip(".")
    if d == "*":
        return True
    if d.startswith("*."):
        return host.endswith(d[1:])
    rx = "^" + "[^.]*".join(re.escape(x) for x in d.split("*")) + "$"
    return re.match(rx, host) is not None

def rule_match(rule, tool, arg, kind):
    rt, spec = parse_rule(rule)
    if rt is None:
        return False
    if rt.startswith("mcp__") or tool.startswith("mcp__"):
        if spec is not None:
            return False  # règle MCP avec parenthèses ignorée
        if "*" in rt:
            if kind == "allow" and not re.match(r"^mcp__[^*_][^*]*?__", rt):
                return False  # joker non ancré sur un serveur : ignoré en allow
            return re.fullmatch(glob_rx(rt).replace("[^/]*", ".*"), tool) is not None
        return tool == rt or tool.startswith(rt + "__")
    if rt != tool:
        return False
    if tool == "Bash":
        return bash_match(spec, arg)
    if tool in ("Read", "Edit"):
        return path_match(spec, arg)
    if tool == "WebFetch":
        return domain_match(spec, arg)
    if tool == "Agent":
        return spec is None or spec == arg
    return spec is None

def decide(settings, tool, arg=""):
    perms = settings.get("permissions", {}) if isinstance(settings, dict) else {}
    for kind in ("deny", "ask", "allow"):
        rules = perms.get(kind, [])
        if not isinstance(rules, list):
            continue
        if any(isinstance(r, str) and rule_match(r, tool, arg, kind) for r in rules):
            return kind
    return "défaut"

def jload(t):
    try:
        return json.loads(t)
    except Exception:
        return None

def frontmatter(text):
    lines = text.split("\n")
    if not lines or lines[0] != "---":
        return None
    try:
        end = lines.index("---", 1)
    except ValueError:
        return None
    fm = {}
    for l in lines[1:end]:
        if ": " in l:
            k, v = l.split(": ", 1)
            fm[k.strip()] = v.strip()
        elif l.endswith(":"):
            fm[l[:-1].strip()] = ""
    return fm

def skill_name_ok(n):
    # Agent Skills : 64 caractères max, minuscules, chiffres, tirets, sans « anthropic » ni « claude »
    return bool(re.fullmatch(r"[a-z0-9-]{1,64}", n)) and "anthropic" not in n and "claude" not in n

def hook_matcher(m, tool):
    if m in ("*", "", None):
        return True
    if re.fullmatch(r"[A-Za-z0-9_\- ,|]+", m):
        return tool in [x.strip() for x in re.split(r"[|,]", m)]
    return re.search(m, tool) is not None

HOOK_EVENTS = {"SessionStart", "UserPromptSubmit", "PreToolUse", "PermissionRequest", "PostToolUse", "PostToolUseFailure",
               "Notification", "SubagentStart", "SubagentStop", "Stop", "StopFailure", "PreCompact", "PostCompact", "SessionEnd"}

def expand(s, env):
    def rep(m):
        name, dflt = m.group(1), m.group(3)
        return env.get(name, dflt if dflt is not None else m.group(0))
    return re.sub(r"\$\{([A-Za-z_][A-Za-z0-9_]*)(:-([^}]*))?\}", rep, s)

def mcp_entry_ok(e):
    t = e.get("type")
    if t in ("http", "sse", "ws", "streamable-http"):
        return isinstance(e.get("url"), str) and e["url"].startswith(("http", "ws", "${"))
    if t in (None, "stdio"):
        return "command" in e and "url" not in e
    return False

MCP_SCOPE_FILE = {"local": "~/.claude.json", "project": ".mcp.json", "user": "~/.claude.json"}

def parse_mcp_add(cmd):
    try:
        t = shlex.split(cmd)
    except ValueError:
        return None
    if t[:3] != ["claude", "mcp", "add"]:
        return None
    t = t[3:]
    o = {"transport": None, "scope": "local", "env": {}, "headers": [], "pos": [], "cmd": None}
    i = 0
    while i < len(t):
        x = t[i]
        if x == "--":
            o["cmd"] = t[i + 1:]
            break
        if x == "--transport":
            o["transport"] = t[i + 1]; i += 2; continue
        if x in ("--scope", "-s"):
            o["scope"] = t[i + 1]; i += 2; continue
        if x == "--header":
            o["headers"].append(t[i + 1]); i += 2; continue
        if x in ("--env", "-e"):
            i += 1
            got = 0
            while i < len(t) and re.fullmatch(r"[A-Za-z_][A-Za-z0-9_]*=.*", t[i]):
                k, v = t[i].split("=", 1); o["env"][k] = v; i += 1; got += 1
            if not got:
                return None
            continue
        if x.startswith("-"):
            return None
        o["pos"].append(x); i += 1
    if o["transport"] not in ("http", "sse", "stdio") or o["scope"] not in MCP_SCOPE_FILE:
        return None
    if o["transport"] in ("http", "sse"):
        if len(o["pos"]) != 2 or not o["pos"][1].startswith("http") or o["cmd"] is not None:
            return None
    else:
        if len(o["pos"]) != 1 or not o["cmd"]:
            return None
    return o

# ================= Grade 1 : comprendre =================
LV1 = ["Claude au quotidien", "Brancher Claude au monde", "Skills, styles et contexte", "Structurer un prompt",
       "Réfléchir, puis coder", "La mémoire du projet", "Plan et permissions", "Sous-agents, skills, hooks",
       "MCP, git et méthode", "Sécurité"]
R = []
def r(lv, title, base, q, options, answer, explain, code=None, verify=None):
    R.append(dict(lv=lv, title=title, base=base, q=q, options=options, answer=answer, explain=explain,
                  code=D(code) if code else None, verify=verify))

r(1, "Les projets", "Un projet est un espace de travail avec son propre historique de chats, une base de connaissances (tes documents) et des instructions. Claude s'appuie sur ces connaissances dans chaque chat du projet.",
  "Tu démarres un chantier de migration et tu veux que Claude connaisse ton mapping et ton glossaire dans tous les chats du chantier. Que fais-tu ?",
  ["Un projet avec le mapping et le glossaire dans ses connaissances", "Tu recolles le mapping au début de chaque chat", "Tu actives la recherche web"], 0,
  "Les connaissances d'un projet servent de contexte à tous ses chats : c'est ton dossier de chantier. La recherche web ne connaît pas ton mapping interne.")
r(1, "Les artifacts", "Un artifact est un contenu que Claude fabrique pour toi et que tu mettrais devant quelqu'un : document, code, page web, tableau de bord, petit outil. Il s'ouvre dans sa propre fenêtre à côté de la conversation et reste privé tant que tu ne le partages pas.",
  "Tu demandes un petit tableau de bord de qualité des données à montrer à ton équipe. Sous quelle forme Claude le livre-t-il ?",
  ["Un artifact, ouvert à côté de la conversation", "Un long message de texte dans le chat", "Un e-mail envoyé directement à l'équipe"], 0,
  "L'artifact est fait pour être retravaillé et partagé. Il démarre privé : c'est toi qui décides de le partager.")
r(1, "Créer des fichiers", "Avec l'exécution de code activée dans les réglages, Claude travaille dans un environnement isolé et peut créer des fichiers Excel, Word, PowerPoint et PDF, ou analyser un CSV que tu lui donnes.",
  "Quel risque la documentation signale-t-elle avec cette fonction ?",
  ["Des instructions cachées dans un fichier ou un site peuvent pousser Claude à envoyer des données", "Claude efface le fichier original après l'avoir lu", "Les fichiers créés sont publics sur internet"], 0,
  "Anthropic conseille de surveiller Claude et de l'arrêter s'il accède à des données de façon inattendue. En assurance ou en banque, ne lui donne que des fichiers anonymisés ou autorisés (RGPD).")

r(2, "Les connecteurs", "Les connecteurs donnent à Claude l'accès à tes applications (Drive, Slack, outil de tickets...) pour y lire des données ou agir. Les connecteurs personnalisés passent par MCP, le Model Context Protocol.",
  "Quel est le bon réflexe avant d'ajouter un connecteur ?",
  ["Ne connecter que des services de confiance dont tu as besoin, et lire les accès demandés", "Tout connecter d'un coup pour que Claude ait le maximum de contexte", "Connecter d'abord, vérifier les droits plus tard"], 0,
  "C'est la consigne de la doc, et le principe du moindre privilège, le même que pour un compte de service sur une base de production.")
r(2, "La recherche web", "La recherche web donne à Claude des informations en temps réel. Chaque réponse cite ses sources pour que tu puisses vérifier.",
  "Claude te résume une nouvelle obligation de l'AI Act grâce à la recherche web. Que fais-tu avant de l'écrire dans un livrable ?",
  ["J'ouvre les sources citées et je vérifie", "Rien : la recherche web garantit l'exactitude", "Je repose la question pour voir si la réponse change"], 0,
  "Les citations sont là pour être lues. Un BA qui cite une source vérifiée vaut plus qu'un BA qui recopie un résumé.")
r(2, "La mémoire", "Claude peut retenir des sujets d'un chat à l'autre, et chaque projet a sa propre mémoire. Un chat incognito n'est enregistré ni dans la mémoire ni dans l'historique.",
  "Tu veux poser une question ponctuelle que Claude ne doit pas retenir. Quelle option ?",
  ["Un chat incognito", "Un nouveau projet", "Le style Concise"], 0,
  "Incognito : rien en mémoire, rien dans l'historique. Un projet, lui, garde sa propre mémoire.")

r(3, "Les skills", "Un skill est un dossier d'instructions, de scripts et de ressources que Claude charge seulement quand la tâche s'y prête. Au départ, seuls son nom et sa description occupent le contexte.",
  "Pourquoi la description d'un skill est-elle si importante ?",
  ["C'est grâce à elle que Claude décide quand charger le skill", "Elle devient le titre des fichiers créés", "Elle sert de mot de passe pour activer le skill"], 0,
  "Chargement progressif : la description est toujours visible, le reste n'arrive qu'au besoin. Une description floue, c'est un skill jamais utilisé.")
r(3, "Les styles", "Les styles changent la façon dont Claude communique : plus concis, plus formel, plus explicatif. Tu peux aussi créer un style à partir d'un exemple de ton écriture.",
  "Tu veux que Claude rédige tes comptes rendus avec ton ton à toi. Que fais-tu ?",
  ["Je crée un style personnalisé à partir d'un de mes comptes rendus", "Je choisis le style Formal et c'est tout", "Je branche mes comptes rendus via un connecteur"], 0,
  "Claude analyse ton exemple et en tire un style qui te ressemble. Tu gardes la main sur le fond.")
r(3, "Le test du collègue", "Vois Claude comme un collègue brillant mais nouveau, qui ne connaît pas tes habitudes. Donne le contexte et la raison de tes consignes : plus tu es précis, meilleur est le résultat.",
  "Lequel de ces prompts est le meilleur ?",
  ["Compte les contrats actifs (statut = 'A') par produit dans la table contrats, du plus grand au plus petit : c'est pour le contrôle de volumes de la migration", "Fais-moi une requête sur les contrats", "Tu es un expert SQL. Requête contrats. Vite."], 0,
  "Le test de la doc : montre ton prompt à un collègue sans contexte. S'il est perdu, Claude le sera aussi. La raison (contrôle de volumes) l'aide à viser juste.")

r(4, "Des exemples", "Quelques exemples bien choisis guident le format et le ton. La doc conseille 3 à 5 exemples variés, entourés de balises <example> (et <examples> autour).",
  "Pourquoi entourer tes exemples de balises <example> ?",
  ["Pour que Claude les distingue des instructions", "Parce que sans balise Claude ignore les exemples", "Pour que Claude les recopie mot pour mot"], 0,
  "Les balises séparent ce qui est exemple de ce qui est consigne. Varie-les pour qu'il ne copie pas un détail par accident.")
r(4, "Dire quoi faire", "Pour contrôler le format, dis à Claude ce qu'il doit faire plutôt que ce qu'il ne doit pas faire.",
  "Tu veux un tableau et pas de longues phrases. Quelle consigne suit ce conseil ?",
  ["Réponds avec un tableau à 3 colonnes : colonne source, colonne cible, règle de transformation", "Ne fais pas de longues phrases", "SURTOUT PAS DE TEXTE"], 0,
  "Une consigne positive et précise donne un format fiable. C'est aussi plus facile à relire pour toi.")
r(4, "Les balises XML", "Des balises comme <context>, <data> ou <instructions> découpent un prompt qui mélange consignes, contexte et données. Choisis des noms clairs et garde-les d'un prompt à l'autre.",
  "Qu'apportent ces balises ?",
  ["Claude sait sans ambiguïté ce qui est contexte, donnée ou consigne", "Elles rendent le prompt exécutable comme du code", "Elles obligent Claude à répondre en XML"], 0,
  "C'est le pont avec ton métier : séparer la donnée de la règle, comme dans une spec de mapping propre.",
  code="""
  <context>Migration des polices auto vers le nouveau système.</context>
  <data>
  colonnes source : POL_NUM, POL_DT_EFF, POL_PRIME
  </data>
  <instructions>Propose un nom cible en snake_case pour chaque colonne.</instructions>
  """)

r(5, "Laisser réfléchir", "Sur un problème difficile, laisse Claude réfléchir avant de répondre, et demande la réponse finale dans des balises <answer> pour la récupérer facilement. Une consigne générale comme « réfléchis bien » marche souvent mieux qu'un plan détaillé imposé.",
  "Tu veux une analyse d'écarts fiable et une réponse facile à extraire. Quel prompt ?",
  ["Réfléchis bien au problème, puis donne la requête finale dans des balises <answer>", "Réponds uniquement par la requête, sans réfléchir", "Suis exactement ces 25 étapes que j'ai écrites"], 0,
  "La doc : une consigne générale donne souvent un meilleur raisonnement qu'un plan prescrit, et <answer> sépare le résultat du raisonnement.")
r(5, "C'est quoi, Claude Code ?", "Claude Code est un outil de code agentique : il lit ta base de code, modifie des fichiers, lance des commandes et se branche à tes outils. Il tourne dans le terminal, dans VS Code et JetBrains, dans l'appli de bureau et dans le navigateur.",
  "Quelle est la grande différence avec un chat classique ?",
  ["Il agit dans ton projet : il lit les fichiers, les modifie et exécute des commandes", "Il ne fait que répondre en texte, comme le chat", "Il ne comprend que le Python"], 0,
  "C'est un collègue qui touche au code. D'où l'importance des permissions et de la relecture, qu'on verra plus loin.")
r(5, "Installer et lancer", "On l'installe avec la commande officielle, puis on lance claude depuis le dossier du projet. Au premier lancement, il demande de se connecter.",
  "Pourquoi faire cd dans le dossier du projet avant de taper claude ?",
  ["Claude Code travaille dans le dossier où tu le lances", "Sinon l'installation échoue", "Pour que Claude ait accès à internet"], 0,
  "Le dossier de lancement est son dossier de travail : c'est là qu'il lit le code, le CLAUDE.md et les réglages du projet.",
  code="""
  curl -fsSL https://claude.ai/install.sh | bash
  cd ~/projets/migration-crm
  claude
  """)

r(6, "CLAUDE.md", "CLAUDE.md contient des instructions que Claude Code charge au début de chaque session : commandes de test, conventions, pièges. Le fichier du projet (./CLAUDE.md ou .claude/CLAUDE.md) se partage via git ; tes notes perso vont dans CLAUDE.local.md, gardé hors de git.",
  "Qu'est-ce qui a le plus sa place dans le CLAUDE.md d'un projet de migration ?",
  ["La commande exacte pour lancer les tests de réconciliation", "Le mot de passe de la base de recette", "Le compte rendu de toutes les réunions"], 0,
  "La doc : y mettre ce que Claude ne peut pas deviner en lisant le code, comme les commandes pour vérifier son travail. Un mot de passe n'a rien à faire dans un fichier commité.")
r(6, "/init", "/init analyse ta base de code et génère un premier CLAUDE.md (commandes, tests, conventions). Si le fichier existe déjà, il propose des améliorations au lieu de l'écraser.",
  "Tu lances /init sur un projet qui a déjà un CLAUDE.md. Que se passe-t-il ?",
  ["Claude propose des améliorations sans écraser le fichier", "Le fichier est remplacé par une version neuve", "/init refuse de démarrer"], 0,
  "Tu complètes ensuite avec ce que Claude ne découvrirait pas seul : règles métier, pièges du système source.")
r(6, "Les commandes /", "Les commandes qui commencent par / pilotent la session. /clear démarre une conversation vide ; /compact résume la conversation pour libérer de la place.",
  "Tu passes d'un bug d'import CSV à une tâche sans aucun rapport. Le bon réflexe ?",
  ["/clear, puis un prompt neuf", "Continuer dans la même conversation", "/compact pour garder les deux sujets"], 0,
  "La doc recommande /clear entre deux tâches sans lien : la nouvelle tâche ne traîne pas l'historique de l'ancienne.")

r(7, "Le mode plan", "En mode plan, Claude lit les fichiers et lance des commandes en lecture seule pour explorer, mais ne modifie pas tes fichiers sources. On y entre avec /plan ou en changeant de mode avec Shift+Tab.",
  "Quand l'utiliser ?",
  ["Avant un gros changement, pour valider l'approche avant toute modification", "Pour corriger plus vite une faute de frappe", "Pour que Claude pousse sur git sans demander"], 0,
  "Explorer, planifier, puis coder : comme une analyse d'impact avant une migration.")
r(7, "allow, ask, deny", "Les règles de permission se rangent dans trois listes : allow (sans demander), ask (toujours demander), deny (interdit). Elles sont évaluées dans l'ordre deny, puis ask, puis allow : la première qui correspond décide, même si une règle allow est plus précise.",
  "Claude veut lancer aws s3 ls. Résultat ?",
  ["Refusé : la règle deny passe avant", "Autorisé : la règle allow est plus précise", "Claude te demande"], 0,
  "Une règle allow ne peut pas creuser une exception dans une règle deny. Pour un accès fin, écris un deny plus étroit.",
  code="""
  {
    "permissions": {
      "allow": ["Bash(aws s3 ls)"],
      "deny": ["Bash(aws *)"]
    }
  }
  """, verify=lambda: decide({"permissions": {"allow": ["Bash(aws s3 ls)"], "deny": ["Bash(aws *)"]}}, "Bash", "aws s3 ls") == "deny")
r(7, "Quel fichier de réglages ?", "~/.claude/settings.json vaut pour tous tes projets. .claude/settings.json se commite et s'applique à toute l'équipe. .claude/settings.local.json est ton réglage perso pour ce projet, gardé hors de git.",
  "Tu veux interdire la lecture du dossier secrets/ pour toute l'équipe du projet. Quel fichier ?",
  [".claude/settings.json", ".claude/settings.local.json", "~/.claude/settings.json"], 0,
  "Le fichier partagé du projet est commité : chaque collègue reçoit la règle. Les règles deny y valent tout de suite.")

r(8, "Les sous-agents", "Un sous-agent travaille dans sa propre fenêtre de contexte, avec son prompt système et ses outils. On le décrit dans un fichier Markdown avec un en-tête YAML (name et description obligatoires), dans .claude/agents/. Claude Code en fournit déjà, comme Explore qui cherche dans le code sans le modifier.",
  "Pourquoi confier une grosse recherche dans le code à un sous-agent ?",
  ["Elle se fait dans son propre contexte et ta conversation principale reste légère", "Parce qu'un sous-agent ne consomme rien", "Parce que seul un sous-agent peut lire des fichiers"], 0,
  "Il revient avec un résumé, pas avec les 200 fichiers lus. La doc précise que ses requêtes comptent quand même dans ton usage.")
r(8, "Un skill dans Claude Code", "Un skill de projet vit dans .claude/skills/<nom>/SKILL.md : un en-tête YAML entre deux lignes --- (avec surtout une description), puis les instructions. Tu le lances avec /<nom>, ou Claude le charge quand ta demande correspond à la description.",
  "Tu as créé .claude/skills/controle-volumes/SKILL.md. Comment le lances-tu toi-même ?",
  ["/controle-volumes", "claude skill controle-volumes", "@controle-volumes"], 0,
  "Sans champ name, le nom vient du dossier. Une procédure d'équipe (contrôle de volumes, revue de mapping) devient un geste.")
r(8, "Les hooks", "Un hook lance ta commande à un moment précis : avant un outil (PreToolUse), après (PostToolUse), quand Claude veut s'arrêter (Stop)... C'est Claude Code qui l'exécute, pas le modèle : ça arrive à chaque fois.",
  "Tu veux que le formateur tourne après CHAQUE modification de fichier, sans exception. Quel outil ?",
  ["Un hook PostToolUse sur Edit|Write", "Une ligne dans CLAUDE.md", "Un skill"], 0,
  "La doc distingue ce que Claude décide (prompt, CLAUDE.md, skills) de ce que Claude Code impose (hooks, règles deny).",
  code="""
  {
    "hooks": {
      "PostToolUse": [
        {
          "matcher": "Edit|Write",
          "hooks": [{ "type": "command", "command": "npx prettier --write ..." }]
        }
      ]
    }
  }
  """)

r(9, "MCP", "MCP (Model Context Protocol) est un standard ouvert pour brancher l'IA sur des sources de données et des outils. On ajoute un serveur avec claude mcp add ; en portée projet, il est écrit dans .mcp.json et partagé avec l'équipe.",
  "Tu veux que toute l'équipe ait le même serveur MCP de catalogue de données. Où le déclarer ?",
  ["Dans .mcp.json à la racine du projet (portée project)", "Dans ton ~/.claude.json (portée local)", "Dans CLAUDE.md"], 0,
  "La portée local, par défaut, reste chez toi. Claude Code demande une approbation avant d'utiliser un serveur venu d'un .mcp.json : sécurité oblige.")
r(9, "Git et revue", "Claude Code travaille directement avec git : il prépare les commits, écrit les messages, crée les branches. /diff montre les changements, /review relit le diff.",
  "Claude a fini une modification. Que fais-tu avant de commiter ?",
  ["Je relis le diff (/diff) et je lance une revue", "Je commite directement : il a dit que c'était fini", "Je supprime la branche pour repartir proprement"], 0,
  "Tu restes responsable du code livré. Relire le diff, c'est comme relire un mapping avant une mise en production.")
r(9, "Donne-lui un test", "Claude s'arrête quand le travail a l'air fini. S'il a un test à lancer, il sait si c'est VRAIMENT fini : donne-lui des tâches précises et un moyen de vérifier, puis demande la preuve (la commande et sa sortie).",
  "Quel prompt suit cette méthode ?",
  ["Corrige le calcul de prime dans transfo.py, lance tests/test_reco.py et continue jusqu'à ce qu'il passe", "Améliore tout le projet", "Corrige le bug, je te fais confiance"], 0,
  "Petite tâche, critère de fin clair, preuve. En data, ton test de réconciliation est la meilleure définition de « fini ».")

r(10, "Un guide, pas une loi", "Claude traite CLAUDE.md comme du contexte, pas comme une configuration imposée. Ce qui doit arriver à chaque fois va dans un hook, une règle deny ou un réglage géré : les règles deny tiennent dans tous les modes.",
  "Tu ne veux JAMAIS que Claude lise le fichier .env. Où est la protection la plus sûre ?",
  ["Une règle deny Read(./.env) dans .claude/settings.json", "Une ligne « Ne lis jamais .env » dans CLAUDE.md", "La même ligne en MAJUSCULES dans CLAUDE.md"], 0,
  "Les permissions sont appliquées par Claude Code, pas par le modèle. Mettre IMPORTANT en majuscules ne transforme pas un conseil en règle.")
r(10, "Pas de secret dans les fichiers", "Un .mcp.json se commite : n'y écris jamais un jeton en clair. La doc permet ${VAR} ou ${VAR:-défaut} pour lire une variable d'environnement.",
  "Quelle ligne d'en-tête est la bonne dans un .mcp.json partagé ?",
  ["\"Authorization\": \"Bearer ${DWH_TOKEN}\"", "\"Authorization\": \"Bearer sk-live-8f2a9c\"", "\"Authorization\": \"Bearer DWH_TOKEN\""], 0,
  "Le jeton reste dans ton environnement, le fichier commité n'a que le nom de la variable. Même logique que pour un mot de passe de base dans un script de migration.")
r(10, "Le moins de droits possible", "Le mode bypassPermissions saute les demandes d'autorisation : la doc le réserve aux environnements isolés (conteneur, VM). Ailleurs, autorise seulement les commandes précises dont Claude a besoin.",
  "Quelle configuration respecte le moindre privilège ?",
  ["\"allow\": [\"Bash(npm run test *)\"]", "\"allow\": [\"Bash\"]", "\"defaultMode\": \"bypassPermissions\" sur ton poste de travail"], 0,
  "Bash tout court autorise toutes les commandes. Une règle étroite suffit pour lancer les tests. C'est le même principe que les droits d'un compte de migration.")

XR = []
def xr(q, options, answer, code=None, verify=None):
    XR.append(dict(q=q, options=options, answer=answer, code=D(code) if code else None, verify=verify))
xr("Hier tu as travaillé avec Claude Code dans ce dossier. Quelle commande reprend la conversation la plus récente ?", ["claude -c", "claude -p", "claude /init"], 0)
xr("Tu veux des consignes perso pour ce projet (ton URL de bac à sable) sans les commiter. Quel fichier ?", ["CLAUDE.local.md, hors de git", "CLAUDE.md à la racine", ".mcp.json"], 0)
xr("Claude veut lancer npm run deploy prod. Résultat ?", ["Il te demande", "Il le lance sans demander", "C'est interdit"], 0,
   code='{\n  "permissions": {\n    "allow": ["Bash(npm run *)"],\n    "ask": ["Bash(npm run deploy *)"]\n  }\n}',
   verify=lambda: decide({"permissions": {"allow": ["Bash(npm run *)"], "ask": ["Bash(npm run deploy *)"]}}, "Bash", "npm run deploy prod") == "ask")
xr("Laquelle de ces commandes passe sans demander grâce à cette règle ?", ["git log --oneline", "git push origin main", "git commit -m 'fix'"], 0,
   code='{\n  "permissions": {\n    "allow": ["Bash(git log *)"]\n  }\n}',
   verify=lambda: [decide({"permissions": {"allow": ["Bash(git log *)"]}}, "Bash", c) for c in ("git log --oneline", "git push origin main", "git commit -m 'fix'")] == ["allow", "défaut", "défaut"])
xr("Où est écrit un serveur MCP ajouté avec --scope project ?", [".mcp.json à la racine du projet", "~/.claude.json", "CLAUDE.md"], 0)
xr("À quoi sert le sous-agent intégré Explore ?", ["Chercher et analyser dans le code, sans modifier de fichier", "Déployer en production", "Écrire les messages de commit"], 0)
xr("Un hook Stop lance les tests et sort avec le code 2 s'ils échouent. Effet ?", ["Claude ne peut pas terminer : il reçoit l'erreur et continue à corriger", "Claude s'arrête immédiatement", "Les tests sont ignorés"], 0)
xr("Tu ne veux pas de puces dans ton résumé. Quelle consigne suit la doc ?", ["Rédige le résumé en paragraphes de prose fluides", "N'utilise surtout pas de puces", "PAS DE PUCES !!!"], 0)
xr("Dans un projet, quelle mémoire Claude utilise-t-il ?", ["Celle du projet, plus ta mémoire hors projets", "Celle de tous tes projets mélangés", "Aucune, jamais"], 0)
xr("Pour quel cadre la doc réserve-t-elle le mode bypassPermissions ?", ["Un environnement isolé, comme un conteneur ou une VM", "Ton poste de travail habituel", "Les projets en production"], 0)
xr("Combien d'exemples la doc conseille-t-elle de mettre dans un prompt pour guider le format ?", ["3 à 5 exemples variés", "Un seul, toujours le même", "Au moins 50"], 0)
xr("Quelle règle met un CLAUDE.md dans de bonnes conditions ?", ["Court, avec ce que Claude ne peut pas deviner en lisant le code", "Le plus long possible, avec tout le wiki de l'équipe", "Uniquement des consignes en MAJUSCULES"], 0)

# ================= Grade 2 : compléter =================
LV2 = ["settings.json, la base", "Règles Bash", "Règles de fichiers", "Ordre et portée", "Web, MCP et sous-agents",
       ".mcp.json", "claude mcp add", "SKILL.md", "Sous-agents", "Hooks"]
C = []
def c(lv, title, base, code, want, options, answer, explain, check, q="Que mets-tu à la place de ___ ?"):
    C.append(dict(lv=lv, title=title, base=base, code=D(code), want=want, options=options, answer=answer, explain=explain, check=check, q=q))

def J(pred):
    def f(t):
        o = jload(t)
        if o is None:
            return False
        try:
            return bool(pred(o))
        except Exception:
            return False
    return f

c(1, "La clé permissions", "Les règles se rangent sous la clé permissions d'un settings.json, dans des listes allow, ask et deny.",
  """
  {
    "___": {
      "allow": ["Bash(npm run lint)"]
    }
  }
  """, "Claude lance npm run lint sans te demander.", ["permissions", "allow", "rules"], 0,
  "Sans la clé permissions, Claude Code ne trouve pas tes règles. Doc : « Each entry under permissions is a rule ».",
  J(lambda o: decide(o, "Bash", "npm run lint") == "allow"))
c(1, "Une liste de règles", "allow, ask et deny attendent une LISTE de règles entre crochets, même s'il n'y en a qu'une.",
  """
  {
    "permissions": {
      "deny": ___
    }
  }
  """, "Claude ne peut pas lire le fichier .env.", ["[\"Read(./.env)\"]", "\"Read(./.env)\"", "{\"Read(./.env)\"}"], 0,
  "Un texte seul n'est pas une liste, et des accolades sans clé ne sont pas du JSON valide.",
  J(lambda o: decide(o, "Read", ".env") == "deny"))
c(1, "JSON strict", "Un settings.json est du JSON strict : un commentaire // ou une virgule en trop est une erreur de syntaxe.",
  """
  {
    "permissions": {
      "allow": ["Bash(npm run test *)"___
    }
  }
  """, "Un fichier valide : npm run test passe sans demander.", ["]", "],", "] // tests"], 0,
  "La doc le dit : « a // comment or a trailing comma is a syntax error ». Claude Code signale alors une Settings Error au démarrage.",
  J(lambda o: decide(o, "Bash", "npm run test") == "allow"))

c(2, "Une famille de commandes", "Dans une règle Bash, * remplace n'importe quel texte. Une règle sans * ne vise qu'une commande exacte.",
  """
  {
    "permissions": {
      "allow": ["Bash(npm run ___)"]
    }
  }
  """, "npm run build et npm run test passent sans demander, npm install demande toujours.", ["*", "build", "install *"], 0,
  "Bash(npm run *) couvre tous les scripts npm. Bash(npm run build) ne vise que cette commande exacte.",
  J(lambda o: decide(o, "Bash", "npm run build") == "allow" and decide(o, "Bash", "npm run test") == "allow" and decide(o, "Bash", "npm install") != "allow"))
c(2, "L'espace avant *", "L'espace avant un * final fait partie de la règle. Bash(ls *) couvre ls et ls -la, mais pas lsof.",
  """
  {
    "permissions": {
      "allow": ["Bash(ls___)"]
    }
  }
  """, "ls et ls -la passent, mais pas lsof.", [" *", "*", " "], 0,
  "Doc : Bash(ls*) sans espace couvre aussi lsof. Un détail qui change ce que Claude peut lancer.",
  J(lambda o: decide(o, "Bash", "ls") == "allow" and decide(o, "Bash", "ls -la") == "allow" and decide(o, "Bash", "lsof") != "allow"))
c(2, "Bloquer git push", "Mets le * APRÈS la sous-commande : Bash(git push *) vise git push, Bash(git *) vise toutes les commandes git.",
  """
  {
    "permissions": {
      "deny": ["Bash(___)"]
    }
  }
  """, "git push origin main est interdit, git status reste possible.", ["git push *", "git *", "push"], 0,
  "Ce qui précède le premier * limite la règle. Bash(git *) bloquerait aussi git status et git diff.",
  J(lambda o: decide(o, "Bash", "git push origin main") == "deny" and decide(o, "Bash", "git status") != "deny"))

c(3, "Protéger .env", "Pour empêcher Claude de lire un fichier, on écrit une règle deny Read sur son chemin.",
  """
  {
    "permissions": {
      "deny": ["___(./.env)"]
    }
  }
  """, "Claude ne peut pas lire .env.", ["Read", "Edit", "Bash"], 0,
  "Read(./.env) bloque la lecture. Edit ne bloquerait que la modification. C'est l'exemple « Exclude sensitive files » de la doc.",
  J(lambda o: decide(o, "Read", ".env") == "deny"))
c(3, "Tout un dossier", "Les chemins suivent la syntaxe gitignore : ** couvre tout, à n'importe quelle profondeur.",
  """
  {
    "permissions": {
      "deny": ["Read(./secrets/___)"]
    }
  }
  """, "Tout le dossier secrets, sous-dossiers compris, est illisible.", ["**", "", "*.txt"], 0,
  "Read(./secrets/**) est l'exemple de la doc. *.txt laisserait passer secrets/prod/cle.pem.",
  J(lambda o: decide(o, "Read", "secrets/db.txt") == "deny" and decide(o, "Read", "secrets/prod/cle.pem") == "deny"))
c(3, "Un chemin absolu", "// = chemin absolu depuis la racine du disque. Un seul / part de l'emplacement du fichier de réglages, pas de la racine.",
  """
  {
    "permissions": {
      "deny": ["Read(___)"]
    }
  }
  """, "Le dossier absolu /data/prod est illisible, quel que soit le projet.", ["//data/prod/**", "/data/prod/**", "./data/prod/**"], 0,
  "Piège documenté : /Users/alice/file n'est PAS absolu. Il faut //Users/alice/file.",
  J(lambda o: decide(o, "Read", "/data/prod/clients.csv") == "deny"))

c(4, "deny gagne toujours", "Ordre d'évaluation : deny, puis ask, puis allow. La première règle qui correspond décide.",
  """
  {
    "permissions": {
      "allow": ["Bash(aws s3 ls)"],
      "___": ["Bash(aws *)"]
    }
  }
  """, "aws s3 ls est bloqué malgré la règle allow plus précise.", ["deny", "ask", "allow"], 0,
  "Doc : « An allow rule can't carve an exception out of a deny rule ».",
  J(lambda o: decide(o, "Bash", "aws s3 ls") == "deny"))
c(4, "ask passe avant allow", "Une règle ask demande toujours confirmation, même si une règle allow plus précise correspond aussi.",
  """
  {
    "permissions": {
      "allow": ["Bash(git push origin dev)"],
      "___": ["Bash(git push *)"]
    }
  }
  """, "Claude te demande avant chaque git push, même vers dev.", ["ask", "deny", "allow"], 0,
  "Même logique que deny : la spécificité ne change pas l'ordre deny, ask, allow.",
  J(lambda o: decide(o, "Bash", "git push origin dev") == "ask"))
SCOPES = {".claude/settings.local.json": ("moi", "ce projet", "hors git"), ".claude/settings.json": ("équipe", "ce projet", "commité"),
          "~/.claude/settings.json": ("moi", "tous les projets", "hors git")}
c(4, "Le fichier perso du projet", "Trois fichiers, trois portées : utilisateur (~/.claude/settings.json), projet partagé (.claude/settings.json), projet local (.claude/settings.local.json).",
  """
  // Fichier : ___
  {
    "permissions": { "allow": ["Bash(make reco-local)"] }
  }
  """, "Une règle pour toi seul, dans ce projet seulement, jamais commitée.", [".claude/settings.local.json", ".claude/settings.json", "~/.claude/settings.json"], 0,
  "Le fichier local passe au-dessus du fichier partagé pour toi, et Claude Code le garde hors de tes commits quand il le crée.",
  lambda t: SCOPES.get(t.split("\n")[0].replace("// Fichier : ", "")) == ("moi", "ce projet", "hors git"))

c(5, "Un domaine web", "WebFetch(domain:...) vise les pages d'un domaine précis.",
  """
  {
    "permissions": {
      "allow": ["WebFetch(___)"]
    }
  }
  """, "Claude lit docs.python.org sans te demander.", ["domain:docs.python.org", "https://docs.python.org", "docs.python.org"], 0,
  "Le préfixe domain: est obligatoire : la règle se compare au nom d'hôte de l'URL.",
  J(lambda o: decide(o, "WebFetch", "docs.python.org") == "allow"))
c(5, "Un serveur MCP entier", "mcp__<serveur>__* vise tous les outils d'un serveur MCP. Un joker non ancré comme mcp__* est ignoré dans allow.",
  """
  {
    "permissions": {
      "allow": ["___"]
    }
  }
  """, "Tous les outils du serveur MCP dwh passent sans demander, ceux des autres serveurs non.", ["mcp__dwh__*", "mcp__*", "dwh"], 0,
  "Doc : « An unanchored allow glob such as \"mcp__*\" is skipped ». Le nom du serveur doit être écrit en clair.",
  J(lambda o: decide(o, "mcp__dwh__run_query") == "allow" and decide(o, "mcp__crm__delete") != "allow"))
c(5, "Bloquer un sous-agent", "Agent(Nom) vise un sous-agent précis, par exemple Agent(Explore) ou Agent(Plan).",
  """
  {
    "permissions": {
      "deny": ["Agent(___)"]
    }
  }
  """, "Claude ne peut plus lancer le sous-agent Explore, Plan reste possible.", ["Explore", "Plan", "general-purpose"], 0,
  "C'est l'exemple exact de la doc pour retirer un sous-agent.",
  J(lambda o: decide(o, "Agent", "Explore") == "deny" and decide(o, "Agent", "Plan") != "deny"))

c(6, "La clé racine", "Un .mcp.json déclare ses serveurs sous la clé mcpServers.",
  """
  {
    "___": {
      "crm": { "type": "http", "url": "https://mcp.exemple.be/mcp" }
    }
  }
  """, "Le serveur crm est déclaré pour tout le projet.", ["mcpServers", "servers", "mcp"], 0,
  "C'est le format de la doc pour la portée project.",
  J(lambda o: all(mcp_entry_ok(e) for e in o["mcpServers"].values()) and "crm" in o["mcpServers"]))
c(6, "Le type d'un serveur distant", "Un serveur distant a un type (http) et une url. Une entrée avec url mais sans type est lue comme stdio : erreur de configuration.",
  """
  {
    "mcpServers": {
      "crm": { "type": "___", "url": "https://mcp.exemple.be/mcp" }
    }
  }
  """, "Un serveur distant joint en HTTP.", ["http", "stdio", "url"], 0,
  "stdio lance un programme local avec command : une url n'y a pas de sens.",
  J(lambda o: mcp_entry_ok(o["mcpServers"]["crm"]) and o["mcpServers"]["crm"]["type"] == "http"))
c(6, "Un jeton hors du fichier", "Dans .mcp.json, ${VAR} est remplacé par la variable d'environnement VAR. ${VAR:-défaut} donne une valeur de secours.",
  """
  {
    "mcpServers": {
      "dwh": {
        "type": "http",
        "url": "https://dwh.exemple.be/mcp",
        "headers": { "Authorization": "Bearer ___" }
      }
    }
  }
  """, "Le jeton vient de ta variable d'environnement DWH_TOKEN, jamais écrit dans le fichier commité.", ["${DWH_TOKEN}", "$DWH_TOKEN", "sk-live-8f2a9c"], 0,
  "Seules les formes ${VAR} et ${VAR:-défaut} sont documentées. Un jeton en clair dans un fichier commité est une fuite.",
  J(lambda o: expand(o["mcpServers"]["dwh"]["headers"]["Authorization"], {"DWH_TOKEN": "XYZ"}) == "Bearer XYZ"))

c(7, "Ajouter un serveur HTTP", "claude mcp add --transport http <nom> <url> ajoute un serveur distant.",
  "claude mcp add --transport ___ notion https://mcp.notion.com/mcp",
  "Le serveur distant notion est ajouté.", ["http", "stdio", "web"], 0,
  "stdio attend une commande locale après --, et web n'est pas un transport.",
  lambda t: (lambda o: o is not None and o["transport"] == "http")(parse_mcp_add(t)))
c(7, "Le séparateur --", "Pour un serveur local (stdio), -- sépare les options de Claude de la commande qui lance le serveur.",
  "claude mcp add --transport stdio airtable ___ npx -y airtable-mcp-server",
  "Tout ce qui suit est passé tel quel au serveur.", ["--", "-", "="], 0,
  "Doc : « Everything after -- is passed to the server untouched ». Sans lui, -y serait lu comme une option de Claude.",
  lambda t: (lambda o: o is not None and o["cmd"] == ["npx", "-y", "airtable-mcp-server"])(parse_mcp_add(t)))
c(7, "Partager avec l'équipe", "--scope choisit où le serveur est rangé : local (par défaut, pour toi), project (.mcp.json, pour l'équipe), user (pour tous tes projets).",
  "claude mcp add --transport http --scope ___ catalogue https://mcp.exemple.be/mcp",
  "Le serveur est écrit dans .mcp.json et partagé avec l'équipe.", ["project", "local", "user"], 0,
  "local et user sont rangés dans ton ~/.claude.json, que personne d'autre ne voit.",
  lambda t: (lambda o: o is not None and MCP_SCOPE_FILE[o["scope"]] == ".mcp.json")(parse_mcp_add(t)))

SK = "___\nname: reco-migration\ndescription: Compare les volumes source et cible. À utiliser quand on demande une réconciliation.\n---\n\nCompte les lignes par table des deux côtés et liste les écarts."
c(8, "L'en-tête YAML", "Le frontmatter d'un SKILL.md est entre deux lignes ---, et la première ligne du fichier doit être ---.",
  SK, "Claude Code lit le nom et la description du skill.", ["---", "```yaml", "# reco-migration"], 0,
  "Doc : « Claude Code reads the frontmatter only when the opening --- is the file's first line ».",
  lambda t: frontmatter(t) is not None and frontmatter(t).get("name") == "reco-migration")
c(8, "Un nom valide", "Pour un Agent Skill, name fait 64 caractères au plus : minuscules, chiffres et tirets, sans les mots réservés anthropic ni claude.",
  "---\nname: ___\ndescription: Compare les volumes source et cible. À utiliser quand on demande une réconciliation.\n---",
  "Un nom accepté partout.", ["reco-migration", "Reco Migration", "claude-reco"], 0,
  "Pas de majuscules ni d'espaces, et claude est un mot réservé.",
  lambda t: (lambda f: f is not None and skill_name_ok(f.get("name", "")))(frontmatter(t)))
c(8, "Une description qui déclenche", "La description dit ce que fait le skill ET quand l'utiliser : c'est elle qui fait que Claude le charge au bon moment.",
  "---\nname: reco-migration\ndescription: ___\n---",
  "Claude charge le skill dès que tu parles de réconciliation.",
  ["Compare les volumes source et cible. À utiliser quand on demande une réconciliation.", "Skill de réconciliation", ""], 0,
  "Doc Agent Skills : « The description must include both what the Skill does and when Claude should use it ». Vide, elle est refusée.",
  lambda t: (lambda f: f is not None and 0 < len(f.get("description", "")) <= 1024 and "quand" in f.get("description", "").lower())(frontmatter(t)))

AGENT_FIELDS_MODEL = {"sonnet", "opus", "haiku", "inherit"}
ALL_TOOLS = {"Read", "Grep", "Glob", "Edit", "Write", "Bash"}
c(9, "Où ranger un sous-agent", "Les sous-agents de projet vivent dans .claude/agents/ (à commiter), les tiens dans ~/.claude/agents/.",
  "Fichier : ___/reviewer-sql.md", "Un sous-agent de projet, partagé avec l'équipe.", [".claude/agents", ".claude/skills", ".claude/commands"], 0,
  "skills et commands rangent des skills et des commandes, pas des sous-agents.",
  lambda t: t.split(" : ")[1].rsplit("/", 1)[0] == ".claude/agents")
c(9, "Limiter les outils", "Le champ tools liste les outils permis, séparés par des virgules. S'il est absent, le sous-agent hérite de tous les outils.",
  "---\nname: reviewer-sql\ndescription: Relit les scripts SQL de migration. À utiliser après chaque nouveau script.\ntools: ___\n---",
  "Le sous-agent peut lire et chercher, mais jamais modifier un fichier.", ["Read, Grep, Glob", "Read, Edit, Grep", "*"], 0,
  "Un relecteur n'a pas besoin d'écrire : moindre privilège. Edit lui permettrait de modifier le code.",
  lambda t: (lambda f: f is not None and (lambda s: s <= ALL_TOOLS and "Read" in s and not s & {"Edit", "Write"})({x.strip() for x in f.get("tools", "").split(",") if x.strip()} or ALL_TOOLS))(frontmatter(t)))
c(9, "Le modèle du sous-agent", "model accepte sonnet, opus, haiku, un identifiant complet, ou inherit pour reprendre le modèle de la conversation.",
  "---\nname: reviewer-sql\ndescription: Relit les scripts SQL de migration. À utiliser après chaque nouveau script.\nmodel: ___\n---",
  "Le sous-agent utilise le même modèle que ta conversation principale.", ["inherit", "sonnet", "same"], 0,
  "same n'existe pas ; sonnet imposerait un modèle précis.",
  lambda t: (lambda f: f is not None and f.get("model") == "inherit")(frontmatter(t)))

c(10, "Après chaque modification", "Un hook se range sous hooks, puis le nom de l'événement, puis un matcher et une liste de commandes.",
  """
  {
    "hooks": {
      "___": [
        {
          "matcher": "Edit|Write",
          "hooks": [{ "type": "command", "command": "npx prettier --write ." }]
        }
      ]
    }
  }
  """, "Le formateur tourne APRÈS chaque modification de fichier.", ["PostToolUse", "PreToolUse", "Stop"], 0,
  "PreToolUse tournerait avant la modification, Stop seulement à la fin du tour.",
  J(lambda o: "PostToolUse" in o["hooks"] and all(hook_matcher(o["hooks"]["PostToolUse"][0]["matcher"], x) for x in ("Edit", "Write"))))
c(10, "Le matcher", "matcher : lettres, chiffres et | = liste exacte d'outils. Avec d'autres caractères, c'est une expression régulière.",
  """
  {
    "hooks": {
      "PreToolUse": [
        {
          "matcher": "___",
          "hooks": [{ "type": "command", "command": ".claude/hooks/garde.sh" }]
        }
      ]
    }
  }
  """, "Le hook se déclenche pour Edit et pour Write, pas pour Bash.", ["Edit|Write", "Bash", "Edit+Write"], 0,
  "Le + rend le matcher regex : Edit+Write ne correspond ni à Edit ni à Write.",
  J(lambda o: (lambda m: hook_matcher(m, "Edit") and hook_matcher(m, "Write") and not hook_matcher(m, "Bash"))(o["hooks"]["PreToolUse"][0]["matcher"])))
c(10, "Le code qui bloque", "Code de sortie 0 = succès. 2 = erreur bloquante : l'action est stoppée et stderr est renvoyé à Claude. Tout autre code = erreur non bloquante.",
  """
  {
    "hooks": {
      "Stop": [
        { "hooks": [{ "type": "command", "command": "python -m pytest tests/reco 1>&2 || exit ___" }] }
      ]
    }
  }
  """, "Si les tests échouent, Claude ne peut pas s'arrêter et reçoit l'erreur.", ["2", "1", "0"], 0,
  "C'est la recette de la doc pour imposer un contrôle avant de finir. 1>&2 envoie la sortie sur stderr, que Claude lit.",
  J(lambda o: o["hooks"]["Stop"][0]["hooks"][0]["command"].rstrip().endswith("exit 2")))

XC = []
def xc(code, want, options, answer, check):
    XC.append(dict(code=D(code), want=want, options=options, answer=answer, check=check))
xc("""
{
  "permissions": {
    "allow": ["Bash(git ___ *)"]
  }
}
""", "git log --oneline passe sans demander, git push demande toujours.", ["log", "*", "push"], 0,
   J(lambda o: decide(o, "Bash", "git log --oneline") == "allow" and decide(o, "Bash", "git push origin main") != "allow"))
xc("""
{
  "permissions": {
    "allow": ["Read(./src/**)"],
    "deny": ["Read(___)"]
  }
}
""", "Aucun .env n'est lisible, à n'importe quelle profondeur du projet.", [".env", "/.env", "./config/.env"], 0,
   J(lambda o: all(decide(o, "Read", p) == "deny" for p in (".env", "config/.env", "app/db/.env"))))
xc("""
{
  "permissions": {
    "allow": ["WebFetch(domain:___)"]
  }
}
""", "api.exemple.be et docs.exemple.be passent, mais pas exemple.be lui-même.", ["*.exemple.be", "exemple.be", "exemple.*"], 0,
   J(lambda o: decide(o, "WebFetch", "api.exemple.be") == "allow" and decide(o, "WebFetch", "docs.exemple.be") == "allow" and decide(o, "WebFetch", "exemple.be") != "allow"))
xc("""
{
  "mcpServers": {
    "dq": { "type": "stdio", "___": "python", "args": ["dq_server.py"] }
  }
}
""", "Claude Code lance python dq_server.py comme serveur local.", ["command", "url", "run"], 0,
   J(lambda o: mcp_entry_ok(o["mcpServers"]["dq"])))
xc("""
{
  "mcpServers": {
    "api": { "type": "http", "url": "${API_URL:-___}/mcp" }
  }
}
""", "Sans variable API_URL, l'adresse devient https://mcp.exemple.be/mcp.", ["https://mcp.exemple.be", "API_URL", "${https://mcp.exemple.be}"], 0,
   J(lambda o: expand(o["mcpServers"]["api"]["url"], {}) == "https://mcp.exemple.be/mcp"))
xc("claude mcp add ___ DB_URL=postgres://localhost/recette --transport stdio dwh -- python serveur.py",
   "La variable DB_URL est passée au serveur local dwh.", ["--env", "--header", "--scope"], 0,
   lambda t: (lambda o: o is not None and o["env"].get("DB_URL") == "postgres://localhost/recette")(parse_mcp_add(t)))
xc("---\n___: true\ndescription: Déploie en recette. À utiliser quand je lance /deploiement.\n---",
   "Toi seul lances ce skill avec /deploiement : Claude ne le charge jamais tout seul.", ["disable-model-invocation", "user-invocable", "context"], 0,
   lambda t: (lambda f: f is not None and f.get("disable-model-invocation") == "true")(frontmatter(t)))
xc("Fichier : .claude/skills/___/SKILL.md\n---\ndescription: Contrôle les volumes par table. À utiliser quand on parle de comptages.\n---",
   "Tu lances ce skill avec /controle-volumes.", ["controle-volumes", "SKILL", "commands"], 0,
   lambda t: t.split("\n")[0].split("/")[2] == "controle-volumes" and "name" not in (frontmatter("\n".join(t.split("\n")[1:])) or {"name": 1}))
xc("---\nname: sql-reviewer\n___: Relit les requêtes SQL de migration. À utiliser après chaque nouveau script.\ntools: Read, Grep\n---",
   "Un sous-agent valide : Claude sait quand lui déléguer.", ["description", "prompt", "summary"], 0,
   lambda t: (lambda f: f is not None and f.get("name") and f.get("description"))(frontmatter(t)))
xc("""
{
  "hooks": {
    "___": [
      { "matcher": "Bash", "hooks": [{ "type": "command", "command": ".claude/hooks/bloque-rm.sh" }] }
    ]
  }
}
""", "Le hook peut bloquer la commande AVANT qu'elle ne s'exécute.", ["PreToolUse", "PostToolUse", "SessionStart"], 0,
   J(lambda o: list(o["hooks"])[0] == "PreToolUse"))
xc("""
{
  "hookSpecificOutput": {
    "hookEventName": "PreToolUse",
    "permissionDecision": "___",
    "permissionDecisionReason": "Commande destructive bloquée"
  }
}
""", "La commande est refusée, avec la raison renvoyée à Claude.", ["deny", "block", "stop"], 0,
   J(lambda o: o["hookSpecificOutput"]["permissionDecision"] == "deny"))
xc("""
{
  "hooks": {
    "PreToolUse": [
      { "matcher": "___", "hooks": [{ "type": "command", "command": "./journal.sh" }] }
    ]
  }
}
""", "Le hook vise tous les outils du serveur MCP memory.", ["mcp__memory__.*", "mcp__memory", "memory"], 0,
   J(lambda o: (lambda m: hook_matcher(m, "mcp__memory__create") and hook_matcher(m, "mcp__memory__search") and not hook_matcher(m, "Bash"))(o["hooks"]["PreToolUse"][0]["matcher"])))

# ================= Grade 3 : construire =================
LV3 = ["Fabriquer des règles", "Un settings.json en Python", "Simuler les permissions", "Auditer les règles", "Chasser les secrets",
       ".mcp.json", "SKILL.md", "Sous-agents et hooks", "CLAUDE.md pour la data", "Prompter la réconciliation"]
W = []
def w(lv, title, base, task, starter, tests, hint, solution):
    W.append(dict(lv=lv, title=title, base=base, task=task, starter=D(starter) + "\n", tests=D(tests), hint=hint, solution=D(solution)))

w(1, "Une règle Bash", "Une règle Bash qui couvre une famille de commandes s'écrit Bash(commande *), avec un espace avant le *.",
  "Écris bash_rule(cmd) qui renvoie la règle couvrant cmd et toutes ses variantes. Exemple : bash_rule(\"npm run\") renvoie \"Bash(npm run *)\".",
  "def bash_rule(cmd):\n    # à toi\n    pass",
  "assert bash_rule('npm run') == 'Bash(npm run *)'\nassert bash_rule('git log') == 'Bash(git log *)'",
  "return f\"Bash({cmd} *)\"",
  "def bash_rule(cmd):\n    return f\"Bash({cmd} *)\"")
w(1, "Une règle de lecture", "Un chemin relatif au projet commence par ./ dans une règle Read.",
  "Écris read_deny(chemin) qui renvoie la règle Read pour ce chemin. read_deny(\".env\") renvoie \"Read(./.env)\".",
  "def read_deny(chemin):\n    # à toi\n    pass",
  "assert read_deny('.env') == 'Read(./.env)'\nassert read_deny('secrets/**') == 'Read(./secrets/**)'",
  "return \"Read(./\" + chemin + \")\"",
  "def read_deny(chemin):\n    return 'Read(./' + chemin + ')'")
w(1, "Une règle de domaine", "WebFetch(domain:exemple.be) vise exemple.be seul ; WebFetch(domain:*.exemple.be) vise ses sous-domaines.",
  "Écris web_rule(domaine, sous=False) : sans sous, la règle du domaine ; avec sous=True, celle de ses sous-domaines.",
  "def web_rule(domaine, sous=False):\n    # à toi\n    pass",
  "assert web_rule('exemple.be') == 'WebFetch(domain:exemple.be)'\nassert web_rule('exemple.be', sous=True) == 'WebFetch(domain:*.exemple.be)'",
  "Préfixe \"*.\" si sous, puis f\"WebFetch(domain:{d})\"",
  "def web_rule(domaine, sous=False):\n    d = '*.' + domaine if sous else domaine\n    return f'WebFetch(domain:{d})'")

w(2, "Le dictionnaire des réglages", "Un settings.json, c'est un dictionnaire : la clé permissions contient les listes allow et deny.",
  "Écris settings(allow, deny) qui renvoie {\"permissions\": {\"allow\": allow, \"deny\": deny}}.",
  "def settings(allow, deny):\n    # à toi\n    pass",
  "s = settings(['Bash(npm run test *)'], ['Read(./.env)'])\nassert s == {'permissions': {'allow': ['Bash(npm run test *)'], 'deny': ['Read(./.env)']}}",
  "Un dictionnaire dans un dictionnaire.",
  "def settings(allow, deny):\n    return {'permissions': {'allow': allow, 'deny': deny}}")
w(2, "Écrire le fichier JSON", "json.dumps(d, indent=2) transforme un dictionnaire en texte JSON. La clé $schema active l'autocomplétion dans l'éditeur.",
  "Écris settings_json(allow, deny) qui renvoie le TEXTE JSON (indent=2) avec d'abord \"$schema\": \"https://json.schemastore.org/claude-code-settings.json\", puis permissions.",
  "import json\n\ndef settings_json(allow, deny):\n    # à toi\n    pass",
  "import json\nt = settings_json(['Bash(npm run lint)'], ['Read(./.env)'])\no = json.loads(t)\nassert list(o)[0] == '$schema'\nassert o['$schema'] == 'https://json.schemastore.org/claude-code-settings.json'\nassert o['permissions']['deny'] == ['Read(./.env)']\nassert '\\n  ' in t",
  "d = {\"$schema\": ..., \"permissions\": {...}} puis return json.dumps(d, indent=2)",
  "import json\n\ndef settings_json(allow, deny):\n    d = {'$schema': 'https://json.schemastore.org/claude-code-settings.json', 'permissions': {'allow': allow, 'deny': deny}}\n    return json.dumps(d, indent=2)")
w(2, "Ajouter une règle", "d.setdefault(cle, valeur) crée la clé si elle manque et renvoie sa valeur.",
  "Écris ajoute(s, liste, regle) : ajoute regle dans s[\"permissions\"][liste] (en créant ce qui manque), sans doublon, et renvoie s.",
  "def ajoute(s, liste, regle):\n    # à toi\n    pass",
  "s = ajoute({}, 'deny', 'Read(./.env)')\nassert s == {'permissions': {'deny': ['Read(./.env)']}}\ns = ajoute(s, 'deny', 'Read(./.env)')\nassert s['permissions']['deny'] == ['Read(./.env)']\nassert ajoute(s, 'ask', 'Bash(git push *)')['permissions']['ask'] == ['Bash(git push *)']",
  "l = s.setdefault('permissions', {}).setdefault(liste, []) puis if regle not in l: l.append(regle)",
  "def ajoute(s, liste, regle):\n    l = s.setdefault('permissions', {}).setdefault(liste, [])\n    if regle not in l:\n        l.append(regle)\n    return s")

w(3, "Une règle couvre-t-elle la commande ?", "Bash(x *) couvre x et tout ce qui commence par « x » suivi d'un espace. Bash(x) ne couvre que x exactement.",
  "Écris couvre(regle, cmd) pour ces deux formes. couvre(\"Bash(ls *)\", \"lsof\") vaut False.",
  "def couvre(regle, cmd):\n    # à toi\n    pass",
  "assert couvre('Bash(ls *)', 'ls') is True\nassert couvre('Bash(ls *)', 'ls -la') is True\nassert couvre('Bash(ls *)', 'lsof') is False\nassert couvre('Bash(npm run build)', 'npm run build') is True\nassert couvre('Bash(npm run build)', 'npm run build --watch') is False",
  "spec = regle[5:-1] ; si spec finit par ' *' : p = spec[:-2] et cmd == p or cmd.startswith(p + ' ')",
  "def couvre(regle, cmd):\n    spec = regle[5:-1]\n    if spec.endswith(' *'):\n        p = spec[:-2]\n        return cmd == p or cmd.startswith(p + ' ')\n    return cmd == spec")
w(3, "deny, puis ask, puis allow", "La première liste qui contient une règle correspondante décide, dans l'ordre deny, ask, allow.",
  "Écris decision(perms, cmd) qui renvoie \"deny\", \"ask\", \"allow\" ou \"defaut\" si aucune règle ne correspond. La fonction couvre est fournie.",
  "def couvre(regle, cmd):\n    spec = regle[5:-1]\n    if spec.endswith(' *'):\n        return cmd == spec[:-2] or cmd.startswith(spec[:-2] + ' ')\n    return cmd == spec\n\ndef decision(perms, cmd):\n    # à toi\n    pass",
  "P = {'allow': ['Bash(aws s3 ls)', 'Bash(npm run *)'], 'ask': ['Bash(npm run deploy *)'], 'deny': ['Bash(aws *)']}\nassert decision(P, 'aws s3 ls') == 'deny'\nassert decision(P, 'npm run deploy prod') == 'ask'\nassert decision(P, 'npm run test') == 'allow'\nassert decision(P, 'make') == 'defaut'\nassert decision({}, 'ls') == 'defaut'",
  "for liste in ('deny', 'ask', 'allow'): if any(couvre(r, cmd) for r in perms.get(liste, [])): return liste",
  "def couvre(regle, cmd):\n    spec = regle[5:-1]\n    if spec.endswith(' *'):\n        return cmd == spec[:-2] or cmd.startswith(spec[:-2] + ' ')\n    return cmd == spec\n\ndef decision(perms, cmd):\n    for liste in ('deny', 'ask', 'allow'):\n        if any(couvre(r, cmd) for r in perms.get(liste, [])):\n            return liste\n    return 'defaut'")
w(3, "Fusionner les fichiers", "Les listes de règles de plusieurs fichiers (utilisateur, projet, local) se combinent au lieu de se remplacer.",
  "Écris fusionne(fichiers) : une liste de settings ; renvoie {\"allow\": [...], \"ask\": [...], \"deny\": [...]} avec toutes les règles, dans l'ordre, sans doublon.",
  "def fusionne(fichiers):\n    # à toi\n    pass",
  "u = {'permissions': {'allow': ['Bash(npm run *)']}}\np = {'permissions': {'deny': ['Read(./.env)'], 'allow': ['Bash(npm run *)', 'Bash(make *)']}}\nl = {}\nassert fusionne([u, p, l]) == {'allow': ['Bash(npm run *)', 'Bash(make *)'], 'ask': [], 'deny': ['Read(./.env)']}\nassert fusionne([]) == {'allow': [], 'ask': [], 'deny': []}",
  "out = {'allow': [], 'ask': [], 'deny': []} ; pour chaque fichier et chaque liste, ajoute les règles absentes",
  "def fusionne(fichiers):\n    out = {'allow': [], 'ask': [], 'deny': []}\n    for f in fichiers:\n        perms = f.get('permissions', {})\n        for k in out:\n            for r in perms.get(k, []):\n                if r not in out[k]:\n                    out[k].append(r)\n    return out")

w(4, "Des règles trop larges", "Un nom d'outil seul (Bash, Edit) ou Outil(*) autorise TOUT ce que fait l'outil.",
  "Écris trop_larges(allow) qui renvoie les règles sans parenthèses ou qui finissent par (*).",
  "def trop_larges(allow):\n    # à toi\n    pass",
  "assert trop_larges(['Bash', 'Bash(npm run *)', 'Edit(*)', 'Read(./src/**)', 'WebFetch']) == ['Bash', 'Edit(*)', 'WebFetch']\nassert trop_larges([]) == []",
  "[r for r in allow if '(' not in r or r.endswith('(*)')]",
  "def trop_larges(allow):\n    return [r for r in allow if '(' not in r or r.endswith('(*)')]")
w(4, "Un joker mal placé", "Mets le * après la sous-commande. Dans Bash(git * main), le * remplace la sous-commande : la règle autorise aussi git push origin main.",
  "Écris joker_mal_place(regles) : les règles Bash dont le 2e mot est * alors qu'il reste des mots après.",
  "def joker_mal_place(regles):\n    # à toi\n    pass",
  "assert joker_mal_place(['Bash(git * main)', 'Bash(git log *)', 'Bash(git *)', 'Read(./x)', 'Bash(npm * --force)']) == ['Bash(git * main)', 'Bash(npm * --force)']",
  "mots = r[5:-1].split() ; garde si r.startswith('Bash(') et len(mots) > 2 et mots[1] == '*'",
  "def joker_mal_place(regles):\n    out = []\n    for r in regles:\n        if r.startswith('Bash('):\n            mots = r[5:-1].split()\n            if len(mots) > 2 and mots[1] == '*':\n                out.append(r)\n    return out")
w(4, ".env protégé ?", "La doc protège .env avec une règle deny Read, par exemple Read(./.env), Read(.env) ou Read(**/.env).",
  "Écris env_protege(s) : True si s[\"permissions\"][\"deny\"] contient l'une de ces trois règles.",
  "def env_protege(s):\n    # à toi\n    pass",
  "assert env_protege({'permissions': {'deny': ['Read(./.env)']}}) is True\nassert env_protege({'permissions': {'deny': ['Read(**/.env)', 'Bash(rm *)']}}) is True\nassert env_protege({'permissions': {'allow': ['Read(./.env)']}}) is False\nassert env_protege({}) is False",
  "deny = s.get('permissions', {}).get('deny', []) puis any(r in deny for r in (...))",
  "def env_protege(s):\n    deny = s.get('permissions', {}).get('deny', [])\n    return any(r in deny for r in ('Read(./.env)', 'Read(.env)', 'Read(**/.env)'))")

w(5, "Une référence, pas un secret", "Dans .mcp.json, ${VAR} ou ${VAR:-défaut} lit une variable d'environnement. re.fullmatch(motif, texte) teste tout le texte.",
  "Écris est_reference(v) : True si v est \"${NOM}\" ou \"${NOM:-defaut}\", éventuellement précédé de \"Bearer \". NOM : majuscules, chiffres, _.",
  "import re\n\ndef est_reference(v):\n    # à toi\n    pass",
  "assert est_reference('${DWH_TOKEN}') is True\nassert est_reference('Bearer ${API_KEY}') is True\nassert est_reference('${URL:-https://x.be}') is True\nassert est_reference('Bearer sk-live-8f2a') is False\nassert est_reference('$TOKEN') is False",
  "re.fullmatch(r'(Bearer )?\\$\\{[A-Z_][A-Z0-9_]*(:-[^}]*)?\\}', v) is not None",
  "import re\n\ndef est_reference(v):\n    return re.fullmatch(r'(Bearer )?\\$\\{[A-Z_][A-Z0-9_]*(:-[^}]*)?\\}', v) is not None")
w(5, "Secrets en clair dans .mcp.json", "Les valeurs de headers et de env doivent être des références ${...}, jamais des jetons en clair.",
  "Écris secrets_en_clair(cfg) : la liste triée des \"serveur.cle\" dont la valeur dans headers ou env ne contient pas \"${\".",
  "def secrets_en_clair(cfg):\n    # à toi\n    pass",
  "cfg = {'mcpServers': {'dwh': {'type': 'http', 'url': 'https://d.be/mcp', 'headers': {'Authorization': 'Bearer abc123'}}, 'dq': {'command': 'python', 'env': {'DB_URL': '${DB_URL}', 'PWD': 'hunter2'}}}}\nassert secrets_en_clair(cfg) == ['dq.PWD', 'dwh.Authorization']\nassert secrets_en_clair({'mcpServers': {}}) == []",
  "for nom, s in cfg['mcpServers'].items(): for zone in ('headers', 'env'): for k, v in s.get(zone, {}).items(): ...",
  "def secrets_en_clair(cfg):\n    out = []\n    for nom, s in cfg['mcpServers'].items():\n        for zone in ('headers', 'env'):\n            for k, v in s.get(zone, {}).items():\n                if '${' not in v:\n                    out.append(nom + '.' + k)\n    return sorted(out)")
w(5, "Lignes suspectes", "Un CLAUDE.md se commite : un mot de passe ou un jeton n'a rien à y faire.",
  "Écris lignes_suspectes(texte) : les numéros (à partir de 1) des lignes où password, token, api_key ou secret (sans tenir compte des majuscules) est suivi de = ou : puis d'une valeur qui ne commence pas par ${.",
  "import re\n\ndef lignes_suspectes(texte):\n    # à toi\n    pass",
  "t = '# Projet\\nDB_PASSWORD=Azerty123\\nAPI_KEY: ${API_KEY}\\nLancer les tests : make reco\\ntoken = abc'\nassert lignes_suspectes(t) == [2, 5]\nassert lignes_suspectes('') == []",
  "re.search(r'(?i)(password|token|api_key|secret)\\s*[=:]\\s*(\\S+)', ligne) puis vérifie que le groupe 2 ne commence pas par '${'",
  "import re\n\ndef lignes_suspectes(texte):\n    out = []\n    for i, l in enumerate(texte.split('\\n'), 1):\n        m = re.search(r'(?i)(password|token|api_key|secret)\\s*[=:]\\s*(\\S+)', l)\n        if m and not m.group(2).startswith('${'):\n            out.append(i)\n    return out")

w(6, "Un serveur HTTP", "Un serveur distant : {\"type\": \"http\", \"url\": ...} sous mcpServers.",
  "Écris serveur_http(nom, url) qui renvoie le dictionnaire .mcp.json avec ce seul serveur.",
  "def serveur_http(nom, url):\n    # à toi\n    pass",
  "assert serveur_http('crm', 'https://mcp.x.be/mcp') == {'mcpServers': {'crm': {'type': 'http', 'url': 'https://mcp.x.be/mcp'}}}",
  "{'mcpServers': {nom: {'type': 'http', 'url': url}}}",
  "def serveur_http(nom, url):\n    return {'mcpServers': {nom: {'type': 'http', 'url': url}}}")
w(6, "Un serveur local", "Un serveur stdio a command, args et env. Chaque secret passe par ${VAR}.",
  "Écris serveur_stdio(nom, commande, args, variables) : type stdio, command, args, et env où chaque variable V vaut \"${V}\".",
  "def serveur_stdio(nom, commande, args, variables):\n    # à toi\n    pass",
  "s = serveur_stdio('dq', 'python', ['dq.py'], ['DB_URL', 'DB_USER'])\nassert s == {'mcpServers': {'dq': {'type': 'stdio', 'command': 'python', 'args': ['dq.py'], 'env': {'DB_URL': '${DB_URL}', 'DB_USER': '${DB_USER}'}}}}",
  "env = {v: '${' + v + '}' for v in variables}",
  "def serveur_stdio(nom, commande, args, variables):\n    env = {v: '${' + v + '}' for v in variables}\n    return {'mcpServers': {nom: {'type': 'stdio', 'command': commande, 'args': args, 'env': env}}}")
w(6, "Valider un .mcp.json", "Une entrée avec url mais sans type est lue comme stdio : erreur. Un stdio sans command ou un http sans url ne marche pas non plus.",
  "Écris erreurs_mcp(cfg) : la liste triée des serveurs en erreur selon ces trois cas.",
  "def erreurs_mcp(cfg):\n    # à toi\n    pass",
  "cfg = {'mcpServers': {'a': {'url': 'https://a.be/mcp'}, 'b': {'type': 'http', 'url': 'https://b.be'}, 'c': {'type': 'stdio'}, 'd': {'command': 'node'}, 'e': {'type': 'http'}}}\nassert erreurs_mcp(cfg) == ['a', 'c', 'e']",
  "t = s.get('type') ; erreur si ('url' in s and t is None) or (t in (None, 'stdio') and 'command' not in s) or (t == 'http' and 'url' not in s)",
  "def erreurs_mcp(cfg):\n    out = []\n    for nom, s in cfg['mcpServers'].items():\n        t = s.get('type')\n        if ('url' in s and t is None) or (t in (None, 'stdio') and 'command' not in s) or (t == 'http' and 'url' not in s):\n            out.append(nom)\n    return sorted(out)")

w(7, "Écrire l'en-tête", "Un SKILL.md commence par ---, puis name et description, puis --- de nouveau.",
  "Écris entete(nom, description) qui renvoie \"---\\nname: <nom>\\ndescription: <description>\\n---\\n\".",
  "def entete(nom, description):\n    # à toi\n    pass",
  "assert entete('reco', 'Compare. À utiliser quand...') == '---\\nname: reco\\ndescription: Compare. À utiliser quand...\\n---\\n'",
  "Une f-string avec des \\n.",
  "def entete(nom, description):\n    return f'---\\nname: {nom}\\ndescription: {description}\\n---\\n'")
w(7, "Un nom de skill valide", "name : 64 caractères au plus, minuscules, chiffres et tirets, sans anthropic ni claude.",
  "Écris nom_valide(n) qui applique ces règles.",
  "import re\n\ndef nom_valide(n):\n    # à toi\n    pass",
  "assert nom_valide('reco-migration') is True\nassert nom_valide('Reco') is False\nassert nom_valide('mon skill') is False\nassert nom_valide('claude-helper') is False\nassert nom_valide('a' * 65) is False\nassert nom_valide('') is False",
  "re.fullmatch(r'[a-z0-9-]{1,64}', n) is not None and 'claude' not in n and 'anthropic' not in n",
  "import re\n\ndef nom_valide(n):\n    return re.fullmatch(r'[a-z0-9-]{1,64}', n) is not None and 'claude' not in n and 'anthropic' not in n")
w(7, "Lire un en-tête", "Claude Code ne lit le frontmatter que si la toute première ligne est ---.",
  "Écris lire_entete(texte) : le dictionnaire des lignes \"cle: valeur\" entre les deux ---, ou None si la 1re ligne n'est pas --- ou s'il n'y a pas de --- de fermeture.",
  "def lire_entete(texte):\n    # à toi\n    pass",
  "assert lire_entete('---\\nname: reco\\ndescription: Compare: tout\\n---\\nCorps') == {'name': 'reco', 'description': 'Compare: tout'}\nassert lire_entete('# Titre\\n---\\nname: x\\n---') is None\nassert lire_entete('---\\nname: x') is None",
  "lignes = texte.split('\\n') ; lignes.index('---', 1) pour la fermeture ; split(': ', 1) pour chaque ligne",
  "def lire_entete(texte):\n    lignes = texte.split('\\n')\n    if lignes[0] != '---' or '---' not in lignes[1:]:\n        return None\n    fin = lignes.index('---', 1)\n    d = {}\n    for l in lignes[1:fin]:\n        if ': ' in l:\n            k, v = l.split(': ', 1)\n            d[k] = v\n    return d")

w(8, "Un sous-agent relecteur", "Un sous-agent : frontmatter (name, description, tools séparés par des virgules, model), puis son prompt système.",
  "Écris agent_md(nom, description, outils, prompt) avec model: inherit, au format : ---, name, description, tools, model, ---, ligne vide, prompt.",
  "def agent_md(nom, description, outils, prompt):\n    # à toi\n    pass",
  "t = agent_md('sql-reviewer', 'Relit le SQL. À utiliser après chaque script.', ['Read', 'Grep'], 'Tu relis des requêtes SQL.')\nassert t == '---\\nname: sql-reviewer\\ndescription: Relit le SQL. À utiliser après chaque script.\\ntools: Read, Grep\\nmodel: inherit\\n---\\n\\nTu relis des requêtes SQL.'",
  "', '.join(outils) pour la ligne tools",
  "def agent_md(nom, description, outils, prompt):\n    return f\"---\\nname: {nom}\\ndescription: {description}\\ntools: {', '.join(outils)}\\nmodel: inherit\\n---\\n\\n{prompt}\"")
w(8, "Un hook après modification", "Structure : hooks → événement → liste de {matcher, hooks: [{type: command, command}]}.",
  "Écris hook_apres_modif(commande) : un hook PostToolUse avec le matcher \"Edit|Write\" qui lance commande.",
  "def hook_apres_modif(commande):\n    # à toi\n    pass",
  "assert hook_apres_modif('ruff format .') == {'hooks': {'PostToolUse': [{'matcher': 'Edit|Write', 'hooks': [{'type': 'command', 'command': 'ruff format .'}]}]}}",
  "Construis le dictionnaire de l'intérieur vers l'extérieur.",
  "def hook_apres_modif(commande):\n    return {'hooks': {'PostToolUse': [{'matcher': 'Edit|Write', 'hooks': [{'type': 'command', 'command': commande}]}]}}")
w(8, "Le matcher d'un hook", "\"*\" ou \"\" : tout. Seulement lettres, chiffres, _, -, espace, virgule et | : liste exacte. Sinon : expression régulière (re.search).",
  "Écris matcher_ok(m, outil) qui dit si le matcher m se déclenche pour outil.",
  "import re\n\ndef matcher_ok(m, outil):\n    # à toi\n    pass",
  "assert matcher_ok('*', 'Bash') is True\nassert matcher_ok('Edit|Write', 'Write') is True\nassert matcher_ok('Edit, Write', 'Edit') is True\nassert matcher_ok('Edit|Write', 'Bash') is False\nassert matcher_ok('mcp__memory__.*', 'mcp__memory__create') is True\nassert matcher_ok('^Notebook', 'NotebookEdit') is True",
  "if re.fullmatch(r'[A-Za-z0-9_\\- ,|]+', m): liste = [x.strip() for x in re.split(r'[|,]', m)]",
  "import re\n\ndef matcher_ok(m, outil):\n    if m in ('*', ''):\n        return True\n    if re.fullmatch(r'[A-Za-z0-9_\\- ,|]+', m):\n        return outil in [x.strip() for x in re.split(r'[|,]', m)]\n    return re.search(m, outil) is not None")

w(9, "Générer un CLAUDE.md", "Un bon CLAUDE.md est court : les commandes pour vérifier le travail, les conventions, les pièges.",
  "Écris claude_md(nom, commandes, regles) : \"# nom\", ligne vide, \"## Commandes\", une ligne \"- label : cmd\" par commande, ligne vide, \"## Règles\", une ligne \"- règle\" par règle. Lignes séparées par \\n, sans \\n final.",
  "def claude_md(nom, commandes, regles):\n    # à toi\n    pass",
  "t = claude_md('Migration CRM', {'Tests': 'pytest tests/reco', 'Lint': 'ruff check .'}, ['Clé client = id_client'])\nassert t == '# Migration CRM\\n\\n## Commandes\\n- Tests : pytest tests/reco\\n- Lint : ruff check .\\n\\n## Règles\\n- Clé client = id_client'",
  "Construis une liste de lignes puis '\\n'.join(lignes).",
  "def claude_md(nom, commandes, regles):\n    lignes = [f'# {nom}', '', '## Commandes']\n    lignes += [f'- {k} : {v}' for k, v in commandes.items()]\n    lignes += ['', '## Règles']\n    lignes += [f'- {r}' for r in regles]\n    return '\\n'.join(lignes)")
w(9, "Trop long ?", "La doc vise moins de 200 lignes par CLAUDE.md : au-delà, l'adhérence aux consignes baisse.",
  "Écris trop_long(texte, maxi=200) : True si le texte a maxi lignes ou plus.",
  "def trop_long(texte, maxi=200):\n    # à toi\n    pass",
  "assert trop_long('a\\n' * 250) is True\nassert trop_long('a\\nb') is False\nassert trop_long('x\\n' * 199 + 'x') is True\nassert trop_long('x\\n' * 198 + 'x') is False",
  "len(texte.split('\\n')) >= maxi",
  "def trop_long(texte, maxi=200):\n    return len(texte.split('\\n')) >= maxi")
w(9, "Guide ou règle imposée ?", "Ce qui doit arriver à CHAQUE fois va dans un hook ou une règle deny ; le reste, ce sont des conseils pour CLAUDE.md.",
  "Écris trie_consignes(consignes) : {\"claude_md\": [...], \"a_imposer\": [...]}. Va dans a_imposer toute consigne contenant « jamais » ou « toujours » (sans tenir compte des majuscules).",
  "def trie_consignes(consignes):\n    # à toi\n    pass",
  "r = trie_consignes(['Ne jamais lire .env', 'Préférer les CTE', 'TOUJOURS lancer les tests avant de finir'])\nassert r == {'claude_md': ['Préférer les CTE'], 'a_imposer': ['Ne jamais lire .env', 'TOUJOURS lancer les tests avant de finir']}",
  "c.lower() puis 'jamais' in ... or 'toujours' in ...",
  "def trie_consignes(consignes):\n    r = {'claude_md': [], 'a_imposer': []}\n    for c in consignes:\n        l = c.lower()\n        r['a_imposer' if 'jamais' in l or 'toujours' in l else 'claude_md'].append(c)\n    return r")

w(10, "Une balise", "Une balise XML entoure un bloc : <nom>, le contenu, </nom>.",
  "Écris balise(nom, contenu) qui renvoie \"<nom>\\ncontenu\\n</nom>\".",
  "def balise(nom, contenu):\n    # à toi\n    pass",
  "assert balise('data', 'a;b') == '<data>\\na;b\\n</data>'",
  "f'<{nom}>\\n{contenu}\\n</{nom}>'",
  "def balise(nom, contenu):\n    return f'<{nom}>\\n{contenu}\\n</{nom}>'")
w(10, "Les données en haut, la question à la fin", "Avec des données longues, la doc conseille de les placer en haut et la question à la fin.",
  "Écris prompt_ddl(ddl_source, ddl_cible, question) : <source>, puis <cible>, puis <question>, chaque bloc au format \"<nom>\\ncontenu\\n</nom>\", séparés par une ligne vide.",
  "def prompt_ddl(ddl_source, ddl_cible, question):\n    # à toi\n    pass",
  "p = prompt_ddl('CREATE TABLE s (id INT)', 'CREATE TABLE c (id INT)', 'Quelles colonnes manquent ?')\nassert p == '<source>\\nCREATE TABLE s (id INT)\\n</source>\\n\\n<cible>\\nCREATE TABLE c (id INT)\\n</cible>\\n\\n<question>\\nQuelles colonnes manquent ?\\n</question>'\nassert p.index('<source>') < p.index('<question>')",
  "'\\n\\n'.join(...) de trois blocs.",
  "def prompt_ddl(ddl_source, ddl_cible, question):\n    b = lambda n, c: f'<{n}>\\n{c}\\n</{n}>'\n    return '\\n\\n'.join([b('source', ddl_source), b('cible', ddl_cible), b('question', question)])")
w(10, "Ajouter des exemples", "Les exemples vont dans des balises <example>, toutes réunies dans <examples>.",
  "Écris bloc_exemples(exemples) : \"<examples>\", puis une ligne \"<example>texte</example>\" par exemple, puis \"</examples>\", séparés par \\n.",
  "def bloc_exemples(exemples):\n    # à toi\n    pass",
  "assert bloc_exemples(['id manquant', 'montant différent']) == '<examples>\\n<example>id manquant</example>\\n<example>montant différent</example>\\n</examples>'\nassert bloc_exemples([]) == '<examples>\\n</examples>'",
  "['<examples>'] + [f'<example>{e}</example>' for e in exemples] + ['</examples>']",
  "def bloc_exemples(exemples):\n    return '\\n'.join(['<examples>'] + [f'<example>{e}</example>' for e in exemples] + ['</examples>'])")

XW = []
def xw(title, task, starter, tests, solution):
    XW.append(dict(title=title, task=task, starter=D(starter) + "\n", tests=D(tests), solution=D(solution)))
xw("Projet de migration clé en main",
   "Écris configure(nom, test_cmd) qui renvoie un dictionnaire chemin → contenu texte de 3 fichiers. \"CLAUDE.md\" : 1re ligne \"# nom\", contient test_cmd, moins de 200 lignes. \".claude/settings.json\" : JSON valide ; allow contient \"Bash(<test_cmd> *)\" ; ask contient \"Bash(git push *)\" ; deny contient \"Read(./.env)\" et \"Read(./secrets/**)\". \".claude/skills/reconciliation/SKILL.md\" : en-tête --- avec name: reconciliation et une description qui contient « quand ».",
   "import json\n\ndef configure(nom, test_cmd):\n    # à toi\n    pass",
   "import json\nf = configure('Migration CRM', 'pytest tests/reco')\nassert set(f) == {'CLAUDE.md', '.claude/settings.json', '.claude/skills/reconciliation/SKILL.md'}\nmd = f['CLAUDE.md']\nassert md.split('\\n')[0] == '# Migration CRM' and 'pytest tests/reco' in md and len(md.split('\\n')) < 200\ns = json.loads(f['.claude/settings.json'])['permissions']\nassert 'Bash(pytest tests/reco *)' in s['allow'] and 'Bash(git push *)' in s['ask']\nassert 'Read(./.env)' in s['deny'] and 'Read(./secrets/**)' in s['deny']\nassert not [r for r in s['allow'] if '(' not in r]\nsk = f['.claude/skills/reconciliation/SKILL.md'].split('\\n')\nassert sk[0] == '---' and '---' in sk[1:]\nfm = dict(l.split(': ', 1) for l in sk[1:sk.index('---', 1)] if ': ' in l)\nassert fm['name'] == 'reconciliation' and 'quand' in fm['description'].lower()",
   "import json\n\ndef configure(nom, test_cmd):\n    md = f'# {nom}\\n\\n## Commandes\\n- Tests : {test_cmd}\\n\\n## Règles\\n- Chaque transformation a son test de réconciliation.'\n    s = {'permissions': {'allow': [f'Bash({test_cmd} *)'], 'ask': ['Bash(git push *)'], 'deny': ['Read(./.env)', 'Read(./secrets/**)']}}\n    sk = '---\\nname: reconciliation\\ndescription: Compare source et cible. À utiliser quand on demande une réconciliation.\\n---\\n\\nCompte les lignes et les montants par table des deux côtés, puis liste les écarts.'\n    return {'CLAUDE.md': md, '.claude/settings.json': json.dumps(s, indent=2), '.claude/skills/reconciliation/SKILL.md': sk}")
xw("Auditeur de configuration",
   "Écris audit(settings, mcp) qui renvoie la liste triée des problèmes : \"trop-large:<règle>\" pour chaque règle allow sans parenthèses ou finissant par (*) ; \"env-non-protege\" si deny ne contient ni Read(./.env), ni Read(.env), ni Read(**/.env) ; \"bypass\" si permissions.defaultMode vaut bypassPermissions ; \"sans-type:<serveur>\" pour un serveur MCP avec url mais sans type ; \"secret:<serveur>.<clé>\" pour une valeur de headers ou env sans ${.",
   "def audit(settings, mcp):\n    # à toi\n    pass",
   "S = {'permissions': {'allow': ['Bash', 'Bash(npm run *)', 'Edit(*)'], 'deny': ['Bash(rm *)'], 'defaultMode': 'bypassPermissions'}}\nM = {'mcpServers': {'crm': {'url': 'https://crm.be/mcp', 'headers': {'Authorization': 'Bearer abc'}}, 'dq': {'command': 'python', 'env': {'DB': '${DB}'}}}}\nassert audit(S, M) == ['bypass', 'env-non-protege', 'sans-type:crm', 'secret:crm.Authorization', 'trop-large:Bash', 'trop-large:Edit(*)']\nok = {'permissions': {'allow': ['Bash(make reco *)'], 'deny': ['Read(./.env)']}}\nassert audit(ok, {'mcpServers': {}}) == []",
   "def audit(settings, mcp):\n    p = settings.get('permissions', {})\n    out = ['trop-large:' + r for r in p.get('allow', []) if '(' not in r or r.endswith('(*)')]\n    if not any(r in p.get('deny', []) for r in ('Read(./.env)', 'Read(.env)', 'Read(**/.env)')):\n        out.append('env-non-protege')\n    if p.get('defaultMode') == 'bypassPermissions':\n        out.append('bypass')\n    for nom, s in mcp.get('mcpServers', {}).items():\n        if 'url' in s and 'type' not in s:\n            out.append('sans-type:' + nom)\n        for zone in ('headers', 'env'):\n            for k, v in s.get(zone, {}).items():\n                if '${' not in v:\n                    out.append(f'secret:{nom}.{k}')\n    return sorted(out)")
xw("Prompt de réconciliation SQL",
   "Écris prompt_reco(source, cible, cle, colonnes) ; source et cible sont des dictionnaires {\"nom\", \"ddl\"}. Le prompt commence par <tables>, avec un bloc <table nom=\"...\">ddl</table> par table, puis </tables>. Ensuite seulement <instructions> : demande une requête SQL qui compare les deux tables sur la clé cle, et liste les lignes absentes de la cible, les lignes en trop et les écarts sur chaque colonne de colonnes ; demande la requête seule dans des balises <answer>. Le prompt finit par </instructions>.",
   "def prompt_reco(source, cible, cle, colonnes):\n    # à toi\n    pass",
   "src = {'nom': 'polices_old', 'ddl': 'CREATE TABLE polices_old (num TEXT, prime REAL, statut TEXT)'}\ncib = {'nom': 'polices_new', 'ddl': 'CREATE TABLE polices_new (num TEXT, prime REAL, statut TEXT)'}\np = prompt_reco(src, cib, 'num', ['prime', 'statut'])\nassert p.startswith('<tables>') and p.rstrip().endswith('</instructions>')\nassert '<table nom=\"polices_old\">' in p and '<table nom=\"polices_new\">' in p\nassert p.index('</tables>') < p.index('<instructions>')\nassert src['ddl'] in p and cib['ddl'] in p\ni = p[p.index('<instructions>'):]\nassert 'num' in i and 'prime' in i and 'statut' in i and '<answer>' in i",
   "def prompt_reco(source, cible, cle, colonnes):\n    t = '\\n'.join(f'<table nom=\"{x[\"nom\"]}\">{x[\"ddl\"]}</table>' for x in (source, cible))\n    i = (f\"Écris une requête SQL qui compare {source['nom']} et {cible['nom']} sur la clé {cle}. \"\n         f\"Liste les lignes absentes de la cible, les lignes en trop et les écarts sur : {', '.join(colonnes)}. \"\n         'Donne uniquement la requête dans des balises <answer>.')\n    return f'<tables>\\n{t}\\n</tables>\\n\\n<instructions>\\n{i}\\n</instructions>'")

# ================= Vérifications =================
def check_quiz(item, tag):
    if len(item["options"]) != 3 or len(set(item["options"])) != 3:
        errors.append(f"{tag}: il faut 3 options distinctes")
    if item.get("verify") and not item["verify"]():
        errors.append(f"{tag}: le simulateur contredit la bonne réponse")
    code = item.get("code")
    if code and code.lstrip().startswith("{") and jload(code) is None:
        errors.append(f"{tag}: le JSON affiché ne se parse pas")

def check_fill(item, tag):
    if item["code"].count("___") != 1:
        errors.append(f"{tag}: il faut exactement un ___"); return
    if len(set(item["options"])) != 3:
        errors.append(f"{tag}: options en double")
    for j, o in enumerate(item["options"]):
        ok = item["check"](item["code"].replace("___", o))
        if j == item["answer"] and not ok:
            errors.append(f"{tag}: la bonne option {o!r} ne donne pas le résultat attendu")
        if j != item["answer"] and ok:
            errors.append(f"{tag}: l'option fausse {o!r} donne aussi le résultat attendu")
    full = item["code"].replace("___", item["options"][item["answer"]])
    if full.lstrip().startswith("{") and jload(full) is None:
        errors.append(f"{tag}: JSON complété invalide")

def check_write(item, tag):
    got = run(item["solution"] + "\n" + item["tests"])
    if got != "":
        errors.append(f"{tag}: la solution ne passe pas les tests : {got}")
    if run(item["starter"] + "\n" + item["tests"]) == "":
        errors.append(f"{tag}: le code de départ passe déjà les tests")

for x in R: check_quiz(x, f"comprendre {x['lv']}.{x['title']}")
for i, x in enumerate(XR): check_quiz(x, f"examen comprendre {i + 1}")
for x in C: check_fill(x, f"compléter {x['lv']}.{x['title']}")
for i, x in enumerate(XC): check_fill(x, f"examen compléter {i + 1}")
for x in W: check_write(x, f"construire {x['lv']}.{x['title']}")
for i, x in enumerate(XW): check_write(x, f"examen construire {i + 1}")

# Examens inédits : aucune question d'examen ne reprend une leçon.
lesson_q = {(x["q"], x.get("code")) for x in R} | {x["code"] for x in C}
for x in XR:
    if (x["q"], x.get("code")) in lesson_q:
        errors.append(f"examen comprendre recopie une leçon : {x['q']}")
for x in XC:
    if x["code"] in lesson_q:
        errors.append("examen compléter recopie une leçon")

for name, arr in (("comprendre", R), ("compléter", C), ("construire", W)):
    if len(arr) != 30:
        errors.append(f"{name}: {len(arr)} leçons au lieu de 30")
    for lv in range(1, 11):
        n = sum(1 for x in arr if x["lv"] == lv)
        if n != 3:
            errors.append(f"{name}: niveau {lv} a {n} leçons")
if (len(XR), len(XC), len(XW)) != (12, 12, 3):
    errors.append(f"examens : {len(XR)}/{len(XC)}/{len(XW)} au lieu de 12/12/3")

# Style : jamais de tiret long ni demi-cadratin.
def scan(o, path="cursus"):
    if isinstance(o, str):
        if "\u2014" in o or "\u2013" in o:
            errors.append(f"{path}: tiret long interdit")
    elif isinstance(o, dict):
        for k, v in o.items():
            if not callable(v):
                scan(v, f"{path}.{k}")
    elif isinstance(o, list):
        for i, v in enumerate(o):
            scan(v, f"{path}[{i}]")
scan([R, XR, C, XC, W, XW, LV1, LV2, LV3])

if errors:
    print("\n".join(errors)); sys.exit(1)

# ================= Export JS =================
def ids(prefix, arr):
    n = {}
    for x in arr:
        n[x["lv"]] = n.get(x["lv"], 0) + 1
        x["id"] = f"{prefix}{x['lv']:02d}{'abc'[n[x['lv']] - 1]}"
    if len({x["id"] for x in arr}) != len(arr):
        print("ids en double"); sys.exit(1)

def opt(d, **kw):
    return {k: v for k, v in dict(d, **kw).items() if v is not None}

ids("vkr", R); ids("vkc", C); ids("vkw", W)
grade1 = dict(n=1, key="vcl1", name="Débutant", verb="Comprendre", kanji="初", color="--accent", levels=LV1,
              intro="Claude au quotidien, l'art du prompt, puis Claude Code : CLAUDE.md, permissions, sous-agents, skills, hooks, MCP et sécurité. 10 niveaux, une notion par leçon, chaque fait vérifié sur la doc officielle. À la fin : 12 questions jamais vues, 10 bonnes réponses pour obtenir le grade.",
              lessons=[opt(dict(id=x["id"], lv=x["lv"], title=x["title"], quiz=True, base=x["base"]), code=x["code"], q=x["q"], options=x["options"], answer=x["answer"], explain=x["explain"]) for x in R],
              exam=dict(kind="quiz", pass_=10, items=[opt({}, code=x["code"], q=x["q"], options=x["options"], answer=x["answer"]) for x in XR]))
grade2 = dict(n=2, key="vcl2", name="Intermédiaire", verb="Compléter la config", kanji="中", color="--ai", levels=LV2,
              intro="De vrais fichiers de configuration avec un trou ___ : settings.json, .mcp.json, SKILL.md, sous-agents, hooks, commandes CLI. Une seule option donne le comportement attendu : chaque option est testée contre les règles de la doc. Examen final : 12 trous inédits, 10 bonnes réponses pour passer.",
              lessons=[dict(id=x["id"], lv=x["lv"], title=x["title"], quiz=True, base=x["base"], code=x["code"], want=x["want"], q=x["q"], options=x["options"], answer=x["answer"], explain=x["explain"]) for x in C],
              exam=dict(kind="quiz", pass_=10, items=[dict(code=x["code"], want=x["want"], q="Que mets-tu à la place de ___ ?", options=x["options"], answer=x["answer"]) for x in XC]))
grade3 = dict(n=3, key="vcl3", name="Master", verb="Construire", kanji="上", color="--accent", levels=LV3, runner="py",
              intro="Tu écris en Python les outils qui fabriquent et contrôlent une config Claude Code : règles de permission, .mcp.json sans secret, SKILL.md, sous-agents, hooks, CLAUDE.md et prompts de réconciliation. Tests exécutés dans ton téléphone. Examen final : 3 scripts sans indice, dont un projet de migration complet.",
              lessons=[dict(id=x["id"], lv=x["lv"], title=x["title"], base=x["base"], task=x["task"], starter=x["starter"], tests=x["tests"], hint=x["hint"]) for x in W],
              exam=dict(kind="write", pass_=3, items=[dict(id=f"vkwx{i + 1}", title=x["title"], task=x["task"], starter=x["starter"], tests=x["tests"]) for i, x in enumerate(XW)]))
for g in (grade1, grade2, grade3):
    g["exam"]["pass"] = g["exam"].pop("pass_")
cursus = dict(name="Voie de Claude", kanji="匠", color="--accent", stat="ia", diploma="免許皆伝", grades=[grade1, grade2, grade3])
js = ("// Voie de Claude : Claude et Claude Code au travail. 3 grades (comprendre, compléter, construire), 10 niveaux de 3 leçons, un examen par grade.\n"
      "// GÉNÉRÉ par tools/cursus_claude.py (faits vérifiés sur la doc officielle, configs testées par simulateur, exercices exécutés). Modifier le script, pas ce fichier.\n"
      "window.CURSUS = window.CURSUS || {};\nwindow.CURSUS.claude = " + json.dumps(cursus, ensure_ascii=False, indent=1) + ";\n")
open(os.path.join(ROOT, "data", "cursus-claude.js"), "w").write(js)
print("OK", len(R), len(XR), len(C), len(XC), len(W), len(XW))
