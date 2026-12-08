// Arcs de 3 semaines (refonte du 2026-12-08) : un boss réel par arc, un monstre inédit, une règle spéciale.
// La voie de l'arc alimente le Combat du jour (round 2 et 3). Rien de personnel ici : dépôt public.
// goals : exam = grade réussi (clé du grade), cv = bilan CV fait pendant l'arc, proof = preuve ajoutée par Claude (status.json → proofs, tag).
window.ARCS = [
  { id: "arc1", n: "Le mur du Python", k: "蛇", start: "2026-12-08", end: "2026-12-28", voie: "py",
    foe: { n: "Serpent d'Indentation", s: "py", c: "#4cd48a", k: "serpent", t: "Un espace de travers et il mord." },
    rule: "Règle spéciale : les leçons de la Voie du Python rapportent l'XP ×2.", boost: { py: 2 },
    goals: [
      { t: "Décrocher le grade Python Débutant", kind: "exam", key: "vpy1" },
      { t: "Faire un bilan CV daté (Moi › Carrière, le vendredi)", kind: "cv" }
    ] },
  { id: "arc2", n: "La forteresse SQL", k: "城", start: "2026-12-29", end: "2027-01-18", voie: "sql",
    foe: { n: "Tour des Jointures", s: "JOIN", c: "#6b9bff", k: "tower", t: "Chaque étage est une table. Oublie une clé et tout s'écroule." },
    rule: "Règle spéciale : les leçons de la Voie du SQL rapportent l'XP ×2.", boost: { sql: 2 },
    goals: [
      { t: "Grade SQL Débutant", kind: "exam", key: "vsql1" },
      { t: "Grade SQL Intermédiaire", kind: "exam", key: "vsql2" },
      { t: "Publier un premier projet sur ta vitrine", kind: "proof", tag: "vitrine" }
    ] },
  { id: "arc3", n: "Le lac des données", k: "湖", start: "2027-01-19", end: "2027-02-08", voie: "lake",
    foe: { n: "Kappa du Lakehouse", s: "Δ", c: "#4fd1d9", k: "kappa", t: "Il garde le lac : une table Delta sans contrôle et il la fait déborder." },
    rule: "Règle spéciale : les leçons de la Voie Lakehouse rapportent l'XP ×2.", boost: { lake: 2 },
    goals: [
      { t: "Grade Lakehouse Débutant", kind: "exam", key: "vlk1" },
      { t: "Grade Python Intermédiaire", kind: "exam", key: "vpy2" }
    ] }
];
window.ARC_FINAL = { n: "Le grand entretien", k: "鬼", t: "Le boss final : l'entretien pour le poste que tu vises. Chaque arc t'en rapproche, chaque preuve compte." };
