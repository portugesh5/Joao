// Voie de la donnée : migration, qualité et sécurité des données. 3 grades (comprendre, compléter, construire), 10 niveaux de 3 leçons, un examen par grade.
// GÉNÉRÉ par tools/cursus_donnee.py (le code y est exécuté et vérifié, les faits réglementaires sourcés). Modifier le script, pas ce fichier.
window.CURSUS = window.CURSUS || {};
window.CURSUS.donnee = {
 "name": "Voie de la donnée",
 "kanji": "質",
 "color": "--aiki",
 "stat": "data",
 "diploma": "免許皆伝",
 "grades": [
  {
   "n": 1,
   "key": "vdo1",
   "name": "Débutant",
   "verb": "Comprendre",
   "kanji": "初",
   "color": "--fin",
   "levels": [
    "Le cycle d'une migration",
    "Du profiling au chargement",
    "Qualité : les dimensions (1)",
    "Qualité : les dimensions (2)",
    "Contrôler et tracer",
    "Gouvernance et MDM",
    "RGPD : les principes",
    "RGPD : en pratique",
    "Incidents et réglementation",
    "Sécurité au quotidien"
   ],
   "intro": "Le métier de Data Migration et Data Quality Lead, en décisions concrètes : cycle de migration, dimensions de la qualité, gouvernance, MDM, RGPD, NIS2, AI Act et sécurité. Une notion par leçon, faits vérifiés sur les textes officiels (ce n'est pas un avis juridique). Examen : 12 situations inédites, 10 bonnes réponses pour passer.",
   "lessons": [
    {
     "id": "vdr01a",
     "lv": 1,
     "title": "Le cadrage d'abord",
     "quiz": true,
     "base": "Une migration commence par le cadrage : quels objets on migre, quel historique on reprend, quelles sources, qui décide, et à quels critères on reconnaît la réussite.",
     "q": "Premier jour du projet de migration. Que produis-tu en premier ?",
     "options": [
      "Le cadrage : périmètre, historique repris, décideurs, critères de succès",
      "Les premiers scripts d'extraction, pour montrer vite un résultat",
      "Le mapping complet colonne par colonne de toutes les tables"
     ],
     "answer": 0,
     "explain": "Sans périmètre ni critères de succès écrits, chaque débat revient à la fin, au pire moment. Le mapping et les scripts viennent après, quand on sait quoi migrer et pourquoi."
    },
    {
     "id": "vdr01b",
     "lv": 1,
     "title": "Le cycle complet",
     "quiz": true,
     "base": "Le cycle : cadrage, profiling, mapping et règles de transformation, chargements à blanc, réconciliation, go/no-go, bascule, puis hypercare.",
     "q": "La bascule est faite dimanche soir. Quelle étape commence lundi matin ?",
     "options": [
      "L'hypercare : support renforcé, contrôles quotidiens, incidents suivis de près",
      "La clôture du projet : l'équipe passe sur un autre sujet dès lundi matin, comme prévu",
      "Un nouveau chargement à blanc pour vérifier que tout est bien passé"
     ],
     "answer": 0,
     "explain": "Les premiers jours en production révèlent ce que les tests n'ont pas vu. L'hypercare garde l'équipe mobilisée, avec des contrôles et une file d'incidents prioritaire, pendant une durée fixée d'avance."
    },
    {
     "id": "vdr01c",
     "lv": 1,
     "title": "Un go/no-go se prépare",
     "quiz": true,
     "base": "Le go/no-go est la décision formelle de basculer ou non. Ses critères sont chiffrés, écrits et validés par le métier bien avant le jour J.",
     "q": "Quand fixes-tu les critères de go/no-go ?",
     "options": [
      "Tôt, pendant la préparation, puis on les mesure à chaque chargement à blanc",
      "La veille de la bascule, quand on connaît enfin les vrais résultats des tests",
      "Après la bascule, pour décider si on garde la nouvelle application"
     ],
     "answer": 0,
     "explain": "Des critères fixés la veille s'adaptent aux résultats, donc ne protègent plus personne. Fixés tôt, ils deviennent une cible mesurée à chaque répétition."
    },
    {
     "id": "vdr02a",
     "lv": 2,
     "title": "Le profiling",
     "quiz": true,
     "base": "Le profiling mesure ce que contiennent vraiment les données : taux de vides, valeurs distinctes, min, max, valeurs les plus fréquentes. Il révèle les surprises avant le mapping.",
     "q": "Le profiling de date_naissance montre 4 % de 1900-01-01. Qu'en conclus-tu ?",
     "options": [
      "C'est sans doute une valeur par défaut qui cache des dates inconnues",
      "4 % des clients sont nés en 1900, il faut le signaler au métier",
      "Rien, le profiling sert seulement à compter les valeurs nulles"
     ],
     "answer": 0,
     "explain": "Une valeur trop fréquente et peu plausible est un vide déguisé. En SQL : GROUP BY date_naissance ORDER BY COUNT(*) DESC. La règle de mapping devra dire quoi en faire."
    },
    {
     "id": "vdr02b",
     "lv": 2,
     "title": "Une règle de transformation",
     "quiz": true,
     "base": "Une règle de transformation dit comment passer de la valeur source à la valeur cible. Elle doit prévoir les valeurs qu'elle ne connaît pas.",
     "code": "Source : POLICY.STAT_CD   valeurs vues : A, R, S\nCible  : contract.status  ACTIVE, CANCELLED\nRègle  : A -> ACTIVE ; R -> CANCELLED",
     "q": "La source contient aussi des 'S'. Que manque-t-il à cette règle ?",
     "options": [
      "Le sort des valeurs hors table : rejet tracé, exception ou défaut validé",
      "Rien : les 'S' seront ignorés proprement par l'outil de chargement",
      "Une colonne de plus dans la cible pour garder le code source brut"
     ],
     "answer": 0,
     "explain": "Une valeur non prévue finit en NULL, en erreur ou en défaut silencieux. La règle doit le dire, et le métier doit valider le choix."
    },
    {
     "id": "vdr02c",
     "lv": 2,
     "title": "Le chargement à blanc",
     "quiz": true,
     "base": "Un chargement à blanc (dry run, mock load) rejoue toute la migration sur un environnement de test, avec des données réelles protégées, sans toucher la production.",
     "q": "À quoi sert surtout un chargement à blanc ?",
     "options": [
      "Mesurer la durée, les rejets et les écarts avant le jour J",
      "Former les utilisateurs finaux sur la nouvelle application",
      "Remplacer la réconciliation, qui devient alors inutile"
     ],
     "answer": 0,
     "explain": "Chaque répétition donne des chiffres : temps de chargement (tient-il dans la fenêtre de bascule ?), lignes rejetées, écarts. On en fait souvent trois ou plus, jusqu'à des résultats stables."
    },
    {
     "id": "vdr03a",
     "lv": 3,
     "title": "Complétude",
     "quiz": true,
     "base": "Complétude : la donnée attendue est-elle présente ? On la mesure en % de lignes où le champ obligatoire est rempli.",
     "q": "18 % des contrats n'ont pas de date d'effet. Quelle dimension est touchée ?",
     "options": [
      "La complétude",
      "La validité",
      "La fraîcheur"
     ],
     "answer": 0,
     "explain": "Un champ vide qui devrait être rempli, c'est la complétude. En SQL : COUNT(*) - COUNT(date_effet)."
    },
    {
     "id": "vdr03b",
     "lv": 3,
     "title": "Validité",
     "quiz": true,
     "base": "Validité : la valeur respecte-t-elle le format, le type ou la liste de valeurs autorisées ? Une valeur peut être présente et invalide.",
     "q": "L'email vaut 'ana@mail' (pas de domaine complet). Quelle dimension est touchée ?",
     "options": [
      "La validité",
      "La complétude",
      "L'exactitude"
     ],
     "answer": 0,
     "explain": "Le champ est rempli, donc complet, mais il ne respecte pas le format attendu. On contrôle la validité par des règles : format, liste de valeurs, plage."
    },
    {
     "id": "vdr03c",
     "lv": 3,
     "title": "Exactitude",
     "quiz": true,
     "base": "Exactitude : la valeur correspond-elle à la réalité ? Elle se vérifie contre une référence (pièce, registre, client), pas seulement contre un format.",
     "q": "La date de naissance 1985-03-12 est bien formée, mais le client est né le 12/03/1958. Quelle dimension ?",
     "options": [
      "L'exactitude",
      "La validité",
      "La cohérence"
     ],
     "answer": 0,
     "explain": "La valeur est valide (une vraie date), mais fausse. L'exactitude est la plus chère à mesurer : il faut une source de vérité."
    },
    {
     "id": "vdr04a",
     "lv": 4,
     "title": "Cohérence",
     "quiz": true,
     "base": "Cohérence : les données ne se contredisent pas, entre deux champs, deux tables ou deux systèmes.",
     "q": "Un contrat est ACTIVE alors que son assuré est enregistré décédé depuis 2023. Quelle dimension ?",
     "options": [
      "La cohérence",
      "L'unicité",
      "La complétude"
     ],
     "answer": 0,
     "explain": "Chaque valeur peut être valide seule ; c'est leur combinaison qui est impossible. En SQL, une jointure contrats / personnes avec une condition croisée l'attrape."
    },
    {
     "id": "vdr04b",
     "lv": 4,
     "title": "Unicité",
     "quiz": true,
     "base": "Unicité : un objet du monde réel n'est enregistré qu'une fois. Les doublons faussent les comptes et les envois.",
     "q": "Deux clients actifs ont le même numéro national. Quelle dimension est touchée ?",
     "options": [
      "L'unicité",
      "L'exactitude",
      "La validité"
     ],
     "answer": 0,
     "explain": "Un identifiant qui devrait être unique apparaît deux fois. En SQL : GROUP BY num_national HAVING COUNT(*) > 1. Ce sont des candidats doublons, à analyser avant fusion."
    },
    {
     "id": "vdr04c",
     "lv": 4,
     "title": "Fraîcheur",
     "quiz": true,
     "base": "Fraîcheur : la donnée est-elle assez récente pour son usage ? On la compare à un engagement, par exemple « chargée à J-1 ».",
     "q": "Le tableau de bord des sinistres promet J-1 mais montre des données de 5 jours. Quelle dimension ?",
     "options": [
      "La fraîcheur",
      "La cohérence",
      "La complétude"
     ],
     "answer": 0,
     "explain": "Les chiffres peuvent être justes et complets, mais trop vieux pour décider. On contrôle la date du dernier chargement contre l'engagement."
    },
    {
     "id": "vdr05a",
     "lv": 5,
     "title": "Une règle de qualité utile",
     "quiz": true,
     "base": "Une règle de qualité exploitable a un contrôle mesurable, un seuil, une fréquence et un responsable qui fait corriger.",
     "q": "Laquelle est une vraie règle de qualité ?",
     "options": [
      "Email valide pour 98 % des clients actifs, contrôle quotidien, suivi par le steward Clients",
      "Les emails clients doivent être de bonne qualité dans tous les systèmes",
      "Tous les emails sont corrects à 100 %, vérifiés par l'équipe IT"
     ],
     "answer": 0,
     "explain": "Sans seuil, pas de décision ; sans responsable, personne ne corrige. Une règle floue ne se mesure pas, une règle à 100 % sans propriétaire ne tient pas."
    },
    {
     "id": "vdr05b",
     "lv": 5,
     "title": "Les sommes de contrôle",
     "quiz": true,
     "base": "Réconcilier, c'est prouver que la cible contient ce que la source contenait : comptes de lignes, mais aussi sommes de contrôle sur les montants et les dates.",
     "q": "Ton rapport de réconciliation compare seulement le nombre de lignes. Que peut-il laisser passer ?",
     "options": [
      "Des primes mal converties, par exemple des centimes lus comme des euros",
      "Un contrat oublié par le chargement entre la source et la cible de production",
      "Un contrat chargé deux fois dans la cible par erreur de reprise"
     ],
     "answer": 0,
     "explain": "Un contrat manquant ou en double change le compte. Un montant faux ne le change pas : seule une somme de contrôle sur la colonne le voit."
    },
    {
     "id": "vdr05c",
     "lv": 5,
     "title": "Le lignage",
     "quiz": true,
     "base": "Le lignage (data lineage) décrit le chemin d'une donnée : sa source, les transformations subies et les tables ou rapports qui l'utilisent.",
     "q": "Un auditeur demande d'où vient prime_annuelle du datamart et ce qu'elle a subi. Qu'est-ce qui répond ?",
     "options": [
      "Le lignage de la colonne, de la source au datamart",
      "Le dictionnaire de données, qui donne la définition",
      "Le profiling de la colonne dans le datamart"
     ],
     "answer": 0,
     "explain": "Le dictionnaire dit ce que la colonne signifie, le profiling ce qu'elle contient, le lignage d'où elle vient. Ton document de mapping est un morceau de lignage : garde-le à jour."
    },
    {
     "id": "vdr06a",
     "lv": 6,
     "title": "Data owner et data steward",
     "quiz": true,
     "base": "Le data owner (métier) est responsable d'un domaine de données et tranche les règles. Le data steward fait vivre la qualité au quotidien : suivi, corrections, documentation.",
     "q": "Qui décide si les contrats suspendus deviennent ACTIVE ou CANCELLED dans la cible ?",
     "options": [
      "Le data owner Contrats, responsable métier de la donnée",
      "Le data steward, qui connaît le mieux les anomalies",
      "L'équipe de développement qui écrit le chargement"
     ],
     "answer": 0,
     "explain": "Une règle de gestion engage le métier : c'est au owner de trancher, par écrit. Le steward prépare l'analyse et suit l'application, les développeurs codent la décision."
    },
    {
     "id": "vdr06b",
     "lv": 6,
     "title": "Le golden record",
     "quiz": true,
     "base": "Le MDM (Master Data Management) gère les données de référence (clients, produits). Il fusionne les fiches d'une même entité en un golden record grâce à des règles de survie.",
     "code": "Fiche CRM : email = ana@old.be     mis à jour 2022-01-10\nFiche WEB : email = ana.l@mail.be  mis à jour 2025-06-02",
     "q": "Règle de survie de l'email : la valeur la plus récente parmi les sources fiables. Quel email garde le golden record ?",
     "options": [
      "ana.l@mail.be",
      "ana@old.be",
      "Les deux, séparés par un point-virgule"
     ],
     "answer": 0,
     "explain": "La règle de survie se décide champ par champ : la plus récente, la source prioritaire, la plus complète. Elle est écrite et validée, jamais choisie à la main fiche par fiche."
    },
    {
     "id": "vdr06c",
     "lv": 6,
     "title": "Le matching",
     "quiz": true,
     "base": "Le matching repère les fiches qui décrivent la même entité. Il donne un score : au-dessus d'un seuil, fusion automatique ; dans une zone grise, revue humaine.",
     "q": "Score 0,78 pour deux fiches. Seuil de fusion auto : 0,90 ; seuil de revue : 0,70. Que se passe-t-il ?",
     "options": [
      "Les fiches partent en revue humaine",
      "Elles sont fusionnées automatiquement",
      "Elles sont considérées comme différentes"
     ],
     "answer": 0,
     "explain": "0,78 est entre 0,70 et 0,90 : la zone grise. Fusionner à tort deux clients est plus grave que rater un doublon, d'où les deux seuils."
    },
    {
     "id": "vdr07a",
     "lv": 7,
     "title": "Les bases légales",
     "quiz": true,
     "base": "Le RGPD (article 6) prévoit six bases légales : consentement, contrat, obligation légale, intérêts vitaux, mission d'intérêt public, intérêt légitime. Chaque traitement en a une.",
     "q": "Un assureur transmet des données au fisc parce qu'une loi l'y oblige. Quelle base légale ?",
     "options": [
      "L'obligation légale",
      "Le consentement du client",
      "L'intérêt légitime de l'assureur"
     ],
     "answer": 0,
     "explain": "Quand la loi impose le traitement, on ne demande pas le consentement : le client ne pourrait pas le refuser. En migration, la base légale de chaque donnée conditionne ce qu'on a le droit de reprendre."
    },
    {
     "id": "vdr07b",
     "lv": 7,
     "title": "La minimisation",
     "quiz": true,
     "base": "Minimisation (article 5) : les données sont adéquates, pertinentes et limitées à ce qui est nécessaire pour la finalité.",
     "q": "La cible n'utilise pas le champ 'profession du conjoint' de la source. Tu le migres ?",
     "options": [
      "Non, sauf finalité documentée : décision écrite avec le owner et le DPO",
      "Oui, on migre tout au cas où, c'est plus prudent",
      "Oui, à condition de le chiffrer dans la cible"
     ],
     "answer": 0,
     "explain": "Une migration est le meilleur moment pour ne pas embarquer ce qui ne sert plus. Chiffrer protège, mais ne crée pas de finalité."
    },
    {
     "id": "vdr07c",
     "lv": 7,
     "title": "Les durées de conservation",
     "quiz": true,
     "base": "Limitation de la conservation (article 5) : on garde les données identifiantes pas plus longtemps que nécessaire, selon une politique de durées par catégorie.",
     "q": "La source contient des prospects jamais devenus clients, vieux de 12 ans. Que fais-tu ?",
     "options": [
      "Faire trancher owner et DPO selon la politique de conservation, souvent la purge",
      "Les migrer avec les clients, ils pourraient redevenir utiles un jour",
      "Les migrer, puis voir plus tard s'il faut les supprimer"
     ],
     "answer": 0,
     "explain": "Migrer des données qui auraient dû être supprimées, c'est déplacer un risque et le payer deux fois. La règle de purge s'écrit dans le cadrage."
    },
    {
     "id": "vdr08a",
     "lv": 8,
     "title": "Le droit à l'effacement",
     "quiz": true,
     "base": "Une personne peut demander l'effacement de ses données (article 17), sauf exceptions, dont une obligation légale de conservation. On répond en principe dans un mois.",
     "q": "Un ex-client demande l'effacement, mais la loi impose de garder ses pièces comptables. Résultat ?",
     "options": [
      "On efface le reste, on garde le strict nécessaire légal et on lui explique",
      "On refuse toute la demande puisqu'une partie doit être gardée",
      "On efface tout, la demande du client prime sur la loi"
     ],
     "answer": 0,
     "explain": "Le droit à l'effacement ne s'applique pas à ce qu'une obligation légale impose de garder. Le reste est effacé. Ton modèle de données doit permettre cet effacement partiel."
    },
    {
     "id": "vdr08b",
     "lv": 8,
     "title": "Pseudonymiser n'est pas anonymiser",
     "quiz": true,
     "base": "Pseudonymiser remplace l'identifiant par un code ; avec une information gardée à part, on peut réidentifier. Anonymiser rend la réidentification impossible par des moyens raisonnables.",
     "q": "Tu remplaces le numéro national par un hash salé ; le sel est gardé par la sécurité. Ces données sont :",
     "options": [
      "Pseudonymisées, donc toujours des données personnelles",
      "Anonymisées, donc sorties du champ d'application du RGPD",
      "Chiffrées, donc publiables sans risque"
     ],
     "answer": 0,
     "explain": "Le RGPD (considérant 26) le dit : des données pseudonymisées restent personnelles. La pseudonymisation réduit le risque, elle ne fait pas sortir du RGPD."
    },
    {
     "id": "vdr08c",
     "lv": 8,
     "title": "L'analyse d'impact (DPIA)",
     "quiz": true,
     "base": "Une analyse d'impact (DPIA, article 35) est obligatoire AVANT un traitement susceptible d'engendrer un risque élevé pour les personnes, par exemple un profilage à grande échelle.",
     "q": "Quand réalise-t-on une DPIA ?",
     "options": [
      "Avant de lancer un traitement à risque élevé, avec l'avis du DPO",
      "Après une fuite de données, pour mesurer l'ampleur des dégâts subis",
      "Une fois par an, pour chaque base de données de l'entreprise"
     ],
     "answer": 0,
     "explain": "La DPIA se fait en amont pour concevoir les protections. Un nouveau traitement de profilage sur la base migrée peut en exiger une."
    },
    {
     "id": "vdr09a",
     "lv": 9,
     "title": "Violation de données : 72 heures",
     "quiz": true,
     "base": "En cas de violation de données personnelles à risque, le responsable du traitement notifie l'autorité (en Belgique, l'APD) dans les 72 heures après en avoir pris connaissance (article 33).",
     "q": "Lundi 9 h, tu découvres qu'un export avec des IBAN clients est accessible publiquement. Notification à l'APD au plus tard ?",
     "options": [
      "Jeudi 9 h",
      "Lundi 17 h",
      "Dans 30 jours"
     ],
     "answer": 0,
     "explain": "72 heures depuis la prise de connaissance, week-end compris. Ton réflexe : alerter tout de suite le DPO et la sécurité. Si le risque est élevé, les personnes concernées sont aussi informées (article 34)."
    },
    {
     "id": "vdr09b",
     "lv": 9,
     "title": "NIS2 en Belgique",
     "quiz": true,
     "base": "La loi belge NIS2 du 26 avril 2024 (en vigueur depuis le 18 octobre 2024) impose aux entités concernées de signaler les incidents significatifs au CCB, en 3 temps.",
     "q": "Une entité NIS2 belge subit un incident significatif. Quel est le premier délai ?",
     "options": [
      "Une alerte précoce au CCB dans les 24 heures",
      "Un rapport complet au CCB dans les 72 heures",
      "Un rapport final dans le mois, et rien avant"
     ],
     "answer": 0,
     "explain": "24 h alerte précoce, 72 h notification, 1 mois rapport final (guide du CCB). C'est indépendant de la notification RGPD à l'APD. Pour les banques et assureurs, le règlement DORA s'applique depuis le 17 janvier 2025."
    },
    {
     "id": "vdr09c",
     "lv": 9,
     "title": "AI Act : ce qui touche ton métier",
     "quiz": true,
     "base": "L'AI Act (règlement (UE) 2024/1689) classe en haut risque l'évaluation de la solvabilité des personnes et la tarification en assurance vie et santé (annexe III). L'article 10 exige des données d'entraînement de qualité.",
     "q": "Ton entreprise utilise un modèle pour évaluer la solvabilité des emprunteurs. Qu'exige l'AI Act sur ses données ?",
     "options": [
      "Des données pertinentes, représentatives, aussi exactes et complètes que possible",
      "Rien : l'AI Act ne vise que les chatbots et les images générées",
      "Uniquement des données anonymisées, sans aucune donnée personnelle"
     ],
     "answer": 0,
     "explain": "C'est ton terrain : gouvernance, qualité et biais des données. L'Omnibus IA publié au Journal officiel le 24 juillet 2026 a reporté ces obligations au 2 décembre 2027 pour l'annexe III : le temps de s'y préparer."
    },
    {
     "id": "vdr10a",
     "lv": 10,
     "title": "Le moindre privilège",
     "quiz": true,
     "base": "Moindre privilège : chacun reçoit les seuls droits nécessaires à sa tâche, pour la durée nécessaire, avec un compte nominatif et tracé.",
     "q": "Un analyste doit vérifier les comptages en production après la bascule. Quel accès ?",
     "options": [
      "Lecture seule sur les tables utiles, nominatif, avec une date de fin",
      "Le compte technique de migration, il a déjà tous les droits nécessaires",
      "Écriture sur la base, au cas où il faudrait corriger vite"
     ],
     "answer": 0,
     "explain": "Les comptes partagés et les droits « temporaires » jamais retirés sont des causes classiques d'incident. Lire suffit pour contrôler."
    },
    {
     "id": "vdr10b",
     "lv": 10,
     "title": "Le chiffrement",
     "quiz": true,
     "base": "On chiffre les données en transit (TLS, SFTP) et au repos. La clé ou le mot de passe ne voyage jamais par le même canal que le fichier.",
     "q": "Tu dois envoyer un extrait clients à un prestataire. Comment ?",
     "options": [
      "Par SFTP chiffré, la clé transmise par un autre canal",
      "En zip protégé par mot de passe, envoyé dans le même mail",
      "En pièce jointe interne, le réseau est déjà sûr"
     ],
     "answer": 0,
     "explain": "Un mot de passe joint au fichier ne protège rien. Avant l'envoi, vérifie aussi la minimisation et le contrat avec le prestataire (sous-traitant, article 28 du RGPD)."
    },
    {
     "id": "vdr10c",
     "lv": 10,
     "title": "Des données de test masquées",
     "quiz": true,
     "base": "En test, on utilise des données masquées ou pseudonymisées qui gardent le format et les cas tordus, sans exposer de vraies personnes.",
     "q": "Pourquoi masquer un IBAN de test en gardant un IBAN de format valide ?",
     "options": [
      "Pour que contrôles et écrans réagissent comme en production",
      "Pour que les testeurs puissent appeler le vrai client si besoin",
      "Parce qu'un IBAN masqué est de toute façon une donnée anonyme"
     ],
     "answer": 0,
     "explain": "Un masquage qui casse le format fait échouer les tests pour de mauvaises raisons. Le masquage doit protéger ET garder la structure."
    }
   ],
   "exam": {
    "kind": "quiz",
    "items": [
     {
      "q": "Le métier veut reprendre 30 ans d'historique de sinistres. Que fais-tu au cadrage ?",
      "options": [
       "Faire décider l'historique repris : besoin, coût, durées de conservation",
       "Tout reprendre, l'historique ne coûte rien une fois migré",
       "Ne reprendre que l'année en cours, sans en parler"
      ],
      "answer": 0
     },
     {
      "q": "Pendant la bascule, pourquoi gèle-t-on les saisies dans l'ancien système ?",
      "options": [
       "Pour que l'extraction finale soit complète et réconciliable",
       "Pour laisser les utilisateurs se reposer pendant le week-end",
       "Pour accélérer les serveurs de la nouvelle application"
      ],
      "answer": 0
     },
     {
      "q": "Le chargement à blanc rejette 2 % des lignes. Ton premier réflexe ?",
      "options": [
       "Classer les rejets par cause et corriger règle ou source",
       "Accepter : 2 % est un taux normal en migration",
       "Désactiver les contrôles qui provoquent les rejets"
      ],
      "answer": 0
     },
     {
      "q": "Le cours de change chargé ce matin date de la semaine dernière. Quelle dimension est touchée ?",
      "options": [
       "La fraîcheur",
       "La validité",
       "L'unicité"
      ],
      "answer": 0
     },
     {
      "q": "Le même numéro de police apparaît sur deux lignes de la cible. Quelle dimension est touchée ?",
      "options": [
       "L'unicité",
       "La cohérence",
       "L'exactitude"
      ],
      "answer": 0
     },
     {
      "q": "Qui corrige au quotidien les anomalies des données clients et documente les règles ?",
      "options": [
       "Le data steward",
       "Le data owner",
       "Le délégué à la protection des données (DPO)"
      ],
      "answer": 0
     },
     {
      "q": "Un KPI du rapport change sans raison apparente. Qu'est-ce qui t'aide à remonter jusqu'à la source ?",
      "options": [
       "Le lignage",
       "Le golden record",
       "La DPIA"
      ],
      "answer": 0
     },
     {
      "code": "ERP : téléphone = 0470 99 88 77\nCRM : téléphone = 0470 11 22 33",
      "q": "Règle de survie du téléphone : la source prioritaire ERP, puis CRM. Quel numéro garde le golden record ?",
      "options": [
       "0470 99 88 77",
       "0470 11 22 33",
       "Aucun, il faut demander au client"
      ],
      "answer": 0
     },
     {
      "q": "Un assureur traite les données d'un sinistre pour indemniser son assuré. Base légale la plus naturelle ?",
      "options": [
       "L'exécution du contrat",
       "Le consentement",
       "La mission d'intérêt public"
      ],
      "answer": 0
     },
     {
      "q": "Tu agrèges des sinistres par commune, mais certaines communes ne comptent qu'une seule personne. Le jeu est-il anonyme ?",
      "options": [
       "Non : une personne seule dans son groupe reste identifiable",
       "Oui : une agrégation rend toujours les données anonymes",
       "Oui, dès que les noms et prénoms sont retirés"
      ],
      "answer": 0
     },
     {
      "q": "Sous la loi belge NIS2, qui doit approuver les mesures de gestion des risques cyber ?",
      "options": [
       "L'organe de direction de l'entité",
       "Le prestataire informatique",
       "Le Centre pour la Cybersécurité Belgique"
      ],
      "answer": 0
     },
     {
      "q": "Après l'Omnibus IA de 2026, quand s'appliquent les obligations des systèmes à haut risque de l'annexe III ?",
      "options": [
       "Le 2 décembre 2027",
       "Le 2 août 2026",
       "Le 1er janvier 2030"
      ],
      "answer": 0
     }
    ],
    "pass": 10
   }
  },
  {
   "n": 2,
   "key": "vdo2",
   "name": "Intermédiaire",
   "verb": "Compléter",
   "kanji": "中",
   "color": "--ai",
   "levels": [
    "La ligne de mapping",
    "La règle de qualité écrite",
    "Réconciliation et bascule",
    "Profiler en Python",
    "Mesurer la qualité en Python",
    "Mapper en Python",
    "Réconcilier en Python",
    "Dédoublonner et survivre",
    "Protéger les données",
    "Conserver et décider"
   ],
   "intro": "Des artefacts de ton travail avec un trou ___ : ligne de mapping, règle de qualité, critère de go/no-go, plan de réconciliation. Puis les mêmes gestes en Python, où seule la bonne option donne le résultat attendu (tout est vérifié en exécutant le code). Examen : 12 trous inédits, 10 bonnes réponses pour passer.",
   "lessons": [
    {
     "id": "vdc01a",
     "lv": 1,
     "title": "Les valeurs hors table",
     "quiz": true,
     "base": "Une ligne de mapping dit aussi quoi faire des valeurs imprévues. Le choix est tracé et validé par le métier.",
     "code": "Source : POLICY.STAT_CD   valeurs A, R, S, et parfois autre chose\nCible  : contract.status  ACTIVE, CANCELLED, SUSPENDED\nRègle  : A -> ACTIVE ; R -> CANCELLED ; S -> SUSPENDED\nSinon  : ___",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "rejet en table d'exceptions et alerte au steward",
      "ACTIVE, la valeur la plus fréquente",
      "NULL, la cible se débrouillera"
     ],
     "answer": 0,
     "explain": "Un défaut silencieux fabrique des contrats actifs qui ne le sont pas. Le rejet tracé rend l'anomalie visible et chiffrable."
    },
    {
     "id": "vdc01b",
     "lv": 1,
     "title": "Une date sans ambiguïté",
     "quiz": true,
     "base": "Une date en texte se convertit avec un format écrit dans la spec. Les dates impossibles sont rejetées, pas devinées.",
     "code": "Source : CLI.BIRTH_DT     VARCHAR(10), ex. '03/04/1985'\nCible  : customer.birth_date  DATE\nRègle  : ___",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "format JJ/MM/AAAA imposé, dates impossibles rejetées",
      "conversion automatique par la base de données",
      "copie du texte dans un champ commentaire"
     ],
     "answer": 0,
     "explain": "03/04 peut être le 3 avril ou le 4 mars. Seul un format explicite tranche, et le contrôle des dates impossibles attrape les inversions."
    },
    {
     "id": "vdc01c",
     "lv": 1,
     "title": "Un champ obligatoire vide",
     "quiz": true,
     "base": "Quand la cible exige un champ que la source n'a pas toujours, c'est une décision métier, pas une astuce technique.",
     "code": "Cible  : customer.email   obligatoire (NOT NULL)\nSource : CLI.MAIL         vide pour 6 % des clients actifs\nSi vide : ___",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "décision du owner : collecte avant bascule ou exception",
      "valeur bidon 'na@na.be' pour passer la contrainte",
      "le client est retiré du périmètre migré"
     ],
     "answer": 0,
     "explain": "Une fausse valeur passe la contrainte mais pollue la cible pour des années. Retirer le client casse la réconciliation. On fait décider, on trace."
    },
    {
     "id": "vdc02a",
     "lv": 2,
     "title": "Nommer la dimension",
     "quiz": true,
     "base": "Chaque règle de qualité est rattachée à une dimension : complétude, validité, exactitude, cohérence, unicité, fraîcheur.",
     "code": "Règle     : DQ-012 Email client\nDimension : ___\nContrôle  : email au format nom@domaine.ext\nSeuil     : >= 98 % des clients actifs",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "Validité",
      "Complétude",
      "Exactitude"
     ],
     "answer": 0,
     "explain": "On contrôle un format : c'est la validité. Un contrôle « email rempli » serait de la complétude, « email qui appartient bien au client » de l'exactitude."
    },
    {
     "id": "vdc02b",
     "lv": 2,
     "title": "Le bon seuil",
     "quiz": true,
     "base": "Le seuil dépend de l'usage. Pour une clé qui identifie un objet, on ne tolère aucun écart.",
     "code": "Règle     : DQ-020 Numéro de contrat unique\nDimension : Unicité\nSeuil     : ___",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "100 %, aucun doublon toléré",
      ">= 95 % des contrats",
      "pas de seuil, revue à l'oeil"
     ],
     "answer": 0,
     "explain": "Un doublon de clé casse les jointures et la réconciliation. Les seuils sous 100 % sont pour les attributs descriptifs, comme un téléphone."
    },
    {
     "id": "vdc02c",
     "lv": 2,
     "title": "Un responsable",
     "quiz": true,
     "base": "Une règle sans responsable n'est jamais corrigée. Le responsable suit le résultat et fait corriger à la source.",
     "code": "Règle       : DQ-031 Date d'effet présente\nSeuil       : >= 99,5 %\nFréquence   : quotidienne\nResponsable : ___",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "le data steward Contrats",
      "l'équipe IT qui a codé le contrôle",
      "le premier qui voit l'alerte"
     ],
     "answer": 0,
     "explain": "L'IT fait tourner le contrôle ; la correction des données est un travail métier, porté par le steward du domaine."
    },
    {
     "id": "vdc03a",
     "lv": 3,
     "title": "Un critère de go/no-go chiffré",
     "quiz": true,
     "base": "Un critère de go/no-go est mesurable et dit qui décide.",
     "code": "GO-03 : comptes source = comptes cible, contrats actifs\nGO-04 : somme des primes, écart ___\nDécision : comité de pilotage, sur preuves",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "<= 0,01 % et chaque écart expliqué",
      "raisonnable selon l'avis de l'équipe projet",
      "non mesuré, GO-03 suffit"
     ],
     "answer": 0,
     "explain": "« Raisonnable » se discute toujours la nuit de la bascule. Un chiffre et une exigence d'explication se vérifient."
    },
    {
     "id": "vdc03b",
     "lv": 3,
     "title": "Les niveaux de réconciliation",
     "quiz": true,
     "base": "Un plan de réconciliation monte en finesse : comptes, puis sommes de contrôle, puis champ à champ.",
     "code": "Niveau 1 : comptes par entité (clients, contrats, sinistres)\nNiveau 2 : ___\nNiveau 3 : comparaison champ à champ sur un échantillon",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "sommes de contrôle sur montants et dates",
      "relecture des écrans par les utilisateurs",
      "nouveau comptage par une autre personne"
     ],
     "answer": 0,
     "explain": "Les sommes de contrôle attrapent les montants faux que les comptes ne voient pas. Le champ à champ attrape le reste, comme un prénom et un nom inversés."
    },
    {
     "id": "vdc03c",
     "lv": 3,
     "title": "Le point de non-retour",
     "quiz": true,
     "base": "Le plan de bascule fixe un point de non-retour : après lui, revenir à l'ancien système n'est plus possible. Avant, on peut annuler.",
     "code": "Samedi 14:00  chargement final terminé\nSamedi 16:00  réconciliation\nSamedi 18:00  point de non-retour\nCritère critique KO avant 18:00 : ___",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "retour arrière, l'ancien système est rouvert",
      "bascule quand même, et correction des écarts lundi matin",
      "attente de dimanche sans décider"
     ],
     "answer": 0,
     "explain": "Le retour arrière se prépare et se répète comme la bascule. Décider avant le point de non-retour, c'est le rôle du plan."
    },
    {
     "id": "vdc04a",
     "lv": 4,
     "title": "Compter les vides",
     "quiz": true,
     "base": "En Python, None, \"\" et 0 sont faux dans un test. not v est donc vrai pour None et pour un texte vide.",
     "code": "emails = [\"a@x.be\", None, \"\", \"b@y.be\", None]\nvides = sum(1 for e in emails if ___)\nprint(vides)",
     "want": "3",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "not e",
      "e is None",
      "e == \"\""
     ],
     "answer": 0,
     "explain": "not e compte les None ET les textes vides : 3. En SQL, il faudrait COUNT(*) - COUNT(NULLIF(email, ''))."
    },
    {
     "id": "vdc04b",
     "lv": 4,
     "title": "Les lignes en trop",
     "quiz": true,
     "base": "set() garde les valeurs distinctes. Taille de la liste moins nombre de distincts = lignes en trop.",
     "code": "ids = [1, 2, 2, 3, 3, 3]\nprint(len(ids) - len(___(ids)))",
     "want": "3",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "set",
      "list",
      "sorted"
     ],
     "answer": 0,
     "explain": "6 lignes, 3 distinctes : 3 lignes en trop. C'est COUNT(*) - COUNT(DISTINCT id)."
    },
    {
     "id": "vdc04c",
     "lv": 4,
     "title": "Min et max d'une date",
     "quiz": true,
     "base": "Des dates au format ISO (AAAA-MM-JJ) se comparent correctement comme du texte. min() et max() donnent les extrêmes.",
     "code": "dates = [\"2021-05-03\", \"1900-01-01\", \"2024-11-30\"]\nprint(___(dates), max(dates))",
     "want": "1900-01-01 2024-11-30",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "min",
      "sorted",
      "len"
     ],
     "answer": 0,
     "explain": "Le min 1900-01-01 saute aux yeux : un vide déguisé. Le format ISO est fait pour ça, c'est pourquoi on convertit tout en ISO."
    },
    {
     "id": "vdc05a",
     "lv": 5,
     "title": "Un taux de complétude",
     "quiz": true,
     "base": "r.get(\"col\") renvoie None si la clé manque, au lieu de planter. :.0% affiche un nombre en pourcentage.",
     "code": "rows = [{\"email\": \"a@x.be\"}, {\"email\": \"\"}, {\"email\": \"b@y.be\"}, {}]\nok = sum(1 for r in rows if r.___(\"email\"))\nprint(f\"{ok / len(rows):.0%}\")",
     "want": "50%",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "get",
      "pop",
      "keys"
     ],
     "answer": 0,
     "explain": "2 lignes sur 4 ont un email rempli : 50 %. La 4e ligne n'a même pas la clé, get la traite comme vide."
    },
    {
     "id": "vdc05b",
     "lv": 5,
     "title": "Comparer au seuil",
     "quiz": true,
     "base": "Une règle est OK si son taux atteint le seuil. Le test s'écrit avec >=.",
     "code": "taux = 0.97\nseuil = 0.98\nprint(\"OK\" if taux ___ seuil else \"KO\")",
     "want": "KO",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      ">=",
      "<",
      "!="
     ],
     "answer": 0,
     "explain": "0.97 n'atteint pas 0.98 : KO. Avec < ou !=, la règle serait OK à tort."
    },
    {
     "id": "vdc05c",
     "lv": 5,
     "title": "Une règle de cohérence",
     "quiz": true,
     "base": "Une règle de cohérence croise deux champs. Les dates ISO se comparent avec < et >.",
     "code": "c = {\"statut\": \"ACTIVE\", \"fin\": \"2023-12-31\"}\naujourd_hui = \"2026-12-04\"\nincoherent = c[\"statut\"] == \"ACTIVE\" and c[\"fin\"] ___ aujourd_hui\nprint(incoherent)",
     "want": "True",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "<",
      ">",
      "=="
     ],
     "answer": 0,
     "explain": "Un contrat actif dont la date de fin est passée est incohérent : True. En SQL : WHERE statut = 'ACTIVE' AND date_fin < CURRENT_DATE."
    },
    {
     "id": "vdc06a",
     "lv": 6,
     "title": "Une table de correspondance",
     "quiz": true,
     "base": "Un dictionnaire sert de table de mapping. .get(code, défaut) renvoie le défaut si le code est inconnu.",
     "code": "MAP = {\"A\": \"ACTIVE\", \"R\": \"CANCELLED\"}\nprint([MAP.get(c, ___) for c in [\"A\", \"S\"]])",
     "want": "['ACTIVE', 'REJET']",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "\"REJET\"",
      "None",
      "\"A\""
     ],
     "answer": 0,
     "explain": "Le code S n'est pas dans la table : il est marqué REJET, visible et comptable. Avec None, il deviendrait un vide silencieux."
    },
    {
     "id": "vdc06b",
     "lv": 6,
     "title": "Séparer les rejets",
     "quiz": true,
     "base": "On range chaque ligne dans ok ou rejets selon qu'elle est dans la table.",
     "code": "MAP = {\"A\": \"ACTIVE\", \"R\": \"CANCELLED\"}\nok, rejets = [], []\nfor c in [\"A\", \"S\", \"R\"]:\n    if c ___ MAP:\n        ok.append(MAP[c])\n    else:\n        rejets.append(c)\nprint(ok, rejets)",
     "want": "['ACTIVE', 'CANCELLED'] ['S']",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "in",
      "not in",
      "=="
     ],
     "answer": 0,
     "explain": "c in MAP teste si la clé existe. Chaque ligne finit quelque part : aucune ne disparaît, c'est ce qui rend la réconciliation possible."
    },
    {
     "id": "vdc06c",
     "lv": 6,
     "title": "Convertir une date belge",
     "quiz": true,
     "base": "datetime.strptime(texte, format) lit une date. %d jour, %m mois, %Y année sur 4 chiffres.",
     "code": "from datetime import datetime\nd = datetime.strptime(\"03/04/1985\", ___)\nprint(d.date())",
     "want": "1985-04-03",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "\"%d/%m/%Y\"",
      "\"%m/%d/%Y\"",
      "\"%Y-%m-%d\""
     ],
     "answer": 0,
     "explain": "Le format belge JJ/MM/AAAA donne le 3 avril 1985. Le format américain donnerait le 4 mars, sans erreur : le pire piège."
    },
    {
     "id": "vdc07a",
     "lv": 7,
     "title": "Une somme de contrôle",
     "quiz": true,
     "base": "On compare la somme d'une colonne côté source et côté cible. L'écart se calcule par soustraction.",
     "code": "src = [100.0, 250.5, 49.5]\ncible = [100.0, 250.5, 4950]\necart = sum(cible) ___ sum(src)\nprint(ecart)",
     "want": "4900.5",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "-",
      "+",
      "=="
     ],
     "answer": 0,
     "explain": "Même nombre de lignes, mais 49,50 est devenu 4950 : un problème de décimales. L'écart de 4900.5 le trahit."
    },
    {
     "id": "vdc07b",
     "lv": 7,
     "title": "Ce qui est en trop",
     "quiz": true,
     "base": "Avec des ensembles, a - b donne ce qui est dans a et pas dans b.",
     "code": "src = {1, 2, 3, 4}\ncible = {1, 3, 4, 7}\nprint(sorted(cible ___ src))",
     "want": "[7]",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "-",
      "&",
      "|"
     ],
     "answer": 0,
     "explain": "L'id 7 est dans la cible sans venir de la source : une ligne en trop, à expliquer (donnée de test oubliée ?)."
    },
    {
     "id": "vdc07c",
     "lv": 7,
     "title": "Comparer des comptes par statut",
     "quiz": true,
     "base": "collections.Counter compte les valeurs. Soustraire deux Counter garde ce qui manque d'un côté.",
     "code": "from collections import Counter\nsrc = [\"ACTIVE\", \"ACTIVE\", \"CANCELLED\"]\ncible = [\"ACTIVE\", \"CANCELLED\", \"CANCELLED\"]\nprint(Counter(src) ___ Counter(cible))",
     "want": "Counter({'ACTIVE': 1})",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "-",
      "+",
      "&"
     ],
     "answer": 0,
     "explain": "Même total (3 et 3), mais un ACTIVE est devenu CANCELLED. Comparer les comptes par statut le montre ; le total seul ne le voit pas."
    },
    {
     "id": "vdc08a",
     "lv": 8,
     "title": "Une clé de matching",
     "quiz": true,
     "base": "Avant de chercher des doublons, on normalise : espaces retirés, minuscules.",
     "code": "emails = [\"Ana@Mail.be\", \" ana@mail.be\", \"bob@x.be\"]\ncles = {e.___().lower() for e in emails}\nprint(len(cles))",
     "want": "2",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "strip",
      "upper",
      "title"
     ],
     "answer": 0,
     "explain": "Après strip et lower, les deux Ana se rejoignent : 2 clés. Sans normaliser, on rate les doublons les plus simples."
    },
    {
     "id": "vdc08b",
     "lv": 8,
     "title": "Survie : la plus récente",
     "quiz": true,
     "base": "max(liste, key=...) renvoie l'élément dont la clé est la plus grande, ici la date de mise à jour.",
     "code": "fiches = [{\"src\": \"CRM\", \"email\": \"a@old.be\", \"maj\": \"2022-01-10\"},\n          {\"src\": \"WEB\", \"email\": \"a@new.be\", \"maj\": \"2025-06-02\"}]\ngagnante = ___(fiches, key=lambda f: f[\"maj\"])\nprint(gagnante[\"email\"])",
     "want": "a@new.be",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "max",
      "min",
      "sorted"
     ],
     "answer": 0,
     "explain": "La fiche la plus récemment mise à jour gagne : a@new.be. C'est une règle de survie « la plus récente »."
    },
    {
     "id": "vdc08c",
     "lv": 8,
     "title": "Survie : la source prioritaire",
     "quiz": true,
     "base": "min(dico, key=f) renvoie la clé pour laquelle f donne la plus petite valeur. Ici, la priorité 1 est la meilleure.",
     "code": "PRIORITE = {\"ERP\": 1, \"CRM\": 2, \"WEB\": 3}\nvaleurs = {\"WEB\": \"0470 11 22 33\", \"CRM\": \"0470 99 88 77\"}\nsrc = min(valeurs, key=___)\nprint(valeurs[src])",
     "want": "0470 99 88 77",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "PRIORITE.get",
      "len",
      "valeurs.get"
     ],
     "answer": 0,
     "explain": "Parmi les sources présentes, CRM (priorité 2) bat WEB (3). Une règle de survie par priorité de source, en une ligne."
    },
    {
     "id": "vdc09a",
     "lv": 9,
     "title": "Un hash salé",
     "quiz": true,
     "base": "hashlib.sha256 travaille sur des octets : .encode() transforme le texte en octets. .hexdigest() donne 64 caractères hexadécimaux.",
     "code": "import hashlib\nsel = \"s3cr3t\"\nh = hashlib.sha256((sel + \"85.03.12-123.45\").___()).hexdigest()\nprint(len(h))",
     "want": "64",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "encode",
      "strip",
      "lower"
     ],
     "answer": 0,
     "explain": "Sans encode, sha256 refuse le texte (TypeError). Le sel, gardé secret à part, empêche de retrouver un numéro en hachant tous les numéros possibles."
    },
    {
     "id": "vdc09b",
     "lv": 9,
     "title": "Le même pseudonyme",
     "quiz": true,
     "base": "Un hash est déterministe : la même entrée avec le même sel donne toujours le même résultat.",
     "code": "import hashlib\ndef pseudo(x, sel=\"k9\"):\n    return hashlib.sha256((sel + x).encode()).hexdigest()[:8]\nprint(pseudo(\"BE68539007547034\") ___ pseudo(\"BE68539007547034\"))",
     "want": "True",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "==",
      "!=",
      "is"
     ],
     "answer": 0,
     "explain": "Même valeur, même pseudonyme : les jointures entre tables pseudonymisées restent possibles. is compare les objets, pas leur contenu : à éviter pour comparer des textes."
    },
    {
     "id": "vdc09c",
     "lv": 9,
     "title": "Masquer un nom",
     "quiz": true,
     "base": "\"*\" * n répète l'étoile n fois. On garde la première lettre et on cache le reste.",
     "code": "nom = \"Lambert\"\nprint(nom[0] + \"*\" * (len(nom) ___ 1))",
     "want": "L******",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "-",
      "+",
      "*"
     ],
     "answer": 0,
     "explain": "7 lettres, on en garde 1 : 6 étoiles. Idéal pour des écrans de test lisibles sans vraie identité."
    },
    {
     "id": "vdc10a",
     "lv": 10,
     "title": "Combien de jours ?",
     "quiz": true,
     "base": "Soustraire deux dates donne une durée (timedelta). .days donne le nombre de jours.",
     "code": "from datetime import date\nfin = date(2015, 3, 1)\nauj = date(2026, 12, 4)\nprint((auj - fin).___ > 10 * 365)",
     "want": "True",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "days",
      "seconds",
      "year"
     ],
     "answer": 0,
     "explain": "Plus de 10 ans depuis la fin du contrat : candidat à la purge selon la politique de conservation. .seconds ne compte que les secondes de la dernière journée, 0 ici."
    },
    {
     "id": "vdc10b",
     "lv": 10,
     "title": "Un score de qualité",
     "quiz": true,
     "base": "La moyenne des taux de conformité donne un score global simple. len() d'un dictionnaire compte ses clés.",
     "code": "regles = {\"completude\": 0.99, \"validite\": 0.95, \"unicite\": 1.0}\nscore = sum(regles.values()) / ___(regles)\nprint(round(score, 3))",
     "want": "0.98",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "len",
      "sum",
      "max"
     ],
     "answer": 0,
     "explain": "(0.99 + 0.95 + 1.0) / 3 = 0.98. Un score lisible pour un comité, à condition de garder le détail par règle à côté."
    },
    {
     "id": "vdc10c",
     "lv": 10,
     "title": "La règle du go",
     "quiz": true,
     "base": "and exige que les deux conditions soient vraies, or qu'une seule le soit.",
     "code": "critiques_ko = 0\nmineurs_ko = 7\ndecision = \"GO\" if critiques_ko == 0 ___ mineurs_ko <= 5 else \"NO-GO\"\nprint(decision)",
     "want": "NO-GO",
     "q": "Que mets-tu à la place de ___ ?",
     "options": [
      "and",
      "or",
      "&"
     ],
     "answer": 0,
     "explain": "Aucun critique KO, mais 7 mineurs pour une tolérance de 5 : NO-GO. Avec or, une seule condition suffirait. & n'est pas le et logique ici : il change l'ordre de calcul."
    }
   ],
   "exam": {
    "kind": "quiz",
    "items": [
     {
      "code": "Source : CLI.GENDER     valeurs M, F, X, ' '\nCible  : customer.gender  M, F, X, U (inconnu)\nRègle  : M -> M ; F -> F ; X -> X ; ' ' -> ___",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "U, règle validée par le owner",
       "M, la valeur la plus fréquente",
       "rejet de toute la fiche client"
      ],
      "answer": 0
     },
     {
      "code": "Règle     : DQ-044 Cours de change du jour\nDimension : ___\nContrôle  : date du dernier cours chargé = jour ouvrable précédent",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "Fraîcheur",
       "Exactitude",
       "Unicité"
      ],
      "answer": 0
     },
     {
      "code": "Contrôle : SUM(prime) source vs cible\nVentilé par : ___",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "produit et mois d'effet, pour localiser un écart",
       "numéro de ligne dans le fichier d'extraction",
       "rien, un seul total global suffit toujours"
      ],
      "answer": 0
     },
     {
      "code": "Traitement : scoring de fraude sur tous les sinistres\nDonnées    : profil client, historique de sinistres\nAvant la mise en production : ___",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "analyse d'impact (DPIA), avis du DPO",
       "notification à l'APD sous 72 heures",
       "rien, l'usage reste interne"
      ],
      "answer": 0
     },
     {
      "code": "vals = [None, 0, \"\", None, 5]\nprint(sum(1 for v in vals if v ___ None))",
      "want": "2",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "is",
       "is not",
       "!="
      ],
      "answer": 0
     },
     {
      "code": "rows = [{\"id\": 1, \"pays\": \"BE\"}, {\"id\": 2, \"pays\": \"XX\"}]\nVALIDES = {\"BE\", \"NL\", \"FR\"}\nprint([r[\"id\"] for r in rows if r[\"pays\"] ___ VALIDES])",
      "want": "[2]",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "not in",
       "in",
       "=="
      ],
      "answer": 0
     },
     {
      "code": "from datetime import date\nprint(date.___(\"2026-12-04\").year)",
      "want": "2026",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "fromisoformat",
       "today",
       "fromtimestamp"
      ],
      "answer": 0
     },
     {
      "code": "from collections import Counter\ndates = [\"1900-01-01\", \"1985-02-03\", \"1900-01-01\"]\nprint(Counter(dates).most_common(1)[0][___])",
      "want": "2",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "1",
       "0",
       "2"
      ],
      "answer": 0
     },
     {
      "code": "import hashlib\nprint(len(hashlib.sha256(b\"x\").___()))",
      "want": "64",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "hexdigest",
       "digest",
       "copy"
      ],
      "answer": 0
     },
     {
      "code": "s = {1: 10, 2: 20}\nc = {1: 10, 2: 25}\nprint([k for k in s if s[k] ___ c.get(k)])",
      "want": "[2]",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "!=",
       "==",
       ">"
      ],
      "answer": 0
     },
     {
      "code": "from datetime import date\nLIMITE = date(2016, 12, 4)\nfins = [date(2010, 1, 1), date(2020, 5, 5)]\nprint([f.year for f in fins if f ___ LIMITE])",
      "want": "[2010]",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       "<",
       ">",
       "=="
      ],
      "answer": 0
     },
     {
      "code": "ok, total = 485, 500\nprint(f\"{ok / total:___}\")",
      "want": "97.0%",
      "q": "Que mets-tu à la place de ___ ?",
      "options": [
       ".1%",
       ".0%",
       ".1f"
      ],
      "answer": 0
     }
    ],
    "pass": 10
   }
  },
  {
   "n": 3,
   "key": "vdo3",
   "name": "Master",
   "verb": "Construire",
   "kanji": "上",
   "color": "--accent",
   "levels": [
    "Profiler une colonne",
    "Profiler une table",
    "Règles de validité",
    "Un moteur de règles",
    "Score de qualité",
    "Appliquer un mapping",
    "Réconcilier",
    "Golden record",
    "Pseudonymiser et masquer",
    "Conservation et go/no-go"
   ],
   "runner": "py",
   "intro": "Tu construis ta boîte à outils de Lead : profiler, moteur de règles de qualité, mapping avec rejets, réconciliation, golden record, pseudonymisation, masquage, conservation, go/no-go. Python standard uniquement, vérifié par des tests dans ton téléphone. Examen : 3 scripts de travail sans indice, dont une mini-migration complète.",
   "lessons": [
    {
     "id": "vdw01a",
     "lv": 1,
     "title": "Taux de vides",
     "base": "Une valeur vide, c'est None ou un texte vide. 0 n'est pas vide : c'est une vraie valeur.",
     "task": "Écris taux_vides(vals) : la part des valeurs vides (None ou \"\"), arrondie à 2 décimales. 0.0 si la liste est vide.",
     "starter": "def taux_vides(vals):\n    # à toi\n    pass\n",
     "tests": "assert taux_vides([None, \"a\", \"\", \"b\"]) == 0.5\nassert taux_vides([0, None]) == 0.5\nassert taux_vides([]) == 0.0\nassert taux_vides([\"x\"]) == 0.0",
     "hint": "if not vals: return 0.0, puis compte v is None or v == \"\" et divise par len(vals)."
    },
    {
     "id": "vdw01b",
     "lv": 1,
     "title": "Valeurs distinctes",
     "base": "set() élimine les doublons. On retire les vides avant de compter.",
     "task": "Écris nb_distincts(vals) : le nombre de valeurs distinctes, sans compter None ni \"\".",
     "starter": "def nb_distincts(vals):\n    # à toi\n    pass\n",
     "tests": "assert nb_distincts([\"BE\", \"NL\", \"BE\", None, \"\"]) == 2\nassert nb_distincts([]) == 0\nassert nb_distincts([0, 0, 1]) == 2",
     "hint": "len({v for v in vals if v is not None and v != \"\"})"
    },
    {
     "id": "vdw01c",
     "lv": 1,
     "title": "Min et max",
     "base": "min() et max() plantent sur une liste vide et sur None. On filtre d'abord.",
     "task": "Écris min_max(vals) : le tuple (min, max) des valeurs non None, ou (None, None) s'il n'y en a aucune.",
     "starter": "def min_max(vals):\n    # à toi\n    pass\n",
     "tests": "assert min_max([5, None, 2, 9]) == (2, 9)\nassert min_max([None]) == (None, None)\nassert min_max([\"2021-01-01\", \"1900-01-01\"]) == (\"1900-01-01\", \"2021-01-01\")",
     "hint": "x = [v for v in vals if v is not None] ; if not x: return (None, None) ; return (min(x), max(x))"
    },
    {
     "id": "vdw02a",
     "lv": 2,
     "title": "Le profil d'une colonne",
     "base": "Une table = une liste de dictionnaires. Une clé absente compte comme un vide.",
     "task": "Écris profil(rows, col) qui renvoie {\"lignes\", \"vides\", \"distincts\", \"min\", \"max\"} pour la colonne col (vides = None, \"\" ou clé absente ; min et max sur les valeurs non vides, None si aucune).",
     "starter": "def profil(rows, col):\n    # à toi\n    pass\n",
     "tests": "R = [{\"cp\": \"1300\"}, {\"cp\": \"\"}, {}, {\"cp\": \"1000\"}, {\"cp\": \"1300\"}]\nassert profil(R, \"cp\") == {\"lignes\": 5, \"vides\": 2, \"distincts\": 2, \"min\": \"1000\", \"max\": \"1300\"}\nassert profil([], \"cp\") == {\"lignes\": 0, \"vides\": 0, \"distincts\": 0, \"min\": None, \"max\": None}",
     "hint": "vals = [r.get(col) for r in rows] ; pleins = [v for v in vals if v not in (None, \"\")], puis construis le dictionnaire."
    },
    {
     "id": "vdw02b",
     "lv": 2,
     "title": "Les valeurs les plus fréquentes",
     "base": "Counter(vals).most_common(n) donne les n valeurs les plus fréquentes. Une valeur trop fréquente trahit souvent un défaut caché.",
     "task": "Écris top_valeurs(vals, n) : la liste des n couples (valeur, nombre) les plus fréquents, sans compter None.",
     "starter": "from collections import Counter\n\ndef top_valeurs(vals, n):\n    # à toi\n    pass\n",
     "tests": "V = [\"1900-01-01\", \"1985-02-03\", None, \"1900-01-01\", None, None]\nassert top_valeurs(V, 1) == [(\"1900-01-01\", 2)]\nassert top_valeurs([], 3) == []",
     "hint": "Counter(v for v in vals if v is not None).most_common(n)"
    },
    {
     "id": "vdw02c",
     "lv": 2,
     "title": "Les colonnes trop vides",
     "base": "Les colonnes d'une table de dictionnaires = l'union de toutes les clés. Un ensemble se remplit avec |=.",
     "task": "Écris colonnes_vides(rows, seuil) : la liste triée des colonnes dont la part de vides (None, \"\" ou absente) dépasse strictement seuil (entre 0 et 1).",
     "starter": "def colonnes_vides(rows, seuil):\n    # à toi\n    pass\n",
     "tests": "R = [{\"a\": 1, \"b\": \"\"}, {\"a\": 2}, {\"a\": 3, \"b\": \"x\", \"c\": None}]\nassert colonnes_vides(R, 0.5) == [\"b\", \"c\"]\nassert colonnes_vides(R, 0.9) == [\"c\"]\nassert colonnes_vides([], 0.5) == []",
     "hint": "cols = set() ; for r in rows: cols |= set(r). Puis pour chaque colonne, compte les vides avec r.get(c) in (None, \"\")."
    },
    {
     "id": "vdw03a",
     "lv": 3,
     "title": "Code postal belge",
     "base": "texte.isdigit() répond True si le texte ne contient que des chiffres. Un code postal belge a 4 chiffres, de 1000 à 9999.",
     "task": "Écris cp_ok(cp) : True si cp est un texte de 4 chiffres entre 1000 et 9999.",
     "starter": "def cp_ok(cp):\n    # à toi\n    pass\n",
     "tests": "assert cp_ok(\"1300\") is True\nassert cp_ok(\"0999\") is False\nassert cp_ok(\"13OO\") is False\nassert cp_ok(\"13000\") is False",
     "hint": "len(cp) == 4 and cp.isdigit() and 1000 <= int(cp) <= 9999"
    },
    {
     "id": "vdw03b",
     "lv": 3,
     "title": "Une vraie date",
     "base": "date.fromisoformat(\"AAAA-MM-JJ\") lève ValueError si la date n'existe pas. try / except transforme l'erreur en False.",
     "task": "Écris date_ok(s) : True si s est une date ISO qui existe vraiment, sinon False.",
     "starter": "from datetime import date\n\ndef date_ok(s):\n    # à toi\n    pass\n",
     "tests": "assert date_ok(\"2024-02-29\") is True\nassert date_ok(\"2023-02-29\") is False\nassert date_ok(\"03/04/2025\") is False",
     "hint": "try: date.fromisoformat(s) ; return True. except ValueError: return False"
    },
    {
     "id": "vdw03c",
     "lv": 3,
     "title": "Un IBAN belge",
     "base": "Contrôle IBAN : on déplace les 4 premiers caractères à la fin, on remplace chaque lettre par un nombre (A=10, B=11 ... Z=35, soit int(ch, 36)), et le grand nombre obtenu modulo 97 doit valoir 1.",
     "task": "Écris iban_be_ok(s) : enlève les espaces, vérifie \"BE\" + 14 chiffres, puis la clé modulo 97.",
     "starter": "def iban_be_ok(s):\n    # à toi\n    pass\n",
     "tests": "assert iban_be_ok(\"BE68539007547034\") is True\nassert iban_be_ok(\"BE68 5390 0754 7034\") is True\nassert iban_be_ok(\"BE68539007547035\") is False\nassert iban_be_ok(\"FR7630006000011234567890189\") is False\nassert iban_be_ok(\"BE6853900754703\") is False",
     "hint": "s = s.replace(\" \", \"\") ; teste len(s) == 16, s[:2] == \"BE\", s[2:].isdigit() ; puis t = s[4:] + s[:4] et int(\"\".join(str(int(ch, 36)) for ch in t)) % 97 == 1"
    },
    {
     "id": "vdw04a",
     "lv": 4,
     "title": "Règle : obligatoire",
     "base": "Une règle renvoie les identifiants des lignes en défaut : c'est la liste à corriger.",
     "task": "Écris ko_obligatoire(rows, col) : la liste des id dont la colonne col est None, vide ou absente.",
     "starter": "def ko_obligatoire(rows, col):\n    # à toi\n    pass\n",
     "tests": "R = [{\"id\": 1, \"email\": \"a@b.be\"}, {\"id\": 2, \"email\": \"\"}, {\"id\": 3}, {\"id\": 4, \"email\": None}]\nassert ko_obligatoire(R, \"email\") == [2, 3, 4]\nassert ko_obligatoire([], \"email\") == []",
     "hint": "[r[\"id\"] for r in rows if r.get(col) in (None, \"\")]"
    },
    {
     "id": "vdw04b",
     "lv": 4,
     "title": "Règle : liste de valeurs",
     "base": "Une règle de validité par liste : la valeur doit appartenir aux valeurs autorisées. Absente = en défaut.",
     "task": "Écris ko_valeurs(rows, col, autorisees) : la liste des id dont la valeur de col n'est pas dans autorisees.",
     "starter": "def ko_valeurs(rows, col, autorisees):\n    # à toi\n    pass\n",
     "tests": "R = [{\"id\": 1, \"pays\": \"BE\"}, {\"id\": 2, \"pays\": \"XX\"}, {\"id\": 3}]\nassert ko_valeurs(R, \"pays\", {\"BE\", \"NL\", \"FR\"}) == [2, 3]",
     "hint": "[r[\"id\"] for r in rows if r.get(col) not in autorisees]"
    },
    {
     "id": "vdw04c",
     "lv": 4,
     "title": "Un moteur de règles déclaratives",
     "base": "Déclaratif : les règles sont des données (une liste de dictionnaires), et un seul moteur les applique. Ajouter une règle ne demande plus de code.",
     "task": "Écris moteur(rows, regles). Chaque règle : {\"id\", \"col\", \"type\"} avec type \"obligatoire\", \"valeurs\" (+ \"valeurs\") ou \"plage\" (+ \"min\", \"max\" ; vide = en défaut). Renvoie un dictionnaire id de règle → liste des id de lignes en défaut.",
     "starter": "def moteur(rows, regles):\n    out = {}\n    for rg in regles:\n        # à toi\n        pass\n    return out\n",
     "tests": "R = [{\"id\": 1, \"age\": 30, \"pays\": \"BE\"}, {\"id\": 2, \"age\": 150, \"pays\": \"XX\"}, {\"id\": 3, \"pays\": \"NL\"}]\nRG = [{\"id\": \"DQ1\", \"col\": \"age\", \"type\": \"obligatoire\"},\n      {\"id\": \"DQ2\", \"col\": \"pays\", \"type\": \"valeurs\", \"valeurs\": [\"BE\", \"NL\"]},\n      {\"id\": \"DQ3\", \"col\": \"age\", \"type\": \"plage\", \"min\": 0, \"max\": 120}]\nassert moteur(R, RG) == {\"DQ1\": [3], \"DQ2\": [2], \"DQ3\": [2, 3]}\nassert moteur(R, []) == {}",
     "hint": "Pour chaque ligne, v = r.get(rg[\"col\"]). Selon rg[\"type\"], décide si la ligne est en défaut ; out[rg[\"id\"]] = la liste des id en défaut."
    },
    {
     "id": "vdw05a",
     "lv": 5,
     "title": "Un taux de conformité",
     "base": "Taux de conformité = lignes sans défaut / lignes totales. Une ligne en défaut plusieurs fois ne compte qu'une fois : set().",
     "task": "Écris taux_conformite(n, ids_ko) : le pourcentage de lignes conformes, arrondi à 1 décimale (100.0 si n vaut 0).",
     "starter": "def taux_conformite(n, ids_ko):\n    # à toi\n    pass\n",
     "tests": "assert taux_conformite(200, [3, 7, 7]) == 99.0\nassert taux_conformite(3, [1]) == 66.7\nassert taux_conformite(0, []) == 100.0",
     "hint": "if n == 0: return 100.0 ; return round(100 * (n - len(set(ids_ko))) / n, 1)"
    },
    {
     "id": "vdw05b",
     "lv": 5,
     "title": "Le statut d'une règle",
     "base": "Une règle critique en défaut bloque la bascule ; une règle mineure en défaut se suit.",
     "task": "Écris statut(taux, seuil, critique) : \"OK\" si taux >= seuil, sinon \"KO CRITIQUE\" si critique est vrai, sinon \"KO\".",
     "starter": "def statut(taux, seuil, critique):\n    # à toi\n    pass\n",
     "tests": "assert statut(99.5, 99, True) == \"OK\"\nassert statut(98, 99, True) == \"KO CRITIQUE\"\nassert statut(98, 99, False) == \"KO\"\nassert statut(99, 99, False) == \"OK\"",
     "hint": "if taux >= seuil: return \"OK\" ; return \"KO CRITIQUE\" if critique else \"KO\""
    },
    {
     "id": "vdw05c",
     "lv": 5,
     "title": "Un score pondéré",
     "base": "Moyenne pondérée = somme(taux × poids) / somme(poids). Les règles importantes pèsent plus.",
     "task": "Écris score(resultats) : liste de {\"taux\", \"poids\"} ; renvoie la moyenne pondérée arrondie à 1 décimale, 0.0 si la liste est vide.",
     "starter": "def score(resultats):\n    # à toi\n    pass\n",
     "tests": "assert score([{\"taux\": 100, \"poids\": 3}, {\"taux\": 90, \"poids\": 1}]) == 97.5\nassert score([{\"taux\": 80, \"poids\": 2}]) == 80.0\nassert score([]) == 0.0",
     "hint": "p = sum(x[\"poids\"] for x in resultats) ; if not p: return 0.0 ; puis round(sum(x[\"taux\"] * x[\"poids\"] ...) / p, 1)"
    },
    {
     "id": "vdw06a",
     "lv": 6,
     "title": "Renommer les colonnes",
     "base": "Une spec de mapping simple : ancien nom → nouveau nom. Les colonnes non mappées ne passent pas (minimisation).",
     "task": "Écris renomme(row, spec) : un nouveau dictionnaire avec seulement les colonnes de spec, renommées. Une colonne absente de row vaut None.",
     "starter": "def renomme(row, spec):\n    # à toi\n    pass\n",
     "tests": "S = {\"CLI_NM\": \"nom\", \"CLI_ML\": \"email\"}\nassert renomme({\"CLI_NM\": \"Ana\", \"CLI_ML\": \"a@b.be\", \"CONJ_PROF\": \"x\"}, S) == {\"nom\": \"Ana\", \"email\": \"a@b.be\"}\nassert renomme({\"CLI_NM\": \"Bob\"}, S) == {\"nom\": \"Bob\", \"email\": None}",
     "hint": "{nouveau: row.get(ancien) for ancien, nouveau in spec.items()}"
    },
    {
     "id": "vdw06b",
     "lv": 6,
     "title": "Convertir une date",
     "base": "datetime.strptime(s, \"%d/%m/%Y\") lit une date belge et lève ValueError si elle est impossible. .date().isoformat() donne AAAA-MM-JJ.",
     "task": "Écris date_iso(s) : convertit \"JJ/MM/AAAA\" en \"AAAA-MM-JJ\", ou renvoie None si la date est invalide.",
     "starter": "from datetime import datetime\n\ndef date_iso(s):\n    # à toi\n    pass\n",
     "tests": "assert date_iso(\"03/04/1985\") == \"1985-04-03\"\nassert date_iso(\"31/02/2024\") is None\nassert date_iso(\"1985-04-03\") is None",
     "hint": "try: return datetime.strptime(s, \"%d/%m/%Y\").date().isoformat() except ValueError: return None"
    },
    {
     "id": "vdw06c",
     "lv": 6,
     "title": "Migrer avec rejets",
     "base": "Une migration propre : chaque ligne finit dans la cible ou dans les rejets, avec une raison. Aucune ne disparaît.",
     "task": "Écris migre(rows, table) : chaque ligne {\"ID\", \"STAT\", \"DT\"} (DT au format JJ/MM/AAAA) devient {\"id\", \"statut\": table[STAT], \"effet\": date ISO}. Rejets : liste de (ID, \"statut inconnu\") ou (ID, \"date invalide\"), le statut testé d'abord. Renvoie (cible, rejets).",
     "starter": "from datetime import datetime\n\ndef migre(rows, table):\n    cible, rejets = [], []\n    # à toi\n    return cible, rejets\n",
     "tests": "T = {\"A\": \"ACTIVE\", \"R\": \"CANCELLED\"}\nR = [{\"ID\": 1, \"STAT\": \"A\", \"DT\": \"01/02/2020\"}, {\"ID\": 2, \"STAT\": \"S\", \"DT\": \"01/02/2020\"},\n     {\"ID\": 3, \"STAT\": \"R\", \"DT\": \"31/02/2020\"}, {\"ID\": 4, \"STAT\": \"R\", \"DT\": \"15/12/2019\"}]\nc, rj = migre(R, T)\nassert c == [{\"id\": 1, \"statut\": \"ACTIVE\", \"effet\": \"2020-02-01\"}, {\"id\": 4, \"statut\": \"CANCELLED\", \"effet\": \"2019-12-15\"}]\nassert rj == [(2, \"statut inconnu\"), (3, \"date invalide\")]\nassert len(c) + len(rj) == len(R)",
     "hint": "Pour chaque ligne : si r[\"STAT\"] not in table, rejet ; sinon essaie strptime dans un try, rejet si ValueError ; sinon ajoute à cible."
    },
    {
     "id": "vdw07a",
     "lv": 7,
     "title": "Comptes par valeur",
     "base": "Le niveau 1 de la réconciliation : compter par entité ou par statut des deux côtés.",
     "task": "Écris comptes_par(rows, cle) : un dictionnaire valeur de cle → nombre de lignes.",
     "starter": "def comptes_par(rows, cle):\n    # à toi\n    pass\n",
     "tests": "R = [{\"s\": \"ACTIVE\"}, {\"s\": \"CANCELLED\"}, {\"s\": \"ACTIVE\"}]\nassert comptes_par(R, \"s\") == {\"ACTIVE\": 2, \"CANCELLED\": 1}\nassert comptes_par([], \"s\") == {}",
     "hint": "d = {} ; for r in rows: d[r[cle]] = d.get(r[cle], 0) + 1"
    },
    {
     "id": "vdw07b",
     "lv": 7,
     "title": "Une somme de contrôle",
     "base": "Les nombres à virgule ont de petites erreurs de calcul (0.1 + 0.2 = 0.30000000000000004). On arrondit à 2 décimales avant de comparer des montants.",
     "task": "Écris somme_controle(rows, col) : la somme de col, en ignorant les None, arrondie à 2 décimales.",
     "starter": "def somme_controle(rows, col):\n    # à toi\n    pass\n",
     "tests": "R = [{\"m\": 0.1}, {\"m\": 0.2}, {\"m\": None}, {\"m\": 10}]\nassert somme_controle(R, \"m\") == 10.3\nassert somme_controle([], \"m\") == 0",
     "hint": "round(sum(r[col] for r in rows if r[col] is not None), 2)"
    },
    {
     "id": "vdw07c",
     "lv": 7,
     "title": "Un rapport de réconciliation",
     "base": "Un rapport de réconciliation donne les écarts de comptes par valeur et l'écart de somme, puis un verdict.",
     "task": "Écris reco(src, cible, cle, col) : {\"ecarts\": {valeur: (n_src, n_cible)} seulement pour les valeurs dont les comptes diffèrent, \"somme_src\", \"somme_cible\" (arrondies à 2), \"ok\": True si aucun écart de compte et sommes égales}.",
     "starter": "def reco(src, cible, cle, col):\n    # à toi\n    pass\n",
     "tests": "S = [{\"s\": \"A\", \"m\": 10.0}, {\"s\": \"A\", \"m\": 5.5}, {\"s\": \"C\", \"m\": 1.0}]\nC = [{\"s\": \"A\", \"m\": 10.0}, {\"s\": \"C\", \"m\": 5.5}, {\"s\": \"C\", \"m\": 1.0}]\nassert reco(S, C, \"s\", \"m\") == {\"ecarts\": {\"A\": (2, 1), \"C\": (1, 2)}, \"somme_src\": 16.5, \"somme_cible\": 16.5, \"ok\": False}\nassert reco(S, S, \"s\", \"m\")[\"ok\"] is True\nassert reco([], [], \"s\", \"m\") == {\"ecarts\": {}, \"somme_src\": 0, \"somme_cible\": 0, \"ok\": True}",
     "hint": "Compte des deux côtés, parcours set(cs) | set(cc) avec .get(v, 0), puis les sommes avec round(..., 2)."
    },
    {
     "id": "vdw08a",
     "lv": 8,
     "title": "Une clé de matching",
     "base": "\" \".join(texte.split()) remplace les espaces multiples par un seul et enlève ceux des bords.",
     "task": "Écris cle(f) : pour une fiche {\"nom\", \"naissance\"}, renvoie le nom normalisé (minuscules, espaces simples) + \"|\" + la date de naissance.",
     "starter": "def cle(f):\n    # à toi\n    pass\n",
     "tests": "assert cle({\"nom\": \"  Ana   LIMA \", \"naissance\": \"1985-04-03\"}) == \"ana lima|1985-04-03\"\nassert cle({\"nom\": \"Bob\", \"naissance\": \"1990-01-01\"}) == \"bob|1990-01-01\"",
     "hint": "\" \".join(f[\"nom\"].lower().split()) + \"|\" + f[\"naissance\"]"
    },
    {
     "id": "vdw08b",
     "lv": 8,
     "title": "Regrouper les doublons",
     "base": "On regroupe les fiches par clé dans un dictionnaire clé → liste d'id. Les groupes de plus d'une fiche sont des candidats doublons.",
     "task": "Écris doublons(fiches) : un dictionnaire clé → liste triée des id, seulement pour les clés partagées par au moins 2 fiches. La fonction cle est fournie.",
     "starter": "def cle(f):\n    return \" \".join(f[\"nom\"].lower().split()) + \"|\" + f[\"naissance\"]\n\ndef doublons(fiches):\n    # à toi\n    pass\n",
     "tests": "F = [{\"id\": 1, \"nom\": \"Ana Lima\", \"naissance\": \"1985-04-03\"}, {\"id\": 2, \"nom\": \"Bob\", \"naissance\": \"1990-01-01\"},\n     {\"id\": 3, \"nom\": \"ana  lima\", \"naissance\": \"1985-04-03\"}]\nassert doublons(F) == {\"ana lima|1985-04-03\": [1, 3]}\nassert doublons(F[:2]) == {}",
     "hint": "g = {} ; for f in fiches: g.setdefault(cle(f), []).append(f[\"id\"]) ; puis garde les listes de taille >= 2."
    },
    {
     "id": "vdw08c",
     "lv": 8,
     "title": "Le golden record",
     "base": "Règles de survie champ par champ : \"priorite\" prend la valeur non vide de la meilleure source (1 = meilleure), \"recent\" la valeur non vide la plus récente (champ maj).",
     "task": "Écris golden(fiches, regles, priorite) : fiches {\"src\", \"maj\", + champs}, regles {champ: \"priorite\" | \"recent\"}, priorite {src: rang}. Renvoie {champ: valeur gagnante}, None si aucune valeur non vide.",
     "starter": "def golden(fiches, regles, priorite):\n    out = {}\n    for champ, regle in regles.items():\n        # à toi\n        pass\n    return out\n",
     "tests": "F = [{\"src\": \"CRM\", \"maj\": \"2022-01-10\", \"email\": \"a@old.be\", \"tel\": \"0470 11 22 33\"},\n     {\"src\": \"ERP\", \"maj\": \"2020-05-01\", \"email\": \"\", \"tel\": \"0470 99 88 77\"},\n     {\"src\": \"WEB\", \"maj\": \"2025-06-02\", \"email\": \"a@new.be\", \"tel\": None}]\nP = {\"ERP\": 1, \"CRM\": 2, \"WEB\": 3}\nassert golden(F, {\"email\": \"recent\", \"tel\": \"priorite\"}, P) == {\"email\": \"a@new.be\", \"tel\": \"0470 99 88 77\"}\nassert golden(F, {\"email\": \"priorite\", \"tel\": \"recent\"}, P) == {\"email\": \"a@old.be\", \"tel\": \"0470 11 22 33\"}\nassert golden(F, {\"fax\": \"recent\"}, P) == {\"fax\": None}",
     "hint": "c = [f for f in fiches if f.get(champ) not in (None, \"\")] ; si recent : max(c, key=lambda f: f[\"maj\"]) ; sinon min(c, key=lambda f: priorite[f[\"src\"]])."
    },
    {
     "id": "vdw09a",
     "lv": 9,
     "title": "Pseudonymiser une valeur",
     "base": "hashlib.sha256((sel + valeur).encode()).hexdigest() donne une empreinte. Le sel est secret et gardé à part : c'est une pseudonymisation, pas une anonymisation.",
     "task": "Écris pseudo(valeur, sel) : les 16 premiers caractères du sha256 hexadécimal de sel + valeur.",
     "starter": "import hashlib\n\ndef pseudo(valeur, sel):\n    # à toi\n    pass\n",
     "tests": "import hashlib\nassert pseudo(\"BE68539007547034\", \"k9\") == hashlib.sha256(b\"k9BE68539007547034\").hexdigest()[:16]\nassert pseudo(\"x\", \"a\") != pseudo(\"x\", \"b\")\nassert pseudo(\"x\", \"a\") == pseudo(\"x\", \"a\")\nassert len(pseudo(\"x\", \"a\")) == 16",
     "hint": "return hashlib.sha256((sel + valeur).encode()).hexdigest()[:16]"
    },
    {
     "id": "vdw09b",
     "lv": 9,
     "title": "Masquer un email",
     "base": "texte.split(\"@\") coupe en deux. Un nombre fixe d'étoiles cache aussi la longueur du nom.",
     "task": "Écris masque_email(e) : garde la première lettre, met \"***\", puis \"@\" et le domaine. \"ana.lima@mail.be\" devient \"a***@mail.be\". Renvoie None si e ne contient pas exactement un @.",
     "starter": "def masque_email(e):\n    # à toi\n    pass\n",
     "tests": "assert masque_email(\"ana.lima@mail.be\") == \"a***@mail.be\"\nassert masque_email(\"b@x.be\") == \"b***@x.be\"\nassert masque_email(\"pas-un-email\") is None",
     "hint": "if e.count(\"@\") != 1: return None ; local, dom = e.split(\"@\") ; return local[0] + \"***@\" + dom"
    },
    {
     "id": "vdw09c",
     "lv": 9,
     "title": "Un jeu de test protégé",
     "base": "On assemble : identifiant pseudonymisé (les jointures restent possibles), nom et email masqués, montants intacts pour que les tests restent réalistes.",
     "task": "Écris jeu_test(rows, sel) : chaque ligne {\"id\", \"nom\", \"email\", \"prime\"} devient {\"id\": pseudo(str(id), sel), \"nom\": première lettre + \"***\", \"email\": masque_email(email), \"prime\": inchangée}. pseudo et masque_email sont fournies.",
     "starter": "import hashlib\n\ndef pseudo(valeur, sel):\n    return hashlib.sha256((sel + valeur).encode()).hexdigest()[:16]\n\ndef masque_email(e):\n    if e.count(\"@\") != 1:\n        return None\n    local, dom = e.split(\"@\")\n    return local[0] + \"***@\" + dom\n\ndef jeu_test(rows, sel):\n    # à toi\n    pass\n",
     "tests": "R = [{\"id\": 7, \"nom\": \"Lambert\", \"email\": \"j.lambert@mail.be\", \"prime\": 420.5}]\nt = jeu_test(R, \"k9\")\nassert t == [{\"id\": pseudo(\"7\", \"k9\"), \"nom\": \"L***\", \"email\": \"j***@mail.be\", \"prime\": 420.5}]\nassert R[0][\"nom\"] == \"Lambert\"\nassert jeu_test([], \"k9\") == []",
     "hint": "Une compréhension de liste qui fabrique un NOUVEAU dictionnaire par ligne (ne modifie pas rows)."
    },
    {
     "id": "vdw10a",
     "lv": 10,
     "title": "Durée de conservation échue",
     "base": "d.replace(year=d.year + n) avance une date de n années. Les dates se comparent avec <=.",
     "task": "Écris expire(fin, auj, annees) : fin et auj en texte ISO ; True si fin + annees ans <= auj.",
     "starter": "from datetime import date\n\ndef expire(fin, auj, annees):\n    # à toi\n    pass\n",
     "tests": "assert expire(\"2015-03-01\", \"2026-12-04\", 10) is True\nassert expire(\"2017-03-01\", \"2026-12-04\", 10) is False\nassert expire(\"2016-12-04\", \"2026-12-04\", 10) is True",
     "hint": "d = date.fromisoformat(fin) ; return d.replace(year=d.year + annees) <= date.fromisoformat(auj)"
    },
    {
     "id": "vdw10b",
     "lv": 10,
     "title": "Les lignes à purger",
     "base": "Un contrat encore en cours (fin à None) n'est jamais à purger.",
     "task": "Écris a_purger(rows, auj, annees) : la liste des id dont \"fin\" n'est pas None et dont la durée de conservation est échue. expire est fournie.",
     "starter": "from datetime import date\n\ndef expire(fin, auj, annees):\n    d = date.fromisoformat(fin)\n    return d.replace(year=d.year + annees) <= date.fromisoformat(auj)\n\ndef a_purger(rows, auj, annees):\n    # à toi\n    pass\n",
     "tests": "R = [{\"id\": 1, \"fin\": \"2010-06-30\"}, {\"id\": 2, \"fin\": None}, {\"id\": 3, \"fin\": \"2020-01-01\"}]\nassert a_purger(R, \"2026-12-04\", 10) == [1]\nassert a_purger(R, \"2026-12-04\", 5) == [1, 3]",
     "hint": "[r[\"id\"] for r in rows if r[\"fin\"] is not None and expire(r[\"fin\"], auj, annees)]"
    },
    {
     "id": "vdw10c",
     "lv": 10,
     "title": "La décision de go/no-go",
     "base": "any(...) répond True si au moins un élément est vrai. Un critique KO = NO-GO ; seulement des mineurs KO = GO CONDITIONNEL, à faire accepter par écrit.",
     "task": "Écris decision(controles) : liste de {\"critique\": bool, \"ok\": bool}. Renvoie \"NO-GO\", \"GO CONDITIONNEL\" ou \"GO\".",
     "starter": "def decision(controles):\n    # à toi\n    pass\n",
     "tests": "assert decision([{\"critique\": True, \"ok\": True}, {\"critique\": False, \"ok\": True}]) == \"GO\"\nassert decision([{\"critique\": True, \"ok\": True}, {\"critique\": False, \"ok\": False}]) == \"GO CONDITIONNEL\"\nassert decision([{\"critique\": True, \"ok\": False}, {\"critique\": False, \"ok\": False}]) == \"NO-GO\"\nassert decision([]) == \"GO\"",
     "hint": "if any(c[\"critique\"] and not c[\"ok\"] for c in controles): return \"NO-GO\" ; puis any(not c[\"ok\"] ...)"
    }
   ],
   "exam": {
    "kind": "write",
    "items": [
     {
      "id": "vdwx1",
      "title": "Mini-migration complète",
      "task": "Écris migration(src, table). src : lignes {\"ID\", \"STAT\", \"PRIME\"} où PRIME est un texte à virgule décimale (\"120,50\"). Chaque ligne devient {\"id\", \"statut\": table[STAT], \"prime\": float}. Une ligne au statut hors table ou à la prime illisible va dans les rejets (liste triée des ID). Renvoie {\"cible\": [...], \"rejets\": [...], \"reco\": {\"src\": nb lignes source, \"cible\": nb lignes cible, \"rejets\": nb rejets, \"somme_cible\": somme des primes cible arrondie à 2}, \"decision\": \"GO\" si src == cible + rejets et rejets <= 1 % de src, sinon \"NO-GO\"}.",
      "starter": "def migration(src, table):\n    # à toi\n    pass\n",
      "tests": "T = {\"A\": \"ACTIVE\", \"R\": \"CANCELLED\"}\nS = [{\"ID\": 3, \"STAT\": \"A\", \"PRIME\": \"120,50\"}, {\"ID\": 1, \"STAT\": \"R\", \"PRIME\": \"80\"},\n     {\"ID\": 2, \"STAT\": \"S\", \"PRIME\": \"10,00\"}, {\"ID\": 4, \"STAT\": \"A\", \"PRIME\": \"abc\"}]\nm = migration(S, T)\nassert m[\"cible\"] == [{\"id\": 3, \"statut\": \"ACTIVE\", \"prime\": 120.5}, {\"id\": 1, \"statut\": \"CANCELLED\", \"prime\": 80.0}]\nassert m[\"rejets\"] == [2, 4]\nassert m[\"reco\"] == {\"src\": 4, \"cible\": 2, \"rejets\": 2, \"somme_cible\": 200.5}\nassert m[\"decision\"] == \"NO-GO\"\nB = [{\"ID\": i, \"STAT\": \"A\", \"PRIME\": \"1,10\"} for i in range(200)] + [{\"ID\": 999, \"STAT\": \"Z\", \"PRIME\": \"1\"}]\nm2 = migration(B, T)\nassert m2[\"reco\"] == {\"src\": 201, \"cible\": 200, \"rejets\": 1, \"somme_cible\": 220.0}\nassert m2[\"decision\"] == \"GO\""
     },
     {
      "id": "vdwx2",
      "title": "Rapport de qualité déclaratif",
      "task": "Écris controle(rows, regles). Chaque ligne a un \"id\". Chaque règle : {\"id\", \"col\", \"type\": \"obligatoire\" | \"valeurs\" (+ \"valeurs\") | \"plage\" (+ \"min\", \"max\"), \"seuil\" (en %), \"critique\": bool}. Une valeur vide (None, \"\" ou absente) est en défaut pour les 3 types. Renvoie {\"regles\": {id: {\"taux\": % de lignes conformes arrondi à 1 (100.0 si aucune ligne), \"statut\": \"OK\" si taux >= seuil sinon \"KO\"}}, \"score\": moyenne simple des taux arrondie à 1 (100.0 sans règle), \"decision\": \"NO-GO\" si une règle critique est KO, sinon \"GO\"}.",
      "starter": "def controle(rows, regles):\n    # à toi\n    pass\n",
      "tests": "R = [{\"id\": 1, \"email\": \"a@b.be\", \"pays\": \"BE\", \"age\": 40}, {\"id\": 2, \"email\": \"\", \"pays\": \"BE\", \"age\": 130},\n     {\"id\": 3, \"email\": \"c@d.be\", \"pays\": \"XX\", \"age\": 25}, {\"id\": 4, \"email\": \"e@f.be\", \"pays\": \"NL\"}]\nRG = [{\"id\": \"DQ1\", \"col\": \"email\", \"type\": \"obligatoire\", \"seuil\": 75, \"critique\": True},\n      {\"id\": \"DQ2\", \"col\": \"pays\", \"type\": \"valeurs\", \"valeurs\": [\"BE\", \"NL\", \"FR\"], \"seuil\": 90, \"critique\": False},\n      {\"id\": \"DQ3\", \"col\": \"age\", \"type\": \"plage\", \"min\": 0, \"max\": 120, \"seuil\": 50, \"critique\": True}]\nout = controle(R, RG)\nassert out[\"regles\"] == {\"DQ1\": {\"taux\": 75.0, \"statut\": \"OK\"}, \"DQ2\": {\"taux\": 75.0, \"statut\": \"KO\"}, \"DQ3\": {\"taux\": 50.0, \"statut\": \"OK\"}}\nassert out[\"score\"] == 66.7\nassert out[\"decision\"] == \"GO\"\nRG[0][\"seuil\"] = 80\nassert controle(R, RG)[\"decision\"] == \"NO-GO\"\nassert controle([], RG)[\"score\"] == 100.0\nassert controle(R, []) == {\"regles\": {}, \"score\": 100.0, \"decision\": \"GO\"}"
     },
     {
      "id": "vdwx3",
      "title": "Jeu de test conforme au RGPD",
      "task": "Écris prepare_test(rows, sel, auj). rows : {\"id\", \"nom\", \"email\", \"fin\"} (fin : date ISO de fin de contrat, ou None si en cours). Écarte les lignes dont fin + 10 ans <= auj (elles sont à purger, pas à copier). Pour les autres, renvoie {\"id\": les 16 premiers caractères du sha256 hexadécimal de sel + str(id), \"nom\": première lettre + \"***\", \"email\": première lettre + \"***@\" + domaine, \"fin\": inchangée}, dans le même ordre, sans modifier rows.",
      "starter": "import hashlib\nfrom datetime import date\n\ndef prepare_test(rows, sel, auj):\n    # à toi\n    pass\n",
      "tests": "import hashlib\nR = [{\"id\": 1, \"nom\": \"Lambert\", \"email\": \"j.lambert@mail.be\", \"fin\": None},\n     {\"id\": 2, \"nom\": \"Dupont\", \"email\": \"m.dupont@x.be\", \"fin\": \"2012-05-01\"},\n     {\"id\": 3, \"nom\": \"Peeters\", \"email\": \"an@y.be\", \"fin\": \"2020-01-15\"}]\nt = prepare_test(R, \"k9\", \"2026-12-04\")\nh = lambda i: hashlib.sha256((\"k9\" + str(i)).encode()).hexdigest()[:16]\nassert t == [{\"id\": h(1), \"nom\": \"L***\", \"email\": \"j***@mail.be\", \"fin\": None},\n             {\"id\": h(3), \"nom\": \"P***\", \"email\": \"a***@y.be\", \"fin\": \"2020-01-15\"}]\nassert R[0][\"nom\"] == \"Lambert\" and len(R) == 3\nassert prepare_test(R, \"k9\", \"2040-01-01\") == [t[0]]"
     }
    ],
    "pass": 3
   }
  }
 ]
};
