// Arcs de 3 semaines (refonte du 2026-12-08) : un boss réel par arc, un monstre inédit, une règle spéciale.
// La voie de l'arc alimente le Combat du jour (round 2 et 3). Rien de personnel ici : dépôt public.
// v3 (2026-12-09, validée par João) : chaque arc est une MISSION de migration fictive (mission.brief), et son boss final
// est un livrable publié sur la vitrine (goal proof, tag "mission-arcN"), que Claude ajoute dans status.json → proofs une fois publié.
// goals : exam = grade réussi (clé du grade), cv = bilan du taf ou bilan CV fait pendant l'arc, proof = preuve ajoutée par Claude (status.json → proofs, tag).
// v6.2 (demandé par João le 2026-12-10, « je ne pourrai pas la faire ») : le livrable vitrine n'est plus obligatoire. mission = 5 cas de mission
// tirés des catégories cats (data/cases.js), 4 justes, jouable dans l'appli (DAILY.mission). La vitrine reste un BONUS : une preuve avec le tag compte aussi.
window.ARCS = [
  { id: "arc1", n: "Le mur du Python", k: "蛇", start: "2026-12-08", end: "2026-12-28", voie: "py",
    foe: { n: "Serpent d'Indentation", s: "py", c: "#4cd48a", k: "serpent", t: "Un espace de travers et il mord." },
    rule: "Règle spéciale : les leçons de la Voie du Python rapportent l'XP ×2.", boost: { py: 2 },
    mission: { client: "Courtier en assurance (fictif)", brief: "Le fichier clients exporté de l'ancien outil est sale : espaces, majuscules, emails en double, dates illisibles. Ta mission : le nettoyer avec un petit script Python écrit avec l'IA, et produire le rapport des rejets.", livrable: "Un script de nettoyage + rapport de rejets, publié sur ta vitrine" },
    goals: [
      { t: "Décrocher le grade Python Débutant", kind: "exam", key: "vpy1" },
      { t: "Raconter ta semaine au taf (3 questions, j'en fais une ligne de CV)", kind: "cv" },
      { t: "Mission : nettoyer le fichier clients (5 cas, 4 justes)", kind: "mission", cats: ["py", "qualite"], tag: "mission-arc1" }
    ] },
  // v10.5 (audit du 2026-12-28 validé par João) : la Donnée au premier plan, « La grande migration » prend le créneau du 29/12 ;
  // La forteresse SQL (3 objectifs déjà faits) passe au 09/02 avec un 4e objectif, le grade SQL Master (proposition p-20261227-1, Oui).
  { id: "arc4", n: "La grande migration", k: "移", start: "2026-12-29", end: "2027-01-18", voie: "donnee",
    foe: { n: "Chimère du Mapping", s: "A→B", c: "#ff7aa8", k: "chimera", t: "Deux têtes, deux systèmes : elle mélange les champs dès qu'on ne documente pas." },
    rule: "Règle spéciale : les leçons de la Voie de la donnée rapportent l'XP ×2.", boost: { donnee: 2 },
    mission: { client: "Assureur vie (fictif)", brief: "Bascule complète d'un portefeuille de contrats vers un nouveau système, avec données personnelles. Ta mission : le plan de migration (approche, mapping, rejets, critères de go/no-go, RGPD, plan de retour arrière).", livrable: "Un plan de migration d'une page, publié sur ta vitrine : ta pièce maîtresse d'entretien" },
    goals: [
      { t: "Grade Donnée Débutant", kind: "exam", key: "vdo1" },
      { t: "Grade Donnée Intermédiaire", kind: "exam", key: "vdo2" },
      { t: "Mission : préparer la bascule (5 cas, 4 justes)", kind: "mission", cats: ["migration", "rgpd"], tag: "mission-arc4" }
    ] },
  { id: "arc3", n: "Le lac des données", k: "湖", start: "2027-01-19", end: "2027-02-08", voie: "lake",
    foe: { n: "Kappa du Lakehouse", s: "Δ", c: "#4fd1d9", k: "kappa", t: "Il garde le lac : une table Delta sans contrôle et il la fait déborder." },
    rule: "Règle spéciale : les leçons de la Voie Lakehouse rapportent l'XP ×2.", boost: { lake: 2 },
    mission: { client: "Banque de détail (fictive)", brief: "Les contrats de crédit arrivent dans un lakehouse. Ta mission : définir les règles de qualité (expectations) et l'historique SCD2 des clients, pour que les équipes IA aient des données fiables.", livrable: "Une fiche « règles de qualité + modèle SCD2 », publiée sur ta vitrine" },
    goals: [
      { t: "Grade Lakehouse Débutant", kind: "exam", key: "vlk1" },
      { t: "Grade Python Intermédiaire", kind: "exam", key: "vpy2" },
      { t: "Mission : fiabiliser le lac (5 cas, 4 justes)", kind: "mission", cats: ["qualite", "ia"], tag: "mission-arc3" }
    ] },
  { id: "arc2", n: "La forteresse SQL", k: "城", start: "2027-02-09", end: "2027-03-01", voie: "sql",
    foe: { n: "Tour des Jointures", s: "JOIN", c: "#6b9bff", k: "tower", t: "Chaque étage est une table. Oublie une clé et tout s'écroule." },
    rule: "Règle spéciale : les leçons de la Voie du SQL rapportent l'XP ×2.", boost: { sql: 2 },
    mission: { client: "Mutuelle régionale (fictive)", brief: "Les adhérents passent d'une vieille base à un nouveau CRM. Ta mission : écrire les requêtes de réconciliation (volumes, lignes manquantes, doublons, totaux) qui prouvent que rien n'a été perdu.", livrable: "Un kit de 5 requêtes de réconciliation commentées, publié sur ta vitrine" },
    goals: [
      { t: "Grade SQL Débutant", kind: "exam", key: "vsql1" },
      { t: "Grade SQL Intermédiaire", kind: "exam", key: "vsql2" },
      { t: "Mission : réconcilier les adhérents (5 cas, 4 justes)", kind: "mission", cats: ["sql", "migration"], tag: "vitrine" },
      { t: "Grade SQL Master (tu écris tes requêtes)", kind: "exam", key: "vsql3" }
    ] }
];
window.ARC_FINAL = { n: "Le grand entretien", k: "鬼", t: "Le boss final : l'entretien pour le poste que tu vises. Chaque arc t'en rapproche, chaque preuve compte." };
