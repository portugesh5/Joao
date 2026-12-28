// Arène : ton combattant progresse grâce au Dojo du code, puis affronte les monstres de la data et de l'IA.
(() => {
  const L = window.LESSONS;
  // Voies du code (data/cursus-*.js) : chaque grade devient un parcours caché, verrouillé par l'examen du grade précédent.
  const CU = window.CURSUS || {};
  Object.entries(CU).forEach(([cid, c]) => c.grades.forEach((g, gi) => {
    L[g.key] = { name: `${c.name} · ${g.name}`, stat: c.stat, kanji: g.kanji, color: g.color, runner: g.runner, intro: g.intro,
      cursus: cid, lang: c.lang, grade: g.n, needExam: gi ? c.grades[gi - 1].key : null, lessons: g.lessons };
  }));
  const SQLJS = "https://cdn.jsdelivr.net/npm/sql.js@1.13.0/dist/";
  const PYO = "https://cdn.jsdelivr.net/pyodide/v0.29.5/full/";
  const esc = s => String(s ?? "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));

  const A = () => {
    const s = window.APP.store;
    s.arena = s.arena || { xp: { data: 0, build: 0, ia: 0 }, done: {}, tokens: 1, wins: 0, losses: 0, lastFree: "" };
    const a = s.arena;
    a.skills = a.skills || []; a.name = a.name || "Mosho";
    a.rev = a.rev || {};
    if (!a.revSeeded) { Object.keys(a.done || {}).forEach((id, n) => { if (!a.rev[id]) a.rev[id] = { due: addDays(window.APP.today, 1 + (n % 3)), step: 0 }; }); a.revSeeded = true; }
    if (a.stage == null) a.stage = 0;
    if (a.ryo == null) a.ryo = 30;
    // v3 : une seule monnaie. Les jetons sont convertis une fois en ryō (5 ryō le jeton), rien n'est perdu.
    if (!a.oneCur) { a.ryo += (a.tokens || 0) * 5; a.tokensConverted = a.tokens || 0; a.tokens = 0; a.oneCur = 1; }
    if (a.food == null) a.food = 3;
    a.care = a.care || { f: 80, p: 80, b: 80, t: Date.now() };
    a.tr = a.tr || { atk: 0, spd: 0, wis: 0, day: "", n: 0 };
    a.items = a.items || [];
    if (window.MOSHO) window.MOSHO.init(a);
    return a;
  };
  const save = () => window.APP.save();
  const pad2 = n => String(n).padStart(2, "0");
  function addDays(day, n) { const [y, m, d] = day.split("-").map(Number); const x = new Date(y, m - 1, d + n); return `${x.getFullYear()}-${pad2(x.getMonth() + 1)}-${pad2(x.getDate())}`; }
  const REV_STEPS = [1, 3, 7];
  function findLesson(id) { for (const [k, t] of Object.entries(L)) { const i = t.lessons.findIndex(l => l.id === id); if (i >= 0) return { k, i }; } return null; }
  // v8.2 (revue du 2026-12-13 : 145 révisions de voie en retard, jamais ouvertes) : lissage. Une fois par jour, le retard est étalé
  // à 10 par jour, la voie dont l'examen a été raté en premier, puis les plus anciennes. Rien n'est perdu, tout revient.
  function spread(a) {
    const today = window.APP.today; if (a.revSpread === today) return; a.revSpread = today;
    const fail = Object.keys(a.examFail || {}).filter(k => !(a.exams || {})[k]);
    const late = Object.entries(a.rev || {}).filter(([id, r]) => { const f = r.due <= today && findLesson(id); return f && L[f.k].cursus && !L[f.k].lang; })
      .map(([id, r]) => ({ id, r, p: fail.includes(findLesson(id).k) ? 0 : 1 })).sort((x, y) => x.p - y.p || (x.r.due < y.r.due ? -1 : 1));
    late.forEach((x, i) => { if (i >= 10) x.r.due = addDays(today, Math.floor(i / 10)); });
    if (late.length > 10) save();
  }
  function dueList(a) { spread(a); const today = window.APP.today; return Object.entries(a.rev || {}).filter(([id, r]) => { const f = r.due <= today && findLesson(id); return f && L[f.k].cursus && !L[f.k].lang; }).map(([id]) => id).sort((x, y) => examFirst(y) - examFirst(x)).slice(0, 10); }
  // v6.1 : les révisions de la voie dont l'examen approche passent en premier (consolider avant l'examen).
  function examFirst(id) { const k = (findLesson(id) || {}).k, ex = window.KEIKO && window.KEIKO.examReady && window.KEIKO.examReady(); return ex && ex.g && k === ex.g.key ? 1 : 0; }

  // ---------- Progression ----------
  const total = a => a.xp.data + a.xp.build + a.xp.ia;
  const level = a => Math.floor(Math.sqrt(total(a) / 15)) + 1;
  const nextLevelXp = lv => 15 * lv * lv;
  const BELTS = [["#f3f1ee", "Ceinture blanche"], ["#ffd166", "Ceinture jaune"], ["#ff9a52", "Ceinture orange"], ["#4cd48a", "Ceinture verte"], ["#6b9bff", "Ceinture bleue"], ["#9b6b43", "Ceinture marron"], ["#111", "Ceinture noire"]];
  const belt = lv => BELTS[Math.min(BELTS.length - 1, Math.floor((lv - 1) / 2))];
  const stats = a => {
    const lv = level(a);
    const m = mood(a), eb = window.MOSHO ? window.MOSHO.bonus(a) : { atk: 0, hp: 0, spd: 0, wis: 0 };
    return { lv, mood: m,
      hp: Math.round((60 + lv * 10 + a.stage * 15 + (has(a, "vitalite") ? 25 : 0) + eb.hp) * m * (1 + (P(a).hp || 0))),
      atk: (6 + Math.sqrt(a.xp.data) * .9 + a.tr.atk * .4) * (has(a, "poing") ? 1.2 : 1) * (1 + eb.atk + (P(a).atk || 0)) * m * (1 + a.stage * .08),
      spd: 3 + Math.sqrt(a.xp.build) * .5 + a.tr.spd * .4 + eb.spd + (P(a).spd || 0), wis: 2 + Math.sqrt(a.xp.ia) * .5 + a.tr.wis * .4 + eb.wis + (P(a).wis || 0) };
  };

  // ---------- Soins (façon élevage) : faim, propreté, bonheur ----------
  function careNow(a) {
    const c = a.care, h = Math.max(0, (Date.now() - c.t) / 36e5);
    c.f = Math.max(0, c.f - 2 * h); c.p = Math.max(0, c.p - 1.2 * h); c.b = Math.max(0, c.b - 1.5 * h); c.t = Date.now();
    return c;
  }
  const P = a => window.MOSHO ? window.MOSHO.passive(a) : {};
  const mood = a => { if (P(a).mood) return 1.04; const c = a.care, v = (c.f + c.p + c.b) / 300; return v < .35 ? .9 : v > .75 ? 1.04 : 1; };
  const SHOP = {
    onigiri: { n: "Onigiri", k: "飯", d: "Nourrit ton Mosho (+35 faim)", price: 5 },
    // Les équipements sont dans la garde-robe (mosho.js)
  };
  const TRAIN_PRICE = 25, TRAIN_MAX = 3, FIGHT_PRICE = 15, BOSS_PRICE = 40, HINT_PRICE = 20, RETRY_PRICE = 150;
  const EVOLVE_AT = [3, 5, 8, 11, 15, 20];
  const BOSSES = [
    { n: "Gardien du Schéma", s: "DDL", c: "#6b9bff", k: "knight", t: "Il refuse toute donnée mal typée." },
    { n: "Hydre des Doublons", s: "×∞", c: "#b58cff", k: "hydra", t: "Coupe une tête, deux doublons repoussent." },
    { n: "Golem Legacy", s: "COBOL", c: "#ffd166", k: "mainframe", t: "40 ans de code que personne n'ose toucher." },
    { n: "Dragon du Code Spaghetti", s: "{{{", c: "#ff6b6b", k: "dragon", t: "Personne ne sait où il commence." },
    { n: "Shogun du Big Data", s: "PB", c: "#9b1d2a", k: "shogun", t: "Il règne sur des pétaoctets de données non documentées." },
    { n: "Titan de l'IA Rebelle", s: "AI", c: "#7fd1ff", k: "titan", t: "Le boss ultime : une IA sans garde-fous. Toi seul peux la recadrer." }
  ];
  // v3 : les dernières évolutions se gagnent sur preuve. Sage = 1 grade obtenu, Légendaire = 3 grades.
  const GRADES_FOR = { 5: 1, 6: 3 };
  const gradesHave = a => Object.keys(a.exams || {}).length;
  const gradesNeed = a => GRADES_FOR[a.stage + 1] || 0;
  const gradeGate = a => gradesHave(a) < gradesNeed(a);
  function bossFoe(a) {
    const b = BOSSES[a.stage], lv = EVOLVE_AT[a.stage];
    return { ...b, boss: true, lv, hp: Math.round((50 + lv * 12) * 1.1), atk: (4 + lv * 1.5) * 1.1, spd: 3 + lv * .5, wis: 2 + lv * .4 };
  }

  // ---------- Ancien dessin du Mosho (boule de ki), remplacé par MOSHO.draw (héros et bêtes de ki) ----------
  const STAGES = ["Apprenti", "Disciple", "Combattant", "Guerrier", "Maître", "Sage", "Légendaire"];
  const stage = lv => lv >= 11 ? 4 : lv >= 8 ? 3 : lv >= 5 ? 2 : lv >= 3 ? 1 : 0;
  function avatar(lv, size = 150, stOverride) {
    const st = stOverride ?? stage(lv), [bc] = belt(lv);
    const k = [0.72, 0.82, 0.92, 1, 1.06][st];
    const body = "#ff9a4d", belly = "#ffd3a8", line = "#7a3d12";
    const arm = (side) => {
      const x = side < 0 ? 40 : 120, f = side;
      if (st === 1) return `<ellipse cx="${x - 4 * f}" cy="120" rx="10" ry="8" fill="${body}" stroke="${line}" stroke-width="2.5" transform="rotate(${-25 * f} ${x - 4 * f} 120)"/>`;
      if (st === 2) return `<path d="M${x} 104 q${16 * f} -2 ${20 * f} 14 q2 14 -10 16" fill="${body}" stroke="${line}" stroke-width="2.5"/><circle cx="${x + 12 * f}" cy="134" r="9" fill="${body}" stroke="${line}" stroke-width="2.5"/>`;
      if (st >= 3) return `<path d="M${x} 98 q${26 * f} -10 ${30 * f} 10 q4 18 -12 26" fill="${body}" stroke="${line}" stroke-width="3"/><path d="M${x + 14 * f} 104 q${8 * f} 4 ${6 * f} 12" stroke="${line}" stroke-width="2" fill="none"/>
        <rect x="${x + (f > 0 ? 8 : -24)}" y="128" width="16" height="7" rx="2" fill="#2f6fe0"/><circle cx="${x + 16 * f}" cy="142" r="12" fill="${body}" stroke="${line}" stroke-width="3"/>`;
      return "";
    };
    const aura = st >= 3 ? `<ellipse cx="80" cy="104" rx="${70 + st * 4}" ry="${86 + st * 4}" fill="url(#aura)" class="aura"/>` : "";
    const flame = `<path d="M80 ${44 - st * 2} q-10 -14 2 -28 q2 12 10 16 q-2 -10 6 -16 q8 18 -6 28 z" fill="${st >= 3 ? "#ffcf3c" : "#ffb347"}" stroke="${line}" stroke-width="2.5"/>`;
    const abs = st >= 2 ? `<path d="M72 112 h16 M72 122 h16 M80 106 v24" stroke="${line}" stroke-width="2" opacity=".45"/>` : "";
    const beltEl = st >= 2 ? `<rect x="46" y="136" width="68" height="9" rx="4" fill="${bc}" stroke="#555" stroke-width="1.5"/><path d="M74 145 l-5 12 M86 145 l5 12" stroke="${bc}" stroke-width="6" stroke-linecap="round"/>` : "";
    const band = st >= 3 ? `<path d="M46 72 Q80 62 114 72 L114 80 Q80 70 46 80Z" fill="#e5484d"/><path d="M114 75 l14 -6 l-4 10 l10 2" stroke="#e5484d" stroke-width="5" fill="none" stroke-linecap="round"/>` : "";
    const brows = st >= 3 ? `<path d="M62 80 l12 4 M98 80 l-12 4" stroke="${line}" stroke-width="3.5" stroke-linecap="round"/>` : "";
    const sword = st >= 4 ? `<rect x="132" y="60" width="6" height="80" rx="3" fill="#c9a26b" stroke="${line}" stroke-width="1.5" transform="rotate(20 135 100)"/>` : "";
    const mouth = st >= 2 ? `<path d="M72 98 q8 6 16 0" stroke="${line}" stroke-width="3" fill="none" stroke-linecap="round"/>` : `<ellipse cx="80" cy="98" rx="4" ry="3" fill="${line}"/>`;
    return `<svg viewBox="0 0 160 190" width="${size}" height="${size * 190 / 160}" aria-label="${STAGES[st]}">
      <defs><radialGradient id="aura"><stop offset="55%" stop-color="#ffb347" stop-opacity="0"/><stop offset="85%" stop-color="#ffb347" stop-opacity=".45"/><stop offset="100%" stop-color="#ff7a2f" stop-opacity="0"/></radialGradient></defs>
      ${aura}
      <ellipse cx="80" cy="180" rx="${44 * k}" ry="6" fill="#000" opacity=".35"/>
      <g transform="translate(80 178) scale(${k}) translate(-80 -178)">
        ${sword}
        <ellipse cx="64" cy="170" rx="13" ry="8" fill="${body}" stroke="${line}" stroke-width="2.5"/><ellipse cx="96" cy="170" rx="13" ry="8" fill="${body}" stroke="${line}" stroke-width="2.5"/>
        <path d="M80 44 C122 44 132 96 128 132 C124 162 104 170 80 170 C56 170 36 162 32 132 C28 96 38 44 80 44Z" fill="${body}" stroke="${line}" stroke-width="3"/>
        <ellipse cx="80" cy="128" rx="30" ry="${st >= 2 ? 30 : 26}" fill="${belly}"/>
        ${arm(-1)}${arm(1)}
        ${abs}${beltEl}${flame}${band}${brows}
        <circle cx="66" cy="88" r="6" fill="#1b1b1f"/><circle cx="94" cy="88" r="6" fill="#1b1b1f"/>
        <circle cx="68" cy="86" r="2" fill="#fff"/><circle cx="96" cy="86" r="2" fill="#fff"/>
        <ellipse cx="56" cy="99" rx="6" ry="3.5" fill="#ff6b6b" opacity=".45"/><ellipse cx="104" cy="99" rx="6" ry="3.5" fill="#ff6b6b" opacity=".45"/>
        ${mouth}
      </g>
    </svg>`;
  }

  // ---------- Compétences (une à choisir parmi deux à chaque niveau) ----------
  const SKILLS = {
    poing: { n: "Poing de requête", k: "拳", d: "+20 % de dégâts" },
    bouclier: { n: "Bouclier try/catch", k: "盾", d: "Bloque 25 % des dégâts reçus" },
    esquive: { n: "Esquive async", k: "避", d: "+12 % d'esquive" },
    ki: { n: "Ki du prompt", k: "気", d: "+12 % de coups critiques" },
    regen: { n: "Cache régénérant", k: "癒", d: "Récupère 3 PV à chaque tour" },
    combo: { n: "Double jointure", k: "連", d: "+15 % d'enchaînements" },
    irimi: { n: "Irimi", k: "入", d: "Frappe toujours en premier" },
    vitalite: { n: "Index de vitalité", k: "命", d: "+25 PV max" },
    contre: { n: "Kote gaeshi", k: "返", d: "20 % de chances de contrer" },
    fureur: { n: "Mode debug", k: "怒", d: "+30 % de dégâts sous 30 % de PV" }
  };
  const has = (a, id) => (a.skills || []).includes(id);
  const pendingChoices = a => Math.max(0, level(a) - 1 - (a.skills || []).length);
  function offer(a) {
    const free = Object.keys(SKILLS).filter(id => !has(a, id));
    if (free.length <= 2) return free;
    const n = (a.skills || []).length;
    const i1 = (n * 7 + 3) % free.length, i2 = (n * 7 + 3 + 1 + (n % (free.length - 1))) % free.length;
    return [free[i1], free[i2 === i1 ? (i1 + 1) % free.length : i2]];
  }

  // ---------- Bestiaire ----------
  const BEASTS = [
    { n: "Fantôme NULL", w: "nullard", s: "NULL", c: "#9a978f", k: "ghost", t: "Il hante les colonnes vides." },
    { n: "Jumeau Doublon", w: "doublonnet", s: "×2", c: "#6b9bff", k: "twins", t: "Il existe deux fois. Au moins." },
    { n: "Prompt Flou", w: "orphelune", s: "?!", c: "#b58cff", k: "cloud", t: "Personne ne sait ce qu'il veut." },
    { n: "Bug 404", w: "coquillard", s: "404", c: "#4fd1d9", k: "bug", t: "Introuvable, mais il frappe." },
    { n: "Golem Cartésien", w: "silotaure", s: "⨯", c: "#ff9a52", k: "golem", t: "Une jointure oubliée, un million de lignes." },
    { n: "Fuite Mémoire", w: "fuitarde", s: "RAM", c: "#7ed957", k: "slime", t: "Il grossit tant qu'on ne le libère pas." },
    { n: "Hallucination", w: "hallucinox", s: "≈", c: "#ff7aa8", k: "jelly", t: "Sûre d'elle, et fausse." },
    { n: "Chauve-Spam", w: "orphelune", s: "@", c: "#c0a0ff", k: "bat", t: "Il arrive par milliers dans ta boîte." },
    { n: "Sablier Timeout", w: "derivore", s: "30s", c: "#ffd166", k: "hourglass", t: "Il te fait attendre, puis il frappe." },
    { n: "Kraken Regex", w: "encodrak", s: ".*", c: "#ff6b6b", k: "kraken", t: "Personne ne comprend ses tentacules." },
    { n: "Verrou Deadlock", w: "formatox", s: "🔒", c: "#9ad1ff", k: "lock", t: "Il attend l'autre, qui l'attend." },
    { n: "Legacy Mainframe", w: "mainframor", s: "COBOL", c: "#ffd166", k: "mainframe", t: "Mini-boss. Il était là avant toi." }
  ];
  const RANKS = ["10e kyu", "9e kyu", "8e kyu", "7e kyu", "6e kyu", "5e kyu", "4e kyu", "3e kyu", "2e kyu", "1er kyu", "1er dan", "2e dan", "3e dan", "4e dan", "5e dan"];
  const rankIdx = a => Math.min(RANKS.length - 1, Math.floor((a.rp || 0) / 100));
  // Adversaire calé sur la VRAIE force de ton Mosho (stats, compétences, entraînement, objets, humeur) :
  // v3 (2026-12-09, validé par João) : on vise ~64 % de victoires au début, ~52 % aux rangs élevés.
  // Avant, la référence ignorait l'entraînement et l'humeur : 28 victoires pour 3 défaites, trop facile.
  const targetWin = a => Math.max(.5, .6 - rankIdx(a) * .01); // avant le bonus du cas de mission (+25 % d'attaque si juste) : ~62 % au total
  const foeCache = {};
  function foe(a) {
    const n = (a.wins || 0) + (a.losses || 0);
    const b = BEASTS[n % BEASTS.length];
    const ref = a;
    const me = stats(ref), r = rankIdx(a);
    const key = [n, a.rp || 0, total(a), a.skills.join(","), a.stage, a.tr.atk, a.tr.spd, a.tr.wis, Object.values(a.eq || {}).join(","), a.species, me.mood].join("|");
    const make = d => ({ ...b, lv: Math.max(1, me.lv + r - 2), hp: Math.round(me.hp * d), atk: me.atk * d, spd: me.spd * Math.min(d, 1.3), wis: me.wis * Math.min(d, 1.3) * .9 });
    if (!foeCache[key]) {
      const goal = targetWin(a) - (b.k === "mainframe" ? .1 : 0);
      let lo = .4, hi = 4;
      for (let it = 0; it < 9; it++) {
        const mid = (lo + hi) / 2, f = make(mid);
        let w = 0; for (let k = 0; k < 160; k++) if (simulate(ref, me, f).win) w++;
        if (w / 160 > goal) lo = mid; else hi = mid;
      }
      foeCache[key] = (lo + hi) / 2;
    }
    return make(foeCache[key]);
  }

  function foeSvg(f, size = 120) {
    // v5.2 : illustration dessinée du boss d'arc (data/art.js) si elle existe.
    const AF = (window.ART || {}).foe || {}, arc = (window.ARCS || []).find(x => x.foe && f && x.foe.n === f.n);
    if (arc && AF[arc.id]) return `<img class="art-foe" src="img/${esc(AF[arc.id])}" alt="${esc(f.n)}" width="${size}" height="${size}" style="width:${size}px;height:${size}px;border-radius:50%;object-fit:cover;display:block" decoding="async">`;
    // v7.4 : les adversaires classiques prennent l'illustration du monstre sauvage associé (champ w, ART.wild).
    const AW = (window.ART || {}).wild || {};
    if (f && f.w && AW[f.w]) return `<img class="art-foe wild" src="img/${esc(AW[f.w])}" alt="${esc(f.n)}" width="${size}" height="${size}" style="width:${size}px;height:${size}px;object-fit:contain;display:block" decoding="async">`;
    // Rendu moderne : dégradé de volume, contour teinté, regard en amande lumineux
    const u = Math.random().toString(36).slice(2, 7), ink = "#14101c";
    const mix = (hex, t) => { const n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255, m = v => Math.round(t > 0 ? v + (255 - v) * t : v * (1 + t)); return `rgb(${m(r)},${m(g)},${m(b)})`; };
    const c = `url(#fg${u})`, dark = mix(f.c, -.55), L = `stroke="${dark}" stroke-width="2.2" stroke-linejoin="round"`;
    const eyes = (x1, x2, y, r = 6, angry = true) => [[x1, 1], [x2, -1]].map(([x, d]) => `<path d="M${x - r * 1.3} ${y} C${x - r * .6} ${y - r * 1.1} ${x + r * .6} ${y - r * 1.1} ${x + r * 1.3} ${y} C${x + r * .6} ${y + r * .9} ${x - r * .6} ${y + r * .9} ${x - r * 1.3} ${y}Z" fill="#fff" stroke="${dark}" stroke-width="1.2"/><circle cx="${x}" cy="${y}" r="${r * .62}" fill="url(#fe${u})"/><ellipse cx="${x}" cy="${y}" rx="${r * .2}" ry="${r * .55}" fill="${ink}"/><circle cx="${x + r * .25}" cy="${y - r * .3}" r="${r * .18}" fill="#fff"/>${angry ? `<path d="M${x - r * 1.5 * d} ${y - r * 1.5} C${x - r * .5 * d} ${y - r * 1.2} ${x + r * .5 * d} ${y - r * .9} ${x + r * 1.4 * d} ${y - r * .4}" stroke="${ink}" stroke-width="${Math.max(2.2, r * .5)}" fill="none" stroke-linecap="round"/>` : ""}`).join("");
    const label = (y, sz) => `<text x="60" y="${y}" text-anchor="middle" font-family="Outfit,system-ui,sans-serif" font-weight="800" font-size="${sz || (f.s.length > 3 ? 14 : 19)}" fill="${ink}">${esc(f.s)}</text>`;
    const B = {
      ghost: () => `<path d="M20 110 Q10 40 60 22 Q110 40 100 110 Q90 100 80 112 Q70 100 60 112 Q50 100 40 112 Q30 100 20 110Z" fill="${c}" ${L}/>${eyes(46, 74, 64)}${label(96)}`,
      twins: () => `<circle cx="38" cy="78" r="28" fill="${c}" ${L}/><circle cx="84" cy="74" r="30" fill="${c}" ${L}/>${eyes(30, 46, 72, 4)}${eyes(76, 92, 68, 4.5)}<text x="60" y="120" text-anchor="middle" font-family="Outfit" font-weight="800" font-size="16" fill="${ink}">×2</text>`,
      cloud: () => `<path d="M24 92 Q8 90 14 72 Q10 52 32 52 Q36 28 60 32 Q84 22 92 46 Q114 44 110 68 Q118 90 96 94 Z" fill="${c}" ${L}/><path d="M34 104 l-6 12 M60 104 l0 14 M86 104 l6 12" stroke="${f.c}" stroke-width="5" stroke-linecap="round"/>${eyes(46, 74, 66, 5)}${label(88)}`,
      bug: () => `<path d="M44 34 Q36 14 26 16 M76 34 Q84 14 94 16" stroke="${ink}" stroke-width="3" fill="none"/><path d="M30 70 l-16 -8 M30 84 l-18 4 M32 98 l-14 12 M90 70 l16 -8 M90 84 l18 4 M88 98 l14 12" stroke="${ink}" stroke-width="4" stroke-linecap="round"/><ellipse cx="60" cy="84" rx="32" ry="34" fill="${c}" ${L}/><circle cx="60" cy="46" r="18" fill="${c}" ${L}/><path d="M60 52 V116" stroke="${ink}" stroke-width="2.5"/>${eyes(52, 68, 44, 4, false)}${label(96, 15)}`,
      golem: () => `<rect x="22" y="58" width="22" height="40" rx="4" fill="${c}" ${L}/><rect x="76" y="58" width="22" height="40" rx="4" fill="${c}" ${L}/><rect x="34" y="40" width="52" height="64" rx="6" fill="${c}" ${L}/><rect x="40" y="18" width="40" height="30" rx="5" fill="${c}" ${L}/><path d="M40 72 h40 M60 52 v50 M46 60 l28 28 M74 60 l-28 28" stroke="${ink}" stroke-width="2" opacity=".5"/><rect x="38" y="104" width="16" height="14" fill="${c}" ${L}/><rect x="66" y="104" width="16" height="14" fill="${c}" ${L}/>${eyes(52, 68, 32, 4)}`,
      slime: () => `<path d="M16 112 Q12 70 40 50 Q60 30 82 48 Q110 70 104 112 Z" fill="${c}" ${L}/><path d="M30 112 q4 10 8 0 M58 112 q4 14 8 0 M86 112 q4 8 8 0" fill="${c}" ${L}/><circle cx="90" cy="70" r="5" fill="#fff" opacity=".5"/>${eyes(48, 72, 74, 6)}${label(102, 14)}`,
      jelly: () => `<path d="M20 70 Q20 26 60 26 Q100 26 100 70 Q80 64 60 72 Q40 64 20 70Z" fill="${c}" ${L}/><path d="M32 72 q-6 16 4 28 q8 10 -2 20 M52 74 q6 18 -4 30 M70 74 q-6 16 4 30 M88 72 q6 16 -4 28" stroke="${f.c}" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="60" cy="48" r="12" fill="#fff"/><circle cx="60" cy="48" r="6" fill="${ink}"/><path d="M42 36 l8 4 M78 36 l-8 4" stroke="${ink}" stroke-width="3" stroke-linecap="round"/>`,
      bat: () => `<path d="M60 58 Q36 30 8 40 Q22 50 16 62 Q30 58 34 72 Q44 62 60 70 Q76 62 86 72 Q90 58 104 62 Q98 50 112 40 Q84 30 60 58Z" fill="${c}" ${L}/><circle cx="60" cy="70" r="18" fill="${c}" ${L}/><path d="M50 54 l-4 -10 l8 6 M70 54 l4 -10 l-8 6" fill="${c}" ${L}/>${eyes(53, 67, 68, 3.5)}<path d="M54 80 l3 5 l3 -5 l3 5 l3 -5" stroke="${ink}" stroke-width="2" fill="none"/>${label(112, 16)}`,
      hourglass: () => `<rect x="28" y="16" width="64" height="10" rx="4" fill="${ink}"/><rect x="28" y="106" width="64" height="10" rx="4" fill="${ink}"/><path d="M34 26 H86 Q86 54 64 66 Q86 78 86 106 H34 Q34 78 56 66 Q34 54 34 26Z" fill="${c}" ${L}/><path d="M42 96 Q60 84 78 96 V104 H42Z" fill="#c99a2e"/>${eyes(50, 70, 44, 4.5)}${label(84, 12)}`,
      kraken: () => `<path d="M30 80 q-20 10 -12 30 M42 86 q-10 18 2 30 M60 88 q0 18 -6 30 M78 86 q10 18 -2 30 M90 80 q20 10 12 30" stroke="${f.c}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M26 84 Q22 24 60 22 Q98 24 94 84 Q60 96 26 84Z" fill="${c}" ${L}/>${eyes(48, 72, 56, 6)}${label(80, 16)}`,
      lock: () => `<path d="M36 56 V40 Q36 16 60 16 Q84 16 84 40 V56" stroke="${ink}" stroke-width="9" fill="none"/><path d="M36 56 V40 Q36 16 60 16 Q84 16 84 40 V56" stroke="#c9ccd6" stroke-width="5" fill="none"/><rect x="22" y="54" width="76" height="60" rx="10" fill="${c}" ${L}/>${eyes(46, 74, 76, 5)}<path d="M52 98 h16" stroke="${ink}" stroke-width="4" stroke-linecap="round"/>`,
      mainframe: () => `<rect x="20" y="20" width="80" height="96" rx="6" fill="${c}" ${L}/><circle cx="42" cy="44" r="12" fill="#fff" ${L}/><circle cx="78" cy="44" r="12" fill="#fff" ${L}/><circle cx="42" cy="44" r="4" fill="${ink}"/><circle cx="78" cy="44" r="4" fill="${ink}"/><path d="M30 26 l16 8 M90 26 l-16 8" stroke="${ink}" stroke-width="4" stroke-linecap="round"/><rect x="30" y="64" width="60" height="16" rx="3" fill="${ink}"/><text x="60" y="76" text-anchor="middle" font-family="monospace" font-weight="700" font-size="11" fill="#4cd48a">${esc(f.s)}</text><circle cx="34" cy="96" r="3" fill="#ff6b6b"/><circle cx="44" cy="96" r="3" fill="#4cd48a"/><circle cx="54" cy="96" r="3" fill="#ffd166"/><path d="M68 92 h22 M68 100 h22" stroke="${ink}" stroke-width="3"/>`,
      knight: () => `<path d="M26 40 L60 24 L94 40 V76 Q94 104 60 118 Q26 104 26 76Z" fill="${c}" ${L}/><path d="M38 52 h44 M38 68 h44 M38 84 h44 M60 40 V112" stroke="${ink}" stroke-width="2.5" opacity=".55"/><rect x="40" y="36" width="40" height="12" rx="3" fill="${ink}"/><circle cx="51" cy="42" r="3" fill="#ffd166"/><circle cx="69" cy="42" r="3" fill="#ffd166"/>${label(104, 15)}`,
      hydra: () => `<path d="M40 100 Q20 70 28 40 M60 98 Q60 60 60 26 M80 100 Q100 70 92 40" stroke="${f.c}" stroke-width="14" fill="none" stroke-linecap="round"/><circle cx="28" cy="36" r="13" fill="${c}" ${L}/><circle cx="60" cy="22" r="14" fill="${c}" ${L}/><circle cx="92" cy="36" r="13" fill="${c}" ${L}/><circle cx="24" cy="34" r="3" fill="${ink}"/><circle cx="32" cy="34" r="3" fill="${ink}"/><circle cx="56" cy="20" r="3.5" fill="${ink}"/><circle cx="64" cy="20" r="3.5" fill="${ink}"/><circle cx="88" cy="34" r="3" fill="${ink}"/><circle cx="96" cy="34" r="3" fill="${ink}"/><ellipse cx="60" cy="104" rx="36" ry="16" fill="${c}" ${L}/>${label(110, 14)}`,
      shogun: () => `<path d="M24 120 L30 64 Q60 48 90 64 L96 120Z" fill="${c}" ${L}/>${[76, 88, 100].map(y => `<path d="M30 ${y} Q60 ${y - 6} 90 ${y}" stroke="#ffd166" stroke-width="2" fill="none"/>`).join("")}<path d="M32 50 Q60 10 88 50 Q60 42 32 50Z" fill="#2a2f3d" ${L}/><path d="M60 40 L36 8 M60 40 L84 8" stroke="#ffd166" stroke-width="5" stroke-linecap="round"/><rect x="40" y="48" width="40" height="18" rx="4" fill="#1b1b1f"/><circle cx="50" cy="57" r="3.5" fill="#ff6b6b"/><circle cx="70" cy="57" r="3.5" fill="#ff6b6b"/><rect x="96" y="30" width="6" height="90" fill="#c9ccd6" transform="rotate(15 99 75)"/>${label(112, 14)}`,
      titan: () => `<ellipse cx="60" cy="70" rx="56" ry="60" fill="${c}" opacity=".25"/><rect x="26" y="24" width="68" height="92" rx="10" fill="#1b2340" ${L}/><circle cx="60" cy="52" r="18" fill="${c}" class="glowc"/><circle cx="60" cy="52" r="8" fill="#fff"/>${[78, 88, 98].map(y => `<rect x="34" y="${y}" width="52" height="5" rx="2" fill="${c}" opacity=".6"/>`).join("")}<path d="M10 40 l12 10 l-6 4 l12 12 M110 40 l-12 10 l6 4 l-12 12" stroke="${f.c}" stroke-width="3" fill="none"/>${label(124, 14)}`,
      serpent: () => `<path d="M18 112 Q10 84 34 80 Q60 76 52 56 Q44 36 66 30" stroke="${dark}" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M18 112 Q10 84 34 80 Q60 76 52 56 Q44 36 66 30" stroke="${c}" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M22 104 q8 -6 14 -2 M40 82 q8 -4 12 -10 M50 58 q4 -6 10 -8" stroke="#ffe9a8" stroke-width="2.5" fill="none" opacity=".7"/><path d="M58 34 Q66 12 90 16 Q112 22 106 40 Q98 54 74 50 Q60 46 58 34Z" fill="${c}" ${L}/>${eyes(78, 96, 30, 4.5)}<path d="M104 44 q8 2 12 -2 M110 42 l6 6" stroke="#ff6b6b" stroke-width="2.5" fill="none" stroke-linecap="round"/><text x="34" y="124" font-family="monospace" font-weight="800" font-size="13" fill="${ink}">⇥⇥</text>`,
      tower: () => `<path d="M30 118 V44 H90 V118Z" fill="${c}" ${L}/><path d="M26 44 V30 h10 v8 h10 v-8 h10 v8 h8 v-8 h10 v8 h10 v-8 h10 V44Z" fill="${c}" ${L}/>${[62, 82, 102].map(y => `<path d="M30 ${y} H90" stroke="${dark}" stroke-width="2" opacity=".6"/>`).join("")}<path d="M60 44 V118" stroke="${dark}" stroke-width="1.5" opacity=".35"/><path d="M50 118 V104 Q60 94 70 104 V118Z" fill="${ink}"/>${eyes(48, 72, 56, 5)}${label(92, 14)}`,
      kappa: () => `<ellipse cx="60" cy="86" rx="38" ry="32" fill="${c}" ${L}/><path d="M28 80 Q60 60 92 80 Q92 112 60 116 Q28 112 28 80Z" fill="${mix(f.c, -.25)}" opacity=".6"/><circle cx="60" cy="44" r="28" fill="${c}" ${L}/><ellipse cx="60" cy="22" rx="18" ry="6" fill="#9fe8ff" stroke="${dark}" stroke-width="1.5"/><path d="M44 18 q16 -10 32 0" stroke="#e6fbff" stroke-width="2" fill="none"/><path d="M50 58 Q60 66 70 58 L64 54 H56Z" fill="#ffcf3c" stroke="${dark}" stroke-width="1.5"/>${eyes(48, 72, 42, 5)}${label(100, 18)}`,
      chimera: () => `<path d="M22 112 Q14 76 40 70 Q60 66 80 70 Q106 76 98 112 Z" fill="${c}" ${L}/><path d="M44 72 Q30 50 30 36 M76 72 Q90 50 90 36" stroke="${dark}" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M44 72 Q30 50 30 36 M76 72 Q90 50 90 36" stroke="${f.c}" stroke-width="10" fill="none" stroke-linecap="round"/><circle cx="28" cy="30" r="17" fill="${c}" ${L}/><circle cx="92" cy="30" r="17" fill="#6b9bff" stroke="#1f3a7a" stroke-width="2.2"/><path d="M18 16 l-4 -10 l10 6 M102 16 l4 -10 l-10 6" fill="${c}" ${L}/>${eyes(22, 34, 28, 3.6)}${eyes(86, 98, 28, 3.6)}<path d="M48 92 h24 m-6 -5 l6 5 l-6 5" stroke="${ink}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${label(110, 13)}`,
      dragon: () => `<path d="M14 104 Q30 70 50 96 Q70 122 84 86 Q96 56 72 50" stroke="${ink}" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M14 104 Q30 70 50 96 Q70 122 84 86 Q96 56 72 50" stroke="${f.c}" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M20 98 q8 -6 14 2 M44 92 q8 8 16 4 M76 96 q8 -4 6 -14" stroke="#ffd1a3" stroke-width="3" fill="none"/><path d="M58 52 Q66 22 92 26 Q112 30 106 48 Q96 60 72 58Z" fill="${c}" ${L}/><path d="M72 28 l-6 -14 l12 10 M88 26 l2 -14 l6 14" fill="${c}" ${L}/><circle cx="90" cy="40" r="4" fill="${ink}"/><path d="M84 32 l12 4" stroke="${ink}" stroke-width="3" stroke-linecap="round"/><path d="M104 50 q8 4 10 -2" stroke="#ff9a52" stroke-width="4" fill="none"/><text x="44" y="70" font-family="monospace" font-weight="800" font-size="16" fill="${c}">{{{</text>`
    };
    const draw = B[f.k] || B.ghost;
    return `<svg viewBox="0 0 120 130" width="${size}" height="${size * 130 / 120}" aria-label="${esc(f.n)}">
      <defs><linearGradient id="fg${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${mix(f.c, .45)}"/><stop offset=".5" stop-color="${f.c}"/><stop offset="1" stop-color="${mix(f.c, -.45)}"/></linearGradient>
        <radialGradient id="fe${u}"><stop offset="0" stop-color="#fff7c2"/><stop offset=".6" stop-color="#ffb020"/><stop offset="1" stop-color="#d9480f"/></radialGradient>
        <radialGradient id="fa${u}" cx=".5" cy=".55" r=".5"><stop offset=".4" stop-color="${f.c}" stop-opacity=".0"/><stop offset=".9" stop-color="${f.c}" stop-opacity=".35"/><stop offset="1" stop-color="${f.c}" stop-opacity="0"/></radialGradient></defs>
      <ellipse cx="60" cy="68" rx="60" ry="62" fill="url(#fa${u})"/>
      <ellipse cx="60" cy="124" rx="34" ry="5" fill="#000" opacity=".35"/>${draw()}</svg>`;
  }

  // ---------- Vue Arène ----------
  function view(root, part) {
    part = part || root.dataset.part || "all"; root.dataset.part = part;
    const a = A();
    const q = sel => root.querySelector(sel) || {};
    const today = window.APP.today;
    const st = stats(a), lv = st.lv, [, bname] = belt(lv);
    const c = careNow(a); save();
    const lvReady = a.stage < EVOLVE_AT.length && lv >= EVOLVE_AT[a.stage], gate = lvReady && gradeGate(a);
    const ready = lvReady && !gate;
    if (a.lastLv && lv > a.lastLv) {
      const news = window.MOSHO ? window.MOSHO.unlockedAt(a).filter(n => !(a.seenUnlocks || []).includes(n)) : [];
      a.seenUnlocks = [...(a.seenUnlocks || []), ...news];
      setTimeout(() => window.MOSHO && window.MOSHO.fx("levelup", `Niveau ${lv} !`, news.length ? "Nouveau dans la garde-robe : " + news.slice(0, 2).join(", ") : ready ? "Un boss t'attend pour évoluer !" : ""), 250);
    } else if (!a.lastLv && window.MOSHO) a.seenUnlocks = window.MOSHO.unlockedAt(a);
    a.lastLv = lv;
    const newMate = window.MOSHO && window.MOSHO.checkUnlock(a);
    if (newMate) { save(); setTimeout(() => window.MOSHO.fx("evolve", "Nouveau compagnon !", `${window.MOSHO.SPECIES[newMate].n} rejoint ta collection`), 400); }
    const gauge = (lab, v, col) => `<div class="stat"><span>${lab}</span><div class="sbar"><i style="width:${Math.round(v)}%;background:${col}"></i></div><b>${Math.round(v)}</b></div>`;
    const trained = a.tr.day === today ? a.tr.n : 0;
    const prevXp = 15 * (lv - 1) * (lv - 1), nx = nextLevelXp(lv);
    const pct = Math.round((total(a) - prevXp) / (nx - prevXp) * 100);
    const bar = (lab, v, c) => `<div class="stat"><span>${lab}</span><div class="sbar"><i style="width:${Math.min(100, v * 2)}%;background:var(${c})"></i></div><b>${v}</b></div>`;
    const f = foe(a);
    const html = `
      <h2 class="section">Ton partenaire <span>戦士</span></h2>
      <div class="fighter">
        <div class="fav" id="pet" title="Caresse-le">${window.MOSHO.decor(a.decor)}${window.MOSHO.draw(a, lv, 150)}<span class="heart" id="heart">♥</span></div>
        <div class="finfo">
          <button class="fname" id="rename" title="Renommer">${esc(a.name)} ✎</button>
          <p class="flv">Niv. ${lv}</p>
          <p class="fbelt">${STAGES[a.stage]} · ${bname}</p>
          <div class="xpbar"><i style="width:${pct}%"></i></div>
          <p class="fsub">${total(a)} / ${nx} XP</p>
          ${bar("Data", Math.round(a.xp.data / 10), "--work")}
          ${bar("Build", Math.round(a.xp.build / 10), "--kiz")}
          ${bar("IA", Math.round(a.xp.ia / 10), "--ai")}
        </div>
      </div>

      <div class="wardrow"><button class="btn big wardbtn" id="ward">衣 Garde-robe · 両 ${a.ryo}</button><button class="btn big colbtn" id="col">集 Collection · ${a.unlocked.length}/${window.MOSHO.ORDER.length}</button></div>
      <p class="note">${window.MOSHO.SPECIES[a.species].k} ${window.MOSHO.SPECIES[a.species].n}, type ${window.MOSHO.SPECIES[a.species].type} : ${window.MOSHO.SPECIES[a.species].pd}.${a.stage >= 6 ? ` Niveau ${window.MOSHO.UNLOCK_LV} pour débloquer le compagnon suivant.` : ""}</p>
      <div class="care">
        <div class="cg">${gauge("Faim", c.f, "#ffb347")}${gauge("Propre", c.p, "#4fd1d9")}${gauge("Joie", c.b, "#ff7aa8")}</div>
        <div class="cbtns">
          <button class="opt" id="feed" ${a.food ? "" : "disabled"}>飯 Nourrir (${a.food})</button>
          <button class="opt" id="wash">洗 Laver</button>
        </div>
        <p class="note">${st.mood > 1 ? "Ton Mosho est en pleine forme : +4 % en combat." : st.mood < 1 ? "Ton Mosho est négligé : −10 % en combat. Nourris-le et lave-le." : "Caresse-le, nourris-le, lave-le : un Mosho heureux se bat mieux."}</p>
      </div>
      ${ready ? `<div class="evolve"><p class="lutitle">Ton Mosho est prêt à évoluer !</p>
        <p class="fsub">Bats ${esc(BOSSES[a.stage].n)} pour devenir ${STAGES[a.stage + 1]}.</p>
        <button class="btn big" id="boss" ${a.ryo >= BOSS_PRICE ? "" : "disabled"}>Affronter le boss · ${BOSS_PRICE} ryō</button></div>` : gate ? `<div class="evolve"><p class="lutitle">Évolution sur preuve 📜</p>
        <p class="fsub">Pour devenir ${STAGES[a.stage + 1]}, il faut ${gradesNeed(a)} grade${gradesNeed(a) > 1 ? "s" : ""} obtenu${gradesNeed(a) > 1 ? "s" : ""} dans les voies (tu en as ${gradesHave(a)}). Le niveau ne suffit plus : passe un examen.</p></div>` : a.stage < EVOLVE_AT.length ? `<p class="note">Prochaine évolution : niveau ${EVOLVE_AT[a.stage]}, puis un boss à battre.</p>` : ""}
      ${(() => {
        const n = pendingChoices(a);
        if (!n || !offer(a).length) return "";
        return `<div class="levelup"><p class="lutitle">Niveau gagné ! Choisis une compétence${n > 1 ? ` (${n} en attente)` : ""}</p>
          <div class="luopts">${offer(a).map(id => `<button class="skillpick" data-skill="${id}"><span class="kanji" style="--c:var(--accent)">${SKILLS[id].k}</span><b>${SKILLS[id].n}</b><small>${SKILLS[id].d}</small></button>`).join("")}</div></div>`;
      })()}
      ${a.skills.length ? `<div class="skills">${a.skills.map(id => `<span class="skill" title="${esc(SKILLS[id].d)}"><i>${SKILLS[id].k}</i>${esc(SKILLS[id].n)}</span>`).join("")}</div>` : `<p class="note">À chaque niveau, ton Mosho apprend une compétence au choix. Il grandit, gagne des bras, des muscles, puis devient guerrier.</p>`}

      <div class="foecard">
        <div>${foeSvg(f, 76)}</div>
        <div style="flex:1">
          <p class="fsub">Prochain adversaire · niv. ${f.lv}</p>
          <h4>${esc(f.n)}</h4>
          <p class="fsub">${esc(f.t)}</p>
        </div>
      </div>
      <button class="btn big" id="fight" ${a.ryo >= FIGHT_PRICE ? "" : "disabled"}>${a.ryo >= FIGHT_PRICE ? `Combattre · ${FIGHT_PRICE} ryō` : "Plus assez de ryō : gagne le Combat du jour"}</button>
      <div class="rank"><span class="kanji" style="--c:var(--accent)">段</span><div style="flex:1"><b>Rang d'arène : ${RANKS[rankIdx(a)]}</b>
        <div class="mini"><i style="width:${(a.rp || 0) % 100}%;background:var(--accent)"></i></div>
        <p class="fsub">${a.wins} victoires · ${a.losses} défaites · victoire +25, défaite −15 · 100 points = rang suivant</p></div></div>
      <p class="note" style="text-align:center">Mode libre : un combat coûte ${FIGHT_PRICE} ryō, une victoire en rapporte 25. Avant chaque combat, un cas de mission : bonne réponse = tu frappes plus fort.</p>

<!--DOJO-->
      <h2 class="section">Dojo du code · mode libre <span>修行</span></h2>
      ${(() => { const q = quest(a); return `<div class="quest ${q.done ? "done" : ""}" id="quest"><span class="kanji" style="--c:var(--accent)">${q.done ? "済" : "任"}</span>
        <div style="flex:1"><p class="fsub">Quête du jour · XP ×2 · priorité : ${q.statName}</p><h4>${esc(q.label)}</h4></div><span class="chev">›</span></div>`; })()}
      ${(() => { const d = dueList(a); return d.length ? `<button class="btn rnd revbtn" id="rev">🔁 Révisions du jour · ${d.length}</button>` : `<p class="note" style="margin:0 4px 10px">🔁 Aucune révision due aujourd'hui. Les leçons réussies reviennent après 1, 3 puis 7 jours.</p>`; })()}
      <div class="rndrow"><button class="btn ghost rnd" id="rnd">🎲 Défi SQL</button><button class="btn ghost rnd" id="rndpy">🎲 Lecture Python</button></div>
      ${cursusCards(a)}
      ${Object.entries(L).filter(([, t]) => !t.cursus && !Object.keys(CU).length).map(([k, t]) => {
        const done = t.lessons.filter(l => a.done[l.id]).length, lk = locked(a, t);
        return `<div class="row ${lk ? "lockedtrack" : ""}" style="--c:var(${t.color})" data-track="${k}">
          <span class="kanji">${t.kanji}</span>
          <div style="flex:1"><h4>${t.name}</h4><p>${lk ? `🔒 Se débloque après « ${L[t.requires].name} »` : `${t.stat === "data" ? "Data" : t.stat === "build" ? "Build" : "IA"} · ${done}/${t.lessons.length} réussies`}</p>
          <div class="mini"><i style="width:${done / t.lessons.length * 100}%"></i></div></div>
          <span class="chev">${lk ? "🔒" : "›"}</span></div>`;
      }).join("")}

<!--SHOP-->
      <h2 class="section">Boutique et entraînement <span>店</span></h2>
      <p class="ryo">両 <b>${a.ryo}</b> ryō · Une seule monnaie · Combat du jour (+60), grades (+250), boss (+80), victoires libres (+25), leçons (+10)</p>
      <div class="shop">
        <button class="shopit" data-train="atk" ${a.ryo >= TRAIN_PRICE && trained < TRAIN_MAX ? "" : "disabled"}><span class="kanji" style="--c:var(--work)">力</span><b>Entraîner la force</b><small>+1 attaque · ${TRAIN_PRICE} ryō</small></button>
        <button class="shopit" data-train="spd" ${a.ryo >= TRAIN_PRICE && trained < TRAIN_MAX ? "" : "disabled"}><span class="kanji" style="--c:var(--kiz)">速</span><b>Entraîner l'agilité</b><small>+1 vitesse · ${TRAIN_PRICE} ryō</small></button>
        <button class="shopit" data-train="wis" ${a.ryo >= TRAIN_PRICE && trained < TRAIN_MAX ? "" : "disabled"}><span class="kanji" style="--c:var(--ai)">心</span><b>Méditer</b><small>+1 esprit · ${TRAIN_PRICE} ryō</small></button>
        <button class="shopit" id="buyhint" ${a.ryo >= HINT_PRICE ? "" : "disabled"}><span class="kanji" style="--c:var(--accent)">💡</span><b>Indice · tu en as ${a.hints || 0}</b><small>Au Combat du jour, retire une mauvaise réponse · ${HINT_PRICE} ryō</small></button>
        ${Object.entries(SHOP).map(([id, x]) => {
          const owned = false;
          return `<button class="shopit" data-buy="${id}" ${owned || a.ryo < x.price ? "disabled" : ""}><span class="kanji" style="--c:var(--accent)">${x.k}</span><b>${x.n}</b><small>${owned ? "Équipé ✓" : `${x.d} · ${x.price} ryō`}</small></button>`;
        }).join("")}
      </div>
      <p class="note">Entraînements aujourd'hui : ${trained}/${TRAIN_MAX}</p>`;
    const [pFighter, rest] = html.split("<!--DOJO-->"), [pDojo, pShop] = rest.split("<!--SHOP-->");
    root.innerHTML = part === "dojo" ? pDojo : part === "fighter" ? pFighter + pShop : html;
    q("#fight").onclick = () => fight(root);
    q("#ward").onclick = () => window.MOSHO.wardrobe(a, lv, () => view(root));
    q("#col").onclick = () => window.MOSHO.collection(a, () => view(root));
    q("#rnd").onclick = () => openLesson("sql", -1, root, randomSql());
    q("#rndpy").onclick = () => openLesson("pybase", -1, root, randomPy());
    root.querySelectorAll("[data-voie]").forEach(el => el.onclick = () => openVoie(el.dataset.voie, root));
    const rv = q("#rev"); if (rv) rv.onclick = () => { const q = dueList(a); const f = findLesson(q[0]); openLesson(f.k, f.i, root, null, { review: true }); };
    q("#quest").onclick = () => { const q = quest(a); if (q.done) return; if (q.random) openLesson("sql", -1, root, randomSql()); else openLesson(q.k, q.i, root); };
    const bb = q("#boss"); if (bb) bb.onclick = () => fight(root, true);
    q("#pet").onclick = () => {
      careNow(a); a.care.b = Math.min(100, a.care.b + 4); save();
      const h = q("#heart"); h.classList.remove("pop"); void h.offsetWidth; h.classList.add("pop");
    };
    const fe = q("#feed"); fe.onclick = () => { if (!a.food) return; a.food--; careNow(a); a.care.f = Math.min(100, a.care.f + 35); a.care.b = Math.min(100, a.care.b + 5); save(); view(root); };
    q("#wash").onclick = () => { careNow(a); a.care.p = 100; save(); view(root); };
    root.querySelectorAll("[data-train]").forEach(b => b.onclick = () => {
      if (a.tr.day !== today) { a.tr.day = today; a.tr.n = 0; }
      if (a.ryo < TRAIN_PRICE || a.tr.n >= TRAIN_MAX) return;
      a.ryo -= TRAIN_PRICE; a.tr.n++; a.tr[b.dataset.train] += 1; careNow(a); a.care.f = Math.max(0, a.care.f - 8); save(); view(root);
    });
    const bh = q("#buyhint"); bh.onclick = () => { if (a.ryo < HINT_PRICE) return; a.ryo -= HINT_PRICE; a.hints = (a.hints || 0) + 1; save(); view(root); };
    root.querySelectorAll("[data-buy]").forEach(b => b.onclick = () => {
      const x = SHOP[b.dataset.buy]; if (a.ryo < x.price) return;
      a.ryo -= x.price;
      a.food++;
      save(); view(root);
    });
    root.querySelectorAll("[data-skill]").forEach(b => b.onclick = () => { a.skills.push(b.dataset.skill); save(); view(root); });
    q("#rename").onclick = () => {
      window.APP.open(`<div class="tagline"><span class="kanji">名</span>Nom de ton Mosho</div><h3>Comment s'appelle-t-il ?</h3>
        <input id="nm" class="nameinput" maxlength="16" value="${esc(a.name)}"><button class="btn" id="nmok">Valider</button>`, "--accent");
      document.querySelector("#sheet-body #nmok").onclick = () => {
        const v = document.querySelector("#sheet-body #nm").value.trim(); if (v) { a.name = v; save(); }
        window.APP.close(); view(root);
      };
    };
    root.querySelectorAll("[data-track]").forEach(el => el.onclick = () => openTrack(el.dataset.track, root));
  }

  function simulate(a, me, f) {
    let hp1 = me.hp, hp2 = f.hp;
    const log = [];
    const rnd = () => Math.random();
    const pa = P(a), fspd = f.spd * (1 - (pa.slow || 0));
    let turn = has(a, "irimi") || me.spd + rnd() * 3 >= fspd + rnd() * 3 ? 0 : 1;
    const critP = Math.min(.5, me.wis / 40 + (has(a, "ki") ? .12 : 0) + (pa.crit || 0));
    const comboP = Math.min(.45, me.spd / 60 + (has(a, "combo") ? .15 : 0) + (pa.combo || 0));
    const dodgeP = Math.min(.45, me.wis / 50 + (has(a, "esquive") ? .12 : 0) + (pa.dodge || 0) + (pa.slow ? .04 : 0));
    const moves = ["coup de poing", "balayage", "projection irimi nage", "kote gaeshi", "frappe de bokken", "rafale de ki"];
    for (let i = 0; i < 40 && hp1 > 0 && hp2 > 0; i++) {
      if (turn === 0) {
        if (has(a, "regen") && hp1 < me.hp) { hp1 = Math.min(me.hp, hp1 + 3); }
        if (pa.regen && hp1 < me.hp) { hp1 = Math.min(me.hp, hp1 + pa.regen); }
        const crit = rnd() < critP;
        const rage = has(a, "fureur") && hp1 < me.hp * .3 ? 1.3 : 1;
        const d = Math.max(1, Math.round(me.atk * rage * (0.8 + rnd() * 0.5) * (crit ? 1.8 : 1)));
        hp2 -= d; log.push({ who: 0, d, hp1, hp2: Math.max(0, hp2), txt: crit ? `Attaque spéciale ! −${d}` : `${moves[Math.floor(rnd() * moves.length)]} −${d}` });
        if (rnd() < comboP && hp2 > 0) { const d2 = Math.round(me.atk * .6); hp2 -= d2; log.push({ who: 0, d: d2, hp1, hp2: Math.max(0, hp2), txt: `Enchaînement ! −${d2}` }); }
      } else {
        const dodge = rnd() < dodgeP;
        let d = dodge ? 0 : Math.max(1, Math.round(f.atk * (0.8 + rnd() * 0.5)));
        if (d && has(a, "bouclier")) d = Math.round(d * .75);
        hp1 -= d; log.push({ who: 1, d, hp1: Math.max(0, hp1), hp2, txt: dodge ? "Esquive async !" : `${f.n} attaque −${d}` });
        if (!dodge && hp1 > 0 && has(a, "contre") && rnd() < .2) { const c = Math.round(me.atk * .7); hp2 -= c; log.push({ who: 0, d: c, hp1: Math.max(0, hp1), hp2: Math.max(0, hp2), txt: `Kote gaeshi, contre ! −${c}` }); }
      }
      turn = 1 - turn;
    }
    return { log, win: hp1 > 0 && hp2 <= 0 };
  }

  // ---------- Combat ----------
  function fight(root, isBoss) {
    window.APP.track(isBoss ? "boss" : "fight");
    const a = A();
    if (isBoss && gradeGate(a)) return;
    const price = isBoss ? BOSS_PRICE : FIGHT_PRICE;
    if (a.ryo < price) return;
    a.ryo -= price; careNow(a); a.care.f = Math.max(0, a.care.f - 6); a.care.p = Math.max(0, a.care.p - 10); save();
    const f0 = isBoss ? bossFoe(a) : foe(a);
    // v3 : avant le combat, le monstre pose un cas de mission. Bonne réponse = +25 % d'attaque, erreur = −10 %.
    const cs = window.CASES || [];
    if (!cs.length) return battle(root, isBoss, a, f0, 1);
    const seen = a.caseSeen || [], fresh = cs.filter(c => !seen.includes(c.id)), cz = fresh.length ? fresh[0] : cs[Math.floor(Math.random() * cs.length)];
    const order = cz.options.map((_, j) => j).sort(() => Math.random() - .5);
    root.innerHTML = `<h2 class="section">${isBoss ? "Boss" : "Combat"} <span>勝負</span></h2>
      <div class="foecard"><div>${foeSvg(f0, 70)}</div><div style="flex:1"><p class="fsub">${esc(f0.n)} te pose un cas · ${esc((window.CASE_CATS || {})[cz.cat] || "")}</p><h4>${esc(cz.title)}</h4></div></div>
      <div class="base">${esc(cz.sit)}</div>
      ${window.QCODE ? window.QCODE(cz) : ""}
      <p class="task">${esc(cz.q)}</p>
      <div class="opts">${order.map(j => `<button class="opt" data-co="${j}">${esc(cz.options[j])}</button>`).join("")}</div><div id="cfb"></div>`;
    try { root.scrollIntoView({ block: "start", behavior: "smooth" }); } catch {}
    root.querySelectorAll("[data-co]").forEach(b => b.onclick = () => {
      const good = +b.dataset.co === cz.answer;
      root.querySelectorAll("[data-co]").forEach(x => { x.disabled = true; if (+x.dataset.co === cz.answer) x.classList.add("ok"); else if (x === b) x.classList.add("ko"); });
      a.caseSeen = [...seen.filter(x => x !== cz.id), cz.id];
      a.caseLog = a.caseLog || {}; const cl = a.caseLog[cz.id] = a.caseLog[cz.id] || [0, 0]; cl[good ? 0 : 1]++;
      save(); window.APP.track("case:" + (good ? "ok" : "ko"));
      root.querySelector("#cfb").innerHTML = `<p class="note">${good ? "✓ Bien vu : +25 % d'attaque pour ce combat." : "✗ Raté : −10 % d'attaque pour ce combat."} ${esc(cz.explain)}</p><button class="btn big" id="cgo">⚔ Au combat</button>`;
      root.querySelector("#cgo").onclick = () => battle(root, isBoss, a, f0, good ? 1.25 : .9);
    });
  }
  function battle(root, isBoss, a, f, mult) {
    const me0 = stats(a), me = { ...me0, atk: me0.atk * mult };
    const { log, win } = simulate(a, me, f);

    root.innerHTML = `
      <h2 class="section">Combat <span>勝負</span></h2>
      <div class="arena">${window.MOSHO.decor(a.decor)}
        <div class="side"><div id="p1" class="fighterbox">${window.MOSHO.draw(a, me.lv, 110)}</div><div class="hp"><i id="h1" style="width:100%"></i></div><p class="fsub">${esc(a.name)} · niv. ${me.lv}</p></div>
        <div class="vs">VS</div>
        <div class="side"><div id="p2" class="fighterbox">${foeSvg(f, 92)}</div><div class="hp foe"><i id="h2" style="width:100%"></i></div><p class="fsub">${esc(f.n)}</p></div>
      </div>
      <div class="log" id="log"></div>
      <div id="end"></div>`;
    const logEl = root.querySelector("#log");
    let i = 0;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const step = () => {
      if (i >= log.length) return finish();
      const e = log[i++];
      root.querySelector("#h1").style.width = (e.hp1 / me.hp * 100) + "%";
      root.querySelector("#h2").style.width = (e.hp2 / f.hp * 100) + "%";
      const target = root.querySelector(e.who === 0 ? "#p2" : "#p1");
      if (!reduce && e.d) { target.classList.remove("hit"); void target.offsetWidth; target.classList.add("hit"); }
      logEl.insertAdjacentHTML("afterbegin", `<p class="${e.who ? "bad" : "good"}">${esc(e.txt)}</p>`);
      if (!reduce && e.d && (/spéciale|contre|Enchaînement/.test(e.txt))) {
        const sfx = /spéciale/.test(e.txt) ? "バキッ！" : /contre/.test(e.txt) ? "カウンター！" : "ドドッ！";
        target.insertAdjacentHTML("beforeend", `<span class="hitfx">${sfx}</span>`);
        setTimeout(() => { const h = target.querySelector(".hitfx"); if (h) h.remove(); }, 700);
      }
      setTimeout(step, reduce ? 120 : 650);
    };
    if (isBoss && window.MOSHO) window.MOSHO.fx("boss", f.n, "Combat de boss !");
    const finish = () => {
      let evolved = false;
      if (win) {
        a.xp.data += 2; a.xp.build += 2; a.xp.ia += 2; a.care.b = Math.min(100, a.care.b + 10);
        if (isBoss) { a.stage++; a.ryo += 80; evolved = true; } else { a.wins++; a.ryo += 25; a.rp = (a.rp || 0) + 25; }
      } else { a.losses++; if (!isBoss) a.rp = Math.max(0, (a.rp || 0) - 15); }
      save();
      if (window.MOSHO) { if (evolved) window.MOSHO.fx("evolve", "Évolution !", `${a.name} devient ${STAGES[a.stage]}`); else if (win) window.MOSHO.fx("win", "Victoire !", `+25 points de rang`); }
      root.querySelector("#end").innerHTML = evolved ? `
        <div class="result win evo"><div class="evoimg">${(window.MOSHO.art || window.MOSHO.draw)(a, me.lv, 130)}</div>
        <h3>Évolution !</h3><p>${esc(a.name)} devient <b>${STAGES[a.stage]}</b>. +80 ryō.</p></div>
        <button class="btn" id="back">Retour</button>` : `
        <div class="result ${win ? "win" : ""}">${(window.ART || {})[win ? "win" : "lose"] ? `<img class="art-pose" src="img/${window.ART[win ? "win" : "lose"]}" alt="" decoding="async">` : ""}<h3>${win ? "Victoire !" : "Défaite…"}</h3>
        <p>${win ? "+6 XP, +25 ryō. Le prochain adversaire sera plus coriace." : isBoss ? "Le boss est trop fort pour l'instant. Entraîne ton Mosho et réussis des exercices, puis retente." : "Entraîne-toi au Dojo du code pour monter tes stats, puis reviens."}</p></div>
        <button class="btn" id="back">Retour</button>`;
      root.querySelector("#back").onclick = () => view(root);
    };
    step();
  }

  // ---------- Leçons ----------
  const locked = (a, t) => !!(t.requires && L[t.requires].lessons.some(l => !a.done[l.id])) || !!(t.needExam && !(a.exams || {})[t.needExam]);

  // ---------- Quête du jour : la stat la plus faible, XP ×2 ----------
  function quest(a) {
    const today = window.APP.today;
    const order = ["data", "build", "ia"].sort((x, y) => a.xp[x] - a.xp[y]);
    const names = { data: "Data", build: "Build", ia: "IA" };
    const done = !!(a.quest && a.quest.day === today && a.quest.done);
    // Refonte : la voie de l'arc en cours passe avant tout le reste.
    const arc = window.DAILY && window.DAILY.arcNow(), av = arc && arc.arc && !arc.future && arc.arc.voie;
    if (av) for (const [k, t] of Object.entries(L)) {
      if (t.cursus !== av || locked(a, t)) continue;
      const i = t.lessons.findIndex(l => !a.done[l.id] && l.quiz);
      if (i >= 0) return { k, i, id: t.lessons[i].id, label: `${t.name} : ${t.lessons[i].title}`, statName: "l'arc en cours", done };
    }
    for (const st of order) {
      for (const [k, t] of Object.entries(L)) {
        if (t.stat !== st || locked(a, t) || (Object.keys(CU).length && !t.cursus) || t.lang) continue;
        const i = t.lessons.findIndex(l => !a.done[l.id]);
        if (i >= 0) return { k, i, id: t.lessons[i].id, label: `${t.name} : ${t.lessons[i].title}`, statName: names[order[0]], done };
      }
    }
    return { random: true, label: "Un défi SQL aléatoire", statName: names[order[0]], done };
  }

  // ---------- Défis SQL aléatoires (infinis) ----------
  const pickOne = arr => arr[Math.floor(Math.random() * arr.length)];
  function randomSql() {
    const T = [
      () => { const x = pickOne([8.2, 8.4, 8.5, 8.6, 9]); const op = pickOne([[">", "strictement au-dessus de"], [">=", "à partir de"], ["<", "en dessous de"]]);
        return { task: `Combien d'anime ont une note ${op[1]} ${x} ? (une seule valeur)`, solution: `SELECT COUNT(*) FROM anime WHERE note ${op[0]} ${x};`, starter: "SELECT COUNT(*)\nFROM anime\nWHERE \n", hint: `WHERE note ${op[0]} ${x}` }; },
      () => { const st = pickOne(["Bones", "Madhouse", "White Fox"]), y = pickOne([2008, 2010, 2012, 2015]);
        return { task: `Titre et année des anime du studio ${st} sortis après ${y} (strictement), du plus récent au plus ancien.`, solution: `SELECT titre, annee FROM anime WHERE studio = '${st}' AND annee > ${y} ORDER BY annee DESC;`, ordered: true, starter: "SELECT titre, annee\nFROM anime\n", hint: `WHERE studio = '${st}' AND annee > ${y} ORDER BY annee DESC` }; },
      () => { const f = pickOne(["PLA", "PETG", "TPU"]);
        return { task: `Total de grammes et total de minutes pour le filament ${f}.`, solution: `SELECT SUM(grammes), SUM(minutes) FROM impressions WHERE filament = '${f}';`, starter: "SELECT \nFROM impressions\n", hint: `SELECT SUM(grammes), SUM(minutes) ... WHERE filament = '${f}'` }; },
      () => ({ task: "Note moyenne par studio, de la meilleure moyenne à la moins bonne.", solution: "SELECT studio, AVG(note) FROM anime GROUP BY studio ORDER BY AVG(note) DESC;", ordered: true, starter: "SELECT studio, \nFROM anime\n", hint: "AVG(note) ... GROUP BY studio ORDER BY AVG(note) DESC" }),
      () => { const n = pickOne([2, 3]);
        return { task: `Les ${n} impressions les plus longues : objet et minutes, de la plus longue à la plus courte.`, solution: `SELECT objet, minutes FROM impressions ORDER BY minutes DESC LIMIT ${n};`, ordered: true, starter: "SELECT objet, minutes\nFROM impressions\n", hint: `ORDER BY minutes DESC LIMIT ${n}` }; },
      () => ({ task: "Chiffre d'affaires total des impressions vendues (vendu = 1).", solution: "SELECT SUM(prix) FROM impressions WHERE vendu = 1;", starter: "SELECT \nFROM impressions\n", hint: "SELECT SUM(prix) ... WHERE vendu = 1" }),
      () => ({ task: "Les ids de clients_cible absents de clients_src (lignes « en trop » dans la cible).", solution: "SELECT c.id FROM clients_cible c LEFT JOIN clients_src s ON c.id = s.id WHERE s.id IS NULL;", starter: "SELECT c.id\nFROM clients_cible c\nLEFT JOIN clients_src s ON \n", hint: "ON c.id = s.id WHERE s.id IS NULL (ici : aucune ligne, c'est aussi une réponse !)" }),
      () => ({ task: "Pour chaque nom de clients_src, le nombre de clients, uniquement les noms présents plus d'une fois.", solution: "SELECT nom, COUNT(*) FROM clients_src GROUP BY nom HAVING COUNT(*) > 1;", starter: "SELECT nom, COUNT(*)\nFROM clients_src\n", hint: "GROUP BY nom HAVING COUNT(*) > 1" }),
      () => { const g = pickOne([20, 30, 40]);
        return { task: `Objet et prix des impressions de plus de ${g} grammes qui ont un prix (pas NULL).`, solution: `SELECT objet, prix FROM impressions WHERE grammes > ${g} AND prix IS NOT NULL;`, starter: "SELECT objet, prix\nFROM impressions\nWHERE \n", hint: `grammes > ${g} AND prix IS NOT NULL` }; },
      () => ({ task: "Contrôle qualité : les emails de clients_src partagés par des clients aux noms DIFFÉRENTS (email non vide), avec le nombre de noms distincts.", solution: "SELECT email, COUNT(DISTINCT nom) FROM clients_src WHERE email IS NOT NULL GROUP BY email HAVING COUNT(DISTINCT nom) > 1;", starter: "SELECT email, COUNT(DISTINCT nom)\nFROM clients_src\nWHERE \n", hint: "WHERE email IS NOT NULL GROUP BY email HAVING COUNT(DISTINCT nom) > 1 (un même email pour deux personnes = suspect avant migration)" }),
      () => ({ task: "Nombre d'anime par décennie de sortie (2000, 2010, 2020), triés par décennie.", solution: "SELECT (annee / 10) * 10 AS decennie, COUNT(*) FROM anime GROUP BY decennie ORDER BY decennie;", ordered: true, starter: "SELECT (annee / 10) * 10 AS decennie, COUNT(*)\nFROM anime\n", hint: "GROUP BY decennie ORDER BY decennie" }),
      () => ({ task: "Réconciliation en une ligne : le nombre de lignes de clients_src (source), de clients_cible (cible), et l'écart source moins cible.", solution: "SELECT (SELECT COUNT(*) FROM clients_src) AS source, (SELECT COUNT(*) FROM clients_cible) AS cible, (SELECT COUNT(*) FROM clients_src) - (SELECT COUNT(*) FROM clients_cible) AS ecart;", starter: "SELECT (SELECT COUNT(*) FROM clients_src) AS source,\n       \n", hint: "Une sous-requête (SELECT COUNT(*) FROM ...) par colonne, puis la soustraction des deux. Résultat attendu : 7, 4, 3 lignes manquantes à expliquer." }),
      () => ({ task: "Par filament (ordre alphabétique) : le nombre d'impressions vendues et le nombre d'invendues, en deux colonnes.", solution: "SELECT filament, SUM(CASE WHEN vendu = 1 THEN 1 ELSE 0 END) AS vendues, SUM(CASE WHEN vendu = 0 THEN 1 ELSE 0 END) AS invendues FROM impressions GROUP BY filament ORDER BY filament;", ordered: true, starter: "SELECT filament,\n       SUM(CASE WHEN vendu = 1 THEN 1 ELSE 0 END) AS vendues,\n       \nFROM impressions\n", hint: "SUM(CASE WHEN ... THEN 1 ELSE 0 END) compte les lignes qui respectent une condition : c'est le pivot de tous les rapports de contrôle." }),
      () => ({ task: "Contrôle de complétude : le pourcentage de clients de clients_src qui ont un email (arrondi à 1 décimale), dans une colonne taux.", solution: "SELECT ROUND(100.0 * COUNT(email) / COUNT(*), 1) AS taux FROM clients_src;", starter: "SELECT ROUND(100.0 * COUNT(email) / COUNT(*), 1) AS taux\nFROM \n", hint: "COUNT(email) ignore les NULL, COUNT(*) compte tout : leur rapport = le taux de remplissage, premier chiffre d'un rapport qualité. Résultat attendu : 85.7 (Willems n'a pas d'email)." }),
      () => ({ task: "Dédoublonnage avant migration : dans clients_src (email non vide), garde UN client par email, celui au plus petit id. Affiche id, nom, email, triés par id.", solution: "SELECT id, nom, email FROM (SELECT id, nom, email, ROW_NUMBER() OVER (PARTITION BY email ORDER BY id) AS rn FROM clients_src WHERE email IS NOT NULL) WHERE rn = 1 ORDER BY id;", ordered: true, starter: "SELECT id, nom, email FROM (\n  SELECT id, nom, email,\n         ROW_NUMBER() OVER (PARTITION BY email ORDER BY id) AS rn\n  FROM clients_src\n  WHERE email IS NOT NULL\n)\nWHERE \n", hint: "ROW_NUMBER() OVER (PARTITION BY email ORDER BY id) numérote 1, 2, 3… les lignes de chaque email : garde rn = 1, puis ORDER BY id. Résultat attendu : 4 lignes (1, 2, 3, 5), exactement le contenu de clients_cible : c'est la règle de dédoublonnage qu'a suivie la migration." }),
      () => ({ task: "Statut de migration ligne par ligne : pour chaque client de clients_src, id, nom et une colonne statut qui vaut 'migré' s'il existe dans clients_cible (même id), sinon 'absent'. Trié par id.", solution: "SELECT s.id, s.nom, CASE WHEN c.id IS NULL THEN 'absent' ELSE 'migré' END AS statut FROM clients_src s LEFT JOIN clients_cible c ON c.id = s.id ORDER BY s.id;", ordered: true, starter: "SELECT s.id, s.nom,\n       CASE WHEN c.id IS NULL THEN 'absent' ELSE 'migré' END AS statut\nFROM clients_src s\n", hint: "LEFT JOIN clients_cible c ON c.id = s.id garde TOUTES les lignes de la source : quand la cible n'a pas la ligne, c.id vaut NULL, et le CASE écrit 'absent'. Résultat attendu : 7 lignes, dont 3 absentes (4, 6, 7). C'est le rapport ligne à ligne qu'on joint à un PV de recette." }),
      () => ({ task: "Somme de contrôle de migration : une ligne pour clients_src et une pour clients_cible (UNION ALL), avec 4 colonnes : tbl ('source' ou 'cible'), lignes (COUNT(*)), somme_id (SUM(id)) et emails (nombre d'emails distincts).", solution: "SELECT 'source' AS tbl, COUNT(*) AS lignes, SUM(id) AS somme_id, COUNT(DISTINCT email) AS emails FROM clients_src UNION ALL SELECT 'cible', COUNT(*), SUM(id), COUNT(DISTINCT email) FROM clients_cible;", starter: "SELECT 'source' AS tbl, COUNT(*) AS lignes, SUM(id) AS somme_id, COUNT(DISTINCT email) AS emails\nFROM clients_src\nUNION ALL\nSELECT \n", hint: "Même SELECT sur clients_cible avec 'cible' en 1re colonne. Regarde le résultat : 4 emails distincts des deux côtés, mais 7 lignes contre 4 et somme 28 contre 11. Un seul contrôle ne suffit jamais, c'est le trio lignes + somme + distincts qui trahit l'écart." })
    ];
    const c = pickOne(T)();
    return { id: "rnd", gen: "sql", title: "Défi aléatoire", base: "Un défi tiré au hasard sur les tables d'exemple. Touche « Voir les tables » si tu as un doute.", ...c };
  }

  // ---------- Lecture Python infinie : « que va afficher ce code ? » ----------
  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pyList = arr => "[" + arr.map(x => typeof x === "string" ? `'${x}'` : x).join(", ") + "]";
  function randomPy() {
    const T = [
      () => { const a = ri(2, 9), b = ri(2, 9); return { code: `a = ${a}\nb = ${b}\nprint(a + b * 2)`, good: a + b * 2, bad: [(a + b) * 2, a + b], explain: "Comme en maths et en SQL : la multiplication passe avant l'addition." }; },
      () => { const m = ["Gand", "Liège", "Namur", "Mons", "Bruges"].sort(() => Math.random() - .5).slice(0, 4), i = ri(0, 3); return { code: `villes = ${pyList(m)}\nprint(villes[${i}])`, good: m[i], bad: [m[(i + 1) % 4], m[(i + 3) % 4]], explain: `Python compte à partir de 0 : villes[0] est ${m[0]}.` }; },
      () => { const n = ri(2, 5), l = Array.from({ length: n }, () => ri(1, 9)); return { code: `notes = ${pyList(l)}\nnotes.append(${ri(1, 9)})\nprint(len(notes))`, good: n + 1, bad: [n, n + 2], explain: "append ajoute un élément, len compte : comme un COUNT(*) après un INSERT." }; },
      () => { const l = Array.from({ length: 5 }, () => ri(1, 20)), t = ri(5, 15); const f = x => pyList(l.filter(x)); return { code: `nums = ${pyList(l)}\nprint([n for n in nums if n > ${t}])`, good: f(n => n > t), bad: [f(n => n <= t), f(n => n >= t + 3)], explain: `On garde les nombres strictement plus grands que ${t} : ton WHERE.` }; },
      () => { const w = ["ki", "do", "ha"][ri(0, 2)], k = ri(2, 4); return { code: `print("${w}" * ${k})`, good: w.repeat(k), bad: [w + k, w.repeat(k + 1)], explain: "Un texte multiplié par un nombre est répété." }; },
      () => { const l = Array.from({ length: 4 }, () => ri(1, 15)), s = l.reduce((x, y) => x + y, 0); return { code: `total = 0\nfor n in ${pyList(l)}:\n    total += n\nprint(total)`, good: s, bad: [s - l[3], l[3]], explain: "La boucle additionne chaque valeur : c'est un SUM()." }; },
      () => { const v = ["Hélécine", "Iwama", "Tokyo"][ri(0, 2)], n = ["Mosho", "Uke", "Tori"][ri(0, 2)]; return { code: `c = {"nom": "${n}", "ville": "${v}"}\nprint(c["ville"])`, good: v, bad: [n, "ville"], explain: "On lit la valeur de la clé \"ville\", comme une colonne d'une ligne." }; },
      () => { const x = ri(1, 20), t = ri(5, 15); return { code: `x = ${x}\nif x > ${t}:\n    print("grand")\nelse:\n    print("petit")`, good: x > t ? "grand" : "petit", bad: [x > t ? "petit" : "grand", "grand petit"], explain: `${x} > ${t} est ${x > t ? "vrai" : "faux"}, donc on passe dans le ${x > t ? "if" : "else"}.` }; },
      () => { const k = ["email", "ville", "tel"][ri(0, 2)], v = { email: "a@b.be", ville: "Wavre", tel: null }; const has = k !== "tel"; return { code: `client = {"nom": "Maes", "email": "a@b.be", "ville": "Wavre"}\nprint(client.get("${k}", "inconnu"))`, good: has ? v[k] : "inconnu", bad: has ? ["inconnu", k] : ["None", "Une erreur"], explain: has ? `La clé "${k}" existe : get renvoie sa valeur.` : `La clé "tel" n'existe pas : get renvoie la valeur par défaut, sans planter. C'est ton COALESCE(tel, 'inconnu') en SQL.` }; },
      () => { const s = ["  Data ", " AIKIDO", "Sql  "][ri(0, 2)]; return { code: `txt = "${s}"\nprint(txt.strip().lower())`, good: s.trim().toLowerCase(), bad: [s.trim(), s.toLowerCase()], explain: "strip enlève les espaces autour, lower met en minuscules : un nettoyage de données classique." }; },
      () => { const pool = ["12", "7", "30", "x", "n/a", "4,5", "8"].sort(() => Math.random() - .5).slice(0, 4), bad = pool.filter(v => !/^[0-9]+$/.test(v)).length; return { code: `rejets = 0\nfor v in ${pyList(pool)}:\n    try:\n        int(v)\n    except ValueError:\n        rejets += 1\nprint(rejets)`, good: bad, bad: [4 - bad, 4], explain: `int() plante sur une valeur qui n'est pas un entier ("x", "n/a", "4,5" avec sa virgule) : except attrape l'erreur et on compte un rejet au lieu de tout arrêter. Ici ${bad} rejet(s), comme ta table de rejets dans une migration.` }; },
      () => { const a = ri(1, 9) * 10 + ri(1, 9), b = ri(1, 9), conv = Math.random() < .5; return { code: conv ? `a = "${a}"\nb = "${b}"\nprint(int(a) + int(b))` : `a = "${a}"\nb = "${b}"\nprint(a + b)`, good: conv ? a + b : `${a}${b}`, bad: conv ? [`${a}${b}`, "Une erreur"] : [a + b, "Une erreur"], explain: conv ? "int() transforme le texte en nombre : on additionne vraiment. C'est ton CAST(col AS INT) en SQL." : "Entre guillemets, ce sont des textes : + les colle bout à bout. Un CSV lu sans conversion donne ce piège, d'où le CAST en SQL ou int() en Python." }; },
      () => { const base = Array.from({ length: 4 }, () => ri(100, 109)), ids = [...base, base[ri(0, 3)], base[ri(0, 3)]].sort(() => Math.random() - .5), u = new Set(ids).size; return { code: `ids = ${pyList(ids)}\nprint(len(ids) - len(set(ids)))`, good: ids.length - u, bad: [u, ids.length], explain: `set() garde chaque valeur une seule fois : len(set(ids)) = ${u}, c'est ton COUNT(DISTINCT id). La différence avec len(ids) donne le nombre de doublons à traiter avant la migration (ici ${ids.length - u}).` }; },
      () => { const pool = ["PLA", "PETG", "TPU"], fs = Array.from({ length: 6 }, () => pickOne(pool)), k = pickOne([...new Set(fs)]), n = fs.filter(x => x === k).length; return { code: `compte = {}\nfor f in ${pyList(fs)}:\n    compte[f] = compte.get(f, 0) + 1\nprint(compte["${k}"])`, good: n, bad: [fs.length, n + 1], explain: `compte.get(f, 0) donne le compteur actuel (0 la première fois), et on ajoute 1 à chaque passage : le dictionnaire finit par compter chaque filament. "${k}" apparaît ${n} fois. C'est exactement SELECT filament, COUNT(*) FROM impressions GROUP BY filament.` }; },
      () => { const map = pickOne([{ M: "Monsieur", F: "Madame" }, { BE: "Belgique", FR: "France" }, { A: "Actif", R: "Résilié" }]), keys = Object.keys(map), k = pickOne([...keys, "X", "??"]), good = k in map ? map[k] : "INCONNU"; return { code: `mapping = {${keys.map(x => `'${x}': '${map[x]}'`).join(", ")}}\ncode = '${k}'\nprint(mapping.get(code, 'INCONNU'))`, good, bad: k in map ? ["INCONNU", "Une erreur"] : [k, "Une erreur"], explain: k in map ? `.get(code, 'INCONNU') cherche la clé '${k}' dans le dictionnaire : elle existe, donc on obtient sa valeur, ${good}. C'est ta table de mapping source → cible.` : `La clé '${k}' n'est pas dans le dictionnaire : au lieu de planter (comme mapping['${k}'] le ferait), .get renvoie la valeur par défaut 'INCONNU'. C'est le COALESCE du SQL, et le bon réflexe pour repérer les codes non mappés d'une migration.` }; },
      () => { const pool = ["'a@mail.be'", "'b@mail.be'", "'c@mail.be'", "''", "None", "None", "''"], vals = pool.sort(() => Math.random() - .5).slice(0, 5), filled = vals.filter(v => v.length > 2 && v !== "None").length, notNone = vals.filter(v => v !== "None").length; return { code: `emails = [${vals.join(", ")}]\nprint(len([e for e in emails if e]))`, good: filled, bad: [...new Set([notNone, vals.length, filled + 1, Math.max(0, filled - 1)].filter(x => x !== filled))].slice(0, 2), explain: `if e garde seulement les valeurs « vraies » : None ET le texte vide '' sont écartés. Ici ${filled} email(s) vraiment rempli(s) sur ${vals.length}. Piège de migration : en SQL, COUNT(email) ignore NULL mais compte '' comme rempli, d'où un taux de complétude trop optimiste si tu ne filtres pas aussi email <> ''.` }; },
      () => { const v = [...new Set(Array.from({ length: 7 }, () => ri(10, 99)))].slice(0, 5), k = ri(2, 3), desc = [...v].sort((x, y) => y - x), asc = [...v].sort((x, y) => x - y); return { code: `ventes = ${pyList(v)}\nprint(sorted(ventes, reverse=True)[:${k}])`, good: pyList(desc.slice(0, k)), bad: [pyList(asc.slice(0, k)), pyList(v.slice(0, k))], explain: `sorted(..., reverse=True) trie du plus grand au plus petit, puis [:${k}] garde les ${k} premiers : c'est ton ORDER BY ventes DESC LIMIT ${k}, le « top ${k} » de tout rapport.` }; },
    ];
    let c, opts;
    do { c = pickOne(T)(); opts = [String(c.good), ...c.bad.map(String)]; } while (new Set(opts).size < 3);
    return { id: "rndpy", gen: "py", quiz: true, title: "Lecture Python", base: "Lis le code et devine ce qu'il affiche.", code: c.code, q: "Qu'affiche ce code ?", options: opts, answer: 0, explain: c.explain };
  }

  // ---------- Voies du code : grades, niveaux, examens de passage ----------
  const gradeState = (a, g) => {
    const done = g.lessons.filter(l => a.done[l.id]).length;
    const t = L[g.key];
    return { done, total: g.lessons.length, passed: !!(a.exams || {})[g.key], open: !locked(a, t) };
  };
  function cursusCards(a) {
    const ids = Object.keys(CU).filter(id => !CU[id].lang);
    if (!ids.length) return "";
    return `<p class="fsub" style="margin:4px 4px 8px">Voies du code · lire, compléter, écrire · un examen de passage par grade</p><div class="voies">${ids.map(cid => {
      const c = CU[cid], st = c.grades.map(g => gradeState(a, g));
      const cur = st.findIndex(s => !s.passed), master = cur < 0, g = c.grades[master ? c.grades.length - 1 : cur], s = st[master ? st.length - 1 : cur];
      return `<div class="voie" data-voie="${cid}" style="--c:var(${master ? "--accent" : g.color})">
        <div class="vhead"><span class="kanji">${master ? "皆" : esc(c.kanji)}</span><h4>${esc((s => s[0].toUpperCase() + s.slice(1))(c.name.replace(/^Voie (du |de l'|des |de la |de )/, "")))}</h4></div>
        <p class="vg">${master ? `${c.diploma} Maître` : `${c.grades.map((x, n) => st[n].passed ? "✓" : n === cur ? x.kanji : "·").join(" ")} · ${esc(g.verb)}`}</p>
        ${master ? "" : `<div class="mini"><i style="width:${s.done / s.total * 100}%"></i></div><p class="vs">${s.done === s.total ? "📜 Examen prêt" : `${s.done}/${s.total} · ${esc(g.name)}`}</p>`}
      </div>`;
    }).join("")}</div>`;
  }
  // v8.9 « Progrès offert » (endowed progress, version HONNÊTE) : une barre neuve démarre avec un VRAI pas déjà fait
  // (grade précédent réussi, fiche du Cours lue, voie ouverte), affiché comme 1re case cochée. Jamais de faux pourcentage :
  // si ce pas n'est pas fait, la case reste vide et devient une action courte. Aucune récompense ni règle de grade ne change.
  const COURS_OF = cid => (window.COURS_DATA || {})[cid];
  function ficheSeen(cid, lv) { const V = COURS_OF(cid), seen = (window.APP.store.coursSeen || {}); if (!V) return null;
    const F = V.fiches.filter(f => lv == null || f.lv === lv); return F.length ? { f: F[0], i: V.fiches.indexOf(F[0]), ok: F.some(f => seen[f.id]) } : null; }
  function epBar(o) {
    const seg = [!!o.gift.ok, ...o.steps.map(Boolean)], n = seg.filter(Boolean).length, m = seg.length;
    return `<div class="ep${o.gift.ok ? " gifted" : ""}" role="progressbar" aria-valuemin="0" aria-valuemax="${m}" aria-valuenow="${n}" aria-label="${esc(o.aria || "Progression")}">
      <div class="ep-seg">${seg.map((x, i) => `<i class="${x ? "on" : ""}${i === 0 ? " gift" : ""}"${i === 0 ? ` title="${esc(o.gift.t)}"` : ""}></i>`).join("")}</div>
      <p class="ep-l"><span class="ep-gift ${o.gift.ok ? "ok" : ""}">${o.gift.ok ? "✓" : "○"} ${esc(o.gift.t)}</span><span class="ep-n">${n}/${m} ${esc(o.unit || "étapes")}${o.sub ? " · " + esc(o.sub) : ""}</span></p>
      ${!o.gift.ok && o.gift.btn ? `<button class="btn ghost ep-go">${esc(o.gift.btn)}</button>` : ""}</div>`;
  }
  // Le 1er pas d'un grade : le grade d'avant (toujours réussi s'il est ouvert), sinon la fiche du Cours, sinon la voie ouverte.
  function gradeGift(cid, gi) {
    const c = CU[cid];
    if (gi > 0) return { t: `Grade ${c.grades[gi - 1].name} réussi` , ok: true };
    const fs = ficheSeen(cid);
    if (fs) return { t: "Cours lu", ok: fs.ok, btn: "📖 Lire la 1re fiche du Cours (5 min)", go: () => window.COURS && window.COURS.open(cid, fs.i) };
    return { t: "Voie ouverte", ok: true };
  }
  function openVoie(cid, root, gsel, opt) {
    const a = A(), c = CU[cid];
    if (cid === "py" || cid === "sql") preload(cid); // v8.7 : le moteur se prépare pendant que tu lis
    const st = c.grades.map(g => gradeState(a, g));
    const gi = gsel != null ? gsel : Math.max(0, st.findIndex(s => !s.passed) < 0 ? c.grades.length - 1 : st.findIndex(s => !s.passed));
    const g = c.grades[gi], s = st[gi], t = L[g.key];
    const tried = (a.examTry || {})[g.key] === window.APP.today;
    const drillBtn = !s.passed && s.done >= s.total && g.exam.kind === "quiz" ? `<button class="btn ghost" id="drill">🥋 Entraînement d'examen · questions inédites, avec correction${(a.examFail || {})[g.key] ? ` · dernier essai ${a.examFail[g.key].s}/${g.exam.items.length}` : ""}</button>` : "";
    const examBtn = s.passed ? `<div class="result win"><h3>Grade obtenu ✓</h3><p>${esc(g.name)} · ${esc(g.verb)}, réussi le ${esc(a.exams[g.key].d.split("-").reverse().join("/"))}${a.exams[g.key].s != null ? ` avec ${a.exams[g.key].s}/${g.exam.items.length}` : ""}.</p></div>`
      : s.done < s.total ? `<p class="note">📜 Examen de passage : se débloque quand les ${s.total} leçons sont réussies (${s.done}/${s.total}).</p>`
      : tried && g.exam.kind === "quiz" ? `<p class="note">📜 Examen tenté aujourd'hui${(a.examFail || {})[g.key] && a.examFail[g.key].d === window.APP.today ? ` (${a.examFail[g.key].s}/${g.exam.items.length})` : ""}. Comme un vrai passage de grade, tu peux le retenter demain. En attendant, entraîne-toi ci-dessous.</p>${trapsHtml(g)}${drillBtn}${(a.retryDay || {})[g.key] !== window.APP.today ? `<button class="btn ghost" id="retry" ${a.ryo >= RETRY_PRICE ? "" : "disabled"}>🎟 Seconde chance aujourd'hui · ${RETRY_PRICE} ryō</button>` : ""}`
      : `${trapsHtml(g)}${g.exam.kind === "quiz" && !drillOk(a, g) ? `<p class="note">🧭 Conseil du sensei : passe d'abord un entraînement à ${g.exam.pass}/${g.exam.items.length} ou plus${(a.drillLog || {})[g.key] ? ` (meilleur : ${a.drillLog[g.key].best})` : ""}. Le vrai examen ensuite, à froid : c'est la preuve que tu sais, pas un coup de chance.</p>` : ""}${drillBtn}<button class="btn big" id="exam">🏆 ${g.exam.kind === "quiz" && window.ISLES ? `Défier ${esc(window.ISLES.champ(cid).n)}` : "Passer l'examen"} · ${g.exam.kind === "quiz" ? `${g.exam.pass}/${g.exam.items.length} pour réussir` : `${g.exam.items.length} scripts à réussir`}</button>`;
    let idx = 0; const gift = gradeGift(cid, gi);
    window.APP.open(`<div class="tagline"><span class="kanji">${c.kanji}</span>${esc(c.name)}</div>
      <div class="gtabs">${c.grades.map((x, n) => `<button data-g="${n}" class="${n === gi ? "on" : ""}" style="--c:var(${x.color})">${st[n].passed ? "✓" : st[n].open ? x.kanji : "🔒"} ${esc(x.name)}</button>`).join("")}</div>
      <h3>${esc(g.name)} · ${esc(g.verb)}</h3><p>${esc(g.intro)}</p>
      ${s.open ? epBar({ gift: gift, aria: `Progression du grade ${g.name}`, sub: `${s.done}/${s.total} leçons`, steps: [...g.levels.map((_, n) => g.lessons.filter(l => l.lv === n + 1).every(l => a.done[l.id])), s.passed] }) : ""}
      ${!s.open ? `<p class="note">🔒 Réussis d'abord l'examen du grade ${esc(c.grades[gi - 1].name)}.</p>` : g.levels.map((lvName, n) => {
        const ls = g.lessons.map((l, i) => ({ l, i })).filter(x => x.l.lv === n + 1);
        const ok = ls.every(x => a.done[x.l.id]);
        return `<p class="lvhead ${ok ? "ok" : ""}">${ok ? "✓" : n + 1} · Niveau ${n + 1} · ${esc(lvName)}</p>` + ls.map(({ l, i }) => {
          const unlocked = i === 0 || a.done[g.lessons[i - 1].id];
          return `<div class="row lesson ${unlocked ? "" : "locked"}" data-l="${i}" style="--c:var(${g.color})">
            <span class="kanji">${a.done[l.id] ? "済" : ++idx}</span><div style="flex:1"><h4>${esc(l.title)}</h4></div><span class="chev">${unlocked ? "›" : "🔒"}</span></div>`;
        }).join("");
      }).join("") + examBtn}
      ${c.lang ? `<h3 style="margin-top:20px">Tes cartes de mots</h3><p class="fsub">Les mots des leçons réussies rejoignent tes cartes de révision espacée.</p>
        <button class="btn" id="cards">🔁 Réviser 5 cartes</button>${cid === "nl" ? `<button class="btn ghost" id="meet">💼 Néerlandais de réunion data</button>` : ""}<button class="btn ghost" id="words">Tous les mots</button>` : ""}`, g.color);
    const cb = document.querySelector("#sheet-body #cards"); if (cb) cb.onclick = () => window.LANG.session(cid);
    const mb = document.querySelector("#sheet-body #meet"); if (mb) mb.onclick = () => window.LANG.session(cid, "Réunion data");
    const wb = document.querySelector("#sheet-body #words"); if (wb) wb.onclick = () => window.LANG.list(cid);
    { const eg = document.querySelector("#sheet-body .ep-go"); if (eg && gift.go) eg.onclick = () => { window.APP.track("ep:" + cid); gift.go(); }; }
    document.querySelectorAll("#sheet-body [data-g]").forEach(b => b.onclick = () => openVoie(cid, root, +b.dataset.g));
    document.querySelectorAll("#sheet-body [data-l]").forEach(el => el.onclick = () => { if (!el.classList.contains("locked")) openLesson(g.key, +el.dataset.l, root); });
    const ex = document.querySelector("#sheet-body #exam");
    if (ex) ex.onclick = () => g.exam.kind === "quiz" ? examQuiz(cid, gi, root) : examWrite(cid, gi, root);
    const rt = document.querySelector("#sheet-body #retry");
    if (rt) rt.onclick = () => { const a2 = A(); if (a2.ryo < RETRY_PRICE) return; a2.ryo -= RETRY_PRICE; a2.retryDay = a2.retryDay || {}; a2.retryDay[g.key] = window.APP.today; delete a2.examTry[g.key]; save(); window.APP.track("retry:" + g.key); openVoie(cid, root, gi); };
    const dr = document.querySelector("#sheet-body #drill");
    if (dr) dr.onclick = () => examDrill(cid, gi, root);
    // v8.0 (João : « je dois redescendre toute la liste ») : leçons finies, examen pas encore passé = on descend tout de suite à l'examen.
    if (!s.passed && s.open && s.done >= s.total) { const tgt = ex || dr || document.querySelector("#sheet-body #retry"); if (tgt) setTimeout(() => tgt.scrollIntoView({ block: "center", behavior: "smooth" }), 120); }
    if (opt && opt.exam && ex) ex.click();
  }
  // Entraînement d'examen : questions inédites du grade (g.drill) + leçons du grade tirées au hasard, avec correction, sans limite.
  // v5.9 (demandé par João) : correction complète à la fin d'un examen ou d'un entraînement, erreurs d'abord.
  function recapHtml(log) {
    const L = log.slice().sort((x, y) => x.ok - y.ok), bad = L.filter(r => !r.ok).length;
    return `<h2 class="section">Correction · ${bad ? `${bad} erreur${bad > 1 ? "s" : ""} à revoir` : "sans faute"} <span>正</span></h2>` + L.map(r => `<div class="crow ${r.ok ? "ok" : "ko"}">
      <p class="cq"><b>${r.ok ? "✓" : "✗"}</b> ${esc(r.l.q)}</p>${window.QCODE ? window.QCODE(r.l) : ""}${r.l.ex ? `<p class="fsub">${esc(r.l.ex)}</p>` : ""}
      ${r.ok ? `<p class="fsub">Ta réponse : <b>${esc(r.l.options[r.pick])}</b></p>` : `<p class="fsub">Ta réponse : <s>${esc(r.l.options[r.pick])}</s></p><p class="fsub">Bonne réponse : <b>${esc(r.l.options[r.l.answer])}</b></p>`}
      ${r.l.explain ? `<p class="note">${esc(r.l.explain)}</p>` : ""}</div>`).join("");
  }
  function drillOk(a, g) { const d = (a.drillLog || {})[g.key]; return !!(d && d.okN >= 1 && d.s >= g.exam.pass); }
  // Fiche « Les pièges de l'examen » (data/traps.js, généré et exécuté par tools/traps.py).
  function trapsHtml(g) {
    const T = (window.TRAPS || {})[g.key]; if (!T || !T.length) return "";
    return `<details class="extra traps"><summary>⚠️ Les ${T.length} pièges de cet examen · 2 min de lecture</summary>${T.map(t => `<div class="trap"><h4>${esc(t.t)}</h4><pre class="code">${esc(t.code)}</pre><p class="tout">→ <code>${esc(t.out)}</code></p><p class="fsub">${esc(t.r)}</p></div>`).join("")}</details>`;
  }
  function examDrill(cid, gi, root) {
    const c = CU[cid], g = c.grades[gi], LG = c.lang, mix = a => a.map(x => x).sort(() => Math.random() - .5);
    // v5.9 : chaque entraînement tire au hasard dans TOUT le stock (questions d'entraînement + leçons), pour varier.
    const pool = mix((g.drill || []).concat(g.lessons.filter(l => l.quiz)));
    const items = pool.filter((x, i) => pool.indexOf(x) === i).slice(0, g.exam.items.length);
    let n = 0, score = 0; const log = [];
    window.APP.track("drill:" + g.key);
    const show = () => {
      const IS = window.ISLES, CH = IS ? IS.champ(cid) : null, lost = n - score > items.length - g.exam.pass;
      if (n >= items.length || lost) {
        const ok = score >= g.exam.pass;
        { const a = A(); a.drillLog = a.drillLog || {}; const p = a.drillLog[g.key] || { n: 0, okN: 0, best: 0 };
          a.drillLog[g.key] = { d: window.APP.today, s: score, n: p.n + 1, okN: p.okN + (ok ? 1 : 0), best: Math.max(p.best, score) }; save(); }
        window.APP.open(`<div class="tagline"><span class="kanji">${g.kanji}</span>🥋 Entraînement · ${esc(g.name)}</div><h3>${score}/${items.length}</h3>
          <div class="result ${ok ? "win" : ""}"><p>${ok ? `Niveau examen atteint (il faut ${g.exam.pass}). ${(A().examTry || {})[g.key] === window.APP.today ? "Passe le vrai demain, à froid." : "Tu peux tenter le vrai maintenant."}` : `Il en faut ${g.exam.pass} au vrai examen. Relis les corrections et relance un entraînement : les questions changent.`}</p></div>
          ${recapHtml(log)}
          <button class="btn" id="again">🥋 Encore un</button><button class="btn ghost" id="back">Retour à la voie</button>`, g.color);
        document.querySelector("#sheet-body #again").onclick = () => examDrill(cid, gi, root);
        document.querySelector("#sheet-body #back").onclick = () => openVoie(cid, root, gi);
        return;
      }
      const l = items[n], order = l.options.map((_, j) => j).sort(() => Math.random() - .5);
      window.APP.open(`<div class="tagline"><span class="kanji">${g.kanji}</span>🥋 Entraînement · ${esc(g.name)} · ${n + 1}/${items.length}</div>
        <div class="mini"><i style="width:${n / items.length * 100}%"></i></div>
        ${window.QCODE ? window.QCODE(l) : ""}
        ${l.ex ? `<p class="word lx">${esc(l.ex)}</p>${l.exr ? `<p class="fsub" style="text-align:center">${esc(l.exr)}</p>` : ""}${LG ? `<button class="say big" data-sayx="${esc(l.ex)}">🔊 Écouter</button>` : ""}` : ""}
        ${l.want ? `<p class="fsub" style="margin-top:10px">Résultat attendu</p><pre class="codeblk want">${esc(l.want)}</pre>` : ""}
        <p class="task">${esc(l.q)}</p>
        <div class="opts ${l.want ? "codeopts" : ""}">${order.map(j => `<button class="opt" data-o="${j}">${esc(l.options[j])}</button>`).join("")}</div><div id="fb"></div>`, g.color);
      document.querySelectorAll("#sheet-body [data-sayx]").forEach(b => b.onclick = () => window.LANG && window.LANG.say(LG, b.dataset.sayx));
      document.querySelectorAll("#sheet-body [data-o]").forEach(b => b.onclick = () => {
        const good = +b.dataset.o === l.answer; if (good) score++; log.push({ l, pick: +b.dataset.o, ok: good });
        document.querySelectorAll("#sheet-body [data-o]").forEach(x => { x.disabled = true; if (+x.dataset.o === l.answer) x.classList.add("ok"); else if (x === b) x.classList.add("ko"); });
        const fb = document.querySelector("#sheet-body #fb");
        fb.innerHTML = `<p class="note">${good ? "✓ Juste." : "✗ Pas cette fois."} ${esc(l.explain || "")}</p><button class="btn" id="next">${n + 1 < items.length ? "Suivante" : "Résultat"}</button>`;
        fb.querySelector("#next").onclick = () => { n++; show(); };
      });
    };
    show();
  }
  function gradeWon(cid, gi, root, score) {
    const a = A(), c = CU[cid], g = c.grades[gi], today = window.APP.today;
    a.exams = a.exams || {};
    a.exams[g.key] = { d: today, s: score };
    if (a.xp[c.stat] != null) a.xp[c.stat] += 150; a.ryo += 250;
    save(); window.APP.markDone(c.lang || "code"); window.APP.track("exam:" + g.key);
    const last = gi === c.grades.length - 1;
    if (window.MOSHO) window.MOSHO.fx("evolve", last ? `${c.diploma} Diplôme de maître` : `Grade ${g.name} obtenu !`, last ? (c.doneMsg || `${c.name} : tu écris du vrai code data`) : `Le grade ${c.grades[gi + 1].name} est ouvert`);
    return `<div class="result win"><h3>${last ? "Diplôme de maître !" : "Grade obtenu !"}</h3><p>${esc(g.name)} · ${esc(g.verb)} validé. ${a.xp[c.stat] != null ? "+150 XP, " : ""}+250 ryō.${last ? "" : ` Le grade ${esc(c.grades[gi + 1].name)} t'attend : ${esc(c.grades[gi + 1].verb.toLowerCase())}.`}</p></div>`;
  }
  function examQuiz(cid, gi, root) {
    const c = CU[cid], g = c.grades[gi], LG = c.lang;
    // v5.9 : examen varié, 12 questions tirées dans les questions d'examen ET d'entraînement, ordre et réponses mélangés.
    const fy = arr => { const o = arr.slice(); for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return o; }; // mélange sans biais
    const mixd = fy(g.exam.items.concat(g.drill || [])), items = mixd.filter((x, i) => mixd.indexOf(x) === i).slice(0, g.exam.items.length);
    let n = 0, score = 0; const log = [];
    // l'essai du jour ne compte qu'à la 1re réponse : ouvrir puis fermer l'examen ne le gâche pas
    const useTry = () => { const a0 = A(); a0.examTry = a0.examTry || {}; if (a0.examTry[g.key] !== window.APP.today) { a0.examTry[g.key] = window.APP.today; save(); } };
    let shownAt = 0;
    const show = () => {
      const IS = window.ISLES, CH = IS ? IS.champ(cid) : null, lost = n - score > items.length - g.exam.pass;
      if (n >= items.length || lost) {
        const ok = score >= g.exam.pass;
        if (!ok) { const af = A(); af.examFail = af.examFail || {}; af.examFail[g.key] = { d: window.APP.today, s: score }; save(); }
        const res = ok ? gradeWon(cid, gi, root, score) : `<div class="result"><h3>Pas encore</h3><p>${score}/${items.length}. Il en faut ${g.exam.pass}. Retente demain. D'ici là, l'entraînement d'examen (questions inédites, avec correction) est ouvert dans la voie.</p></div>`;
        window.APP.open(`<div class="tagline"><span class="kanji">${g.kanji}</span>🏆 ${CH ? esc(CH.n) : "Examen"} · ${esc(g.name)}</div>${IS ? IS.champHead(cid, g.name, score, n - score, g.exam.pass, items.length).replace("pk-field champ", "pk-field champ end") : ""}<h3>${ok ? `${CH ? esc(CH.n) + " est battu" : "Réussi"} ! ${score}/${items.length}` : `${lost && n < items.length ? "K.O. au tour " + n + " · " : ""}${score}/${n}`}</h3>${res}${recapHtml(log)}<button class="btn ghost" id="back">Retour à la voie</button>`, g.color);
        document.querySelector("#sheet-body #back").onclick = () => openVoie(cid, root, ok && gi + 1 < c.grades.length ? gi + 1 : gi);
        return;
      }
      const l = items[n], order = fy(l.options.map((_, j) => j)); shownAt = Date.now();
      window.APP.open(`<div class="tagline"><span class="kanji">${g.kanji}</span>🏆 ${CH ? `${esc(CH.n)} · ${esc(CH.t)}` : "Examen"} · ${esc(g.name)} · ${n + 1}/${items.length}</div>
        ${IS ? IS.champHead(cid, g.name, score, n - score, g.exam.pass, items.length) : `<div class="mini"><i style="width:${n / items.length * 100}%"></i></div>`}
        ${window.QCODE ? window.QCODE(l) : ""}
        ${l.ex ? `<p class="word lx">${esc(l.ex)}</p>${l.exr ? `<p class="fsub" style="text-align:center">${esc(l.exr)}</p>` : ""}${LG ? `<button class="say big" data-sayx="${esc(l.ex)}">🔊 Écouter</button>` : ""}` : ""}
        ${l.want ? `<p class="fsub" style="margin-top:10px">Résultat attendu</p><pre class="codeblk want">${esc(l.want)}</pre>` : ""}
        <p class="task">${esc(l.q)}</p>
        <div class="opts ${l.want ? "codeopts" : ""}">${order.map(j => `<button class="opt" data-o="${j}">${esc(l.options[j])}</button>`).join("")}</div>
        <p class="note">Une seule réponse par question. Chaque bonne réponse frappe le champion, chaque erreur te coûte des PV. La correction complète arrive à la fin.</p>`, g.color);
      document.querySelectorAll("#sheet-body [data-sayx]").forEach(b => b.onclick = () => window.LANG && window.LANG.say(LG, b.dataset.sayx));
      // un double toucher ne répond pas à la question suivante
      document.querySelectorAll("#sheet-body [data-o]").forEach(b => b.onclick = () => { if (Date.now() - shownAt < 350) return; if (n === 0) useTry(); const ok = +b.dataset.o === l.answer; if (ok) score++; log.push({ l, pick: +b.dataset.o, ok }); n++; show(); });
    };
    show();
  }
  function examWrite(cid, gi, root) {
    const a = A(), c = CU[cid], g = c.grades[gi], done = ((a.examW || {})[g.key]) || {};
    window.APP.open(`<div class="tagline"><span class="kanji">${g.kanji}</span>📜 Examen · ${esc(g.name)}</div>
      <h3>Examen de maître</h3><p>${g.exam.items.length} scripts, sans indice. Tu peux exécuter autant de fois que tu veux : comme au travail, c'est le test qui décide.</p>
      ${g.exam.items.map((x, n) => `<div class="row lesson" data-x="${n}" style="--c:var(${g.color})"><span class="kanji">${done[x.id] ? "済" : n + 1}</span><div style="flex:1"><h4>${esc(x.title)}</h4></div><span class="chev">›</span></div>`).join("")}
      <button class="btn ghost" id="back">Retour à la voie</button>`, g.color);
    document.querySelectorAll("#sheet-body [data-x]").forEach(el => el.onclick = () => openLesson(g.key, -1, root, g.exam.items[+el.dataset.x], { exam: { cid, gi } }));
    document.querySelector("#sheet-body #back").onclick = () => openVoie(cid, root, gi);
  }
  function examWriteOk(ex, id, root, out) {
    const a = A(), g = CU[ex.cid].grades[ex.gi];
    a.examW = a.examW || {}; a.examW[g.key] = a.examW[g.key] || {}; a.examW[g.key][id] = true; save();
    const n = g.exam.items.filter(x => a.examW[g.key][x.id]).length;
    out.innerHTML = n >= g.exam.items.length && !(a.exams || {})[g.key] ? gradeWon(ex.cid, ex.gi, root, n)
      : `<div class="result win"><h3>Script validé</h3><p>${n}/${g.exam.items.length} réussis.</p></div>`;
    out.insertAdjacentHTML("beforeend", `<button class="btn ghost" id="back">Retour à l'examen</button>`);
    out.querySelector("#back").onclick = () => examWrite(ex.cid, ex.gi, root);
  }

  // Exercice oral : il lit la phrase en français, la dit dans la langue, la reconnaissance vocale compare.
  const normTxt = s => String(s).toLowerCase().normalize("NFKC").replace(/[.,!?;:'"«»“”‘’、。！？「」\s-]/g, "");
  function similar(a, b) {
    a = normTxt(a); b = normTxt(b);
    if (!a || !b) return 0;
    let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
      const cur = [i];
      for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return 1 - prev[b.length] / Math.max(a.length, b.length);
  }
  function speakLesson(t, l, i, success) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const targets = [l.target, ...(l.alts || [])];
    window.APP.open(`<div class="tagline"><span class="kanji">${t.kanji}</span>${esc(t.name)} · ${i + 1}/${t.lessons.length} · 🗣 À l'oral</div>
      <h3>${esc(l.title)}</h3>
      ${l.base ? `<div class="base">${esc(l.base)}</div>` : ""}
      <p class="fsub" style="margin-top:12px">Dis à voix haute :</p><p class="word" style="font-size:22px">${esc(l.fr)}</p>
      <button class="btn big" id="mic" ${SR ? "" : "disabled"}>🎤 ${SR ? "Parler" : "Micro non disponible ici"}</button>
      <button class="btn ghost" id="reveal">${t.lang ? "Je ne sais pas encore : montre-moi et fais-moi écouter" : "Voir et écouter la réponse"}</button>${t.lang ? `<p class="note">Normal au début : écoute, répète deux fois, puis parle.</p>` : ""}
      <div id="out"></div>`, t.color);
    const out = document.querySelector("#sheet-body #out");
    const show = () => {
      out.innerHTML = `<p class="word lx">${esc(l.target)}</p>${l.r ? `<p class="fsub" style="text-align:center">${esc(l.r)}</p>` : ""}<button class="say big" id="sayt">🔊 Écouter</button>
        ${l.explain ? `<p style="margin-top:10px">${esc(l.explain)}</p>` : ""}
        <p class="note">Répète-la à voix haute deux fois, puis sois honnête avec toi-même :</p><button class="btn" id="selfok">Je l'ai dite correctement</button>`;
      const st = out.querySelector("#sayt"); st.onclick = () => window.LANG && window.LANG.say(t.lang, l.target); st.onclick();
      out.querySelector("#selfok").onclick = () => success();
    };
    document.querySelector("#sheet-body #reveal").onclick = show;
    const mic = document.querySelector("#sheet-body #mic");
    if (SR) mic.onclick = () => {
      const rec = new SR(); rec.lang = t.lang === "jp" ? "ja-JP" : "nl-BE"; rec.interimResults = false; rec.maxAlternatives = 5;
      mic.textContent = "🎤 Je t'écoute…"; mic.disabled = true;
      rec.onresult = e => {
        const heard = Array.from(e.results[0]).map(x => x.transcript);
        const best = Math.max(...heard.flatMap(h => targets.map(tg => similar(h, tg))));
        mic.disabled = false; mic.textContent = "🎤 Réessayer";
        if (best >= .75) { success(); out.insertAdjacentHTML("afterbegin", `<p class="note">J'ai entendu : « ${esc(heard[0])} » (${Math.round(best * 100)} %).</p><p class="word lx">${esc(l.target)}</p>`); }
        else { out.innerHTML = `<div class="result"><h3>Pas encore</h3><p>J'ai entendu : « ${esc(heard[0])} » (${Math.round(best * 100)} % de ressemblance, il en faut 75).</p></div><button class="btn ghost" id="rv2">Voir et écouter la réponse</button>`; out.querySelector("#rv2").onclick = show; }
      };
      rec.onerror = ev => { mic.disabled = false; mic.textContent = "🎤 Réessayer"; out.innerHTML = `<p class="note">Micro indisponible (${esc(ev.error)}). Utilise « Voir et écouter la réponse ».</p>`; };
      rec.onend = () => { if (mic.disabled) { mic.disabled = false; mic.textContent = "🎤 Réessayer"; } };
      try { rec.start(); } catch { mic.disabled = false; mic.textContent = "🎤 Réessayer"; }
    };
  }

  function openTrack(k, root) {
    const t = L[k], a = A();
    if (locked(a, t)) return window.APP.open(`<div class="tagline"><span class="kanji">${t.kanji}</span>${t.name}</div><h3>Pas encore</h3>
      <p>Ici, tu écris le code toi-même. Commence par « ${esc(L[t.requires].name)} » : tu y apprends à lire le code, pas à pas, avec des ponts vers le SQL. Ce parcours se débloque juste après.</p>
      <button class="btn" id="gobase">Aller à ${esc(L[t.requires].name)}</button>`, t.color), document.querySelector("#sheet-body #gobase").onclick = () => openTrack(t.requires, root);
    window.APP.open(`<div class="tagline"><span class="kanji">${t.kanji}</span>${t.name}</div>
      <h3>${t.name}</h3><p>${esc(t.intro)}</p>
      ${t.lessons.map((l, i) => {
        const unlocked = i === 0 || a.done[t.lessons[i - 1].id];
        return `<div class="row lesson ${unlocked ? "" : "locked"}" data-l="${i}" style="--c:var(${t.color});margin-top:10px">
          <span class="kanji">${a.done[l.id] ? "済" : i + 1}</span>
          <div style="flex:1"><h4>${esc(l.title)}</h4></div>
          <span class="chev">${unlocked ? "›" : "🔒"}</span></div>`;
      }).join("")}`, t.color);
    document.querySelectorAll("#sheet-body [data-l]").forEach(el => el.onclick = () => {
      if (el.classList.contains("locked")) return;
      openLesson(k, +el.dataset.l, root);
    });
  }

  // Bouton « précédent » : une leçon de voie revient à sa voie, pas à l'accueil.
  function openLesson(k, i, root, custom, mode) {
    const isle = window.APP.up && window.APP.up.isle, t = L[k]; // la voie avait été ouverte depuis une île : on garde le chemin
    openLesson0(k, i, root, custom, mode);
    if (t && t.cursus && !(mode && mode.review)) { const u = () => { openVoie(t.cursus, root, mode && mode.exam ? mode.exam.gi : undefined); if (isle) window.APP.up = isle; }; u.isle = isle; window.APP.up = u; }
  }
  function openLesson0(k, i, root, custom, mode) {
    const t = L[k], l = custom || t.lessons[i], review = !!(mode && mode.review);
    let out;
    window.APP.track("lesson:" + l.id);
    // v8.8 « Reprendre » (effet Zeigarnik) : la dernière leçon de voie ouverte et pas encore réussie, pour la carte « ↩ Reprendre » de La page.
    if (!custom && !review && !(mode && mode.exam) && t.cursus && !A().done[l.id]) { window.APP.store.resume = { k: "lesson", id: l.id, t: l.title || "", at: Date.now() }; window.APP.saveLocal(); }
    let fails = 0;
    const success = () => {
      if (mode && mode.exam) return examWriteOk(mode.exam, l.id, root, out);
      const a = A(), today = window.APP.today;
      const statName = t.stat === "data" ? "Data" : t.stat === "build" ? "Build" : "IA";
      const q = quest(a);
      const isQuest = !q.done && (custom ? q.random : q.id === l.id);
      let msg;
      if (review) {
        const r = a.rev[l.id] || { step: 0 }, step = (r.step || 0) + 1;
        if (step >= REV_STEPS.length) { delete a.rev[l.id]; msg = "Révision réussie : notion ancrée pour de bon ! +5 XP, +5 ryō."; }
        else { a.rev[l.id] = { due: addDays(today, REV_STEPS[step]), step }; msg = `Révision réussie : elle reviendra dans ${REV_STEPS[step]} jours. +5 XP, +5 ryō.`; }
        if (a.xp[t.stat] != null) a.xp[t.stat] += 5; a.ryo += 5;
      } else if (custom) {
        a.rnd = a.rnd && a.rnd.day === today ? a.rnd : { day: today, n: 0 };
        const xp = 15 * (isQuest ? 2 : 1);
        if (a.xp[t.stat] != null) a.xp[t.stat] += xp; a.ryo += 5; a.rnd.n++;
        msg = `+${xp} XP ${statName}, +5 ryō.`;
      } else {
        const first = !a.done[l.id];
        const isLang = a.xp[t.stat] == null;
        const boost = window.DAILY ? window.DAILY.arcBoost(t.cursus) : 1, gain = 30 * (isQuest ? 2 : 1) * boost;
        if (first && (window.APP.store.resume || {}).id === l.id) delete window.APP.store.resume;
        if (first) { a.done[l.id] = true; if (!isLang) a.xp[t.stat] += gain; a.ryo += 10; if (!isLang) a.rev[l.id] = { due: addDays(today, 1), step: 0 }; }
        msg = first ? (isLang ? "+10 ryō. Les mots de la leçon rejoignent tes cartes." : `+${gain} XP ${statName}${boost > 1 ? " (bonus de l'arc ×" + boost + ")" : ""}, +10 ryō. Les gros gains de ryō et les onigiri se gagnent au Combat du jour.`) : "Déjà validée : c'est de l'entraînement pur.";
      }
      if (isQuest && !review) { a.quest = { day: today, done: true }; msg = "Quête du jour accomplie, XP doublée ! " + msg; }
      save(); window.APP.markDone(t.lang || "code");
      // v8.1 (demandé par João) : un niveau (bloc de 3 leçons) fini = un combat sauvage sur ce bloc pour revalider, puis la suite.
      const lvL = !review && !custom && t.cursus && l.lv ? t.lessons.filter(x => x.lv === l.lv) : [];
      const blockOk = lvL.length && lvL.every(x => a.done[x.id]) && lvL[lvL.length - 1].id === l.id && window.ISLES;
      const blockBtn = blockOk ? `<button class="btn big" id="blockfight">⚔ Combat du bloc · revalide le niveau ${l.lv}</button>` : "";
      out.innerHTML = `<div class="result win"><h3>Réussi !</h3><p>${msg}</p></div>
        ${blockBtn}${review ? (dueList(a).length ? `<button class="btn" id="nextrev">Révision suivante · ${dueList(a).length}</button>` : `<p class="note">Révisions du jour terminées.</p>`)
          : custom ? `<button class="btn" id="again">Nouveau défi</button>` : t.lessons[i + 1] ? `<button class="btn" id="next">Leçon suivante</button>` : ""}<button class="btn ghost" id="toArena">${root ? "Vers l'arène" : "Fermer"}</button>`;
      const n = out.querySelector("#next"); if (n) { n.onclick = () => openLesson(k, i + 1, root); if (blockOk) n.className = "btn ghost"; }
      const bf = out.querySelector("#blockfight"); if (bf) bf.onclick = () => window.ISLES.battle(t.cursus, { lessons: lvL, next: () => t.lessons[i + 1] ? openLesson(k, i + 1, root) : openVoie(t.cursus, root), nextLabel: t.lessons[i + 1] ? "Leçon suivante · niveau " + (l.lv + 1) : "Retour à la voie" });
      const ag = out.querySelector("#again"); if (ag) ag.onclick = () => custom.gen === "py" ? openLesson("pybase", -1, root, randomPy()) : openLesson("sql", -1, root, randomSql());
      const nr = out.querySelector("#nextrev"); if (nr) nr.onclick = () => { const f = findLesson(dueList(a)[0]); openLesson(f.k, f.i, root, null, { review: true }); };
      out.querySelector("#toArena").onclick = () => { window.APP.close(); if (root) view(root); };
    };
    const fail = msg => {
      fails++;
      if (review && fails === 1) { const a = A(); a.rev[l.id] = { due: addDays(window.APP.today, 1), step: 0 }; save(); msg += " (Cette notion reviendra demain.)"; }
      out.innerHTML = `<div class="result"><h3>Pas encore</h3><p class="mono">${esc(msg)}</p>
        ${fails >= 1 && l.hint && !(mode && mode.exam) ? `<details><summary>Indice</summary><p class="mono">${esc(l.hint)}</p></details>` : ""}</div>${review && window.RECALL ? window.RECALL.review(l, t.cursus, { noBase: !!l.base }) : ""}`;
    };

    if (l.speak) { speakLesson(t, l, i, success); out = document.querySelector("#sheet-body #out"); return; }
    if (l.quiz) {
      const LG = t.lang;
      const order = l.options.map((_, j) => j).sort(() => Math.random() - .5);
      window.APP.open(`<div class="tagline"><span class="kanji">${t.kanji}</span>${review ? "🔁 Révision · " + esc(t.name) : custom ? "Défi aléatoire" : `${t.name} · ${i + 1}/${t.lessons.length}`}</div>
        <h3>${LG ? `Leçon ${i + 1}` : esc(l.title)}</h3>${review && window.RECALL ? window.RECALL.ctx(l, t.cursus) : ""}
        ${l.base ? `<div class="base">${esc(l.base)}</div>` : ""}
        ${window.QCODE ? window.QCODE(l) : ""}
        ${l.ex ? `<p class="word lx">${esc(l.ex)}</p>${l.exr ? `<p class="fsub" style="text-align:center">${esc(l.exr)}</p>` : ""}${LG ? `<button class="say big" data-sayx="${esc(l.ex)}">🔊 Écouter</button>` : ""}` : ""}
        ${l.want ? `<p class="fsub" style="margin-top:10px">Résultat attendu</p><pre class="codeblk want">${esc(l.want)}</pre>` : ""}
        <p class="task">${esc(l.q)}</p>
        <div class="opts ${l.want ? "codeopts" : ""}">${order.map(j => `<button class="opt" data-o="${j}">${esc(l.options[j])}</button>`).join("")}</div><div id="out"></div>`, t.color);
      out = document.querySelector("#sheet-body #out");
      document.querySelectorAll("#sheet-body [data-sayx]").forEach(b => b.onclick = () => window.LANG && window.LANG.say(LG, b.dataset.sayx));
      document.querySelectorAll("#sheet-body [data-o]").forEach(b => b.onclick = () => {
        if (b.parentElement.dataset.done) return;
        const ok = +b.dataset.o === l.answer;
        b.classList.add(ok ? "ok" : "ko");
        if (ok) b.parentElement.dataset.done = 1;
        if (ok) { success(); out.insertAdjacentHTML("afterbegin", `<p style="margin-top:12px">${LG ? `<b>${esc(l.title)}</b> · ` : ""}${esc(l.explain)}</p>`); }
        else fail("Relis bien les options.");
      });
      return;
    }

    const lang = t.runner || k;
    window.APP.open(`<div class="tagline"><span class="kanji">${t.kanji}</span>${mode && mode.exam ? "📜 Examen de passage · " + esc(t.name) : review ? "🔁 Révision · " + esc(t.name) : custom ? "Défi aléatoire" : `${t.name} · ${i + 1}/${t.lessons.length}`}</div>
      <h3>${esc(l.title)}</h3>${review && !(mode && mode.exam) && window.RECALL ? window.RECALL.ctx(l, t.cursus) : ""}
      ${l.base ? `<div class="base">${esc(l.base).replace(/\n/g, "<br>")}</div>` : ""}
      <p class="task"><b>Mission :</b> ${esc(l.task)}</p>
      <textarea id="code" class="code" rows="9" spellcheck="false" autocapitalize="off" autocorrect="off">${esc(l.starter)}</textarea>
      <button class="btn" id="run">▶ Exécuter</button>
      ${lang === "sql" ? `<button class="btn ghost" id="tables">Voir les tables</button>` : ""}
      <div id="out"></div>`, t.color);
    out = document.querySelector("#sheet-body #out");
    const code = document.querySelector("#sheet-body #code");
    code.addEventListener("keydown", e => { if (e.key === "Tab") { e.preventDefault(); const s = code.selectionStart; code.setRangeText("  ", s, code.selectionEnd, "end"); } });
    const tb = document.querySelector("#sheet-body #tables");
    if (tb) tb.onclick = async () => {
      out.innerHTML = engReady("sql") ? `<p class="note">Chargement…</p>` : waitHtml("sql");
      try {
        const db = await sqlDb(l.seed);
        const names = l.seed ? [...l.seed.matchAll(/CREATE TABLE\s+(\w+)/gi)].map(m => m[1]) : ["anime", "impressions", "clients_src", "clients_cible"];
        out.innerHTML = names.map(n => `<p class="mono" style="margin-top:12px"><b>${n}</b></p>` + table(db.exec(`SELECT * FROM ${n}`)[0])).join("");
      } catch (e) { out.innerHTML = `<p class="note">Impossible de charger SQL : ${esc(e.message)}</p>`; }
    };
    document.querySelector("#sheet-body #run").onclick = async () => {
      out.innerHTML = engReady(lang) ? `<p class="note">Exécution…</p>` : waitHtml(lang);
      try {
        if (lang === "sql") {
          const db = await sqlDb(l.seed);
          let res;
          try { res = db.exec(code.value); } catch (e) { return fail(e.message); }
          const got = res[res.length - 1];
          const exp = (await sqlDb(l.seed)).exec(l.solution)[0];
          const norm = r => {
            const rows = (r ? r.values : []).map(row => JSON.stringify(row.map(v => typeof v === "number" ? Math.round(v * 100) / 100 : v)));
            return l.ordered ? rows.join("|") : rows.sort().join("|");
          };
          const view = table(got);
          if (norm(got) === norm(exp)) { success(); out.insertAdjacentHTML("afterbegin", view); }
          else {
            let msg = "Ta requête ne renvoie rien.";
            if (got) {
              const rows = r => (r ? r.values : []).map(row => JSON.stringify(row.map(v => typeof v === "number" ? Math.round(v * 100) / 100 : v)));
              const g = rows(got), e = rows(exp);
              const extra = g.filter(x => !e.includes(x)).length, missing = e.filter(x => !g.includes(x)).length;
              const ncol = got.columns.length, ecol = exp ? exp.columns.length : 0;
              if (ncol !== ecol) msg = `Tu affiches ${ncol} colonne${ncol > 1 ? "s" : ""}, il en faut ${ecol}.`;
              else if (!extra && !missing && g.length === e.length) msg = "Les bonnes lignes, mais pas dans le bon ordre.";
              else msg = `Tu as ${g.length} ligne${g.length > 1 ? "s" : ""}, il en faut ${e.length}.` + (extra ? ` ${extra} en trop : relis bien la condition (strictement ? égal ?).` : "") + (missing ? ` ${missing} manquante${missing > 1 ? "s" : ""}.` : "");
            }
            fail(msg); out.insertAdjacentHTML("beforeend", view);
          }
        } else if (lang === "py") {
          const py = await pyodide();
          if (l.pkgs) { out.innerHTML = `<p class="note">Chargement de ${esc(l.pkgs.join(", "))} (une seule fois, ~15 s)…</p>`; await py.loadPackage(l.pkgs); }
          let printed = "";
          py.setStdout({ batched: s => printed += s + "\n" });
          const ns = py.globals.get("dict")();
          try { py.runPython(code.value + "\n" + l.tests, { globals: ns }); success(); }
          catch (e) {
            const m = String(e.message || e).trim().split("\n").filter(Boolean);
            fail(m.some(x => x.startsWith("AssertionError")) ? "Un test échoue : le résultat n'est pas celui attendu." : m[m.length - 1]);
          } finally { ns.destroy(); }
          if (printed) out.insertAdjacentHTML("beforeend", `<pre class="mono">${esc(printed)}</pre>`);
        } else {
          const logs = [];
          const eq = (got, exp) => { if (JSON.stringify(got) !== JSON.stringify(exp)) throw new Error(`Attendu ${JSON.stringify(exp)}, obtenu ${JSON.stringify(got)}`); };
          const con = { log: (...x) => logs.push(x.map(v => typeof v === "string" ? v : JSON.stringify(v)).join(" ")) };
          try { new Function("eq", "console", code.value + "\n" + l.tests)(eq, con); success(); }
          catch (e) { fail(e.message); }
          if (logs.length) out.insertAdjacentHTML("beforeend", `<pre class="mono">${esc(logs.join("\n"))}</pre>`);
        }
      } catch (e) { out.innerHTML = `<p class="note">Problème de chargement (connexion ?) : ${esc(e.message)}</p>`; }
    };
  }

  function table(r) {
    if (!r) return `<p class="note">Aucune ligne.</p>`;
    return `<div class="scroll"><table class="res"><tr>${r.columns.map(c => `<th>${esc(c)}</th>`).join("")}</tr>
      ${r.values.slice(0, 30).map(v => `<tr>${v.map(x => `<td>${x === null ? "<i>NULL</i>" : esc(x)}</td>`).join("")}</tr>`).join("")}</table></div>`;
  }

  // ---------- Moteurs ----------
  const loadScript = src => new Promise((ok, ko) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = () => ko(new Error("script " + src)); document.head.appendChild(s); });
  let SQL;
  // v8.7 « Lois UX » (seuil de Doherty) : un seul chargement par moteur (promesse partagée entre le préchargement et le clic),
  // état lisible (idle, loading, ready, error) pour montrer tout de suite « Python se prépare… » au lieu d'un bouton figé.
  const ENG = { py: { st: window._py ? "ready" : "idle", p: null, t0: 0 }, sql: { st: "idle", p: null, t0: 0 } };
  function loadEngine(k) {
    const e = ENG[k];
    if (k === "py" && window._py) { e.st = "ready"; return Promise.resolve(window._py); }
    if (k === "sql" && SQL) { e.st = "ready"; return Promise.resolve(SQL); }
    if (!e.p) {
      e.st = "loading"; e.t0 = Date.now();
      const go = k === "py"
        ? (async () => { if (!window.loadPyodide) await loadScript(PYO + "pyodide.js"); window._py = await window.loadPyodide({ indexURL: PYO }); return window._py; })()
        : (async () => { if (!window.initSqlJs) await loadScript(SQLJS + "sql-wasm.js"); SQL = await window.initSqlJs({ locateFile: f => SQLJS + f }); return SQL; })();
      e.p = go.then(v => { e.st = "ready"; return v; }, err => { e.st = "error"; e.p = null; throw err; });
    }
    return e.p;
  }
  async function sqlDb(seed) {
    if (!SQL) await loadEngine("sql");
    const db = new SQL.Database(); db.exec(window.SQL_SEED); if (seed) db.exec(seed); return db;
  }
  async function pyodide() {
    if (!window._py) await loadEngine("py");
    return window._py;
  }
  const engKind = k => (k === "py" || k === "python") ? "py" : (k === "sql" ? "sql" : null);
  const engReady = k => { k = engKind(k); return !k || (k === "py" ? !!window._py : !!SQL); };
  const ENG_N = { py: "Python", sql: "SQL" };
  // Retour immédiat : barre de progression (estimée, rattrape le temps déjà passé si le préchargement a commencé) + squelette.
  function waitHtml(k) {
    k = engKind(k); if (!k) return "";
    const e = ENG[k], el = e.st === "loading" ? Math.min(Date.now() - e.t0, 11000) : 0;
    return `<div class="eng-wait" role="status" aria-live="polite"><p><span class="eng-dot"></span>${ENG_N[k]} se prépare… (une seule fois)</p>
      <div class="eng-bar eng-${k}"><i style="animation-delay:-${el}ms"></i></div><div class="eng-skel" aria-hidden="true"><i></i><i></i><i></i></div></div>`;
  }
  const busyLabel = k => engReady(k) ? "⏳ …" : `⏳ ${ENG_N[engKind(k)]} se prépare… (une seule fois)`;
  // Préchargement discret (ouverture du Cours ou d'une voie Python/SQL) : une fois, quand le téléphone est libre, jamais en économie de données.
  const preloaded = {};
  function preload(k) {
    k = engKind(k); if (!k || preloaded[k] || engReady(k)) return false;
    const c = navigator.connection || {};
    if (c.saveData || /(^|-)2g$/.test(c.effectiveType || "")) return false;
    preloaded[k] = true;
    const run = () => { loadEngine(k).catch(() => {}); }; // en cas d'échec, pas de nouvel essai discret : le clic relancera le chargement
    if (window.requestIdleCallback) requestIdleCallback(run, { timeout: 2500 }); else setTimeout(run, 1200);
    return true;
  }

  window.ARENA = { engines: { sqlDb: (seed) => sqlDb(seed), pyodide: () => pyodide(), ready: engReady, state: k => (ENG[engKind(k)] || {}).st, preload, waitHtml, busyLabel }, foeSvg, dueList, level, findLesson, openLesson, openVoie: (cid, opt) => openVoie(cid, null, undefined, opt), ep: epBar, ficheSeen, gradeGift, voieState: cid => { const a = A(), c = CU[cid]; return c ? c.grades.map(g => gradeState(a, g)) : []; }, view, randomSql, randomPy, questInfo: () => quest(A()), _sim: (a) => { const me = stats(a), f = foe(a); return simulate(a, me, f).win; }, _A: A, beasts: () => BEASTS.slice(), bosses: () => BOSSES.slice(), bestiary: () => [...BEASTS, ...BOSSES].map(b => foeSvg(b, 110)).join("") };
})();
