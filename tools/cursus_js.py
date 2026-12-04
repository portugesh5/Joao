# Génère data/cursus-js.js : la Voie du JavaScript en 3 grades (lire, compléter, écrire).
# Chaque réponse est vérifiée en exécutant le code avec node, de deux façons :
#  - avec le vrai console.log de node,
#  - avec le console.log de l'appli (textes tels quels, le reste en JSON.stringify),
# et les deux sorties doivent être identiques à la bonne réponse.
# Les exercices du grade 3 tournent exactement comme dans l'appli : new Function("eq", "console", code + "\n" + tests).
# Usage : python3 tools/cursus_js.py
import json, subprocess, sys, textwrap, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# Petit exécuteur node. Les leçons sur la page web utilisent un document simulé (fidèle au navigateur
# pour ce qu'on utilise : querySelector, textContent, classList, addEventListener, click).
RUNNER = r"""
const job = JSON.parse(require("fs").readFileSync(0, "utf8"));
const out = [];
const fmt = v => typeof v === "string" ? v : JSON.stringify(v);
process.on("unhandledRejection", e => out.push("ERR:" + (e && e.name)));
process.on("exit", () => process.stdout.write(JSON.stringify(out.join("\n"))));
if (job.mode === "test") {
  const eq = (got, exp) => { if (JSON.stringify(got) !== JSON.stringify(exp)) throw new Error(`Attendu ${JSON.stringify(exp)}, obtenu ${JSON.stringify(got)}`); };
  const con = { log: (...x) => {} };
  try { new Function("eq", "console", job.code + "\n" + job.tests)(eq, con); out.push("OK"); }
  catch (e) { out.push("FAIL:" + e.message); }
} else {
  class El {
    constructor(id) {
      this.id = id; this.textContent = ""; this.value = ""; this._l = {}; this.children = [];
      const s = new Set();
      this.classList = { add: c => { s.add(c); }, remove: c => { s.delete(c); }, contains: c => s.has(c),
        toggle: c => s.has(c) ? (s.delete(c), false) : (s.add(c), true) };
    }
    addEventListener(t, f) { (this._l[t] = this._l[t] || []).push(f); }
    click() { (this._l.click || []).forEach(f => f({ type: "click", target: this })); }
    append(...c) { this.children.push(...c); }
  }
  const els = {};
  ["total", "ok", "msg", "liste", "email", "nom", "compteur", "menu"].forEach(i => els[i] = new El(i));
  const document = { querySelector: s => s[0] === "#" ? (els[s.slice(1)] || null) : null,
    getElementById: i => els[i] || null, createElement: () => new El("") };
  const util = require("util");
  const con = job.mode === "app" ? { log: (...x) => out.push(x.map(fmt).join(" ")) }
                                 : { log: (...x) => out.push(util.format(...x)) };
  try { new Function("console", "document", job.code)(con, document); }
  catch (e) { out.push("ERR:" + e.name); }
}
"""

def node(job):
    p = subprocess.run(["node", "-e", RUNNER], input=json.dumps(job), capture_output=True, text=True, timeout=30)
    if p.returncode or not p.stdout:
        return "CRASH:" + p.stderr.strip()[-300:]
    return json.loads(p.stdout)

def run(code):
    """Renvoie (sortie node, sortie appli)."""
    return node({"mode": "node", "code": code}), node({"mode": "app", "code": code})

def test(code, tests):
    return node({"mode": "test", "code": code, "tests": tests})

D = lambda s: textwrap.dedent(s).strip("\n")
errors = []

# ---------------- Grade 1 : lire ----------------
LV1 = ["Variables let et const", "Types et pièges", "Travailler le texte", "Conditions", "Tableaux et boucles",
       "Objets, undefined et null", "Fonctions", "Transformer un tableau", "Trier et JSON", "La page web et l'attente"]
R = []
def r(lv, title, base, code, options, answer, explain, q="Qu'affiche ce code ?", expect=None):
    R.append(dict(lv=lv, title=title, base=base, code=D(code), options=options, answer=answer, explain=explain, q=q, expect=expect))

r(1, "Une variable change de valeur", "let crée une variable qu'on peut modifier. console.log affiche une valeur. On lit de haut en bas : la dernière valeur rangée gagne.",
  """
  let x = 3;
  x = x + 2;
  console.log(x);
  """, ["5", "3", "x + 2"], 0, "x vaut 3, puis on range 3 + 2 dans x. Comme un UPDATE t SET x = x + 2.")
r(1, "const ne bouge pas", "const crée une constante : on ne peut plus lui donner une autre valeur. Si on essaie, JavaScript s'arrête avec une erreur.",
  """
  const taux = 21;
  taux = 6;
  console.log(taux);
  """, ["Une erreur TypeError : une const ne se réaffecte pas", "6", "21"], 0,
  "Réaffecter une const lève TypeError et la ligne console.log n'est jamais atteinte. Règle d'or : const par défaut, let seulement si la valeur doit changer.",
  q="Que se passe-t-il ?", expect="ERR:TypeError")
r(1, "Ajouter et retirer", "total += 5 veut dire total = total + 5. De même, -= retire.",
  """
  let total = 10;
  total += 5;
  total -= 3;
  console.log(total);
  """, ["12", "15", "10"], 0, "10 + 5 = 15, puis 15 - 3 = 12. C'est le geste de base d'un compteur.")

r(2, "Le + qui colle", "Avec un texte, + colle au lieu d'additionner. Le - , lui, convertit le texte en nombre.",
  """
  console.log("5" + 1);
  console.log("5" - 1);
  """, ["51\n4", "6\n4", "51\n51"], 0, "\"5\" + 1 colle : \"51\". \"5\" - 1 calcule : 4. Le piège du montant reçu en texte depuis un CSV ou une API.")
r(2, "== ou ===", "=== compare la valeur ET le type. == convertit d'abord les types, ce qui donne des surprises. Utilise toujours ===.",
  """
  console.log(0 == "0");
  console.log(0 === "0");
  """, ["true\nfalse", "true\ntrue", "false\nfalse"], 0, "== convertit \"0\" en 0, donc vrai. === voit un nombre et un texte, donc faux. En réconciliation, un id 42 et un id \"42\" ne sont pas la même chose.")
r(2, "typeof", "typeof dit le type d'une valeur : \"string\" (texte), \"number\", \"boolean\"... Number() convertit un texte en nombre.",
  """
  const m = "1250";
  console.log(typeof m, typeof Number(m));
  """, ["string number", "number number", "string string"], 0, "m reste un texte, Number(m) est un nombre. C'est ton CAST(m AS INTEGER).")

r(3, "Les template literals", "Entre accents graves ` ` , ${variable} est remplacé par sa valeur. C'est la façon moderne de fabriquer un texte.",
  """
  const nom = "João";
  const n = 3;
  console.log(`${nom} a ${n} imprimantes`);
  """, ["João a 3 imprimantes", "${nom} a ${n} imprimantes", "nom a n imprimantes"], 0, "Les accents graves activent le remplacement. Avec des guillemets normaux, ${nom} resterait tel quel.")
r(3, "Nettoyer un email", ".trim() enlève les espaces autour, .toLowerCase() met en minuscules. On peut les enchaîner.",
  """
  const email = "  Ana@MAIL.be ";
  console.log(email.trim().toLowerCase());
  """, ["ana@mail.be", "Ana@MAIL.be", "  ana@mail.be "], 0, "C'est ton LOWER(TRIM(email)) en SQL, appliqué de gauche à droite.")
r(3, "Découper un texte", ".slice(0, 2) prend les caractères de la position 0 à 2 exclue. .length compte les caractères.",
  """
  const iban = "BE68539007547034";
  console.log(iban.slice(0, 2), iban.length);
  """, ["BE 16", "BE6 16", "BE 14"], 0, "slice(0, 2) = SUBSTR(iban, 1, 2) en SQL. L'IBAN belge fait 16 caractères.")

r(4, "Si, sinon si, sinon", "if teste une condition entre parenthèses. else if ajoute un cas. JavaScript s'arrête au PREMIER test vrai.",
  """
  const note = 15;
  if (note >= 16) {
    console.log("A");
  } else if (note >= 12) {
    console.log("B");
  } else {
    console.log("C");
  }
  """, ["B", "A", "B\nC"], 0, "15 >= 16 est faux, 15 >= 12 est vrai : B, et la suite est ignorée. C'est ton CASE WHEN.")
r(4, "&& et ||", "&& (et) : les deux conditions doivent être vraies. || (ou) : une seule suffit.",
  """
  const age = 17;
  const pays = "BE";
  if (age >= 18 && pays === "BE") {
    console.log("accepté");
  } else {
    console.log("refusé");
  }
  """, ["refusé", "accepté", "Une erreur"], 0, "pays === \"BE\" est vrai mais age >= 18 est faux : avec &&, tout est faux. Même logique qu'un WHERE avec AND.")
r(4, "La condition en une ligne", "condition ? valeurSiVrai : valeurSiFaux choisit une valeur en une ligne. On l'appelle le ternaire.",
  """
  const m = 80;
  const cat = m > 100 ? "gros" : "petit";
  console.log(cat);
  """, ["petit", "gros", "true"], 0, "80 > 100 est faux, donc la valeur après les deux-points. Un CASE WHEN m > 100 THEN 'gros' ELSE 'petit' END en une ligne.")

r(5, "Lire un tableau", "Un tableau range des valeurs dans l'ordre. v[0] est le premier. Le dernier est v[v.length - 1].",
  """
  const v = ["a", "b", "c"];
  console.log(v[0], v[v.length - 1]);
  """, ["a c", "a b", "b c"], 0, "Les positions commencent à 0 : avec 3 éléments, la dernière est 2, soit length - 1.")
r(5, "Ajouter à un tableau", ".push() ajoute à la fin. .join(\", \") colle les éléments en un texte, pratique pour les afficher.",
  """
  const l = [1, 2];
  l.push(5);
  console.log(l.length, l.join(", "));
  """, ["3 1, 2, 5", "2 1, 2", "3 5, 1, 2"], 0, "push ajoute à la fin, comme un INSERT d'une ligne. Note : un tableau const peut changer de contenu, on ne peut juste pas le remplacer.")
r(5, "Parcourir avec for...of", "for (const m of tableau) { ... } exécute le bloc une fois par élément.",
  """
  let total = 0;
  for (const m of [10, 20, 5]) {
    total += m;
  }
  console.log(total);
  """, ["35", "5", "10\n30\n35"], 0, "Le console.log est après l'accolade fermante : il s'exécute une seule fois, à la fin. C'est ton SUM(m).")

r(6, "Lire une propriété", "Un objet associe des noms (clés) à des valeurs, comme une ligne de table. On lit avec c.ville ou c[\"ville\"].",
  """
  const c = { id: 7, ville: "Wavre" };
  console.log(c.ville, c["id"]);
  """, ["Wavre 7", "ville id", "Wavre undefined"], 0, "Les deux écritures marchent. Les crochets servent quand le nom de la colonne est dans une variable.")
r(6, "Une clé absente", "Lire une clé qui n'existe pas donne undefined, sans erreur. a ?? b donne b si a est undefined ou null.",
  """
  const c = { id: 7 };
  console.log(c.tel ?? "inconnu");
  """, ["inconnu", "undefined", "Une erreur"], 0, "c.tel vaut undefined, donc ?? prend la valeur de secours. C'est ton COALESCE(tel, 'inconnu').")
r(6, "null ou undefined", "null = vide exprès (quelqu'un a mis « rien »). undefined = jamais rempli. Collés à un texte, ils s'écrivent tels quels.",
  """
  const client = { tel: null };
  console.log("tel: " + client.tel + ", fax: " + client.fax);
  """, ["tel: null, fax: undefined", "tel: undefined, fax: undefined", "tel: null, fax: null"], 0,
  "tel existe et vaut null ; fax n'existe pas. Une API renvoie souvent null pour un champ vide : c'est ton NULL SQL. Un undefined signale plutôt une clé mal orthographiée.")

r(7, "Une fonction qui renvoie", "function nom(paramètres) { ... } crée une fonction. return renvoie le résultat à celui qui l'appelle.",
  """
  function double(x) {
    return x * 2;
  }
  console.log(double(4));
  """, ["8", "4", "x * 2"], 0, "double(4) exécute le corps avec x = 4 et renvoie 8.")
r(7, "La fonction fléchée", "(prix) => prix - 10 est une fonction fléchée : paramètres, flèche, résultat. Sans accolades, le résultat est renvoyé tout seul.",
  """
  const remise = (prix) => prix - 10;
  console.log(remise(50));
  """, ["40", "50", "prix - 10"], 0, "C'est la même chose que function remise(prix) { return prix - 10; }, en plus court. Tu la verras partout dans le code moderne.")
r(7, "Afficher n'est pas renvoyer", "Une fonction sans return renvoie undefined, même si elle affiche quelque chose.",
  """
  function f(x) {
    console.log(x * 2);
  }
  const r = f(3);
  console.log("r = " + r);
  """, ["6\nr = undefined", "6\nr = 6", "r = undefined"], 0, "f affiche 6 mais ne renvoie rien : r vaut undefined. Erreur très fréquente quand on débute.")

r(8, "map : transformer chaque élément", ".map(fonction) applique la fonction à chaque élément et renvoie un NOUVEAU tableau de même taille.",
  """
  const m = [10, 20];
  console.log(m.map(x => x + 5).join(", "));
  """, ["15, 25", "10, 20, 5", "30"], 0, "C'est ton SELECT m + 5 FROM t : une valeur calculée par ligne.")
r(8, "filter : garder certaines lignes", ".filter(fonction) garde les éléments pour lesquels la fonction répond vrai.",
  """
  const m = [120, 40, 300];
  console.log(m.filter(x => x > 100).join(", "));
  """, ["120, 300", "40", "true, false, true"], 0, "C'est ton WHERE m > 100. filter renvoie les éléments, pas les vrai/faux.")
r(8, "reduce : tout résumer", ".reduce((acc, x) => acc + x, 0) part de 0 et ajoute chaque élément à l'accumulateur acc.",
  """
  const m = [10, 20, 5];
  console.log(m.reduce((acc, x) => acc + x, 0));
  """, ["35", "0", "10,20,5"], 0, "acc vaut 0, puis 10, 30, 35. C'est ton SUM(m) : reduce résume un tableau en une seule valeur.")

r(9, "Le piège de sort", ".sort() sans argument trie comme des TEXTES, même des nombres. Il modifie le tableau lui-même.",
  """
  const v = [10, 9, 1];
  v.sort();
  console.log(v.join(" "));
  """, ["1 10 9", "1 9 10", "10 9 1"], 0, "En texte, \"10\" passe avant \"9\" car \"1\" < \"9\". Pour des nombres, on écrit v.sort((a, b) => a - b). Même piège qu'un ORDER BY sur une colonne VARCHAR.")
r(9, "JSON.stringify", "JSON.stringify(objet) transforme un objet en texte JSON, le format des API et des fichiers .json.",
  """
  const c = { id: 7, actif: true };
  const txt = JSON.stringify(c);
  console.log(txt, typeof txt);
  """, ["{\"id\":7,\"actif\":true} string", "{id: 7, actif: true} object", "{\"id\":7,\"actif\":true} object"], 0,
  "En JSON, les clés ont des guillemets doubles et il n'y a pas d'espace. Le résultat est un simple texte, prêt à être envoyé ou stocké.")
r(9, "JSON.parse", "JSON.parse(texte) fait l'inverse : un texte JSON redevient un objet qu'on peut lire.",
  """
  const txt = '{"nom":"Ana","age":30}';
  const o = JSON.parse(txt);
  console.log(o.age + 1);
  """, ["31", "301", "Une erreur"], 0, "Après parse, age est un vrai nombre : 30 + 1 = 31. C'est ce que tu feras avec chaque réponse d'API.")

r(10, "Changer le texte de la page", "Dans une page web, document.querySelector(\"#total\") trouve l'élément d'id total. .textContent lit ou change son texte.",
  """
  const el = document.querySelector("#total");
  el.textContent = "Total : " + 42;
  console.log(el.textContent);
  """, ["Total : 42", "#total", "Total : "], 0, "C'est ainsi que ton appli affiche un score ou une pastille : on trouve l'élément, puis on change son texte.")
r(10, "Réagir à un clic", "addEventListener(\"click\", fonction) range la fonction : elle s'exécute PLUS TARD, à chaque clic. .click() simule un clic.",
  """
  const bouton = document.querySelector("#ok");
  let n = 0;
  bouton.addEventListener("click", () => { n++; });
  console.log("avant", n);
  bouton.click();
  bouton.click();
  console.log("après", n);
  """, ["avant 0\naprès 2", "avant 1\naprès 2", "avant 0\naprès 0"], 0, "Enregistrer l'écouteur n'exécute rien. Chaque clic lance la fonction, d'où 2. n++ veut dire n += 1.")
r(10, "Attendre une réponse : async et await", "Un appel réseau (fetch) prend du temps et renvoie une promesse. Dans une fonction async, await attend son résultat. Ici, fetchFaux imite fetch.",
  """
  function fetchFaux(url) {
    return Promise.resolve({ json: () => Promise.resolve([{ id: 1 }, { id: 2 }]) });
  }
  async function charge() {
    const rep = await fetchFaux("/api/clients");
    const data = await rep.json();
    console.log(data.length + " clients");
  }
  charge();
  """, ["2 clients", "undefined clients", "[object Promise] clients"], 0,
  "Deux attentes : la réponse, puis son contenu JSON (rep.json() est aussi une promesse). C'est le schéma de tout appel d'API en JavaScript.")

XR = []
def xr(code, options, answer, q="Qu'affiche ce code ?", expect=None):
    XR.append(dict(code=D(code), options=options, answer=answer, q=q, expect=expect))
xr("""
let a = 2;
let b = a;
a = 10;
console.log(b);
""", ["2", "10", "a"], 0)
xr('console.log("3" * "4", "3" + "4");', ["12 34", "34 34", "12 12"], 0)
xr("""
console.log(null == undefined);
console.log(null === undefined);
""", ["true\nfalse", "false\nfalse", "true\ntrue"], 0)
xr("""
const s = "Data Quality";
console.log(s.toLowerCase().replaceAll(" ", "_"));
""", ["data_quality", "Data_Quality", "data quality"], 0)
xr("""
const t = [5, 8, 2];
console.log(t[1] + t[t.length - 1]);
""", ["10", "7", "13"], 0)
xr("""
let n = 0;
for (let i = 1; i <= 3; i++) {
  n += i;
}
console.log(n);
""", ["6", "3", "10"], 0)
xr("""
const codes = ["BE", "NL"];
console.log(codes.includes("FR"), codes.indexOf("NL"));
""", ["false 1", "false 2", "true 1"], 0)
xr("""
const c = { a: 1 };
c.b = 2;
console.log(Object.keys(c).length);
""", ["2", "1", "3"], 0)
xr("""
const f = (a, b = 2) => a * b;
console.log(f(3), f(3, 3));
""", ["6 9", "3 9", "6 6"], 0)
xr("""
const v = [3, 20, 100].sort((a, b) => b - a);
console.log(v.join(" "));
""", ["100 20 3", "3 20 100", "20 3 100"], 0)
xr("""
async function go() {
  console.log("B");
  await null;
  console.log("D");
}
console.log("A");
go();
console.log("C");
""", ["A\nB\nC\nD", "A\nB\nD\nC", "A\nC\nB\nD"], 0)
xr("""
const el = document.querySelector("#inexistant");
console.log(el.textContent);
""", ["Une erreur TypeError : el vaut null", "undefined", "Un texte vide"], 0, q="Que se passe-t-il ?", expect="ERR:TypeError")

# ---------------- Grade 2 : compléter ----------------
LV2 = ["Texte : découper et recoller", "Valeurs vides et comparaisons", "Boucles plus fines", "Une table en JavaScript", "Compter et grouper",
       "Trier", "Fonctions utiles", "Erreurs et validation", "Réconcilier", "JSON d'API et async"]
C = []
def c(lv, title, base, code, want, options, answer, explain):
    C.append(dict(lv=lv, title=title, base=base, code=D(code), want=D(want), options=options, answer=answer, explain=explain))

c(1, "split : découper une ligne", "texte.split(\";\") découpe un texte à chaque ; et renvoie un tableau.",
  """
  const ligne = "Ana;Wavre;30";
  const champs = ligne.___(";");
  console.log(champs[1]);
  """, "Wavre", ["split", "trim", "join"], 0, "split découpe : [\"Ana\", \"Wavre\", \"30\"], et [1] prend le 2e champ. C'est ainsi qu'on lit une ligne de CSV à la main.")
c(1, "join : recoller", "tableau.join(\"-\") recolle les éléments avec - entre eux.",
  """
  console.log(["2026", "12", "04"].___("-"));
  """, "2026-12-04", ["join", "split", "concat"], 0, "join est l'inverse de split. Pratique pour fabriquer une date ISO ou une clé composée.")
c(1, "replaceAll : remplacer partout", "texte.replaceAll(a, b) remplace CHAQUE a par b. replace ne remplace que le premier.",
  """
  const tel = "0470 12 34 56";
  console.log(tel.___(" ", ""));
  """, "0470123456", ["replaceAll", "replace", "split"], 0, "replace(\" \", \"\") donnerait \"047012 34 56\" : seul le premier espace part. Un piège classique de nettoyage avant migration.")

c(2, "Un texte vide compte comme faux", "\"\", 0, null, undefined et NaN comptent comme faux dans un if. ! inverse.",
  """
  const email = "";
  if (___) {
    console.log("manquant");
  } else {
    console.log("ok");
  }
  """, "manquant", ["!email", "email", "email === null"], 0, "!email est vrai quand email est vide. Mais \"\" n'est pas null, d'où l'échec de la 3e option. Comme '' et NULL en SQL.")
c(2, "Une valeur de secours", "a ?? b vaut b seulement si a est null ou undefined.",
  """
  const c = { ville: null };
  console.log(c.ville ___ "inconnue");
  """, "inconnue", ["??", "&&", "==="], 0, "C'est ton COALESCE(ville, 'inconnue'). && renverrait null, === comparerait.")
c(2, "Comparer sans surprise", "=== compare valeur et type. Un code reçu en texte n'est pas égal au nombre.",
  """
  const code = "0";
  if (code ___ 0) {
    console.log("égal");
  } else {
    console.log("différent");
  }
  """, "différent", ["===", "==", "="], 0, "== convertirait et dirait égal. Un seul = essaie de ranger 0 dans la const : erreur. Toujours === pour comparer des clés.")

c(3, "while : tant que", "while (condition) { ... } répète tant que la condition est vraie. Fais-la évoluer, sinon la boucle ne s'arrête jamais.",
  """
  let n = 1;
  while (n ___ 100) {
    n = n * 2;
  }
  console.log(n);
  """, "128", ["<", ">", "==="], 0, "On double tant que n < 100 : 1, 2, 4, ... 64, 128. À 128, la condition est fausse et on sort.")
c(3, "break : sortir tout de suite", "break arrête la boucle immédiatement. continue passe au tour suivant.",
  """
  for (const x of [3, 12, 15]) {
    if (x > 10) {
      console.log("trouvé", x);
      ___;
    }
  }
  """, "trouvé 12", ["break", "continue", "null"], 0, "break sort au premier trouvé. Avec continue, ou une ligne qui ne fait rien, 15 serait aussi affiché.")
c(3, "La boucle for classique", "for (let i = 0; i < n; i++) compte de 0 à n - 1. Utile quand tu as besoin de la position.",
  """
  const noms = ["Ana", "Bob"];
  for (let i = 0; i ___ noms.length; i++) {
    console.log(i, noms[i]);
  }
  """, "0 Ana\n1 Bob", ["<", "<=", ">"], 0, "Avec <=, on irait jusqu'à la position 2, qui n'existe pas (undefined). L'erreur « un de trop » est la plus classique des boucles.")

c(4, "Une table en JavaScript", "Un tableau d'objets, c'est une table : chaque objet est une ligne. C'est exactement ce que renvoie une API.",
  """
  const clients = [{ nom: "Ana", ville: "Wavre" }, { nom: "Bob", ville: "Gand" }];
  for (const c of clients) {
    console.log(c.___);
  }
  """, "Ana\nBob", ["nom", "ville", "[0]"], 0, "c.nom lit la colonne nom de chaque ligne. c.[0] n'est pas du JavaScript valide.")
c(4, "Filtrer puis choisir une colonne", "filter garde des lignes, map garde une colonne : SELECT nom FROM clients WHERE ...",
  """
  const clients = [{ nom: "Ana", ville: "Wavre" }, { nom: "Bob", ville: "Gand" }];
  const noms = clients.filter(c => c.ville ___ "Wavre").map(c => c.nom);
  console.log(noms.join(", "));
  """, "Ana", ["===", "!==", "="], 0, "Avec un seul =, on écrase la ville de chaque ligne et tout passe : un bug silencieux qui modifie tes données.")
c(4, "find : la première ligne", ".find(fonction) renvoie la PREMIÈRE ligne qui répond vrai (ou undefined).",
  """
  const clients = [{ nom: "Ana", ville: "Wavre" }, { nom: "Bob", ville: "Gand" }];
  const c = clients.___(c => c.nom === "Bob");
  console.log(c.ville);
  """, "Gand", ["find", "filter", "some"], 0, "filter renverrait un tableau (sans propriété ville), some renverrait juste true. find = WHERE ... LIMIT 1.")

c(5, "Compter par valeur", "compte[v] = (compte[v] ?? 0) + 1 : la recette pour compter. C'est un GROUP BY ... COUNT(*) fait main.",
  """
  const villes = ["Wavre", "Gand", "Wavre"];
  const compte = {};
  for (const v of villes) {
    compte[v] = (compte[v] ___ 0) + 1;
  }
  console.log(JSON.stringify(compte));
  """, "{\"Wavre\":2,\"Gand\":1}", ["??", "&&", "+"], 0, "La première fois, compte[v] est undefined : ?? donne 0, puis + 1. Sans ça, undefined + 1 donne NaN.")
c(5, "Sommer par clé", "Même recette que pour compter, mais on ajoute une quantité au lieu de 1.",
  """
  const ventes = [{ mat: "PLA", g: 10 }, { mat: "PETG", g: 5 }, { mat: "PLA", g: 7 }];
  const tot = {};
  for (const v of ventes) {
    tot[v.mat] = (tot[v.mat] ?? 0) ___ v.g;
  }
  console.log(JSON.stringify(tot));
  """, "{\"PLA\":17,\"PETG\":5}", ["+", "-", "*"], 0, "GROUP BY mat avec SUM(g). Le motif (x ?? 0) + valeur revient partout en data.")
c(5, "La valeur de départ de reduce", "Le 2e argument de reduce est la valeur de départ de l'accumulateur.",
  """
  const ventes = [{ g: 10 }, { g: 5 }, { g: 7 }];
  const total = ventes.reduce((acc, v) => acc + v.g, ___);
  console.log(total);
  """, "22", ["0", "\"\"", "1"], 0, "Avec \"\", on partirait d'un texte et + collerait : \"1057\". Avec 1, le total serait faux d'une unité.")

c(6, "Trier des nombres", "sort((a, b) => a - b) trie des nombres du plus petit au plus grand. b - a, du plus grand au plus petit.",
  """
  console.log([10, 9, 1].sort(___).join(" "));
  """, "1 9 10", ["(a, b) => a - b", "(a, b) => b - a", ""], 0, "Sans fonction, sort trie comme des textes : 1 10 9. La fonction dit qui passe devant.")
c(6, "Trier par une colonne", "Pour trier des lignes, on compare une colonne : (a, b) => a.v - b.v. C'est ton ORDER BY v.",
  """
  const prix = [{ p: "A", v: 30 }, { p: "B", v: 10 }];
  prix.sort((a, b) => ___);
  console.log(prix.map(x => x.p).join(" "));
  """, "B A", ["a.v - b.v", "b.v - a.v", "a.p - b.p"], 0, "a.p - b.p soustrait des textes : NaN, et rien ne bouge. Pour trier du texte, il faut localeCompare.")
c(6, "Trier du texte comme un humain", "a.localeCompare(b) compare deux textes selon la langue : les majuscules ne passent plus avant tout le reste.",
  """
  const noms = ["bob", "Ana", "Carl"];
  noms.sort((a, b) => a.___(b));
  console.log(noms.join(" "));
  """, "Ana bob Carl", ["localeCompare", "concat", "includes"], 0, "Un sort() simple donnerait Ana Carl bob : les majuscules d'abord. Un vrai sujet de data quality sur des listes de noms.")

c(7, "Un paramètre par défaut", "(ht, tva = 21) : si on ne donne pas tva, elle vaut 21.",
  """
  const ttc = (ht, tva ___ 21) => ht + ht * tva / 100;
  console.log(ttc(200));
  """, "242", ["=", "==", ":"], 0, "200 + 200 × 21 / 100 = 242. Les valeurs par défaut évitent d'oublier un paramètre.")
c(7, "Une fonction qui teste", "Une fonction peut renvoyer directement le résultat d'un test : true ou false.",
  """
  const estPair = n => n % 2 ___ 0;
  console.log(estPair(4), estPair(7));
  """, "true false", ["===", "!==", "="], 0, "% donne le reste de la division. 4 % 2 vaut 0 : pair. Avec un seul =, le code ne se lance même pas.")
c(7, "Renvoyer un texte construit", "Une fonction fléchée peut renvoyer un template literal.",
  """
  const salut = nom => ___;
  console.log(salut("Ana"));
  """, "Bonjour Ana", ["`Bonjour ${nom}`", "\"Bonjour ${nom}\"", "`Bonjour nom`"], 0, "Seuls les accents graves remplacent ${nom}. Avec des guillemets, tu obtiens le texte brut.")

c(8, "try / catch", "try essaie un bloc. Si une erreur arrive, catch (e) l'attrape au lieu de tout arrêter.",
  """
  try {
    JSON.parse("{pas du json}");
    console.log("ok");
  } ___ (e) {
    console.log("JSON invalide");
  }
  """, "JSON invalide", ["catch", "except", "finally"], 0, "except, c'est Python. En JavaScript, c'est catch. Indispensable quand tu lis un fichier ou une API que tu ne contrôles pas.")
c(8, "Lever sa propre erreur", "throw new Error(\"message\") arrête la fonction et signale le problème. e.message relit le texte.",
  """
  function verifie(age) {
    if (age < 0) ___ new Error("âge négatif");
    return age;
  }
  try {
    verifie(-1);
  } catch (e) {
    console.log(e.message);
  }
  """, "âge négatif", ["throw", "return", "console.log"], 0, "return renverrait l'erreur comme une valeur normale, sans rien arrêter. throw déclenche le catch : c'est ainsi qu'une règle de validation bloque une ligne.")
c(8, "Un nombre invalide", "Number(\"abc\") donne NaN (Not a Number). Number.isNaN(x) le détecte.",
  """
  const m = Number("12,5");
  console.log(___(m) ? "invalide" : m);
  """, "invalide", ["Number.isNaN", "Number.isInteger", "Boolean"], 0, "JavaScript attend un point décimal : \"12,5\" donne NaN. Un montant belge non converti, c'est une ligne rejetée en migration.")

c(9, "Set et has", "new Set(tableau) crée un ensemble sans doublons. .has(x) répond s'il contient x, très vite.",
  """
  const cible = new Set([1, 2, 4]);
  const manquants = [1, 2, 3, 4].filter(id => !cible.___(id));
  console.log(manquants.join(", "));
  """, "3", ["has", "includes", "add"], 0, "Un Set n'a pas includes (c'est pour les tableaux). Les manquants : ton LEFT JOIN cible ... WHERE cible.id IS NULL.")
c(9, "Dédoublonner", "Un Set ne garde chaque valeur qu'une fois. .size donne sa taille.",
  """
  const ids = [3, 1, 3, 2, 1];
  console.log(new Set(ids).___);
  """, "3", ["size", "length", "count"], 0, "Un Set a size, un tableau a length. Ici : COUNT(DISTINCT id) = 3.")
c(9, "Les lignes en trop", "!tableau.includes(x) répond vrai si x n'est PAS dans le tableau.",
  """
  const src = [1, 2, 3];
  const cible = [2, 3, 9];
  console.log(cible.filter(id => !src.___(id)).join(", "));
  """, "9", ["includes", "indexOf", "at"], 0, "indexOf renvoie une position (0, 1, 2...) ou -1 : !indexOf ne veut rien dire. Les lignes de la cible absentes de la source : des lignes en trop.")

c(10, "Lire une réponse d'API", "Une API renvoie du texte JSON. JSON.parse le transforme en objet.",
  """
  const rep = '{"clients":[{"id":1},{"id":2}]}';
  const data = JSON.___(rep);
  console.log(data.clients.length);
  """, "2", ["parse", "stringify", "from"], 0, "stringify va dans l'autre sens (objet vers texte). Après parse, data.clients est un vrai tableau.")
c(10, "Ne pas oublier await", "Sans await, on récupère la promesse, pas le résultat.",
  """
  function apiFausse() {
    return Promise.resolve({ total: 3 });
  }
  async function main() {
    const r = ___ apiFausse();
    console.log(r.total);
  }
  main();
  """, "3", ["await", "async", "return"], 0, "Sans await, r est une promesse et r.total vaut undefined. C'est LE bug numéro un avec fetch.")
c(10, "Vérifier la réponse", "Une réponse fetch a .ok (vrai si le code HTTP est 200 à 299) et .status (le code).",
  """
  async function charge(fetchFn) {
    const rep = await fetchFn();
    if (!rep.___) {
      console.log("Erreur HTTP", rep.status);
      return;
    }
    console.log("ok");
  }
  charge(() => Promise.resolve({ ok: false, status: 404, json: () => Promise.resolve({}) }));
  """, "Erreur HTTP 404", ["ok", "status", "json"], 0, "fetch ne lève pas d'erreur sur un 404 : c'est à toi de tester rep.ok. Sinon tu traites une page d'erreur comme des données.")

XC = []
def xc(code, want, options, answer):
    XC.append(dict(code=D(code), want=D(want), options=options, answer=answer))
xc("""
const nom = "  ana  ";
console.log(nom.___());
""", "ana", ["trim", "toUpperCase", "slice"], 0)
xc("""
const t = "data quality lead".split(" ").map(w => w[0].___() + w.slice(1));
console.log(t.join(" "));
""", "Data Quality Lead", ["toUpperCase", "toLowerCase", "trim"], 0)
xc("""
let n = 0;
while (n ___ 3) {
  n++;
}
console.log(n);
""", "3", ["<", "<=", ">"], 0)
xc("""
const rows = [{ id: 1, ok: true }, { id: 2, ok: false }];
console.log(rows.filter(r => ___).map(r => r.id).join(","));
""", "2", ["!r.ok", "r.ok", "r.id === 1"], 0)
xc("""
const c = {};
for (const m of ["PLA", "PLA", "ABS"]) {
  c[m] = (c[m] ?? 0) + 1;
}
console.log(c.___);
""", "2", ["PLA", "ABS", "length"], 0)
xc("""
console.log(["b", "a", "c"].___().join(""));
""", "abc", ["sort", "reverse", "flat"], 0)
xc("""
const carre = x => ___;
console.log(carre(4));
""", "16", ["x * x", "{ x * x }", "x + x"], 0)
xc("""
try {
  null.length;
} catch (e) {
  console.log(e.___);
}
""", "TypeError", ["name", "message", "type"], 0)
xc("""
const a = new Set([1, 2]);
const b = [2, 3];
console.log(b.filter(x => a.___(x)).join(","));
""", "2", ["has", "add", "size"], 0)
xc("""
const txt = JSON.___({ id: 1 });
console.log(txt);
""", "{\"id\":1}", ["stringify", "parse", "toString"], 0)
xc("""
async function f() {
  return 5;
}
f().___(v => console.log(v * 2));
""", "10", ["then", "map", "catch"], 0)
xc("""
console.log([1, 2, 3].___((s, x) => s + x, 0));
""", "6", ["reduce", "map", "filter"], 0)

# ---------------- Grade 3 : écrire ----------------
LV3 = ["Tes premières fonctions", "Nettoyer du texte", "Décider", "Boucles et tableaux", "Objets et comptages",
       "Requêtes sur un tableau d'objets", "Trier et classer", "Valider les données", "Réconcilier", "JSON d'API et appli"]
W = []
def w(lv, title, base, task, starter, tests, hint, solution):
    W.append(dict(lv=lv, title=title, base=base, task=task, starter=D(starter) + "\n", tests=D(tests), hint=hint, solution=D(solution)))

w(1, "Aire d'un plateau", "function nom(paramètres) { return ...; }. Les tests appellent ta fonction et comparent le résultat avec eq(obtenu, attendu).",
  "Écris aire(l, h) qui renvoie l'aire d'un rectangle (l fois h).",
  "function aire(l, h) {\n  // à toi\n}",
  "eq(aire(2, 3), 6);\neq(aire(10, 0), 0);", "return l * h;",
  "function aire(l, h) {\n  return l * h;\n}")
w(1, "Prix TVA comprise", "Math.round(x * 100) / 100 arrondit à 2 décimales.",
  "Écris ttc(ht) qui renvoie le prix TVA 21 % comprise, arrondi à 2 décimales.",
  "function ttc(ht) {\n  // à toi\n}",
  "eq(ttc(100), 121);\neq(ttc(9.99), 12.09);", "return Math.round(ht * 1.21 * 100) / 100;",
  "function ttc(ht) {\n  return Math.round(ht * 1.21 * 100) / 100;\n}")
w(1, "Initiales", "texte[0] donne la première lettre. Un template literal colle le tout.",
  "Écris initiales(prenom, nom) qui renvoie par exemple \"A.L.\" pour Ana Lima, en majuscules.",
  "function initiales(prenom, nom) {\n  // à toi\n}",
  "eq(initiales(\"Ana\", \"Lima\"), \"A.L.\");\neq(initiales(\"joão\", \"silva\"), \"J.S.\");", "return `${prenom[0].toUpperCase()}.${nom[0].toUpperCase()}.`;",
  "function initiales(prenom, nom) {\n  return `${prenom[0].toUpperCase()}.${nom[0].toUpperCase()}.`;\n}")

w(2, "Normaliser un téléphone", "Tu peux enchaîner plusieurs .replaceAll().",
  "Écris normaliseTel(s) qui enlève les espaces, les points et les / d'un numéro.",
  "function normaliseTel(s) {\n  // à toi\n}",
  "eq(normaliseTel(\"0470 12.34/56\"), \"0470123456\");\neq(normaliseTel(\"010 22 33 44\"), \"010223344\");", "s.replaceAll(\" \", \"\").replaceAll(\".\", \"\").replaceAll(\"/\", \"\")",
  "function normaliseTel(s) {\n  return s.replaceAll(\" \", \"\").replaceAll(\".\", \"\").replaceAll(\"/\", \"\");\n}")
w(2, "Masquer un IBAN (RGPD)", "s.slice(0, 4) = les 4 premiers caractères, s.slice(-4) = les 4 derniers. \"*\".repeat(3) donne \"***\".",
  "Écris masqueIban(s) qui garde les 4 premiers et les 4 derniers caractères, et remplace tout le milieu par des *.",
  "function masqueIban(s) {\n  // à toi\n}",
  "eq(masqueIban(\"BE68539007547034\"), \"BE68********7034\");\neq(masqueIban(\"NL91ABNA0417164300\").length, 18);", "s.slice(0, 4) + \"*\".repeat(s.length - 8) + s.slice(-4)",
  "function masqueIban(s) {\n  return s.slice(0, 4) + \"*\".repeat(s.length - 8) + s.slice(-4);\n}")
w(2, "Fabriquer un slug", "Un slug est un identifiant propre pour une URL ou un nom de fichier.",
  "Écris slug(titre) : enlève les espaces autour, met en minuscules et remplace les espaces par des -.",
  "function slug(titre) {\n  // à toi\n}",
  "eq(slug(\" Data Quality Lead \"), \"data-quality-lead\");\neq(slug(\"Kizuna\"), \"kizuna\");", "titre.trim().toLowerCase().replaceAll(\" \", \"-\")",
  "function slug(titre) {\n  return titre.trim().toLowerCase().replaceAll(\" \", \"-\");\n}")

w(3, "Catégoriser un montant", "if / else if / else, testés dans l'ordre. Un return sort de la fonction tout de suite.",
  "Écris categorie(m) : \"petit\" si m < 100, \"moyen\" si m < 1000, sinon \"gros\".",
  "function categorie(m) {\n  // à toi\n}",
  "eq(categorie(50), \"petit\");\neq(categorie(100), \"moyen\");\neq(categorie(999), \"moyen\");\neq(categorie(5000), \"gros\");", "if (m < 100) return \"petit\"; puis if (m < 1000) ...",
  "function categorie(m) {\n  if (m < 100) return \"petit\";\n  if (m < 1000) return \"moyen\";\n  return \"gros\";\n}")
w(3, "Un âge plausible", "a >= 0 && a <= 120 vaut directement true ou false.",
  "Écris ageValide(a) qui renvoie true si a est entre 0 et 120 inclus, sinon false.",
  "function ageValide(a) {\n  // à toi\n}",
  "eq(ageValide(0), true);\neq(ageValide(120), true);\neq(ageValide(-1), false);\neq(ageValide(150), false);", "return a >= 0 && a <= 120;",
  "function ageValide(a) {\n  return a >= 0 && a <= 120;\n}")
w(3, "Statut d'un comptage", "Un contrôle de migration compare le nombre de lignes source et cible.",
  "Écris statut(src, cible) : \"OK\" si égaux, \"MANQUANT\" si cible < src, sinon \"EN TROP\".",
  "function statut(src, cible) {\n  // à toi\n}",
  "eq(statut(10, 10), \"OK\");\neq(statut(10, 8), \"MANQUANT\");\neq(statut(10, 12), \"EN TROP\");", "if (src === cible) return \"OK\"; puis if (cible < src) ...",
  "function statut(src, cible) {\n  if (src === cible) return \"OK\";\n  if (cible < src) return \"MANQUANT\";\n  return \"EN TROP\";\n}")

w(4, "Total à la main", "Un accumulateur : let t = 0, puis t += x dans une boucle for...of.",
  "Écris total(liste) qui additionne les nombres avec une boucle.",
  "function total(liste) {\n  // à toi\n}",
  "eq(total([1, 2, 3]), 6);\neq(total([]), 0);", "let t = 0; for (const x of liste) t += x; return t;",
  "function total(liste) {\n  let t = 0;\n  for (const x of liste) t += x;\n  return t;\n}")
w(4, "Garder les positifs", "filter garde les éléments pour lesquels la fonction répond vrai.",
  "Écris positifs(liste) qui renvoie seulement les nombres strictement positifs, dans le même ordre.",
  "function positifs(liste) {\n  // à toi\n}",
  "eq(positifs([3, -1, 0, 5]), [3, 5]);\neq(positifs([]), []);", "return liste.filter(x => x > 0);",
  "function positifs(liste) {\n  return liste.filter(x => x > 0);\n}")
w(4, "Une moyenne sûre", "Diviser par la longueur d'un tableau vide donne NaN. On teste d'abord.",
  "Écris moyenne(liste) qui renvoie la moyenne, ou 0 si la liste est vide.",
  "function moyenne(liste) {\n  // à toi\n}",
  "eq(moyenne([10, 20]), 15);\neq(moyenne([]), 0);", "if (liste.length === 0) return 0; puis la somme (reduce) divisée par liste.length",
  "function moyenne(liste) {\n  if (liste.length === 0) return 0;\n  return liste.reduce((a, x) => a + x, 0) / liste.length;\n}")

w(5, "Compter par ville", "La recette : d[k] = (d[k] ?? 0) + 1.",
  "Écris compteVilles(villes) qui renvoie un objet ville → nombre d'apparitions.",
  "function compteVilles(villes) {\n  const d = {};\n  // à toi\n  return d;\n}",
  "const r = compteVilles([\"Wavre\", \"Gand\", \"Wavre\"]);\neq(r.Wavre, 2);\neq(r.Gand, 1);\neq(Object.keys(r).length, 2);\neq(compteVilles([]), {});", "for (const v of villes) d[v] = (d[v] ?? 0) + 1;",
  "function compteVilles(villes) {\n  const d = {};\n  for (const v of villes) d[v] = (d[v] ?? 0) + 1;\n  return d;\n}")
w(5, "Une table de correspondance", "Une table de mapping (ancien code → nouveau code) est un objet. mapping[code] lit la valeur dont le nom est dans la variable code.",
  "Écris convertit(codes, mapping) qui remplace chaque code par sa valeur dans mapping, et met \"INCONNU\" si le code n'y est pas.",
  "function convertit(codes, mapping) {\n  // à toi\n}",
  "eq(convertit([\"A\", \"B\", \"Z\"], { A: \"AUTO\", B: \"HABITATION\" }), [\"AUTO\", \"HABITATION\", \"INCONNU\"]);\neq(convertit([], {}), []);", "return codes.map(c => mapping[c] ?? \"INCONNU\");",
  "function convertit(codes, mapping) {\n  return codes.map(c => mapping[c] ?? \"INCONNU\");\n}")
w(5, "Inverser un objet", "Object.entries(o) donne les paires [clé, valeur]. for (const [k, v] of Object.entries(o)) les sépare.",
  "Écris inverse(o) qui renvoie un objet où les valeurs deviennent les clés et inversement.",
  "function inverse(o) {\n  // à toi\n}",
  "eq(inverse({ BE: \"Belgique\", NL: \"Pays-Bas\" }), { Belgique: \"BE\", \"Pays-Bas\": \"NL\" });\neq(inverse({}), {});", "const out = {}; for (const [k, v] of Object.entries(o)) out[v] = k; return out;",
  "function inverse(o) {\n  const out = {};\n  for (const [k, v] of Object.entries(o)) out[v] = k;\n  return out;\n}")

w(6, "WHERE", "Une table = un tableau d'objets. filter, c'est ton WHERE.",
  "Écris filtre(rows, ville) qui renvoie les lignes dont la propriété ville vaut ville.",
  "function filtre(rows, ville) {\n  // à toi\n}",
  "const R = [{ id: 1, ville: \"Wavre\" }, { id: 2, ville: \"Gand\" }, { id: 3, ville: \"Wavre\" }];\neq(filtre(R, \"Wavre\"), [R[0], R[2]]);\neq(filtre(R, \"Liège\"), []);", "return rows.filter(r => r.ville === ville);",
  "function filtre(rows, ville) {\n  return rows.filter(r => r.ville === ville);\n}")
w(6, "SELECT une colonne", "r[nom] lit la colonne dont le nom est dans la variable nom.",
  "Écris colonne(rows, nom) qui renvoie le tableau des valeurs de la colonne nom.",
  "function colonne(rows, nom) {\n  // à toi\n}",
  "const R = [{ id: 1, m: 10 }, { id: 2, m: 5 }];\neq(colonne(R, \"m\"), [10, 5]);\neq(colonne(R, \"id\"), [1, 2]);", "return rows.map(r => r[nom]);",
  "function colonne(rows, nom) {\n  return rows.map(r => r[nom]);\n}")
w(6, "GROUP BY + SUM", "Même recette que pour compter, avec une valeur au lieu de 1.",
  "Écris totalPar(rows, cle, val) qui renvoie un objet valeur de cle → somme de val.",
  "function totalPar(rows, cle, val) {\n  const d = {};\n  // à toi\n  return d;\n}",
  "const R = [{ mat: \"PLA\", g: 10 }, { mat: \"PETG\", g: 5 }, { mat: \"PLA\", g: 7 }];\nconst t = totalPar(R, \"mat\", \"g\");\neq(t.PLA, 17);\neq(t.PETG, 5);\neq(Object.keys(t).length, 2);", "for (const r of rows) d[r[cle]] = (d[r[cle]] ?? 0) + r[val];",
  "function totalPar(rows, cle, val) {\n  const d = {};\n  for (const r of rows) d[r[cle]] = (d[r[cle]] ?? 0) + r[val];\n  return d;\n}")

w(7, "Top N", "sort modifie le tableau d'origine : on trie une copie [...rows]. .slice(0, n) garde les n premiers.",
  "Écris top(rows, n) qui renvoie les n lignes au plus gros montant, du plus grand au plus petit, sans modifier rows.",
  "function top(rows, n) {\n  // à toi\n}",
  "const R = [{ id: 1, montant: 50 }, { id: 2, montant: 200 }, { id: 3, montant: 120 }];\neq(top(R, 2).map(r => r.id), [2, 3]);\neq(top(R, 0), []);\neq(R[0].id, 1);", "return [...rows].sort((a, b) => b.montant - a.montant).slice(0, n);",
  "function top(rows, n) {\n  return [...rows].sort((a, b) => b.montant - a.montant).slice(0, n);\n}")
w(7, "Tri alphabétique humain", "a.localeCompare(b) compare deux textes sans mettre toutes les majuscules devant.",
  "Écris trieNoms(noms) qui renvoie les noms triés sans tenir compte des majuscules.",
  "function trieNoms(noms) {\n  // à toi\n}",
  "eq(trieNoms([\"bob\", \"Ana\", \"Carl\"]), [\"Ana\", \"bob\", \"Carl\"]);", "return [...noms].sort((a, b) => a.localeCompare(b));",
  "function trieNoms(noms) {\n  return [...noms].sort((a, b) => a.localeCompare(b));\n}")
w(7, "Classement", "Object.keys(o) donne la liste des clés. On la trie selon la valeur : (a, b) => o[b] - o[a].",
  "Écris classement(scores), scores étant un objet nom → score, qui renvoie les noms du meilleur au moins bon.",
  "function classement(scores) {\n  // à toi\n}",
  "eq(classement({ Ana: 12, Bob: 18, Zoé: 15 }), [\"Bob\", \"Zoé\", \"Ana\"]);", "return Object.keys(scores).sort((a, b) => scores[b] - scores[a]);",
  "function classement(scores) {\n  return Object.keys(scores).sort((a, b) => scores[b] - scores[a]);\n}")

w(8, "Un nombre à la belge", "En Belgique, on écrit souvent 12,5. Number() attend 12.5 et renvoie NaN sinon.",
  "Écris toNombre(s) : remplace la virgule par un point et convertit en nombre. Renvoie null si ce n'est pas un nombre.",
  "function toNombre(s) {\n  // à toi\n}",
  "eq(toNombre(\"12,5\"), 12.5);\neq(toNombre(\"3\"), 3);\neq(toNombre(\"abc\"), null);", "const n = Number(s.replace(\",\", \".\")); return Number.isNaN(n) ? null : n;",
  "function toNombre(s) {\n  const n = Number(s.replace(\",\", \".\"));\n  return Number.isNaN(n) ? null : n;\n}")
w(8, "Règle de qualité : email", "s.split(\"@\") coupe au @ : un email correct donne exactement 2 morceaux.",
  "Écris emailOk(s) : true si s contient exactement un @ et un point dans la partie après le @, sinon false.",
  "function emailOk(s) {\n  // à toi\n}",
  "eq(emailOk(\"ana@mail.be\"), true);\neq(emailOk(\"ana@mail\"), false);\neq(emailOk(\"a@b@c.be\"), false);\neq(emailOk(\"ana.mail.be\"), false);", "const p = s.split(\"@\"); return p.length === 2 && p[1].includes(\".\");",
  "function emailOk(s) {\n  const p = s.split(\"@\");\n  return p.length === 2 && p[1].includes(\".\");\n}")
w(8, "Lister les lignes en défaut", "!r.email est vrai si email est absent (undefined), null ou vide.",
  "Écris sansEmail(rows) qui renvoie le tableau des id dont l'email est absent, null ou vide.",
  "function sansEmail(rows) {\n  // à toi\n}",
  "const R = [{ id: 1, email: \"a@b.be\" }, { id: 2, email: \"\" }, { id: 3 }, { id: 4, email: null }];\neq(sansEmail(R), [2, 3, 4]);", "return rows.filter(r => !r.email).map(r => r.id);",
  "function sansEmail(rows) {\n  return rows.filter(r => !r.email).map(r => r.id);\n}")

w(9, "Les manquants", "new Set(cible) puis .has(id) : rapide même sur des milliers de lignes.",
  "Écris manquants(src, cible) qui renvoie, triés du plus petit au plus grand, les id de src absents de cible.",
  "function manquants(src, cible) {\n  // à toi\n}",
  "eq(manquants([4, 1, 3, 2], [4, 1]), [2, 3]);\neq(manquants([1], [1]), []);\neq(manquants([10, 9], []), [9, 10]);", "const c = new Set(cible); return src.filter(id => !c.has(id)).sort((a, b) => a - b);",
  "function manquants(src, cible) {\n  const c = new Set(cible);\n  return src.filter(id => !c.has(id)).sort((a, b) => a - b);\n}")
w(9, "Les doublons", "Compte chaque id dans un objet, puis garde ceux vus plus d'une fois. Attention : les clés d'objet sont des textes, Number() les reconvertit.",
  "Écris doublons(ids) qui renvoie, triés du plus petit au plus grand, les id (nombres) présents plus d'une fois.",
  "function doublons(ids) {\n  // à toi\n}",
  "eq(doublons([3, 1, 3, 2, 1, 3, 10, 10]), [1, 3, 10]);\neq(doublons([1, 2]), []);", "Compte avec d[i] = (d[i] ?? 0) + 1, puis Object.keys(d).filter(k => d[k] > 1).map(Number).sort((a, b) => a - b)",
  "function doublons(ids) {\n  const d = {};\n  for (const i of ids) d[i] = (d[i] ?? 0) + 1;\n  return Object.keys(d).filter(k => d[k] > 1).map(Number).sort((a, b) => a - b);\n}")
w(9, "Les écarts de montant", "[...a, ...b] colle deux tableaux. new Set(...) enlève les doublons, [...set] le retransforme en tableau.",
  "Écris ecarts(src, cible), deux objets numéro de contrat → montant. Renvoie, triés, les numéros dont le montant diffère ou qui manquent d'un côté.",
  "function ecarts(src, cible) {\n  // à toi\n}",
  "eq(ecarts({ A1: 10, A2: 20, A3: 5 }, { A1: 10, A2: 25, A4: 7 }), [\"A2\", \"A3\", \"A4\"]);\neq(ecarts({}, {}), []);", "Toutes les clés : new Set([...Object.keys(src), ...Object.keys(cible)]), puis garde k si src[k] !== cible[k], et .sort()",
  "function ecarts(src, cible) {\n  const cles = new Set([...Object.keys(src), ...Object.keys(cible)]);\n  return [...cles].filter(k => src[k] !== cible[k]).sort();\n}")

w(10, "Lire une réponse d'API", "JSON.parse(texte) donne un objet. Ensuite filter et map font le reste.",
  "Écris nomsActifs(json) : json est le texte d'une réponse d'API {\"data\": [{\"name\", \"active\"}, ...]}. Renvoie les name des utilisateurs dont active vaut true.",
  "function nomsActifs(json) {\n  // à toi\n}",
  "eq(nomsActifs('{\"data\":[{\"name\":\"Ana\",\"active\":true},{\"name\":\"Bob\",\"active\":false},{\"name\":\"Zoé\",\"active\":true}]}'), [\"Ana\", \"Zoé\"]);\neq(nomsActifs('{\"data\":[]}'), []);", "return JSON.parse(json).data.filter(u => u.active).map(u => u.name);",
  "function nomsActifs(json) {\n  return JSON.parse(json).data.filter(u => u.active).map(u => u.name);\n}")
w(10, "Aplatir du JSON imbriqué", "c.adresse?.ville lit ville seulement si adresse existe (sinon undefined, sans erreur). Pour renvoyer un objet depuis une flèche : c => ({ ... }).",
  "Écris aPlat(clients) : chaque {id, adresse: {ville, cp}} devient {id, ville, cp}. Si adresse manque, ville et cp valent null.",
  "function aPlat(clients) {\n  // à toi\n}",
  "eq(aPlat([{ id: 1, adresse: { ville: \"Wavre\", cp: \"1300\" } }, { id: 2 }]), [{ id: 1, ville: \"Wavre\", cp: \"1300\" }, { id: 2, ville: null, cp: null }]);", "return clients.map(c => ({ id: c.id, ville: c.adresse?.ville ?? null, cp: c.adresse?.cp ?? null }));",
  "function aPlat(clients) {\n  return clients.map(c => ({ id: c.id, ville: c.adresse?.ville ?? null, cp: c.adresse?.cp ?? null }));\n}")
w(10, "La pastille des non lus", "Une petite fonction d'appli : elle calcule le texte d'une pastille, la page n'a plus qu'à l'afficher avec textContent.",
  "Écris badge(ids, lus) : compte les id de ids absents de lus. Renvoie \"\" si 0, \"9+\" si plus de 9, sinon le nombre en texte.",
  "function badge(ids, lus) {\n  // à toi\n}",
  "eq(badge([1, 2, 3], [2]), \"2\");\neq(badge([1, 2], [1, 2]), \"\");\neq(badge([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], []), \"9+\");", "const n = ids.filter(id => !lus.includes(id)).length; puis n === 0 ? \"\" : n > 9 ? \"9+\" : String(n)",
  "function badge(ids, lus) {\n  const n = ids.filter(id => !lus.includes(id)).length;\n  if (n === 0) return \"\";\n  return n > 9 ? \"9+\" : String(n);\n}")

XW = []
def xw(title, task, starter, tests, solution):
    XW.append(dict(title=title, task=task, starter=D(starter) + "\n", tests=D(tests), solution=D(solution)))
xw("Rapport de qualité", "Écris rapport(rows) qui renvoie un objet {total: nombre de lignes, sansEmail: lignes sans email (absent, null ou vide), doublons: nombre de lignes en trop à cause d'un email répété}. Compare les emails après trim et toLowerCase.",
   "function rapport(rows) {\n  // à toi\n}",
   "const R = [{ id: 1, email: \"Ana@mail.be\" }, { id: 2, email: \" ana@mail.be\" }, { id: 3, email: \"\" }, { id: 4 }, { id: 5, email: \"bob@x.be\" }, { id: 6, email: \"ANA@mail.be\" }, { id: 7, email: null }];\nconst r = rapport(R);\neq(r.total, 7);\neq(r.sansEmail, 3);\neq(r.doublons, 2);\nconst v = rapport([]);\neq([v.total, v.sansEmail, v.doublons], [0, 0, 0]);",
   "function rapport(rows) {\n  const vus = {};\n  let sans = 0, doublons = 0;\n  for (const r of rows) {\n    const e = (r.email ?? \"\").trim().toLowerCase();\n    if (!e) { sans++; continue; }\n    if (vus[e]) doublons++;\n    vus[e] = true;\n  }\n  return { total: rows.length, sansEmail: sans, doublons };\n}")
xw("Migrer un ancien format", "Écris migre(rows) : chaque ligne {NOM, TEL} devient {nom, tel}. nom : sans espaces autour, chaque mot avec une majuscule puis des minuscules (\" ana LIMA \" donne \"Ana Lima\"). tel : seulement les chiffres. Ignore les lignes sans NOM ou avec un NOM vide.",
   "function migre(rows) {\n  // à toi\n}",
   "const R = [{ NOM: \" ana LIMA \", TEL: \"0470 12.34\" }, { NOM: \"\", TEL: \"1\" }, { TEL: \"2\" }, { NOM: \"BOB\", TEL: \"+32 10/22\" }, { NOM: \"zoé\" }];\nconst m = migre(R);\neq(m.map(x => x.nom), [\"Ana Lima\", \"Bob\", \"Zoé\"]);\neq(m.map(x => x.tel), [\"04701234\", \"321022\", \"\"]);",
   "function migre(rows) {\n  const out = [];\n  for (const r of rows) {\n    const nom = (r.NOM ?? \"\").trim();\n    if (!nom) continue;\n    const propre = nom.toLowerCase().split(\" \").filter(w => w).map(w => w[0].toUpperCase() + w.slice(1)).join(\" \");\n    const tel = (r.TEL ?? \"\").split(\"\").filter(ch => ch >= \"0\" && ch <= \"9\").join(\"\");\n    out.push({ nom: propre, tel });\n  }\n  return out;\n}")
xw("Réconciliation depuis deux API", "Écris reconcilie(srcJson, cibleJson) : deux textes JSON, chacun un tableau de lignes {id, montant}. Renvoie {manquants: id de la source absents de la cible, enTrop: id de la cible absents de la source, ecarts: id présents des deux côtés avec un montant différent}, chaque tableau trié du plus petit au plus grand.",
   "function reconcilie(srcJson, cibleJson) {\n  // à toi\n}",
   "const S = JSON.stringify([{ id: 3, montant: 30 }, { id: 1, montant: 10 }, { id: 2, montant: 20 }, { id: 12, montant: 5 }]);\nconst C = JSON.stringify([{ id: 1, montant: 10 }, { id: 3, montant: 31 }, { id: 9, montant: 5 }, { id: 12, montant: 6 }]);\nconst r = reconcilie(S, C);\neq(r.manquants, [2]);\neq(r.enTrop, [9]);\neq(r.ecarts, [3, 12]);\nconst v = reconcilie(\"[]\", \"[]\");\neq([v.manquants, v.enTrop, v.ecarts], [[], [], []]);",
   "function reconcilie(srcJson, cibleJson) {\n  const s = {}, c = {};\n  for (const r of JSON.parse(srcJson)) s[r.id] = r.montant;\n  for (const r of JSON.parse(cibleJson)) c[r.id] = r.montant;\n  const tri = t => t.map(Number).sort((a, b) => a - b);\n  return {\n    manquants: tri(Object.keys(s).filter(k => !(k in c))),\n    enTrop: tri(Object.keys(c).filter(k => !(k in s))),\n    ecarts: tri(Object.keys(s).filter(k => k in c && s[k] !== c[k]))\n  };\n}")

# ---------------- Vérifications ----------------
def check_read(item, tag):
    got_n, got_a = run(item["code"])
    exp = item["expect"] or item["options"][item["answer"]]
    if got_n != exp:
        errors.append(f"{tag}: attendu {exp!r}, node affiche {got_n!r}")
    if got_a != got_n:
        errors.append(f"{tag}: l'affichage de l'appli {got_a!r} diffère de node {got_n!r}")
    if not item["expect"]:
        for j, o in enumerate(item["options"]):
            if j != item["answer"] and o in (got_n, got_a):
                errors.append(f"{tag}: option {j} identique à la bonne")
    if len(set(item["options"])) != len(item["options"]):
        errors.append(f"{tag}: options en double")

def check_fill(item, tag):
    if item["code"].count("___") != 1:
        errors.append(f"{tag}: il faut exactement un trou"); return
    if len(set(item["options"])) != len(item["options"]):
        errors.append(f"{tag}: options en double")
    for j, o in enumerate(item["options"]):
        got_n, got_a = run(item["code"].replace("___", o))
        if j == item["answer"]:
            if got_n != item["want"] or got_a != item["want"]:
                errors.append(f"{tag}: bonne option donne {got_n!r} / appli {got_a!r} au lieu de {item['want']!r}")
        elif item["want"] in (got_n, got_a):
            errors.append(f"{tag}: option fausse {o!r} donne aussi le bon résultat")

def check_write(item, tag):
    g = test(item["solution"], item["tests"])
    if g != "OK":
        errors.append(f"{tag}: la solution ne passe pas les tests : {g}")
    if test(item["starter"], item["tests"]) == "OK":
        errors.append(f"{tag}: le code de départ passe déjà les tests")

for x in R: check_read(x, f"lire {x['lv']}.{x['title']}")
for i, x in enumerate(XR): check_read(x, f"examen lire {i + 1}")
for x in C: check_fill(x, f"compléter {x['lv']}.{x['title']}")
for i, x in enumerate(XC): check_fill(x, f"examen compléter {i + 1}")
for x in W: check_write(x, f"écrire {x['lv']}.{x['title']}")
for i, x in enumerate(XW): check_write(x, f"examen écrire {i + 1}")
for name, arr in (("lire", R), ("compléter", C), ("écrire", W)):
    if len(arr) != 30: errors.append(f"{name}: {len(arr)} leçons au lieu de 30")
    for lv in range(1, 11):
        if sum(1 for x in arr if x["lv"] == lv) != 3: errors.append(f"{name}: niveau {lv} sans 3 leçons")
if (len(XR), len(XC), len(XW)) != (12, 12, 3):
    errors.append(f"examens : {len(XR)}/{len(XC)}/{len(XW)} au lieu de 12/12/3")
# Examens inédits : aucun code d'examen ne reprend un code de leçon.
for a, b, nm in ((R, XR, "lire"), (C, XC, "compléter")):
    for x in b:
        if any(x["code"] == y["code"] for y in a): errors.append(f"examen {nm} : code déjà vu dans une leçon")
# Pas de tiret long ni demi-cadratin.
for arr in (R, XR, C, XC, W, XW):
    for x in arr:
        for k, v in x.items():
            for s in (v if isinstance(v, list) else [v]):
                if isinstance(s, str) and ("—" in s or "–" in s):
                    errors.append(f"tiret long dans {x.get('title', '?')} ({k})")
if errors:
    print("\n".join(errors)); sys.exit(1)

# ---------------- Export JS ----------------
def ids(prefix, arr):
    n = {}
    for x in arr:
        n[x["lv"]] = n.get(x["lv"], 0) + 1
        x["id"] = f"{prefix}{x['lv']:02d}{'abc'[n[x['lv']] - 1]}"

ids("vjr", R); ids("vjc", C); ids("vjw", W)
allids = [x["id"] for x in R + C + W] + [f"vjwx{i + 1}" for i in range(len(XW))]
assert len(set(allids)) == len(allids), "ids en double"
grade1 = dict(n=1, key="vjs1", name="Débutant", verb="Lire le code", kanji="初", color="--kiz", levels=LV1,
              intro="Tu lis du JavaScript et tu prédis ce que console.log affiche. 10 niveaux, une notion par leçon, avec le pont vers le SQL, jusqu'à la page web et aux appels d'API. À la fin : l'examen de passage, 12 questions jamais vues, 10 bonnes réponses pour obtenir le grade.",
              lessons=[dict(id=x["id"], lv=x["lv"], title=x["title"], quiz=True, base=x["base"], code=x["code"], q=x["q"], options=x["options"], answer=x["answer"], explain=x["explain"]) for x in R],
              exam=dict(kind="quiz", pass_=10, items=[dict(code=x["code"], q=x["q"], options=x["options"], answer=x["answer"]) for x in XR]))
grade2 = dict(n=2, key="vjs2", name="Intermédiaire", verb="Compléter le code", kanji="中", color="--ai", levels=LV2,
              intro="Le code a un trou ___ : tu choisis le morceau qui donne le résultat attendu. Les mauvaises options donnent un autre résultat ou une erreur, toutes vérifiées avec node. Examen final : 12 trous inédits, 10 bonnes réponses pour passer.",
              lessons=[dict(id=x["id"], lv=x["lv"], title=x["title"], quiz=True, base=x["base"], code=x["code"], want=x["want"], q="Que mets-tu à la place de ___ ?", options=x["options"], answer=x["answer"], explain=x["explain"]) for x in C],
              exam=dict(kind="quiz", pass_=10, items=[dict(code=x["code"], want=x["want"], q="Que mets-tu à la place de ___ ?", options=x["options"], answer=x["answer"]) for x in XC]))
grade3 = dict(n=3, key="vjs3", name="Master", verb="Écrire le code", kanji="上", color="--accent", levels=LV3, runner="js",
              intro="C'est toi qui écris. Chaque exercice est vérifié par des tests eq(obtenu, attendu), exécutés dans ton téléphone. Nettoyage, groupement, réconciliation, JSON d'API, petites fonctions d'appli. Examen final : 3 scripts de travail, sans indice. Les réussir = diplôme de maître.",
              lessons=[dict(id=x["id"], lv=x["lv"], title=x["title"], base=x["base"], task=x["task"], starter=x["starter"], tests=x["tests"], hint=x["hint"]) for x in W],
              exam=dict(kind="write", pass_=3, items=[dict(id=f"vjwx{i + 1}", title=x["title"], task=x["task"], starter=x["starter"], tests=x["tests"]) for i, x in enumerate(XW)]))
for g in (grade1, grade2, grade3):
    g["exam"]["pass"] = g["exam"].pop("pass_")
cursus = dict(name="Voie du JavaScript", kanji="築", color="--kiz", stat="build", diploma="免許皆伝", grades=[grade1, grade2, grade3])
js = ("// Voie du JavaScript : 3 grades (lire, compléter, écrire), 10 niveaux de 3 leçons, un examen de passage par grade.\n"
      "// GÉNÉRÉ par tools/cursus_js.py (toutes les réponses y sont vérifiées en exécutant le code avec node). Modifier le script, pas ce fichier.\n"
      "window.CURSUS = window.CURSUS || {};\nwindow.CURSUS.js = " + json.dumps(cursus, ensure_ascii=False, indent=1) + ";\n")
open(os.path.join(ROOT, "data", "cursus-js.js"), "w").write(js)
print("OK", len(R), len(XR), len(C), len(XC), len(W), len(XW))
