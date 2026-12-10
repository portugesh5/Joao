// Généré par tools/traps.py : ne pas modifier à la main. Chaque exemple a été exécuté, la sortie est la vraie.
window.TRAPS = {
"vpy1": [
{
"t": "Texte × nombre = répétition",
"code": "print(\"3\" * 3, 3 * 3)",
"out": "333 9",
"r": "Entre guillemets, c'est du texte : * le répète, + le colle. Regarde toujours les guillemets en premier."
},
{
"t": "Trier des textes, c'est l'ordre du dictionnaire",
"code": "print(sorted([\"10\", \"2\", \"33\"]), sorted([10, 2, 33]))",
"out": "['10', '2', '33'] [2, 10, 33]",
"r": "Les textes se comparent caractère par caractère : \"10\" passe avant \"2\" car \"1\" < \"2\". Les nombres, eux, se trient par valeur."
},
{
"t": "Diviser : 3 opérateurs",
"code": "print(7 / 2, 7 // 2, 7 % 2)",
"out": "3.5 3 1",
"r": "/ donne toujours un décimal, // le quotient entier, % le reste."
},
{
"t": "print n'est pas return",
"code": "def f(x):\n    print(x + 1)\n\nprint(f(1))",
"out": "2\nNone",
"r": "Une fonction sans return renvoie None. Ici on voit 2 (le print dans f) puis None (le print de ce que f renvoie)."
},
{
"t": "Paramètre par défaut",
"code": "def f(x, y=10):\n    return x + y\n\nprint(f(1), f(1, 2))",
"out": "11 3",
"r": "Si on ne donne pas y, il vaut 10. Si on le donne, il remplace la valeur par défaut."
},
{
"t": "Compter depuis la fin et découper",
"code": "t = [4, 7, 1, 9]\nprint(t[-1], t[1:3])",
"out": "9 [7, 1]",
"r": "-1 = le dernier. [1:3] prend les positions 1 et 2, jamais la 3 (la borne de fin est exclue)."
},
{
"t": "range s'arrête AVANT la fin",
"code": "print(list(range(1, 4)), list(range(3)))",
"out": "[1, 2, 3] [0, 1, 2]",
"r": "range(1, 4) donne 1, 2, 3. range(3) donne 0, 1, 2 : on commence à 0."
},
{
"t": "Une clé absente",
"code": "c = {\"id\": 1}\nprint(c.get(\"ville\"), c.get(\"ville\", \"?\"))",
"out": "None ?",
"r": "get ne plante pas : il renvoie None, ou la valeur de secours que tu donnes."
},
{
"t": "try / except : la ligne qui plante s'arrête net",
"code": "try:\n    print(int(\"12\") + int(\"x\"))\nexcept ValueError:\n    print(\"erreur\")",
"out": "erreur",
"r": "Dès qu'une erreur arrive, le reste du try est sauté : rien n'est affiché avant « erreur »."
},
{
"t": "Liste en une ligne avec condition",
"code": "print([n for n in [4, 7, 10] if n % 2 == 0])",
"out": "[4, 10]",
"r": "Lis-la comme en SQL : SELECT n FROM liste WHERE n est pair."
}
],
"vsql1": [
{
"t": "COUNT(*) ou COUNT(colonne)",
"code": "CREATE TABLE c(id INT, email TEXT); INSERT INTO c VALUES (1,'a'),(2,NULL),(3,''); SELECT COUNT(*), COUNT(email) FROM c",
"out": "3 | 2",
"r": "COUNT(*) compte les lignes, COUNT(colonne) ignore les NULL. Un texte vide '' n'est PAS NULL, il compte."
},
{
"t": "= NULL ne marche jamais",
"code": "CREATE TABLE c(id INT, email TEXT); INSERT INTO c VALUES (1,NULL),(2,'a'); SELECT COUNT(*) FROM c WHERE email = NULL",
"out": "0",
"r": "Avec NULL, on écrit IS NULL. « = NULL » renvoie toujours 0 ligne, sans erreur : c'est ça le piège."
},
{
"t": "COUNT(DISTINCT) ignore aussi les NULL",
"code": "CREATE TABLE c(id INT, ville TEXT); INSERT INTO c VALUES (1,'Wavre'),(2,'Namur'),(3,NULL),(4,'Wavre'); SELECT COUNT(DISTINCT ville) FROM c",
"out": "2",
"r": "Valeurs différentes, NULL non compté : Wavre et Namur, donc 2."
},
{
"t": "LEFT JOIN garde toute la gauche",
"code": "CREATE TABLE s(id INT); CREATE TABLE t(id INT); INSERT INTO s VALUES (1),(2),(3); INSERT INTO t VALUES (1); SELECT s.id, t.id FROM s LEFT JOIN t ON s.id = t.id",
"out": "1 | 1\n2 | NULL\n3 | NULL",
"r": "Chaque ligne de gauche reste. Sans correspondance à droite, les colonnes de droite valent NULL."
},
{
"t": "Trouver ce qui manque : LEFT JOIN + IS NULL",
"code": "CREATE TABLE s(id INT); CREATE TABLE t(id INT); INSERT INTO s VALUES (1),(2),(3); INSERT INTO t VALUES (1); SELECT s.id FROM s LEFT JOIN t ON s.id = t.id WHERE t.id IS NULL",
"out": "2\n3",
"r": "Le contrôle de base d'une migration : les lignes de la source absentes de la cible."
},
{
"t": "SUM et AVG ignorent les NULL",
"code": "CREATE TABLE p(prix REAL); INSERT INTO p VALUES (10),(NULL),(20); SELECT SUM(prix), AVG(prix), COUNT(*) FROM p",
"out": "30.0 | 15.0 | 3",
"r": "AVG divise par 2 (les valeurs non NULL), pas par 3 lignes. Un NULL n'est pas un zéro."
}
]
};
