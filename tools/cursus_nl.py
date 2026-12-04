# Génère data/cursus-nl.js : la Voie du néerlandais (néerlandais de Belgique), 5 grades de A1 à B1.
# Cahier des charges : tools/LANGUES.md. Tout le contenu est ici ; le script vérifie la structure,
# les options, les doublons de mots (y compris avec data/langs.js et data/content.js) et la typographie.
# Usage : python3 tools/cursus_nl.py
import json, os, re, sys, unicodedata

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

GRADES = []
cur = None


def G(n, name, verb, kanji, color, intro):
    global cur
    cur = dict(n=n, key=f"vnl{n}", name=name, verb=verb, kanji=kanji, color=color, levels=[], intro=intro, lessons=[], exam=[])
    GRADES.append(cur)


def U(title):
    cur["levels"].append(title)


def W(s):
    """'mot|sens; mot|sens' -> liste de {w, f, t}."""
    out = []
    for part in s.split(";"):
        part = part.strip()
        if not part:
            continue
        w, f = part.split("|")
        out.append(dict(w=w.strip(), f=f.strip(), t=cur["levels"][-1]))
    return out


def _quiz(kind, title, base, ex, q, opts, explain, words):
    cur["lessons"].append(dict(kind=kind, lv=len(cur["levels"]), title=title, quiz=True, base=base, ex=ex, q=q,
                               options=list(opts), answer=0, explain=explain, words=W(words)))


def a(title, base, ex, q, opts, explain, words):
    _quiz("a", title, base, ex, q, opts, explain, words)


def b(title, base, ex, opts, explain, words, q="Quelle forme complète la phrase ?"):
    _quiz("b", title, base, ex, q, opts, explain, words)


def c(title, base, fr, target, explain, words, alts=None):
    l = dict(kind="c", lv=len(cur["levels"]), title=title, speak=True, base=base, fr=fr, target=target, explain=explain, words=W(words))
    if alts:
        l["alts"] = alts
    cur["lessons"].append(l)


def X(q, opts, ex=None):
    it = dict(q=q, options=list(opts), answer=0)
    if ex:
        it = dict(ex=ex, **it)
    cur["exam"].append(it)


# =====================================================================
# GRADE 1 : Premiers pas (≈ A1, révision des bases scolaires)
# =====================================================================
G(1, "Premiers pas", "Se présenter et se débrouiller", "初", "--nl",
  "Tu remets en route tes bases scolaires : te présenter, compter, commander, parler de ta famille, de ton boulot et de tes loisirs. À la fin, l'examen : 15 questions jamais vues, 12 bonnes réponses pour passer.")

U("Saluer et se présenter")
a("Goeiendag !", "En Flandre, « goeiendag » est la salutation polie passe-partout, à toute heure. « Dag ! » tout court sert à dire bonjour ET au revoir.",
  "Goeiendag, ik ben João. Aangenaam!", "Que dit cette personne ?",
  ["Bonjour, je suis João. Enchanté !", "Bonne journée, João s'en va !", "Au revoir João, à bientôt !"],
  "« Goeiendag » = bonjour (poli, très flamand). « Ik ben » = je suis. « Aangenaam » = enchanté, quand on te présente quelqu'un.",
  "goeiendag|bonjour (poli, flamand, toute la journée); Dag!|salut ! (bonjour ou au revoir); ik ben|je suis; aangenaam|enchanté; En jij?|et toi ?; tot straks|à tout à l'heure")
b("Le verbe zijn", "zijn = être. ik ben, jij bent, u bent, hij/zij/het is, wij zijn, jullie zijn, zij zijn.",
  "Wij ___ collega's.", ["zijn", "is", "bent"],
  "wij, jullie, zij (pluriel) → zijn. « is » va avec hij/zij/het, « bent » avec jij/u.",
  "zijn|être; wij|nous; jullie|vous (à plusieurs); u|vous (politesse, une personne); de buurman|le voisin")
c("D'où tu viens", "Pour ton origine : « Ik kom uit ... ». Pour ton lieu de vie : « Ik woon in ... ».",
  "Je viens de Belgique et j'habite en Wallonie.", "Ik kom uit België en ik woon in Wallonië",
  "« uit » = de (origine), « in » = à, en (lieu). Le verbe reste en 2e position dans chaque partie de la phrase.",
  "Ik kom uit ...|je viens de ...; Ik woon in ...|j'habite à ...; België|la Belgique; Wallonië|la Wallonie; Vlaanderen|la Flandre; Brussel|Bruxelles",
  alts=["Ik kom uit België en woon in Wallonië"])

U("Chiffres et heure")
a("Compter comme un Flamand", "De 13 à 19 : -tien (dertien). Les dizaines : -tig (twintig). L'unité vient AVANT la dizaine : vierentwintig = quatre-et-vingt.",
  "vierentwintig", "Quel nombre est-ce ?", ["24", "42", "14"],
  "vier-en-twintig = quatre et vingt = 24. Comme en allemand, l'unité d'abord.",
  "twintig|vingt; dertig|trente; veertig|quarante; vijftig|cinquante; honderd|cent; duizend|mille")
b("Le piège de « half »", "« half drie » = 2 h 30 : la demi-heure AVANT trois heures. « kwart over drie » = 3 h 15, « kwart voor drie » = 2 h 45.",
  "Het is half vier.", ["3 h 30", "4 h 30", "4 h 15"],
  "half vier = à mi-chemin vers quatre heures = 3 h 30. Le francophone répond 4 h 30 : c'est LE piège.",
  "half|demi (half drie = 2 h 30); kwart over|et quart; kwart voor|moins le quart; het uur|l'heure; de minuut|la minute",
  q="Quelle heure est-il ?")
c("À quelle heure", "« om » + heure = à telle heure. « 's ochtends » = le matin, « 's avonds » = le soir.",
  "La réunion commence à neuf heures.", "De vergadering begint om negen uur",
  "« om negen uur » = à 9 h. Le verbe conjugué « begint » est en 2e position.",
  "beginnen|commencer; om ... uur|à ... heures; 's ochtends|le matin; 's middags|l'après-midi, le midi; 's avonds|le soir",
  alts=["De vergadering begint om 9 uur", "De vergadering begint om 9:00"])

U("La famille")
a("Qui est qui ?", "Famille de base : de broer (frère), de zus (sœur), de zoon (fils), de dochter (fille), de ouders (parents).",
  "Mijn zus woont in Gent en heeft een dochter.", "Que dit-on ?",
  ["Ma sœur habite à Gand et a une fille.", "Ma fille habite à Gand avec sa sœur.", "Mon frère habite à Gand et a une fille."],
  "zus = sœur, dochter = fille (l'enfant). « heeft » = a (hebben à la 3e personne).",
  "de zus|la sœur; de broer|le frère; de dochter|la fille (l'enfant); de zoon|le fils; de ouders|les parents; Gent|Gand")
b("Son ou sa ?", "Le possessif suit le POSSESSEUR, pas l'objet : zijn = son/sa (à lui), haar = son/sa (à elle). Comme his/her en anglais.",
  "Marie belt ___ moeder elke dag.", ["haar", "zijn", "hun"],
  "Marie est une femme → haar moeder. « zijn moeder » voudrait dire la mère d'un homme. hun = leur.",
  "de moeder|la mère; de vader|le père; haar|son, sa (à elle); elke dag|chaque jour; bellen|appeler, téléphoner")
c("Ta famille en une phrase", "hebben = avoir : ik heb, jij hebt, hij heeft, wij hebben.",
  "J'ai un frère et deux sœurs.", "Ik heb een broer en twee zussen",
  "Pluriel de zus : zussen (la consonne se double pour garder le u court).",
  "hebben|avoir; getrouwd|marié; de vriendin|l'amie, la copine; het gezin|la famille (le foyer); de grootouders|les grands-parents",
  alts=["Ik heb een broer en 2 zussen"])

U("Au café")
a("Commander à la flamande", "« Mag ik ... ? » = puis-je avoir ... ? En Flandre, « een pintje » = une bière pression.",
  "Mag ik een pintje en een plat water, alstublieft?", "Que commande-t-on ?",
  ["Une bière pression et une eau plate.", "Un petit pain et une eau plate.", "Deux bières et une eau pétillante."],
  "pintje = bière pression (très flamand). plat water = eau plate, bruisend water = eau pétillante.",
  "Mag ik ...?|puis-je avoir ... ?; een pintje|une bière pression (Flandre); het water|l'eau; plat water|eau plate; bruisend water|eau pétillante")
b("De ou het ?", "De pour la majorité des mots. Het pour tous les diminutifs en -je et pour une liste de mots à apprendre. Au pluriel, toujours de.",
  "___ broodje is lekker.", ["Het", "De", "Die"],
  "broodje finit par -je (diminutif) → toujours het. Au pluriel : de broodjes.",
  "het broodje|le petit pain, le sandwich; de kaas|le fromage; de ham|le jambon; lekker|bon, délicieux; de thee|le thé")
c("Je voudrais", "« Ik wil graag ... » = je voudrais. C'est poli et très courant au comptoir.",
  "Je voudrais un café avec du lait.", "Ik wil graag een koffie met melk",
  "Encore plus poli : « Ik zou graag een koffie met melk willen ». Pas d'article devant melk (du lait).",
  "Ik wil graag ...|je voudrais ...; de melk|le lait; de suiker|le sucre; met|avec; zonder|sans",
  alts=["Ik zou graag een koffie met melk willen", "Graag een koffie met melk"])

U("Jours et semaine")
a("Ta semaine", "Les jours : maandag, dinsdag, woensdag, donderdag, vrijdag, zaterdag, zondag. « op woensdag » = le mercredi.",
  "Op woensdag werk ik thuis.", "Que dit cette personne ?",
  ["Le mercredi, je travaille à la maison.", "Mercredi, je travaille au bureau.", "Le jeudi, je travaille à la maison."],
  "woensdag = mercredi (donderdag = jeudi, piège fréquent). thuis = à la maison.",
  "maandag|lundi; dinsdag|mardi; woensdag|mercredi; donderdag|jeudi; vrijdag|vendredi; thuis|à la maison")
b("Le verbe en 2e place", "Le verbe conjugué est TOUJOURS le 2e élément de la phrase. Si tu commences par un mot de temps, le sujet passe derrière le verbe.",
  "Morgen ___ naar Gent.", ["ga ik", "ik ga", "ik gaan"],
  "Morgen (1) + ga (2) + ik. « Morgen ik ga » est LA faute typique du francophone.",
  "morgen|demain; gaan|aller; naar|vers, à (direction); zaterdag|samedi; zondag|dimanche")
c("Ton week-end", "Même règle : « In het weekend » occupe la 1re place, donc verbe puis sujet.",
  "Le week-end, je fais de l'aïkido.", "In het weekend doe ik aikido",
  "In het weekend (1) + doe (2) + ik. On dit aussi « aan aikido doen ».",
  "doen|faire; de week|la semaine; soms|parfois; altijd|toujours; nooit|jamais",
  alts=["In het weekend doe ik aan aikido"])

U("En ville et en train")
a("Au guichet", "« een retourtje » = un aller-retour, « een enkele reis » = un aller simple.",
  "Een retourtje naar Leuven, alstublieft.", "Que demande-t-on ?",
  ["Un aller-retour pour Louvain, s'il vous plaît.", "Un aller simple pour Louvain, s'il vous plaît.", "Le retour depuis Louvain, s'il vous plaît."],
  "retourtje = aller-retour. Leuven = Louvain.",
  "een retourtje|un aller-retour; een enkele reis|un aller simple; de trein|le train; het spoor|la voie (à la gare); Leuven|Louvain")
b("Poser une question", "Question oui/non : le verbe passe en tête. Le -t ne tombe qu'avec jij : « Ga jij ? » mais « Gaat deze trein ? ».",
  "___ deze trein naar Brussel?", ["Gaat", "Gaan", "Ga"],
  "Sujet = deze trein (il) → gaat. « Ga » seulement avec ik, ou avec jij placé après le verbe.",
  "deze|ce, cette (mots en de); de bus|le bus; de tram|le tram; de halte|l'arrêt; overstappen|changer (de train, de bus)")
c("L'horaire du train", "« Hoe laat ... ? » = à quelle heure ... ? Le verbe suit directement.",
  "À quelle heure part le train pour Bruxelles ?", "Hoe laat vertrekt de trein naar Brussel",
  "Mot interrogatif (1) + verbe (2) + sujet. vertrekken = partir.",
  "hoe laat|à quelle heure; vertrekken|partir; de vertraging|le retard; afgeschaft|supprimé (train); het perron|le quai")

U("Au bureau")
a("Ton métier", "« werken als ... » = travailler comme ... En Flandre, les offres d'emploi écrivent souvent « business analist ».",
  "Ik werk als business analist in een datateam.", "Que dit cette personne ?",
  ["Je travaille comme business analyst dans une équipe data.", "Je cherche un business analyst pour mon équipe.", "Je travaille avec un analyste sur des données."],
  "werken als = travailler comme. Pas d'article devant le métier : « Ik ben analist ».",
  "werken als|travailler comme; het team|l'équipe; het kantoor|le bureau (le lieu); de baas|le chef; de laptop|l'ordinateur portable")
b("Le présent", "Radical + rien pour ik, + t pour jij/u/hij/zij, + en au pluriel. werken : ik werk, hij werkt, wij werken.",
  "Mijn collega ___ vandaag thuis.", ["werkt", "werk", "werken"],
  "mijn collega = hij/zij → werk + t = werkt.",
  "maken|faire, fabriquer; schrijven|écrire; lezen|lire; controleren|vérifier, contrôler; het rapport|le rapport")
c("Ton agenda", "Ordre habituel en néerlandais : quand, puis quoi. « om tien uur » vient avant « een vergadering ».",
  "J'ai une réunion avec l'équipe à dix heures.", "Ik heb om tien uur een vergadering met het team",
  "On peut aussi commencer par le temps : « Om tien uur heb ik ... » (inversion).",
  "de afspraak|le rendez-vous; de agenda|l'agenda; de pauze|la pause; de lunch|le repas de midi",
  alts=["Om tien uur heb ik een vergadering met het team", "Ik heb om 10 uur een vergadering met het team"])

U("La maison")
a("Où tu vis", "het huis (maison), het appartement, de tuin (jardin), de keuken (cuisine), de slaapkamer (chambre).",
  "We wonen in een huis met een kleine tuin.", "Que dit-on ?",
  ["Nous habitons dans une maison avec un petit jardin.", "Nous habitons un appartement avec une terrasse.", "Nous cherchons une maison avec un grand jardin."],
  "klein = petit (kleine devant un mot en de), groot = grand. we = wij en version courte.",
  "het huis|la maison; de tuin|le jardin; het appartement|l'appartement; de keuken|la cuisine; de slaapkamer|la chambre; klein|petit; groot|grand")
b("Niet ou geen ?", "geen = pas de / aucun, à la place de « een » ou devant un nom sans article. niet = pas, pour tout le reste.",
  "Ik heb ___ auto.", ["geen", "niet", "niet een"],
  "« een auto » devient « geen auto ». « Ik heb niet een auto » sonne comme du français traduit.",
  "geen|pas de, aucun; niet|pas, ne ... pas; de auto|la voiture; de fiets|le vélo; de trap|l'escalier")
c("Ta maison en deux mots", "« maar wel » = mais quand même : un contraste chaleureux après une négation.",
  "Ma maison n'est pas grande, mais elle est accueillante.", "Mijn huis is niet groot maar wel gezellig",
  "gezellig : convivial, chaleureux, où on se sent bien. Un mot que les Flamands adorent.",
  "maar|mais; wel|bien, quand même (contraste); gezellig|convivial, chaleureux; de woonkamer|le salon; oud|vieux; nieuw|nouveau",
  alts=["Mijn huis is niet groot maar het is gezellig"])

U("Faire les courses")
a("Combien ?", "« Hoeveel kost ... ? » = combien coûte ... ? kosten = coûter.",
  "Hoeveel kost een kilo appels?", "Que demande-t-on ?",
  ["Combien coûte un kilo de pommes ?", "Combien de pommes y a-t-il dans un kilo ?", "Un kilo de pommes, s'il vous plaît."],
  "hoeveel = combien. Pas de « de » après kilo : een kilo appels.",
  "hoeveel|combien; kosten|coûter; de appel|la pomme; de winkel|le magasin; de supermarkt|le supermarché; de bakker|le boulanger")
b("Le pluriel en -en", "Pluriel le plus courant : -en. Une voyelle longue écrite double (aa, oo) s'écrit simple quand la syllabe s'ouvre : tomaat → to-ma-ten.",
  "Ik koop drie ___.", ["tomaten", "tomaats", "tomaaten"],
  "tomaat → tomaten : on ajoute -en et aa devient a, car la syllabe « ma » est ouverte. Même chose : brood → broden.",
  "kopen|acheter; de tomaat|la tomate; het brood|le pain; de groenten|les légumes; het fruit|les fruits")
c("Payer par carte", "Avec un verbe modal (kunnen, willen, mogen), l'infinitif part à la FIN de la phrase.",
  "Je peux payer par carte ?", "Kan ik met de kaart betalen",
  "kan (2e position, ici en tête car c'est une question) ... betalen (à la fin). En Belgique on entend aussi « met Bancontact betalen ».",
  "betalen|payer; de kaart|la carte; cash|en liquide; de kassa|la caisse; het kasticket|le ticket de caisse (Belgique)",
  alts=["Kan ik met kaart betalen", "Mag ik met de kaart betalen"])

U("Loisirs")
a("Ton temps libre", "« in mijn vrije tijd » = pendant mon temps libre. Le verbe reste en 2e position : « In mijn vrije tijd lees ik ».",
  "In mijn vrije tijd lees ik manga en maak ik dingen met mijn 3D-printer.", "Que dit cette personne ?",
  ["Pendant mon temps libre, je lis des mangas et je fabrique des objets avec mon imprimante 3D.", "Pendant mon temps libre, je dessine des mangas et j'imprime des livres.", "Pendant mon temps libre, je vends des mangas et des imprimantes 3D."],
  "lezen = lire, maken = faire, fabriquer. dingen = des choses, des objets.",
  "de vrije tijd|le temps libre; de hobby|le hobby, le loisir; de 3D-printer|l'imprimante 3D; het ding|la chose, l'objet; de strip|la bande dessinée")
b("Aimer faire : graag", "Aimer FAIRE quelque chose = verbe + graag : « Ik lees graag » = j'aime lire. Aimer une chose ou une personne = « Ik hou van ... ».",
  "Ik kook ___.", ["graag", "leuk", "hou van"],
  "« Ik kook graag » = j'aime cuisiner. graag se place juste après le verbe conjugué.",
  "graag|volontiers (aimer faire); Ik hou van ...|j'aime ... (une chose, une personne); koken|cuisiner; leuk|chouette, sympa; sporten|faire du sport")
c("Ce que tu aimes regarder", "kijken naar = regarder ; luisteren naar = écouter. graag vient juste après le verbe.",
  "J'aime regarder des films japonais.", "Ik kijk graag naar Japanse films",
  "kijk (verbe) + graag + naar Japanse films. Japans devient Japanse devant un nom au pluriel.",
  "kijken naar|regarder; de film|le film; Japans|japonais; de muziek|la musique; luisteren naar|écouter",
  alts=["Ik kijk graag Japanse films"])

X("Quel nombre est-ce ?", ["33", "23", "13"], ex="drieëndertig")
X("Quelle heure est-il ?", ["8 h 30", "9 h 30", "9 h 15"], ex="Het is half negen.")
X("Quelle forme complète la phrase ?", ["zijn", "is", "bent"], ex="Jullie ___ te laat.")
X("Quelle forme complète la phrase ?", ["werk ik", "ik werk", "ik werkt"], ex="Vrijdag ___ thuis.")
X("Quelle forme complète la phrase ?", ["geen", "niet", "nee"], ex="Ik heb vandaag ___ tijd.")
X("Quelle forme complète la phrase ?", ["zijn", "haar", "hun"], ex="Peter belt ___ dochter.")
X("Quelle forme complète la phrase ?", ["Het", "De", "Die"], ex="___ huisje is klein.")
X("Que demande-t-on ?", ["Si on peut payer avec Bancontact ici.", "Où se trouve le distributeur Bancontact.", "Combien coûte un paiement par carte."], ex="Kan ik hier met Bancontact betalen?")
X("Que demande-t-on ?", ["Un aller simple pour Gand, s'il vous plaît.", "Un aller-retour pour Gand, s'il vous plaît.", "Le prochain train pour Gand, s'il vous plaît."], ex="Een enkele reis naar Gent, alstublieft.")
X("Comment dire « J'aime cuisiner » ?", ["Ik kook graag.", "Ik graag kook.", "Ik hou koken."])
X("À quelle heure commence la réunion ?", ["10 h 15", "9 h 45", "10 h 30"], ex="A: Hoe laat begint de vergadering? B: Om kwart over tien.")
X("Où habite le frère ?", ["À Bruxelles", "En Flandre", "En Wallonie"], ex="Mijn ouders wonen in Vlaanderen, maar mijn broer woont in Brussel.")
X("Quelle forme complète la phrase ?", ["Ben", "Bent", "Is"], ex="___ jij morgen op kantoor?")
X("Quelle forme complète la phrase ?", ["broden", "broods", "brooden"], ex="Ik koop twee ___.")
X("Que veut B ?", ["Un thé au citron", "Un café au lait", "Rien du tout"], ex="A: Wil je een koffie? B: Nee, liever een thee met citroen.")

# =====================================================================
# GRADE 2 : Survie (≈ A1+)
# =====================================================================
G(2, "Survie", "Se débrouiller au quotidien", "歩", "--ai",
  "Tu te débrouilles seul en Flandre : trouver ton chemin, manger au resto, aller chez le médecin, téléphoner, prendre rendez-vous, parler de ton boulot data. À la fin, 15 questions inédites, 12 bonnes réponses pour passer.")

U("Demander son chemin")
a("Suivre un itinéraire", "rechtdoor = tout droit, links = à gauche, rechts = à droite. « de tweede straat » = la deuxième rue.",
  "Ga rechtdoor en neem de tweede straat links.", "Que te dit-on ?",
  ["Va tout droit et prends la deuxième rue à gauche.", "Va tout droit et prends la deuxième rue à droite.", "Tourne à gauche, puis va tout droit jusqu'à la deuxième rue."],
  "links = à gauche, rechts = à droite (proche de l'anglais « right »). nemen = prendre.",
  "rechtdoor|tout droit; links|à gauche; rechts|à droite; de straat|la rue; de hoek|le coin; nemen|prendre")
b("L'impératif", "Pour une consigne : le radical seul, sans sujet. gaan → Ga !, nemen → Neem !, slaan → Sla ! Pas de -t.",
  "___ hier rechtsaf, alstublieft.", ["Sla", "Slaat", "Slaan"],
  "Impératif = radical : Sla rechtsaf (tourne à droite). « Slaat » ou « Slaan » gardent une terminaison, c'est faux ici.",
  "rechtsaf|(tourner) à droite; linksaf|(tourner) à gauche; het kruispunt|le carrefour; de rotonde|le rond-point; het verkeerslicht|le feu de circulation")
c("Trouver une pharmacie", "« Is er ... ? » = est-ce qu'il y a ... ? « in de buurt » = près d'ici, dans le coin.",
  "Pardon, il y a une pharmacie près d'ici ?", "Pardon, is er hier een apotheek in de buurt",
  "er is = il y a ; dans la question, le verbe passe devant : is er ... ?",
  "pardon|pardon, excusez-moi; de apotheek|la pharmacie; in de buurt|près d'ici, dans le coin; er is|il y a; ver|loin; dichtbij|près",
  alts=["Is er hier een apotheek in de buurt"])

U("Au restaurant")
a("Lire la carte", "het voorgerecht (entrée), het hoofdgerecht (plat), het dessert. De ober (serveur) demande : « Wat neemt u? »",
  "Wat neemt u als hoofdgerecht?", "Que demande le serveur ?",
  ["Que prenez-vous comme plat principal ?", "Que prenez-vous comme dessert ?", "Vous prenez une entrée ?"],
  "hoofd = tête, principal ; gerecht = plat. « als » = comme (en tant que).",
  "het voorgerecht|l'entrée (plat); het hoofdgerecht|le plat principal; het dessert|le dessert; de ober|le serveur; de menukaart|la carte (au restaurant); bestellen|commander")
b("L'adjectif prend -e", "Devant un nom, l'adjectif prend -e : de rustige tafel, een rustige tafel. Seule exception : un mot en het avec een (ou sans article) : een rustig plekje.",
  "We willen graag een ___ tafel voor vier.", ["rustige", "rustig", "rustigen"],
  "tafel est un mot en de → rustige, même après een. -en n'existe pas pour les adjectifs en néerlandais moderne.",
  "rustig|calme; de tafel|la table; reserveren|réserver; vrij|libre; bezet|occupé")
c("Payer séparément", "apart = séparément, samen = ensemble. En Belgique, le service est en principe compris.",
  "Nous payons séparément, s'il vous plaît.", "We betalen apart, alstublieft",
  "Le verbe « betalen » en 2e position, « apart » juste après.",
  "apart|séparément; samen|ensemble; de fooi|le pourboire; inbegrepen|compris; Het was heerlijk|c'était délicieux",
  alts=["Wij betalen apart, alstublieft", "We betalen apart"])

U("Chez le médecin")
a("Dire où tu as mal", "« Ik heb ...pijn » : hoofdpijn (tête), buikpijn (ventre), keelpijn (gorge). de koorts = la fièvre.",
  "Ik heb hoofdpijn en een beetje koorts.", "Que dit le patient ?",
  ["J'ai mal à la tête et un peu de fièvre.", "J'ai mal au ventre et un peu froid.", "J'ai mal à la tête depuis un peu de temps."],
  "hoofd = tête + pijn = douleur. « een beetje » = un peu.",
  "de hoofdpijn|le mal de tête; de koorts|la fièvre; de buikpijn|le mal de ventre; ziek|malade; de dokter|le médecin; hoesten|tousser")
b("Moeten + infinitif", "moeten = devoir : ik moet, jij moet, hij moet, wij moeten. Après un modal, l'infinitif part à la FIN, sans « te ».",
  "De dokter zegt: u moet in bed ___.", ["blijven", "blijft", "te blijven"],
  "moet (2e place) ... blijven (infinitif à la fin). Pas de « te » après moeten, kunnen, willen, mogen.",
  "blijven|rester; de pil|le comprimé; drie keer per dag|trois fois par jour; het voorschrift|l'ordonnance; rusten|se reposer")
c("Prendre rendez-vous", "« een afspraak maken » = prendre rendez-vous. « bij de dokter » = chez le médecin.",
  "Je voudrais prendre rendez-vous chez le médecin.", "Ik wil graag een afspraak maken bij de dokter",
  "En Belgique, la salle d'attente se dit « de wachtzaal » (aux Pays-Bas : wachtkamer).",
  "een afspraak maken|prendre rendez-vous; de wachtzaal|la salle d'attente (Belgique); de huisarts|le médecin généraliste; het ziekenhuis|l'hôpital; de mutualiteit|la mutuelle (Belgique)",
  alts=["Ik wil graag een afspraak bij de dokter maken", "Ik zou graag een afspraak maken bij de dokter"])

U("Au téléphone")
a("Décrocher", "Au téléphone, on se présente avec « Met + nom » = c'est ... à l'appareil.",
  "Met Sarah van de helpdesk. Waarmee kan ik u helpen?", "Que dit Sarah ?",
  ["Sarah du helpdesk. En quoi puis-je vous aider ?", "Avec Sarah du helpdesk. Qui voulez-vous aider ?", "Sarah cherche le helpdesk. Pouvez-vous l'aider ?"],
  "« Met Sarah » = c'est Sarah (à l'appareil). « Waarmee » = avec quoi, en quoi.",
  "Met (+ ton nom)|c'est ... à l'appareil; Waarmee kan ik u helpen?|en quoi puis-je vous aider ?; helpen|aider; de gsm|le portable (Belgique); het nummer|le numéro")
b("Verbes séparables", "Beaucoup de verbes ont une particule qui se détache au présent et part à la FIN : terugbellen → « Ik bel je terug ». opbellen → « Ik bel je op ».",
  "Ik bel u straks ___.", ["terug", "terugbellen", "om terug"],
  "terugbellen se coupe : bel (2e place) ... terug (à la fin).",
  "opbellen|appeler (au téléphone); terugbellen|rappeler; straks|tout à l'heure, plus tard; doorverbinden|transférer (un appel); ophangen|raccrocher")
c("Demander quelqu'un", "« spreken met » = parler à. meneer = monsieur, mevrouw = madame.",
  "Je peux parler à monsieur Peeters ?", "Kan ik met meneer Peeters spreken",
  "Modal en tête (question), infinitif « spreken » à la fin.",
  "spreken met|parler à; meneer|monsieur; mevrouw|madame; even|un instant, rapidement; Blijft u even aan de lijn?|restez en ligne un instant ?",
  alts=["Mag ik meneer Peeters spreken", "Kan ik meneer Peeters spreken"])

U("La météo")
a("Le temps qu'il fait", "het weer = le temps (météo). het regent = il pleut. zonnig = ensoleillé. « morgen wordt het ... » = demain il fera ...",
  "Het regent al de hele dag, maar morgen wordt het zonnig.", "Que dit-on ?",
  ["Il pleut toute la journée, mais demain il fera beau.", "Il a plu hier, mais aujourd'hui il fait beau.", "Il pleut toute la journée, et demain aussi."],
  "« al de hele dag » = déjà toute la journée. worden = devenir : « het wordt zonnig ».",
  "het regent|il pleut; zonnig|ensoleillé; het weer|le temps (météo); koud|froid; warm|chaud; de wind|le vent")
b("Comparer : -er dan", "Comparatif : adjectif + er (koud → kouder). Après un -r : + der (duur → duurder). « que » = dan.",
  "Vandaag is het ___ dan gisteren.", ["kouder", "meer koud", "kouder als"],
  "kouder dan = plus froid que. « als » après un comparatif s'entend souvent, mais la norme est « dan ».",
  "dan|que (comparaison); duur|cher; goedkoop|bon marché; beter|mieux, meilleur; meer|plus")
c("Prends un parapluie", "meenemen = emporter : verbe séparable, « mee » part à la fin.",
  "Il fait mauvais, prends un parapluie.", "Het is slecht weer, neem een paraplu mee",
  "« Neem ... mee » : impératif + particule à la fin.",
  "slecht|mauvais; de paraplu|le parapluie; meenemen|emporter; de jas|la veste, le manteau; het sneeuwt|il neige; nat|mouillé",
  alts=["Het is slecht weer, neem een paraplu", "Het is slecht weer, neem je paraplu mee"])

U("Rendez-vous et agenda")
a("Ça te va ?", "passen = convenir : « Past dat? » = ça te va ? En Belgique : de voormiddag (matinée), de namiddag (après-midi).",
  "Past donderdagnamiddag voor jou?", "Que demande-t-on ?",
  ["Jeudi après-midi, ça te va ?", "Tu passes jeudi après-midi ?", "Jeudi midi, tu es libre ?"],
  "passen = convenir, pas « passer ». namiddag : mot belge pour l'après-midi.",
  "passen|convenir (Past dat?); de namiddag|l'après-midi (Belgique); de voormiddag|la matinée (Belgique); volgende|prochain; vorige|dernier, précédent")
b("Le futur proche : gaan", "Projet proche : gaan + infinitif à la fin. Avec un mot de temps en tête, inversion : « Volgende maand gaan we ... ».",
  "Volgende maand ___ verhuizen.", ["gaan we", "we gaan", "we gaat"],
  "Volgende maand (1) + gaan (2) + we. L'infinitif verhuizen reste à la fin.",
  "de maand|le mois; verhuizen|déménager; het jaar|l'année; binnenkort|bientôt; later|plus tard")
c("Proposer un autre jour", "« niet » se place à la fin, après le verbe : « Vrijdag kan ik niet ».",
  "Vendredi je ne peux pas, mais lundi c'est bon.", "Vrijdag kan ik niet maar maandag is goed",
  "Vrijdag (1) kan (2) ik niet. Après maar, ordre normal : maandag is goed.",
  "verplaatsen|déplacer; annuleren|annuler; bevestigen|confirmer; de datum|la date; Dat komt goed uit|ça tombe bien",
  alts=["Vrijdag kan ik niet, maar maandag is goed", "Ik kan vrijdag niet, maar maandag is goed"])

U("Au magasin")
a("Une autre taille ?", "de maat = la taille (vêtement), de kleur = la couleur. kleiner = plus petit.",
  "Heeft u deze trui ook in een kleinere maat?", "Que demande le client ?",
  ["Vous avez ce pull aussi en plus petite taille ?", "Vous avez ce pull aussi dans une autre couleur ?", "Ce pull est-il plus petit que l'autre ?"],
  "trui = pull, maat = taille. kleinere : comparatif + -e devant le nom.",
  "de trui|le pull; de maat|la taille (vêtement); de kleur|la couleur; het pashokje|la cabine d'essayage; de broek|le pantalon; het hemd|la chemise")
b("Le, la, les : hem, haar, ze", "Pronoms compléments : mij/me, jou/je, hem, haar, ons, jullie, ze. Pour des CHOSES au pluriel : toujours ze (hen/hun = personnes).",
  "Die schoenen zijn mooi. Ik neem ___.", ["ze", "hen", "hun"],
  "Les chaussures sont des choses → ze. hen et hun ne s'utilisent que pour des personnes.",
  "de schoenen|les chaussures; mooi|beau, joli; hem|le, lui (complément); ons|nous (complément); ruilen|échanger")
c("Je regarde juste", "rondkijken = regarder un peu partout. « gewoon even » adoucit : juste un instant.",
  "Je regarde juste, merci.", "Ik kijk gewoon even rond, dank u",
  "rondkijken est séparable : kijk ... rond. En Flandre, « merci » s'entend aussi très souvent.",
  "rondkijken|jeter un œil, regarder; gewoon|simplement, juste; de korting|la réduction; de solden|les soldes (Belgique); merci|merci (courant en Flandre)",
  alts=["Ik kijk gewoon even rond, merci", "Ik kijk even rond, dank u"])

U("Le logement")
a("Lire une annonce", "de huur = le loyer, huren = louer, de huisbaas = le propriétaire. « per maand » = par mois.",
  "Het appartement heeft twee slaapkamers en de huur is negenhonderd euro per maand.", "Que dit l'annonce ?",
  ["L'appartement a deux chambres et le loyer est de 900 euros par mois.", "L'appartement a deux pièces et coûte 900 euros à l'achat.", "L'appartement a deux chambres et les charges sont de 900 euros."],
  "de huur = le loyer (pas l'achat). Les charges se disent « de kosten ».",
  "de huur|le loyer; huren|louer; de huisbaas|le propriétaire (bailleur); de kosten|les charges, les frais; per maand|par mois")
b("Il y a : er is, er zijn", "il y a = er is (singulier), er zijn (pluriel). Si la phrase commence par un lieu, le verbe vient juste après : « In de straat zijn er ... ».",
  "In de straat ___ twee bakkers.", ["zijn er", "is er", "er zijn"],
  "Deux boulangers = pluriel → zijn. Le lieu est en 1re place, donc le verbe passe devant er.",
  "de buren|les voisins; de lift|l'ascenseur; de parking|le parking; het dak|le toit; de verwarming|le chauffage")
c("Une panne", "werken = travailler, mais aussi fonctionner : « Het werkt niet » = ça ne marche pas.",
  "Le chauffage ne marche pas.", "De verwarming werkt niet",
  "niet à la fin, après le verbe conjugué.",
  "kapot|cassé, en panne; herstellen|réparer; de loodgieter|le plombier; de sleutel|la clé; het lek|la fuite")

U("Transports")
a("Annonce en gare", "Les villes ont un nom néerlandais : Antwerpen (Anvers), Luik (Liège), Bergen (Mons), Mechelen (Malines).",
  "De trein naar Antwerpen heeft tien minuten vertraging.", "Qu'annonce-t-on ?",
  ["Le train pour Anvers a dix minutes de retard.", "Le train pour Anvers part dans dix minutes.", "Le train d'Anvers est arrivé avec dix minutes d'avance."],
  "vertraging = retard. « op tijd » = à l'heure.",
  "Antwerpen|Anvers; Luik|Liège; Bergen|Mons; Mechelen|Malines; aankomen|arriver; op tijd|à l'heure")
b("Want ou omdat ?", "want (car) garde l'ordre normal : sujet + verbe. omdat (parce que) envoie le verbe à la fin.",
  "Ik neem de bus, ___ de trein is afgeschaft.", ["want", "omdat", "dus"],
  "Ici, l'ordre est normal (de trein IS afgeschaft) → want. Avec omdat il faudrait : omdat de trein afgeschaft is.",
  "want|car; of|ou; omdat|parce que; de staking|la grève; de file|l'embouteillage")
c("Excuse de retard", "« Er staat file » = il y a des bouchons : expression très courante en Flandre.",
  "Je suis en retard, il y a des bouchons.", "Ik ben te laat want er staat file",
  "te laat = en retard (pour une personne). want garde l'ordre normal.",
  "te laat|en retard; vroeg|tôt; de snelweg|l'autoroute; de ring|le ring (périphérique); het verkeer|la circulation",
  alts=["Ik ben te laat, er staat file", "Ik ben te laat want er is file"])

U("Mon travail data")
a("Ce que tu fais", "En Belgique, on dit souvent « de databank » pour la base de données. de klantgegevens = les données clients.",
  "Ik controleer de kwaliteit van de klantgegevens.", "Que fait cette personne ?",
  ["Je vérifie la qualité des données clients.", "Je contrôle les clients de qualité.", "Je corrige les données des clients en retard."],
  "kwaliteit = qualité ; klant + gegevens = données clients (les mots se collent en néerlandais).",
  "de kwaliteit|la qualité; de klantgegevens|les données clients; de databank|la base de données; de tabel|la table, le tableau; het bestand|le fichier")
b("Pour + infinitif : om ... te", "« pour faire » = om ... te + infinitif à la fin. Le francophone dit « voor » : c'est faux devant un verbe.",
  "Ik gebruik SQL ___ fouten te vinden.", ["om", "voor", "naar"],
  "om fouten te vinden = pour trouver des erreurs. voor + verbe est un calque du français.",
  "gebruiken|utiliser; de fout|l'erreur; vinden|trouver; dubbel|en double; zoeken|chercher")
c("Ton projet", "werken aan = travailler sur (un projet, une tâche).",
  "Je travaille sur la migration des données.", "Ik werk aan de migratie van de gegevens",
  "aan, pas « op » : werken aan iets.",
  "werken aan|travailler sur; de migratie|la migration; het systeem|le système; de deadline|l'échéance; testen|tester",
  alts=["Ik werk aan de datamigratie"])

X("Que faut-il faire ?", ["Tourner à gauche, puis tout droit jusqu'à l'église.", "Tourner à droite, puis tout droit jusqu'à l'église.", "Aller tout droit, puis à gauche après l'église."], ex="Ga hier linksaf en dan rechtdoor tot aan de kerk.")
X("Quelle forme complète la phrase ?", ["ouder", "meer oud", "ouder als"], ex="Mijn broer is ___ dan ik.")
X("Quelle forme complète la phrase ?", ["groot", "grote", "groten"], ex="Wij hebben een ___ huis.")
X("Quelle forme complète la phrase ?", ["drukke", "druk", "drukken"], ex="Het is een ___ straat.")
X("Quelle forme complète la phrase ?", ["op", "om", "aan"], ex="Ik bel je morgen ___.")
X("Quelle forme complète la phrase ?", ["moet", "moeten", "moet te"], ex="U ___ dit medicijn twee keer per dag nemen.")
X("Quelle forme complète la phrase ?", ["om", "voor", "naar"], ex="Ik ga naar de bakker ___ brood te kopen.")
X("Quelle forme complète la phrase ?", ["ze", "hen", "hun"], ex="Waar zijn mijn sleutels? Ik zie ___ niet.")
X("Quand B est-il libre ?", ["Mercredi", "Mardi matin", "Mardi après-midi"], ex="A: Past dinsdagvoormiddag? B: Nee, dan heb ik een afspraak bij de tandarts. Woensdag kan wel.")
X("Quelle forme complète la phrase ?", ["zitten er", "zit er", "er zitten"], ex="In de wachtzaal ___ vijf mensen.")
X("« Ik bel je terug » veut dire :", ["Je te rappelle.", "Je t'appelle derrière.", "Je t'ai appelé hier."])
X("Que conseille-t-on ?", ["Prendre sa veste, il va faire plus froid.", "Enlever sa veste, il va faire plus chaud.", "Acheter une veste plus chaude."], ex="Neem je jas mee, het wordt kouder.")
X("Quelle forme complète la phrase ?", ["gaan we", "we gaan", "we gaat"], ex="Volgende week ___ naar Japan.")
X("Quelle forme complète la phrase ?", ["want", "omdat", "dus"], ex="Ik kom niet, ___ ik ben ziek.")
X("Quel est le problème de B ?", ["Son ordinateur portable ne démarre plus.", "Il a perdu son gsm.", "Il n'arrive pas à joindre le helpdesk."], ex="A: Met de helpdesk, goeiemiddag. B: Dag, mijn laptop start niet meer op.")

# =====================================================================
# GRADE 3 : Quotidien (≈ A2)
# =====================================================================
G(3, "Quotidien", "Raconter et s'organiser", "常", "--fin",
  "Tu racontes ce que tu as fait, tu écris des mails simples, tu fais des projets et tu parles de tes passions : aïkido, impression 3D, Japon. À la fin, 15 questions inédites, 12 bonnes réponses pour passer.")

U("Raconter son week-end")
a("Samedi dernier", "Pour raconter : hebben + participe à la FIN. « Ik heb gefietst » = j'ai fait du vélo.",
  "Zaterdag heb ik met vrienden langs de Schelde gefietst.", "Qu'a fait cette personne ?",
  ["Samedi, j'ai fait du vélo avec des amis le long de l'Escaut.", "Samedi, je vais faire du vélo avec des amis le long de l'Escaut.", "Samedi, des amis m'ont prêté un vélo près de l'Escaut."],
  "heb ... gefietst = passé composé. de Schelde = l'Escaut, qui traverse Anvers et Gand.",
  "fietsen|faire du vélo; de vrienden|les amis; langs|le long de; de Schelde|l'Escaut; wandelen|se promener, marcher")
b("Le participe : ge...t ou ge...d ?", "Participe régulier : ge + radical + t ou d. Retiens « 't kofschip » : radical qui finit par t, k, f, s, ch ou p → t ; sinon → d.",
  "Gisteren heb ik tot laat ___.", ["gewerkt", "gewerkd", "werkte"],
  "werk finit par k (dans 't kofschip) → gewerkt. « werkte » est le prétérit, pas le participe.",
  "'t kofschip|moyen mnémotechnique (ge...t ou ge...d); gisteravond|hier soir; vorig weekend|le week-end dernier; laat|tard; uitrusten|se reposer")
c("Hier soir", "Beaucoup de participes sont irréguliers : kijken → gekeken, eten → gegeten, zien → gezien.",
  "J'ai regardé un film hier soir.", "Ik heb gisteravond naar een film gekeken",
  "heb (2e place) ... gekeken (à la fin). On entend aussi « een film gekeken » ou « een film gezien ».",
  "gekeken|regardé (kijken); gegeten|mangé (eten); gedronken|bu (drinken); geslapen|dormi (slapen); gezien|vu (zien)",
  alts=["Ik heb gisteravond een film gekeken", "Gisteravond heb ik naar een film gekeken", "Ik heb gisteravond een film gezien"])

U("Le passé avec zijn")
a("Retour tardif", "Avec les verbes de déplacement vers un but, le passé composé se fait avec zijn : « We zijn gegaan ».",
  "We zijn naar de zee gegaan en zijn pas om middernacht thuisgekomen.", "Que dit-on ?",
  ["Nous sommes allés à la mer et ne sommes rentrés qu'à minuit.", "Nous allons à la mer et nous rentrerons à minuit.", "Nous sommes allés à la mer et sommes rentrés avant minuit."],
  "pas = seulement, pas avant (pour le temps). thuiskomen = rentrer à la maison.",
  "de zee|la mer; middernacht|minuit; pas|seulement, pas avant (temps); thuiskomen|rentrer à la maison; de kust|la côte (belge)")
b("Zijn ou hebben ?", "zijn : déplacement vers un but ou changement d'état (gaan, komen, vertrekken, blijven, worden, vallen). hebben : presque tout le reste.",
  "Ik ___ gisteren naar Antwerpen gegaan.", ["ben", "heb", "was"],
  "gaan → zijn : ik ben gegaan. « ik heb gegaan » est la faute classique, calquée sur « j'ai ».",
  "gegaan|allé (gaan); gekomen|venu (komen); gebleven|resté (blijven); geworden|devenu (worden); gevallen|tombé (vallen)")
c("La grève", "door = à cause de (ou par). aankomen → ik ben aangekomen.",
  "Je suis arrivé en retard à cause de la grève.", "Ik ben te laat aangekomen door de staking",
  "aankomen prend zijn. Le participe d'un verbe séparable : aan + ge + komen.",
  "door|à cause de, par; aangekomen|arrivé (aankomen); vertrokken|parti (vertrekken); gebeuren|se passer, arriver; Wat is er gebeurd?|qu'est-ce qui s'est passé ?",
  alts=["Door de staking ben ik te laat aangekomen", "Ik ben door de staking te laat aangekomen"])

U("Tâches au travail")
a("Une petite demande", "nakijken = vérifier, relire. « voor » + moment = avant.",
  "Kun je deze lijst nakijken voor de vergadering van morgen?", "Que demande ton collègue ?",
  ["Tu peux vérifier cette liste avant la réunion de demain ?", "Tu peux envoyer cette liste après la réunion de demain ?", "Tu peux faire cette liste pendant la réunion de demain ?"],
  "nakijken est séparable : « Ik kijk het na ». voor = avant, na = après.",
  "nakijken|vérifier, relire; de lijst|la liste; voor|avant (temps), pour; na|après; klaar|prêt, fini")
b("Was et had", "Pour un état passé, on utilise le prétérit : zijn → was / waren, hebben → had / hadden.",
  "Gisteren ___ ik geen tijd voor de rapporten.", ["had", "heb", "hadden"],
  "Hier = passé → had. ik → singulier, donc pas hadden.",
  "druk|occupé, chargé; de taak|la tâche; de prioriteit|la priorité; dringend|urgent; eerst|d'abord")
c("Presque fini", "klaar zijn met = avoir fini (quelque chose). bijna = presque.",
  "J'ai presque fini le rapport.", "Ik ben bijna klaar met het rapport",
  "Pas de « hebben » ici : on est « prêt avec » le rapport.",
  "bijna|presque; klaar zijn met|avoir fini; afwerken|terminer, finaliser (Belgique); de versie|la version; aanpassen|adapter, modifier")

U("Mails simples")
a("Un mail de collègue", "Début : « Beste ... ». Fin pro : « Met vriendelijke groeten ». Fin entre collègues proches : « Groetjes ».",
  "Beste Sofie, in bijlage vind je het verslag van de vergadering. Met vriendelijke groeten, João", "Que dit ce mail ?",
  ["Chère Sofie, tu trouveras en pièce jointe le compte rendu de la réunion. Cordialement, João", "Chère Sofie, je joins la liste des participants à la réunion. Bises, João", "Chère Sofie, peux-tu m'envoyer le compte rendu de la réunion ? Merci, João"],
  "in bijlage = en pièce jointe (très belge). het verslag = le compte rendu.",
  "Beste ...|cher, chère ... (début de mail); in bijlage|en pièce jointe; het verslag|le compte rendu; Met vriendelijke groeten|cordialement; Groetjes|bises, à plus (familier)")
b("Subordonnée : verbe à la fin", "Après dat, omdat, als, of... le verbe conjugué va à la FIN de la subordonnée.",
  "Ik schrijf je omdat ___.", ["ik een vraag heb", "ik heb een vraag", "heb ik een vraag"],
  "omdat → verbe à la fin : omdat ik een vraag heb. C'est LA règle qui fait sonner ton néerlandais juste.",
  "dat|que (conjonction); de vraag|la question; het antwoord|la réponse; laten weten|faire savoir; Laat je iets weten?|tu me tiens au courant ?")
c("Remercier", "bedankt voor = merci pour. Avec un possessif (je, mijn), l'adjectif prend -e, même devant un mot en het.",
  "Merci pour ta réponse rapide.", "Bedankt voor je snelle antwoord",
  "je snelle antwoord : possessif + adjectif en -e. Sans possessif : een snel antwoord.",
  "bedankt voor|merci pour; snel|rapide; zo snel mogelijk|dès que possible; alvast bedankt|merci d'avance; de herinnering|le rappel",
  alts=["Bedankt voor jouw snelle antwoord", "Bedankt voor het snelle antwoord"])

U("Santé et corps")
a("Une blessure", "Le corps : de enkel (cheville), de knie (genou), de rug (dos), de schouder (épaule).",
  "Ik heb mijn enkel verstuikt tijdens de training.", "Que s'est-il passé ?",
  ["Je me suis tordu la cheville pendant l'entraînement.", "Je me suis cassé le genou pendant l'entraînement.", "J'ai mal à la cheville depuis l'entraînement."],
  "verstuiken = se fouler, se tordre. tijdens = pendant.",
  "de enkel|la cheville; de knie|le genou; de rug|le dos; de schouder|l'épaule; verstuiken|se fouler, se tordre; tijdens|pendant")
b("Verbes réfléchis", "zich voelen = se sentir : ik voel me, jij voelt je, hij/zij voelt zich, wij voelen ons, jullie voelen je, zij voelen zich.",
  "Mijn collega voelt ___ niet goed.", ["zich", "hem", "haar"],
  "3e personne → zich, pour il comme pour elle. hem et haar désignent une autre personne.",
  "zich voelen|se sentir; beter worden|guérir, aller mieux; moe|fatigué; zich haasten|se dépêcher; zich vergissen|se tromper")
c("Malade aujourd'hui", "Ordre : ik voel me (réfléchi) + niet goed.",
  "Je ne me sens pas bien, je reste à la maison.", "Ik voel me niet goed, ik blijf thuis",
  "Au boulot, on « meldt zich ziek » : on se déclare malade.",
  "de griep|la grippe; verkouden|enrhumé; zich ziek melden|se déclarer malade; Beterschap!|bon rétablissement !; het doktersbriefje|le certificat médical",
  alts=["Ik voel me niet goed dus ik blijf thuis", "Ik voel me niet lekker, ik blijf thuis"])

U("Faire des projets")
a("S'il fait beau", "als = si (condition) ou quand (habitude). « van plan zijn » = avoir l'intention.",
  "Als het mooi weer is, gaan we zondag picknicken.", "Que dit-on ?",
  ["S'il fait beau, nous irons pique-niquer dimanche.", "Quand il faisait beau, nous pique-niquions le dimanche.", "Même s'il fait beau, nous n'irons pas pique-niquer dimanche."],
  "Le présent néerlandais sert souvent de futur. als = si.",
  "als|si, quand; picknicken|pique-niquer; het plan|le plan, le projet; van plan zijn|avoir l'intention; misschien|peut-être")
b("Subordonnée en tête", "Si la phrase commence par une subordonnée (Als ..., Omdat ...), elle occupe la 1re place : la principale commence par le VERBE.",
  "Als ik tijd heb, ___ je.", ["help ik", "ik help", "ik helpen"],
  "[Als ik tijd heb] (1) + help (2) + ik. Le verbe reste toujours en 2e position.",
  "tijd hebben|avoir le temps; zin hebben in|avoir envie de; uitnodigen|inviter; afspreken|se donner rendez-vous; het feest|la fête")
c("Le Japon l'an prochain", "van plan zijn om ... te + infinitif = avoir l'intention de ...",
  "J'ai l'intention d'aller au Japon l'année prochaine.", "Ik ben van plan om volgend jaar naar Japan te gaan",
  "om ... te gaan : l'infinitif à la toute fin, précédé de te.",
  "volgend jaar|l'année prochaine; Japan|le Japon; de reis|le voyage; sparen|économiser; boeken|réserver (un voyage)",
  alts=["Ik ben van plan volgend jaar naar Japan te gaan", "Volgend jaar ben ik van plan om naar Japan te gaan"])

U("Sport et aïkido")
a("L'esprit de l'aïkido", "leren = apprendre. de tegenstander = l'adversaire. de kracht = la force.",
  "Bij aikido leer je de kracht van je tegenstander te gebruiken.", "Que dit-on de l'aïkido ?",
  ["En aïkido, tu apprends à utiliser la force de ton adversaire.", "En aïkido, tu apprends à être plus fort que ton adversaire.", "En aïkido, ton adversaire t'apprend à utiliser ta force."],
  "« je » = on, tu (sens général). leren + te + infinitif.",
  "leren|apprendre; de kracht|la force; de tegenstander|l'adversaire; de vechtsport|le sport de combat, l'art martial; de les|le cours, la leçon")
b("J'en ai trois : er", "Avec un nombre sans nom, on ajoute er : « Ik heb er drie » = j'en ai trois.",
  "Hoeveel trainingen heb je per week? Ik heb ___ drie.", ["er", "het", "ze"],
  "er remplace le nom après un nombre, comme « en » en français. Sans er, la phrase sonne incomplète.",
  "er (+ nombre)|en (j'en ai deux); per week|par semaine; de gordel|la ceinture (sport); zwart|noir; de leraar|le professeur")
c("Ton rythme", "« twee keer per week » = deux fois par semaine.",
  "Je m'entraîne deux fois par semaine au dojo.", "Ik train twee keer per week in de dojo",
  "trainen : ik train. Le complément de temps avant le lieu.",
  "trainen|s'entraîner; de dojo|le dojo; de keer|la fois; in vorm|en forme; zweten|transpirer",
  alts=["Ik train 2 keer per week in de dojo", "Ik train twee keer per week in de dojo"])

U("Fêtes en Belgique")
a("Le 6 décembre", "En Belgique, Sinterklaas (saint Nicolas) passe dans la nuit du 5 au 6 décembre et les enfants trouvent leurs cadeaux le matin du 6.",
  "Op zes december brengt Sinterklaas cadeautjes voor de kinderen.", "Que dit-on ?",
  ["Le 6 décembre, saint Nicolas apporte des cadeaux aux enfants.", "Le 6 décembre, les enfants offrent des cadeaux à saint Nicolas.", "Le 25 décembre, saint Nicolas apporte des cadeaux aux enfants."],
  "brengen = apporter. Op + date. Noël = Kerstmis, le 25.",
  "Sinterklaas|saint Nicolas; het cadeau|le cadeau; december|décembre; Kerstmis|Noël; Nieuwjaar|le Nouvel An")
b("Qui, que : die ou dat", "Pronom relatif : die pour un mot en de ou un pluriel, dat pour un mot en het. Verbe à la fin de la relative.",
  "Het cadeau ___ ik kreeg, is een boek over Japan.", ["dat", "die", "wat"],
  "het cadeau → dat. « die » irait avec un mot en de (de trui die ik kreeg).",
  "krijgen|recevoir; die|qui, que (mot en de, pluriel); het boek|le livre; vieren|fêter; de verjaardag|l'anniversaire")
c("Les vœux", "Entre le 1er et la mi-janvier, tout le monde se souhaite « Gelukkig nieuwjaar » au bureau.",
  "Bonne année et meilleurs vœux !", "Gelukkig nieuwjaar en de beste wensen",
  "« Proficiat » sert à féliciter pour tout : un diplôme, une naissance, un anniversaire.",
  "Gelukkig nieuwjaar!|bonne année !; de beste wensen|meilleurs vœux; Vrolijk kerstfeest!|joyeux Noël !; proficiat|félicitations; Gelukkige verjaardag!|joyeux anniversaire !",
  alts=["Gelukkig nieuwjaar en beste wensen"])

U("Impression 3D")
a("Impression ratée", "lukken = réussir (ça marche), mislukken = rater. de laag = la couche.",
  "De print is mislukt: de eerste laag bleef niet aan de plaat plakken.", "Que s'est-il passé ?",
  ["L'impression a raté : la première couche n'adhérait pas au plateau.", "L'impression est réussie : la première couche est bien collée.", "L'imprimante est en panne : le plateau ne chauffe pas."],
  "mislukken prend zijn : de print IS mislukt. plakken = coller.",
  "mislukken|rater, échouer; lukken|réussir (ça marche); de laag|la couche; plakken|coller; de plaat|le plateau")
b("Les diminutifs", "Diminutif : + je (doos → doosje), + tje après une voyelle ou -l, -n, -r (la → laatje, stoel → stoeltje), + pje après -m (boom → boompje). Toujours het.",
  "Ik heb een klein ___ gemaakt voor mijn sleutels.", ["doosje", "doostje", "doosie"],
  "doos finit par s → simplement + je. « doosie » est de l'oral néerlandais, pas de l'écrit.",
  "de doos|la boîte; de sleutelhanger|le porte-clés; het onderdeel|la pièce (détachée); ontwerpen|concevoir; verkopen|vendre")
c("Ta petite boutique", "online = en ligne. de bestelling = la commande.",
  "Je vends mes créations en ligne.", "Ik verkoop mijn creaties online",
  "verkopen : ik verkoop. online se met en fin de phrase.",
  "online|en ligne; de creatie|la création; de bestelling|la commande; versturen|envoyer (un colis); het pakje|le colis",
  alts=["Ik verkoop mijn creaties op het internet"])

U("Voyage au Japon")
a("Réserver un hôtel", "de kamer = la chambre (d'hôtel), la pièce. de nacht = la nuit. Les dates : « van tien tot dertien mei ».",
  "Ik wil graag een kamer reserveren voor drie nachten, van tien tot dertien mei.", "Que demande-t-on ?",
  ["Je voudrais réserver une chambre pour trois nuits, du 10 au 13 mai.", "Je voudrais réserver trois chambres pour une nuit, le 10 mai.", "Je voudrais annuler ma chambre du 10 au 13 mai."],
  "van ... tot ... = de ... à ... nachten = pluriel de nacht.",
  "de kamer|la chambre, la pièce; de nacht|la nuit; het hotel|l'hôtel; mei|mai; het paspoort|le passeport")
b("Le plus beau : -ste", "Superlatif : adjectif + st, avec de/het : de mooiste, het grootste. Irréguliers : goed → beter → best, veel → meer → meest.",
  "Kyoto is de ___ stad die ik ken.", ["mooiste", "mooist", "mooister"],
  "mooi → mooiste : -st, puis le -e de l'adjectif devant le nom. Sans -e (mooist), il manque la terminaison.",
  "de stad|la ville; de tempel|le temple; best|le meilleur; het meest|le plus; beroemd|célèbre")
c("Ton bilan", "Prétérit de zijn : ik was, het was. maar = mais.",
  "Le voyage était fatigant mais génial.", "De reis was vermoeiend maar fantastisch",
  "vermoeiend = fatigant (qui fatigue), moe = fatigué (la personne).",
  "vermoeiend|fatigant; fantastisch|génial, fantastique; geweldig|formidable; de vlucht|le vol; het vliegtuig|l'avion",
  alts=["De reis was vermoeiend maar geweldig", "De reis was vermoeiend, maar fantastisch"])

X("Quelle forme complète la phrase ?", ["heb", "ben", "had"], ex="Gisteren ___ ik de hele dag gewerkt.")
X("Quelle forme complète la phrase ?", ["zijn", "hebben", "heeft"], ex="Ze ___ om acht uur vertrokken.")
X("Quelle forme complète la phrase ?", ["gegeten", "geëet", "geeten"], ex="Ik heb gisteren een pizza ___.")
X("Quelle forme complète la phrase ?", ["niet komt", "komt niet", "niet kom"], ex="Hij zegt dat hij morgen ___.")
X("Quelle forme complète la phrase ?", ["blijven we", "we blijven", "we blijft"], ex="Als het regent, ___ thuis.")
X("Quelle forme complète la phrase ?", ["die", "dat", "wat"], ex="De collega ___ ik bel, werkt in Gent.")
X("Quelle forme complète la phrase ?", ["zich", "hem", "zijn"], ex="Hij voelt ___ moe.")
X("Quelle forme complète la phrase ?", ["er", "ze", "het"], ex="Hoeveel broers heb je? Ik heb ___ twee.")
X("Quelle forme complète la phrase ?", ["beste", "goedste", "meest goede"], ex="Dat is het ___ restaurant van Gent.")
X("Comment terminer poliment un mail professionnel ?", ["Met vriendelijke groeten", "Dikke kus", "Tot de volgende"])
X("Que demande Lien ?", ["Recevoir le fichier avant vendredi.", "Envoyer le fichier à Tom vendredi.", "Recevoir le fichier après vendredi."], ex="Beste Tom, kun je me het bestand vóór vrijdag bezorgen? Alvast bedankt, Lien")
X("Qu'a fait B ?", ["Il est allé à la côte et s'est beaucoup promené.", "Il est resté chez lui et a beaucoup lu.", "Il ira à la côte le week-end prochain."], ex="A: Wat heb je in het weekend gedaan? B: Ik ben naar de kust gereden en heb veel gewandeld.")
X("Quelle forme complète la phrase ?", ["om", "voor", "te om"], ex="Ik ben van plan ___ meer te sporten.")
X("« Proficiat ! » se dit pour :", ["féliciter quelqu'un", "s'excuser", "dire au revoir"])
X("Pourquoi n'avaient-ils pas le temps ?", ["Parce que le train avait du retard.", "Parce qu'ils ont raté le train.", "Parce que le train était supprimé."], ex="We hadden geen tijd omdat de trein vertraging had.")

# =====================================================================
# GRADE 4 : Autonome (≈ A2+ / B1-)
# =====================================================================
G(4, "Autonome", "Travailler et téléphoner en néerlandais", "自", "--accent",
  "Tu participes à une réunion, tu passes un coup de fil pro, tu écris un mail de suivi et tu expliques un problème de données à un collègue flamand. À la fin, 15 questions inédites, 12 bonnes réponses pour passer.")

U("Participer à une réunion")
a("Prendre la parole", "« Mag ik even ... ? » = je peux juste ... ? : la façon polie d'intervenir. herbekijken = revoir, réexaminer (très belge).",
  "Mag ik even iets toevoegen? Ik denk dat we de planning moeten herbekijken.", "Que dit ce collègue ?",
  ["Je peux ajouter quelque chose ? Je pense qu'on doit revoir le planning.", "Je peux partir un moment ? Je pense que le planning est bon.", "Je peux poser une question ? Qui a fait le planning ?"],
  "toevoegen = ajouter. Dans « dat we de planning moeten herbekijken », tous les verbes sont à la fin.",
  "toevoegen|ajouter; de planning|le planning; herbekijken|revoir, réexaminer (Belgique); Mag ik even ...?|je peux juste ... ?; het agendapunt|le point à l'ordre du jour")
b("Donner son avis : ik vind dat", "Opinion : Ik vind dat ... (je trouve que). Supposition : Ik denk dat ... Après dat, tous les verbes à la fin.",
  "Ik vind dat we meer tijd ___.", ["nodig hebben", "hebben nodig", "nodig heb"],
  "dat → verbe à la fin : ... meer tijd nodig hebben. « nodig hebben » = avoir besoin de.",
  "Ik vind dat ...|je trouve que ... (avis); nodig hebben|avoir besoin de; denken|penser, croire; het voorstel|la proposition; de beslissing|la décision")
c("Pas tout à fait d'accord", "« het eens zijn met » = être d'accord avec. Avec un pronom : « Ik ben het daar (niet) mee eens ».",
  "Je ne suis pas tout à fait d'accord.", "Ik ben het daar niet helemaal mee eens",
  "Une façon polie et très courante de nuancer en réunion.",
  "helemaal|tout à fait, complètement; het eens zijn met|être d'accord avec; het standpunt|le point de vue; Dat is een goed punt|c'est un bon point; nuanceren|nuancer",
  alts=["Ik ben het niet helemaal eens", "Daar ben ik het niet helemaal mee eens", "Ik ben het er niet helemaal mee eens"])

U("Téléphone pro")
a("Il n'est pas là", "momenteel = en ce moment. de boodschap = le message. doorgeven = transmettre.",
  "Hij zit momenteel in een vergadering. Kan ik een boodschap doorgeven?", "Que dit la personne au téléphone ?",
  ["Il est en réunion en ce moment. Puis-je transmettre un message ?", "Il est assis dans la salle de réunion. Puis-je le déranger ?", "Il arrive à la réunion. Vous voulez attendre ?"],
  "« in een vergadering zitten » = être en réunion. bereikbaar = joignable.",
  "momenteel|en ce moment; de boodschap|le message; doorgeven|transmettre; bereikbaar|joignable; de voicemail|la messagerie vocale")
b("Poli : zou + infinitif", "Demande polie : Zou u ... kunnen + infinitif ? Tous les infinitifs à la fin, sans te.",
  "Zou u mij morgen kunnen ___?", ["terugbellen", "terugbelt", "terug te bellen"],
  "zou ... kunnen terugbellen : deux infinitifs à la fin. Pas de te après kunnen.",
  "Zou u ...?|pourriez-vous ... ?; het telefoontje|le coup de fil; bereiken|joindre; Ik hoor u slecht|je vous entends mal; de verbinding|la communication, la connexion")
c("Je vous rappelle", "« over een uur » = dans une heure. « binnen het uur » = d'ici une heure.",
  "Je vous rappelle dans une heure.", "Ik bel u over een uur terug",
  "terugbellen se coupe : bel ... terug. Le complément de temps se glisse au milieu.",
  "over een uur|dans une heure; binnen|dans (un délai), à l'intérieur; de lijn|la ligne; wegvallen|couper (communication); het toestel|l'appareil, le poste",
  alts=["Ik bel u binnen het uur terug", "Ik bel je over een uur terug"])

U("Mails pro")
a("Suite à notre échange", "naar aanleiding van = suite à. de offerte = le devis. doorsturen = transférer, transmettre.",
  "Naar aanleiding van ons gesprek stuur ik u de offerte door.", "Que dit ce mail ?",
  ["Suite à notre conversation, je vous transmets le devis.", "Avant notre conversation, je vous envoie la facture.", "Pendant notre conversation, vous m'avez envoyé le devis."],
  "het gesprek = la conversation. de factuur = la facture (à ne pas confondre avec l'offerte).",
  "naar aanleiding van|suite à; het gesprek|la conversation, l'entretien; de offerte|le devis, l'offre; doorsturen|transférer, transmettre; de factuur|la facture")
b("Le passif : worden", "Passif présent : worden + participe à la fin. « Het rapport wordt verstuurd » = le rapport est envoyé. Avec door = par.",
  "De gegevens ___ elke nacht geladen.", ["worden", "wordt", "hebben"],
  "de gegevens = pluriel → worden. Le passif décrit bien un traitement batch : on ne dit pas qui le fait.",
  "laden|charger (des données); worden|devenir, être (passif); het verzoek|la demande (formelle); goedkeuren|approuver; de ontvanger|le destinataire")
c("Je vous tiens au courant", "« tegen vrijdag » = d'ici vendredi (usage belge). iets laten weten = faire savoir.",
  "Je vous tiens au courant d'ici vendredi.", "Ik laat u tegen vrijdag iets weten",
  "laten ... weten : le 2e verbe à la fin. Très courant en fin de mail.",
  "tegen (+ jour)|d'ici (délai, Belgique); iets laten weten|tenir au courant; op de hoogte houden|tenir informé; de opvolging|le suivi",
  alts=["Ik laat u voor vrijdag iets weten", "Ik laat je tegen vrijdag iets weten"])

U("Expliquer un problème data")
a("Des clients manquants", "ontbreken = manquer. ongeveer = environ. « Er ontbreken ... » = il manque ...",
  "Er ontbreken ongeveer tweehonderd klanten in de nieuwe databank.", "Quel est le problème ?",
  ["Il manque environ deux cents clients dans la nouvelle base de données.", "Il y a environ deux cents clients en double dans la nouvelle base.", "Environ deux cents clients ont quitté la nouvelle base de données."],
  "« er ontbreken » : le verbe s'accorde avec ce qui manque (pluriel). Ton quotidien de réconciliation.",
  "ontbreken|manquer; ongeveer|environ; het verschil|la différence; de oorzaak|la cause; oplossen|résoudre")
b("Question indirecte : of", "Question indirecte oui/non : of (si) + verbe à la fin. « als » est la faute typique : il veut dire si (condition) ou quand.",
  "Weet jij ___ de export klaar is?", ["of", "als", "dat"],
  "« Est-ce que tu sais SI ... » → of. Et le verbe « is » part à la fin.",
  "Weet jij of ...?|tu sais si ... ?; waarom|pourquoi; het script|le script; de export|l'export; nagaan|vérifier, examiner")
c("La source du problème", "« zitten » sert souvent à situer quelque chose : « Het probleem zit in ... » = le problème est dans ...",
  "Le problème se trouve dans le fichier source.", "Het probleem zit in het bronbestand",
  "bron (source) + bestand (fichier) = bronbestand. Les mots composés prennent l'article du dernier mot.",
  "het probleem|le problème; de bron|la source; het bronbestand|le fichier source; de kolom|la colonne; leeg|vide",
  alts=["Het probleem komt van het bronbestand", "Het probleem ligt bij het bronbestand"])

U("Donner son avis")
a("Oui, mais", "volgens mij = à mon avis. « op voorwaarde dat » = à condition que (+ verbe à la fin).",
  "Volgens mij is dat een goed idee, op voorwaarde dat er genoeg budget is.", "Quel est l'avis ?",
  ["À mon avis, c'est une bonne idée, à condition qu'il y ait assez de budget.", "Selon moi, c'est une mauvaise idée, il n'y a pas de budget.", "D'après le budget, c'est une bonne idée d'attendre."],
  "Volgens mij (1) + is (2) : inversion. eigenlijk = en fait.",
  "volgens mij|à mon avis; het idee|l'idée; op voorwaarde dat|à condition que; het budget|le budget; eigenlijk|en fait")
b("Want : l'ordre ne bouge pas", "want = car : ordre normal (sujet + verbe). omdat = parce que : verbe à la fin. Ne mélange pas les deux.",
  "Ik ben ertegen, want ___.", ["het is te duur", "het te duur is", "is het te duur"],
  "want → ordre normal : het is te duur. « omdat het te duur is » serait la version avec omdat.",
  "ertegen zijn|être contre; ervoor zijn|être pour; te duur|trop cher; het nadeel|l'inconvénient; het voordeel|l'avantage")
c("Une bonne solution", "« Ik vind dat een goede oplossing » : vinden + objet + adjectif, sans « dat ... is ».",
  "Je trouve que c'est une bonne solution.", "Ik vind dat een goede oplossing",
  "Version longue aussi correcte : « Ik vind dat dit een goede oplossing is ».",
  "de oplossing|la solution; overtuigd|convaincu; twijfelen|hésiter, douter; gelijk hebben|avoir raison; Daar heb je gelijk in|tu as raison là-dessus",
  alts=["Ik vind dat dit een goede oplossing is", "Ik vind het een goede oplossing", "Ik vind dat het een goede oplossing is"])

U("Planning et délais")
a("On glisse", "achterlopen op schema = être en retard sur le planning. opschuiven = glisser, décaler. de oplevering = la livraison d'un projet.",
  "We lopen een week achter op schema, dus de oplevering schuift op naar eind maart.", "Que se passe-t-il ?",
  ["Nous avons une semaine de retard, donc la livraison glisse à fin mars.", "Nous avons une semaine d'avance, donc la livraison est avancée à fin mars.", "Nous avons une semaine pour finir avant fin mars."],
  "Deux verbes séparables : lopen ... achter, schuift ... op.",
  "achterlopen|être en retard (planning); het schema|le calendrier; de oplevering|la livraison (projet); opschuiven|glisser, décaler; eind maart|fin mars")
b("Toen ou als ?", "toen = quand, pour UN moment du passé. als (ou wanneer) = quand, pour le présent, le futur ou une habitude.",
  "___ het project begon, hadden we geen testdata.", ["Toen", "Als", "Dan"],
  "Un moment unique du passé → toen. « Als het project begon » voudrait dire « chaque fois que ».",
  "toen|quand (une fois, au passé); de testdata|les données de test; vroeger|avant, autrefois; ondertussen|entre-temps; tijdig|à temps")
c("Reporter la deadline", "uitstellen = reporter. vervroegen = avancer (une date).",
  "On peut reporter la deadline d'une semaine ?", "Kunnen we de deadline een week uitstellen",
  "Modal en tête (question), infinitif à la fin. « een week » sans préposition.",
  "uitstellen|reporter; vervroegen|avancer (une date); haalbaar|faisable; de mijlpaal|le jalon; realistisch|réaliste",
  alts=["Kunnen we de deadline met een week uitstellen"])

U("Raconter au passé")
a("Avant, j'habitais à Bruxelles", "Pour décrire une habitude passée, on utilise le prétérit (imperfectum). Beaucoup de verbes courants sont irréguliers : nemen → nam, gaan → ging.",
  "Vroeger woonde ik in Brussel en nam ik elke dag de trein.", "Que dit cette personne ?",
  ["Avant, j'habitais à Bruxelles et je prenais le train tous les jours.", "Bientôt, j'habiterai à Bruxelles et je prendrai le train.", "Avant, j'habitais à Bruxelles, mais je ne prenais jamais le train."],
  "woonde = prétérit régulier de wonen ; nam = prétérit irrégulier de nemen.",
  "woonde|habitais (wonen); nam|prenais (nemen); ging|allais (gaan); kwam|venais (komen); zag|voyais (zien)")
b("Prétérit régulier", "Radical + te / ten ou de / den. Même règle que le participe : 't kofschip → te, sinon de. werken → werkte, wonen → woonde.",
  "Vorig jaar ___ ik in een bank.", ["werkte", "werkde", "werkten"],
  "werk finit par k → werkte. ik → singulier, donc pas werkten.",
  "werkte|travaillais (werken); de bank|la banque; vorig jaar|l'an dernier; studeren|étudier; de opleiding|la formation")
c("Ton enfance", "toen ... was = quand j'étais. lezen → las (prétérit irrégulier).",
  "Quand j'étais enfant, je lisais beaucoup de mangas.", "Toen ik een kind was, las ik veel manga's",
  "Subordonnée en tête : la principale commence par le verbe (las ik).",
  "het kind|l'enfant; las|lisais (lezen); veel|beaucoup; de jeugd|la jeunesse; opgroeien|grandir",
  alts=["Toen ik klein was, las ik veel manga's", "Toen ik een kind was, las ik veel manga"])

U("Administration")
a("À la commune", "het gemeentehuis = la maison communale. de identiteitskaart = la carte d'identité (en Belgique on dit aussi « eID »).",
  "Voor een nieuwe identiteitskaart moet je naar het gemeentehuis gaan.", "Que faut-il faire ?",
  ["Pour une nouvelle carte d'identité, tu dois aller à la maison communale.", "Pour une nouvelle carte d'identité, tu dois aller à la police.", "La nouvelle carte d'identité est envoyée à la maison."],
  "moet (2e place) ... gaan (à la fin).",
  "de identiteitskaart|la carte d'identité; het gemeentehuis|la maison communale; de gemeente|la commune; het formulier|le formulaire; invullen|remplir (un formulaire)")
b("Te + infinitif", "Après proberen, vergeten, beginnen, hopen : te + infinitif. Après les modaux (moeten, kunnen, willen, mogen) : PAS de te.",
  "Ik ben vergeten het formulier ___.", ["te ondertekenen", "ondertekenen", "ondertekend"],
  "vergeten + te + infinitif. Sans te, la phrase est boiteuse ; « ondertekend » est un participe.",
  "vergeten|oublier; proberen|essayer; ondertekenen|signer; hopen|espérer; de belastingen|les impôts")
c("Une attestation", "het attest = l'attestation : mot belge très courant (aux Pays-Bas : de verklaring).",
  "J'ai besoin d'une attestation pour mon employeur.", "Ik heb een attest nodig voor mijn werkgever",
  "nodig hebben encadre l'objet : heb ... nodig.",
  "het attest|l'attestation (Belgique); de werkgever|l'employeur; de werknemer|le salarié; het loket|le guichet; de wachtrij|la file d'attente")

U("Médias et actualité")
a("Les infos", "het nieuws = les infos. de regering = le gouvernement. de verkiezingen = les élections.",
  "Volgens het nieuws komt er volgende week een nationale staking.", "Qu'annoncent les infos ?",
  ["Une grève nationale la semaine prochaine.", "La fin de la grève nationale.", "Des élections la semaine prochaine."],
  "« er komt » = il va y avoir. nationaal → nationale devant un mot en de.",
  "het nieuws|les infos, les nouvelles; nationaal|national; de krant|le journal; de regering|le gouvernement; de verkiezingen|les élections")
b("Dont : waarover", "Relatif avec préposition, pour une CHOSE : waar + préposition. « De wet waarover iedereen praat » = la loi dont tout le monde parle.",
  "Dat is de wet ___ iedereen praat.", ["waarover", "over die", "over wat"],
  "Pour une chose : waarover (praten over). « over wie » serait réservé à une personne.",
  "de wet|la loi; het artikel|l'article; praten over|parler de; waarover|dont, sur lequel; de mening|l'opinion")
c("L'article sur l'IA", "En Belgique on dit souvent « artificiële intelligentie », aux Pays-Bas « kunstmatige intelligentie ». Et « AI » partout.",
  "Tu as lu l'article sur l'intelligence artificielle ?", "Heb je het artikel over artificiële intelligentie gelezen",
  "heb ... gelezen : participe à la fin, même dans une question.",
  "artificiële intelligentie|intelligence artificielle (Belgique); kunstmatige intelligentie|intelligence artificielle (Pays-Bas); gelezen|lu (lezen); de podcast|le podcast; het onderwerp|le sujet",
  alts=["Heb je het artikel over kunstmatige intelligentie gelezen", "Heb je het artikel over AI gelezen"])

U("Small talk avec les collègues")
a("Amai, la file !", "« Amai ! » = waouh ! (très flamand, surprise ou admiration). « er ... over doen » = mettre (du temps) pour.",
  "Amai, wat een file vanochtend! Ik heb er anderhalf uur over gedaan.", "Que raconte ce collègue ?",
  ["Waouh, quels bouchons ce matin ! J'ai mis une heure et demie.", "Ouf, pas de bouchons ce matin ! J'ai mis une demi-heure.", "Zut, j'ai raté le train ce matin, j'arrive dans une heure et demie."],
  "anderhalf = un et demi. « Wat een ...! » = quel ... !",
  "Amai!|waouh ! (Flandre, familier); vanochtend|ce matin; anderhalf|un et demi; er lang over doen|mettre longtemps; Allez|allez, bon (Flandre, sert à tout)")
b("Les petits mots : toch", "« toch » demande confirmation (= hein ?) : « Je komt toch? ». « eens » et « even » adoucissent une demande : « Kijk eens », « Kun je even ... ? ».",
  "Je komt ___ naar de teamlunch vrijdag?", ["toch", "eens", "al"],
  "Tu viens, hein ? → toch. Ces petits mots rendent ton néerlandais naturel et chaleureux.",
  "toch|hein ? (confirmation), quand même; eens|donc, un peu (adoucit); al|déjà; nog|encore; de teamlunch|le lunch d'équipe")
c("Bon week-end", "Le vendredi à 17 h : « Fijn weekend! Tot maandag! ». Le lundi : « Hoe was je weekend? ».",
  "Bon week-end, à lundi !", "Fijn weekend, tot maandag",
  "plezant = agréable, chouette : mot belge courant (aux Pays-Bas : leuk).",
  "Fijn weekend!|bon week-end !; Tot maandag!|à lundi !; Prettige avond!|bonne soirée !; Hoe was je weekend?|comment était ton week-end ?; plezant|chouette, agréable (Belgique)",
  alts=["Een fijn weekend, tot maandag", "Prettig weekend, tot maandag", "Fijn weekend en tot maandag"])

X("Quelle forme complète la phrase ?", ["doorsturen", "doorstuurt", "door te sturen"], ex="Zou je mij het verslag kunnen ___?")
X("Quelle forme complète la phrase ?", ["wordt", "worden", "heeft"], ex="Het rapport ___ elke maandag verstuurd.")
X("Quelle forme complète la phrase ?", ["of", "als", "dat"], ex="Weet u ___ meneer Janssens vandaag op kantoor is?")
X("Quelle forme complète la phrase ?", ["Toen", "Als", "Wanneer"], ex="___ ik jong was, speelde ik voetbal.")
X("Quelle forme complète la phrase ?", ["werkten", "werkden", "werkte"], ex="Gisteren ___ we tot zes uur.")
X("Quelle forme complète la phrase ?", ["op te lossen", "oplossen", "te oplossen"], ex="Ik probeer het probleem vandaag ___.")
X("Quelle forme complète la phrase ?", ["waarmee", "met die", "met wat"], ex="Dat is het programma ___ we werken.")
X("Quelle forme complète la phrase ?", ["dat hij morgen niet kan", "dat hij kan niet morgen", "dat kan hij morgen niet"], ex="Hij zegt ___.")
X("Que propose B ?", ["Vendredi matin", "Jeudi", "Vendredi après-midi"], ex="A: Kunnen we de demo naar donderdag verplaatsen? B: Dat is moeilijk, maar vrijdagvoormiddag is haalbaar.")
X("Quel est le problème ?", ["Il manque 40 enregistrements dans la table cible.", "Il y a 40 enregistrements en double dans la table cible.", "40 enregistrements sont vides dans la table source."], ex="Er ontbreken veertig records in de doeltabel.")
X("Que veut dire « Ik laat u tegen woensdag iets weten » ?", ["Je vous tiens au courant d'ici mercredi.", "Je vous laisse tranquille jusqu'à mercredi.", "Je vous ai écrit mercredi."])
X("Quelle forme complète la phrase ?", ["daar", "dat", "die"], ex="Ik ben het ___ niet mee eens.")
X("Que dit cette personne ?", ["Waouh, quelle pluie !", "Heureusement, il ne pleut plus !", "Il va pleuvoir, hein ?"], ex="Amai, wat een regen!")
X("Que se passe-t-il ?", ["La livraison est reportée.", "La livraison est avancée.", "La livraison est annulée."], ex="Door de staking wordt de oplevering een week uitgesteld.")
X("Quelle forme complète la phrase ?", ["te bellen", "bellen", "gebeld"], ex="Hij is vergeten de klant ___.")

# =====================================================================
# GRADE 5 : Conversation (≈ B1)
# =====================================================================
G(5, "Conversation", "Tenir une conversation et une réunion", "話", "--nl",
  "Tu animes une réunion, tu présentes des résultats, tu négocies, tu nuances ton désaccord et tu racontes une expérience, comme un collègue flamand. À la fin, 15 questions inédites, 12 bonnes réponses pour décrocher le diplôme.")

U("Animer une réunion")
a("Ouvrir la réunion", "« Laten we beginnen » = commençons. de stand van zaken = l'état d'avancement.",
  "Laten we beginnen. Het eerste agendapunt is de stand van zaken van de migratie.", "Que dit l'animateur ?",
  ["Commençons. Le premier point à l'ordre du jour est l'état d'avancement de la migration.", "Terminons. Le dernier point est le budget de la migration.", "Attendons. Le premier point est reporté à la prochaine migration."],
  "Formule d'ouverture standard. Pour clôturer : « Laten we afronden ».",
  "Laten we beginnen|commençons; de stand van zaken|l'état d'avancement; samenvatten|résumer; het woord geven|donner la parole; afronden|conclure, clôturer")
b("Faisons... : laten we", "Proposer au groupe : Laten we + infinitif à la fin = faisons ...",
  "Laten we dit punt volgende week ___.", ["bespreken", "bespreekt", "te bespreken"],
  "laten + infinitif sans te, à la fin. bespreken = discuter de, aborder.",
  "bespreken|discuter de, aborder; het punt|le point; de actiepunten|les actions à suivre; de verantwoordelijke|le responsable; de volgende stap|la prochaine étape")
c("Des questions ?", "iemand = quelqu'un, niemand = personne, iedereen = tout le monde.",
  "Quelqu'un a encore une question ?", "Heeft iemand nog een vraag",
  "nog = encore. Verbe en tête pour la question.",
  "iemand|quelqu'un; niemand|personne; iedereen|tout le monde; Zijn er nog vragen?|il y a encore des questions ?; Bedankt voor jullie aandacht|merci pour votre attention",
  alts=["Heeft er iemand nog een vraag", "Zijn er nog vragen"])

U("Présenter des résultats")
a("Ce que montre l'analyse", "« Uit ... blijkt dat ... » = il ressort de ... que ... : la formule des rapports et des présentations.",
  "Uit de analyse blijkt dat vijf procent van de adressen onvolledig is.", "Que montre l'analyse ?",
  ["Cinq pour cent des adresses sont incomplètes.", "L'analyse a corrigé cinq pour cent des adresses.", "Cinq pour cent des adresses sont en double."],
  "blijken = s'avérer. onvolledig = incomplet. Ta phrase type de data quality.",
  "uit ... blijkt dat|il ressort de ... que; de analyse|l'analyse; het procent|le pour cent; het adres|l'adresse; onvolledig|incomplet")
b("Monter, baisser", "dalen = baisser, stijgen = augmenter. Passé composé avec zijn. « met de helft » = de moitié.",
  "Het aantal fouten is met de helft ___.", ["gedaald", "gedaalt", "gedaalden"],
  "daal finit par l (pas dans 't kofschip) → gedaald avec d.",
  "dalen|baisser; stijgen|augmenter; het aantal|le nombre; de helft|la moitié; aanzienlijk|considérablement")
c("Commenter un graphique", "zoals = comme. Subordonnée en tête, donc la principale commence par le verbe.",
  "Comme vous le voyez sur ce graphique, la qualité s'améliore.", "Zoals u op deze grafiek ziet, verbetert de kwaliteit",
  "[Zoals u ... ziet] (1) + verbetert (2) + de kwaliteit.",
  "zoals|comme; de grafiek|le graphique; verbeteren|améliorer, s'améliorer; de trend|la tendance; het resultaat|le résultat",
  alts=["Zoals je op deze grafiek ziet, verbetert de kwaliteit", "Zoals u op deze grafiek kunt zien, verbetert de kwaliteit"])

U("Négocier et convaincre")
a("L'argument qui porte", "investeren = investir, besparen = économiser. « op lange termijn » = à long terme.",
  "Als we nu investeren in datakwaliteit, besparen we later veel kosten.", "Quel est l'argument ?",
  ["Investir maintenant dans la qualité des données fait économiser beaucoup plus tard.", "La qualité des données coûte trop cher maintenant.", "Il faut économiser maintenant pour investir plus tard."],
  "Als-phrase en tête, puis verbe : besparen we. L'argument classique de la data quality.",
  "investeren|investir; besparen|économiser (des coûts); de datakwaliteit|la qualité des données; op lange termijn|à long terme; het risico|le risque")
b("Hypothèse : als ... zou", "Hypothèse irréelle : Als + prétérit, puis zou/zouden + infinitif. « Als we meer tijd hadden, zouden we alles testen. »",
  "Als we meer budget hadden, ___ we een extra tester aannemen.", ["zouden", "zullen", "hadden"],
  "Irréel → zouden (conditionnel). zullen = futur, il ne va pas avec « hadden ».",
  "aannemen|engager (quelqu'un), accepter; extra|supplémentaire; het compromis|le compromis; voorstellen|proposer; de investering|l'investissement")
c("Proposer un pilote", "« Ik stel voor dat ... » = je propose que ... (verbe à la fin). En Belgique : het pilootproject.",
  "Je propose qu'on commence par un projet pilote.", "Ik stel voor dat we met een pilootproject beginnen",
  "voorstellen est séparable : ik stel ... voor.",
  "het pilootproject|le projet pilote (Belgique); Ik stel voor dat ...|je propose que ...; overtuigen|convaincre; het argument|l'argument; de meerwaarde|la valeur ajoutée",
  alts=["Ik stel voor om met een pilootproject te beginnen", "Ik stel voor dat we beginnen met een pilootproject"])

U("Désaccord poli")
a("Nuancer", "« Ik zie het anders » = je le vois autrement. « toch een beetje » adoucit le désaccord.",
  "Ik begrijp je standpunt, maar ik zie het toch een beetje anders.", "Que dit cette personne ?",
  ["Je comprends ton point de vue, mais je le vois quand même un peu autrement.", "Je ne comprends pas ton point de vue, explique-le autrement.", "Je comprends ton point de vue et je suis entièrement d'accord."],
  "Reconnaître d'abord (Ik begrijp ...), nuancer ensuite (maar ...) : la méthode flamande du consensus.",
  "begrijpen|comprendre; Ik zie het anders|je le vois autrement; het misverstand|le malentendu; eerlijk gezegd|honnêtement; de consensus|le consensus")
b("Bien que : hoewel", "hoewel (bien que) et terwijl (alors que, pendant que) : subordonnée, verbe à la fin.",
  "___ het plan goed is, is de timing te krap.", ["Hoewel", "Maar", "Want"],
  "Subordonnée en tête puis verbe (is de timing) : seul hoewel construit cette phrase. maar et want ne lancent pas de subordonnée.",
  "hoewel|bien que; terwijl|alors que, pendant que; krap|serré, juste; de timing|le timing; nochtans|pourtant (Belgique)")
c("Je me suis mal exprimé", "zich uitdrukken = s'exprimer. excuseer = excusez-moi (très belge).",
  "Désolé, je me suis mal exprimé.", "Sorry, ik heb me slecht uitgedrukt",
  "Verbe réfléchi au passé composé : ik heb me ... uitgedrukt.",
  "zich uitdrukken|s'exprimer; excuseer|excusez-moi (Belgique); bedoelen|vouloir dire; Dat bedoelde ik niet|ce n'est pas ce que je voulais dire; verduidelijken|clarifier",
  alts=["Excuseer, ik heb me slecht uitgedrukt", "Sorry, ik heb het slecht uitgedrukt"])

U("Raconter une expérience")
a("Après le nettoyage", "nadat = après que (+ verbe à la fin). opkuisen = nettoyer (Belgique). vlot = fluide, sans accroc.",
  "Nadat we de oude gegevens hadden opgekuist, liep de migratie veel vlotter.", "Que raconte-t-on ?",
  ["Après le nettoyage des anciennes données, la migration s'est déroulée beaucoup plus facilement.", "Avant de nettoyer les anciennes données, la migration était plus rapide.", "Pendant le nettoyage des données, la migration a échoué."],
  "hadden opgekuist = plus-que-parfait (avant une autre action passée).",
  "nadat|après que; opkuisen|nettoyer (Belgique); vlot|fluide, facile; verlopen|se dérouler; de ervaring|l'expérience")
b("Le plus-que-parfait", "Action antérieure à une autre au passé : had / was + participe. Même choix zijn/hebben qu'au passé composé.",
  "Toen ik aankwam, ___ de vergadering al begonnen.", ["was", "had", "is"],
  "beginnen prend zijn → was begonnen. « is » ne va pas avec le récit au passé (toen ... aankwam).",
  "toevallig|par hasard; plotseling|soudain; uiteindelijk|finalement; achteraf|après coup; het voorval|l'incident")
c("Bien terminé", "aflopen = se terminer. « goed aflopen » = bien finir.",
  "Finalement, tout s'est bien terminé.", "Uiteindelijk is alles goed afgelopen",
  "aflopen prend zijn. Inversion après Uiteindelijk.",
  "aflopen|se terminer; alles|tout; gelukkig|heureusement; spannend|palpitant, tendu; Ik heb er veel van geleerd|j'en ai beaucoup appris",
  alts=["Uiteindelijk is alles goed gekomen", "Alles is uiteindelijk goed afgelopen"])

U("Entretien d'embauche")
a("La question classique", "de sterke punten = les points forts. « waar ziet u zichzelf over vijf jaar? » = où vous voyez-vous dans cinq ans ?",
  "Wat zijn uw sterke punten en waar ziet u zichzelf over vijf jaar?", "Que demande le recruteur ?",
  ["Quels sont vos points forts et où vous voyez-vous dans cinq ans ?", "Quels sont vos points faibles et pourquoi partez-vous dans cinq ans ?", "Quelles sont vos qualifications et depuis combien de temps travaillez-vous ?"],
  "En Belgique, on parle aussi de « werkpunten » (points à améliorer) plutôt que de faiblesses.",
  "de sterke punten|les points forts; de werkpunten|les points à améliorer; het sollicitatiegesprek|l'entretien d'embauche; de vacature|l'offre d'emploi; solliciteren|postuler")
b("Depuis : al", "Durée qui continue : présent + al + durée. « Ik werk al tien jaar in de data » = je travaille dans la data depuis dix ans. « sinds » va avec une date (sinds 2018).",
  "Ik werk ___ acht jaar als analist.", ["al", "sinds", "geleden"],
  "Durée → al. On entend « sinds acht jaar » en Belgique, mais la forme standard est « al acht jaar ». geleden = il y a.",
  "sinds|depuis (+ date); geleden|il y a (temps); de sector|le secteur; verantwoordelijk voor|responsable de; leidinggeven|diriger (une équipe)")
c("Ton expérience", "ervaring met = expérience en. En néerlandais, data + migratie se collent : datamigratie.",
  "J'ai beaucoup d'expérience en migration de données.", "Ik heb veel ervaring met datamigratie",
  "« ervaring in » se dit aussi. Ta phrase d'accroche en entretien.",
  "het cv|le CV; de motivatiebrief|la lettre de motivation; het loon|le salaire; de voorwaarden|les conditions; de opzegtermijn|le préavis",
  alts=["Ik heb veel ervaring in datamigratie", "Ik heb veel ervaring met gegevensmigratie", "Ik heb veel ervaring met data migratie"])

U("Apprendre et se former")
a("Plus..., plus...", "« hoe meer ..., hoe ... » = plus ..., plus ... Les deux parties ont le verbe à la fin.",
  "Hoe meer ik oefen, hoe vlotter ik Nederlands spreek.", "Que dit cette personne ?",
  ["Plus je m'entraîne, plus je parle néerlandais facilement.", "Plus je parle néerlandais, moins je m'entraîne.", "Je m'entraîne plus pour parler néerlandais plus tard."],
  "vlotter = plus fluide (comparatif de vlot). oefenen = s'exercer.",
  "hoe meer ..., hoe ...|plus ..., plus ...; oefenen|s'exercer; de taal|la langue; de woordenschat|le vocabulaire; de uitspraak|la prononciation")
b("Prépositions fixes", "Certaines prépositions s'apprennent avec le mot : geïnteresseerd in, goed in, denken aan, zich interesseren voor.",
  "Ik ben vooral geïnteresseerd ___ data en AI.", ["in", "voor", "aan"],
  "geïnteresseerd IN (comme interested in). Attention : zich interesseren VOOR.",
  "geïnteresseerd in|intéressé par; goed in|bon en; zich interesseren voor|s'intéresser à; denken aan|penser à; de cursus|le cours, la formation")
c("Pourquoi tu apprends", "om ... te + infinitif à la fin = pour ...",
  "J'apprends le néerlandais pour mieux comprendre mes collègues.", "Ik leer Nederlands om mijn collega's beter te begrijpen",
  "beter te begrijpen : adverbe, puis te + infinitif.",
  "de vooruitgang|le progrès; vooruitgaan|progresser; het doel|l'objectif; de moeite waard|qui en vaut la peine; doorzetten|persévérer",
  alts=["Ik leer Nederlands om mijn collega's beter te verstaan"])

U("Expliquer au client")
a("Avant de migrer", "samenvoegen = fusionner. dubbele records = enregistrements en double. voordat = avant que (verbe à la fin).",
  "Voordat we migreren, moeten we de dubbele klantenrecords samenvoegen.", "Qu'explique-t-on au client ?",
  ["Avant de migrer, nous devons fusionner les fiches clients en double.", "Après la migration, nous supprimerons les fiches clients en double.", "Avant de migrer, nous devons dédoubler chaque fiche client."],
  "Subordonnée (Voordat ...) en tête, puis verbe : moeten we.",
  "migreren|migrer; samenvoegen|fusionner; het record|l'enregistrement; de bedrijfsregel|la règle métier; voordat|avant que")
b("Passif au passé", "Passif au passé composé : zijn + participe (worden disparaît). « De data zijn gisteren geladen. »",
  "Alle records ___ gisteren gecontroleerd.", ["zijn", "hebben", "worden"],
  "Passif passé → zijn gecontroleerd. « worden » serait le présent, il ne va pas avec gisteren.",
  "de reconciliatie|la réconciliation (des données); de steekproef|l'échantillon (contrôle); de afwijking|l'écart, l'anomalie; nauwkeurig|précis; volledig|complet")
c("La validation", "valideren = valider. voordat + verbe à la fin.",
  "Le client doit valider les données avant qu'on migre.", "De klant moet de gegevens valideren voordat we migreren",
  "moet ... valideren encadrent la phrase principale ; migreren à la fin de la subordonnée.",
  "valideren|valider; de gebruiker|l'utilisateur; de toegang|l'accès; de go-live|la mise en production; de productie|la production",
  alts=["De klant moet de gegevens valideren voor we migreren", "De klant moet de data valideren voordat we migreren"])

U("Débattre : IA et télétravail")
a("Peur ou chance ?", "sommigen = certains, anderen = d'autres. vrezen = craindre. de kans = la chance, l'occasion.",
  "Sommigen vrezen dat AI banen zal vervangen, anderen zien het als een kans.", "Que dit-on ?",
  ["Certains craignent que l'IA remplace des emplois, d'autres y voient une chance.", "Tout le monde pense que l'IA va créer des emplois.", "Certains pensent que l'IA est une chance de remplacer les autres."],
  "zal vervangen : futur avec zullen, tous les verbes à la fin après dat.",
  "sommigen|certains; vrezen|craindre; de baan|l'emploi, le poste; vervangen|remplacer; de kans|la chance, l'occasion")
b("Le futur : zullen", "zullen + infinitif = futur (plus formel que gaan) : ik zal, jij zult/zal, hij zal, wij zullen.",
  "AI ___ ons werk sterk veranderen.", ["zal", "zullen", "gaat te"],
  "AI = singulier → zal. « gaat te » n'existe pas : gaan + infinitif, sans te.",
  "zullen|(futur) aller faire; veranderen|changer; de toekomst|l'avenir; sterk|fortement; de werkdruk|la charge de travail")
c("Ton avis sur le télétravail", "En Belgique on dit souvent « telewerken » pour le télétravail.",
  "Selon moi, le télétravail a plus d'avantages que d'inconvénients.", "Volgens mij heeft telewerken meer voordelen dan nadelen",
  "Volgens mij (1) + heeft (2) : inversion. meer ... dan = plus de ... que.",
  "telewerken|télétravailler (Belgique); het evenwicht|l'équilibre; de privacy|la vie privée; aan de ene kant|d'un côté; aan de andere kant|de l'autre côté",
  alts=["Volgens mij heeft thuiswerken meer voordelen dan nadelen"])

U("Expressions flamandes")
a("Ambetant !", "ambetant = embêtant : mot familier très courant en Flandre (du français). net = juste (à l'instant).",
  "Dat is nu echt ambetant: mijn laptop is gecrasht net voor de demo.", "Que se passe-t-il ?",
  ["C'est vraiment embêtant : mon portable a planté juste avant la démo.", "C'est vraiment génial : mon portable a fini juste à temps pour la démo.", "C'est bizarre : mon portable redémarre après chaque démo."],
  "crashen → is gecrasht (avec zijn, comme un changement d'état).",
  "ambetant|embêtant (Belgique, familier); net|juste (à l'instant); crashen|planter (informatique); Dat is pech|c'est la poisse; de demo|la démo")
b("Un jeu d'enfant", "Le néerlandais adore les images : « een koud kunstje » = un jeu d'enfant, « door de bomen het bos niet meer zien » = ne plus s'y retrouver.",
  "Die query aanpassen? Dat is een koud ___.", ["kunstje", "kunst", "stukje"],
  "« een koud kunstje » : expression figée, toujours au diminutif.",
  "Dat is een koud kunstje|c'est un jeu d'enfant; door de bomen het bos niet meer zien|ne plus s'y retrouver; de kat uit de boom kijken|attendre de voir; met de deur in huis vallen|aller droit au but; de druppel die de emmer doet overlopen|la goutte d'eau qui fait déborder le vase",
  q="Complète l'expression.")
c("Allez, on y va", "« Allez » sert à tout en Flandre : encourager, conclure, s'impatienter.",
  "Allez, on y va, sinon on sera en retard !", "Allez, we gaan, anders zijn we te laat",
  "anders = sinon. Présent pour le futur proche.",
  "anders|sinon, autrement; Allez, we gaan!|allez, on y va !; Het is in orde|c'est en ordre, c'est réglé; Zeg maar jij|tu peux me tutoyer; Tot de volgende!|à la prochaine !",
  alts=["Allez, kom, anders zijn we te laat", "Allez, we vertrekken, anders zijn we te laat"])

X("Quelle forme complète la phrase ?", ["zou", "zal", "had"], ex="Als ik meer tijd had, ___ ik vaker sporten.")
X("Quelle forme complète la phrase ?", ["Hoewel", "Omdat", "Want"], ex="___ het regende, zijn we toch gaan wandelen.")
X("Quelle forme complète la phrase ?", ["was", "had", "is"], ex="Toen we aankwamen, ___ de trein al vertrokken.")
X("Comment dire « Je travaille ici depuis trois ans » en néerlandais standard ?", ["Ik werk hier al drie jaar.", "Ik werk hier drie jaar geleden.", "Ik heb hier drie jaar geleden gewerkt."])
X("Quelle forme complète la phrase ?", ["gestegen", "gestijgd", "gesteegd"], ex="Het aantal klachten is sterk ___.")
X("Quelle forme complète la phrase ?", ["afronden", "afrondt", "af te ronden"], ex="Laten we om drie uur ___.")
X("Quelle forme complète la phrase ?", ["in", "voor", "aan"], ex="Ik ben geïnteresseerd ___ de functie van data lead.")
X("Quelle forme complète la phrase ?", ["hoe eerder", "hoe meer eerder", "dan eerder"], ex="Hoe sneller we beginnen, ___ we klaar zijn.")
X("Que conseille B ?", ["Faire d'abord une migration test.", "Migrer en un seul week-end.", "Annuler la migration."], ex="A: Kunnen we de migratie in één weekend doen? B: Dat lijkt me riskant. Ik zou eerst een proefmigratie doen.")
X("Que montrent les chiffres ?", ["La qualité s'améliore.", "La qualité baisse.", "Les chiffres sont faux."], ex="Uit de cijfers blijkt dat de kwaliteit erop vooruitgaat.")
X("« Dat is een koud kunstje » veut dire :", ["C'est un jeu d'enfant.", "C'est une œuvre d'art glaciale.", "C'est un travail ingrat."])
X("Quelle forme complète la phrase ?", ["worden", "wordt", "hebben"], ex="De gegevens ___ door de klant gevalideerd.")
X("Que fait la personne ?", ["Elle vérifie qu'elle a bien compris.", "Elle refuse la deadline.", "Elle accepte la deadline sans discuter."], ex="Ik wil zeker zijn dat ik je goed begrijp. Bedoel je dat de deadline niet haalbaar is?")
X("En Belgique, « opkuisen » veut dire :", ["nettoyer", "cuisiner", "acheter"])
X("Que propose-t-on ?", ["Tester d'abord le projet pilote avec un seul service.", "Lancer le projet dans tous les services.", "Arrêter le projet pilote."], ex="Ik stel voor dat we het pilootproject eerst met één afdeling testen.")

# =====================================================================
# Vérifications
# =====================================================================
errors = []


def norm(s):
    s = unicodedata.normalize("NFKC", s).lower()
    return re.sub(r"[^\w]+", " ", s).strip()


existing = set()
for f in ("langs.js", "content.js"):
    txt = open(os.path.join(ROOT, "data", f), encoding="utf-8").read()
    m = re.search(r"\bnl:\s*\[(.*?)\]", txt, re.S)
    for w in re.findall(r'w:\s*"([^"]+)"', m.group(1)):
        existing.add(norm(w))
        for part in w.split("/"):
            existing.add(norm(part))

seen_words = {}
lesson_keys = set()
ids = set()
per_level = []
for g in GRADES:
    tag = f"grade {g['n']}"
    if len(g["levels"]) != 10:
        errors.append(f"{tag}: {len(g['levels'])} unités au lieu de 10")
    if len(g["lessons"]) != 30:
        errors.append(f"{tag}: {len(g['lessons'])} leçons au lieu de 30")
    if len(g["exam"]) != 15:
        errors.append(f"{tag}: {len(g['exam'])} items d'examen au lieu de 15")
    nwords = 0
    for i, l in enumerate(g["lessons"]):
        lv, k = i // 3 + 1, "abc"[i % 3]
        lt = f"{tag} {l['lv']}{l['kind']} « {l['title']} »"
        if l["lv"] != lv or l["kind"] != k:
            errors.append(f"{lt}: ordre attendu niveau {lv} leçon {k}")
        l["id"] = f"nl{g['n']}{l['lv']:02d}{l['kind']}"
        if l["id"] in ids:
            errors.append(f"{lt}: id en double {l['id']}")
        ids.add(l["id"])
        if k in "ab":
            if not l.get("quiz") or len(l["options"]) != 3 or len(set(map(norm, l["options"]))) != 3:
                errors.append(f"{lt}: il faut 3 options distinctes")
            if not (0 <= l["answer"] < len(l["options"])):
                errors.append(f"{lt}: answer invalide")
            lesson_keys.add(norm(l["ex"]))
        else:
            if not l.get("speak") or not l["target"] or not l["fr"]:
                errors.append(f"{lt}: oral incomplet")
            if re.search(r"[^\w\s',?é]", l["target"]):
                errors.append(f"{lt}: ponctuation compliquée dans target")
        if not 4 <= len(l["words"]) <= 8:
            errors.append(f"{lt}: {len(l['words'])} mots (4 à 8)")
        for w in l["words"]:
            n = norm(w["w"])
            if n in seen_words:
                errors.append(f"{lt}: mot « {w['w']} » déjà introduit dans {seen_words[n]}")
            elif n in existing:
                errors.append(f"{lt}: mot « {w['w']} » déjà dans data/langs.js ou content.js")
            seen_words[n] = l["id"]
            nwords += 1
    per_level.append(nwords)
    for j, it in enumerate(g["exam"]):
        xt = f"{tag} examen {j + 1}"
        if len(it["options"]) != 3 or len(set(map(norm, it["options"]))) != 3:
            errors.append(f"{xt}: il faut 3 options distinctes")
        if it.get("ex") and norm(it["ex"]) in lesson_keys:
            errors.append(f"{xt}: même phrase qu'une leçon")
        key = (norm(it.get("ex", "")), norm(it["q"]), tuple(sorted(map(norm, it["options"]))))
        for l in g["lessons"]:
            if l.get("quiz") and key == (norm(l["ex"]), norm(l["q"]), tuple(sorted(map(norm, l["options"])))):
                errors.append(f"{xt}: identique à la leçon {l['id']}")

# Rotation déterministe de la bonne réponse (l'appli mélange aussi à l'affichage).
def rotate(it, i):
    k = i % 3
    if k:
        good = it["options"][0]
        it["options"] = it["options"][k:] + it["options"][:k]
        it["answer"] = it["options"].index(good)

for g in GRADES:
    for i, l in enumerate(g["lessons"]):
        if l.get("quiz"):
            rotate(l, i)
    for i, it in enumerate(g["exam"]):
        rotate(it, i + 1)

def clean(l):
    keep = ["id", "lv", "title", "quiz", "speak", "base", "ex", "q", "options", "answer", "fr", "target", "alts", "explain", "words"]
    return {k: l[k] for k in keep if k in l}

grades = [dict(n=g["n"], key=g["key"], name=g["name"], verb=g["verb"], kanji=g["kanji"], color=g["color"], levels=g["levels"],
               intro=g["intro"], lessons=[clean(l) for l in g["lessons"]], exam=dict(kind="quiz", **{"pass": 12}, items=g["exam"]))
          for g in GRADES]
cursus = dict(name="Voie du néerlandais", kanji="蘭", color="--nl", stat="lang", lang="nl", diploma="免許皆伝",
              doneMsg="Voie du néerlandais : tu tiens une vraie conversation en néerlandais", grades=grades)
dump = json.dumps(cursus, ensure_ascii=False, indent=1)
if "\u2014" in dump or "\u2013" in dump:
    errors.append("tiret long ou demi-cadratin dans le contenu")
if len(GRADES) != 5:
    errors.append(f"{len(GRADES)} grades au lieu de 5")
if errors:
    print("\n".join(errors))
    sys.exit(1)

js = ("// Voie du néerlandais (néerlandais de Belgique) : 5 grades de A1 à B1, 10 unités de 3 leçons (comprendre, construire, oral), un examen par grade.\n"
      "// GÉNÉRÉ par tools/cursus_nl.py (structure, options, doublons de mots et typographie vérifiés). Modifier le script, pas ce fichier.\n"
      "window.CURSUS = window.CURSUS || {};\nwindow.CURSUS.nl = " + dump + ";\n")
open(os.path.join(ROOT, "data", "cursus-nl.js"), "w", encoding="utf-8").write(js)
print("OK", [len(g["lessons"]) for g in GRADES], [len(g["exam"]) for g in GRADES], "mots par niveau :", per_level, "total :", sum(per_level))
