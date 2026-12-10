# Fiches « Les pièges de l'examen » (demandé par João, 2026-12-10 : « revois les questions pour que ce soit top pour moi »).
# Une fiche par grade QCM : les pièges qui reviennent dans l'examen et l'entraînement, chacun avec un mini-exemple
# EXÉCUTÉ ici (Python avec l'interpréteur, SQL avec sqlite3) : la sortie affichée est la vraie sortie.
# Format : court, une notion par carte, un « réflexe » à retenir. Pensé pour une lecture de 2 minutes avant l'examen.
# Usage : python3 tools/traps.py  → écrit data/traps.js
import json, os, sqlite3, subprocess, sys, textwrap

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
D = lambda s: textwrap.dedent(s).strip("\n")

def py(code):
    p = subprocess.run([sys.executable, "-I", "-c", code], capture_output=True, text=True, timeout=30)
    if p.returncode: raise SystemExit("ÉCHEC python :\n" + code + "\n" + p.stderr)
    return p.stdout.rstrip("\n")

def sql(code):
    con = sqlite3.connect(":memory:"); *setup, last = [s for s in code.split(";") if s.strip()]
    con.executescript(";".join(setup) + ";")
    rows = con.execute(last).fetchall()
    return "\n".join(" | ".join("NULL" if v is None else str(v) for v in r) for r in rows) or "(aucune ligne)"

T = {}
def trap(key, title, code, reflex, lang="py"):
    code = D(code)
    T.setdefault(key, []).append({"t": title, "code": code, "out": py(code) if lang == "py" else sql(code), "r": reflex})

# ---------- Python · Débutant (vpy1) ----------
trap("vpy1", "Texte × nombre = répétition",
     'print("3" * 3, 3 * 3)',
     'Entre guillemets, c\'est du texte : * le répète, + le colle. Regarde toujours les guillemets en premier.')
trap("vpy1", "Trier des textes, c'est l'ordre du dictionnaire",
     'print(sorted(["10", "2", "33"]), sorted([10, 2, 33]))',
     'Les textes se comparent caractère par caractère : "10" passe avant "2" car "1" < "2". Les nombres, eux, se trient par valeur.')
trap("vpy1", "Diviser : 3 opérateurs",
     'print(7 / 2, 7 // 2, 7 % 2)',
     '/ donne toujours un décimal, // le quotient entier, % le reste.')
trap("vpy1", "print n'est pas return",
     'def f(x):\n    print(x + 1)\n\nprint(f(1))',
     'Une fonction sans return renvoie None. Ici on voit 2 (le print dans f) puis None (le print de ce que f renvoie).')
trap("vpy1", "Paramètre par défaut",
     'def f(x, y=10):\n    return x + y\n\nprint(f(1), f(1, 2))',
     'Si on ne donne pas y, il vaut 10. Si on le donne, il remplace la valeur par défaut.')
trap("vpy1", "Compter depuis la fin et découper",
     't = [4, 7, 1, 9]\nprint(t[-1], t[1:3])',
     '-1 = le dernier. [1:3] prend les positions 1 et 2, jamais la 3 (la borne de fin est exclue).')
trap("vpy1", "range s'arrête AVANT la fin",
     'print(list(range(1, 4)), list(range(3)))',
     'range(1, 4) donne 1, 2, 3. range(3) donne 0, 1, 2 : on commence à 0.')
trap("vpy1", "Une clé absente",
     'c = {"id": 1}\nprint(c.get("ville"), c.get("ville", "?"))',
     'get ne plante pas : il renvoie None, ou la valeur de secours que tu donnes.')
trap("vpy1", "try / except : la ligne qui plante s'arrête net",
     'try:\n    print(int("12") + int("x"))\nexcept ValueError:\n    print("erreur")',
     'Dès qu\'une erreur arrive, le reste du try est sauté : rien n\'est affiché avant « erreur ».')
trap("vpy1", "Liste en une ligne avec condition",
     'print([n for n in [4, 7, 10] if n % 2 == 0])',
     'Lis-la comme en SQL : SELECT n FROM liste WHERE n est pair.')

# ---------- SQL · Débutant (vsql1) ----------
trap("vsql1", "COUNT(*) ou COUNT(colonne)",
     "CREATE TABLE c(id INT, email TEXT); INSERT INTO c VALUES (1,'a'),(2,NULL),(3,''); SELECT COUNT(*), COUNT(email) FROM c",
     "COUNT(*) compte les lignes, COUNT(colonne) ignore les NULL. Un texte vide '' n'est PAS NULL, il compte.", "sql")
trap("vsql1", "= NULL ne marche jamais",
     "CREATE TABLE c(id INT, email TEXT); INSERT INTO c VALUES (1,NULL),(2,'a'); SELECT COUNT(*) FROM c WHERE email = NULL",
     "Avec NULL, on écrit IS NULL. « = NULL » renvoie toujours 0 ligne, sans erreur : c'est ça le piège.", "sql")
trap("vsql1", "COUNT(DISTINCT) ignore aussi les NULL",
     "CREATE TABLE c(id INT, ville TEXT); INSERT INTO c VALUES (1,'Wavre'),(2,'Namur'),(3,NULL),(4,'Wavre'); SELECT COUNT(DISTINCT ville) FROM c",
     "Valeurs différentes, NULL non compté : Wavre et Namur, donc 2.", "sql")
trap("vsql1", "LEFT JOIN garde toute la gauche",
     "CREATE TABLE s(id INT); CREATE TABLE t(id INT); INSERT INTO s VALUES (1),(2),(3); INSERT INTO t VALUES (1); SELECT s.id, t.id FROM s LEFT JOIN t ON s.id = t.id",
     "Chaque ligne de gauche reste. Sans correspondance à droite, les colonnes de droite valent NULL.", "sql")
trap("vsql1", "Trouver ce qui manque : LEFT JOIN + IS NULL",
     "CREATE TABLE s(id INT); CREATE TABLE t(id INT); INSERT INTO s VALUES (1),(2),(3); INSERT INTO t VALUES (1); SELECT s.id FROM s LEFT JOIN t ON s.id = t.id WHERE t.id IS NULL",
     "Le contrôle de base d'une migration : les lignes de la source absentes de la cible.", "sql")
trap("vsql1", "SUM et AVG ignorent les NULL",
     "CREATE TABLE p(prix REAL); INSERT INTO p VALUES (10),(NULL),(20); SELECT SUM(prix), AVG(prix), COUNT(*) FROM p",
     "AVG divise par 2 (les valeurs non NULL), pas par 3 lignes. Un NULL n'est pas un zéro.", "sql")

out = ("// Généré par tools/traps.py : ne pas modifier à la main. Chaque exemple a été exécuté, la sortie est la vraie.\n"
       f"window.TRAPS = {json.dumps(T, ensure_ascii=False, indent=0)};\n")
open(os.path.join(ROOT, "data/traps.js"), "w", encoding="utf-8").write(out)
print({k: len(v) for k, v in T.items()}, "pièges écrits, tous exécutés.")
