# Génère data/cursus-jp.js : la Voie du japonais en 5 niveaux (cahier des charges : tools/LANGUES.md).
# Chaque niveau : 10 unités × 3 leçons (a = comprendre, b = grammaire, c = oral) + un examen de 15 QCM inédits.
# Vérifications : comptes, ids, options, examen inédit, mots sans doublon (ni avec data/langs.js et data/content.js),
# pas de tiret long, texte japonais propre (kana au niveau 1-2, kanji ensuite), romaji Hepburn cohérent avec les kana.
# Usage : python3 tools/cursus_jp.py
# (Si le module pykakasi est installé, les phrases avec kanji sont aussi comparées à leur romaji : simples avertissements.)
import json, os, re, sys, itertools

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GRADES = []
cur = None

def grade(n, name, verb, kanji, color, intro):
    global cur
    cur = dict(n=n, key=f"vjp{n}", name=name, verb=verb, kanji=kanji, color=color, levels=[], intro=intro, lessons=[], exam=[], drill=[])
    GRADES.append(cur)

def U(title):
    cur["levels"].append(title)

def W(s):
    out = []
    for part in s.split(";"):
        part = part.strip()
        if not part:
            continue
        w, r, f = [x.strip() for x in part.split("|")]
        out.append(dict(w=w, r=r, f=f, t=cur["levels"][-1]))
    return out

def _quiz(kind, title, base, ex, exr, q, options, explain, words):
    cur["lessons"].append(dict(kind=kind, lv=len(cur["levels"]), title=title, quiz=True, base=base, ex=ex, exr=exr, q=q,
                               options=options, answer=0, explain=explain, words=W(words)))

def a(*x): _quiz("a", *x)
def b(*x): _quiz("b", *x)

def c(title, base, fr, target, r, explain, words, alts=()):
    cur["lessons"].append(dict(kind="c", lv=len(cur["levels"]), title=title, speak=True, base=base, fr=fr, target=target,
                               alts=list(alts), r=r, explain=explain, words=W(words)))

def X(ex, exr, q, options):
    cur["exam"].append(dict(ex=ex, exr=exr, q=q, options=options, answer=0))

# Entraînement d'examen (revue du 2026-12-20 : niveau 1 à 28/30 et aucun entraînement inédit, seules les leçons tournaient).
def Dr(ex, exr, q, options, explain):
    cur["drill"].append(dict(ex=ex, exr=exr, q=q, options=options, answer=0, explain=explain))

# =====================================================================================
# NIVEAU 1 : hiragana et survie
# =====================================================================================
grade(1, "Premiers pas", "Lire les hiragana, saluer et survivre", "始", "--jp",
      "Tu lis les hiragana et tu te débrouilles avec les phrases de survie : saluer, te présenter, commander, demander ton chemin et l'heure. À la fin : l'examen de passage, 15 questions inédites, 12 bonnes réponses pour ouvrir le niveau 2.")

U("Saluer")
a("Bonne nuit", "Le japonais a trois écritures. Tu commences par les hiragana : un signe = une syllabe. お・や・す・み = o・ya・su・mi.",
  "おやすみなさい", "oyasuminasai", "Quand dis-tu おやすみなさい ?",
  ["Le soir, avant d'aller dormir", "Le matin, en arrivant", "En entrant dans un magasin"],
  "おやすみなさい = bonne nuit (poli). Entre proches, おやすみ suffit.",
  "おやすみなさい|oyasuminasai|bonne nuit (poli); ありがとうございます|arigatō gozaimasu|merci beaucoup (poli); じゃあ、またね|jā, mata ne|allez, à plus (entre amis); おやすみ|oyasumi|bonne nuit (entre proches)")
b("Poli ou familier", "Ajouter ございます rend une formule plus polie. Au travail, au dojo ou avec un inconnu, prends la version longue.",
  "___ ございます。", "___ gozaimasu.", "Le matin, au dojo, tu salues le sensei poliment. Que mets-tu dans le trou ?",
  ["おはよう", "こんにちは", "こんばんは"],
  "おはようございます = bonjour du matin, version polie. こんにちは et こんばんは n'ont pas de version en ございます.",
  "いってきます|ittekimasu|j'y vais (en quittant la maison); いってらっしゃい|itterasshai|vas-y, à tout à l'heure (à celui qui part); ただいま|tadaima|me voilà, je suis rentré; おかえりなさい|okaerinasai|bon retour (à celui qui rentre)")
c("Retrouver quelqu'un", "Quand tu revois quelqu'un après des semaines, on ne dit pas juste bonjour : on dit que ça fait longtemps.",
  "Ça fait longtemps !", "お久しぶりです", "ohisashiburi desu",
  "お久しぶりです (おひさしぶりです) = ça fait longtemps, version polie. Entre amis : ひさしぶり !",
  "おひさしぶりです|ohisashiburi desu|ça fait longtemps (poli); おかげさまで|okagesama de|ça va bien, merci (grâce à toi); では、また|dewa, mata|alors, à bientôt; また|mata|encore, de nouveau; おげんきで|ogenki de|porte-toi bien (en se quittant)",
  alts=["おひさしぶりです", "久しぶりです"])

U("Se présenter")
a("Enchanté", "Première rencontre : はじめまして, puis ton nom + です, et tu finis par よろしくおねがいします.",
  "はじめまして。ジョアンです。", "Hajimemashite. Joan desu.", "Que dit cette personne ?",
  ["Enchanté, je suis João.", "Au revoir, João.", "João, tu vas bien ?"],
  "はじめまして = enchanté (litt. « c'est la première fois »). です = c'est, je suis. Ton prénom s'écrit en katakana, l'écriture des noms étrangers : tu la verras au niveau 2.",
  "はじめまして|hajimemashite|enchanté; よろしくおねがいします|yoroshiku onegaishimasu|ravi de te connaître (je compte sur toi); わたし|watashi|je, moi; なまえ|namae|nom, prénom; です|desu|c'est, je suis (poli)")
b("A は B です", "は marque le thème, « quant à moi ». Quand c'est une particule, は se lit wa. A は B です = A, c'est B.",
  "わたし ___ ジョアンです。", "Watashi ___ Joan desu.", "« Je suis João. » Quelle particule va dans le trou ?",
  ["は", "を", "に"],
  "わたしはジョアンです. Le は particule se lit wa, pas ha. Souvent on omet même わたしは : ジョアンです suffit.",
  "あなた|anata|tu, vous (on préfère le nom de la personne); さん|san|M., Mme (après le nom d'un autre); かいしゃいん|kaishain|employé de bureau; がくせい|gakusei|étudiant; なんさい|nansai|quel âge ?")
c("Te présenter", "On ne met jamais さん après son propre nom. Juste le nom, puis です.",
  "Enchanté, je suis João.", "はじめましてジョアンです", "hajimemashite Joan desu",
  "はじめまして、ジョアンです。Puis une petite inclinaison de la tête.",
  "どうぞよろしく|dōzo yoroshiku|ravi de te connaître (plus court); こちらこそ|kochira koso|moi de même; おなまえは|onamae wa|ton nom ? (comment tu t'appelles ?); ええ|ee|oui (plus doux que はい); どうも|dōmo|merci (court), salut")

U("Oui, non, politesse")
a("Ça va, pas de souci", "Certaines formules servent partout. だいじょうぶです en est la reine.",
  "だいじょうぶです。", "Daijōbu desu.", "Que veut dire だいじょうぶです ?",
  ["Ça va, pas de problème.", "C'est délicieux.", "Je ne sais pas."],
  "だいじょうぶです : « ça va », « non merci, pas besoin », « je n'ai rien ». Le contexte décide.",
  "だいじょうぶです|daijōbu desu|ça va, pas de souci; そうです|sō desu|c'est ça, oui; ちがいます|chigaimasu|non, ce n'est pas ça; ごめんなさい|gomennasai|pardon, désolé; しつれいします|shitsurei shimasu|excusez-moi (en entrant ou en partant)")
b("Poser une question avec か", "Ajoute か à la fin d'une phrase en です : elle devient une question. L'ordre des mots ne change pas.",
  "かいしゃいんです ___。", "Kaishain desu ___.", "Comment demander « Tu es employé de bureau ? » ?",
  ["か", "ね", "よ"],
  "です + か = question, comme une intonation montante. ね cherche l'accord (« hein ? ») et よ affirme (« je te le dis »).",
  "か|ka|(fin de phrase) marque la question; ね|ne|hein ? n'est-ce pas ?; よ|yo|je te le dis (affirme); なに|nani|quoi ?; ほんとう|hontō|vrai, vraiment")
c("Faire répéter", "Ta phrase de secours numéro 1 : faire répéter, poliment.",
  "Pardon, encore une fois s'il vous plaît.", "すみませんもう一度お願いします", "sumimasen mō ichido onegaishimasu",
  "もういちど = encore une fois. おねがいします = s'il vous plaît (pour demander un service).",
  "もういちど|mō ichido|encore une fois; ゆっくり|yukkuri|lentement; ちょっと|chotto|un peu, un instant; ちょっとまってください|chotto matte kudasai|attends un instant, s'il te plaît",
  alts=["すみませんもういちどおねがいします", "すみませんもう一度おねがいします"])

U("Les nombres")
a("De six à neuf", "Tu connais déjà いち, に, さん, よん, ご et じゅう. Il manque ろく, なな, はち, きゅう.",
  "ろく、なな、はち", "roku, nana, hachi", "Quels nombres entends-tu ?",
  ["6, 7, 8", "3, 4, 5", "7, 8, 9"],
  "ろく 6, なな 7 (aussi しち), はち 8. Le 9 se dit きゅう (ou く).",
  "ろく|roku|six; なな|nana|sept; はち|hachi|huit; きゅう|kyū|neuf; しち|shichi|sept (autre lecture)")
b("Construire les grands nombres", "Les nombres s'empilent comme des blocs : にじゅう = 2 × 10 = 20, にじゅうご = 25. ひゃく = 100, せん = 1000.",
  "さんじゅうよん", "sanjūyon", "Quel nombre est-ce ?",
  ["34", "43", "304"],
  "さん (3) じゅう (10) よん (4) = 3 × 10 + 4 = 34. Logique, comme un calcul.",
  "ひゃく|hyaku|cent; せん|sen|mille; にじゅう|nijū|vingt; いくつ|ikutsu|combien (d'objets) ?; はんぶん|hanbun|la moitié")
c("Commander deux choses", "Pour compter des objets, on utilise une autre série : ひとつ, ふたつ, みっつ, よっつ, いつつ.",
  "Deux, s'il vous plaît.", "二つお願いします", "futatsu onegaishimasu",
  "ふたつ = deux (objets). Pratique au comptoir : tu montres du doigt et tu dis le nombre.",
  "ひとつ|hitotsu|un (objet); ふたつ|futatsu|deux (objets); みっつ|mittsu|trois (objets); よっつ|yottsu|quatre (objets); いつつ|itsutsu|cinq (objets)",
  alts=["ふたつおねがいします", "2つお願いします", "ふたつお願いします"])

U("Au restaurant")
a("C'est délicieux", "これ = ceci (près de moi), それ = cela (près de toi), あれ = ça, là-bas (loin des deux).",
  "これ、おいしいです！", "Kore, oishii desu!", "Que dit João ?",
  ["C'est délicieux !", "C'est cher !", "C'est chaud !"],
  "おいしい = bon, délicieux. Le compliment le plus utile du voyage.",
  "おいしい|oishii|bon, délicieux; これ|kore|ceci (près de moi); それ|sore|cela (près de toi); あれ|are|ça, là-bas; おかいけい|okaikei|l'addition")
b("を ください", "Pour commander : la chose + を + ください. を se lit o et marque l'objet.",
  "これ ___ ください。", "Kore ___ kudasai.", "« Je prends ceci, s'il vous plaît. » Quelle particule ?",
  ["を", "は", "の"],
  "これをください. を (lu o) désigne ce que tu veux. Au resto, tu peux aussi dire これをおねがいします.",
  "ください|kudasai|donnez-moi, s'il vous plaît; を|o|(particule) marque l'objet; おすすめ|osusume|ce que vous recommandez; みせ|mise|magasin, restaurant; おはし|ohashi|baguettes")
c("Demander l'addition", "Au Japon, on ne laisse pas de pourboire. On demande l'addition, puis on paie souvent à la caisse.",
  "L'addition, s'il vous plaît.", "お会計お願いします", "okaikei onegaishimasu",
  "おかいけい = l'addition. Tu peux aussi croiser les index en X : tout le monde comprend.",
  "すし|sushi|sushi; うどん|udon|nouilles épaisses de blé; そば|soba|nouilles de sarrasin; てんぷら|tenpura|beignets japonais; やきとり|yakitori|brochettes de poulet grillé",
  alts=["おかいけいおねがいします", "お会計おねがいします"])

U("Au dojo")
a("Les consignes du sensei", "Au dojo, les consignes finissent souvent par ください : « fais ceci, s'il te plaît ».",
  "みてください。", "Mite kudasai.", "Que te demande le sensei ?",
  ["Regarde, s'il te plaît.", "Assieds-toi, s'il te plaît.", "Attends, s'il te plaît."],
  "みて vient de みます (voir). La forme en て + ください = demande polie. La règle arrive au niveau 3.",
  "みてください|mite kudasai|regarde, s'il te plaît; すわってください|suwatte kudasai|assieds-toi, s'il te plaît; たってください|tatte kudasai|lève-toi, s'il te plaît; はやい|hayai|rapide, tôt; おそい|osoi|lent, tard")
b("Le の de possession", "の relie deux noms : A の B = le B de A. L'ordre est l'inverse du français : le possesseur d'abord.",
  "せんせい ___ わざです。", "Sensei ___ waza desu.", "« C'est la technique du sensei. » Quelle particule ?",
  ["の", "は", "を"],
  "せんせいのわざ = la technique du sensei. わたしの = mon, à moi.",
  "わざ|waza|technique; どうぎ|dōgi|tenue d'entraînement; あいて|aite|partenaire; うけみ|ukemi|chute (brise-chute); はかま|hakama|hakama (large pantalon plissé)")
c("Arriver en retard", "On s'excuse avant même de saluer. Une phrase toute faite à garder en poche.",
  "Désolé d'être en retard.", "遅れてすみません", "okurete sumimasen",
  "おくれて = en étant en retard, すみません = pardon. Puis tu t'inclines et tu attends le signe du sensei.",
  "おくれてすみません|okurete sumimasen|désolé d'être en retard; もくそう|mokusō|méditation (yeux fermés); わかりました|wakarimashita|compris, d'accord; まえ|mae|devant, avant; ひざ|hiza|genou",
  alts=["おくれてすみません"])

U("Trouver son chemin")
a("Ici, là, là-bas", "ここ = ici (près de moi), そこ = là (près de toi), あそこ = là-bas (loin des deux). Même logique que これ, それ, あれ.",
  "トイレは あそこです。", "Toire wa asoko desu.", "Où sont les toilettes ?",
  ["Là-bas, loin de nous deux", "Ici, près de moi", "Là, près de toi"],
  "あそこ = là-bas. Et どこ = où ? : トイレはどこですか.",
  "ここ|koko|ici; そこ|soko|là (près de toi); あそこ|asoko|là-bas; どこ|doko|où ?; こちら|kochira|par ici (poli), ce côté-ci")
b("Les mots questions", "どこ = où, なに = quoi, だれ = qui. La phrase garde son ordre : sujet は + mot question + ですか.",
  "えきは ___ ですか。", "Eki wa ___ desu ka.", "« Où est la gare ? » Que mets-tu ?",
  ["どこ", "なに", "だれ"],
  "えきはどこですか = où est la gare ? Pas d'inversion comme en français.",
  "だれ|dare|qui ?; みぎ|migi|droite; ひだり|hidari|gauche; まっすぐ|massugu|tout droit")
c("Demander la gare", "すみません sert à attirer l'attention avant de poser ta question.",
  "Excusez-moi, où est la gare ?", "すみません駅はどこですか", "sumimasen eki wa doko desu ka",
  "えき = gare. Si tu ne comprends pas la réponse, montre ton plan : ちず.",
  "ちかい|chikai|proche; とおい|tōi|loin; ちず|chizu|carte, plan; こうばん|kōban|poste de police de quartier; でぐち|deguchi|sortie; いりぐち|iriguchi|entrée",
  alts=["すみませんえきはどこですか", "すみません駅はどこ"])

U("L'heure")
a("Quelle heure est-il ?", "なん = quoi (devant certains mots), じ = heure. なんじ = quelle heure.",
  "いま、なんじですか。", "Ima, nanji desu ka.", "Que demande-t-on ?",
  ["Quelle heure est-il ?", "Combien ça coûte ?", "Où est-ce ?"],
  "いま = maintenant. いまなんじですか = quelle heure est-il maintenant ?",
  "いま|ima|maintenant; なんじ|nanji|quelle heure ?; じ|ji|heure (après un nombre); はん|han|et demie; ふん|fun|minute (ex. ごふん)")
b("Les heures pièges", "Trois heures ne suivent pas les nombres : 4 h = よじ, 7 h = しちじ, 9 h = くじ.",
  "いま、___ です。", "Ima, ___ desu.", "Il est 9 h. Que mets-tu ?",
  ["くじ", "きゅうじ", "よじ"],
  "9 h se dit くじ, jamais きゅうじ. よじ = 4 h, しちじ = 7 h.",
  "くじ|kuji|neuf heures; よじ|yoji|quatre heures; しちじ|shichiji|sept heures; ごぜん|gozen|le matin (a.m.); ごご|gogo|l'après-midi (p.m.)")
c("Dire l'heure", "はん après l'heure = et demie.",
  "Il est trois heures et demie.", "三時半です", "sanji han desu",
  "さんじはんです. Pour « vers 15 h 30 » : さんじはんごろ.",
  "ちょうど|chōdo|pile, exactement; ごろ|goro|vers (une heure); あさ|asa|matin; よる|yoru|soir, nuit; ひる|hiru|midi, journée",
  alts=["さんじはんです", "3時半です", "3時30分です"])

U("Les jours")
a("Tous les jours", "Les mots de temps se placent en début de phrase, sans particule.",
  "まいにち けいこです。", "Mainichi keiko desu.", "Que veut dire cette phrase ?",
  ["Il y a entraînement tous les jours.", "Il n'y a pas d'entraînement aujourd'hui.", "L'entraînement est demain."],
  "まいにち = tous les jours. けいこ = l'entraînement (稽古).",
  "まいにち|mainichi|tous les jours; きのう|kinō|hier; あさって|asatte|après-demain; おととい|ototoi|avant-hier; こんばん|konban|ce soir")
b("も = aussi", "も remplace は pour dire « aussi ». On ne dit jamais はも.",
  "あした ___ けいこです。", "Ashita ___ keiko desu.", "« Demain aussi, il y a entraînement. » Quelle particule ?",
  ["も", "は", "の"],
  "あしたもけいこです. わたしも = moi aussi.",
  "も|mo|aussi (particule); やすみ|yasumi|congé, jour de repos; しゅうまつ|shūmatsu|week-end; らいしゅう|raishū|la semaine prochaine; こんしゅう|konshū|cette semaine")
c("Jour de congé", "Phrase en は : le thème (demain), puis ce qu'on en dit.",
  "Demain, c'est un jour de congé.", "明日は休みです", "ashita wa yasumi desu",
  "あしたはやすみです. Pratique pour refuser une réunion ou annoncer un week-end au dojo.",
  "ひま|hima|libre, disponible; いそがしい|isogashii|occupé; あとで|ato de|plus tard; いつ|itsu|quand ?",
  alts=["あしたはやすみです", "明日はやすみです"])

U("Survie et urgences")
a("À l'aide !", "Quelques mots qui peuvent tout changer en voyage.",
  "たすけて！", "Tasukete!", "Que crie cette personne ?",
  ["À l'aide !", "Attention !", "Arrête !"],
  "たすけて = aide-moi. あぶない = attention, danger. いたい = j'ai mal.",
  "たすけて|tasukete|à l'aide !; あぶない|abunai|attention, dangereux; いたい|itai|j'ai mal, ça fait mal; びょういん|byōin|hôpital; くすり|kusuri|médicament")
b("Dire « ce n'est pas »", "La négation de です : じゃありません (oral) ou ではありません (plus soigné).",
  "わたしは がくせい ___。", "Watashi wa gakusei ___.", "« Je ne suis pas étudiant. » Que mets-tu ?",
  ["じゃありません", "です", "ですか"],
  "がくせいじゃありません = je ne suis pas étudiant. Tu entendras aussi じゃないです, plus relâché.",
  "じゃありません|ja arimasen|ce n'est pas (négation de です); ではありません|dewa arimasen|ce n'est pas (soigné); えいご|eigo|l'anglais (langue); ひと|hito|personne, quelqu'un; おとこのひと|otoko no hito|homme; おんなのひと|onna no hito|femme")
c("Parlez-vous anglais ?", "Phrase toute faite : はなせます = pouvoir parler. Tu la comprendras en détail plus tard.",
  "Vous parlez anglais ?", "英語を話せますか", "eigo o hanasemasu ka",
  "えいごをはなせますか. Réponse fréquente : すこし (un peu) avec un sourire gêné.",
  "はなせますか|hanasemasu ka|tu sais parler ... ?; すこし|sukoshi|un peu; ぜんぜん|zenzen|pas du tout (avec une négation); たいしかん|taishikan|ambassade; つうやく|tsūyaku|interprète",
  alts=["えいごをはなせますか", "英語話せますか", "英語をはなせますか"])

X("おはようございます。", "Ohayō gozaimasu.", "À quel moment entends-tu cette phrase ?", ["Le matin", "Le soir", "En partant dormir"])
X("ただいま！", "Tadaima!", "Qui dit ただいま ?", ["Celui qui rentre à la maison", "Celui qui part au travail", "Celui qui commande au resto"])
X("わたしは かいしゃいんです。", "Watashi wa kaishain desu.", "Que veut dire cette phrase ?", ["Je suis employé de bureau.", "Je suis étudiant.", "Je ne suis pas employé."])
X("がくせいですか。", "Gakusei desu ka.", "Que demande-t-on ?", ["Tu es étudiant ?", "Je suis étudiant.", "Où sont les étudiants ?"])
X("はちじゅうろく", "hachijūroku", "Quel nombre est-ce ?", ["86", "68", "806"])
X("みっつ ください。", "Mittsu kudasai.", "Combien d'objets demande-t-on ?", ["Trois", "Deux", "Six"])
X("それ ___ ください。", "Sore ___ kudasai.", "« Je prends ça (près de toi). » Quelle particule ?", ["を", "も", "の"])
X("あいての どうぎです。", "Aite no dōgi desu.", "Que veut dire cette phrase ?", ["C'est la tenue du partenaire.", "Le partenaire est en tenue.", "C'est ma tenue."])
X("トイレは ___ ですか。", "Toire wa ___ desu ka.", "« Où sont les toilettes ? » Que mets-tu ?", ["どこ", "だれ", "いつ"])
X("みぎです。まっすぐじゃありません。", "Migi desu. Massugu ja arimasen.", "Où faut-il aller ?", ["À droite", "Tout droit", "À gauche"])
X("いま、よじはんです。", "Ima, yoji han desu.", "Quelle heure est-il ?", ["4 h 30", "4 h", "9 h 30"])
X("わたしも ひまです。", "Watashi mo hima desu.", "Que veut dire cette phrase ?", ["Moi aussi, je suis libre.", "Moi, je suis occupé.", "Je ne suis pas libre."])
X("A：コーヒーですか。B：いいえ、おちゃです。", "A: Kōhī desu ka. B: Iie, ocha desu.", "Que boit B ?", ["Du thé", "Du café", "De l'eau"])
X("あさって、やすみです。", "Asatte, yasumi desu.", "Quand est le congé ?", ["Après-demain", "Avant-hier", "Ce soir"])
X("いたい！びょういんは どこですか。", "Itai! Byōin wa doko desu ka.", "Que cherche cette personne ?", ["L'hôpital, elle a mal", "Le médicament le moins cher", "Le poste de police"])

Dr("いってきます！", "Ittekimasu!", "Quand dit-on いってきます ?", ["En quittant la maison", "En rentrant à la maison", "En s'asseyant à table"],
   "いってきます = j'y vais (et je reviens). Celui qui reste répond いってらっしゃい. En rentrant, on dit ただいま.")
Dr("おかえりなさい。", "Okaerinasai.", "À qui dit-on おかえりなさい ?", ["À quelqu'un qui rentre", "À quelqu'un qui part", "À un inconnu dans la rue"],
   "おかえりなさい = bon retour. C'est la réponse à ただいま (me voilà).")
Dr("いま、しちじ ちょうどです。", "Ima, shichiji chōdo desu.", "Quelle heure est-il ?", ["7 h pile", "4 h pile", "7 h 30"],
   "しちじ = 7 h (heure piège, pas なな). ちょうど = pile. 4 h se dit よじ, et 7 h 30 serait しちじはん.")
Dr("くじはん ごろです。", "Kujihan goro desu.", "C'est quand ?", ["Vers 9 h 30", "Vers 4 h 30", "À 9 h pile"],
   "くじ = 9 h (pas きゅうじ), はん = et demie, ごろ = vers. Pile se dirait ちょうど.")
Dr("よんじゅうなな", "yonjūnana", "Quel nombre est-ce ?", ["47", "74", "407"],
   "よんじゅう = 4 × 10 = 40, puis なな = 7 : 47. Pour 74, l'ordre serait ななじゅうよん.")
Dr("うどんを よっつ ください。", "Udon o yottsu kudasai.", "Que commande-t-on ?", ["Quatre bols d'udon", "Huit bols d'udon", "Quatre bols de soba"],
   "よっつ = quatre objets (compteur ひとつ, ふたつ, みっつ, よっつ). うどん = nouilles épaisses de blé, そば = sarrasin.")
Dr("あれは だれの はかまですか。", "Are wa dare no hakama desu ka.", "Que demande-t-on ?", ["À qui est ce hakama, là-bas ?", "Où est mon hakama ?", "C'est ton hakama ?"],
   "あれ = ça, là-bas. だれの = de qui. A の B = le B de A, donc だれの はかま = le hakama de qui.")
Dr("らいしゅう ___ いそがしいです。", "Raishū ___ isogashii desu.", "« La semaine prochaine aussi, je suis occupé. » Quelle particule ?", ["も", "を", "の"],
   "も = aussi, il prend la place de は. を marque l'objet d'une action, の relie deux noms.")
Dr("わたしは がくせいじゃありません。", "Watashi wa gakusei ja arimasen.", "Que veut dire cette phrase ?", ["Je ne suis pas étudiant.", "Je suis étudiant.", "Tu es étudiant ?"],
   "じゃありません = négation de です. Une question finirait par ですか.")
Dr("でぐちは あそこです。", "Deguchi wa asoko desu.", "Où est la sortie ?", ["Là-bas, loin de nous deux", "Ici, près de moi", "Là, près de toi"],
   "あそこ = là-bas, loin des deux. ここ = ici (près de moi), そこ = là (près de toi). でぐち = sortie, いりぐち = entrée.")
Dr("すわってください。もくそう。", "Suwatte kudasai. Mokusō.", "Que demande le sensei ?", ["De s'asseoir pour méditer", "De se lever pour saluer", "De regarder la technique"],
   "すわってください = assieds-toi. もくそう = méditation, yeux fermés. Se lever serait たってください, regarder みてください.")
Dr("ゆっくり おねがいします。もういちど。", "Yukkuri onegaishimasu. Mō ichido.", "Que demande cette personne ?", ["De répéter plus lentement", "De parler plus vite", "D'attendre un instant"],
   "ゆっくり = lentement, もういちど = encore une fois. Attendre un instant serait ちょっとまってください.")
Dr("A：はじめまして。B：こちらこそ。", "A: Hajimemashite. B: Kochira koso.", "Que répond B ?", ["Moi de même", "Ça fait longtemps", "Porte-toi bien"],
   "こちらこそ = moi de même, c'est moi qui suis ravi. Ça fait longtemps = おひさしぶりです, porte-toi bien = おげんきで.")
Dr("ちがいます。みぎじゃありません、ひだりです。", "Chigaimasu. Migi ja arimasen, hidari desu.", "Où faut-il aller ?", ["À gauche", "À droite", "Tout droit"],
   "ちがいます = non, ce n'est pas ça. みぎじゃありません = pas à droite. ひだり = gauche, まっすぐ = tout droit.")
Dr("これ、おいしいですね。", "Kore, oishii desu ne.", "Que dit-on ?", ["C'est bon, hein ?", "C'est quoi, ça ?", "C'est loin, hein ?"],
   "おいしい = bon, délicieux. ね en fin de phrase = hein ? C'est quoi se dirait なんですか, loin = とおい.")

# =====================================================================================
# NIVEAU 2 : katakana, verbes en -masu, adjectifs (début N5). Toujours sans kanji à l'écrit.
# =====================================================================================
grade(2, "Survie", "Lire les katakana et se débrouiller en voyage", "旅", "--accent",
      "Tu lis les katakana, tu conjugues les verbes en -masu (présent, négatif, passé) et tu décris avec les adjectifs. Tu commandes, tu prends le train, tu invites un collègue. Examen : 15 questions inédites, 12 pour passer.")

U("Pays et langues")
a("Les katakana", "Les katakana écrivent les mots étrangers et les noms. Mêmes sons que les hiragana, traits plus anguleux. ー allonge la voyelle.",
  "ベルギー", "Berugī", "Quel pays est-ce ?",
  ["La Belgique", "La Bulgarie", "La Bolivie"],
  "ベ・ル・ギ・ー = be・ru・gī. Le japonais n'a ni l ni consonnes collées : il remplace le l par r et ajoute des voyelles.",
  "ベルギー|Berugī|Belgique; ブリュッセル|Buryusseru|Bruxelles; フランス|Furansu|France; オランダ|Oranda|Pays-Bas; ヨーロッパ|Yōroppa|Europe")
b("Nationalité et langue", "Pays + じん = la personne (nationalité). Pays + ご = la langue.",
  "わたしは ベルギー ___ です。", "Watashi wa Berugī ___ desu.", "« Je suis belge. » Que mets-tu ?",
  ["じん", "ご", "の"],
  "ベルギーじん = un ou une Belge. フランスご = le français (langue). En kanji : 人 et 語, au niveau 3.",
  "〜じん|jin|(après un pays) personne de ce pays; 〜ご|go|(après un pays) langue de ce pays; フランスご|Furansugo|le français (langue); にほんじん|nihonjin|Japonais (personne)")
c("Dire d'où tu viens", "Au Japon, on te demandera souvent d'où tu viens : おくには どちらですか.",
  "Je suis belge.", "ベルギー人です", "Berugījin desu",
  "ベルギーじんです. Si on te parle en anglais, tu peux répondre en japonais : effet garanti.",
  "ドイツ|Doitsu|Allemagne; イギリス|Igirisu|Royaume-Uni; アメリカ|Amerika|États-Unis; ポルトガル|Porutogaru|Portugal; スペイン|Supein|Espagne",
  alts=["ベルギーじんです"])

U("Boissons et café")
a("Chaud ou glacé", "Beaucoup de mots de café viennent de l'anglais : ホット (hot), アイス (ice).",
  "ホットコーヒーと アイスティー", "Hotto kōhī to aisu tī", "Qu'est-ce qui est commandé ?",
  ["Un café chaud et un thé glacé", "Un café glacé et un thé chaud", "Deux cafés chauds"],
  "と relie deux noms : « et ». ホットコーヒーとアイスティー = un café chaud et un thé glacé.",
  "コーヒー|kōhī|café; ホット|hotto|chaud (boisson); アイス|aisu|glacé, glace; と|to|et (entre deux noms); ジュース|jūsu|jus; こうちゃ|kōcha|thé noir")
b("Choisir : に します", "Pour annoncer ton choix : X に します = je prends X (je me décide pour X).",
  "わたしは ビール ___ します。", "Watashi wa bīru ___ shimasu.", "« Moi, je prends une bière. » Quelle particule ?",
  ["に", "を", "と"],
  "ビールにします = je prends une bière. Au resto, chacun annonce son choix comme ça.",
  "ビール|bīru|bière; ワイン|wain|vin; ミルク|miruku|lait; 〜にします|ni shimasu|je prends ..., je choisis ...; さとう|satō|sucre")
c("Commander un café glacé", "Commande = la chose + を + おねがいします.",
  "Un café glacé, s'il vous plaît.", "アイスコーヒーをお願いします", "aisu kōhī o onegaishimasu",
  "アイスコーヒーをおねがいします. On te demandera peut-être : サイズは ? (quelle taille ?)",
  "カフェ|kafe|café (lieu); メニュー|menyū|menu, carte; テイクアウト|teikuauto|à emporter; ストロー|sutorō|paille; ケーキ|kēki|gâteau",
  alts=["アイスコーヒーをおねがいします", "アイスコーヒーお願いします"])

U("En ville")
a("À côté de l'hôtel", "A の となり = à côté de A. A の まえ = devant A.",
  "コンビニは ホテルの となりです。", "Konbini wa hoteru no tonari desu.", "Où est la supérette ?",
  ["À côté de l'hôtel", "Devant l'hôtel", "Loin de l'hôtel"],
  "となり = à côté. La コンビニ, ouverte 24 h sur 24, sera ta meilleure amie au Japon.",
  "コンビニ|konbini|supérette 24 h sur 24; ホテル|hoteru|hôtel; となり|tonari|à côté, voisin; デパート|depāto|grand magasin; レストラン|resutoran|restaurant")
b("Il y a : あります", "Pour dire qu'une chose se trouve quelque part : lieu に + chose が + あります.",
  "えきの まえに コンビニ ___ あります。", "Eki no mae ni konbini ___ arimasu.", "« Il y a une supérette devant la gare. » Quelle particule ?",
  ["が", "を", "の"],
  "が marque ce qui existe, に marque le lieu. あります = pour les choses ; pour les êtres vivants, on dit います.",
  "あります|arimasu|il y a (choses, lieux); います|imasu|il y a (personnes, animaux); が|ga|(particule) marque le sujet; ぎんこう|ginkō|banque; ゆうびんきょく|yūbinkyoku|bureau de poste; くうこう|kūkō|aéroport")
c("Chercher une supérette", "この + nom = ce ... -ci. このちかく = les environs d'ici.",
  "Il y a une supérette près d'ici ?", "この近くにコンビニはありますか", "kono chikaku ni konbini wa arimasu ka",
  "このちかくに = près d'ici. Dans une question « est-ce qu'il y a ... ? », は remplace souvent が.",
  "この|kono|ce ... -ci (devant un nom); ちかく|chikaku|les environs, près de; タクシー|takushī|taxi; バス|basu|bus; バスてい|basutei|arrêt de bus",
  alts=["このちかくにコンビニはありますか", "この近くにコンビニありますか"])

U("Prendre le train")
a("Prochain arrêt", "Dans le train, l'annonce つぎは〜 donne le prochain arrêt. Souvent aussi en anglais, mais pas toujours.",
  "つぎは しぶやです。", "Tsugi wa Shibuya desu.", "Qu'annonce le train ?",
  ["Le prochain arrêt est Shibuya.", "Le train ne s'arrête pas à Shibuya.", "Shibuya est le terminus."],
  "つぎ = le suivant. つぎは しぶや = prochain arrêt : Shibuya.",
  "つぎ|tsugi|suivant, prochain; きっぷ|kippu|billet; ホーム|hōmu|quai; のりば|noriba|point d'embarquement (quai, arrêt); ちかてつ|chikatetsu|métro")
b("Aller quelque part en train", "Destination + へ (lu e) ou に, puis いきます. Moyen de transport + で.",
  "でんしゃ ___ きょうとへ いきます。", "Densha ___ Kyōto e ikimasu.", "« Je vais à Kyoto en train. » Quelle particule ?",
  ["で", "に", "を"],
  "で = au moyen de : でんしゃで = en train, バスで = en bus. へ (lu e) marque la direction.",
  "いきます|ikimasu|aller; で|de|(particule) au moyen de, à (lieu d'une action); へ|e|(particule) vers, en direction de; しんかんせん|shinkansen|train à grande vitesse japonais; あるいて|aruite|à pied")
c("Vérifier la destination", "Avant de monter, une question sûre : この でんしゃは 〜に いきますか.",
  "Ce train va à Kyoto ?", "この電車は京都に行きますか", "kono densha wa Kyōto ni ikimasu ka",
  "このでんしゃはきょうとにいきますか. Si on te répond いいえ, demande : なんばんせんですか (quel quai ?).",
  "きょうと|Kyōto|Kyoto; おおさか|Ōsaka|Osaka; とうきょう|Tōkyō|Tokyo; ばんせん|bansen|voie, quai numéro ... (ex. さんばんせん)",
  alts=["このでんしゃはきょうとにいきますか", "この電車は京都へ行きますか"])

U("Les verbes en -masu")
a("Boire et manger", "Le verbe se met toujours à la FIN de la phrase. -ます = forme polie, présent ou futur.",
  "まいあさ コーヒーを のみます。", "Maiasa kōhī o nomimasu.", "Que fait cette personne chaque matin ?",
  ["Elle boit du café.", "Elle achète du café.", "Elle ne boit pas de café."],
  "のみます = boire. まいあさ = chaque matin. Ordre : quand, quoi を, verbe.",
  "のみます|nomimasu|boire; たべます|tabemasu|manger; みます|mimasu|regarder, voir; ききます|kikimasu|écouter, demander; まいあさ|maiasa|chaque matin")
b("Le négatif : -masen", "Pour nier un verbe : -ます devient -ません. のみます → のみません.",
  "わたしは おさけを ___。", "Watashi wa osake o ___.", "« Je ne bois pas d'alcool. » Que mets-tu ?",
  ["のみません", "のみます", "のみませんか"],
  "-ません = négation polie. -ませんか serait une invitation (« tu ne boirais pas ? ») : on la voit en unité 10.",
  "おさけ|osake|alcool, saké; かえります|kaerimasu|rentrer (chez soi); きます|kimasu|venir; ねます|nemasu|dormir, se coucher; おきます|okimasu|se lever")
c("Dire à quelle heure tu rentres", "Heure précise + に : ろくじに = à 6 h. Pas de に avec まいにち ou あした.",
  "Je rentre à la maison à six heures.", "六時に家に帰ります", "rokuji ni ie ni kaerimasu",
  "ろくじに いえに かえります. Deux に : l'heure, puis la destination.",
  "いえ|ie|maison; うち|uchi|chez moi, la maison (familier); かいしゃ|kaisha|entreprise, bureau; まいばん|maiban|chaque soir",
  alts=["ろくじにいえにかえります", "6時に家に帰ります", "6時にうちに帰ります", "ろくじにうちにかえります"])

U("Manga et impression 3D")
a("Mes passe-temps", "しゅみ = passe-temps. Question classique pour lancer la conversation : しゅみは なんですか.",
  "しゅみは まんがと アニメです。", "Shumi wa manga to anime desu.", "De quoi parle-t-on ?",
  ["De ses passe-temps : manga et anime", "De son travail dans le manga", "D'un magasin de manga"],
  "しゅみは〜です = mes passe-temps, c'est ... Le mot まんが s'écrit aussi マンガ ou 漫画.",
  "しゅみ|shumi|passe-temps, hobby; まんが|manga|manga, BD; アニメ|anime|dessin animé japonais; ゲーム|gēmu|jeu vidéo; ほん|hon|livre")
b("Fabriquer avec : で et を", "で = avec (l'outil), を = ce que tu fabriques. Ordre : outil で + objet を + verbe.",
  "スリーディープリンターで フィギュア ___ つくります。", "Surīdī purintā de figyua ___ tsukurimasu.", "« Je fabrique des figurines avec l'imprimante 3D. » Quelle particule ?",
  ["を", "で", "が"],
  "フィギュアを つくります. Tu entendras aussi スリーディー écrit 3D : on le lit pareil.",
  "つくります|tsukurimasu|fabriquer, faire; プリンター|purintā|imprimante; フィギュア|figyua|figurine; モデル|moderu|modèle; プラスチック|purasuchikku|plastique")
c("Je lis des mangas", "Rappel : を marque l'objet, le verbe est à la fin.",
  "Je lis des mangas.", "漫画を読みます", "manga o yomimasu",
  "まんがを よみます. Au Japon, beaucoup lisent dans le train, sur téléphone.",
  "よみます|yomimasu|lire; かきます|kakimasu|écrire, dessiner; えいが|eiga|film, cinéma; おんがく|ongaku|musique",
  alts=["まんがをよみます", "マンガを読みます", "まんがを読みます"])

U("Au bureau")
a("L'heure de la réunion", "から = à partir de, まで = jusqu'à. Ils suivent l'heure ou le lieu.",
  "あしたの ミーティングは ごぜん くじからです。", "Ashita no mītingu wa gozen kuji kara desu.", "Quand commence la réunion ?",
  ["Demain à 9 h", "Aujourd'hui à 9 h", "Demain à 21 h"],
  "ごぜんくじから = à partir de 9 h du matin. ミーティング est plus moderne que かいぎ (会議).",
  "ミーティング|mītingu|réunion; から|kara|à partir de, depuis; まで|made|jusqu'à; パソコン|pasokon|ordinateur; メール|mēru|mail")
b("Le passé : -mashita", "Passé poli : -ます devient -ました. Passé négatif : -ませんでした.",
  "きのう メールを ___。", "Kinō mēru o ___.", "« Hier, j'ai envoyé un mail. » Que mets-tu ?",
  ["おくりました", "おくります", "おくりません"],
  "おくります (envoyer) → おくりました. Avec きのう, le verbe doit être au passé.",
  "おくります|okurimasu|envoyer; します|shimasu|faire; しました|shimashita|j'ai fait; チーム|chīmu|équipe; プロジェクト|purojekuto|projet")
c("Le fichier est parti", "Une phrase de tous les jours dans une équipe data.",
  "J'ai envoyé le fichier.", "ファイルを送りました", "fairu o okurimashita",
  "ファイルをおくりました. Pour vérifier : ファイルを みましたか (tu as vu le fichier ?).",
  "ファイル|fairu|fichier; システム|shisutemu|système; テスト|tesuto|test; エラー|erā|erreur; レポート|repōto|rapport",
  alts=["ファイルをおくりました"])

U("Décrire avec les adjectifs")
a("C'est cher", "Les adjectifs en い se placent devant です ou devant un nom : たかい プリンター.",
  "この プリンターは たかいです。", "Kono purintā wa takai desu.", "Que dit-on de l'imprimante ?",
  ["Elle est chère.", "Elle est bon marché.", "Elle est grande."],
  "たかい = cher (et aussi haut). やすい = bon marché.",
  "たかい|takai|cher, haut; やすい|yasui|bon marché; おおきい|ōkii|grand; ちいさい|chiisai|petit; あたらしい|atarashii|nouveau, neuf; ふるい|furui|vieux (objet)")
b("Adjectifs en い au négatif", "い → くないです : たかい → たかくないです. Exception : いい → よくないです.",
  "この へやは ___。", "Kono heya wa ___.", "« Cette chambre n'est pas grande. » Que mets-tu ?",
  ["おおきくないです", "おおきいじゃありません", "おおきいないです"],
  "おおきい → おおきくないです. じゃありません va avec les noms et les adjectifs en な, pas avec ceux en い.",
  "へや|heya|chambre, pièce; いい|ii|bien, bon; よくないです|yoku nai desu|ce n'est pas bien; おもしろい|omoshiroi|intéressant, drôle; むずかしい|muzukashii|difficile")
c("Adjectifs en な", "Certains adjectifs prennent な devant un nom : きれいな くに. Devant です, pas de な.",
  "Le Japon est un beau pays.", "日本はきれいな国です", "Nihon wa kirei na kuni desu",
  "にほんは きれいな くにです. きれい finit par い mais c'est un adjectif en な : piège classique.",
  "きれい|kirei|beau, propre; しずか|shizuka|calme; にぎやか|nigiyaka|animé, vivant; くに|kuni|pays; べんり|benri|pratique",
  alts=["にほんはきれいなくにです"])

U("Faire des courses")
a("En tout", "ぜんぶで = en tout. Les prix se disent avec えん (yen).",
  "ぜんぶで ごせんえんです。", "Zenbu de gosen en desu.", "Combien faut-il payer ?",
  ["5000 yens en tout", "500 yens en tout", "5000 yens chacun"],
  "ごせん = 5 × 1000. Attention : 3000 = さんぜん et 8000 = はっせん, le son change.",
  "えん|en|yen; ぜんぶで|zenbu de|en tout; カード|kādo|carte (bancaire); げんきん|genkin|espèces, cash; レシート|reshīto|ticket de caisse")
b("この, その, あの + nom", "これ, それ, あれ s'utilisent seuls. Devant un nom : この, その, あの.",
  "___ かばんは いくらですか。", "___ kaban wa ikura desu ka.", "« Combien coûte ce sac (près de toi) ? » Que mets-tu ?",
  ["その", "それ", "そこ"],
  "その + nom = ce ... près de toi. それ ne prend pas de nom après. そこ = là (un lieu).",
  "その|sono|ce ... (près de toi), devant un nom; あの|ano|ce ... là-bas, devant un nom; かばん|kaban|sac; くつ|kutsu|chaussures; ふく|fuku|vêtements")
c("Payer par carte", "で = au moyen de, encore lui : カードで = par carte.",
  "Je peux payer par carte ?", "カードで払えますか", "kādo de haraemasu ka",
  "カードで はらえますか. はらえます = pouvoir payer (de はらいます, payer).",
  "はらいます|haraimasu|payer; ふくろ|fukuro|sac (plastique, papier); セール|sēru|soldes; サイズ|saizu|taille",
  alts=["カードではらえますか", "カードは使えますか", "カードはつかえますか"])

U("Inviter et proposer")
a("Tu ne voudrais pas ... ?", "-ませんか transforme un verbe en invitation polie : « tu ne voudrais pas ... ? ».",
  "いっしょに えいがを みませんか。", "Issho ni eiga o mimasen ka.", "Que propose-t-on ?",
  ["De voir un film ensemble", "De ne pas voir de film", "D'aller seul au cinéma"],
  "みませんか = tu ne voudrais pas voir ? いっしょに = ensemble.",
  "いっしょに|issho ni|ensemble; 〜ませんか|masen ka|tu ne voudrais pas ... ? (invitation); こんど|kondo|la prochaine fois; ざんねん|zannen|dommage; ぜひ|zehi|volontiers, absolument")
b("Allons-y : -mashō", "-ましょう = faisons ... ! Pour accepter une invitation ou proposer avec entrain.",
  "いいですね。いき ___！", "Ii desu ne. Iki ___!", "« Bonne idée, allons-y ! » Que mets-tu ?",
  ["ましょう", "ません", "ました"],
  "いきましょう = allons-y. Réponse naturelle à une invitation en -ませんか.",
  "〜ましょう|mashō|faisons ... !; どうですか|dō desu ka|qu'en dis-tu ? ça te va ?; きょうはちょっと|kyō wa chotto|aujourd'hui, ce sera difficile (refus poli); パーティー|pātī|fête, soirée; のみかい|nomikai|soirée entre collègues")
c("Proposer un verre", "Le but + に + いきます : のみに いきます = aller boire.",
  "Si on allait boire un verre ensemble ?", "一緒に飲みに行きませんか", "issho ni nomi ni ikimasen ka",
  "いっしょに のみに いきませんか. L'invitation classique entre collègues après le travail.",
  "やくそく|yakusoku|rendez-vous, promesse; まちあわせ|machiawase|lieu et heure de rendez-vous; おごります|ogorimasu|offrir, payer pour quelqu'un; わりかん|warikan|partager l'addition",
  alts=["いっしょにのみにいきませんか", "一緒にのみにいきませんか"])

X("ポルトガルじんです。", "Porutogarujin desu.", "Que dit cette personne ?", ["Je suis portugais.", "Je parle portugais.", "Je vais au Portugal."])
X("ホットミルクを ふたつ おねがいします。", "Hotto miruku o futatsu onegaishimasu.", "Que commande-t-on ?", ["Deux laits chauds", "Deux laits glacés", "Un lait chaud"])
X("わたしは ワイン ___ します。", "Watashi wa wain ___ shimasu.", "« Je prends du vin. » Quelle particule ?", ["に", "で", "へ"])
X("ぎんこうは ゆうびんきょくの となりです。", "Ginkō wa yūbinkyoku no tonari desu.", "Où est la banque ?", ["À côté de la poste", "Devant la poste", "Dans la poste"])
X("バスで くうこうへ いきます。", "Basu de kūkō e ikimasu.", "Comment va-t-on à l'aéroport ?", ["En bus", "En train", "À pied"])
X("きのう えいがを みませんでした。", "Kinō eiga o mimasen deshita.", "Qu'a fait la personne hier ?", ["Elle n'a pas vu de film.", "Elle a vu un film.", "Elle verra un film."])
X("あさごはんを ___。", "Asagohan o ___.", "« Je ne mange pas de petit-déjeuner. » Que mets-tu ?", ["たべません", "たべました", "たべましょう"])
X("スリーディープリンターで ほんだなを つくりました。", "Surīdī purintā de hondana o tsukurimashita.", "Qu'a fait João ?", ["Il a fabriqué une étagère avec son imprimante 3D.", "Il a acheté une imprimante 3D.", "Il a lu un livre sur la 3D."])
X("この まんがは おもしろくないです。", "Kono manga wa omoshirokunai desu.", "Que pense la personne de ce manga ?", ["Il n'est pas intéressant.", "Il est très drôle.", "Il est cher."])
X("この まちは ___ です。", "Kono machi wa ___ desu.", "« Cette ville est calme. » Que mets-tu ?", ["しずか", "しずかな", "しずかだ"])
X("A：カードで いいですか。B：すみません、げんきんだけです。", "A: Kādo de ii desu ka. B: Sumimasen, genkin dake desu.", "Comment peut-on payer ?", ["Seulement en espèces", "Seulement par carte", "Par carte ou en espèces"])
X("___ くつは いくらですか。", "___ kutsu wa ikura desu ka.", "« Combien coûtent ces chaussures là-bas ? » Que mets-tu ?", ["あの", "あれ", "あそこ"])
X("A：どようび、いっしょに のみかいに いきませんか。B：いいですね。いきましょう。", "A: Doyōbi, issho ni nomikai ni ikimasen ka. B: Ii desu ne. Ikimashō.", "Que répond B ?", ["Il accepte avec plaisir.", "Il refuse poliment.", "Il propose un autre jour."])
X("A：こんばん、えいがは どうですか。B：こんばんは ちょっと…", "A: Konban, eiga wa dō desu ka. B: Konban wa chotto...", "Que répond B ?", ["Il refuse poliment.", "Il accepte.", "Il demande l'heure."])
X("メールを おくりましたか。", "Mēru o okurimashita ka.", "Que demande-t-on ?", ["Tu as envoyé le mail ?", "Tu envoies le mail ?", "Tu n'as pas envoyé le mail ?"])

# =====================================================================================
# NIVEAU 3 : premiers kanji, forme en て, passé des adjectifs, goûts et envies (N5)
# =====================================================================================
grade(3, "Quotidien", "Parler de sa journée, sa famille et ses goûts", "毎", "--ai",
      "Tu lis tes premiers kanji et tu racontes ton quotidien : jours, famille, météo, travail, week-end. Tu enchaînes les actions avec la forme en て et tu dis ce que tu aimes et ce que tu veux. Examen : 15 questions inédites, 12 pour passer.")

U("Les jours de la semaine")
a("Les jours et les éléments", "Les jours suivent les éléments : 月 lune, 火 feu, 水 eau, 木 bois, 金 or, 土 terre, 日 soleil. On ajoute 曜日 (ようび).",
  "月曜日に会議があります。", "Getsuyōbi ni kaigi ga arimasu.", "Quand est la réunion ?",
  ["Lundi", "Dimanche", "Mercredi"],
  "月曜日 (げつようび) = lundi. 日曜日 (にちようび) = dimanche, 水曜日 (すいようび) = mercredi.",
  "月曜日|getsuyōbi|lundi; 火曜日|kayōbi|mardi; 水曜日|suiyōbi|mercredi; 木曜日|mokuyōbi|jeudi; 金曜日|kin'yōbi|vendredi")
b("に avec un jour précis", "Un jour ou une heure précise + に : 土曜日に = samedi. Pas de に avec 今日, 明日, 毎日.",
  "土曜日 ___ 道場へ行きます。", "Doyōbi ___ dōjō e ikimasu.", "« Samedi, je vais au dojo. » Que mets-tu ?",
  ["に", "を", "で"],
  "土曜日に (どようびに). Les mots relatifs (明日, 来週, 毎週) se passent de に.",
  "土曜日|doyōbi|samedi; 日曜日|nichiyōbi|dimanche; 何曜日|nan'yōbi|quel jour (de la semaine) ?; 毎週|maishū|chaque semaine; 先週|senshū|la semaine dernière")
c("Les jours d'aïkido", "と relie les deux jours : 火曜日と木曜日 = mardi et jeudi.",
  "L'entraînement d'aïkido, c'est le mardi et le jeudi.", "合気道の稽古は火曜日と木曜日です", "aikidō no keiko wa kayōbi to mokuyōbi desu",
  "合気道 (あいきどう) の 稽古 (けいこ). Tu peux dire aussi : 火曜日と木曜日に稽古があります.",
  "合気道|aikidō|aïkido; 曜日|yōbi|jour de la semaine; 平日|heijitsu|jour de semaine (ouvrable); 祝日|shukujitsu|jour férié",
  alts=["あいきどうのけいこはかようびともくようびです", "合気道の稽古は火曜日と木曜日"])

U("La famille")
a("Mon père, ta mère", "Pour TA famille, mots simples : 父 (ちち), 母 (はは). Pour la famille des autres, version polie : お父さん, お母さん.",
  "これは父と母です。", "Kore wa chichi to haha desu.", "Qui présente-t-on ?",
  ["Mon père et ma mère", "Mon frère et ma sœur", "Le père et la mère de mon ami"],
  "父 et 母 = mes parents à moi. お父さん, お母さん pour ceux des autres, ou pour appeler les siens.",
  "父|chichi|mon père; 母|haha|ma mère; お父さん|otōsan|père (de quelqu'un d'autre); お母さん|okāsan|mère (de quelqu'un d'autre); 両親|ryōshin|parents")
b("Compter les personnes", "Personnes : 一人 (ひとり), 二人 (ふたり), puis 三人 (さんにん), 四人 (よにん), 五人 (ごにん).",
  "家族は ___ です。", "Kazoku wa ___ desu.", "« Nous sommes quatre dans ma famille. » Que mets-tu ?",
  ["四人 (よにん)", "四つ (よっつ)", "四人 (よんにん)"],
  "四人 se lit よにん. よっつ compte des objets, pas des gens. 何人 (なんにん) = combien de personnes ?",
  "一人|hitori|une personne, seul; 二人|futari|deux personnes; 何人|nannin|combien de personnes ?; 兄弟|kyōdai|frères et sœurs; 子供|kodomo|enfant")
c("Frères et sœurs", "Pour les personnes, « il y a » = います. 兄 = grand frère, 妹 = petite sœur (les tiens).",
  "J'ai un grand frère et une petite sœur.", "兄と妹がいます", "ani to imōto ga imasu",
  "兄 (あに) と 妹 (いもうと) が います. Pour ceux d'un autre : お兄さん, 妹さん.",
  "兄|ani|mon grand frère; 姉|ane|ma grande sœur; 弟|otōto|mon petit frère; 妹|imōto|ma petite sœur; 息子|musuko|mon fils; 娘|musume|ma fille",
  alts=["あにといもうとがいます"])

U("Ma journée")
a("Les repas", "朝 (あさ) matin, 昼 (ひる) midi, 晩 (ばん) soir + ご飯 (repas).",
  "七時に朝ご飯を食べます。", "Shichiji ni asagohan o tabemasu.", "Que fait-on à 7 h ?",
  ["On prend le petit-déjeuner.", "On dîne.", "On se lève."],
  "朝ご飯 (あさごはん) = petit-déjeuner. 食べます s'écrit avec 食, le kanji de « manger ».",
  "朝ご飯|asagohan|petit-déjeuner; 昼ご飯|hirugohan|déjeuner (midi); 晩ご飯|bangohan|dîner; 歯を磨きます|ha o migakimasu|se brosser les dents; シャワーを浴びます|shawā o abimasu|prendre une douche")
b("Enchaîner avec て", "Pour enchaîner des actions : verbe en て, puis la suite. Verbes en -e/-i (groupe 2) : ます → て. 浴びます → 浴びて.",
  "シャワーを ___、会社へ行きます。", "Shawā o ___, kaisha e ikimasu.", "« Je prends une douche, puis je vais au bureau. » Que mets-tu ?",
  ["浴びて", "浴びます", "浴びるて"],
  "浴びます → 浴びて. Le dernier verbe porte le temps (présent, passé) pour toute la phrase.",
  "出かけます|dekakemasu|sortir (de chez soi); 着きます|tsukimasu|arriver; 始まります|hajimarimasu|commencer (ça commence); 終わります|owarimasu|finir, se terminer; それから|sorekara|ensuite, et puis")
c("Après le travail", "Nom + の後で = après ... ; nom + の前に = avant ...",
  "Après le travail, je vais au dojo.", "仕事の後で道場に行きます", "shigoto no ato de dōjō ni ikimasu",
  "仕事の後で (しごとのあとで). Pour « avant le travail » : 仕事の前に.",
  "〜の後で|no ato de|après (+ nom); 〜の前に|no mae ni|avant (+ nom); 帰り|kaeri|le retour; 途中|tochū|en chemin; 疲れます|tsukaremasu|se fatiguer",
  alts=["仕事のあとで道場に行きます", "しごとのあとでどうじょうにいきます", "仕事の後道場に行きます"])

U("Au travail")
a("Où tu travailles", "で marque le lieu d'une action : 会社で働きます = je travaille dans une entreprise.",
  "私はデータの会社で働いています。", "Watashi wa dēta no kaisha de hataraite imasu.", "Que dit João ?",
  ["Je travaille dans une entreprise de données.", "Je cherche du travail dans les données.", "J'ai quitté une entreprise de données."],
  "働いています (はたらいています) = je travaille (c'est ma situation). 私 (わたし) = je, en kanji.",
  "働きます|hatarakimasu|travailler; 同僚|dōryō|collègue; 上司|jōshi|supérieur, chef; 部長|buchō|chef de département; 事務所|jimusho|bureau (lieu)")
b("En train de : ています", "Verbe en て + います = action en cours ou situation durable. 書きます → 書いて → 書いています.",
  "今、メールを ___。", "Ima, mēru o ___.", "« Là, je suis en train d'écrire un mail. » Que mets-tu ?",
  ["書いています", "書きます", "書いてください"],
  "書いています = je suis en train d'écrire. 書きます seul = j'écris (en général, ou tout à l'heure).",
  "電話します|denwa shimasu|téléphoner; 手伝います|tetsudaimasu|aider; 調べます|shirabemasu|vérifier, chercher une info; 準備|junbi|préparation")
c("Ton métier", "〜の仕事をしています = je travaille dans ... La phrase pour te présenter au travail.",
  "Je travaille dans la migration de données.", "データ移行の仕事をしています", "dēta ikō no shigoto o shite imasu",
  "データ移行 (データいこう) = migration de données. 品質 (ひんしつ) = qualité : データ品質 = data quality.",
  "移行|ikō|migration, transition; 品質|hinshitsu|qualité; 顧客|kokyaku|client (données client); 保険|hoken|assurance; 担当|tantō|en charge de, responsable",
  alts=["データいこうのしごとをしています"])

U("Météo et saisons")
a("Il pleut", "雨 (あめ) pluie, 雪 (ゆき) neige, 晴れ (はれ) beau temps. Les Japonais parlent météo autant que les Belges.",
  "今日は雨ですね。", "Kyō wa ame desu ne.", "Quel temps fait-il ?",
  ["Il pleut.", "Il neige.", "Il fait beau."],
  "雨ですね = il pleut, hein. Le ね cherche l'accord : la phrase parfaite pour briser la glace.",
  "天気|tenki|temps (météo); 雨|ame|pluie; 雪|yuki|neige; 晴れ|hare|beau temps; 曇り|kumori|nuageux; 傘|kasa|parapluie")
b("Le passé des adjectifs en い", "い → かったです : 寒い → 寒かったです. いい → よかったです.",
  "昨日はとても ___。", "Kinō wa totemo ___.", "« Hier, il faisait très froid. » Que mets-tu ?",
  ["寒かったです", "寒いでした", "寒くないです"],
  "寒い (さむい) → 寒かったです. 寒いでした n'existe pas : でした va avec les noms et les adjectifs en な.",
  "暑い|atsui|chaud (météo); 寒い|samui|froid (météo); 暖かい|atatakai|doux, tiède; 涼しい|suzushii|frais; とても|totemo|très")
c("L'été japonais", "A の B : 日本の夏 = l'été du Japon.",
  "Au Japon, l'été est très chaud.", "日本の夏はとても暑いです", "Nihon no natsu wa totemo atsui desu",
  "夏 (なつ) = été. En juillet-août, c'est humide et souvent au-dessus de 35 °C.",
  "春|haru|printemps; 夏|natsu|été; 秋|aki|automne; 冬|fuyu|hiver; 季節|kisetsu|saison",
  alts=["にほんのなつはとてもあついです"])

U("Où sont les choses")
a("Sur, sous, dans", "A の 上 (うえ) = sur A. 下 (した) = sous, 中 (なか) = dans.",
  "鍵は机の上にあります。", "Kagi wa tsukue no ue ni arimasu.", "Où sont les clés ?",
  ["Sur le bureau", "Sous le bureau", "Dans le bureau"],
  "机の上に = sur le bureau. Ordre japonais : l'objet de référence, の, la position, に.",
  "上|ue|dessus, sur; 下|shita|dessous, sous; 中|naka|dedans, dans; 机|tsukue|bureau (meuble); 鍵|kagi|clé")
b("います ou あります", "あります pour les choses et les plantes, います pour les personnes et les animaux.",
  "道場に先生が ___。", "Dōjō ni sensei ga ___.", "« Le sensei est au dojo. » Que mets-tu ?",
  ["います", "あります", "です"],
  "Le sensei est vivant : います. Un bokken posé au dojo : あります.",
  "後ろ|ushiro|derrière; 横|yoko|à côté, sur le côté; 間|aida|entre; 外|soto|dehors; 箱|hako|boîte")
c("Où est le chat ?", "Un animal, donc います.",
  "Le chat est sous la table.", "猫はテーブルの下にいます", "neko wa tēburu no shita ni imasu",
  "猫 (ねこ) は テーブルの 下 (した) に います.",
  "テーブル|tēburu|table; いす|isu|chaise; ベッド|beddo|lit; 本棚|hondana|étagère, bibliothèque; 窓|mado|fenêtre",
  alts=["ねこはテーブルのしたにいます"])

U("Directions en ville")
a("Au deuxième feu", "二つ目 (ふたつめ) = le deuxième. 信号 (しんごう) = feu de circulation.",
  "二つ目の信号を右に曲がってください。", "Futatsume no shingō o migi ni magatte kudasai.", "Que faut-il faire ?",
  ["Tourner à droite au deuxième feu", "Tourner à gauche au deuxième feu", "Tourner à droite au premier feu"],
  "右 (みぎ) = droite, 左 (ひだり) = gauche. 曲がってください = tourne, s'il te plaît.",
  "信号|shingō|feu (de circulation); 曲がります|magarimasu|tourner; 二つ目|futatsume|le deuxième; 角|kado|coin (de rue); 交差点|kōsaten|carrefour")
b("Demander : て + ください", "Verbe en て + ください = demande polie. Groupe 1 : 待ちます → 待って, 曲がります → 曲がって, 書きます → 書いて.",
  "ここで少し ___ ください。", "Koko de sukoshi ___ kudasai.", "« Attends un peu ici, s'il te plaît. » Que mets-tu ?",
  ["待って", "待ち", "待ちて"],
  "待ちます → 待って. Les verbes en -ち, -り, -い (groupe 1) font -って.",
  "待ちます|machimasu|attendre; 渡ります|watarimasu|traverser; 止まります|tomarimasu|s'arrêter; 橋|hashi|pont; 道|michi|rue, chemin")
c("En taxi", "行きます fait 行って : la seule exception de son groupe.",
  "Allez tout droit, s'il vous plaît.", "まっすぐ行ってください", "massugu itte kudasai",
  "まっすぐ いって ください. Pour descendre : ここで止めてください.",
  "運転手|untenshu|chauffeur; 止めてください|tomete kudasai|arrêtez la voiture, s'il vous plaît; この辺|kono hen|par ici, dans le coin; 降ります|orimasu|descendre (d'un véhicule)",
  alts=["まっすぐいってください", "真っ直ぐ行ってください"])

U("Situations durables")
a("Où tu habites", "Verbes en -み, -び, -に : て devient んで. 住みます → 住んで → 住んでいます.",
  "ベルギーに住んでいます。", "Berugī ni sunde imasu.", "Que dit cette personne ?",
  ["J'habite en Belgique.", "Je vais en Belgique.", "J'ai habité en Belgique."],
  "住んでいます = j'habite (situation qui dure). Le lieu prend に.",
  "住みます|sumimasu|habiter; 知っています|shitte imasu|savoir, connaître; 結婚しています|kekkon shite imasu|être marié; 持っています|motte imasu|avoir, posséder; 練習|renshū|pratique, exercice")
b("Je connais, je ne connais pas", "Connaître = 知っています. Au négatif, piège : on dit 知りません.",
  "その先生を ___。", "Sono sensei o ___.", "« Je connais ce sensei. » Que mets-tu ?",
  ["知っています", "知ります", "知っていません"],
  "知っています (しっています) = je connais. Le négatif est 知りません, jamais 知っていません.",
  "覚えます|oboemasu|retenir, mémoriser; 忘れます|wasuremasu|oublier; 番号|bangō|numéro; 電話番号|denwa bangō|numéro de téléphone; 住所|jūsho|adresse")
c("Depuis combien de temps", "前から = depuis (litt. depuis ... avant). 三年前から = depuis trois ans.",
  "Je pratique l'aïkido depuis trois ans.", "三年前から合気道をしています", "sannen mae kara aikidō o shite imasu",
  "Une action commencée et qui continue : ています. 合気道をしています = je pratique l'aïkido.",
  "〜年|nen|an, année (après un nombre); 前から|mae kara|depuis; 黒帯|kuro obi|ceinture noire; 段|dan|grade dan",
  alts=["3年前から合気道をしています", "さんねんまえからあいきどうをしています"])

U("Mon week-end")
a("Ce que j'ai fait", "と après une personne = avec. 友達と = avec un ami.",
  "週末は友達と映画を見ました。", "Shūmatsu wa tomodachi to eiga o mimashita.", "Qu'a fait la personne ?",
  ["Elle a vu un film avec un ami.", "Elle a vu un film seule.", "Elle verra un film avec un ami."],
  "週末 (しゅうまつ) = week-end. 見ました = a vu. 映画 (えいが) = film.",
  "映画館|eigakan|cinéma (salle); 買い物|kaimono|courses, shopping; 公園|kōen|parc; 散歩|sanpo|promenade; 〜と|to|avec (une personne)")
b("Comment c'était ?", "Passé : nom ou adjectif en な + でした ; adjectif en い : 〜かったです.",
  "旅行はどうでしたか。…とても ___。", "Ryokō wa dō deshita ka. ... Totemo ___.", "« Comment était le voyage ? Très sympa. » Que mets-tu ?",
  ["楽しかったです", "楽しいでした", "楽しかったでした"],
  "楽しい (たのしい) → 楽しかったです. Un seul marqueur de passé suffit.",
  "旅行|ryokō|voyage; 楽しい|tanoshii|agréable, amusant; どうでしたか|dō deshita ka|comment c'était ?; 大変|taihen|dur, pénible; 有名|yūmei|célèbre")
c("Raconter une sortie", "Lieu + に + 行きました = je suis allé à ...",
  "Le week-end dernier, je suis allé à Bruges.", "先週末はブルージュに行きました", "senshūmatsu wa Burūju ni ikimashita",
  "先週末 (せんしゅうまつ) = le week-end dernier. Les villes étrangères s'écrivent en katakana.",
  "先週末|senshūmatsu|le week-end dernier; 海|umi|mer; 山|yama|montagne; 美術館|bijutsukan|musée d'art",
  alts=["先週末ブルージュに行きました", "せんしゅうまつはブルージュにいきました"])

U("Goûts et envies")
a("J'adore", "Aimer = が好きです. On dit 料理が好き, avec が, pas を.",
  "私は日本料理が大好きです。", "Watashi wa Nihon ryōri ga daisuki desu.", "Que dit cette personne ?",
  ["J'adore la cuisine japonaise.", "Je n'aime pas la cuisine japonaise.", "Je sais cuisiner japonais."],
  "大好き (だいすき) = adorer. 嫌い (きらい) = ne pas aimer, à dire avec douceur.",
  "好き|suki|aimer, apprécier; 大好き|daisuki|adorer; 嫌い|kirai|ne pas aimer; 料理|ryōri|cuisine, plat; 上手|jōzu|doué, habile; 下手|heta|pas doué")
b("Vouloir faire : たい", "Envie : verbe sans ます + たいです. 行きます → 行きたいです.",
  "いつか京都に ___。", "Itsuka Kyōto ni ___.", "« Un jour, je veux aller à Kyoto. » Que mets-tu ?",
  ["行きたいです", "行きますたい", "行くたいです"],
  "行き + たい + です. Ça se conjugue comme un adjectif en い : 行きたくないです = je ne veux pas y aller.",
  "いつか|itsuka|un jour (futur); 〜たい|tai|vouloir faire ...; 夢|yume|rêve; 将来|shōrai|avenir; 留学|ryūgaku|études à l'étranger")
c("Vouloir un objet", "Pour un objet : が欲しいです. Pour une action : 〜たいです.",
  "Je veux une nouvelle imprimante.", "新しいプリンターが欲しいです", "atarashii purintā ga hoshii desu",
  "欲しい (ほしい) = vouloir (une chose). Avec が, comme 好き.",
  "欲しい|hoshii|vouloir (un objet); 買います|kaimasu|acheter; 値段|nedan|prix; 特に|toku ni|surtout, en particulier; もっと|motto|plus, davantage",
  alts=["あたらしいプリンターがほしいです", "新しいプリンターがほしいです"])

X("金曜日の夜は道場で稽古です。", "Kin'yōbi no yoru wa dōjō de keiko desu.", "Quand est l'entraînement ?", ["Vendredi soir", "Lundi soir", "Vendredi matin"])
X("A：何曜日に来ますか。B：水曜日に来ます。", "A: Nan'yōbi ni kimasu ka. B: Suiyōbi ni kimasu.", "Quand vient B ?", ["Mercredi", "Jeudi", "Mardi"])
X("兄が二人います。", "Ani ga futari imasu.", "Que dit cette personne ?", ["J'ai deux grands frères.", "J'ai deux petits frères.", "Mon frère a deux enfants."])
X("お母さんはお元気ですか。", "Okāsan wa ogenki desu ka.", "De qui parle-t-on ?", ["De la mère de l'autre personne", "De ma propre mère", "De la grand-mère"])
X("晩ご飯を食べて、テレビを見ます。", "Bangohan o tabete, terebi o mimasu.", "Dans quel ordre ?", ["Dîner, puis télé", "Télé, puis dîner", "Petit-déjeuner, puis télé"])
X("今、上司と電話しています。", "Ima, jōshi to denwa shite imasu.", "Que fait la personne ?", ["Elle est au téléphone avec son chef.", "Elle va appeler son chef.", "Elle a appelé un collègue."])
X("昨日は ___。", "Kinō wa ___.", "« Hier, il faisait beau. » Que mets-tu ?", ["晴れでした", "晴れかったです", "晴れいでした"])
X("傘は窓の横にあります。", "Kasa wa mado no yoko ni arimasu.", "Où est le parapluie ?", ["À côté de la fenêtre", "Sous la fenêtre", "Devant la porte"])
X("公園に子供が ___。", "Kōen ni kodomo ga ___.", "« Il y a des enfants au parc. » Que mets-tu ?", ["います", "あります", "でした"])
X("橋を渡って、左に曲がってください。", "Hashi o watatte, hidari ni magatte kudasai.", "Que faut-il faire ?", ["Traverser le pont, puis tourner à gauche", "Tourner à gauche avant le pont", "Traverser le pont, puis tourner à droite"])
X("ここで ___ ください。", "Koko de ___ kudasai.", "« Arrête-toi ici, s'il te plaît. » Que mets-tu ?", ["止まって", "止まりて", "止まて"])
X("田中さんの電話番号を知っていますか。", "Tanaka san no denwa bangō o shitte imasu ka.", "Que demande-t-on ?", ["Tu connais le numéro de Tanaka ?", "Tu as appelé Tanaka ?", "Tanaka a ton numéro ?"])
X("A：週末はどうでしたか。B：海に行きました。楽しかったです。", "A: Shūmatsu wa dō deshita ka. B: Umi ni ikimashita. Tanoshikatta desu.", "Qu'a fait B ?", ["Il est allé à la mer, c'était sympa.", "Il est allé à la montagne.", "Il est resté chez lui, c'était ennuyeux."])
X("私は料理が ___ です。", "Watashi wa ryōri ga ___ desu.", "« Je suis nul en cuisine. » Que mets-tu ?", ["下手", "上手", "好き"])
X("日本で桜を見たいです。", "Nihon de sakura o mitai desu.", "Que veut faire cette personne ?", ["Voir les cerisiers en fleur au Japon", "Planter des cerisiers", "Voir le Japon en hiver"])

# =====================================================================================
# NIVEAU 4 : autonomie en voyage et au travail (début N4) : permission, interdiction, avis, forme du dictionnaire,
# comparaison, expérience, conseil et obligation
# =====================================================================================
grade(4, "Autonome", "Se débrouiller seul en voyage et au travail", "自", "--fin",
      "Tu voyages seul (train, hôtel, médecin), tu respectes les règles du dojo, tu donnes ton avis en réunion et tu gères un appel pro. Tu compares, tu racontes tes expériences, tu conseilles. Examen : 15 questions inédites, 12 pour passer.")

U("Train et shinkansen")
a("La correspondance", "乗り換えます (のりかえます) = changer de train. 乗り換え = la correspondance.",
  "東京で乗り換えてください。", "Tōkyō de norikaete kudasai.", "Que faut-il faire à Tokyo ?",
  ["Changer de train", "Descendre et sortir de la gare", "Acheter un billet"],
  "乗り換えてください = change de train, s'il te plaît. Suis les panneaux 乗り換え (en jaune ou orange selon les gares).",
  "乗り換え|norikae|correspondance; 乗ります|norimasu|monter (dans un transport), prendre; 改札|kaisatsu|portique de contrôle des billets; 終電|shūden|dernier train; 遅れ|okure|retard")
b("Combien de temps ?", "かかります = prendre (du temps, de l'argent). Pour une durée approximative : どのくらい et ぐらい.",
  "京都まで新幹線で ___ かかりますか。", "Kyōto made shinkansen de ___ kakarimasu ka.", "« Combien de temps faut-il jusqu'à Kyoto en shinkansen ? » Que mets-tu ?",
  ["どのくらい", "どこ", "どちら"],
  "どのくらい = combien, à peu près. Réponse : 二時間ぐらいかかります (environ deux heures).",
  "かかります|kakarimasu|prendre (du temps, de l'argent); どのくらい|dono kurai|combien (environ) ?; 〜時間|jikan|... heure(s) de durée; ぐらい|gurai|environ; 片道|katamichi|aller simple; 往復|ōfuku|aller-retour")
c("Acheter un billet", "〜枚 (まい) compte les objets plats : billets, feuilles, tickets.",
  "Un aller simple pour Osaka, s'il vous plaît.", "大阪まで片道一枚お願いします", "Ōsaka made katamichi ichimai onegaishimasu",
  "大阪まで (jusqu'à Osaka) 片道 (aller simple) 一枚 (un billet). Au guichet, ajoute 指定席で si tu veux une place réservée.",
  "〜枚|mai|(compteur) objets plats, billets; 指定席|shiteiseki|place réservée; 自由席|jiyūseki|place non réservée; 窓側|madogawa|côté fenêtre; 通路側|tsūrogawa|côté couloir",
  alts=["大阪まで片道1枚お願いします", "おおさかまでかたみちいちまいおねがいします"])

U("Hôtel et ryokan")
a("L'heure d'arrivée", "Beaucoup de mots d'hôtel viennent de l'anglais : チェックイン, チェックアウト.",
  "チェックインは三時からです。", "Chekkuin wa sanji kara desu.", "Quand peut-on s'enregistrer ?",
  ["À partir de 15 h", "Jusqu'à 15 h", "À partir de 13 h"],
  "三時から = à partir de 3 h (de l'après-midi, ici). Les hôtels japonais respectent l'heure à la minute.",
  "チェックイン|chekkuin|enregistrement (hôtel); チェックアウト|chekkuauto|départ (hôtel); 予約|yoyaku|réservation; 旅館|ryokan|auberge traditionnelle; 温泉|onsen|source chaude, bains; 浴衣|yukata|kimono léger (été, ryokan)")
b("Je peux ... ? : てもいいですか", "Demander la permission : verbe en て + もいいですか.",
  "荷物をここに ___ もいいですか。", "Nimotsu o koko ni ___ mo ii desu ka.", "« Je peux laisser mes bagages ici ? » Que mets-tu ?",
  ["置いて", "置き", "置く"],
  "置きます (おきます, poser) → 置いて. Réponse positive : どうぞ. Refus poli : すみません、ちょっと…",
  "荷物|nimotsu|bagages; 置きます|okimasu|poser, laisser; 写真|shashin|photo; 撮ります|torimasu|prendre (une photo); 預かります|azukarimasu|garder (en dépôt)")
c("Ta réservation", "で marque le moyen ou la base : 名前で = au nom de.",
  "J'ai réservé au nom de João.", "ジョアンの名前で予約しています", "Joan no namae de yoyaku shite imasu",
  "予約しています = j'ai une réservation (situation en cours). On te demandera ton passeport : パスポート.",
  "〜の名前で|no namae de|au nom de; 一泊|ippaku|une nuit (d'hôtel); 朝食|chōshoku|petit-déjeuner (à l'hôtel); 大浴場|daiyokujō|grand bain commun; 布団|futon|futon (matelas)",
  alts=["ジョアンのなまえでよやくしています", "ジョアンの名前で予約しました"])

U("Chez le médecin")
a("Les symptômes", "〜があります pour la fièvre ou la toux, 〜が痛いです pour une douleur.",
  "熱があって、喉が痛いです。", "Netsu ga atte, nodo ga itai desu.", "Quels sont les symptômes ?",
  ["De la fièvre et mal à la gorge", "Mal à la tête et à la gorge", "De la fièvre et mal au ventre"],
  "熱 (ねつ) = fièvre. 喉 (のど) = gorge. あって = forme en て de あります.",
  "熱|netsu|fièvre; 喉|nodo|gorge; 頭|atama|tête; お腹|onaka|ventre; 咳|seki|toux; 風邪|kaze|rhume")
b("Expliquer : んです", "Pour expliquer ta situation, ajoute んです : 頭が痛いんです = c'est que j'ai mal à la tête. Avec un nom : なんです.",
  "どうしましたか。…お腹が ___。", "Dō shimashita ka. ... Onaka ga ___.", "« Qu'est-ce qui ne va pas ? C'est que j'ai mal au ventre. » Que mets-tu ?",
  ["痛いんです", "痛いなんです", "痛くないんです"],
  "Adjectif en い + んです directement. Nom ou adjectif en な : なんです (風邪なんです = c'est un rhume).",
  "どうしましたか|dō shimashita ka|qu'est-ce qui ne va pas ?; 気分|kibun|état, humeur; 気分が悪い|kibun ga warui|se sentir mal; 吐き気|hakike|nausée; 怪我|kega|blessure")
c("Depuis hier", "から après un moment = depuis.",
  "J'ai de la fièvre depuis hier.", "昨日から熱があります", "kinō kara netsu ga arimasu",
  "昨日から (きのうから) = depuis hier. Montre aussi ta carte d'assurance si tu en as une.",
  "薬局|yakkyoku|pharmacie; 保険証|hokenshō|carte d'assurance maladie; 診察|shinsatsu|consultation médicale; 受付|uketsuke|accueil, réception; 救急車|kyūkyūsha|ambulance",
  alts=["きのうからねつがあります", "昨日から熱が出ています"])

U("Les règles du dojo")
a("Interdit : てはいけません", "Verbe en て + はいけません = il est interdit de.",
  "道場の中で靴を履いてはいけません。", "Dōjō no naka de kutsu o haite wa ikemasen.", "Quelle est la règle ?",
  ["Interdit de porter des chaussures dans le dojo", "Il faut enlever ses chaussettes", "On peut garder ses chaussures"],
  "履きます (はきます) = porter, mettre (chaussures, pantalon). 履いてはいけません = interdit de les porter.",
  "〜てはいけません|te wa ikemasen|il est interdit de ...; 履きます|hakimasu|mettre (chaussures, pantalon); 脱ぎます|nugimasu|enlever (vêtement, chaussures); 礼儀|reigi|étiquette, politesse; 畳|tatami|tatami")
b("Ne fais pas : ないでください", "Forme en ない : 話します → 話さない, 見ます → 見ない, します → しない. Puis ないでください = ne ... pas, s'il te plaît.",
  "稽古中は ___ でください。", "Keikochū wa ___ de kudasai.", "« Pendant l'entraînement, ne parle pas, s'il te plaît. » Que mets-tu ?",
  ["話さない", "話しない", "話すない"],
  "話します (groupe 1) : す → さ + ない = 話さない. Groupe 2 : 見ます → 見ない.",
  "〜ないでください|naide kudasai|ne ... pas, s'il te plaît; 〜中|chū|pendant (ex. 稽古中); 話します|hanashimasu|parler; 指輪|yubiwa|bague; 外します|hazushimasu|retirer (bijou, montre)")
c("Demander à s'entraîner", "て + もいいですか, avec します : して.",
  "Je peux m'entraîner avec vous ?", "一緒に稽古してもいいですか", "issho ni keiko shite mo ii desu ka",
  "Parfait en stage ou dans un dojo à l'étranger. Réponse typique : どうぞ、どうぞ.",
  "投げ技|nagewaza|technique de projection; 固め技|katamewaza|technique d'immobilisation; 気をつけて|ki o tsukete|fais attention; 型|kata|forme, enchaînement codifié",
  alts=["いっしょにけいこしてもいいですか", "一緒に稽古してもよろしいですか"])

U("Réunion de travail")
a("Une question", "〜について = à propos de, concernant.",
  "この資料について質問があります。", "Kono shiryō ni tsuite shitsumon ga arimasu.", "Que dit la personne ?",
  ["J'ai une question sur ce document.", "J'ai fini ce document.", "Je n'ai pas de question."],
  "資料 (しりょう) = document de travail. 質問があります = j'ai une question.",
  "資料|shiryō|document (de travail); 質問|shitsumon|question; 〜について|ni tsuite|à propos de, concernant; 説明|setsumei|explication; 会議室|kaigishitsu|salle de réunion")
b("Donner son avis : と思います", "Phrase en forme neutre + と思います = je pense que ...",
  "このデータは正しくない ___ 思います。", "Kono dēta wa tadashikunai ___ omoimasu.", "« Je pense que ces données ne sont pas correctes. » Que mets-tu ?",
  ["と", "を", "が"],
  "と cite ta pensée. 正しくない = forme neutre de 正しくないです : pas de です avant と思います.",
  "思います|omoimasu|penser; 正しい|tadashii|correct, juste; 問題|mondai|problème; 意見|iken|avis, opinion; 賛成|sansei|d'accord, pour")
c("S'engager sur un délai", "までに = au plus tard (échéance). まで = jusqu'à (durée).",
  "Je vérifie les données d'ici vendredi.", "金曜日までにデータを確認します", "kin'yōbi made ni dēta o kakunin shimasu",
  "金曜日までに = d'ici vendredi. 確認します = je vérifie, je confirme.",
  "〜までに|made ni|d'ici à, avant (échéance); 締め切り|shimekiri|date limite; 報告|hōkoku|compte rendu; 修正|shūsei|correction; 完了|kanryō|terminé, achèvement",
  alts=["きんようびまでにデータをかくにんします"])

U("Téléphone et mails")
a("Un instant, s'il vous plaît", "Au téléphone, on passe au langage très poli. お + verbe + ください = demande respectueuse.",
  "少々お待ちください。", "Shōshō omachi kudasai.", "Que te dit-on au téléphone ?",
  ["Patientez un instant, s'il vous plaît.", "Rappelez plus tard, s'il vous plaît.", "Parlez plus fort, s'il vous plaît."],
  "少々 (しょうしょう) = un instant, en langage soigné. お待ちください = veuillez patienter.",
  "少々お待ちください|shōshō omachi kudasai|patientez un instant (très poli); もしもし|moshi moshi|allô; 伝言|dengon|message (à transmettre); 折り返し|orikaeshi|rappel (en retour); 席を外しています|seki o hazushite imasu|il n'est pas à son poste")
b("Se présenter : と申します", "Au téléphone et en réunion : nom + と申します (もうします), forme humble de « s'appeler ».",
  "はじめまして。ジョアン ___ 申します。", "Hajimemashite. Joan ___ mōshimasu.", "Quelle particule va dans le trou ?",
  ["と", "は", "が"],
  "ジョアンと申します = je m'appelle João (humble). Plus respectueux que ジョアンです.",
  "申します|mōshimasu|s'appeler (humble); お世話になっております|osewa ni natte orimasu|merci pour votre collaboration (début de mail ou d'appel pro); よろしくお願いいたします|yoroshiku onegai itashimasu|merci d'avance (fin de mail, très poli); 件名|kenmei|objet (d'un mail); 添付|tenpu|pièce jointe")
c("Rappeler plus tard", "また = de nouveau. 後でまた = encore une fois, plus tard.",
  "Je rappellerai plus tard.", "後でまた電話します", "ato de mata denwa shimasu",
  "後でまた電話します. Version plus soignée : 後ほどお電話します.",
  "留守番電話|rusuban denwa|répondeur; 携帯|keitai|téléphone portable; 間違えます|machigaemasu|se tromper; 聞こえます|kikoemasu|entendre (être audible)",
  alts=["あとでまたでんわします", "後でまたお電話します", "あとでまた電話します"])

U("La forme du dictionnaire")
a("Le fait de ... : こと", "La forme du dictionnaire est la forme neutre du verbe : 撮ります → 撮る. + こと = le fait de ...",
  "私の趣味は写真を撮ることです。", "Watashi no shumi wa shashin o toru koto desu.", "Quel est son passe-temps ?",
  ["Prendre des photos", "Regarder des photos", "Acheter des appareils photo"],
  "撮る + こと = le fait de prendre (des photos). Groupe 1 : -ります → -る, -きます → -く, -ぎます → -ぐ.",
  "〜こと|koto|le fait de (verbe → nom); 泳ぐ|oyogu|nager; 走る|hashiru|courir; 歌う|utau|chanter; 料理する|ryōri suru|cuisiner")
b("Savoir faire : ことができます", "Forme du dictionnaire + ことができます = pouvoir, savoir faire.",
  "私は漢字を少し読む ___ できます。", "Watashi wa kanji o sukoshi yomu ___ dekimasu.", "« Je sais lire un peu de kanji. » Que mets-tu ?",
  ["ことが", "のを", "ことを"],
  "読む + ことができます. Version courte : 読めます (forme potentielle), que tu croiseras souvent.",
  "できます|dekimasu|pouvoir, savoir faire; 漢字|kanji|kanji (caractère chinois); ひらがな|hiragana|hiragana; カタカナ|katakana|katakana; 運転|unten|conduite (voiture)")
c("Ton savoir-faire 3D", "Outil で + objet を + forme du dictionnaire + ことができます.",
  "Je sais fabriquer des pièces avec mon imprimante.", "プリンターで部品を作ることができます", "purintā de buhin o tsukuru koto ga dekimasu",
  "作る (つくる) = forme du dictionnaire de 作ります. 部品 (ぶひん) = pièce détachée.",
  "部品|buhin|pièce (détachée); 設計|sekkei|conception technique; 印刷|insatsu|impression; 材料|zairyō|matériau; 作る|tsukuru|fabriquer (forme du dictionnaire)",
  alts=["プリンターでぶひんをつくることができます"])

U("Comparer")
a("Plus ... que : より", "A は B より + adjectif = A est plus ... que B.",
  "電車はバスより便利です。", "Densha wa basu yori benri desu.", "Que compare-t-on ?",
  ["Le train est plus pratique que le bus.", "Le bus est plus pratique que le train.", "Le train est aussi pratique que le bus."],
  "より = que (dans une comparaison). Le japonais n'a pas de mot pour « plus » ici : より suffit.",
  "〜より|yori|que (comparaison); 軽い|karui|léger; 重い|omoi|lourd; 広い|hiroi|large, spacieux; 狭い|semai|étroit, petit (espace); 安全|anzen|sûr, sécurité")
b("Le plus : 一番", "Entre deux : A と B と どちらが〜 ? → A のほうが〜. Parmi plusieurs : 〜が一番〜.",
  "この中で、どれが ___ 安いですか。", "Kono naka de, dore ga ___ yasui desu ka.", "« Parmi celles-ci, laquelle est la moins chère ? » Que mets-tu ?",
  ["一番", "より", "ほうが"],
  "一番 (いちばん) = le plus. 一番安い = le meilleur marché. どれ = lequel parmi plusieurs, どちら = lequel des deux.",
  "一番|ichiban|le plus, numéro un; どちら|dochira|lequel (des deux) ?; どれ|dore|lequel (parmi plusieurs) ?; 〜のほうが|no hō ga|plutôt ..., davantage; 同じ|onaji|pareil, le même")
c("Comparer deux imprimantes", "前の = l'ancien (litt. celui d'avant). Adjectif en な sans な devant です.",
  "Cette imprimante est plus silencieuse que l'ancienne.", "このプリンターは前のより静かです", "kono purintā wa mae no yori shizuka desu",
  "前のより = que l'ancienne. 静か (しずか) = calme, silencieux.",
  "前の|mae no|l'ancien, le précédent; 性能|seinō|performances; 速度|sokudo|vitesse; 音|oto|bruit, son; 比べます|kurabemasu|comparer",
  alts=["このプリンターはまえのよりしずかです"])

U("Expériences")
a("Avoir déjà fait", "Forme en た = forme en て avec a : 登って → 登った. + ことがあります = avoir déjà fait.",
  "富士山に登ったことがあります。", "Fujisan ni nobotta koto ga arimasu.", "Que dit cette personne ?",
  ["J'ai déjà gravi le mont Fuji.", "Je veux gravir le mont Fuji.", "Je n'ai jamais vu le mont Fuji."],
  "登ったことがあります = j'ai déjà grimpé (une expérience de vie). La saison officielle d'ascension : juillet à début septembre.",
  "富士山|Fujisan|mont Fuji; 登ります|noborimasu|grimper, gravir; 〜たことがあります|ta koto ga arimasu|avoir déjà fait ...; 初めて|hajimete|pour la première fois; 一度も|ichido mo|jamais (avec négation)")
b("Jamais : ことがありません", "Au négatif, ことがありません = je n'ai jamais ... Le verbe reste à la forme en た.",
  "着物を ___ ことがありません。", "Kimono o ___ koto ga arimasen.", "« Je n'ai jamais porté de kimono. » Que mets-tu ?",
  ["着た", "着て", "着る"],
  "着ます (きます, porter un vêtement) → 着て → 着た. 着たことがありません = je n'en ai jamais porté.",
  "着物|kimono|kimono; 着ます|kimasu|porter, mettre (un haut, un kimono); 経験|keiken|expérience; 外国|gaikoku|pays étranger; お寺|otera|temple bouddhiste; 神社|jinja|sanctuaire shinto")
c("Pas encore le Japon", "行きます → 行って → 行った (exception).",
  "Je ne suis jamais allé au Japon.", "日本に行ったことがありません", "Nihon ni itta koto ga arimasen",
  "Variante : まだ日本に行ったことがありません (je n'y suis pas encore allé).",
  "まだ|mada|pas encore, encore; もう|mō|déjà; 一度|ichido|une fois; 〜回|kai|... fois (ex. 二回); 今度こそ|kondo koso|cette fois, c'est la bonne",
  alts=["にほんにいったことがありません", "まだ日本に行ったことがありません"])

U("Conseils et obligations")
a("Tu ferais mieux de", "Forme en た + ほうがいいです = tu ferais mieux de. Au négatif : ないほうがいいです.",
  "早く寝たほうがいいですよ。", "Hayaku neta hō ga ii desu yo.", "Quel conseil donne-t-on ?",
  ["Tu ferais mieux de te coucher tôt.", "Tu ne dois pas te coucher tôt.", "Tu t'es couché tôt."],
  "寝た (forme en た de 寝ます) + ほうがいい. Le よ final insiste gentiment.",
  "〜たほうがいい|ta hō ga ii|tu ferais mieux de ...; 早く|hayaku|tôt, vite; 無理|muri|impossible, trop dur; 休みます|yasumimasu|se reposer, prendre congé; 体|karada|corps, santé")
b("Il faut : なければなりません", "Obligation : forme en ない sans い + ければなりません. 出す → 出さない → 出さなければなりません.",
  "明日までに報告書を ___。", "Ashita made ni hōkokusho o ___.", "« Je dois rendre le rapport d'ici demain. » Que mets-tu ?",
  ["出さなければなりません", "出さないでください", "出してもいいです"],
  "出さなければなりません = je dois rendre. À l'oral, tu entendras le raccourci 出さないと.",
  "出します|dashimasu|rendre, sortir, envoyer; 報告書|hōkokusho|rapport (écrit); 〜なければなりません|nakereba narimasen|devoir, il faut; 〜なくてもいいです|nakute mo ii desu|pas besoin de ...; 必ず|kanarazu|absolument, sans faute")
c("Pas besoin de venir", "Forme en ない sans い + くてもいいです = pas besoin de. 来る → 来ない → 来なくてもいいです.",
  "Tu n'as pas besoin de venir demain.", "明日は来なくてもいいです", "ashita wa konakute mo ii desu",
  "来る (くる) devient 来ない (こない) : verbe irrégulier, comme する → しない.",
  "来る|kuru|venir (forme du dictionnaire); する|suru|faire (forme du dictionnaire); 心配|shinpai|inquiétude; 急ぎます|isogimasu|se dépêcher; 遅刻|chikoku|retard (au travail, en cours)",
  alts=["あしたはこなくてもいいです", "明日は来なくていいです"])

X("新宿で山手線に乗り換えます。", "Shinjuku de Yamanotesen ni norikaemasu.", "Que fait-on à Shinjuku ?", ["On change pour la ligne Yamanote.", "On descend du train.", "On achète un billet pour la Yamanote."])
X("東京から大阪まで新幹線で二時間半ぐらいかかります。", "Tōkyō kara Ōsaka made shinkansen de nijikan han gurai kakarimasu.", "Combien de temps dure le trajet ?", ["Environ 2 h 30", "Environ 2 h", "Environ 12 h 30"])
X("ここで写真を撮っても ___。", "Koko de shashin o totte mo ___.", "« Je peux prendre une photo ici ? » Que mets-tu ?", ["いいですか", "いけません", "ください"])
X("A：どうしましたか。B：昨日から頭が痛いんです。", "A: Dō shimashita ka. B: Kinō kara atama ga itai n desu.", "Qu'est-ce qui ne va pas chez B ?", ["Il a mal à la tête depuis hier.", "Il a eu mal à la tête hier seulement.", "Il a de la fièvre depuis hier."])
X("畳の上で靴を ___ はいけません。", "Tatami no ue de kutsu o ___ wa ikemasen.", "« Interdit de porter des chaussures sur le tatami. » Que mets-tu ?", ["履いて", "履き", "履く"])
X("ここで写真を撮らないでください。", "Koko de shashin o toranaide kudasai.", "Que te demande-t-on ?", ["Ne prends pas de photo ici.", "Prends une photo ici.", "Tu peux prendre une photo ici."])
X("この計画について、どう思いますか。", "Kono keikaku ni tsuite, dō omoimasu ka.", "Que demande-t-on ?", ["Ton avis sur ce plan", "La date de ce plan", "Qui a fait ce plan"])
X("締め切りは来週の月曜日です。", "Shimekiri wa raishū no getsuyōbi desu.", "Quelle est la date limite ?", ["Lundi prochain", "Ce lundi", "Lundi dernier"])
X("申し訳ありません。田中は今、席を外しております。", "Mōshiwake arimasen. Tanaka wa ima, seki o hazushite orimasu.", "Que t'apprend-on ?", ["Tanaka n'est pas à son poste pour le moment.", "Tanaka ne travaille pas aujourd'hui.", "Tanaka a quitté l'entreprise."])
X("私は泳ぐことができません。", "Watashi wa oyogu koto ga dekimasen.", "Que dit la personne ?", ["Je ne sais pas nager.", "Je n'aime pas nager.", "Je ne nage plus."])
X("A：紅茶とコーヒーと、どちらが好きですか。B：コーヒーのほうが好きです。", "A: Kōcha to kōhī to, dochira ga suki desu ka. B: Kōhī no hō ga suki desu.", "Que préfère B ?", ["Le café", "Le thé", "Les deux autant"])
X("この中で、どれが一番軽いですか。", "Kono naka de, dore ga ichiban karui desu ka.", "Que demande-t-on ?", ["Lequel est le plus léger ?", "Lequel est le plus lourd ?", "Lequel est le moins cher ?"])
X("お寺に行ったことがありますか。", "Otera ni itta koto ga arimasu ka.", "Que demande-t-on ?", ["Tu es déjà allé dans un temple ?", "Tu veux aller dans un temple ?", "Tu vas au temple demain ?"])
X("無理をしないほうがいいですよ。", "Muri o shinai hō ga ii desu yo.", "Quel conseil donne-t-on ?", ["Ne te force pas trop.", "Force-toi un peu plus.", "Tu ne peux pas le faire."])
X("会議に出なくてもいいです。", "Kaigi ni denakute mo ii desu.", "Que veut dire cette phrase ?", ["Tu n'as pas besoin d'aller à la réunion.", "Tu dois aller à la réunion.", "Tu ne peux pas aller à la réunion."])

# =====================================================================================
# NIVEAU 5 : conversation (N4) : forme neutre, nuances, raisons, projets, conditions, donner/recevoir, politesse pro
# =====================================================================================
grade(5, "Conversation", "Tenir une conversation simple et polie", "話", "--jp",
      "Tu passes de la forme polie à la forme neutre entre amis, tu nuances ton avis, tu expliques, tu racontes tes projets et tu demandes très poliment au travail. À la fin, tu tiens une vraie conversation simple. Examen final : 15 questions, 12 pour le diplôme.")

U("Parler entre amis")
a("La forme neutre", "Entre amis, on lâche -ます : 行きます → 行く, 食べます → 食べる, です → だ (ou rien).",
  "明日、映画行く？", "Ashita, eiga iku?", "Que demande l'ami ?",
  ["Tu vas au cinéma demain ?", "Tu es allé au cinéma hier ?", "On va au cinéma ce soir ?"],
  "行く + intonation montante = question familière. À l'oral, les particules (に, を) tombent souvent.",
  "うん|un|oui (familier); ううん|uun|non (familier); 行く|iku|aller (forme neutre); 食べる|taberu|manger (forme neutre); 見る|miru|voir, regarder (forme neutre); 〜だ|da|c'est (forme neutre de です)")
b("Le négatif neutre : ない", "Groupe 1 : 行く → 行かない, 飲む → 飲まない. Groupe 2 : 食べる → 食べない. する → しない, 来る → 来ない, ある → ない.",
  "今日はお酒 ___。", "Kyō wa osake ___.", "« Aujourd'hui, je ne bois pas d'alcool. » (entre amis) Que mets-tu ?",
  ["飲まない", "飲むない", "飲みない"],
  "飲む → 飲まない : on passe au son a, puis ない. Piège : ある → ない tout court.",
  "飲む|nomu|boire (forme neutre); 分かる|wakaru|comprendre (forme neutre); 分からない|wakaranai|je ne comprends pas (familier); ある|aru|il y a, avoir (forme neutre); ない|nai|il n'y a pas (forme neutre)")
c("Moi aussi !", "僕 (ぼく) = je, à l'oral décontracté, très courant chez les hommes. Entre potes : 俺 (おれ).",
  "Moi aussi, j'y vais !", "僕も行く", "boku mo iku",
  "僕も行く. Au bureau, reste sur 私も行きます.",
  "僕|boku|je, moi (décontracté); 君|kimi|tu (familier); 俺|ore|je, moi (très familier); すごい|sugoi|génial, incroyable; やばい|yabai|dingue (en bien ou en mal, familier)",
  alts=["ぼくもいく", "僕も行くよ"])

U("Raconter au passé neutre")
a("J'ai acheté", "Passé neutre = forme en た, la même que dans たことがあります. 買う → 買って → 買った.",
  "昨日、新しいフィラメントを買った。", "Kinō, atarashii firamento o katta.", "Qu'a fait la personne hier ?",
  ["Elle a acheté un nouveau filament.", "Elle va acheter du filament.", "Elle n'a pas acheté de filament."],
  "買った = j'ai acheté (familier). Poli : 買いました.",
  "フィラメント|firamento|filament (impression 3D); 買った|katta|j'ai acheté (familier); 行った|itta|je suis allé (familier); 寝た|neta|j'ai dormi (familier); 楽しかった|tanoshikatta|c'était sympa")
b("Je n'y suis pas allé", "Passé négatif neutre : ない → なかった. 行かない → 行かなかった.",
  "週末は道場に ___。", "Shūmatsu wa dōjō ni ___.", "« Ce week-end, je ne suis pas allé au dojo. » (entre amis) Que mets-tu ?",
  ["行かなかった", "行かないだった", "行きませんだった"],
  "ない se conjugue comme un adjectif en い : ない → なかった. Pour un nom : 雨だった (il a plu).",
  "〜なかった|nakatta|ne ... pas (passé familier); だった|datta|c'était (passé de だ); ずっと|zutto|tout le temps, depuis longtemps; ゆっくりした|yukkuri shita|je me suis reposé tranquillement")
c("Trop", "Verbe sans ます + すぎる = trop faire. 食べます → 食べすぎる → 食べすぎた.",
  "Hier, j'ai trop mangé.", "昨日食べすぎた", "kinō tabesugita",
  "食べすぎた = j'ai trop mangé. Ça marche aussi avec les adjectifs : 高すぎる = trop cher.",
  "〜すぎる|sugiru|trop (faire, être); 飲みすぎ|nomisugi|le fait de trop boire; 頑張った|ganbatta|j'ai fait de mon mieux; 遅くなった|osoku natta|il s'est fait tard",
  alts=["きのうたべすぎた", "昨日食べ過ぎた", "昨日食べすぎちゃった"])

U("Nuancer son avis")
a("Peut-être", "かもしれません = peut-être (une chance sur deux). でしょう = sans doute (plus sûr).",
  "明日は雨が降るかもしれません。", "Ashita wa ame ga furu kamo shiremasen.", "Que dit-on du temps demain ?",
  ["Il va peut-être pleuvoir.", "Il va sûrement pleuvoir.", "Il ne pleuvra pas."],
  "降る (forme neutre de 降ります) + かもしれません. Utile en réunion pour ne pas promettre trop vite.",
  "降る|furu|tomber (pluie, neige), forme neutre; 〜かもしれません|kamo shiremasen|peut-être; 〜でしょう|deshō|sans doute, probablement; たぶん|tabun|probablement; きっと|kitto|sûrement")
b("Je pense que c'est ...", "Avant と思います : forme neutre. Avec un nom ou un adjectif en な, on ajoute だ.",
  "その方法は危険 ___ と思います。", "Sono hōhō wa kiken ___ to omoimasu.", "« Je pense que cette méthode est dangereuse. » Que mets-tu ?",
  ["だ", "です", "な"],
  "危険だと思います. です ne se met jamais avant と思います, et な ne s'utilise que devant un nom.",
  "方法|hōhō|méthode, moyen; 危険|kiken|dangereux, danger; 必要|hitsuyō|nécessaire; 可能性|kanōsei|possibilité; 結果|kekka|résultat")
c("Approuver une idée", "Nom + だと思います.",
  "Je pense que c'est une bonne idée.", "いいアイデアだと思います", "ii aidea da to omoimasu",
  "いいアイデアだと思います. Pour réfléchir à voix haute avant de répondre : そうですね…",
  "アイデア|aidea|idée; 反対|hantai|contre, opposé; なるほど|naruhodo|je vois, effectivement; そうですね|sō desu ne|c'est vrai, voyons ...; 確かに|tashika ni|c'est vrai, certes",
  alts=["いいアイディアだと思います", "いいアイデアだとおもいます"])

U("Expliquer une raison")
a("Parce que : ので", "ので = parce que, ton neutre et poli, parfait pour s'excuser. から = parce que, plus direct.",
  "電車が遅れたので、会議に遅刻しました。", "Densha ga okureta node, kaigi ni chikoku shimashita.", "Pourquoi la personne est-elle en retard ?",
  ["Parce que le train avait du retard", "Parce qu'elle s'est levée tard", "Parce que la réunion a commencé tôt"],
  "La raison vient d'abord, puis ので, puis la conséquence. L'inverse du français « je suis en retard parce que ».",
  "〜ので|node|parce que (poli, explication); 〜から|kara|parce que (direct); 理由|riyū|raison; 遅れます|okuremasu|être en retard; 事故|jiko|accident")
b("Avec un nom : なので", "Nom ou adjectif en な + なので. Avec から : だから.",
  "今日は休み ___、ゆっくりします。", "Kyō wa yasumi ___, yukkuri shimasu.", "« Comme aujourd'hui c'est congé, je me repose. » Que mets-tu ?",
  ["なので", "ので", "だので"],
  "休みなので. Les verbes et adjectifs en い prennent ので directement : 痛いので.",
  "ゆっくりします|yukkuri shimasu|prendre son temps, se reposer; 都合|tsugō|disponibilité, convenance; 用事|yōji|engagement, une affaire à régler; 残業|zangyō|heures supplémentaires; 体調|taichō|forme physique, santé")
c("Décliner poliment", "行けません = je ne peux pas y aller (forme potentielle de 行く).",
  "J'ai un empêchement, donc je ne peux pas y aller.", "用事があるので行けません", "yōji ga aru node ikemasen",
  "用事があるので = comme j'ai un engagement. Pas besoin de détailler : c'est l'excuse polie universelle.",
  "行けません|ikemasen|je ne peux pas y aller; 来られません|koraremasen|je ne peux pas venir; 申し訳ありません|mōshiwake arimasen|je suis vraiment désolé (très poli); 急に|kyū ni|soudain, à l'improviste",
  alts=["ようじがあるのでいけません", "用事があるから行けません"])

U("Projets et intentions")
a("J'ai l'intention de", "Forme du dictionnaire + つもりです = avoir l'intention de. 予定です = c'est prévu (plus officiel).",
  "来年、日本へ行くつもりです。", "Rainen, Nihon e iku tsumori desu.", "Que dit la personne ?",
  ["J'ai l'intention d'aller au Japon l'an prochain.", "Je suis allé au Japon l'an dernier.", "Je ne veux pas aller au Japon."],
  "行くつもりです = j'ai l'intention d'y aller. Au négatif : 行かないつもりです.",
  "つもり|tsumori|intention; 予定|yotei|programme, ce qui est prévu; 来年|rainen|l'année prochaine; 去年|kyonen|l'année dernière; 今年|kotoshi|cette année")
b("J'envisage de : la forme volitive", "Forme volitive : 行く → 行こう, 食べる → 食べよう, する → しよう. + と思っています = j'envisage de.",
  "来月から新しいプロジェクトを ___ と思っています。", "Raigetsu kara atarashii purojekuto o ___ to omotte imasu.", "« J'envisage de lancer un nouveau projet le mois prochain. » Que mets-tu ?",
  ["始めよう", "始めた", "始めましょう"],
  "始める → 始めよう (volitif) + と思っています. ましょう ne va pas avant と思います : c'est une forme polie.",
  "始めます|hajimemasu|commencer (quelque chose); 来月|raigetsu|le mois prochain; 先月|sengetsu|le mois dernier; 〜ようと思っています|yō to omotte imasu|j'envisage de ...; 計画|keikaku|plan, projet")
c("Ton objectif", "受けます = passer (un examen). Forme du dictionnaire : 受ける.",
  "Je compte passer un examen de japonais l'an prochain.", "来年日本語の試験を受けるつもりです", "rainen nihongo no shiken o ukeru tsumori desu",
  "試験 (しけん) = examen. Le JLPT se dit 日本語能力試験 (にほんごのうりょくしけん).",
  "試験|shiken|examen; 受けます|ukemasu|passer (un examen), recevoir; 合格|gōkaku|réussite (à un examen); 頑張ります|ganbarimasu|faire de son mieux; 目標|mokuhyō|objectif",
  alts=["らいねんにほんごのしけんをうけるつもりです"])

U("Si et quand")
a("Une fois que : たら", "Forme en た + ら = si, quand (une fois que). 着いた → 着いたら.",
  "駅に着いたら、電話してください。", "Eki ni tsuitara, denwa shite kudasai.", "Quand faut-il appeler ?",
  ["Quand tu arrives à la gare", "Avant d'aller à la gare", "Si tu ne trouves pas la gare"],
  "着いたら = une fois arrivé. たら fait d'abord l'action 1, puis l'action 2.",
  "〜たら|tara|si, quand (une fois que); 着いたら|tsuitara|une fois arrivé; もし|moshi|si (renforce l'hypothèse); 時間があったら|jikan ga attara|si j'ai le temps; 終わったら|owattara|quand c'est fini")
b("Quand : とき", "Nom + のとき, adjectif en な + なとき, verbe ou adjectif en い + とき = quand, au moment où.",
  "子供 ___ とき、柔道をしていました。", "Kodomo ___ toki, jūdō o shite imashita.", "« Quand j'étais enfant, je faisais du judo. » Que mets-tu ?",
  ["の", "な", "が"],
  "子供のとき = quand j'étais enfant. 暇なとき = quand j'ai du temps, 寒いとき = quand il fait froid.",
  "とき|toki|quand, moment; 柔道|jūdō|judo; 若い|wakai|jeune; 暇なとき|hima na toki|quand j'ai du temps libre; 昔|mukashi|autrefois")
c("S'il pleut", "降る → 降った → 降ったら.",
  "S'il pleut, je reste à la maison.", "雨が降ったら家にいます", "ame ga futtara ie ni imasu",
  "雨が降ったら = s'il pleut. Pour un événement : 雨が降ったら中止です (annulé s'il pleut).",
  "降ったら|futtara|s'il pleut, s'il neige; 晴れたら|haretara|s'il fait beau; 中止|chūshi|annulation; 延期|enki|report; 天気予報|tenki yohō|prévisions météo",
  alts=["あめがふったらいえにいます", "雨が降ったらうちにいます"])

U("Donner et recevoir")
a("Recevoir : もらいます", "もらいます = recevoir. Celui qui donne prend に ou から.",
  "誕生日に友達から漫画をもらいました。", "Tanjōbi ni tomodachi kara manga o moraimashita.", "Que s'est-il passé ?",
  ["J'ai reçu un manga d'un ami pour mon anniversaire.", "J'ai offert un manga à un ami.", "J'ai acheté un manga pour mon anniversaire."],
  "友達から漫画をもらいました = un ami m'a donné un manga (litt. j'ai reçu de mon ami).",
  "もらいます|moraimasu|recevoir; あげます|agemasu|donner (à quelqu'un d'autre); くれます|kuremasu|donner (à moi); 誕生日|tanjōbi|anniversaire; プレゼント|purezento|cadeau")
b("Vers moi : くれます", "あげます = donner vers l'extérieur. くれます = quelqu'un me donne, à moi ou à mes proches.",
  "先輩がお土産を ___。", "Senpai ga omiyage o ___.", "« Mon senpai m'a offert un souvenir. » Que mets-tu ?",
  ["くれました", "あげました", "もらいました"],
  "Le cadeau vient vers moi : くれました. Avec もらいました, il faudrait dire 先輩に (de mon senpai), moi étant celui qui reçoit.",
  "先輩|senpai|aîné (au dojo, au travail); 後輩|kōhai|cadet, junior; お土産|omiyage|souvenir (cadeau de voyage); お礼|orei|remerciement; 〜てくれます|te kuremasu|faire ... pour moi")
c("Un collègue t'aide", "Verbe en て + くれました = quelqu'un a fait ... pour moi. Une marque de gratitude.",
  "Un collègue m'a aidé.", "同僚が手伝ってくれました", "dōryō ga tetsudatte kuremashita",
  "手伝って (aider, forme en て) + くれました. Sans くれました, la phrase sonne froide.",
  "〜てもらいます|te moraimasu|obtenir que quelqu'un fasse ...; 助かります|tasukarimasu|ça m'aide beaucoup, merci; 親切|shinsetsu|gentil, serviable; 感謝|kansha|gratitude",
  alts=["どうりょうがてつだってくれました"])

U("La data au travail")
a("Contrôler la qualité", "Le vocabulaire de ton métier : 移行 (migration), 品質 (qualité), plus quelques mots de contrôle.",
  "移行の前に、データの品質をチェックします。", "Ikō no mae ni, dēta no hinshitsu o chekku shimasu.", "Que fait-on avant la migration ?",
  ["On contrôle la qualité des données.", "On supprime les données.", "On achète un nouveau système."],
  "チェックします = vérifier. 移行の前に = avant la migration.",
  "チェック|chekku|vérification; 重複|chōfuku|doublon; 欠損|kesson|manque (donnée manquante); 項目|kōmoku|champ, rubrique; 件数|kensū|nombre d'enregistrements")
b("Oups : てしまいました", "Verbe en て + しまいました = c'est fait, et souvent on le regrette.",
  "古いデータが ___。", "Furui dēta ga ___.", "« Oups, les anciennes données ont disparu. » Que mets-tu ?",
  ["消えてしまいました", "消えてしまいます", "消してしまいました"],
  "消えます = disparaître (avec が). 消します = effacer (quelqu'un efface quelque chose を). Ici, les données sont le sujet : 消えて.",
  "消えます|kiemasu|disparaître, s'éteindre; 消します|keshimasu|effacer, éteindre; 〜てしまいました|te shimaimashita|(oups) c'est fait; バックアップ|bakkuappu|sauvegarde; 復元|fukugen|restauration")
c("Les chiffres ne collent pas", "合います = correspondre. Ta phrase de réconciliation de données.",
  "Les chiffres ne correspondent pas.", "数字が合いません", "sūji ga aimasen",
  "数字が合いません. Pour enchaîner : 原因を調べます (je cherche la cause).",
  "数字|sūji|chiffres; 合います|aimasu|correspondre, concorder; 原因|gen'in|cause; 不具合|fuguai|anomalie, bug; 調査|chōsa|enquête, analyse",
  alts=["すうじがあいません"])

U("Manga et 3D")
a("Tout en : ながら", "Verbe sans ます + ながら = tout en faisant. L'action principale vient à la fin.",
  "音楽を聞きながら、模型を作ります。", "Ongaku o kikinagara, mokei o tsukurimasu.", "Que fait la personne ?",
  ["Elle fabrique des maquettes en écoutant de la musique.", "Elle écoute de la musique après les maquettes.", "Elle achète des maquettes et de la musique."],
  "聞きながら = en écoutant. 模型 (もけい) = maquette, modèle réduit.",
  "〜ながら|nagara|tout en (faisant); 模型|mokei|maquette, modèle réduit; 作品|sakuhin|œuvre, création; 色|iro|couleur; 塗ります|nurimasu|peindre, enduire")
b("Et en plus : し", "Pour aligner des raisons : forme neutre + し. Nom ou adjectif en な : だし.",
  "このプリンターは静かだ ___、速いし、おすすめです。", "Kono purintā wa shizuka da ___, hayai shi, osusume desu.", "Que mets-tu pour aligner les qualités ?",
  ["し", "から", "ので"],
  "静かだし、速いし = elle est silencieuse, et en plus rapide. Parfait pour défendre un choix.",
  "〜し|shi|et en plus (aligne des raisons); 作者|sakusha|auteur; 新刊|shinkan|nouveau volume, nouveauté; 続き|tsuzuki|la suite; 連載|rensai|publication en feuilleton")
c("Vendre tes créations", "Verbe sans ます + たいです : 売ります → 売りたいです.",
  "Je voudrais vendre mes créations en ligne.", "自分の作品をネットで売りたいです", "jibun no sakuhin o netto de uritai desu",
  "自分の (じぶんの) = mes propres. ネットで = en ligne.",
  "自分|jibun|soi-même; ネット|netto|internet, en ligne; 売ります|urimasu|vendre; 注文|chūmon|commande; 送料|sōryō|frais de port",
  alts=["じぶんのさくひんをネットでうりたいです"])

U("Politesse au travail")
a("Partir avant les autres", "Au Japon, on ne quitte pas le bureau en silence : il y a une formule pour ça.",
  "お疲れさまでした。お先に失礼します。", "Otsukaresama deshita. Osaki ni shitsurei shimasu.", "Quand dit-on ça ?",
  ["En quittant le bureau avant les collègues", "En arrivant le matin", "En commençant une réunion"],
  "お先に失礼します = je pars avant vous, excusez-moi. Réponse : お疲れさまでした.",
  "お疲れさまです|otsukaresama desu|bon travail, salut (entre collègues); お先に失礼します|osaki ni shitsurei shimasu|je pars avant vous, excusez-moi; ご苦労さま|gokurōsama|merci pour ta peine (d'un supérieur); 失礼|shitsurei|impolitesse, pardon; 退社|taisha|départ du bureau")
b("Pourriez-vous ... ?", "Verbe en て + いただけますか = pourriez-vous ... ? Plus poli que てください.",
  "もう一度説明して ___。", "Mō ichido setsumei shite ___.", "« Pourriez-vous réexpliquer encore une fois ? » Que mets-tu ?",
  ["いただけますか", "いただきますか", "いただきます"],
  "いただけますか = pourriez-vous (litt. puis-je recevoir de vous ...). Entre collègues proches : 〜てもらえますか.",
  "〜ていただけますか|te itadakemasu ka|pourriez-vous ... ?; 〜てもらえますか|te moraemasu ka|tu pourrais ... ? (moins formel); 恐れ入りますが|osoreirimasu ga|navré de vous déranger, mais; ご確認ください|gokakunin kudasai|merci de vérifier; 至急|shikyū|urgent")
c("Ta décision", "Forme du dictionnaire + ことにしました = j'ai décidé de (ma décision à moi).",
  "J'ai décidé d'étudier le japonais tous les jours.", "毎日日本語を勉強することにしました", "mainichi nihongo o benkyō suru koto ni shimashita",
  "ことにしました = j'ai pris la décision. Ce que tu fais déjà avec cette appli.",
  "〜ことにしました|koto ni shimashita|j'ai décidé de ...; 勉強|benkyō|étude, travail scolaire; 続けます|tsuzukemasu|continuer; これからも|korekara mo|à l'avenir aussi; また会いましょう|mata aimashō|on se revoit !",
  alts=["まいにちにほんごをべんきょうすることにしました"])

X("A：明日、飲みに行く？B：ううん、行かない。", "A: Ashita, nomi ni iku? B: Uun, ikanai.", "Que répond B ?", ["Non, il n'y va pas.", "Oui, il y va.", "Il ne sait pas encore."])
X("昨日は疲れたから、早く寝た。", "Kinō wa tsukareta kara, hayaku neta.", "Que s'est-il passé hier ?", ["Fatigué, il s'est couché tôt.", "Il s'est couché tard, il est fatigué.", "Il n'a pas dormi."])
X("この問題は来週までに解決できないかもしれません。", "Kono mondai wa raishū made ni kaiketsu dekinai kamo shiremasen.", "Que dit-on du problème ?", ["Il ne sera peut-être pas résolu d'ici la semaine prochaine.", "Il sera sûrement résolu la semaine prochaine.", "Il est déjà résolu."])
X("あのみせは おいしい ___ おもいます。", "Ano mise wa oishii ___ omoimasu.", "« Je pense que ce resto est bon. » Que mets-tu ?", ["と", "だと", "です"])
X("頭が痛いので、今日は休みます。", "Atama ga itai node, kyō wa yasumimasu.", "Pourquoi la personne prend-elle congé ?", ["Elle a mal à la tête.", "Elle part en voyage.", "Elle a trop de travail."])
X("夏休みに北海道を旅行する予定です。", "Natsuyasumi ni Hokkaidō o ryokō suru yotei desu.", "Quel est le projet ?", ["Voyager à Hokkaido pendant les vacances d'été", "Quitter Hokkaido cet été", "Travailler à Hokkaido cet hiver"])
X("週末は部屋を掃除 ___ と思っています。", "Shūmatsu wa heya o sōji ___ to omotte imasu.", "« Ce week-end, j'envisage de faire le ménage. » Que mets-tu ?", ["しよう", "した", "しましょう"])
X("仕事が終わったら、ジムに行きます。", "Shigoto ga owattara, jimu ni ikimasu.", "Quand va-t-il à la salle de sport ?", ["Après le travail", "Avant le travail", "Pendant la pause"])
X("ひまなとき、なにを しますか。", "Hima na toki, nani o shimasu ka.", "Que demande-t-on ?", ["Ce que tu fais quand tu es libre", "Quand tu es libre", "Si tu es libre maintenant"])
X("妹が誕生日にケーキを作ってくれました。", "Imōto ga tanjōbi ni kēki o tsukutte kuremashita.", "Que s'est-il passé ?", ["Ma petite sœur m'a fait un gâteau pour mon anniversaire.", "J'ai fait un gâteau pour ma petite sœur.", "Ma petite sœur a acheté un gâteau."])
X("せんせいに ほんを ___。", "Sensei ni hon o ___.", "« J'ai reçu un livre du sensei. » Que mets-tu ?", ["もらいました", "くれました", "あげました"])
X("顧客データに重複がたくさんあります。", "Kokyaku dēta ni chōfuku ga takusan arimasu.", "Quel est le problème ?", ["Il y a beaucoup de doublons dans les données clients.", "Il manque beaucoup de clients.", "Les clients ont trop de données."])
X("ファイルを間違えて消してしまいました。", "Fairu o machigaete keshite shimaimashita.", "Que s'est-il passé ?", ["J'ai effacé le fichier par erreur.", "Le fichier a été sauvegardé.", "J'ai envoyé le mauvais fichier."])
X("テレビを見ながら、ご飯を食べます。", "Terebi o minagara, gohan o tabemasu.", "Que fait la personne ?", ["Elle mange en regardant la télé.", "Elle regarde la télé après le repas.", "Elle ne mange jamais devant la télé."])
X("すみません、この書類を確認していただけますか。", "Sumimasen, kono shorui o kakunin shite itadakemasu ka.", "Que demande-t-on ?", ["De vérifier ce document (très poliment)", "De rédiger ce document", "De jeter ce document"])

# =====================================================================================
# Vérifications
# =====================================================================================
errors, warnings = [], []
HIRA = "\u3041-\u309F"
KATA = "\u30A0-\u30FF"
KANJI = "\u4E00-\u9FFF\u3005"
JPUNCT = "、。！？「」・ー〜（）：　…"
RE_JP = re.compile(f"^[{HIRA}{KATA}{KANJI}{re.escape(JPUNCT)}]+$")
RE_KANJI = re.compile(f"[{KANJI}]")
RE_HIRA_ONLY = re.compile(f"^[{HIRA}{re.escape(JPUNCT)} ]+$")
RE_ROMAJI = re.compile(r"^[A-Za-zāēīōūĀĒĪŌŪ][A-Za-zāēīōūĀĒĪŌŪ ,.?!':]*$")

# --- kana → romaji (Hepburn), pour vérifier la cohérence des champs r / exr ---
K = dict(zip("あいうえおかきくけこがぎぐげごさしすせそざじずぜぞたちつてとだぢづでどなにぬねのはひふへほばびぶべぼぱぴぷぺぽまみむめもやゆよらりるれろわをんゔぁぃぅぇぉ",
             "a i u e o ka ki ku ke ko ga gi gu ge go sa shi su se so za ji zu ze zo ta chi tsu te to da ji zu de do na ni nu ne no ha hi fu he ho ba bi bu be bo pa pi pu pe po ma mi mu me mo ya yu yo ra ri ru re ro wa o n vu a i u e o".split()))
PARTICLE_ALT = {"は": ["ha", "wa"], "へ": ["he", "e"], "を": ["o", "wo"]}

def to_hira(s):
    return "".join(chr(ord(ch) - 0x60) if "\u30A1" <= ch <= "\u30F6" else ch for ch in s)

def kana_variants(s):
    s = to_hira(s)
    toks = []  # liste de listes d'alternatives
    i = 0
    while i < len(s):
        ch = s[i]
        nxt = s[i + 1] if i + 1 < len(s) else ""
        if ch in "ゃゅょ":  # isolé (ne devrait pas arriver)
            toks.append(["y" + {"ゃ": "a", "ゅ": "u", "ょ": "o"}[ch]]); i += 1; continue
        if ch == "っ":
            toks.append(["@"]); i += 1; continue
        if ch == "ー":
            toks.append(["-"]); i += 1; continue
        if ch not in K:
            toks.append([" "]); i += 1; continue
        base = K[ch]
        if nxt in "ゃゅょ" and nxt:
            v = {"ゃ": "a", "ゅ": "u", "ょ": "o"}[nxt]
            stem = base[:-1]
            toks.append([stem + v if stem in ("sh", "ch", "j") else stem + "y" + v]); i += 2; continue
        if nxt in "ぁぃぅぇぉ" and nxt:
            v = K[nxt]
            stem = "w" if ch == "う" else base[:-1]
            toks.append([stem + v]); i += 2; continue
        toks.append(PARTICLE_ALT.get(ch, [base])); i += 1
    outs = []
    for combo in itertools.product(*toks):
        o = ""
        for j, t in enumerate(combo):
            if t == "@":
                continue
            if j and combo[j - 1] == "@":
                o += ("t" if t.startswith("ch") else t[0]) + t
            elif t == "-":
                o += (re.findall("[aeiou]", o) or ["a"])[-1]
            else:
                o += t
        outs.append(o)
        if len(outs) > 400:
            break
    return outs

def norm_romaji(s):
    s = s.lower()
    for m, d in (("ā", "aa"), ("ē", "ee"), ("ī", "ii"), ("ō", "oo"), ("ū", "uu")):
        s = s.replace(m, d)
    s = re.sub("[^a-z]", "", s)
    prev = None
    while prev != s:
        prev = s
        for x, y in (("ou", "o"), ("oo", "o"), ("uu", "u"), ("aa", "a"), ("ee", "e"), ("ii", "i")):
            s = s.replace(x, y)
    return s

try:
    import pykakasi  # optionnel
    KKS = pykakasi.kakasi()
except Exception:
    KKS = None

def check_romaji(jp, r, tag):
    jp = jp.replace("___", " ").replace("A：", "").replace("B：", "")
    r2 = r.replace("___", " ").replace("A:", "").replace("B:", "")
    if RE_KANJI.search(jp):
        if not KKS:
            return
        jp = "".join(x["hira"] for x in KKS.convert(jp))
        bucket = warnings
    else:
        bucket = errors
    want = norm_romaji(r2)
    if not any(norm_romaji(v) == want for v in kana_variants(jp)):
        bucket.append(f"{tag}: romaji « {r} » ne correspond pas à « {jp} » ({norm_romaji(kana_variants(jp)[0])} ≠ {want})")

def jp_text(s):
    return s.replace("___", "").replace(" ", "").replace("A：", "").replace("B：", "")

def load_known():
    known = set()
    for f in ("langs.js", "content.js"):
        src = open(os.path.join(ROOT, "data", f), encoding="utf-8").read()
        m = re.search(r"\bjp:\s*\[(.*?)\]", src, re.S)
        known |= set(re.findall(r'w:\s*"([^"]+)"', m.group(1)))
    return known

KNOWN = load_known()
seen_w = {}
seen_ids = set()
for g in GRADES:
    n = g["n"]
    G = f"niveau {n}"
    if len(g["levels"]) != 10: errors.append(f"{G}: {len(g['levels'])} unités au lieu de 10")
    if len(g["lessons"]) != 30: errors.append(f"{G}: {len(g['lessons'])} leçons au lieu de 30")
    if len(g["exam"]) != 15: errors.append(f"{G}: {len(g['exam'])} items d'examen au lieu de 15")
    for lv in range(1, 11):
        kinds = [x["kind"] for x in g["lessons"] if x["lv"] == lv]
        if kinds != ["a", "b", "c"]: errors.append(f"{G} unité {lv}: leçons {kinds} au lieu de a, b, c")
    nwords = 0
    lesson_ex = set()
    lesson_qo = set()
    for x in g["lessons"]:
        x["id"] = f"jp{n}{x['lv']:02d}{x['kind']}"
        tag = x["id"]
        if x["id"] in seen_ids: errors.append(f"{tag}: id en double")
        seen_ids.add(x["id"])
        if x["kind"] in "ab":
            if not x.get("quiz"): errors.append(f"{tag}: doit être un QCM")
            if len(x["options"]) != 3 or len(set(x["options"])) != 3: errors.append(f"{tag}: il faut 3 options distinctes")
            if x["answer"] not in range(len(x["options"])): errors.append(f"{tag}: answer invalide")
            if x["kind"] == "b" and "___" in x["ex"] and "___" not in x["exr"]: errors.append(f"{tag}: trou absent du romaji")
            if not RE_JP.match(jp_text(x["ex"])): errors.append(f"{tag}: ex contient autre chose que du japonais : {x['ex']}")
            if not RE_ROMAJI.match(x["exr"].replace("___", "x")): errors.append(f"{tag}: exr pas en lettres latines : {x['exr']}")
            check_romaji(x["ex"], x["exr"], tag + " ex")
            lesson_ex.add(x["ex"]); lesson_qo.add((x["q"], tuple(sorted(x["options"]))))
            jptexts = [x["ex"]] + [o for o in x["options"] if re.search(f"[{HIRA}{KATA}{KANJI}]", o)]
        else:
            if not x.get("speak"): errors.append(f"{tag}: doit être un oral")
            if not RE_JP.match(x["target"]): errors.append(f"{tag}: target contient autre chose que kana/kanji/ponctuation japonaise : {x['target']}")
            if not RE_ROMAJI.match(x["r"]): errors.append(f"{tag}: r pas en lettres latines : {x['r']}")
            check_romaji(x["target"], x["r"], tag + " target")
            if n <= 2 and RE_KANJI.search(x["target"]) and not any(not RE_KANJI.search(al) for al in x["alts"]):
                errors.append(f"{tag}: target avec kanji au niveau {n} sans variante en kana dans alts")
            if x["target"] in x["alts"]: errors.append(f"{tag}: target répétée dans alts")
            jptexts = []
        ws = x["words"]
        if not 4 <= len(ws) <= 8: errors.append(f"{tag}: {len(ws)} mots (il en faut 4 à 8)")
        for w in ws:
            nwords += 1
            if not w.get("r") or not w.get("f"): errors.append(f"{tag}: mot sans r ou f : {w}")
            if w["w"] in seen_w: errors.append(f"{tag}: mot « {w['w']} » déjà introduit en {seen_w[w['w']]}")
            if w["w"] in KNOWN: errors.append(f"{tag}: mot « {w['w']} » déjà dans langs.js/content.js")
            seen_w[w["w"]] = tag
            if not RE_JP.match(w["w"]): errors.append(f"{tag}: mot pas en japonais : {w['w']}")
            if not RE_ROMAJI.match(w["r"]): errors.append(f"{tag}: romaji du mot pas en lettres latines : {w['r']}")
            check_romaji(w["w"], w["r"], f"{tag} mot {w['w']}")
            if n == 1 and not RE_HIRA_ONLY.match(w["w"]): errors.append(f"{tag}: au niveau 1, les mots sont en hiragana : {w['w']}")
            jptexts.append(w["w"])
        if n <= 2:
            for s in jptexts:
                if RE_KANJI.search(s): errors.append(f"{tag}: kanji au niveau {n} (réservés au niveau 3+) : {s}")
    g["nwords"] = nwords
    for i, x in enumerate(g["exam"]):
        tag = f"{G} examen {i + 1}"
        if len(x["options"]) != 3 or len(set(x["options"])) != 3: errors.append(f"{tag}: il faut 3 options distinctes")
        if x["ex"] in lesson_ex: errors.append(f"{tag}: ex identique à une leçon")
        if (x["q"], tuple(sorted(x["options"]))) in lesson_qo: errors.append(f"{tag}: question identique à une leçon")
        if x["ex"]:
            if not RE_JP.match(jp_text(x["ex"])): errors.append(f"{tag}: ex contient autre chose que du japonais : {x['ex']}")
            if not RE_ROMAJI.match(x["exr"].replace("___", "x")): errors.append(f"{tag}: exr pas en lettres latines")
            check_romaji(x["ex"], x["exr"], tag)
            if n <= 2 and RE_KANJI.search(x["ex"]): errors.append(f"{tag}: kanji au niveau {n}")
    if len(set(x["ex"] for x in g["exam"])) != len(g["exam"]): errors.append(f"{G}: deux items d'examen identiques")
    exam_ex = set(x["ex"] for x in g["exam"])
    for i, x in enumerate(g["drill"]):
        tag = f"{G} entraînement {i + 1}"
        if len(x["options"]) != 3 or len(set(x["options"])) != 3: errors.append(f"{tag}: il faut 3 options distinctes")
        if not x.get("explain"): errors.append(f"{tag}: explication manquante")
        if x["ex"] in lesson_ex or x["ex"] in exam_ex: errors.append(f"{tag}: ex identique à une leçon ou à l'examen")
        if (x["q"], tuple(sorted(x["options"]))) in lesson_qo: errors.append(f"{tag}: question identique à une leçon")
        if not RE_JP.match(jp_text(x["ex"])): errors.append(f"{tag}: ex contient autre chose que du japonais : {x['ex']}")
        if not RE_ROMAJI.match(x["exr"].replace("___", "x")): errors.append(f"{tag}: exr pas en lettres latines")
        if "___" in x["ex"] and "___" not in x["exr"]: errors.append(f"{tag}: trou absent du romaji")
        check_romaji(x["ex"], x["exr"], tag)
        if n <= 2 and RE_KANJI.search(x["ex"] + "".join(x["options"])): errors.append(f"{tag}: kanji au niveau {n}")
    if len(set(x["ex"] for x in g["drill"])) != len(g["drill"]): errors.append(f"{G}: deux items d'entraînement identiques")

blob = json.dumps([g for g in GRADES], ensure_ascii=False)
if "—" in blob or "–" in blob: errors.append("tiret long ou demi-cadratin dans le contenu")
for g in GRADES:
    for fld in ("name", "verb", "intro"):
        if not g[fld]: errors.append(f"niveau {g['n']}: {fld} vide")

if warnings:
    print("Avertissements (lecture des kanji par pykakasi, à relire) :")
    print("\n".join("  " + w for w in warnings))
if errors:
    print("\n".join(errors)); sys.exit(1)

# =====================================================================================
# Lecture pour un Européen (demandé par João le 2026-12-10 : « je ne sais pas lire le japonais »)
# Chaque morceau de japonais dans un titre, un texte, une question, un choix ou une explication reçoit
# sa lecture en lettres latines entre parenthèses : « は (wa) », « おやすみなさい (oyasuminasai) ».
# Source des lectures : d'abord les mots et phrases du cursus (romaji écrit à la main et vérifié plus haut),
# puis un convertisseur Hepburn des kana (particules は/を/へ = wa/o/e), et pykakasi pour un kanji isolé.
# =====================================================================================
_K = {}
for _row in ("あいうえお a i u e o|かきくけこ ka ki ku ke ko|さしすせそ sa shi su se so|たちつてと ta chi tsu te to|なにぬねの na ni nu ne no|"
             "はひふへほ ha hi fu he ho|まみむめも ma mi mu me mo|やゆよ ya yu yo|らりるれろ ra ri ru re ro|わを wa o|ん n|"
             "がぎぐげご ga gi gu ge go|ざじずぜぞ za ji zu ze zo|だぢづでど da ji zu de do|ばびぶべぼ ba bi bu be bo|ぱぴぷぺぽ pa pi pu pe po|"
             "ぁぃぅぇぉ a i u e o|ゔ vu").split("|"):
    _ks, *_rs = _row.split(" ")
    for _c, _r in zip(_ks, _rs): _K[_c] = _r
_Y = {"ゃ": "a", "ゅ": "u", "ょ": "o"}
_MAC = {"a": "ā", "i": "ī", "u": "ū", "e": "ē", "o": "ō"}
def _hira(s): return "".join(chr(ord(c) - 0x60) if "ァ" <= c <= "ヶ" else c for c in s)
def kana_romaji(s):
    s = _hira(s); out = ""; i = 0; dbl = False
    while i < len(s):
        c = s[i]; nx = s[i + 1] if i + 1 < len(s) else ""
        if c == "っ": dbl = True; i += 1; continue
        if c == "ー":
            if out and out[-1] in _MAC: out = out[:-1] + _MAC[out[-1]]
            i += 1; continue
        if c not in _K: out += c; i += 1; continue
        r = _K[c]
        if nx in _Y and r.endswith("i") and c not in "いぃ":
            base = r[:-1]; r = (base if base in ("sh", "ch", "j") else base + "y") + _Y[nx]; i += 1
        if dbl and r: r = ("t" + r) if r.startswith("ch") else r[0] + r; dbl = False
        if c == "う" and out.endswith(("o", "u")) and not out.endswith(("ō", "ū")): out = out[:-1] + ("ō" if out.endswith("o") else "ū"); i += 1; continue
        if c == "お" and out.endswith("o") and not dbl: out = out[:-1] + "ō"; i += 1; continue
        out += r; i += 1
    return out

RE_JPRUN = re.compile(r"[぀-ヿ一-鿿々〜～]+(?:[ 　]?[぀-ヿ一-鿿々〜～]+)*")
_DICT = {}
def _norm(w): return re.sub(r"[\s。、！？!?.,・「」〜～]", "", w)
def _rnorm(r): return re.sub(r"[。、！？!?.,]", "", r).strip().lower().replace("  ", " ")
for _g in GRADES:
    for _x in _g["lessons"]:
        for _w in _x["words"]: _DICT.setdefault(_norm(_w["w"]), _rnorm(_w["r"]))
        if _x["kind"] in "ab" and "___" not in _x["ex"]: _DICT.setdefault(_norm(_x["ex"]), _rnorm(_x["exr"]))
        if _x["kind"] == "c": _DICT.setdefault(_norm(_x["target"]), _rnorm(_x["r"]))
    for _x in _g["exam"]:
        if _x["ex"] and "___" not in _x["ex"]: _DICT.setdefault(_norm(_x["ex"]), _rnorm(_x["exr"]))
for _w, _r in {"です": "desu", "ます": "masu", "ません": "masen", "ですか": "desu ka", "ください": "kudasai", "か": "ka", "ね": "ne", "よ": "yo",
               "も": "mo", "の": "no", "に": "ni", "で": "de", "と": "to", "が": "ga", "から": "kara", "まで": "made", "じん": "jin", "ご": "go", "ございます": "gozaimasu", "おはよう": "ohayō",
               "います": "imasu", "ました": "mashita", "でした": "deshita", "ましょう": "mashō", "ない": "nai", "て": "te", "た": "ta"}.items():
    _DICT.setdefault(_w, _r)
_DICT.pop("", None)
_MAXW = max(len(k) for k in _DICT)
try:
    import pykakasi as _pk; _KK = _pk.kakasi()
except Exception:
    _KK = None
def _kanji_reading(s):
    if not _KK: return s
    return "".join(kana_romaji(t["hira"]) for t in _KK.convert(s))
PARTICLE = {"は": "wa", "を": "o", "へ": "e"}
KANJI_GUESS = []
# Lectures que pykakasi se trompe (contexte du cursus), en kana ou déjà en romaji.
FIX = {"ご飯": "ごはん", "日本": "にほん", "人": "じん", "来週": "らいしゅう", "週末": "しゅうまつ", "大阪": "おおさか", "止まりて": "とまりて", "後ほどお電話します": "nochihodo odenwa shimasu"}
def jp_romaji(run):
    s = _norm(run)
    if s in _DICT: return _DICT[s]
    if s in PARTICLE: return PARTICLE[s]
    if s in FIX: return FIX[s]
    if RE_KANJI.search(s) and _KK:
        KANJI_GUESS.append(s)
        # Découpage en mots : un kanji ou un katakana ouvre un mot, une particule est un mot à part, les terminaisons en kana restent collées.
        P1 = set("がをはもとのにでへか")
        words = []; prevk = False; glue = False
        for t in _KK.convert(s):
            o, h = t["orig"], FIX.get(t["orig"], t["hira"])
            kan = bool(RE_KANJI.search(o)); kata = bool(re.search("[ァ-ヶ]", o))
            if words and words[-1] in ("お", "ご"):
                words[-1] += h; glue = True
            elif not kan and not kata and o in P1 and (words or len(s) > 1):
                words.append("#" + o); glue = False
            elif not kan and not kata and prevk and len(h) > 1 and h[0] in P1 and not h.startswith(("です", "でし", "では", "でき", "にく", "とき", "のど", "もら", "のに", "かっ", "から", "かも", "がっ")):
                words += ["#" + h[0], h[1:]]; glue = True
            elif kan or kata or not words or o in ("お", "ご") or not glue:
                words.append(h); glue = o not in ("お", "ご") or True
            else:
                words[-1] += h
            prevk = kan
            if o in ("お", "ご"): glue = True
        # っ en fin de mot : il double la consonne du mot suivant collé
        out = []
        for w in words:
            if w.startswith("#"): out.append(PARTICLE.get(w[1:], kana_romaji(w[1:])))
            elif re.match("[a-zāīūēō' ]+$", w): out.append(w)
            else: out.append(kana_romaji(w))
        res = " ".join(x for x in out if x)
        res = re.sub(r"(?<=[a-zāīūēō])(desu|deshita|kudasai|koto ?ga ?arimasu|koto ?ga ?arimasen)\b", r" \1", res)
        return res.replace("kotogaarimas", "koto ga arimas")
    toks = []; i = 0; raw = ""
    def flush():
        nonlocal raw
        if raw:
            toks.append(kana_romaji(raw) if not RE_KANJI.search(raw) else _kanji_reading(raw)); raw = ""
    while i < len(s):
        hit = None
        for L in range(min(_MAXW, len(s) - i), 1, -1):
            if s[i:i + L] in _DICT: hit = s[i:i + L]; break
        if hit: flush(); toks.append(_DICT[hit]); i += len(hit); continue
        c = s[i]
        if c in PARTICLE and ((toks and not raw) or (i + 1 == len(s) and len(raw) >= 2)):
            flush(); toks.append(PARTICLE[c]); i += 1; continue
        raw += c; i += 1
    flush()
    return _join(toks)
def _join(toks):
    # les morceaux d'un même mot sont collés (kaite imasu → kaiteimasu serait illisible, on garde l'espace avant les particules et です/ます seuls)
    out = ""
    for t in [t for t in toks if t]:
        sep = " " if out and (t in ("wa", "o", "e", "ni", "de", "ga", "mo", "no", "to", "ka", "desu", "kudasai") or " " in t or " " in out[-12:] and False) else ""
        out += sep + t
    return out.strip()
RE_RUN2 = re.compile(r"[\u3040-\u30ff\u4e00-\u9fff々〜～・]+(?:[ 　][\u3040-\u30ff\u4e00-\u9fff々〜～・]+)*")
def _lat(x): return re.sub(r"[^a-zāīūēō]", "", x.lower())
def readable(text):
    """Ajoute la lecture après chaque morceau de japonais d'un texte en français."""
    if not text or not RE_RUN2.search(text): return text
    out, pos = [], 0
    for m in RE_RUN2.finditer(text):
        if m.start() < pos: continue
        run = m.group(0).strip("・ ")
        if not run or not re.search(r"[\u3040-\u30ff\u4e00-\u9fff]", run): continue
        rest = text[m.end():]
        rom = jp_romaji(run.replace("・", ""))
        eq = re.match(r"\s?=\s?([A-Za-zāīūēō・ ]+)", rest)
        if eq and _lat(eq.group(1)).startswith(_lat(rom)[:4]): continue          # « お・や・す・み = o・ya・su・mi » : déjà lu
        pr = re.match(r"\s?[（(]\s?(lu |se lit )?([A-Za-zāīūēō][^)）]*)", rest)
        if pr and (pr.group(1) or _lat(pr.group(2)).startswith(_lat(rom)[:3])): continue  # « へ (lu e) » : déjà lu
        par = re.match(r"\s?[（(](" + RE_RUN2.pattern + r")[)）]", rest)
        out.append(text[pos:m.end()])
        if par:
            out.append(f" ({par.group(1)}, {jp_romaji(par.group(1))})"); pos = m.end() + par.end()
        else:
            out.append(f" ({rom})"); pos = m.end()
    out.append(text[pos:])
    return "".join(out)
def readable_ex(text):
    # Les mots en romaji déjà présents (« お・や・す・み = o・ya・su・mi ») ne sont pas touchés : le motif ci-dessus évite ce qui est suivi de = ou (.
    return readable(text)

# =====================================================================================
# Export JS
# =====================================================================================
def lesson_out(x, n):
    R = readable
    d = dict(id=x["id"], lv=x["lv"], title=R(x["title"]))
    if x["kind"] in "ab":
        d.update(quiz=True, base=R(x["base"]), ex=x["ex"], exr=x["exr"], q=R(x["q"]), options=[R(o) for o in x["options"]], answer=x["answer"], explain=R(x["explain"]))
    else:
        d.update(speak=True, base=R(x["base"]), fr=x["fr"], target=x["target"])
        if x["alts"]: d["alts"] = x["alts"]
        d.update(r=x["r"], explain=R(x["explain"]))
    d["words"] = x["words"]
    return d

def exam_out(x, n):
    d = {}
    if x["ex"]:
        d["ex"] = x["ex"]
        # 2026-12-10 (João ne lit pas les kana) : la lecture en lettres latines est toujours affichée, examen compris.
        d["exr"] = x["exr"]
    d.update(q=readable(x["q"]), options=[readable(o) for o in x["options"]], answer=x["answer"])
    return d

out_grades = [dict(n=g["n"], key=g["key"], name=g["name"], verb=g["verb"], kanji=g["kanji"], color=g["color"], levels=g["levels"],
                   intro=g["intro"], lessons=[lesson_out(x, g["n"]) for x in g["lessons"]],
                   exam={"kind": "quiz", "pass": 12, "items": [exam_out(x, g["n"]) for x in g["exam"]]},
                   **({"drill": [dict(exam_out(x, g["n"]), explain=readable(x["explain"])) for x in g["drill"]]} if g["drill"] else {})) for g in GRADES]
cursus = dict(name="Voie du japonais", kanji="日", color="--jp", stat="lang", lang="jp", diploma="免許皆伝",
              doneMsg="Voie du japonais : tu tiens une conversation simple et polie", grades=out_grades)
js = ("// Voie du japonais : 5 niveaux (hiragana et survie → conversation N4), 10 unités de 3 leçons (comprendre, grammaire, oral), un examen de passage par niveau.\n"
      "// GÉNÉRÉ par tools/cursus_jp.py (comptes, doublons, écriture japonaise et romaji y sont vérifiés). Modifier le script, pas ce fichier.\n"
      "window.CURSUS = window.CURSUS || {};\nwindow.CURSUS.jp = " + json.dumps(cursus, ensure_ascii=False, indent=1) + ";\n")
open(os.path.join(ROOT, "data", "cursus-jp.js"), "w", encoding="utf-8").write(js)
print("OK", len(GRADES), "niveaux,", sum(len(g["lessons"]) for g in GRADES), "leçons,", sum(len(g["exam"]) for g in GRADES), "items d'examen")
print("mots par niveau :", [g["nwords"] for g in GRADES], "total", sum(g["nwords"] for g in GRADES))
