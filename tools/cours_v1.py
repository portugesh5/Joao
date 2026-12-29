# Vague 1 de l'onglet 学 Cours (programmée le 2026-12-11 à la demande de João) : Donnée et qualité (voie donnee).
# Chargé par tools/cours.py (exec) : mêmes fonctions voie / F / D / projet, mêmes vérifications.
# Tout s'exécute en Python standard (Pyodide dans l'appli) sur de petites tables en listes de dictionnaires.
# Les faits suivent ceux de la voie (tools/cursus_donnee.py), sources officielles :
# - RGPD, règlement (UE) 2016/679 (EUR-Lex) : art. 5 (minimisation, limitation de la conservation), art. 17
#   (effacement, limites quand une obligation légale impose de garder), art. 28 (sous-traitant), art. 33 (notification
#   à l'autorité dans les 72 heures après en avoir pris connaissance), art. 34, considérant 26 (données pseudonymisées
#   = toujours personnelles) : https://eur-lex.europa.eu/eli/reg/2016/679/oj
# - APD belge : https://www.autoriteprotectiondonnees.be
# - Loi belge NIS2 du 26 avril 2024 et guide du CCB (alerte précoce 24 h, notification 72 h, rapport final 1 mois) :
#   https://ccb.belgium.be
# - AI Act, règlement (UE) 2024/1689, art. 10 (données d'entraînement pertinentes, représentatives, aussi exactes et
#   complètes que possible), modifié par l'Omnibus IA (règlement (UE) 2026/1744, JO du 24/07/2026).
# - DORA, règlement (UE) 2022/2554, applicable depuis le 17 janvier 2025.

voie("donnee", "Donnée", "質", "--aiki", "py",
     "Ton métier, en petits morceaux de Python. Une table = une liste de lignes, une ligne = un dictionnaire {colonne: valeur}. "
     "Tu lances, tu changes une valeur, tu relances : chaque contrôle que tu fais à la main au travail devient une fonction réutilisable.")

F(1, "Le cycle d'une migration",
  "Une migration suit toujours le même cycle : cadrage, analyse et profiling, mapping, développement, chargements à blanc, go/no-go, bascule, hypercare. Les critères de go/no-go se fixent TÔT, puis on les mesure à chaque répétition.",
  "Comme une requête : on ne lance pas le SELECT avant d'avoir écrit le WHERE. Le cadrage, c'est le WHERE du projet.",
  [(r"""
etapes = ["cadrage", "profiling", "mapping", "développement", "chargement à blanc", "go/no-go", "bascule", "hypercare"]
apres = etapes[etapes.index("bascule") + 1]
print("Après la bascule vient :", apres)
print("Nombre d'étapes :", len(etapes))
""", "index(\"bascule\") donne sa position, + 1 la suivante : l'hypercare, le support renforcé des premiers jours en production. 8 étapes en tout.", "Après la bascule vient : hypercare"),
   (r"""
criteres = {"taux_charge": 99.5, "ecart_montants": 0.0}
mesures = {"taux_charge": 99.8, "ecart_montants": 0.0}
ok = mesures["taux_charge"] >= criteres["taux_charge"] and mesures["ecart_montants"] <= criteres["ecart_montants"]
print("Décision :", "GO" if ok else "NO-GO")
""", "Les critères sont écrits avant la répétition. 99,8 % chargés (au moins 99,5 exigés) et aucun écart de montant : GO.", "Décision : GO")],
  "À toi : mets ecart_montants à 12.5 dans les mesures et relance. La décision bascule en NO-GO.")

F(2, "Du profiling au chargement",
  "Le profiling regarde ce que contient VRAIMENT la source avant d'écrire le mapping : valeurs les plus fréquentes, vides, formats. Une valeur trop fréquente et peu plausible (1900-01-01) est souvent un vide déguisé. La règle de mapping doit dire quoi faire des valeurs non prévues.",
  "Le profiling, c'est GROUP BY colonne ORDER BY COUNT(*) DESC. La règle de mapping, c'est un CASE WHEN avec un ELSE écrit noir sur blanc.",
  [(r"""
from collections import Counter
naissances = ["1985-03-12", "1900-01-01", "1990-07-01", "1900-01-01", "1977-11-30", "1900-01-01"]
top = Counter(naissances).most_common(1)[0]
print("Valeur la plus fréquente :", top[0], "x", top[1])
""", "Counter compte chaque valeur, most_common(1) donne la championne : 1900-01-01, 3 fois sur 6. Personne n'est né ce jour-là en si grand nombre : c'est une date inconnue.", "1900-01-01 x 3"),
   (r"""
regle = {"A": "ACTIVE", "R": "CANCELLED"}
for code in ["A", "R", "S"]:
    print(code, "->", regle.get(code, "REJET tracé"))
""", "dict.get(code, défaut) : A et R sont prévus, S ne l'est pas et part en rejet tracé au lieu de devenir NULL en silence. Le choix du défaut, c'est le métier qui le valide.", "S -> REJET tracé")],
  "À toi : ajoute \"S\": \"SUSPENDED\" dans la règle et relance.")

F(3, "Qualité : les dimensions (1)",
  "Trois dimensions de base. Complétude : le champ est-il rempli ? Validité : respecte-t-il le format attendu ? Exactitude : est-il VRAI (il faut une source de vérité pour le savoir) ?",
  "Complétude = COUNT(colonne) / COUNT(*). Validité = un WHERE avec un format (LIKE, regex, liste de valeurs).",
  [(r"""
clients = [{"email": "ana@mail.be"}, {"email": ""}, {"email": None}, {"email": "bob@mail"}]
remplis = sum(1 for c in clients if c["email"])
print("Complétude :", 100 * remplis / len(clients), "%")
""", "Une chaîne vide et None comptent comme « pas rempli ». 2 emails sur 4 : complétude de 50 %.", "Complétude : 50.0 %"),
   (r"""
import re
emails = ["ana@mail.be", "bob@mail", "chloe@site.com"]
for e in emails:
    print(e, re.fullmatch(r"[^@\s]+@[^@\s]+\.[a-z]{2,}", e) is not None)
""", "bob@mail est rempli (complet) mais n'a pas de domaine complet : invalide. fullmatch exige que TOUT le texte respecte le motif.", "bob@mail False")],
  "À toi : ajoute l'email \"dirk@mail.be\" dans le 2e exemple et relance.")

F(4, "Qualité : les dimensions (2)",
  "Trois de plus. Cohérence : des valeurs valides seules, mais impossibles ensemble. Unicité : un identifiant qui devrait être unique apparaît deux fois. Fraîcheur : les données sont justes mais trop vieilles pour décider.",
  "Unicité = GROUP BY id HAVING COUNT(*) > 1. Cohérence = une jointure avec une condition croisée.",
  [(r"""
from collections import Counter
nums = ["85.03.12-123.45", "90.07.01-222.11", "85.03.12-123.45"]
doublons = [n for n, k in Counter(nums).items() if k > 1]
print("Doublons :", doublons)
""", "Counter compte chaque numéro, on garde ceux vus plus d'une fois. Ce sont des CANDIDATS doublons, à analyser avant toute fusion.", "Doublons : ['85.03.12-123.45']"),
   (r"""
from datetime import date
dernier_chargement = date(2026, 12, 14)
aujourdhui = date(2026, 12, 19)
retard = (aujourdhui - dernier_chargement).days
print("Données vieilles de", retard, "jours · promesse J-1 tenue ?", retard <= 1)
""", "Soustraire deux dates donne une durée, .days le nombre de jours : 5. Le tableau de bord promet J-1 : la fraîcheur n'est pas tenue.", "promesse J-1 tenue ? False")],
  "À toi : mets le dernier chargement au 18 décembre et relance.")

F(5, "Contrôler et tracer",
  "Une vraie règle de qualité a un seuil, une fréquence et un responsable. Compter les lignes ne suffit pas : une somme de contrôle sur les montants voit les valeurs mal converties. Le lignage dit d'où vient chaque colonne et ce qu'elle a subi.",
  "La réconciliation : SELECT COUNT(*), SUM(prime) des deux côtés, et on compare les deux lignes.",
  [(r"""
source = [120.0, 80.5, 99.5]
cible = [120.0, 8050.0, 99.5]
print("Lignes :", len(source), "contre", len(cible))
print("Sommes :", sum(source), "contre", sum(cible))
""", "Même nombre de lignes (3 contre 3), mais 80,5 a été lu en centimes : 8050. Seule la somme de contrôle le voit (300.0 contre 8269.5).", "Sommes : 300.0 contre 8269.5"),
   (r"""
regle = {"nom": "Email valide", "seuil": 98, "frequence": "quotidien", "steward": "Clients"}
mesure = 96.4
print(regle["nom"], ":", mesure, "% · OK" if mesure >= regle["seuil"] else "% · ALERTE à " + regle["steward"])
""", "La règle dit qui prévenir. 96,4 % est sous le seuil de 98 : l'alerte part vers le steward Clients, pas dans le vide.", "ALERTE à Clients")],
  "À toi : remets 80.5 dans la cible du 1er exemple : les sommes redeviennent égales.")

F(6, "Gouvernance et MDM",
  "Le data owner (métier) décide des règles, le data steward les prépare et les suit. Le MDM construit un golden record par personne : une règle de survie choisit chaque champ (la plus récente, la source prioritaire). Le matching donne un score : fusion auto au-dessus d'un seuil, revue humaine dans la zone grise.",
  "Le golden record, c'est un GROUP BY client où chaque colonne a sa propre règle d'agrégat (MAX de la date, valeur de la source prioritaire).",
  [(r"""
fiches = [{"source": "CRM", "email": "ana@old.be", "maj": "2022-01-10"},
          {"source": "WEB", "email": "ana.l@mail.be", "maj": "2025-06-02"}]
gagnante = max(fiches, key=lambda f: f["maj"])
print("Email retenu :", gagnante["email"], "(source", gagnante["source"] + ")")
""", "Règle de survie : la plus récente. Les dates ISO se comparent comme du texte, max garde 2025-06-02 : l'email de la fiche WEB.", "Email retenu : ana.l@mail.be"),
   (r"""
def decision(score):
    if score >= 0.90:
        return "fusion auto"
    if score >= 0.70:
        return "revue humaine"
    return "fiches distinctes"
for s in [0.95, 0.78, 0.40]:
    print(s, "->", decision(s))
""", "Deux seuils : 0,78 tombe dans la zone grise et part en revue. Fusionner deux personnes à tort coûte plus cher que rater un doublon.", "0.78 -> revue humaine")],
  "À toi : change la règle de survie pour prendre la plus ANCIENNE (min) et relance.")

F(7, "RGPD : les principes",
  "Chaque traitement a une base légale (contrat, obligation légale, consentement…). Minimisation : on ne garde que ce qui sert la finalité. Limitation de la conservation : au-delà de la durée prévue, on purge. Une migration est le meilleur moment pour appliquer les deux (RGPD, article 5).",
  "La minimisation, c'est un SELECT avec la liste exacte des colonnes utiles, jamais SELECT *.",
  [(r"""
ligne = {"id": 7, "nom": "Maes", "email": "maes@mail.be", "profession_conjoint": "pilote"}
utiles = ["id", "nom", "email"]
migree = {k: v for k, v in ligne.items() if k in utiles}
print(migree)
""", "On ne garde que les colonnes de la liste : profession_conjoint, sans finalité documentée, reste derrière.", "{'id': 7, 'nom': 'Maes', 'email': 'maes@mail.be'}"),
   (r"""
from datetime import date
prospects = [("Claes", date(2014, 3, 1)), ("Peeters", date(2025, 9, 15))]
limite = date(2026, 12, 19).replace(year=2026 - 3)
for nom, contact in prospects:
    print(nom, "purge" if contact < limite else "garde")
""", "Politique d'exemple : 3 ans sans devenir client. La limite est le 19/12/2023 ; Claes, contacté en 2014, est purgé au lieu d'être migré.", "Claes purge")],
  "À toi : ajoute \"profession_conjoint\" dans utiles. Puis demande-toi quelle finalité l'écrirait dans la décision.")

F(8, "RGPD : en pratique",
  "Droit à l'effacement : on efface, sauf ce qu'une loi oblige à garder (pièces comptables). Pseudonymiser (remplacer par un code, avec une clé gardée ailleurs) n'est PAS anonymiser : ce sont toujours des données personnelles (considérant 26). Un traitement à risque élevé demande une DPIA avant de démarrer.",
  "L'effacement partiel, c'est un UPDATE qui met NULL partout sauf dans les colonnes à conserver légalement.",
  [(r"""
client = {"nom": "Willems", "email": "w@mail.be", "tel": "0470000000", "factures": ["F-2024-01"]}
a_garder = ["factures"]
efface = {k: (v if k in a_garder else None) for k, v in client.items()}
print(efface)
""", "Tout passe à None sauf les factures, que la loi comptable impose de garder. Ton modèle de données doit permettre cet effacement partiel.", "'factures': ['F-2024-01']"),
   (r"""
import hashlib
sel = "gardé-par-la-sécurité"
def pseudo(num):
    return hashlib.sha256((sel + num).encode()).hexdigest()[:10]
print(pseudo("85.03.12-123.45") == pseudo("85.03.12-123.45"))
print(len(pseudo("85.03.12-123.45")), "caractères")
""", "Le même numéro donne toujours le même code (True) : on peut encore relier les lignes d'une personne. Avec le sel, on retrouve qui c'est : donnée pseudonymisée, donc toujours personnelle.", "True\n10 caractères")],
  "À toi : ajoute \"email\" dans a_garder et relance. Puis demande-toi quelle loi t'y obligerait.")

F(9, "Incidents et réglementation",
  "Violation de données : notification à l'APD au plus tard 72 heures après en avoir pris connaissance, week-end compris (RGPD, article 33). NIS2 (Belgique, loi du 26 avril 2024) : alerte précoce au CCB en 24 h, notification en 72 h, rapport final en 1 mois. L'AI Act exige des données d'entraînement pertinentes et représentatives pour les systèmes à haut risque.",
  "Les délais, c'est de l'arithmétique de dates : date_decouverte + INTERVAL '72' HOUR.",
  [(r"""
from datetime import datetime, timedelta
decouverte = datetime(2026, 12, 14, 9, 0)
limite = decouverte + timedelta(hours=72)
print("Notifier l'APD avant :", limite.strftime("%A %d/%m %H:%M"))
""", "Découverte lundi 14 à 9 h, + 72 heures : jeudi 17 à 9 h. strftime met en forme (%A = jour de la semaine, en anglais ici).", "Thursday 17/12 09:00"),
   (r"""
from datetime import datetime, timedelta
incident = datetime(2026, 12, 14, 9, 0)
delais = {"alerte précoce": timedelta(hours=24), "notification": timedelta(hours=72), "rapport final": timedelta(days=30)}
for etape, d in delais.items():
    print(etape, "->", (incident + d).strftime("%d/%m"))
""", "Les trois étapes NIS2 à partir du même incident : 15/12, 17/12, puis 13/01 (un mois, compté ici 30 jours).", "rapport final -> 13/01")],
  "À toi : change l'heure de découverte à 18 h un vendredi (le 18) et relance le 1er exemple.")

F(10, "Sécurité au quotidien",
  "Moindre privilège : le droit minimum, nominatif, avec une date de fin. Chiffrement : un fichier envoyé passe par un canal chiffré, la clé par un autre canal. Données de test : masquées, mais en gardant un format valide pour que les contrôles réagissent comme en production.",
  "Le moindre privilège, c'est GRANT SELECT sur les tables utiles, pas GRANT ALL sur le schéma.",
  [(r"""
droits = {"analyste": {"lire"}, "dev": {"lire", "ecrire"}}
def autorise(role, action):
    return action in droits.get(role, set())
print(autorise("analyste", "lire"), autorise("analyste", "ecrire"), autorise("inconnu", "lire"))
""", "L'analyste lit mais n'écrit pas, et un rôle inconnu n'a rien : droits.get(role, set()) renvoie un ensemble vide.", "True False False"),
   (r"""
iban = "BE71096123456769"
masque = iban[:4] + "X" * (len(iban) - 8) + iban[-4:]
print(masque, len(masque) == len(iban))
""", "On garde le pays et la clé (BE71) et les 4 derniers chiffres, le reste devient X. Même longueur : les écrans et les contrôles de format réagissent comme en prod.", "BE71XXXXXXXX6769 True")],
  "À toi : garde seulement les 2 derniers chiffres et relance.")

# ---------- Donnée : « Contrôle qualité de migration » ----------
projet("donnee", "Contrôle qualité de migration", "Le rapport que tu lances après chaque chargement à blanc : complétude, doublons, mapping des codes, somme de contrôle, golden record, minimisation, pseudonymisation, délai de notification, masquage, puis la décision go/no-go.",
r"""
from datetime import datetime
print("=== Contrôle qualité de migration ===")
src = [{"id": 1, "email": "ana@mail.be", "prime": 120.0}, {"id": 2, "email": "", "prime": 80.5}, {"id": 3, "email": "ana@mail.be", "prime": 99.5}]
cible = [{"id": 1, "email": "ana@mail.be", "prime": 120.0}, {"id": 2, "email": "", "prime": 8050.0}, {"id": 3, "email": "ana@mail.be", "prime": 99.5}]
print("Statuts :", [mapper(c, {"A": "ACTIVE", "R": "CANCELLED"}) for c in ["A", "R", "S"]])
print("Complétude email :", completude(src, "email"), "%")
print("Doublons email :", doublons([l["email"] for l in src if l["email"]]))
ecart = ecart_controle(src, cible, "prime")
print("Écart sur les primes :", ecart)
print("Golden record :", survivant([{"email": "ana@old.be", "maj": "2022-01-10"}, {"email": "ana.l@mail.be", "maj": "2025-06-02"}]))
print("Ligne minimisée :", minimiser({"id": 1, "email": "a@b.be", "conjoint": "x"}, ["id", "email"]))
print("Pseudo :", pseudonymiser("85.03.12-123.45", "sel"))
print("Notifier avant :", echeance(datetime(2026, 12, 14, 9)))
print("IBAN de test :", masquer_iban("BE71096123456769"))
print("Décision :", go_nogo({"completude": completude(src, "email"), "ecart_ok": 100 if ecart == 0 else 0}, {"completude": 60, "ecart_ok": 100}))
""", "Décision : NO-GO")

D("donnee", 1, "La décision go/no-go", "On passe chaque critère en revue : dès qu'UNE mesure est sous son critère, c'est NO-GO. Si aucune ne rate, GO. Complète la ligne du raté.",
r"""
def go_nogo(mesures, criteres):
    for k, v in criteres.items():
        if mesures[k] < v:
            return ___
    return "GO"
""", r"""
def go_nogo(mesures, criteres):
    for k, v in criteres.items():
        if mesures[k] < v:
            return "NO-GO"
    return "GO"
""", [("tout est bon = GO", "go_nogo({'taux': 99.8, 'rejets': 100}, {'taux': 99.5, 'rejets': 100}) == 'GO'"),
      ("un seul raté = NO-GO", "go_nogo({'taux': 99.8, 'rejets': 90}, {'taux': 99.5, 'rejets': 100}) == 'NO-GO'"),
      ("pile sur le critère = GO", "go_nogo({'taux': 99.5}, {'taux': 99.5}) == 'GO'")],
  indice="Un seul raté suffit : la fonction renvoie le texte \"NO-GO\", entre guillemets.")
D("donnee", 2, "La règle de mapping", "Traduis le code avec la règle ; un code non prévu donne « REJET ».",
r"""
def mapper(code, regle):
    return ___
""", r"""
def mapper(code, regle):
    return regle.get(code, "REJET")
""", [("code prévu", "mapper('A', {'A': 'ACTIVE'}) == 'ACTIVE'"), ("code imprévu", "mapper('S', {'A': 'ACTIVE'}) == 'REJET'")],
  indice="dict.get(clé, valeur_par_défaut).")
D("donnee", 3, "Mesurer la complétude", "Compte les lignes où le champ est rempli (un texte vide ou None ne compte pas), puis le pourcentage arrondi à 1 décimale. Complète le compteur.",
r"""
def completude(lignes, champ):
    remplis = 0
    for l in lignes:
        if l.get(champ):
            remplis = ___
    return round(100 * remplis / len(lignes), 1)
""", r"""
def completude(lignes, champ):
    remplis = 0
    for l in lignes:
        if l.get(champ):
            remplis = remplis + 1
    return round(100 * remplis / len(lignes), 1)
""", [("2 sur 3", "completude([{'e': 'a'}, {'e': ''}, {'e': 'b'}], 'e') == 66.7"),
      ("None compte comme vide", "completude([{'e': None}, {'e': 'x'}], 'e') == 50.0")],
  indice="Une ligne remplie de plus : remplis + 1.")
D("donnee", 4, "Trouver les doublons", "Renvoie la liste triée des valeurs vues plus d'une fois.",
r"""
from collections import Counter
def doublons(valeurs):
    return sorted(v for v, n in Counter(valeurs).items() if ___)
""", r"""
from collections import Counter
def doublons(valeurs):
    return sorted(v for v, n in Counter(valeurs).items() if n > 1)
""", [("un doublon", "doublons(['a', 'b', 'a']) == ['a']"), ("aucun", "doublons(['a', 'b']) == []"),
      ("triés", "doublons(['z', 'y', 'z', 'y']) == ['y', 'z']")], indice="n > 1.")
D("donnee", 5, "La somme de contrôle", "Écart entre la somme de la colonne côté source et côté cible, arrondi à 2 décimales.",
r"""
def ecart_controle(src, cible, col):
    return round(___, 2)
""", r"""
def ecart_controle(src, cible, col):
    return round(sum(l[col] for l in cible) - sum(l[col] for l in src), 2)
""", [("aucun écart", "ecart_controle([{'p': 1.5}], [{'p': 1.5}], 'p') == 0"),
      ("centimes lus en euros", "ecart_controle([{'p': 80.5}], [{'p': 8050.0}], 'p') == 7969.5")],
  indice="sum(l[col] for l in cible) - sum(l[col] for l in src).")
D("donnee", 6, "La règle de survie", "Renvoie l'email de la fiche la plus récente (champ maj, date ISO).",
r"""
def survivant(fiches):
    return ___["email"]
""", r"""
def survivant(fiches):
    return max(fiches, key=lambda f: f["maj"])["email"]
""", [("la plus récente gagne", "survivant([{'email': 'old', 'maj': '2022-01-10'}, {'email': 'new', 'maj': '2025-06-02'}]) == 'new'"),
      ("l'ordre ne compte pas", "survivant([{'email': 'new', 'maj': '2025-06-02'}, {'email': 'old', 'maj': '2022-01-10'}]) == 'new'")],
  indice="max(fiches, key=lambda f: f[\"maj\"]).")
D("donnee", 7, "Minimiser une ligne", "Garde seulement les colonnes de la liste utiles.",
r"""
def minimiser(ligne, utiles):
    return {k: v for k, v in ligne.items() if ___}
""", r"""
def minimiser(ligne, utiles):
    return {k: v for k, v in ligne.items() if k in utiles}
""", [("garde l'utile", "minimiser({'id': 1, 'x': 2}, ['id']) == {'id': 1}"), ("rien d'inutile", "'x' not in minimiser({'id': 1, 'x': 2}, ['id'])")],
  indice="k in utiles.")
D("donnee", 8, "Pseudonymiser", "Hash SHA-256 du sel collé à la valeur, en gardant les 12 premiers caractères.",
r"""
import hashlib
def pseudonymiser(valeur, sel):
    return hashlib.sha256(___.encode()).hexdigest()[:12]
""", r"""
import hashlib
def pseudonymiser(valeur, sel):
    return hashlib.sha256((sel + valeur).encode()).hexdigest()[:12]
""", [("12 caractères", "len(pseudonymiser('123', 's')) == 12"), ("stable", "pseudonymiser('123', 's') == pseudonymiser('123', 's')"),
      ("le sel change tout", "pseudonymiser('123', 's') != pseudonymiser('123', 't')"), ("la valeur n'apparaît plus", "'123' not in pseudonymiser('123', 's')")],
  indice="(sel + valeur).")
D("donnee", 9, "Le délai de notification", "Renvoie la date et l'heure limite : 72 heures après la découverte.",
r"""
from datetime import datetime, timedelta
def echeance(decouverte):
    return ___
""", r"""
from datetime import datetime, timedelta
def echeance(decouverte):
    return decouverte + timedelta(hours=72)
""", [("lundi 9 h -> jeudi 9 h", "echeance(datetime(2026, 12, 14, 9)) == datetime(2026, 12, 17, 9)"),
      ("week-end compris", "echeance(datetime(2026, 12, 18, 18)) == datetime(2026, 12, 21, 18)")], indice="decouverte + timedelta(hours=72).")
D("donnee", 10, "Masquer un IBAN de test", "Garde les 4 premiers et les 4 derniers caractères, remplace le milieu par des X (même longueur).",
r"""
def masquer_iban(iban):
    return iban[:4] + ___ + iban[-4:]
""", r"""
def masquer_iban(iban):
    return iban[:4] + "X" * (len(iban) - 8) + iban[-4:]
""", [("le bon masque", "masquer_iban('BE71096123456769') == 'BE71XXXXXXXX6769'"), ("même longueur", "len(masquer_iban('BE71096123456769')) == 16")],
  indice="\"X\" * (len(iban) - 8).")
