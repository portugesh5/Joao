// v6.5 « L'Archipel » (demandé par João le 2026-12-10) : les îles = ton parcours (une île par voie, dans l'ordre),
// le compagnon de chaque île = ton évolution dans ce thème. Sa forme suit tes PREUVES : bébé, puis 2e forme au 1er grade,
// forme finale au 2e grade (3e grade pour les langues), légendaire quand la voie est maîtrisée.
// Combat sauvage façon jeu de monstres : chaque attaque est une question de la voie (leçons déjà réussies = révision active).
// Images : data/art.js → isle {cid: [bébé, forme 2, forme finale]} et isleMap (fond). Vide = dessins SVG de mosho.js.
(() => {
  const esc = s => String(s ?? "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  const APP = () => window.APP, AR = () => window.ARENA, M = () => window.MOSHO;
  const A = () => AR() ? AR()._A() : {};
  const CU = () => window.CURSUS || {};
  const today = () => APP().today;
  const shuffle = arr => arr.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(p => p[1]);
  const vib = ms => { try { navigator.vibrate && navigator.vibrate(ms); } catch {} };

  // Un compagnon par thème (validé avec João).
  const PAIR = { py: "mosho", sql: "iwamo", donnee: "mizuko", lake: "morimo", ia: "hikari", agents: "kazemo", claude: "hoshimo", outils: "raiko", js: "kagemo", nl: "kawamo", jp: "yukimo" };
  // v8.1 (João : « l'animal de néerlandais et de japonais sont exactement le même ») : le néerlandais a son compagnon, Kawamo,
  // loutre des canaux (original). En attendant ses images (Lot 4 de gemini-prompts.md), il reprend la planche des langues recolorée.
  const EXTRA = { kawamo: { n: "Kawamo", type: "Brume", k: "霧" } };
  const SP = id => EXTRA[id] || (M() && M().SPECIES[id]);
  const ORDER = ["py", "sql", "donnee", "ia", "agents", "claude", "outils", "lake", "js", "nl", "jp"];
  const FORMS = ["Bébé", "Évolution", "Forme finale"];
  // v6.6 (demandé par João le 2026-12-10) : l'examen de chaque grade = battre le champion de l'île. Personnages ORIGINAUX.
  const CHAMPS = {
    py: { n: "Maître Indenta", t: "Championne de l'île Python", k: "蛇" },
    sql: { n: "Capitaine Jointure", t: "Champion de l'île SQL", k: "表" },
    donnee: { n: "Dame Mapping", t: "Championne de l'île Donnée", k: "質" },
    ia: { n: "Sage Prompt", t: "Champion de l'île IA", k: "知" },
    agents: { n: "Kunoichi Orchestra", t: "Championne de l'île Agents", k: "使" },
    claude: { n: "Ermite Contexte", t: "Champion de l'île Claude", k: "匠" },
    outils: { n: "Forgeron Terminal", t: "Champion de l'île Outils", k: "具" },
    lake: { n: "Gardienne Delta", t: "Championne de l'île Lakehouse", k: "湖" },
    js: { n: "Ninja Callback", t: "Champion de l'île JavaScript", k: "築" },
    nl: { n: "Burgemeester Taal", t: "Champion de l'île Néerlandais", k: "蘭" },
    jp: { n: "Sensei Kotoba", t: "Championne de l'île Japonais", k: "日" }
  };
  const champ = cid => CHAMPS[cid] || { n: "Champion", t: "Champion de l'île", k: "王" };
  function champArt(cid, size) {
    const C = ((window.ART || {}).champ || {})[cid];
    if (C) return `<img class="isl-img champ" src="img/${esc(C)}" alt="${esc(champ(cid).n)}" style="width:${size}px;height:${size}px">`;
    const B = AR() && AR().bosses ? AR().bosses() : [], i = Math.max(0, ORDER.indexOf(cid)) % Math.max(1, B.length);
    return B.length ? AR().foeSvg(B[i], size) : "";
  }
  // En-tête de combat pour l'examen (arena.js examQuiz) : PV du champion = bonnes réponses, tes PV = erreurs permises.
  function champHead(cid, gname, good, bad, pass, total) {
    const s = state(cid), sp = SP(s.sp) || { n: "Compagnon" }, C = champ(cid);
    const fh = Math.max(0, Math.round(100 - good / pass * 100)), allow = total - pass + 1, me = Math.max(0, Math.round(100 - bad / allow * 100));
    const hpc = h => h > 50 ? "" : h > 20 ? "mid" : "low";
    return `<div class="pk-field champ">
      <div class="pk-box foe"><b>${esc(C.n)}</b><span>${esc(gname)}</span><i class="pk-hp ${hpc(fh)}"><i style="width:${fh}%"></i></i></div>
      <div class="pk-foe">${champArt(cid, 90)}</div>
      <div class="pk-me">${mon(s, 100, true)}</div>
      <div class="pk-box me"><b>${esc(sp.n)}</b><span>Niv. ${s.lv}</span><i class="pk-hp ${hpc(me)}"><i style="width:${me}%"></i></i><small>${total - pass - bad + 1 > 0 ? `${total - pass - bad} erreur${total - pass - bad > 1 ? "s" : ""} permise${total - pass - bad > 1 ? "s" : ""}` : "K.O."}</small></div>
    </div>`;
  }

  function state(cid) {
    const c = CU()[cid], a = A(), ex = a.exams || {}, done = a.done || {};
    const passed = c.grades.filter(g => ex[g.key]).length, g = c.grades.find(x => !ex[x.key]);
    const d = g ? g.lessons.filter(l => done[l.id]).length : 0, tot = g ? g.lessons.length : 1;
    const all = c.grades.reduce((n, x) => n + x.lessons.filter(l => done[l.id]).length, 0);
    const lang = !!c.lang, need2 = lang ? 3 : 2;
    // v7.2 (João : « l'évolution sera trop rapide ») : une forme demande le grade ET des notions ancrées (révisées au moins 2 fois).
    // Langues : leurs mots vont dans les cartes, pas dans les révisions : l'ancrage y est compté comme acquis.
    const rev = a.rev || {}, anch = gs => { const L = gs.flatMap(x => x.lessons.filter(l => done[l.id])); return { n: L.filter(l => lang || !rev[l.id] || (rev[l.id].step || 0) >= 2).length, t: Math.max(1, gs.reduce((k, x) => k + x.lessons.length, 0)) }; };
    const A1 = anch(c.grades.slice(0, 1)), A2 = anch(c.grades.slice(0, need2)), AL = anch(c.grades);
    // v10.3 (João : Iwamo encore bébé avec 2 grades SQL) : le grade SUIVANT réussi vaut l'ancrage, c'est une preuve plus forte que des révisions.
    const ok1 = passed >= 2 || (passed >= 1 && A1.n / A1.t >= .5), ok2 = passed > need2 || (passed >= need2 && A2.n / A2.t >= .6);
    // Une forme atteinte ne se perd jamais (les formes gagnées avant la v7.2, à l'ancienne règle, sont gardées).
    a.isle = a.isle || {}; const IS = a.isle[cid] = a.isle[cid] || { w: 0 };
    if (IS.fm == null) IS.fm = passed >= need2 ? 2 : passed >= 1 ? 1 : 0;
    const form = Math.max(IS.fm, ok2 ? 2 : ok1 ? 1 : 0), master = !g && AL.n / AL.t >= .7;
    if (form > IS.fm) IS.ev = 1; // à annoncer à la prochaine ouverture de l'île
    IS.fm = form;
    const anchor = form === 0 ? { ...A1, need: Math.ceil(A1.t * .5) } : form === 1 ? { ...A2, need: Math.ceil(A2.t * .6) } : { ...AL, need: Math.ceil(AL.t * .7) };
    // stade 0-6 pour le dessin SVG : bébé 0-1, évolution 2-4, finale 5-6 (formOf de mosho.js)
    const stage = master ? 6 : form === 2 ? 5 : form === 1 ? 2 + Math.min(2, Math.floor(d / tot * 3)) : (d / tot >= .5 ? 1 : 0);
    const wins = IS.w || 0;
    return { cid, c, sp: PAIR[cid] || "mosho", passed, g, d, tot, anchor, need2, pct: g ? Math.round(d / tot * 100) : 100, all, form, stage, master, wins,
      lv: 1 + Math.floor((all + anchor.n * 2 + wins) / 4), ready: !!g && d >= tot && g.exam && g.exam.kind === "quiz", fog: !all && !passed };
  }
  const list = () => [...ORDER.filter(id => CU()[id]), ...Object.keys(CU()).filter(id => !ORDER.includes(id))].map(state);
  const short = c => c.name.replace(/^Voie (du |de l'|des |de la |de )/, "");

  // back = vue de dos (combat) : ART.isleBack {cid:[3 formes]} si l'image existe, sinon la face retournée (CSS).
  function mon(s, size, back) {
    if (s.cid === "nl" && (window.ART || {}).nlOwn) { const f = `isle-nl-${s.form}.webp`;
      return back ? `<img class="isl-img back" src="img/back-nl-${s.form}.webp" alt="" style="width:${size}px;height:${size}px" onerror="this.onerror=null;this.classList.remove('back');this.src='img/${f}'">` : `<img class="isl-img" src="img/${f}" alt="" style="width:${size}px;height:${size}px">`; }
    const h = mon0(s, size, back); return s.cid === "nl" ? h.replace('class="isl-img', 'class="isl-img alt-nl') : h; }
  function mon0(s, size, back) {
    const B = back && ((window.ART || {}).isleBack || {})[s.cid];
    if (B && B[s.form]) { const I0 = ((window.ART || {}).isle || {})[s.cid] || (s.sp === "mosho" ? (window.ART || {}).mosho : null), fb = I0 && I0[s.form] ? `img/${esc(I0[s.form])}` : "";
      return `<img class="isl-img back" src="img/${esc(B[s.form])}" alt="" style="width:${size}px;height:${size}px"${fb ? ` onerror="this.onerror=null;this.classList.remove('back');this.src='${fb}'"` : ""}>`; }
    const I = ((window.ART || {}).isle || {})[s.cid] || (s.sp === "mosho" ? (window.ART || {}).mosho : null);
    if (I && I[s.form]) return `<img class="isl-img" src="img/${esc(I[s.form])}" alt="" style="width:${size}px;height:${size}px">`;
    if (!M()) return "";
    return M().draw({ species: EXTRA[s.sp] ? "yukimo" : s.sp, stage: s.stage, eq: {} }, s.lv, size, s.stage);
  }
  // Où tu en es : l'île de l'arc en cours, sinon un examen prêt, sinon la première île entamée non finie.
  function here(L) {
    const arc = window.DAILY && window.DAILY.arcNow ? window.DAILY.arcNow().arc : null;
    return (arc && L.find(s => s.cid === arc.voie && !s.master)) || L.find(s => s.ready) || L.find(s => s.all && !s.master) || L[0];
  }

  // Position de chaque île sur la carte illustrée (img/isle-map.webp, 9:16) : du volcan (Python, en bas) au torii (Japonais, en haut).
  const POS = { py: [30, 89], sql: [71, 79], donnee: [27, 71], ia: [73, 62], agents: [26, 54], claude: [71, 45], outils: [21, 38], lake: [52, 31], js: [75, 24], nl: [29, 17], jp: [66, 8] };
  function artMap(L, H, heroImg, bg) {
    return `<div class="isl-art" style="background-image:url(img/${esc(bg)})">
      ${L.map(s => { const p = POS[s.cid] || [50, 50]; return `<button class="isp ${s.fog ? "fog" : ""} ${s.ready ? "ready" : ""} ${s.master ? "master" : ""} ${s === H ? "here" : ""} ${p[0] > 55 ? "rt" : ""}" data-isle="${s.cid}" style="left:${p[0]}%;top:${p[1]}%;--vc:${s.c.color || "#ffb066"}">
        <span class="isp-mon">${mon(s, 54)}</span>
        <span class="isp-tag"><b>${esc(s.c.kanji || "")}</b>${esc(short(s.c))}<i><i style="width:${s.pct}%"></i></i><small>${s.ready ? "🏆 Champion" : s.master ? "★ Conquise" : s.fog ? "Inexplorée" : `Niv. ${s.lv}`}</small></span>
        ${s === H && heroImg ? `<span class="isp-me"><img src="img/${esc(heroImg)}" alt="Toi"></span>` : ""}
      </button>`; }).join("")}
    </div>`;
  }
  function map() {
    const L = list(), H = here(L), heroImg = ((window.ART || {}).hero || [])[1], bg = (window.ART || {}).isleMap;
    if (bg) return artMap(L, H, heroImg, bg);
    return `<div class="isl-map">
      ${L.map((s, i) => `<button class="isl ${i % 2 ? "r" : "l"} ${s.fog ? "fog" : ""} ${s.ready ? "ready" : ""} ${s.master ? "master" : ""} ${s === H ? "here" : ""}" data-isle="${s.cid}" style="--vc:${s.c.color || "#ffb066"}">
        <span class="isl-land"><span class="isl-mon">${mon(s, 74)}</span></span>
        <span class="isl-tag"><b>${esc(s.c.kanji || "")}</b>${esc(short(s.c))}<em>${s.master ? "免許皆伝" : esc(s.g ? s.g.name : "")} · Niv. ${s.lv}</em>
          <i class="t-vbar"><i style="width:${s.pct}%"></i></i><small>${s.ready ? "🏆 Champion prêt" : s.master ? "Île conquise" : s.fog ? "Île inexplorée" : `${s.d}/${s.tot}`}${s.passed ? ` · ${"★".repeat(s.passed)}` : ""}</small></span>
        ${s === H && heroImg ? `<span class="isl-me"><img src="img/${esc(heroImg)}" alt="Toi"><small>Tu es ici</small></span>` : ""}
      </button>`).join("")}
    </div>`;
  }
  function wire(root) {
    (root || document).querySelectorAll("[data-isle]").forEach(b => b.onclick = () => { APP().track("isle:" + b.dataset.isle); open(b.dataset.isle); });
  }

  // Ce qu'il manque pour la forme suivante : même texte dans la fiche de l'île et après un combat.
  function nextText(s) {
    const gNeed = s.form === 0 ? 1 : s.form === 1 ? s.need2 : s.c.grades.length, gOk = s.passed >= gNeed, aOk = s.anchor.n >= s.anchor.need;
    return s.master ? "Légendaire : rien au-dessus." : `Pour ${s.form === 2 ? "la forme légendaire" : s.form === 1 ? "la forme finale" : "la 2e forme"} : ${gOk ? "✓ grade" : `grade ${esc((s.c.grades[gNeed - 1] || {}).name || "")}`} · ${aOk ? "✓ ancrage" : `ancrage ${s.anchor.n}/${s.anchor.need} notions (révisées 2 fois : révisions du jour ou combats sauvages)${gOk && s.c.grades[gNeed] ? `, ou le grade ${esc(s.c.grades[gNeed].name)}` : ""}`}.`;
  }
  function open(cid) {
    const s = state(cid), sp = SP(s.sp) || { n: "?", type: "", k: "" };
    const nextForm = nextText(s);
    APP().open(`<div class="isl-sheet" style="--vc:${s.c.color || "#ffb066"}">
      <p class="stype">${esc(s.c.kanji || "")} Île ${esc(short(s.c))}</p>
      <div class="isl-big">${mon(s, 170)}</div>
      <h3>${esc(sp.n)} <small>${esc(sp.k)} ${esc(sp.type)} · Niv. ${s.lv}</small></h3>
      <p class="fsub">${FORMS[s.form]}${s.master ? " · légendaire" : ""}. ${nextForm}</p>
      <div class="isl-forms">${[0, 1, 2].map(f => `<span class="${f <= s.form ? "on" : ""}">${f <= s.form ? mon({ ...s, form: f, stage: [0, 2, 5][f] }, 54) : "?"}<small>${FORMS[f]}</small></span>`).join("")}</div>
      <p class="fsub">${s.all} leçon${s.all > 1 ? "s" : ""} réussie${s.all > 1 ? "s" : ""} · ${s.wins} combat${s.wins > 1 ? "s" : ""} gagné${s.wins > 1 ? "s" : ""}</p>
      <p class="isl-champ">${champArt(cid, 46)}<span><b>${esc(champ(cid).n)}</b><small>${esc(champ(cid).t)} · ${s.master ? "battu à chaque grade" : `t'attend au grade ${esc(s.g ? s.g.name : "")}`}</small></span></p>
      <button class="btn big" id="ivoie">${s.ready ? `🏆 Défier ${esc(champ(cid).n)}` : s.all ? "📖 Continuer la voie · leçon suivante" : "📖 Commencer la voie · 1re leçon"}</button>
      ${(window.COURS_DATA || {})[cid] ? `<button class="btn ghost" id="icours">学 Le cours de l'île (exemples en direct)</button>` : ""}
      <button class="btn ghost" id="iwild">⚔ Combat de révision</button></div>`, "--accent");
    document.querySelector("#sheet-body #iwild").onclick = () => battle(cid);
    const ic = document.querySelector("#sheet-body #icours"); if (ic) ic.onclick = () => { APP().store.coursVoie = cid; APP().close(); APP().goTab && APP().goTab("cours"); };
    const IS = A().isle[cid]; if (IS.ev) { delete IS.ev; APP().save(); if (window.MOSHO && window.MOSHO.fx) window.MOSHO.fx("evolve", "Évolution !", `${sp.n} : ${FORMS[s.form].toLowerCase()}`); }
    document.querySelector("#sheet-body #ivoie").onclick = () => { AR().openVoie(cid, s.ready ? { exam: true } : null); const u = () => open(cid); u.isle = u; APP().up = u; };
  }

  // ---------- Combat sauvage ----------
  function pool(s) {
    const a = A(), done = a.done || {}, ok = l => l.quiz && !l.speak && l.options && l.options.length > 1;
    const learned = s.c.grades.flatMap(g => g.lessons.filter(l => done[l.id] && ok(l)).concat((a.exams || {})[g.key] ? (g.drill || []).filter(ok) : []));
    const due = l => a.rev && a.rev[l.id] && a.rev[l.id].due <= today();
    const g = s.g || s.c.grades[0];
    const base = learned.length >= 4 ? learned : learned.concat(g.lessons.filter(l => ok(l) && l.lv <= 2 && !learned.includes(l)));
    const W = s.c.lang ? wordQs(s, base) : [];
    if (learned.length >= 4) { const L = shuffle(learned); return L.filter(due).concat(shuffle(L.filter(l => !due(l)).concat(W))); }
    return shuffle(base.concat(W));
  }
  // v8.1 (João : « toujours les 3 ou 4 mêmes questions » en japonais) : en langue, chaque mot des leçons ouvertes
  // donne 2 questions de plus (sens, et dans l'autre direction), avec des pièges tirés des autres mots de la voie.
  function wordQs(s, lessons) {
    const key = w => w.w, all = new Map(), mine = new Map();
    const gr = s.g ? [s.g] : s.c.grades; // pièges du même grade : plus crédibles
    gr.forEach(g => g.lessons.forEach(l => (l.words || []).forEach(w => w && w.w && w.f && all.set(key(w), w))));
    lessons.forEach(l => (l.words || []).forEach(w => w && w.w && w.f && mine.set(key(w), w)));
    const pool = [...all.values()], rd = w => w.r ? `${w.w} (${w.r})` : w.w, out = [];
    const pick = (w, f) => { const seen = new Set([f(w)]), o = []; for (const x of shuffle(pool.slice())) { const v = f(x); if (!seen.has(v)) { seen.add(v); o.push(v); } if (o.length === 2) break; } return o; };
    for (const w of mine.values()) {
      const d1 = pick(w, x => x.f), d2 = pick(w, rd);
      if (d1.length === 2) { const o = shuffle([w.f, ...d1]); out.push({ id: "w1:" + w.w, quiz: true, ex: w.w, exr: w.r || "", q: "Que veut dire ce mot ?", options: o, answer: o.indexOf(w.f), explain: `${rd(w)} = ${w.f}.`, word: true }); }
      if (d2.length === 2) { const o = shuffle([rd(w), ...d2]); out.push({ id: "w2:" + w.w, quiz: true, q: `Comment dit-on « ${w.f} » ?`, options: o, answer: o.indexOf(rd(w)), explain: `${w.f} = ${rd(w)}.`, word: true }); }
    }
    return shuffle(out);
  }
  // v70 : bestiaire sauvage de l'Archipel (11 monstres originaux, 3 niveaux). Image : ART.wild[id], sinon dessin SVG de secours (k).
  // tier 1 commun (3 coups), 2 rare (4 coups), 3 élite (5 coups). Plus fort = plus de ryō.
  const WILD = [
    { id: "doublonnet", tier: 1, n: "Doublonnet", c: "#6b9bff", k: "twins", t: "Une gelée qui se coupe en deux dès qu'on la regarde." },
    { id: "nullard", tier: 1, n: "Nullard", c: "#9a978f", k: "ghost", t: "Un fantôme avec un trou à la place du ventre." },
    { id: "coquillard", tier: 1, n: "Coquillard", c: "#ffd166", k: "bug", t: "Un scarabée dont les taches ne sont jamais au bon endroit." },
    { id: "formatox", tier: 1, n: "Formatox", c: "#7ed957", k: "slime", t: "Un caméléon qui change de format à chaque ligne." },
    { id: "orphelune", tier: 2, n: "Orphelune", c: "#c0a0ff", k: "bat", t: "Une phalène perdue qui cherche sa clé parente." },
    { id: "encodrak", tier: 2, n: "Encodrak", c: "#4fd1d9", k: "bug", t: "Un lézard en pixels brouillés, accents illisibles." },
    { id: "fuitarde", tier: 2, n: "Fuitarde", c: "#ff7aa8", k: "jelly", t: "Une méduse qui laisse fuir des données personnelles." },
    { id: "derivore", tier: 2, n: "Dérivore", c: "#9ad1ff", k: "kraken", t: "Une anguille qui dérive en silence, mois après mois." },
    { id: "hallucinox", tier: 3, n: "Hallucinox", c: "#b58cff", k: "cloud", t: "Un renard mirage : sûr de lui, et faux." },
    { id: "silotaure", tier: 3, n: "Silotaure", c: "#ff9a52", k: "golem", t: "Un taureau cuirassé de silos qui ne se parlent pas." },
    { id: "mainframor", tier: 3, n: "Mainframor", c: "#ffd166", k: "mainframe", t: "Une vieille machine kraken. Elle était là avant toi." }
  ];
  const TIER = { 1: { n: "Commun", hit: 34, ryo: 15 }, 2: { n: "Rare", hit: 25, ryo: 20 }, 3: { n: "Élite", hit: 20, ryo: 30 } };
  // Le niveau de l'adversaire suit la forme de ton compagnon et la taille du paquet de questions (assez de questions pour le battre).
  function wildFor(s, n) {
    const max = Math.min(1 + (s.form || 0) + (s.lv >= 8 ? 1 : 0), n >= 7 ? 3 : n >= 5 ? 2 : 1, 3);
    const r = Math.random(), t = max === 1 ? 1 : max === 2 ? (r < .6 ? 1 : 2) : (r < .4 ? 1 : r < .8 ? 2 : 3);
    const L = WILD.filter(w => w.tier === t); return L[Math.floor(Math.random() * L.length)];
  }
  function wildArt(w, size) {
    const W = ((window.ART || {}).wild || {})[w.id];
    if (W) return `<img class="isl-img wild" src="img/${esc(W)}" alt="${esc(w.n)}" style="width:${size}px;height:${size}px">`;
    return AR() ? AR().foeSvg({ n: w.n, s: "", c: w.c, k: w.k }, size) : "";
  }
  // v9.1 (João : « un pop-up avec la réponse, puis OK, puis la question suivante ») : le retour d'un coup s'ouvre en pop-up
  // au-dessus du combat (dans #sheet, hors du panneau qui défile) : juste ou la bonne réponse, l'explication, le résultat du code,
  // « Revoir la notion » après une erreur, et UN bouton OK qui passe à la suite. Aucune avance minutée. Partagé avec daily.js.
  const RMQ = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  function pop(o) {
    const sh = document.getElementById("sheet"); if (!sh) return;
    sh.querySelectorAll(":scope > .pk-pop").forEach(n => n.remove());
    const ans = o.answer == null ? "" : String(o.answer), code = o.code || /\n/.test(ans);
    const el = document.createElement("div");
    el.className = "pk-pop " + (o.good ? "good" : "bad"); el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-labelledby", "pkpop-h");
    el.innerHTML = `<div class="pk-pop-c">
      <p class="pk-pop-h" id="pkpop-h">${o.good ? "✓ Juste !" : "✗ Pas cette fois"}${o.sub ? `<small>${esc(o.sub)}</small>` : ""}</p>
      ${ans ? `<p class="pk-pop-l">${o.good ? "Ta réponse" : "La bonne réponse était"}</p>${code ? `<pre class="codeblk pk-pop-a">${esc(ans)}</pre>` : `<p class="pk-pop-a">${esc(ans)}</p>`}` : ""}
      ${o.title ? `<p class="pk-pop-t">${esc(o.title)}${/[.!?…]$/.test(o.title) ? "" : "."}</p>` : ""}
      ${o.explain ? `<p class="pk-pop-x">${esc(o.explain)}</p>` : ""}
      ${o.want ? `<p class="pk-pop-l">Résultat du code</p><pre class="codeblk want">${esc(o.want)}</pre>` : ""}
      ${o.gain ? `<p class="pk-pop-g">${esc(o.gain)}</p>` : ""}${o.review || ""}
      <button class="btn big pk-pop-ok" id="${esc(o.id || "pkok")}">${esc(o.label || "OK")}</button></div>`;
    sh.appendChild(el);
    const b = el.querySelector(".pk-pop-ok");
    b.onclick = () => { el.remove(); if (o.ok) o.ok(); };
    try { b.focus({ preventScroll: true }); } catch (e) {}
    return el;
  }
  // Petit temps pour voir le coup porter (pas d'avance : la suite attend toujours OK). Rien en « réduire les animations ».
  const popSoon = o => setTimeout(() => pop(o), RMQ() ? 0 : 420);
  const topOfSheet = () => { const p = document.querySelector("#sheet .sheet-panel"); if (p) p.scrollTop = 0; };

  // opt.lessons (v8.1) = combat du bloc : les leçons du niveau qu'on vient de finir (+ leurs mots en langue), puis opt.next.
  function battle(cid, opt) {
    opt = opt || {};
    const s = state(cid), a = A(), B = AR() && AR().beasts ? AR().beasts() : [];
    const blk = opt.lessons ? opt.lessons.filter(l => l.quiz && !l.speak && l.options && l.options.length > 1) : null;
    const P = blk ? shuffle(blk).concat(s.c.lang ? wordQs(s, opt.lessons).slice(0, 6) : []) : pool(s);
    if (!P.length) return;
    const foe = blk ? WILD.filter(w => w.tier === 1)[Math.floor(Math.random() * 4)] : wildFor(s, P.length), TI = TIER[foe.tier];
    const sp = SP(s.sp) || { n: "Compagnon" };
    const flv = Math.max(1, s.lv + Math.floor(Math.random() * 3) - 1);
    let me = 100, fh = 100, i = 0; const log = [];
    APP().track("isle:fight:" + cid);
    const hpc = h => h > 50 ? "" : h > 20 ? "mid" : "low";
    const show = () => {
      if (fh <= 0 || me <= 0 || i >= P.length) return end();
      // v7.9 (João : « le titre donne la réponse ») : en langue, on montre la phrase et l'audio, jamais le titre (la traduction) avant la réponse.
      const l = P[i], order = shuffle(l.options.map((_, j) => j)), LGQ = cid === "nl" || cid === "jp";
      APP().open(`<div class="pk">
        <div class="pk-field">
          <div class="pk-box foe"><b>${esc(foe.n)}</b><span>${TI.n} · Niv. ${flv + (foe.tier - 1) * 2}</span><i class="pk-hp ${hpc(fh)}"><i style="width:${fh}%"></i></i></div>
          <div class="pk-foe" id="pkf">${wildArt(foe, 96)}</div>
          <div class="pk-me" id="pkm">${mon(s, 110, true)}</div>
          <div class="pk-box me"><b>${esc(sp.n)}</b><span>Niv. ${s.lv}</span><i class="pk-hp ${hpc(me)}"><i style="width:${me}%"></i></i><small>${me} / 100</small></div>
        </div>
        <div class="pk-q"><p class="stype">${i === 0 ? `${blk ? "Combat du bloc · " : ""}Un ${esc(foe.n)} sauvage apparaît ! ${foe.tier > 1 ? `(${TI.n.toLowerCase()})` : ""}` : `${blk ? "Combat du bloc · " : ""}Tour ${i + 1}`} · Que fait ${esc(sp.n)} ?</p>${window.RECALL ? window.RECALL.ctx(l, cid) : ""}
          ${l.title && !LGQ ? `<h4>${esc(l.title)}</h4>` : ""}${LGQ && l.ex ? `<p class="word lx">${esc(l.ex)}</p>${l.exr ? `<p class="fsub" style="text-align:center">${esc(l.exr)}</p>` : ""}<button class="say big" id="pksay">🔊 Écouter</button>` : ""}${window.QCODE ? window.QCODE(l) : ""}
          ${l.want ? `<p class="fsub">Résultat attendu</p><pre class="codeblk want">${esc(l.want)}</pre>` : ""}
          <p class="task">${esc(l.q)}</p></div>
        <div class="pk-moves ${l.want || order.some(j => String(l.options[j]).length > 26) ? "long" : ""}">${order.map(j => `<button class="opt" data-o="${j}">${esc(l.options[j])}</button>`).join("")}</div>
        <div id="pkfb"></div></div>`, "--accent");
      topOfSheet();
      const sy = document.querySelector("#sheet-body #pksay"); if (sy) { sy.onclick = () => window.LANG && window.LANG.say(cid, l.ex); setTimeout(() => sy.onclick(), 300); }
      document.querySelectorAll("#sheet-body [data-o]").forEach(b => b.onclick = () => {
        const good = +b.dataset.o === l.answer; log.push({ l, ok: good }); i++;
        document.querySelectorAll("#sheet-body [data-o]").forEach(x => { x.disabled = true; if (+x.dataset.o === l.answer) x.classList.add("ok"); else if (x === b) x.classList.add("ko"); });
        if (good) fh = Math.max(0, fh - TI.hit); else me = Math.max(0, me - 34);
        if (!good) { a.rev = a.rev || {}; if (a.done && a.done[l.id]) a.rev[l.id] = { due: today(), step: 0 }; }
        else if (a.rev && a.rev[l.id] && a.rev[l.id].due <= today()) {
          const st = (a.rev[l.id].step || 0) + 1, STEPS = [1, 3, 7];
          if (st >= STEPS.length) delete a.rev[l.id]; else { const [y, m, dd] = today().split("-").map(Number), x = new Date(y, m - 1, dd + STEPS[st]); a.rev[l.id] = { due: `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`, step: st }; }
          l._rev = true;
        }
        const t = document.querySelector(good ? "#sheet-body #pkf" : "#sheet-body #pkm");
        if (t) { t.classList.add("hit"); t.insertAdjacentHTML("beforeend", `<span class="hitfx">${good ? "バキッ！" : "ドカッ！"}</span>`); }
        document.querySelector(`#sheet-body .pk-box.${good ? "foe" : "me"} .pk-hp`).className = `pk-hp ${hpc(good ? fh : me)}`;
        document.querySelector(`#sheet-body .pk-box.${good ? "foe" : "me"} .pk-hp i`).style.width = (good ? fh : me) + "%";
        vib(good ? [15, 30, 15] : 40);
        popSoon({ good, id: "pknext", answer: l.options[l.answer], code: !!l.want, want: l.want, title: LGQ ? l.title : "", explain: l.explain,
          sub: good ? `${sp.n} attaque ! C'est super efficace.${l._rev ? " Révision comptée : cette notion s'ancre." : ""}` : `${foe.n} riposte. Cette notion revient dans tes révisions.`,
          review: !good && window.RECALL ? window.RECALL.review(l, cid) : "", ok: show });
      });
    };
    const end = () => {
      const win = fh <= 0 || (me > 0 && fh < me);
      a.isle = a.isle || {}; const I = a.isle[cid] = a.isle[cid] || { w: 0 };
      const paid = I.pd === today() ? I.pn || 0 : 0;
      if (win) { I.w = (I.w || 0) + 1; if (paid < 3) { a.ryo = (a.ryo || 0) + TI.ryo; I.pd = today(); I.pn = paid + 1; } }
      APP().track("isle:" + (win ? "win" : "lose") + ":" + cid); APP().save();
      const s2 = state(cid), lvUp = s2.lv > s.lv;
      if (win && M()) M().fx(lvUp ? "levelup" : "win", lvUp ? `${sp.n} passe niveau ${s2.lv} !` : "Victoire !", foe.n);
      APP().open(`<div class="result ${win ? "win" : ""}"><div class="isl-big">${mon(s2, 130)}</div>
        <h3>${win ? `${esc(foe.n)} est K.O. !` : `${esc(sp.n)} est K.O.…`}</h3>
        <p>${log.filter(x => x.ok).length}/${log.length} bonnes réponses. ${win ? (paid < 3 ? `+${TI.ryo} ryō. ` : "") + (lvUp ? `${esc(sp.n)} passe niveau ${s2.lv} !` : "") : "Les notions ratées reviennent dans tes révisions du jour."}</p>
        <p class="fsub">${nextText(s2)}</p></div>
        ${opt.next ? `<button class="btn big" id="pknextl">📖 ${esc(opt.nextLabel || "Leçon suivante")}</button><button class="btn ghost" id="pkagain">⚔ Refaire le combat du bloc</button>`
          : `<button class="btn" id="pkagain">⚔ Encore un combat</button>`}<button class="btn ghost" data-close>Retour à l'archipel</button>`, "--accent");
      document.querySelector("#sheet-body #pkagain").onclick = () => battle(cid, opt);
      const nl = document.querySelector("#sheet-body #pknextl"); if (nl) nl.onclick = opt.next;
    };
    show();
  }

  // v7.7 : îles prêtes pour le combat rapide (au moins une question apprise).
  function ready() { const a = A(), done = a.done || {}, t = today(); return ORDER.filter(cid => (window.CURSUS || {})[cid]).map(cid => { const c = window.CURSUS[cid];
    const L = c.grades.flatMap(g => g.lessons.filter(l => done[l.id] && l.quiz && !l.speak)), due = L.filter(l => a.rev && a.rev[l.id] && a.rev[l.id].due <= t).length;
    return { cid, k: c.kanji || "", n: c.name.replace(/^Voie (du |de l'|des |de la |de )/, ""), n2: L.length, due }; }).filter(x => x.n2 > 0).sort((x, y) => y.due - x.due); }
  window.ISLES = { pop, ready, map, wire, open, battle, state, PAIR, CHAMPS, champ, champArt, champHead, WILD, TIER };
})();
