# Cahier des charges des Voies de langue (tools/cursus_nl.py, tools/cursus_jp.py)

Public : João, francophone belge, BA data, apprend vite, utilise l'appli chaque jour. Objectif à la fin du niveau 5 : TENIR UNE CONVERSATION de la vie courante et professionnelle simple.
- Néerlandais (néerlandais de Belgique / Flandre, vocabulaire et usages flamands quand ils diffèrent : bv. « goeiendag », « allez », « ambetant » seulement si correct) : il a déjà des bases scolaires. Niveau 1 ≈ A1 révision, 2 ≈ A1+, 3 ≈ A2, 4 ≈ A2+/B1-, 5 ≈ B1 (réunions, téléphone, mails pro simples, raconter, donner son avis).
- Japonais : il part presque de zéro (quelques salutations). Niveau 1 ≈ hiragana + survie, 2 ≈ katakana + JLPT N5 début, 3 ≈ N5, 4 ≈ N4 début, 5 ≈ N4 (conversation simple polie en forme -masu, plus quelques formes neutres). Toujours le texte japonais (kana, kanji de base avec lecture) + `r` = romaji Hepburn. Dans les leçons japonaises tardives, on peut cacher le romaji de `ex` pour l'entraîner à lire les kana.

## Structure (même moteur que les Voies du code, voir data/cursus-py.js)
`window.CURSUS.<cid> = { name, kanji, color, stat: "lang", lang: "<cid>", diploma, doneMsg, grades: [5 grades] }`
- cid "nl" : name "Voie du néerlandais", kanji "蘭", color "--nl", clés vnl1..vnl5, préfixe d'ids "nl" + grade + lv 2 chiffres + a/b/c (ex. "nl1-03b" n'est PAS valide : utilise "nl103b" = grade 1, niveau 03, leçon b). Examen : items sans id.
- cid "jp" : name "Voie du japonais", kanji "日", color "--jp", clés vjp1..vjp5, ids "jp" + grade + lv + a/b/c (ex. "jp205c").
- Grade : `{ n: 1..5, key, name (ex. "Premiers pas", "Survie", "Quotidien", "Autonome", "Conversation"), verb (ce que tu sais faire, ex. "Se présenter et se débrouiller"), kanji (un, en lien), color, levels: [10 titres d'unités thématiques], intro (2 phrases : ce que tu sauras faire à la fin), lessons: [30], exam }`.
- 10 unités × 3 leçons, `lv` 1..10, dans chaque unité :
  - a = COMPRENDRE (vocabulaire/sens) : `{id, lv, title, quiz: true, base, ex, exr?, q, options:[3], answer, explain, words}` ; `ex` = phrase ou mot dans la langue (lu à voix haute par le bouton 🔊), `exr` = romaji (jp).
  - b = GRAMMAIRE / CONSTRUIRE : même format QCM ; `ex` peut contenir ___ (trou) ; une seule option correcte, les autres = erreurs typiques d'un francophone. `explain` donne la règle.
  - c = ORAL : `{id, lv, title, speak: true, base, fr, target, alts?, r?, explain, words}` : João lit `fr` (français), le dit dans la langue ; la reconnaissance vocale compare à `target` (ou `alts`, variantes correctes). `target` court et naturel (une phrase), sans ponctuation compliquée. jp : `target` en japonais tel qu'un moteur de dictée l'écrirait (kana/kanji usuels), `r` = romaji.
  - `words` : 4 à 8 entrées `{w, r? (jp), f, t}` nouvelles introduites par la leçon (t = thème = titre de l'unité). Ces mots alimentent ses cartes de révision espacée. Viser ~150 mots/expressions par niveau au total, sans doublon entre leçons et niveaux.
- `exam: { kind: "quiz", pass: 12, items: [15 QCM INÉDITS {ex?, exr?, q, options, answer}] }` couvrant tout le niveau (vocabulaire, grammaire, compréhension d'un petit dialogue dans `ex`).
- Progression : chaque niveau réutilise le précédent ; grammaire dans un ordre pédagogique standard. Situations concrètes de sa vie : Belgique, train, travail en équipe data, réunions, téléphone, mails, magasin, médecin, famille, loisirs (aïkido, impression 3D, manga), voyage au Japon.

## Qualité (non négociable)
- Langue CORRECTE et naturelle. Pas d'invention. En cas de doute sur une tournure, choisis une forme standard sûre. Pour le flamand, ne mets une particularité régionale que si tu es sûr, sinon néerlandais standard.
- Le générateur vérifie : comptes (5 grades × 30 leçons, 10 unités × 3, a/b/c dans l'ordre quiz/quiz/speak, 15 items d'examen), ids uniques, 3 options distinctes, answer valide, aucun item d'examen identique à une leçon, `words` présents et sans doublon de `w`, pas de tiret long ni demi-cadratin, jp : chaque `words` et `speak` a `r`.
- Français : tutoiement, direct, chaleureux. Pas de personnages protégés.
- Sortie : `data/cursus-<cid>.js` avec en-tête « GÉNÉRÉ par tools/cursus_<cid>.py », comme data/cursus-py.js.
