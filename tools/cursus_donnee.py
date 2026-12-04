# Génère data/cursus-donnee.js : la Voie de la donnée (migration, qualité et sécurité des données) en 3 grades.
# Grade 1 : comprendre (QCM de décision), grade 2 : compléter (artefacts à trou et Python exécutable),
# grade 3 : construire (scripts Python stdlib vérifiés par des tests).
# Tout ce qui s'exécute est exécuté ici avec python3 -I. Les faits réglementaires viennent de sources officielles :
# RGPD (règlement (UE) 2016/679, EUR-Lex), APD belge (autoriteprotectiondonnees.be), loi belge NIS2 du 26 avril 2024
# (ccb.belgium.be), AI Act (règlement (UE) 2024/1689) modifié par l'Omnibus IA (règlement (UE) 2026/1744, JO du 24/07/2026).
# Usage : python3 tools/cursus_donnee.py
import json, subprocess, sys, textwrap, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def run(code):
    p = subprocess.run([sys.executable, "-I", "-c", code], capture_output=True, text=True, timeout=60)
    if p.returncode:
        last = [l for l in p.stderr.strip().split("\n") if l][-1]
        return "ERR:" + last.split(":")[0]
    return p.stdout.rstrip("\n")

D = lambda s: textwrap.dedent(s).strip("\n")
errors = []
Q_FILL = "Que mets-tu à la place de ___ ?"

# ---------------- Grade 1 : comprendre ----------------
LV1 = ["Le cycle d'une migration", "Du profiling au chargement", "Qualité : les dimensions (1)", "Qualité : les dimensions (2)",
       "Contrôler et tracer", "Gouvernance et MDM", "RGPD : les principes", "RGPD : en pratique",
       "Incidents et réglementation", "Sécurité au quotidien"]
R = []
def r(lv, title, base, q, options, explain, code=None, answer=0):
    R.append(dict(lv=lv, title=title, base=base, code=D(code) if code else None, q=q, options=options, answer=answer, explain=explain))

r(1, "Le cadrage d'abord", "Une migration commence par le cadrage : quels objets on migre, quel historique on reprend, quelles sources, qui décide, et à quels critères on reconnaît la réussite.",
  "Premier jour du projet de migration. Que produis-tu en premier ?",
  ["Le cadrage : périmètre, historique repris, décideurs, critères de succès",
   "Les premiers scripts d'extraction, pour montrer vite un résultat",
   "Le mapping complet colonne par colonne de toutes les tables"],
  "Sans périmètre ni critères de succès écrits, chaque débat revient à la fin, au pire moment. Le mapping et les scripts viennent après, quand on sait quoi migrer et pourquoi.")
r(1, "Le cycle complet", "Le cycle : cadrage, profiling, mapping et règles de transformation, chargements à blanc, réconciliation, go/no-go, bascule, puis hypercare.",
  "La bascule est faite dimanche soir. Quelle étape commence lundi matin ?",
  ["L'hypercare : support renforcé, contrôles quotidiens, incidents suivis de près",
   "La clôture du projet : l'équipe passe sur un autre sujet dès lundi matin, comme prévu",
   "Un nouveau chargement à blanc pour vérifier que tout est bien passé"],
  "Les premiers jours en production révèlent ce que les tests n'ont pas vu. L'hypercare garde l'équipe mobilisée, avec des contrôles et une file d'incidents prioritaire, pendant une durée fixée d'avance.")
r(1, "Un go/no-go se prépare", "Le go/no-go est la décision formelle de basculer ou non. Ses critères sont chiffrés, écrits et validés par le métier bien avant le jour J.",
  "Quand fixes-tu les critères de go/no-go ?",
  ["Tôt, pendant la préparation, puis on les mesure à chaque chargement à blanc",
   "La veille de la bascule, quand on connaît enfin les vrais résultats des tests",
   "Après la bascule, pour décider si on garde la nouvelle application"],
  "Des critères fixés la veille s'adaptent aux résultats, donc ne protègent plus personne. Fixés tôt, ils deviennent une cible mesurée à chaque répétition.")

r(2, "Le profiling", "Le profiling mesure ce que contiennent vraiment les données : taux de vides, valeurs distinctes, min, max, valeurs les plus fréquentes. Il révèle les surprises avant le mapping.",
  "Le profiling de date_naissance montre 4 % de 1900-01-01. Qu'en conclus-tu ?",
  ["C'est sans doute une valeur par défaut qui cache des dates inconnues",
   "4 % des clients sont nés en 1900, il faut le signaler au métier",
   "Rien, le profiling sert seulement à compter les valeurs nulles"],
  "Une valeur trop fréquente et peu plausible est un vide déguisé. En SQL : GROUP BY date_naissance ORDER BY COUNT(*) DESC. La règle de mapping devra dire quoi en faire.")
r(2, "Une règle de transformation", "Une règle de transformation dit comment passer de la valeur source à la valeur cible. Elle doit prévoir les valeurs qu'elle ne connaît pas.",
  "La source contient aussi des 'S'. Que manque-t-il à cette règle ?",
  ["Le sort des valeurs hors table : rejet tracé, exception ou défaut validé",
   "Rien : les 'S' seront ignorés proprement par l'outil de chargement",
   "Une colonne de plus dans la cible pour garder le code source brut"],
  "Une valeur non prévue finit en NULL, en erreur ou en défaut silencieux. La règle doit le dire, et le métier doit valider le choix.",
  code="""
  Source : POLICY.STAT_CD   valeurs vues : A, R, S
  Cible  : contract.status  ACTIVE, CANCELLED
  Règle  : A -> ACTIVE ; R -> CANCELLED
  """)
r(2, "Le chargement à blanc", "Un chargement à blanc (dry run, mock load) rejoue toute la migration sur un environnement de test, avec des données réelles protégées, sans toucher la production.",
  "À quoi sert surtout un chargement à blanc ?",
  ["Mesurer la durée, les rejets et les écarts avant le jour J",
   "Former les utilisateurs finaux sur la nouvelle application",
   "Remplacer la réconciliation, qui devient alors inutile"],
  "Chaque répétition donne des chiffres : temps de chargement (tient-il dans la fenêtre de bascule ?), lignes rejetées, écarts. On en fait souvent trois ou plus, jusqu'à des résultats stables.")

r(3, "Complétude", "Complétude : la donnée attendue est-elle présente ? On la mesure en % de lignes où le champ obligatoire est rempli.",
  "18 % des contrats n'ont pas de date d'effet. Quelle dimension est touchée ?",
  ["La complétude", "La validité", "La fraîcheur"],
  "Un champ vide qui devrait être rempli, c'est la complétude. En SQL : COUNT(*) - COUNT(date_effet).")
r(3, "Validité", "Validité : la valeur respecte-t-elle le format, le type ou la liste de valeurs autorisées ? Une valeur peut être présente et invalide.",
  "L'email vaut 'ana@mail' (pas de domaine complet). Quelle dimension est touchée ?",
  ["La validité", "La complétude", "L'exactitude"],
  "Le champ est rempli, donc complet, mais il ne respecte pas le format attendu. On contrôle la validité par des règles : format, liste de valeurs, plage.")
r(3, "Exactitude", "Exactitude : la valeur correspond-elle à la réalité ? Elle se vérifie contre une référence (pièce, registre, client), pas seulement contre un format.",
  "La date de naissance 1985-03-12 est bien formée, mais le client est né le 12/03/1958. Quelle dimension ?",
  ["L'exactitude", "La validité", "La cohérence"],
  "La valeur est valide (une vraie date), mais fausse. L'exactitude est la plus chère à mesurer : il faut une source de vérité.")

r(4, "Cohérence", "Cohérence : les données ne se contredisent pas, entre deux champs, deux tables ou deux systèmes.",
  "Un contrat est ACTIVE alors que son assuré est enregistré décédé depuis 2023. Quelle dimension ?",
  ["La cohérence", "L'unicité", "La complétude"],
  "Chaque valeur peut être valide seule ; c'est leur combinaison qui est impossible. En SQL, une jointure contrats / personnes avec une condition croisée l'attrape.")
r(4, "Unicité", "Unicité : un objet du monde réel n'est enregistré qu'une fois. Les doublons faussent les comptes et les envois.",
  "Deux clients actifs ont le même numéro national. Quelle dimension est touchée ?",
  ["L'unicité", "L'exactitude", "La validité"],
  "Un identifiant qui devrait être unique apparaît deux fois. En SQL : GROUP BY num_national HAVING COUNT(*) > 1. Ce sont des candidats doublons, à analyser avant fusion.")
r(4, "Fraîcheur", "Fraîcheur : la donnée est-elle assez récente pour son usage ? On la compare à un engagement, par exemple « chargée à J-1 ».",
  "Le tableau de bord des sinistres promet J-1 mais montre des données de 5 jours. Quelle dimension ?",
  ["La fraîcheur", "La cohérence", "La complétude"],
  "Les chiffres peuvent être justes et complets, mais trop vieux pour décider. On contrôle la date du dernier chargement contre l'engagement.")

r(5, "Une règle de qualité utile", "Une règle de qualité exploitable a un contrôle mesurable, un seuil, une fréquence et un responsable qui fait corriger.",
  "Laquelle est une vraie règle de qualité ?",
  ["Email valide pour 98 % des clients actifs, contrôle quotidien, suivi par le steward Clients",
   "Les emails clients doivent être de bonne qualité dans tous les systèmes",
   "Tous les emails sont corrects à 100 %, vérifiés par l'équipe IT"],
  "Sans seuil, pas de décision ; sans responsable, personne ne corrige. Une règle floue ne se mesure pas, une règle à 100 % sans propriétaire ne tient pas.")
r(5, "Les sommes de contrôle", "Réconcilier, c'est prouver que la cible contient ce que la source contenait : comptes de lignes, mais aussi sommes de contrôle sur les montants et les dates.",
  "Ton rapport de réconciliation compare seulement le nombre de lignes. Que peut-il laisser passer ?",
  ["Des primes mal converties, par exemple des centimes lus comme des euros",
   "Un contrat oublié par le chargement entre la source et la cible de production",
   "Un contrat chargé deux fois dans la cible par erreur de reprise"],
  "Un contrat manquant ou en double change le compte. Un montant faux ne le change pas : seule une somme de contrôle sur la colonne le voit.")
r(5, "Le lignage", "Le lignage (data lineage) décrit le chemin d'une donnée : sa source, les transformations subies et les tables ou rapports qui l'utilisent.",
  "Un auditeur demande d'où vient prime_annuelle du datamart et ce qu'elle a subi. Qu'est-ce qui répond ?",
  ["Le lignage de la colonne, de la source au datamart", "Le dictionnaire de données, qui donne la définition", "Le profiling de la colonne dans le datamart"],
  "Le dictionnaire dit ce que la colonne signifie, le profiling ce qu'elle contient, le lignage d'où elle vient. Ton document de mapping est un morceau de lignage : garde-le à jour.")

r(6, "Data owner et data steward", "Le data owner (métier) est responsable d'un domaine de données et tranche les règles. Le data steward fait vivre la qualité au quotidien : suivi, corrections, documentation.",
  "Qui décide si les contrats suspendus deviennent ACTIVE ou CANCELLED dans la cible ?",
  ["Le data owner Contrats, responsable métier de la donnée", "Le data steward, qui connaît le mieux les anomalies", "L'équipe de développement qui écrit le chargement"],
  "Une règle de gestion engage le métier : c'est au owner de trancher, par écrit. Le steward prépare l'analyse et suit l'application, les développeurs codent la décision.")
r(6, "Le golden record", "Le MDM (Master Data Management) gère les données de référence (clients, produits). Il fusionne les fiches d'une même entité en un golden record grâce à des règles de survie.",
  "Règle de survie de l'email : la valeur la plus récente parmi les sources fiables. Quel email garde le golden record ?",
  ["ana.l@mail.be", "ana@old.be", "Les deux, séparés par un point-virgule"],
  "La règle de survie se décide champ par champ : la plus récente, la source prioritaire, la plus complète. Elle est écrite et validée, jamais choisie à la main fiche par fiche.",
  code="""
  Fiche CRM : email = ana@old.be     mis à jour 2022-01-10
  Fiche WEB : email = ana.l@mail.be  mis à jour 2025-06-02
  """)
r(6, "Le matching", "Le matching repère les fiches qui décrivent la même entité. Il donne un score : au-dessus d'un seuil, fusion automatique ; dans une zone grise, revue humaine.",
  "Score 0,78 pour deux fiches. Seuil de fusion auto : 0,90 ; seuil de revue : 0,70. Que se passe-t-il ?",
  ["Les fiches partent en revue humaine", "Elles sont fusionnées automatiquement", "Elles sont considérées comme différentes"],
  "0,78 est entre 0,70 et 0,90 : la zone grise. Fusionner à tort deux clients est plus grave que rater un doublon, d'où les deux seuils.")

r(7, "Les bases légales", "Le RGPD (article 6) prévoit six bases légales : consentement, contrat, obligation légale, intérêts vitaux, mission d'intérêt public, intérêt légitime. Chaque traitement en a une.",
  "Un assureur transmet des données au fisc parce qu'une loi l'y oblige. Quelle base légale ?",
  ["L'obligation légale", "Le consentement du client", "L'intérêt légitime de l'assureur"],
  "Quand la loi impose le traitement, on ne demande pas le consentement : le client ne pourrait pas le refuser. En migration, la base légale de chaque donnée conditionne ce qu'on a le droit de reprendre.")
r(7, "La minimisation", "Minimisation (article 5) : les données sont adéquates, pertinentes et limitées à ce qui est nécessaire pour la finalité.",
  "La cible n'utilise pas le champ 'profession du conjoint' de la source. Tu le migres ?",
  ["Non, sauf finalité documentée : décision écrite avec le owner et le DPO", "Oui, on migre tout au cas où, c'est plus prudent", "Oui, à condition de le chiffrer dans la cible"],
  "Une migration est le meilleur moment pour ne pas embarquer ce qui ne sert plus. Chiffrer protège, mais ne crée pas de finalité.")
r(7, "Les durées de conservation", "Limitation de la conservation (article 5) : on garde les données identifiantes pas plus longtemps que nécessaire, selon une politique de durées par catégorie.",
  "La source contient des prospects jamais devenus clients, vieux de 12 ans. Que fais-tu ?",
  ["Faire trancher owner et DPO selon la politique de conservation, souvent la purge", "Les migrer avec les clients, ils pourraient redevenir utiles un jour", "Les migrer, puis voir plus tard s'il faut les supprimer"],
  "Migrer des données qui auraient dû être supprimées, c'est déplacer un risque et le payer deux fois. La règle de purge s'écrit dans le cadrage.")

r(8, "Le droit à l'effacement", "Une personne peut demander l'effacement de ses données (article 17), sauf exceptions, dont une obligation légale de conservation. On répond en principe dans un mois.",
  "Un ex-client demande l'effacement, mais la loi impose de garder ses pièces comptables. Résultat ?",
  ["On efface le reste, on garde le strict nécessaire légal et on lui explique", "On refuse toute la demande puisqu'une partie doit être gardée", "On efface tout, la demande du client prime sur la loi"],
  "Le droit à l'effacement ne s'applique pas à ce qu'une obligation légale impose de garder. Le reste est effacé. Ton modèle de données doit permettre cet effacement partiel.")
r(8, "Pseudonymiser n'est pas anonymiser", "Pseudonymiser remplace l'identifiant par un code ; avec une information gardée à part, on peut réidentifier. Anonymiser rend la réidentification impossible par des moyens raisonnables.",
  "Tu remplaces le numéro national par un hash salé ; le sel est gardé par la sécurité. Ces données sont :",
  ["Pseudonymisées, donc toujours des données personnelles", "Anonymisées, donc sorties du champ d'application du RGPD", "Chiffrées, donc publiables sans risque"],
  "Le RGPD (considérant 26) le dit : des données pseudonymisées restent personnelles. La pseudonymisation réduit le risque, elle ne fait pas sortir du RGPD.")
r(8, "L'analyse d'impact (DPIA)", "Une analyse d'impact (DPIA, article 35) est obligatoire AVANT un traitement susceptible d'engendrer un risque élevé pour les personnes, par exemple un profilage à grande échelle.",
  "Quand réalise-t-on une DPIA ?",
  ["Avant de lancer un traitement à risque élevé, avec l'avis du DPO", "Après une fuite de données, pour mesurer l'ampleur des dégâts subis", "Une fois par an, pour chaque base de données de l'entreprise"],
  "La DPIA se fait en amont pour concevoir les protections. Un nouveau traitement de profilage sur la base migrée peut en exiger une.")

r(9, "Violation de données : 72 heures", "En cas de violation de données personnelles à risque, le responsable du traitement notifie l'autorité (en Belgique, l'APD) dans les 72 heures après en avoir pris connaissance (article 33).",
  "Lundi 9 h, tu découvres qu'un export avec des IBAN clients est accessible publiquement. Notification à l'APD au plus tard ?",
  ["Jeudi 9 h", "Lundi 17 h", "Dans 30 jours"],
  "72 heures depuis la prise de connaissance, week-end compris. Ton réflexe : alerter tout de suite le DPO et la sécurité. Si le risque est élevé, les personnes concernées sont aussi informées (article 34).")
r(9, "NIS2 en Belgique", "La loi belge NIS2 du 26 avril 2024 (en vigueur depuis le 18 octobre 2024) impose aux entités concernées de signaler les incidents significatifs au CCB, en 3 temps.",
  "Une entité NIS2 belge subit un incident significatif. Quel est le premier délai ?",
  ["Une alerte précoce au CCB dans les 24 heures", "Un rapport complet au CCB dans les 72 heures", "Un rapport final dans le mois, et rien avant"],
  "24 h alerte précoce, 72 h notification, 1 mois rapport final (guide du CCB). C'est indépendant de la notification RGPD à l'APD. Pour les banques et assureurs, le règlement DORA s'applique depuis le 17 janvier 2025.")
r(9, "AI Act : ce qui touche ton métier", "L'AI Act (règlement (UE) 2024/1689) classe en haut risque l'évaluation de la solvabilité des personnes et la tarification en assurance vie et santé (annexe III). L'article 10 exige des données d'entraînement de qualité.",
  "Ton entreprise utilise un modèle pour évaluer la solvabilité des emprunteurs. Qu'exige l'AI Act sur ses données ?",
  ["Des données pertinentes, représentatives, aussi exactes et complètes que possible", "Rien : l'AI Act ne vise que les chatbots et les images générées", "Uniquement des données anonymisées, sans aucune donnée personnelle"],
  "C'est ton terrain : gouvernance, qualité et biais des données. L'Omnibus IA publié au Journal officiel le 24 juillet 2026 a reporté ces obligations au 2 décembre 2027 pour l'annexe III : le temps de s'y préparer.")

r(10, "Le moindre privilège", "Moindre privilège : chacun reçoit les seuls droits nécessaires à sa tâche, pour la durée nécessaire, avec un compte nominatif et tracé.",
  "Un analyste doit vérifier les comptages en production après la bascule. Quel accès ?",
  ["Lecture seule sur les tables utiles, nominatif, avec une date de fin", "Le compte technique de migration, il a déjà tous les droits nécessaires", "Écriture sur la base, au cas où il faudrait corriger vite"],
  "Les comptes partagés et les droits « temporaires » jamais retirés sont des causes classiques d'incident. Lire suffit pour contrôler.")
r(10, "Le chiffrement", "On chiffre les données en transit (TLS, SFTP) et au repos. La clé ou le mot de passe ne voyage jamais par le même canal que le fichier.",
  "Tu dois envoyer un extrait clients à un prestataire. Comment ?",
  ["Par SFTP chiffré, la clé transmise par un autre canal", "En zip protégé par mot de passe, envoyé dans le même mail", "En pièce jointe interne, le réseau est déjà sûr"],
  "Un mot de passe joint au fichier ne protège rien. Avant l'envoi, vérifie aussi la minimisation et le contrat avec le prestataire (sous-traitant, article 28 du RGPD).")
r(10, "Des données de test masquées", "En test, on utilise des données masquées ou pseudonymisées qui gardent le format et les cas tordus, sans exposer de vraies personnes.",
  "Pourquoi masquer un IBAN de test en gardant un IBAN de format valide ?",
  ["Pour que contrôles et écrans réagissent comme en production", "Pour que les testeurs puissent appeler le vrai client si besoin", "Parce qu'un IBAN masqué est de toute façon une donnée anonyme"],
  "Un masquage qui casse le format fait échouer les tests pour de mauvaises raisons. Le masquage doit protéger ET garder la structure.")

XR = []
def xr(q, options, code=None, answer=0):
    XR.append(dict(q=q, options=options, code=D(code) if code else None, answer=answer))
xr("Le métier veut reprendre 30 ans d'historique de sinistres. Que fais-tu au cadrage ?",
   ["Faire décider l'historique repris : besoin, coût, durées de conservation", "Tout reprendre, l'historique ne coûte rien une fois migré", "Ne reprendre que l'année en cours, sans en parler"])
xr("Pendant la bascule, pourquoi gèle-t-on les saisies dans l'ancien système ?",
   ["Pour que l'extraction finale soit complète et réconciliable", "Pour laisser les utilisateurs se reposer pendant le week-end", "Pour accélérer les serveurs de la nouvelle application"])
xr("Le chargement à blanc rejette 2 % des lignes. Ton premier réflexe ?",
   ["Classer les rejets par cause et corriger règle ou source", "Accepter : 2 % est un taux normal en migration", "Désactiver les contrôles qui provoquent les rejets"])
xr("Le cours de change chargé ce matin date de la semaine dernière. Quelle dimension est touchée ?",
   ["La fraîcheur", "La validité", "L'unicité"])
xr("Le même numéro de police apparaît sur deux lignes de la cible. Quelle dimension est touchée ?",
   ["L'unicité", "La cohérence", "L'exactitude"])
xr("Qui corrige au quotidien les anomalies des données clients et documente les règles ?",
   ["Le data steward", "Le data owner", "Le délégué à la protection des données (DPO)"])
xr("Un KPI du rapport change sans raison apparente. Qu'est-ce qui t'aide à remonter jusqu'à la source ?",
   ["Le lignage", "Le golden record", "La DPIA"])
xr("Règle de survie du téléphone : la source prioritaire ERP, puis CRM. Quel numéro garde le golden record ?",
   ["0470 99 88 77", "0470 11 22 33", "Aucun, il faut demander au client"],
   code="""
   ERP : téléphone = 0470 99 88 77
   CRM : téléphone = 0470 11 22 33
   """)
xr("Un assureur traite les données d'un sinistre pour indemniser son assuré. Base légale la plus naturelle ?",
   ["L'exécution du contrat", "Le consentement", "La mission d'intérêt public"])
xr("Tu agrèges des sinistres par commune, mais certaines communes ne comptent qu'une seule personne. Le jeu est-il anonyme ?",
   ["Non : une personne seule dans son groupe reste identifiable", "Oui : une agrégation rend toujours les données anonymes", "Oui, dès que les noms et prénoms sont retirés"])
xr("Sous la loi belge NIS2, qui doit approuver les mesures de gestion des risques cyber ?",
   ["L'organe de direction de l'entité", "Le prestataire informatique", "Le Centre pour la Cybersécurité Belgique"])
xr("Après l'Omnibus IA de 2026, quand s'appliquent les obligations des systèmes à haut risque de l'annexe III ?",
   ["Le 2 décembre 2027", "Le 2 août 2026", "Le 1er janvier 2030"])

# ---------------- Grade 2 : compléter ----------------
LV2 = ["La ligne de mapping", "La règle de qualité écrite", "Réconciliation et bascule", "Profiler en Python",
       "Mesurer la qualité en Python", "Mapper en Python", "Réconcilier en Python", "Dédoublonner et survivre",
       "Protéger les données", "Conserver et décider"]
C = []
def c(lv, title, base, code, options, explain, want=None, q=Q_FILL, answer=0):
    C.append(dict(lv=lv, title=title, base=base, code=D(code), want=D(want) if want is not None else None, q=q, options=options, answer=answer, explain=explain))

c(1, "Les valeurs hors table", "Une ligne de mapping dit aussi quoi faire des valeurs imprévues. Le choix est tracé et validé par le métier.",
  """
  Source : POLICY.STAT_CD   valeurs A, R, S, et parfois autre chose
  Cible  : contract.status  ACTIVE, CANCELLED, SUSPENDED
  Règle  : A -> ACTIVE ; R -> CANCELLED ; S -> SUSPENDED
  Sinon  : ___
  """, ["rejet en table d'exceptions et alerte au steward", "ACTIVE, la valeur la plus fréquente", "NULL, la cible se débrouillera"],
  "Un défaut silencieux fabrique des contrats actifs qui ne le sont pas. Le rejet tracé rend l'anomalie visible et chiffrable.")
c(1, "Une date sans ambiguïté", "Une date en texte se convertit avec un format écrit dans la spec. Les dates impossibles sont rejetées, pas devinées.",
  """
  Source : CLI.BIRTH_DT     VARCHAR(10), ex. '03/04/1985'
  Cible  : customer.birth_date  DATE
  Règle  : ___
  """, ["format JJ/MM/AAAA imposé, dates impossibles rejetées", "conversion automatique par la base de données", "copie du texte dans un champ commentaire"],
  "03/04 peut être le 3 avril ou le 4 mars. Seul un format explicite tranche, et le contrôle des dates impossibles attrape les inversions.")
c(1, "Un champ obligatoire vide", "Quand la cible exige un champ que la source n'a pas toujours, c'est une décision métier, pas une astuce technique.",
  """
  Cible  : customer.email   obligatoire (NOT NULL)
  Source : CLI.MAIL         vide pour 6 % des clients actifs
  Si vide : ___
  """, ["décision du owner : collecte avant bascule ou exception", "valeur bidon 'na@na.be' pour passer la contrainte", "le client est retiré du périmètre migré"],
  "Une fausse valeur passe la contrainte mais pollue la cible pour des années. Retirer le client casse la réconciliation. On fait décider, on trace.")

c(2, "Nommer la dimension", "Chaque règle de qualité est rattachée à une dimension : complétude, validité, exactitude, cohérence, unicité, fraîcheur.",
  """
  Règle     : DQ-012 Email client
  Dimension : ___
  Contrôle  : email au format nom@domaine.ext
  Seuil     : >= 98 % des clients actifs
  """, ["Validité", "Complétude", "Exactitude"],
  "On contrôle un format : c'est la validité. Un contrôle « email rempli » serait de la complétude, « email qui appartient bien au client » de l'exactitude.")
c(2, "Le bon seuil", "Le seuil dépend de l'usage. Pour une clé qui identifie un objet, on ne tolère aucun écart.",
  """
  Règle     : DQ-020 Numéro de contrat unique
  Dimension : Unicité
  Seuil     : ___
  """, ["100 %, aucun doublon toléré", ">= 95 % des contrats", "pas de seuil, revue à l'oeil"],
  "Un doublon de clé casse les jointures et la réconciliation. Les seuils sous 100 % sont pour les attributs descriptifs, comme un téléphone.")
c(2, "Un responsable", "Une règle sans responsable n'est jamais corrigée. Le responsable suit le résultat et fait corriger à la source.",
  """
  Règle       : DQ-031 Date d'effet présente
  Seuil       : >= 99,5 %
  Fréquence   : quotidienne
  Responsable : ___
  """, ["le data steward Contrats", "l'équipe IT qui a codé le contrôle", "le premier qui voit l'alerte"],
  "L'IT fait tourner le contrôle ; la correction des données est un travail métier, porté par le steward du domaine.")

c(3, "Un critère de go/no-go chiffré", "Un critère de go/no-go est mesurable et dit qui décide.",
  """
  GO-03 : comptes source = comptes cible, contrats actifs
  GO-04 : somme des primes, écart ___
  Décision : comité de pilotage, sur preuves
  """, ["<= 0,01 % et chaque écart expliqué", "raisonnable selon l'avis de l'équipe projet", "non mesuré, GO-03 suffit"],
  "« Raisonnable » se discute toujours la nuit de la bascule. Un chiffre et une exigence d'explication se vérifient.")
c(3, "Les niveaux de réconciliation", "Un plan de réconciliation monte en finesse : comptes, puis sommes de contrôle, puis champ à champ.",
  """
  Niveau 1 : comptes par entité (clients, contrats, sinistres)
  Niveau 2 : ___
  Niveau 3 : comparaison champ à champ sur un échantillon
  """, ["sommes de contrôle sur montants et dates", "relecture des écrans par les utilisateurs", "nouveau comptage par une autre personne"],
  "Les sommes de contrôle attrapent les montants faux que les comptes ne voient pas. Le champ à champ attrape le reste, comme un prénom et un nom inversés.")
c(3, "Le point de non-retour", "Le plan de bascule fixe un point de non-retour : après lui, revenir à l'ancien système n'est plus possible. Avant, on peut annuler.",
  """
  Samedi 14:00  chargement final terminé
  Samedi 16:00  réconciliation
  Samedi 18:00  point de non-retour
  Critère critique KO avant 18:00 : ___
  """, ["retour arrière, l'ancien système est rouvert", "bascule quand même, et correction des écarts lundi matin", "attente de dimanche sans décider"],
  "Le retour arrière se prépare et se répète comme la bascule. Décider avant le point de non-retour, c'est le rôle du plan.")

c(4, "Compter les vides", "En Python, None, \"\" et 0 sont faux dans un test. not v est donc vrai pour None et pour un texte vide.",
  """
  emails = ["a@x.be", None, "", "b@y.be", None]
  vides = sum(1 for e in emails if ___)
  print(vides)
  """, ["not e", "e is None", "e == \"\""],
  "not e compte les None ET les textes vides : 3. En SQL, il faudrait COUNT(*) - COUNT(NULLIF(email, '')).", want="3")
c(4, "Les lignes en trop", "set() garde les valeurs distinctes. Taille de la liste moins nombre de distincts = lignes en trop.",
  """
  ids = [1, 2, 2, 3, 3, 3]
  print(len(ids) - len(___(ids)))
  """, ["set", "list", "sorted"],
  "6 lignes, 3 distinctes : 3 lignes en trop. C'est COUNT(*) - COUNT(DISTINCT id).", want="3")
c(4, "Min et max d'une date", "Des dates au format ISO (AAAA-MM-JJ) se comparent correctement comme du texte. min() et max() donnent les extrêmes.",
  """
  dates = ["2021-05-03", "1900-01-01", "2024-11-30"]
  print(___(dates), max(dates))
  """, ["min", "sorted", "len"],
  "Le min 1900-01-01 saute aux yeux : un vide déguisé. Le format ISO est fait pour ça, c'est pourquoi on convertit tout en ISO.", want="1900-01-01 2024-11-30")

c(5, "Un taux de complétude", "r.get(\"col\") renvoie None si la clé manque, au lieu de planter. :.0% affiche un nombre en pourcentage.",
  """
  rows = [{"email": "a@x.be"}, {"email": ""}, {"email": "b@y.be"}, {}]
  ok = sum(1 for r in rows if r.___("email"))
  print(f"{ok / len(rows):.0%}")
  """, ["get", "pop", "keys"],
  "2 lignes sur 4 ont un email rempli : 50 %. La 4e ligne n'a même pas la clé, get la traite comme vide.", want="50%")
c(5, "Comparer au seuil", "Une règle est OK si son taux atteint le seuil. Le test s'écrit avec >=.",
  """
  taux = 0.97
  seuil = 0.98
  print("OK" if taux ___ seuil else "KO")
  """, [">=", "<", "!="],
  "0.97 n'atteint pas 0.98 : KO. Avec < ou !=, la règle serait OK à tort.", want="KO")
c(5, "Une règle de cohérence", "Une règle de cohérence croise deux champs. Les dates ISO se comparent avec < et >.",
  """
  c = {"statut": "ACTIVE", "fin": "2023-12-31"}
  aujourd_hui = "2026-12-04"
  incoherent = c["statut"] == "ACTIVE" and c["fin"] ___ aujourd_hui
  print(incoherent)
  """, ["<", ">", "=="],
  "Un contrat actif dont la date de fin est passée est incohérent : True. En SQL : WHERE statut = 'ACTIVE' AND date_fin < CURRENT_DATE.", want="True")

c(6, "Une table de correspondance", "Un dictionnaire sert de table de mapping. .get(code, défaut) renvoie le défaut si le code est inconnu.",
  """
  MAP = {"A": "ACTIVE", "R": "CANCELLED"}
  print([MAP.get(c, ___) for c in ["A", "S"]])
  """, ["\"REJET\"", "None", "\"A\""],
  "Le code S n'est pas dans la table : il est marqué REJET, visible et comptable. Avec None, il deviendrait un vide silencieux.", want="['ACTIVE', 'REJET']")
c(6, "Séparer les rejets", "On range chaque ligne dans ok ou rejets selon qu'elle est dans la table.",
  """
  MAP = {"A": "ACTIVE", "R": "CANCELLED"}
  ok, rejets = [], []
  for c in ["A", "S", "R"]:
      if c ___ MAP:
          ok.append(MAP[c])
      else:
          rejets.append(c)
  print(ok, rejets)
  """, ["in", "not in", "=="],
  "c in MAP teste si la clé existe. Chaque ligne finit quelque part : aucune ne disparaît, c'est ce qui rend la réconciliation possible.", want="['ACTIVE', 'CANCELLED'] ['S']")
c(6, "Convertir une date belge", "datetime.strptime(texte, format) lit une date. %d jour, %m mois, %Y année sur 4 chiffres.",
  """
  from datetime import datetime
  d = datetime.strptime("03/04/1985", ___)
  print(d.date())
  """, ["\"%d/%m/%Y\"", "\"%m/%d/%Y\"", "\"%Y-%m-%d\""],
  "Le format belge JJ/MM/AAAA donne le 3 avril 1985. Le format américain donnerait le 4 mars, sans erreur : le pire piège.", want="1985-04-03")

c(7, "Une somme de contrôle", "On compare la somme d'une colonne côté source et côté cible. L'écart se calcule par soustraction.",
  """
  src = [100.0, 250.5, 49.5]
  cible = [100.0, 250.5, 4950]
  ecart = sum(cible) ___ sum(src)
  print(ecart)
  """, ["-", "+", "=="],
  "Même nombre de lignes, mais 49,50 est devenu 4950 : un problème de décimales. L'écart de 4900.5 le trahit.", want="4900.5")
c(7, "Ce qui est en trop", "Avec des ensembles, a - b donne ce qui est dans a et pas dans b.",
  """
  src = {1, 2, 3, 4}
  cible = {1, 3, 4, 7}
  print(sorted(cible ___ src))
  """, ["-", "&", "|"],
  "L'id 7 est dans la cible sans venir de la source : une ligne en trop, à expliquer (donnée de test oubliée ?).", want="[7]")
c(7, "Comparer des comptes par statut", "collections.Counter compte les valeurs. Soustraire deux Counter garde ce qui manque d'un côté.",
  """
  from collections import Counter
  src = ["ACTIVE", "ACTIVE", "CANCELLED"]
  cible = ["ACTIVE", "CANCELLED", "CANCELLED"]
  print(Counter(src) ___ Counter(cible))
  """, ["-", "+", "&"],
  "Même total (3 et 3), mais un ACTIVE est devenu CANCELLED. Comparer les comptes par statut le montre ; le total seul ne le voit pas.", want="Counter({'ACTIVE': 1})")

c(8, "Une clé de matching", "Avant de chercher des doublons, on normalise : espaces retirés, minuscules.",
  """
  emails = ["Ana@Mail.be", " ana@mail.be", "bob@x.be"]
  cles = {e.___().lower() for e in emails}
  print(len(cles))
  """, ["strip", "upper", "title"],
  "Après strip et lower, les deux Ana se rejoignent : 2 clés. Sans normaliser, on rate les doublons les plus simples.", want="2")
c(8, "Survie : la plus récente", "max(liste, key=...) renvoie l'élément dont la clé est la plus grande, ici la date de mise à jour.",
  """
  fiches = [{"src": "CRM", "email": "a@old.be", "maj": "2022-01-10"},
            {"src": "WEB", "email": "a@new.be", "maj": "2025-06-02"}]
  gagnante = ___(fiches, key=lambda f: f["maj"])
  print(gagnante["email"])
  """, ["max", "min", "sorted"],
  "La fiche la plus récemment mise à jour gagne : a@new.be. C'est une règle de survie « la plus récente ».", want="a@new.be")
c(8, "Survie : la source prioritaire", "min(dico, key=f) renvoie la clé pour laquelle f donne la plus petite valeur. Ici, la priorité 1 est la meilleure.",
  """
  PRIORITE = {"ERP": 1, "CRM": 2, "WEB": 3}
  valeurs = {"WEB": "0470 11 22 33", "CRM": "0470 99 88 77"}
  src = min(valeurs, key=___)
  print(valeurs[src])
  """, ["PRIORITE.get", "len", "valeurs.get"],
  "Parmi les sources présentes, CRM (priorité 2) bat WEB (3). Une règle de survie par priorité de source, en une ligne.", want="0470 99 88 77")

c(9, "Un hash salé", "hashlib.sha256 travaille sur des octets : .encode() transforme le texte en octets. .hexdigest() donne 64 caractères hexadécimaux.",
  """
  import hashlib
  sel = "s3cr3t"
  h = hashlib.sha256((sel + "85.03.12-123.45").___()).hexdigest()
  print(len(h))
  """, ["encode", "strip", "lower"],
  "Sans encode, sha256 refuse le texte (TypeError). Le sel, gardé secret à part, empêche de retrouver un numéro en hachant tous les numéros possibles.", want="64")
c(9, "Le même pseudonyme", "Un hash est déterministe : la même entrée avec le même sel donne toujours le même résultat.",
  """
  import hashlib
  def pseudo(x, sel="k9"):
      return hashlib.sha256((sel + x).encode()).hexdigest()[:8]
  print(pseudo("BE68539007547034") ___ pseudo("BE68539007547034"))
  """, ["==", "!=", "is"],
  "Même valeur, même pseudonyme : les jointures entre tables pseudonymisées restent possibles. is compare les objets, pas leur contenu : à éviter pour comparer des textes.", want="True")
c(9, "Masquer un nom", "\"*\" * n répète l'étoile n fois. On garde la première lettre et on cache le reste.",
  """
  nom = "Lambert"
  print(nom[0] + "*" * (len(nom) ___ 1))
  """, ["-", "+", "*"],
  "7 lettres, on en garde 1 : 6 étoiles. Idéal pour des écrans de test lisibles sans vraie identité.", want="L******")

c(10, "Combien de jours ?", "Soustraire deux dates donne une durée (timedelta). .days donne le nombre de jours.",
  """
  from datetime import date
  fin = date(2015, 3, 1)
  auj = date(2026, 12, 4)
  print((auj - fin).___ > 10 * 365)
  """, ["days", "seconds", "year"],
  "Plus de 10 ans depuis la fin du contrat : candidat à la purge selon la politique de conservation. .seconds ne compte que les secondes de la dernière journée, 0 ici.", want="True")
c(10, "Un score de qualité", "La moyenne des taux de conformité donne un score global simple. len() d'un dictionnaire compte ses clés.",
  """
  regles = {"completude": 0.99, "validite": 0.95, "unicite": 1.0}
  score = sum(regles.values()) / ___(regles)
  print(round(score, 3))
  """, ["len", "sum", "max"],
  "(0.99 + 0.95 + 1.0) / 3 = 0.98. Un score lisible pour un comité, à condition de garder le détail par règle à côté.", want="0.98")
c(10, "La règle du go", "and exige que les deux conditions soient vraies, or qu'une seule le soit.",
  """
  critiques_ko = 0
  mineurs_ko = 7
  decision = "GO" if critiques_ko == 0 ___ mineurs_ko <= 5 else "NO-GO"
  print(decision)
  """, ["and", "or", "&"],
  "Aucun critique KO, mais 7 mineurs pour une tolérance de 5 : NO-GO. Avec or, une seule condition suffirait. & n'est pas le et logique ici : il change l'ordre de calcul.", want="NO-GO")

XC = []
def xc(code, options, want=None, q=Q_FILL, answer=0):
    XC.append(dict(code=D(code), options=options, want=D(want) if want is not None else None, q=q, answer=answer))
xc("""
Source : CLI.GENDER     valeurs M, F, X, ' '
Cible  : customer.gender  M, F, X, U (inconnu)
Règle  : M -> M ; F -> F ; X -> X ; ' ' -> ___
""", ["U, règle validée par le owner", "M, la valeur la plus fréquente", "rejet de toute la fiche client"])
xc("""
Règle     : DQ-044 Cours de change du jour
Dimension : ___
Contrôle  : date du dernier cours chargé = jour ouvrable précédent
""", ["Fraîcheur", "Exactitude", "Unicité"])
xc("""
Contrôle : SUM(prime) source vs cible
Ventilé par : ___
""", ["produit et mois d'effet, pour localiser un écart", "numéro de ligne dans le fichier d'extraction", "rien, un seul total global suffit toujours"])
xc("""
Traitement : scoring de fraude sur tous les sinistres
Données    : profil client, historique de sinistres
Avant la mise en production : ___
""", ["analyse d'impact (DPIA), avis du DPO", "notification à l'APD sous 72 heures", "rien, l'usage reste interne"])
xc("""
vals = [None, 0, "", None, 5]
print(sum(1 for v in vals if v ___ None))
""", ["is", "is not", "!="], want="2")
xc("""
rows = [{"id": 1, "pays": "BE"}, {"id": 2, "pays": "XX"}]
VALIDES = {"BE", "NL", "FR"}
print([r["id"] for r in rows if r["pays"] ___ VALIDES])
""", ["not in", "in", "=="], want="[2]")
xc("""
from datetime import date
print(date.___("2026-12-04").year)
""", ["fromisoformat", "today", "fromtimestamp"], want="2026")
xc("""
from collections import Counter
dates = ["1900-01-01", "1985-02-03", "1900-01-01"]
print(Counter(dates).most_common(1)[0][___])
""", ["1", "0", "2"], want="2")
xc("""
import hashlib
print(len(hashlib.sha256(b"x").___()))
""", ["hexdigest", "digest", "copy"], want="64")
xc("""
s = {1: 10, 2: 20}
c = {1: 10, 2: 25}
print([k for k in s if s[k] ___ c.get(k)])
""", ["!=", "==", ">"], want="[2]")
xc("""
from datetime import date
LIMITE = date(2016, 12, 4)
fins = [date(2010, 1, 1), date(2020, 5, 5)]
print([f.year for f in fins if f ___ LIMITE])
""", ["<", ">", "=="], want="[2010]")
xc("""
ok, total = 485, 500
print(f"{ok / total:___}")
""", [".1%", ".0%", ".1f"], want="97.0%")

# ---------------- Grade 3 : construire ----------------
LV3 = ["Profiler une colonne", "Profiler une table", "Règles de validité", "Un moteur de règles", "Score de qualité",
       "Appliquer un mapping", "Réconcilier", "Golden record", "Pseudonymiser et masquer", "Conservation et go/no-go"]
W = []
def w(lv, title, base, task, starter, tests, hint, solution):
    W.append(dict(lv=lv, title=title, base=base, task=task, starter=D(starter) + "\n", tests=D(tests), hint=hint, solution=D(solution)))

w(1, "Taux de vides", "Une valeur vide, c'est None ou un texte vide. 0 n'est pas vide : c'est une vraie valeur.",
  "Écris taux_vides(vals) : la part des valeurs vides (None ou \"\"), arrondie à 2 décimales. 0.0 si la liste est vide.",
  """
  def taux_vides(vals):
      # à toi
      pass
  """,
  """
  assert taux_vides([None, "a", "", "b"]) == 0.5
  assert taux_vides([0, None]) == 0.5
  assert taux_vides([]) == 0.0
  assert taux_vides(["x"]) == 0.0
  """, "if not vals: return 0.0, puis compte v is None or v == \"\" et divise par len(vals).",
  """
  def taux_vides(vals):
      if not vals:
          return 0.0
      n = sum(1 for v in vals if v is None or v == "")
      return round(n / len(vals), 2)
  """)
w(1, "Valeurs distinctes", "set() élimine les doublons. On retire les vides avant de compter.",
  "Écris nb_distincts(vals) : le nombre de valeurs distinctes, sans compter None ni \"\".",
  """
  def nb_distincts(vals):
      # à toi
      pass
  """,
  """
  assert nb_distincts(["BE", "NL", "BE", None, ""]) == 2
  assert nb_distincts([]) == 0
  assert nb_distincts([0, 0, 1]) == 2
  """, "len({v for v in vals if v is not None and v != \"\"})",
  """
  def nb_distincts(vals):
      return len({v for v in vals if v is not None and v != ""})
  """)
w(1, "Min et max", "min() et max() plantent sur une liste vide et sur None. On filtre d'abord.",
  "Écris min_max(vals) : le tuple (min, max) des valeurs non None, ou (None, None) s'il n'y en a aucune.",
  """
  def min_max(vals):
      # à toi
      pass
  """,
  """
  assert min_max([5, None, 2, 9]) == (2, 9)
  assert min_max([None]) == (None, None)
  assert min_max(["2021-01-01", "1900-01-01"]) == ("1900-01-01", "2021-01-01")
  """, "x = [v for v in vals if v is not None] ; if not x: return (None, None) ; return (min(x), max(x))",
  """
  def min_max(vals):
      x = [v for v in vals if v is not None]
      if not x:
          return (None, None)
      return (min(x), max(x))
  """)

w(2, "Le profil d'une colonne", "Une table = une liste de dictionnaires. Une clé absente compte comme un vide.",
  "Écris profil(rows, col) qui renvoie {\"lignes\", \"vides\", \"distincts\", \"min\", \"max\"} pour la colonne col (vides = None, \"\" ou clé absente ; min et max sur les valeurs non vides, None si aucune).",
  """
  def profil(rows, col):
      # à toi
      pass
  """,
  """
  R = [{"cp": "1300"}, {"cp": ""}, {}, {"cp": "1000"}, {"cp": "1300"}]
  assert profil(R, "cp") == {"lignes": 5, "vides": 2, "distincts": 2, "min": "1000", "max": "1300"}
  assert profil([], "cp") == {"lignes": 0, "vides": 0, "distincts": 0, "min": None, "max": None}
  """, "vals = [r.get(col) for r in rows] ; pleins = [v for v in vals if v not in (None, \"\")], puis construis le dictionnaire.",
  """
  def profil(rows, col):
      vals = [r.get(col) for r in rows]
      pleins = [v for v in vals if v is not None and v != ""]
      return {"lignes": len(vals), "vides": len(vals) - len(pleins), "distincts": len(set(pleins)),
              "min": min(pleins) if pleins else None, "max": max(pleins) if pleins else None}
  """)
w(2, "Les valeurs les plus fréquentes", "Counter(vals).most_common(n) donne les n valeurs les plus fréquentes. Une valeur trop fréquente trahit souvent un défaut caché.",
  "Écris top_valeurs(vals, n) : la liste des n couples (valeur, nombre) les plus fréquents, sans compter None.",
  """
  from collections import Counter

  def top_valeurs(vals, n):
      # à toi
      pass
  """,
  """
  V = ["1900-01-01", "1985-02-03", None, "1900-01-01", None, None]
  assert top_valeurs(V, 1) == [("1900-01-01", 2)]
  assert top_valeurs([], 3) == []
  """, "Counter(v for v in vals if v is not None).most_common(n)",
  """
  from collections import Counter

  def top_valeurs(vals, n):
      return Counter(v for v in vals if v is not None).most_common(n)
  """)
w(2, "Les colonnes trop vides", "Les colonnes d'une table de dictionnaires = l'union de toutes les clés. Un ensemble se remplit avec |=.",
  "Écris colonnes_vides(rows, seuil) : la liste triée des colonnes dont la part de vides (None, \"\" ou absente) dépasse strictement seuil (entre 0 et 1).",
  """
  def colonnes_vides(rows, seuil):
      # à toi
      pass
  """,
  """
  R = [{"a": 1, "b": ""}, {"a": 2}, {"a": 3, "b": "x", "c": None}]
  assert colonnes_vides(R, 0.5) == ["b", "c"]
  assert colonnes_vides(R, 0.9) == ["c"]
  assert colonnes_vides([], 0.5) == []
  """, "cols = set() ; for r in rows: cols |= set(r). Puis pour chaque colonne, compte les vides avec r.get(c) in (None, \"\").",
  """
  def colonnes_vides(rows, seuil):
      cols = set()
      for r in rows:
          cols |= set(r)
      out = []
      for c in cols:
          vides = sum(1 for r in rows if r.get(c) is None or r.get(c) == "")
          if vides / len(rows) > seuil:
              out.append(c)
      return sorted(out)
  """)

w(3, "Code postal belge", "texte.isdigit() répond True si le texte ne contient que des chiffres. Un code postal belge a 4 chiffres, de 1000 à 9999.",
  "Écris cp_ok(cp) : True si cp est un texte de 4 chiffres entre 1000 et 9999.",
  """
  def cp_ok(cp):
      # à toi
      pass
  """,
  """
  assert cp_ok("1300") is True
  assert cp_ok("0999") is False
  assert cp_ok("13OO") is False
  assert cp_ok("13000") is False
  """, "len(cp) == 4 and cp.isdigit() and 1000 <= int(cp) <= 9999",
  """
  def cp_ok(cp):
      return len(cp) == 4 and cp.isdigit() and 1000 <= int(cp) <= 9999
  """)
w(3, "Une vraie date", "date.fromisoformat(\"AAAA-MM-JJ\") lève ValueError si la date n'existe pas. try / except transforme l'erreur en False.",
  "Écris date_ok(s) : True si s est une date ISO qui existe vraiment, sinon False.",
  """
  from datetime import date

  def date_ok(s):
      # à toi
      pass
  """,
  """
  assert date_ok("2024-02-29") is True
  assert date_ok("2023-02-29") is False
  assert date_ok("03/04/2025") is False
  """, "try: date.fromisoformat(s) ; return True. except ValueError: return False",
  """
  from datetime import date

  def date_ok(s):
      try:
          date.fromisoformat(s)
          return True
      except ValueError:
          return False
  """)
w(3, "Un IBAN belge", "Contrôle IBAN : on déplace les 4 premiers caractères à la fin, on remplace chaque lettre par un nombre (A=10, B=11 ... Z=35, soit int(ch, 36)), et le grand nombre obtenu modulo 97 doit valoir 1.",
  "Écris iban_be_ok(s) : enlève les espaces, vérifie \"BE\" + 14 chiffres, puis la clé modulo 97.",
  """
  def iban_be_ok(s):
      # à toi
      pass
  """,
  """
  assert iban_be_ok("BE68539007547034") is True
  assert iban_be_ok("BE68 5390 0754 7034") is True
  assert iban_be_ok("BE68539007547035") is False
  assert iban_be_ok("FR7630006000011234567890189") is False
  assert iban_be_ok("BE6853900754703") is False
  """, "s = s.replace(\" \", \"\") ; teste len(s) == 16, s[:2] == \"BE\", s[2:].isdigit() ; puis t = s[4:] + s[:4] et int(\"\".join(str(int(ch, 36)) for ch in t)) % 97 == 1",
  """
  def iban_be_ok(s):
      s = s.replace(" ", "")
      if len(s) != 16 or s[:2] != "BE" or not s[2:].isdigit():
          return False
      t = s[4:] + s[:4]
      return int("".join(str(int(ch, 36)) for ch in t)) % 97 == 1
  """)

w(4, "Règle : obligatoire", "Une règle renvoie les identifiants des lignes en défaut : c'est la liste à corriger.",
  "Écris ko_obligatoire(rows, col) : la liste des id dont la colonne col est None, vide ou absente.",
  """
  def ko_obligatoire(rows, col):
      # à toi
      pass
  """,
  """
  R = [{"id": 1, "email": "a@b.be"}, {"id": 2, "email": ""}, {"id": 3}, {"id": 4, "email": None}]
  assert ko_obligatoire(R, "email") == [2, 3, 4]
  assert ko_obligatoire([], "email") == []
  """, "[r[\"id\"] for r in rows if r.get(col) in (None, \"\")]",
  """
  def ko_obligatoire(rows, col):
      return [r["id"] for r in rows if r.get(col) is None or r.get(col) == ""]
  """)
w(4, "Règle : liste de valeurs", "Une règle de validité par liste : la valeur doit appartenir aux valeurs autorisées. Absente = en défaut.",
  "Écris ko_valeurs(rows, col, autorisees) : la liste des id dont la valeur de col n'est pas dans autorisees.",
  """
  def ko_valeurs(rows, col, autorisees):
      # à toi
      pass
  """,
  """
  R = [{"id": 1, "pays": "BE"}, {"id": 2, "pays": "XX"}, {"id": 3}]
  assert ko_valeurs(R, "pays", {"BE", "NL", "FR"}) == [2, 3]
  """, "[r[\"id\"] for r in rows if r.get(col) not in autorisees]",
  """
  def ko_valeurs(rows, col, autorisees):
      return [r["id"] for r in rows if r.get(col) not in autorisees]
  """)
w(4, "Un moteur de règles déclaratives", "Déclaratif : les règles sont des données (une liste de dictionnaires), et un seul moteur les applique. Ajouter une règle ne demande plus de code.",
  "Écris moteur(rows, regles). Chaque règle : {\"id\", \"col\", \"type\"} avec type \"obligatoire\", \"valeurs\" (+ \"valeurs\") ou \"plage\" (+ \"min\", \"max\" ; vide = en défaut). Renvoie un dictionnaire id de règle → liste des id de lignes en défaut.",
  """
  def moteur(rows, regles):
      out = {}
      for rg in regles:
          # à toi
          pass
      return out
  """,
  """
  R = [{"id": 1, "age": 30, "pays": "BE"}, {"id": 2, "age": 150, "pays": "XX"}, {"id": 3, "pays": "NL"}]
  RG = [{"id": "DQ1", "col": "age", "type": "obligatoire"},
        {"id": "DQ2", "col": "pays", "type": "valeurs", "valeurs": ["BE", "NL"]},
        {"id": "DQ3", "col": "age", "type": "plage", "min": 0, "max": 120}]
  assert moteur(R, RG) == {"DQ1": [3], "DQ2": [2], "DQ3": [2, 3]}
  assert moteur(R, []) == {}
  """, "Pour chaque ligne, v = r.get(rg[\"col\"]). Selon rg[\"type\"], décide si la ligne est en défaut ; out[rg[\"id\"]] = la liste des id en défaut.",
  """
  def moteur(rows, regles):
      out = {}
      for rg in regles:
          ko = []
          for r in rows:
              v = r.get(rg["col"])
              vide = v is None or v == ""
              if rg["type"] == "obligatoire":
                  bad = vide
              elif rg["type"] == "valeurs":
                  bad = v not in rg["valeurs"]
              else:
                  bad = vide or not (rg["min"] <= v <= rg["max"])
              if bad:
                  ko.append(r["id"])
          out[rg["id"]] = ko
      return out
  """)

w(5, "Un taux de conformité", "Taux de conformité = lignes sans défaut / lignes totales. Une ligne en défaut plusieurs fois ne compte qu'une fois : set().",
  "Écris taux_conformite(n, ids_ko) : le pourcentage de lignes conformes, arrondi à 1 décimale (100.0 si n vaut 0).",
  """
  def taux_conformite(n, ids_ko):
      # à toi
      pass
  """,
  """
  assert taux_conformite(200, [3, 7, 7]) == 99.0
  assert taux_conformite(3, [1]) == 66.7
  assert taux_conformite(0, []) == 100.0
  """, "if n == 0: return 100.0 ; return round(100 * (n - len(set(ids_ko))) / n, 1)",
  """
  def taux_conformite(n, ids_ko):
      if n == 0:
          return 100.0
      return round(100 * (n - len(set(ids_ko))) / n, 1)
  """)
w(5, "Le statut d'une règle", "Une règle critique en défaut bloque la bascule ; une règle mineure en défaut se suit.",
  "Écris statut(taux, seuil, critique) : \"OK\" si taux >= seuil, sinon \"KO CRITIQUE\" si critique est vrai, sinon \"KO\".",
  """
  def statut(taux, seuil, critique):
      # à toi
      pass
  """,
  """
  assert statut(99.5, 99, True) == "OK"
  assert statut(98, 99, True) == "KO CRITIQUE"
  assert statut(98, 99, False) == "KO"
  assert statut(99, 99, False) == "OK"
  """, "if taux >= seuil: return \"OK\" ; return \"KO CRITIQUE\" if critique else \"KO\"",
  """
  def statut(taux, seuil, critique):
      if taux >= seuil:
          return "OK"
      return "KO CRITIQUE" if critique else "KO"
  """)
w(5, "Un score pondéré", "Moyenne pondérée = somme(taux × poids) / somme(poids). Les règles importantes pèsent plus.",
  "Écris score(resultats) : liste de {\"taux\", \"poids\"} ; renvoie la moyenne pondérée arrondie à 1 décimale, 0.0 si la liste est vide.",
  """
  def score(resultats):
      # à toi
      pass
  """,
  """
  assert score([{"taux": 100, "poids": 3}, {"taux": 90, "poids": 1}]) == 97.5
  assert score([{"taux": 80, "poids": 2}]) == 80.0
  assert score([]) == 0.0
  """, "p = sum(x[\"poids\"] for x in resultats) ; if not p: return 0.0 ; puis round(sum(x[\"taux\"] * x[\"poids\"] ...) / p, 1)",
  """
  def score(resultats):
      p = sum(x["poids"] for x in resultats)
      if not p:
          return 0.0
      return round(sum(x["taux"] * x["poids"] for x in resultats) / p, 1)
  """)

w(6, "Renommer les colonnes", "Une spec de mapping simple : ancien nom → nouveau nom. Les colonnes non mappées ne passent pas (minimisation).",
  "Écris renomme(row, spec) : un nouveau dictionnaire avec seulement les colonnes de spec, renommées. Une colonne absente de row vaut None.",
  """
  def renomme(row, spec):
      # à toi
      pass
  """,
  """
  S = {"CLI_NM": "nom", "CLI_ML": "email"}
  assert renomme({"CLI_NM": "Ana", "CLI_ML": "a@b.be", "CONJ_PROF": "x"}, S) == {"nom": "Ana", "email": "a@b.be"}
  assert renomme({"CLI_NM": "Bob"}, S) == {"nom": "Bob", "email": None}
  """, "{nouveau: row.get(ancien) for ancien, nouveau in spec.items()}",
  """
  def renomme(row, spec):
      return {nouveau: row.get(ancien) for ancien, nouveau in spec.items()}
  """)
w(6, "Convertir une date", "datetime.strptime(s, \"%d/%m/%Y\") lit une date belge et lève ValueError si elle est impossible. .date().isoformat() donne AAAA-MM-JJ.",
  "Écris date_iso(s) : convertit \"JJ/MM/AAAA\" en \"AAAA-MM-JJ\", ou renvoie None si la date est invalide.",
  """
  from datetime import datetime

  def date_iso(s):
      # à toi
      pass
  """,
  """
  assert date_iso("03/04/1985") == "1985-04-03"
  assert date_iso("31/02/2024") is None
  assert date_iso("1985-04-03") is None
  """, "try: return datetime.strptime(s, \"%d/%m/%Y\").date().isoformat() except ValueError: return None",
  """
  from datetime import datetime

  def date_iso(s):
      try:
          return datetime.strptime(s, "%d/%m/%Y").date().isoformat()
      except ValueError:
          return None
  """)
w(6, "Migrer avec rejets", "Une migration propre : chaque ligne finit dans la cible ou dans les rejets, avec une raison. Aucune ne disparaît.",
  "Écris migre(rows, table) : chaque ligne {\"ID\", \"STAT\", \"DT\"} (DT au format JJ/MM/AAAA) devient {\"id\", \"statut\": table[STAT], \"effet\": date ISO}. Rejets : liste de (ID, \"statut inconnu\") ou (ID, \"date invalide\"), le statut testé d'abord. Renvoie (cible, rejets).",
  """
  from datetime import datetime

  def migre(rows, table):
      cible, rejets = [], []
      # à toi
      return cible, rejets
  """,
  """
  T = {"A": "ACTIVE", "R": "CANCELLED"}
  R = [{"ID": 1, "STAT": "A", "DT": "01/02/2020"}, {"ID": 2, "STAT": "S", "DT": "01/02/2020"},
       {"ID": 3, "STAT": "R", "DT": "31/02/2020"}, {"ID": 4, "STAT": "R", "DT": "15/12/2019"}]
  c, rj = migre(R, T)
  assert c == [{"id": 1, "statut": "ACTIVE", "effet": "2020-02-01"}, {"id": 4, "statut": "CANCELLED", "effet": "2019-12-15"}]
  assert rj == [(2, "statut inconnu"), (3, "date invalide")]
  assert len(c) + len(rj) == len(R)
  """, "Pour chaque ligne : si r[\"STAT\"] not in table, rejet ; sinon essaie strptime dans un try, rejet si ValueError ; sinon ajoute à cible.",
  """
  from datetime import datetime

  def migre(rows, table):
      cible, rejets = [], []
      for r in rows:
          if r["STAT"] not in table:
              rejets.append((r["ID"], "statut inconnu"))
              continue
          try:
              d = datetime.strptime(r["DT"], "%d/%m/%Y").date().isoformat()
          except ValueError:
              rejets.append((r["ID"], "date invalide"))
              continue
          cible.append({"id": r["ID"], "statut": table[r["STAT"]], "effet": d})
      return cible, rejets
  """)

w(7, "Comptes par valeur", "Le niveau 1 de la réconciliation : compter par entité ou par statut des deux côtés.",
  "Écris comptes_par(rows, cle) : un dictionnaire valeur de cle → nombre de lignes.",
  """
  def comptes_par(rows, cle):
      # à toi
      pass
  """,
  """
  R = [{"s": "ACTIVE"}, {"s": "CANCELLED"}, {"s": "ACTIVE"}]
  assert comptes_par(R, "s") == {"ACTIVE": 2, "CANCELLED": 1}
  assert comptes_par([], "s") == {}
  """, "d = {} ; for r in rows: d[r[cle]] = d.get(r[cle], 0) + 1",
  """
  def comptes_par(rows, cle):
      d = {}
      for r in rows:
          d[r[cle]] = d.get(r[cle], 0) + 1
      return d
  """)
w(7, "Une somme de contrôle", "Les nombres à virgule ont de petites erreurs de calcul (0.1 + 0.2 = 0.30000000000000004). On arrondit à 2 décimales avant de comparer des montants.",
  "Écris somme_controle(rows, col) : la somme de col, en ignorant les None, arrondie à 2 décimales.",
  """
  def somme_controle(rows, col):
      # à toi
      pass
  """,
  """
  R = [{"m": 0.1}, {"m": 0.2}, {"m": None}, {"m": 10}]
  assert somme_controle(R, "m") == 10.3
  assert somme_controle([], "m") == 0
  """, "round(sum(r[col] for r in rows if r[col] is not None), 2)",
  """
  def somme_controle(rows, col):
      return round(sum(r[col] for r in rows if r[col] is not None), 2)
  """)
w(7, "Un rapport de réconciliation", "Un rapport de réconciliation donne les écarts de comptes par valeur et l'écart de somme, puis un verdict.",
  "Écris reco(src, cible, cle, col) : {\"ecarts\": {valeur: (n_src, n_cible)} seulement pour les valeurs dont les comptes diffèrent, \"somme_src\", \"somme_cible\" (arrondies à 2), \"ok\": True si aucun écart de compte et sommes égales}.",
  """
  def reco(src, cible, cle, col):
      # à toi
      pass
  """,
  """
  S = [{"s": "A", "m": 10.0}, {"s": "A", "m": 5.5}, {"s": "C", "m": 1.0}]
  C = [{"s": "A", "m": 10.0}, {"s": "C", "m": 5.5}, {"s": "C", "m": 1.0}]
  assert reco(S, C, "s", "m") == {"ecarts": {"A": (2, 1), "C": (1, 2)}, "somme_src": 16.5, "somme_cible": 16.5, "ok": False}
  assert reco(S, S, "s", "m")["ok"] is True
  assert reco([], [], "s", "m") == {"ecarts": {}, "somme_src": 0, "somme_cible": 0, "ok": True}
  """, "Compte des deux côtés, parcours set(cs) | set(cc) avec .get(v, 0), puis les sommes avec round(..., 2).",
  """
  def reco(src, cible, cle, col):
      cs, cc = {}, {}
      for r in src:
          cs[r[cle]] = cs.get(r[cle], 0) + 1
      for r in cible:
          cc[r[cle]] = cc.get(r[cle], 0) + 1
      ecarts = {v: (cs.get(v, 0), cc.get(v, 0)) for v in set(cs) | set(cc) if cs.get(v, 0) != cc.get(v, 0)}
      s1 = round(sum(r[col] for r in src), 2)
      s2 = round(sum(r[col] for r in cible), 2)
      return {"ecarts": ecarts, "somme_src": s1, "somme_cible": s2, "ok": not ecarts and s1 == s2}
  """)

w(8, "Une clé de matching", "\" \".join(texte.split()) remplace les espaces multiples par un seul et enlève ceux des bords.",
  "Écris cle(f) : pour une fiche {\"nom\", \"naissance\"}, renvoie le nom normalisé (minuscules, espaces simples) + \"|\" + la date de naissance.",
  """
  def cle(f):
      # à toi
      pass
  """,
  """
  assert cle({"nom": "  Ana   LIMA ", "naissance": "1985-04-03"}) == "ana lima|1985-04-03"
  assert cle({"nom": "Bob", "naissance": "1990-01-01"}) == "bob|1990-01-01"
  """, "\" \".join(f[\"nom\"].lower().split()) + \"|\" + f[\"naissance\"]",
  """
  def cle(f):
      return " ".join(f["nom"].lower().split()) + "|" + f["naissance"]
  """)
w(8, "Regrouper les doublons", "On regroupe les fiches par clé dans un dictionnaire clé → liste d'id. Les groupes de plus d'une fiche sont des candidats doublons.",
  "Écris doublons(fiches) : un dictionnaire clé → liste triée des id, seulement pour les clés partagées par au moins 2 fiches. La fonction cle est fournie.",
  """
  def cle(f):
      return " ".join(f["nom"].lower().split()) + "|" + f["naissance"]

  def doublons(fiches):
      # à toi
      pass
  """,
  """
  F = [{"id": 1, "nom": "Ana Lima", "naissance": "1985-04-03"}, {"id": 2, "nom": "Bob", "naissance": "1990-01-01"},
       {"id": 3, "nom": "ana  lima", "naissance": "1985-04-03"}]
  assert doublons(F) == {"ana lima|1985-04-03": [1, 3]}
  assert doublons(F[:2]) == {}
  """, "g = {} ; for f in fiches: g.setdefault(cle(f), []).append(f[\"id\"]) ; puis garde les listes de taille >= 2.",
  """
  def cle(f):
      return " ".join(f["nom"].lower().split()) + "|" + f["naissance"]

  def doublons(fiches):
      g = {}
      for f in fiches:
          g.setdefault(cle(f), []).append(f["id"])
      return {k: sorted(v) for k, v in g.items() if len(v) > 1}
  """)
w(8, "Le golden record", "Règles de survie champ par champ : \"priorite\" prend la valeur non vide de la meilleure source (1 = meilleure), \"recent\" la valeur non vide la plus récente (champ maj).",
  "Écris golden(fiches, regles, priorite) : fiches {\"src\", \"maj\", + champs}, regles {champ: \"priorite\" | \"recent\"}, priorite {src: rang}. Renvoie {champ: valeur gagnante}, None si aucune valeur non vide.",
  """
  def golden(fiches, regles, priorite):
      out = {}
      for champ, regle in regles.items():
          # à toi
          pass
      return out
  """,
  """
  F = [{"src": "CRM", "maj": "2022-01-10", "email": "a@old.be", "tel": "0470 11 22 33"},
       {"src": "ERP", "maj": "2020-05-01", "email": "", "tel": "0470 99 88 77"},
       {"src": "WEB", "maj": "2025-06-02", "email": "a@new.be", "tel": None}]
  P = {"ERP": 1, "CRM": 2, "WEB": 3}
  assert golden(F, {"email": "recent", "tel": "priorite"}, P) == {"email": "a@new.be", "tel": "0470 99 88 77"}
  assert golden(F, {"email": "priorite", "tel": "recent"}, P) == {"email": "a@old.be", "tel": "0470 11 22 33"}
  assert golden(F, {"fax": "recent"}, P) == {"fax": None}
  """, "c = [f for f in fiches if f.get(champ) not in (None, \"\")] ; si recent : max(c, key=lambda f: f[\"maj\"]) ; sinon min(c, key=lambda f: priorite[f[\"src\"]]).",
  """
  def golden(fiches, regles, priorite):
      out = {}
      for champ, regle in regles.items():
          c = [f for f in fiches if f.get(champ) is not None and f.get(champ) != ""]
          if not c:
              out[champ] = None
          elif regle == "recent":
              out[champ] = max(c, key=lambda f: f["maj"])[champ]
          else:
              out[champ] = min(c, key=lambda f: priorite[f["src"]])[champ]
      return out
  """)

w(9, "Pseudonymiser une valeur", "hashlib.sha256((sel + valeur).encode()).hexdigest() donne une empreinte. Le sel est secret et gardé à part : c'est une pseudonymisation, pas une anonymisation.",
  "Écris pseudo(valeur, sel) : les 16 premiers caractères du sha256 hexadécimal de sel + valeur.",
  """
  import hashlib

  def pseudo(valeur, sel):
      # à toi
      pass
  """,
  """
  import hashlib
  assert pseudo("BE68539007547034", "k9") == hashlib.sha256(b"k9BE68539007547034").hexdigest()[:16]
  assert pseudo("x", "a") != pseudo("x", "b")
  assert pseudo("x", "a") == pseudo("x", "a")
  assert len(pseudo("x", "a")) == 16
  """, "return hashlib.sha256((sel + valeur).encode()).hexdigest()[:16]",
  """
  import hashlib

  def pseudo(valeur, sel):
      return hashlib.sha256((sel + valeur).encode()).hexdigest()[:16]
  """)
w(9, "Masquer un email", "texte.split(\"@\") coupe en deux. Un nombre fixe d'étoiles cache aussi la longueur du nom.",
  "Écris masque_email(e) : garde la première lettre, met \"***\", puis \"@\" et le domaine. \"ana.lima@mail.be\" devient \"a***@mail.be\". Renvoie None si e ne contient pas exactement un @.",
  """
  def masque_email(e):
      # à toi
      pass
  """,
  """
  assert masque_email("ana.lima@mail.be") == "a***@mail.be"
  assert masque_email("b@x.be") == "b***@x.be"
  assert masque_email("pas-un-email") is None
  """, "if e.count(\"@\") != 1: return None ; local, dom = e.split(\"@\") ; return local[0] + \"***@\" + dom",
  """
  def masque_email(e):
      if e.count("@") != 1:
          return None
      local, dom = e.split("@")
      return local[0] + "***@" + dom
  """)
w(9, "Un jeu de test protégé", "On assemble : identifiant pseudonymisé (les jointures restent possibles), nom et email masqués, montants intacts pour que les tests restent réalistes.",
  "Écris jeu_test(rows, sel) : chaque ligne {\"id\", \"nom\", \"email\", \"prime\"} devient {\"id\": pseudo(str(id), sel), \"nom\": première lettre + \"***\", \"email\": masque_email(email), \"prime\": inchangée}. pseudo et masque_email sont fournies.",
  """
  import hashlib

  def pseudo(valeur, sel):
      return hashlib.sha256((sel + valeur).encode()).hexdigest()[:16]

  def masque_email(e):
      if e.count("@") != 1:
          return None
      local, dom = e.split("@")
      return local[0] + "***@" + dom

  def jeu_test(rows, sel):
      # à toi
      pass
  """,
  """
  R = [{"id": 7, "nom": "Lambert", "email": "j.lambert@mail.be", "prime": 420.5}]
  t = jeu_test(R, "k9")
  assert t == [{"id": pseudo("7", "k9"), "nom": "L***", "email": "j***@mail.be", "prime": 420.5}]
  assert R[0]["nom"] == "Lambert"
  assert jeu_test([], "k9") == []
  """, "Une compréhension de liste qui fabrique un NOUVEAU dictionnaire par ligne (ne modifie pas rows).",
  """
  import hashlib

  def pseudo(valeur, sel):
      return hashlib.sha256((sel + valeur).encode()).hexdigest()[:16]

  def masque_email(e):
      if e.count("@") != 1:
          return None
      local, dom = e.split("@")
      return local[0] + "***@" + dom

  def jeu_test(rows, sel):
      return [{"id": pseudo(str(r["id"]), sel), "nom": r["nom"][0] + "***", "email": masque_email(r["email"]), "prime": r["prime"]} for r in rows]
  """)

w(10, "Durée de conservation échue", "d.replace(year=d.year + n) avance une date de n années. Les dates se comparent avec <=.",
  "Écris expire(fin, auj, annees) : fin et auj en texte ISO ; True si fin + annees ans <= auj.",
  """
  from datetime import date

  def expire(fin, auj, annees):
      # à toi
      pass
  """,
  """
  assert expire("2015-03-01", "2026-12-04", 10) is True
  assert expire("2017-03-01", "2026-12-04", 10) is False
  assert expire("2016-12-04", "2026-12-04", 10) is True
  """, "d = date.fromisoformat(fin) ; return d.replace(year=d.year + annees) <= date.fromisoformat(auj)",
  """
  from datetime import date

  def expire(fin, auj, annees):
      d = date.fromisoformat(fin)
      return d.replace(year=d.year + annees) <= date.fromisoformat(auj)
  """)
w(10, "Les lignes à purger", "Un contrat encore en cours (fin à None) n'est jamais à purger.",
  "Écris a_purger(rows, auj, annees) : la liste des id dont \"fin\" n'est pas None et dont la durée de conservation est échue. expire est fournie.",
  """
  from datetime import date

  def expire(fin, auj, annees):
      d = date.fromisoformat(fin)
      return d.replace(year=d.year + annees) <= date.fromisoformat(auj)

  def a_purger(rows, auj, annees):
      # à toi
      pass
  """,
  """
  R = [{"id": 1, "fin": "2010-06-30"}, {"id": 2, "fin": None}, {"id": 3, "fin": "2020-01-01"}]
  assert a_purger(R, "2026-12-04", 10) == [1]
  assert a_purger(R, "2026-12-04", 5) == [1, 3]
  """, "[r[\"id\"] for r in rows if r[\"fin\"] is not None and expire(r[\"fin\"], auj, annees)]",
  """
  from datetime import date

  def expire(fin, auj, annees):
      d = date.fromisoformat(fin)
      return d.replace(year=d.year + annees) <= date.fromisoformat(auj)

  def a_purger(rows, auj, annees):
      return [r["id"] for r in rows if r["fin"] is not None and expire(r["fin"], auj, annees)]
  """)
w(10, "La décision de go/no-go", "any(...) répond True si au moins un élément est vrai. Un critique KO = NO-GO ; seulement des mineurs KO = GO CONDITIONNEL, à faire accepter par écrit.",
  "Écris decision(controles) : liste de {\"critique\": bool, \"ok\": bool}. Renvoie \"NO-GO\", \"GO CONDITIONNEL\" ou \"GO\".",
  """
  def decision(controles):
      # à toi
      pass
  """,
  """
  assert decision([{"critique": True, "ok": True}, {"critique": False, "ok": True}]) == "GO"
  assert decision([{"critique": True, "ok": True}, {"critique": False, "ok": False}]) == "GO CONDITIONNEL"
  assert decision([{"critique": True, "ok": False}, {"critique": False, "ok": False}]) == "NO-GO"
  assert decision([]) == "GO"
  """, "if any(c[\"critique\"] and not c[\"ok\"] for c in controles): return \"NO-GO\" ; puis any(not c[\"ok\"] ...)",
  """
  def decision(controles):
      if any(c["critique"] and not c["ok"] for c in controles):
          return "NO-GO"
      if any(not c["ok"] for c in controles):
          return "GO CONDITIONNEL"
      return "GO"
  """)

XW = []
def xw(title, task, starter, tests, solution):
    XW.append(dict(title=title, task=task, starter=D(starter) + "\n", tests=D(tests), solution=D(solution)))
xw("Mini-migration complète",
   "Écris migration(src, table). src : lignes {\"ID\", \"STAT\", \"PRIME\"} où PRIME est un texte à virgule décimale (\"120,50\"). Chaque ligne devient {\"id\", \"statut\": table[STAT], \"prime\": float}. Une ligne au statut hors table ou à la prime illisible va dans les rejets (liste triée des ID). Renvoie {\"cible\": [...], \"rejets\": [...], \"reco\": {\"src\": nb lignes source, \"cible\": nb lignes cible, \"rejets\": nb rejets, \"somme_cible\": somme des primes cible arrondie à 2}, \"decision\": \"GO\" si src == cible + rejets et rejets <= 1 % de src, sinon \"NO-GO\"}.",
   """
   def migration(src, table):
       # à toi
       pass
   """,
   """
   T = {"A": "ACTIVE", "R": "CANCELLED"}
   S = [{"ID": 3, "STAT": "A", "PRIME": "120,50"}, {"ID": 1, "STAT": "R", "PRIME": "80"},
        {"ID": 2, "STAT": "S", "PRIME": "10,00"}, {"ID": 4, "STAT": "A", "PRIME": "abc"}]
   m = migration(S, T)
   assert m["cible"] == [{"id": 3, "statut": "ACTIVE", "prime": 120.5}, {"id": 1, "statut": "CANCELLED", "prime": 80.0}]
   assert m["rejets"] == [2, 4]
   assert m["reco"] == {"src": 4, "cible": 2, "rejets": 2, "somme_cible": 200.5}
   assert m["decision"] == "NO-GO"
   B = [{"ID": i, "STAT": "A", "PRIME": "1,10"} for i in range(200)] + [{"ID": 999, "STAT": "Z", "PRIME": "1"}]
   m2 = migration(B, T)
   assert m2["reco"] == {"src": 201, "cible": 200, "rejets": 1, "somme_cible": 220.0}
   assert m2["decision"] == "GO"
   """,
   """
   def migration(src, table):
       cible, rejets = [], []
       for r in src:
           try:
               p = float(r["PRIME"].replace(",", "."))
           except ValueError:
               p = None
           if r["STAT"] not in table or p is None:
               rejets.append(r["ID"])
           else:
               cible.append({"id": r["ID"], "statut": table[r["STAT"]], "prime": p})
       reco = {"src": len(src), "cible": len(cible), "rejets": len(rejets), "somme_cible": round(sum(c["prime"] for c in cible), 2)}
       go = reco["src"] == reco["cible"] + reco["rejets"] and reco["rejets"] <= 0.01 * reco["src"]
       return {"cible": cible, "rejets": sorted(rejets), "reco": reco, "decision": "GO" if go else "NO-GO"}
   """)
xw("Rapport de qualité déclaratif",
   "Écris controle(rows, regles). Chaque ligne a un \"id\". Chaque règle : {\"id\", \"col\", \"type\": \"obligatoire\" | \"valeurs\" (+ \"valeurs\") | \"plage\" (+ \"min\", \"max\"), \"seuil\" (en %), \"critique\": bool}. Une valeur vide (None, \"\" ou absente) est en défaut pour les 3 types. Renvoie {\"regles\": {id: {\"taux\": % de lignes conformes arrondi à 1 (100.0 si aucune ligne), \"statut\": \"OK\" si taux >= seuil sinon \"KO\"}}, \"score\": moyenne simple des taux arrondie à 1 (100.0 sans règle), \"decision\": \"NO-GO\" si une règle critique est KO, sinon \"GO\"}.",
   """
   def controle(rows, regles):
       # à toi
       pass
   """,
   """
   R = [{"id": 1, "email": "a@b.be", "pays": "BE", "age": 40}, {"id": 2, "email": "", "pays": "BE", "age": 130},
        {"id": 3, "email": "c@d.be", "pays": "XX", "age": 25}, {"id": 4, "email": "e@f.be", "pays": "NL"}]
   RG = [{"id": "DQ1", "col": "email", "type": "obligatoire", "seuil": 75, "critique": True},
         {"id": "DQ2", "col": "pays", "type": "valeurs", "valeurs": ["BE", "NL", "FR"], "seuil": 90, "critique": False},
         {"id": "DQ3", "col": "age", "type": "plage", "min": 0, "max": 120, "seuil": 50, "critique": True}]
   out = controle(R, RG)
   assert out["regles"] == {"DQ1": {"taux": 75.0, "statut": "OK"}, "DQ2": {"taux": 75.0, "statut": "KO"}, "DQ3": {"taux": 50.0, "statut": "OK"}}
   assert out["score"] == 66.7
   assert out["decision"] == "GO"
   RG[0]["seuil"] = 80
   assert controle(R, RG)["decision"] == "NO-GO"
   assert controle([], RG)["score"] == 100.0
   assert controle(R, []) == {"regles": {}, "score": 100.0, "decision": "GO"}
   """,
   """
   def controle(rows, regles):
       res = {}
       nogo = False
       for rg in regles:
           ko = 0
           for r in rows:
               v = r.get(rg["col"])
               if v is None or v == "":
                   bad = True
               elif rg["type"] == "valeurs":
                   bad = v not in rg["valeurs"]
               elif rg["type"] == "plage":
                   bad = not (rg["min"] <= v <= rg["max"])
               else:
                   bad = False
               ko += bad
           taux = round(100 * (len(rows) - ko) / len(rows), 1) if rows else 100.0
           st = "OK" if taux >= rg["seuil"] else "KO"
           if st == "KO" and rg["critique"]:
               nogo = True
           res[rg["id"]] = {"taux": taux, "statut": st}
       score = round(sum(x["taux"] for x in res.values()) / len(res), 1) if res else 100.0
       return {"regles": res, "score": score, "decision": "NO-GO" if nogo else "GO"}
   """)
xw("Jeu de test conforme au RGPD",
   "Écris prepare_test(rows, sel, auj). rows : {\"id\", \"nom\", \"email\", \"fin\"} (fin : date ISO de fin de contrat, ou None si en cours). Écarte les lignes dont fin + 10 ans <= auj (elles sont à purger, pas à copier). Pour les autres, renvoie {\"id\": les 16 premiers caractères du sha256 hexadécimal de sel + str(id), \"nom\": première lettre + \"***\", \"email\": première lettre + \"***@\" + domaine, \"fin\": inchangée}, dans le même ordre, sans modifier rows.",
   """
   import hashlib
   from datetime import date

   def prepare_test(rows, sel, auj):
       # à toi
       pass
   """,
   """
   import hashlib
   R = [{"id": 1, "nom": "Lambert", "email": "j.lambert@mail.be", "fin": None},
        {"id": 2, "nom": "Dupont", "email": "m.dupont@x.be", "fin": "2012-05-01"},
        {"id": 3, "nom": "Peeters", "email": "an@y.be", "fin": "2020-01-15"}]
   t = prepare_test(R, "k9", "2026-12-04")
   h = lambda i: hashlib.sha256(("k9" + str(i)).encode()).hexdigest()[:16]
   assert t == [{"id": h(1), "nom": "L***", "email": "j***@mail.be", "fin": None},
                {"id": h(3), "nom": "P***", "email": "a***@y.be", "fin": "2020-01-15"}]
   assert R[0]["nom"] == "Lambert" and len(R) == 3
   assert prepare_test(R, "k9", "2040-01-01") == [t[0]]
   """,
   """
   import hashlib
   from datetime import date

   def prepare_test(rows, sel, auj):
       a = date.fromisoformat(auj)
       out = []
       for r in rows:
           if r["fin"] is not None:
               d = date.fromisoformat(r["fin"])
               if d.replace(year=d.year + 10) <= a:
                   continue
           local, dom = r["email"].split("@")
           out.append({"id": hashlib.sha256((sel + str(r["id"])).encode()).hexdigest()[:16],
                       "nom": r["nom"][0] + "***", "email": local[0] + "***@" + dom, "fin": r["fin"]})
       return out
   """)

# ---------------- Vérifications ----------------
def check_concept(item, tag):
    if len(item["options"]) != 3:
        errors.append(f"{tag}: il faut 3 options")
    if len(set(item["options"])) != len(item["options"]):
        errors.append(f"{tag}: options en double")
    if not 0 <= item["answer"] < len(item["options"]):
        errors.append(f"{tag}: answer hors limites")

def check_fill(item, tag):
    check_concept(item, tag)
    if item["code"].count("___") != 1:
        errors.append(f"{tag}: il faut exactement un ___")
    if item["want"] is None:
        return  # artefact de décision (spec de mapping, règle, plan) : non exécutable
    for j, o in enumerate(item["options"]):
        got = run(item["code"].replace("___", o))
        if j == item["answer"] and got != item["want"]:
            errors.append(f"{tag}: bonne option donne {got!r} au lieu de {item['want']!r}")
        if j != item["answer"] and got == item["want"]:
            errors.append(f"{tag}: option fausse {o!r} donne aussi le bon résultat")

def check_write(item, tag):
    out = run(item["solution"] + "\n" + item["tests"])
    if out != "":
        errors.append(f"{tag}: la solution ne passe pas les tests : {out}")
    if run(item["starter"] + "\n" + item["tests"]) == "":
        errors.append(f"{tag}: le code de départ passe déjà les tests")

for x in R: check_concept(x, f"comprendre {x['lv']}.{x['title']}")
for i, x in enumerate(XR): check_concept(x, f"examen comprendre {i + 1}")
for x in C: check_fill(x, f"compléter {x['lv']}.{x['title']}")
for i, x in enumerate(XC): check_fill(x, f"examen compléter {i + 1}")
for x in W: check_write(x, f"construire {x['lv']}.{x['title']}")
for i, x in enumerate(XW): check_write(x, f"examen construire {i + 1}")
for name, arr in (("comprendre", R), ("compléter", C), ("construire", W)):
    if len(arr) != 30:
        errors.append(f"{name}: {len(arr)} leçons au lieu de 30")
    for lv in range(1, 11):
        if sum(1 for x in arr if x["lv"] == lv) != 3:
            errors.append(f"{name}: niveau {lv} n'a pas 3 leçons")
if (len(XR), len(XC), len(XW)) != (12, 12, 3):
    errors.append(f"examens : {len(XR)}/{len(XC)}/{len(XW)} au lieu de 12/12/3")
# Les QCM ne doivent pas se trahir : la bonne réponse ne peut pas être presque toujours la plus longue.
qcm = R + XR + [x for x in C + XC if x["want"] is None]
longest = sum(1 for x in qcm if len(x["options"][x["answer"]]) > max(len(o) for j, o in enumerate(x["options"]) if j != x["answer"]))
if longest > len(qcm) * 0.5:
    errors.append(f"bonne réponse strictement la plus longue dans {longest}/{len(qcm)} QCM : rééquilibrer")
# Pas de tirets longs ni demi-cadratins, nulle part.
def strings(o):
    if isinstance(o, str): yield o
    elif isinstance(o, dict):
        for v in o.values(): yield from strings(v)
    elif isinstance(o, list):
        for v in o: yield from strings(v)
for s in strings([R, XR, C, XC, W, XW, LV1, LV2, LV3]):
    if "—" in s or "–" in s:
        errors.append(f"tiret long interdit : {s[:60]!r}")
if errors:
    print("\n".join(errors)); sys.exit(1)

# ---------------- Export JS ----------------
def ids(prefix, arr):
    n = {}
    for x in arr:
        n[x["lv"]] = n.get(x["lv"], 0) + 1
        x["id"] = f"{prefix}{x['lv']:02d}{'abc'[n[x['lv']] - 1]}"

def opt(d, **kw):
    return {**d, **{k: v for k, v in kw.items() if v is not None}}

ids("vdr", R); ids("vdc", C); ids("vdw", W)
all_ids = [x["id"] for x in R + C + W]
assert len(set(all_ids)) == len(all_ids)
grade1 = dict(n=1, key="vdo1", name="Débutant", verb="Comprendre", kanji="初", color="--fin", levels=LV1,
              intro="Le métier de Data Migration et Data Quality Lead, en décisions concrètes : cycle de migration, dimensions de la qualité, gouvernance, MDM, RGPD, NIS2, AI Act et sécurité. Une notion par leçon, faits vérifiés sur les textes officiels (ce n'est pas un avis juridique). Examen : 12 situations inédites, 10 bonnes réponses pour passer.",
              lessons=[opt(dict(id=x["id"], lv=x["lv"], title=x["title"], quiz=True, base=x["base"]), code=x["code"]) | dict(q=x["q"], options=x["options"], answer=x["answer"], explain=x["explain"]) for x in R],
              exam=dict(kind="quiz", pass_=10, items=[opt({}, code=x["code"]) | dict(q=x["q"], options=x["options"], answer=x["answer"]) for x in XR]))
grade2 = dict(n=2, key="vdo2", name="Intermédiaire", verb="Compléter", kanji="中", color="--ai", levels=LV2,
              intro="Des artefacts de ton travail avec un trou ___ : ligne de mapping, règle de qualité, critère de go/no-go, plan de réconciliation. Puis les mêmes gestes en Python, où seule la bonne option donne le résultat attendu (tout est vérifié en exécutant le code). Examen : 12 trous inédits, 10 bonnes réponses pour passer.",
              lessons=[opt(dict(id=x["id"], lv=x["lv"], title=x["title"], quiz=True, base=x["base"], code=x["code"]), want=x["want"]) | dict(q=x["q"], options=x["options"], answer=x["answer"], explain=x["explain"]) for x in C],
              exam=dict(kind="quiz", pass_=10, items=[opt(dict(code=x["code"]), want=x["want"]) | dict(q=x["q"], options=x["options"], answer=x["answer"]) for x in XC]))
grade3 = dict(n=3, key="vdo3", name="Master", verb="Construire", kanji="上", color="--accent", levels=LV3, runner="py",
              intro="Tu construis ta boîte à outils de Lead : profiler, moteur de règles de qualité, mapping avec rejets, réconciliation, golden record, pseudonymisation, masquage, conservation, go/no-go. Python standard uniquement, vérifié par des tests dans ton téléphone. Examen : 3 scripts de travail sans indice, dont une mini-migration complète.",
              lessons=[dict(id=x["id"], lv=x["lv"], title=x["title"], base=x["base"], task=x["task"], starter=x["starter"], tests=x["tests"], hint=x["hint"]) for x in W],
              exam=dict(kind="write", pass_=3, items=[dict(id=f"vdwx{i + 1}", title=x["title"], task=x["task"], starter=x["starter"], tests=x["tests"]) for i, x in enumerate(XW)]))
for g in (grade1, grade2, grade3):
    g["exam"]["pass"] = g["exam"].pop("pass_")
cursus = dict(name="Voie de la donnée", kanji="質", color="--aiki", stat="data", diploma="免許皆伝", grades=[grade1, grade2, grade3])
js = ("// Voie de la donnée : migration, qualité et sécurité des données. 3 grades (comprendre, compléter, construire), 10 niveaux de 3 leçons, un examen par grade.\n"
      "// GÉNÉRÉ par tools/cursus_donnee.py (le code y est exécuté et vérifié, les faits réglementaires sourcés). Modifier le script, pas ce fichier.\n"
      "window.CURSUS = window.CURSUS || {};\nwindow.CURSUS.donnee = " + json.dumps(cursus, ensure_ascii=False, indent=1) + ";\n")
open(os.path.join(ROOT, "data", "cursus-donnee.js"), "w").write(js)
print("OK", len(R), len(XR), len(C), len(XC), len(W), len(XW))
