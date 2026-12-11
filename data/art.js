// Illustrations dessinées (générées par João sur Gemini, retouchées et compressées par Claude, dans img/).
// Vide = l'appli garde les dessins SVG. Clés : hero = [à plat, ça va, en feu], win/lose = fin de combat,
// foe = { idArc: fichier }, cover = couverture du tome 1, covers = { idArc: couverture du tome N },
// mosho = [bébé, évolution, forme finale] (MOSHO.art ; la garde-robe et l'arène gardent le SVG pour voir l'équipement).
// Style imposé : shōnen des années 90 ORIGINAL (traits encrés, cel-shading, auras), aucun personnage, logo ou nom d'œuvre existante.
window.ART = {
  hero: ["hero-0.webp", "hero-1.webp", "hero-2.webp"],
  win: "hero-win.webp",
  lose: "hero-lose.webp",
  foe: { arc1: "foe-arc1.webp", arc2: "foe-arc2.webp", arc3: "foe-arc3.webp", arc4: "foe-arc4.webp" },
  cover: "cover-t1.webp",
  covers: { arc1: "cover-t1.webp", arc2: "cover-t2.webp", arc3: "cover-t3.webp", arc4: "cover-t4.webp" },
  // page = { case: [crayonné, encré] } : fond des 4 cases de La page ; pageFull = planche entière montrée à 4/4 (完)
  page: { a: ["page-a-sk.webp", "page-a-ink.webp"], b: ["page-b-sk.webp", "page-b-ink.webp"], c: ["page-c-sk.webp", "page-c-ink.webp"], d: ["page-d-sk.webp", "page-d-ink.webp"] },
  pageFull: "page-full.webp",
  mosho: ["mosho-0.webp", "mosho-1.webp", "mosho-2.webp"],
  // v6.7 L'Archipel (isles.js) : carte, compagnon de chaque île en 3 formes (py = mosho ci-dessus), champions (examens), boss final.
  isleMap: "isle-map.webp",
  // v8.1 : Kawamo (néerlandais). Passer nlOwn à true quand img/isle-nl-0..2.webp et back-nl-0..2.webp existent (Lot 4).
  nlOwn: false,
  isle: Object.fromEntries(["sql", "donnee", "lake", "ia", "agents", "claude", "outils", "js"].map(k => [k, [0, 1, 2].map(i => `isle-${k}-${i}.webp`)])
    .concat(["nl", "jp"].map(k => [k, [0, 1, 2].map(i => `isle-lang-${i}.webp`)]))),
  champ: Object.fromEntries(["py", "sql", "donnee", "ia", "agents", "claude", "outils", "lake", "js", "nl", "jp"].map(k => [k, `champ-${k}.webp`])),
  bossFinal: "boss-final.webp",
  // Vue de dos en combat (prompts dans joao-data gemini-prompts.md) : ajoute ici chaque île dont les 3 images back-*.webp sont dans img/.
  // py = back-mosho-*, nl et jp = back-lang-*. Absente = la face retournée.
  // v70 : bestiaire sauvage de l'Archipel (isles.js WILD), une image par monstre : wild-<id>.webp. Ajoute l'id quand l'image est dans img/.
  wild: Object.fromEntries(["doublonnet","nullard","coquillard","formatox","orphelune","encodrak","fuitarde","derivore","hallucinox","silotaure","mainframor"].map(k => [k, `wild-${k}.webp`])),
  isleBack: Object.fromEntries(["sql","donnee","lake","ia","agents","claude","outils","js","nl","jp"].map(k => [k, [0, 1, 2].map(i => `back-${k === "py" ? "mosho" : k === "nl" || k === "jp" ? "lang" : k}-${i}.webp`)]))
};
