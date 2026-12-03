// Arène : ton combattant progresse grâce au Dojo du code, puis affronte les monstres de la data et de l'IA.
(() => {
  const L = window.LESSONS;
  const SQLJS = "https://cdn.jsdelivr.net/npm/sql.js@1.13.0/dist/";
  const PYO = "https://cdn.jsdelivr.net/pyodide/v0.29.5/full/";
  const esc = s => String(s ?? "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));

  const A = () => {
    const s = window.APP.store;
    s.arena = s.arena || { xp: { data: 0, build: 0, ia: 0 }, done: {}, tokens: 1, wins: 0, losses: 0, lastFree: "" };
    const a = s.arena;
    a.skills = a.skills || []; a.name = a.name || "Mosho";
    if (a.stage == null) a.stage = 0;
    if (a.ryo == null) a.ryo = 30;
    if (a.food == null) a.food = 3;
    a.care = a.care || { f: 80, p: 80, b: 80, t: Date.now() };
    a.tr = a.tr || { atk: 0, spd: 0, wis: 0, day: "", n: 0 };
    a.items = a.items || [];
    return a;
  };
  const save = () => window.APP.save();

  // ---------- Progression ----------
  const total = a => a.xp.data + a.xp.build + a.xp.ia;
  const level = a => Math.floor(Math.sqrt(total(a) / 15)) + 1;
  const nextLevelXp = lv => 15 * lv * lv;
  const BELTS = [["#f3f1ee", "Ceinture blanche"], ["#ffd166", "Ceinture jaune"], ["#ff9a52", "Ceinture orange"], ["#4cd48a", "Ceinture verte"], ["#6b9bff", "Ceinture bleue"], ["#9b6b43", "Ceinture marron"], ["#111", "Ceinture noire"]];
  const belt = lv => BELTS[Math.min(BELTS.length - 1, Math.floor((lv - 1) / 2))];
  const stats = a => {
    const lv = level(a);
    const m = mood(a), it = id => a.items.includes(id);
    return { lv, mood: m,
      hp: Math.round((60 + lv * 10 + a.stage * 15 + (has(a, "vitalite") ? 25 : 0) + (it("kimono") ? 20 : 0)) * m),
      atk: (6 + Math.sqrt(a.xp.data) * .9 + a.tr.atk) * (has(a, "poing") ? 1.2 : 1) * (it("gants") ? 1.1 : 1) * m * (1 + a.stage * .08),
      spd: 3 + Math.sqrt(a.xp.build) * .5 + a.tr.spd, wis: 2 + Math.sqrt(a.xp.ia) * .5 + a.tr.wis + (it("bandeau") ? 2 : 0) };
  };

  // ---------- Soins (façon élevage) : faim, propreté, bonheur ----------
  function careNow(a) {
    const c = a.care, h = Math.max(0, (Date.now() - c.t) / 36e5);
    c.f = Math.max(0, c.f - 2 * h); c.p = Math.max(0, c.p - 1.2 * h); c.b = Math.max(0, c.b - 1.5 * h); c.t = Date.now();
    return c;
  }
  const mood = a => { const c = a.care, v = (c.f + c.p + c.b) / 300; return v < .35 ? .85 : v > .75 ? 1.1 : 1; };
  const SHOP = {
    onigiri: { n: "Onigiri", k: "飯", d: "Nourrit ton Mosho (+35 faim)", price: 5 },
    gants: { n: "Gants de ki", k: "手", d: "+10 % de dégâts", price: 120, item: true },
    bandeau: { n: "Bandeau de concentration", k: "集", d: "+2 en Esprit (critiques, esquive)", price: 100, item: true },
    kimono: { n: "Keikogi renforcé", k: "衣", d: "+20 PV", price: 150, item: true }
  };
  const TRAIN_PRICE = 25, TRAIN_MAX = 3;
  const EVOLVE_AT = [3, 5, 8, 11];
  const BOSSES = [
    { n: "Gardien du Schéma", s: "DDL", c: "#6b9bff", t: "Il refuse toute donnée mal typée." },
    { n: "Hydre des Doublons", s: "×∞", c: "#b58cff", t: "Coupe une tête, deux doublons repoussent." },
    { n: "Golem Legacy", s: "COBOL", c: "#ffd166", t: "40 ans de code que personne n'ose toucher." },
    { n: "Dragon du Code Spaghetti", s: "{{{", c: "#ff6b6b", t: "Le boss ultime. Personne ne sait où il commence." }
  ];
  function bossFoe(a) {
    const b = BOSSES[a.stage], lv = EVOLVE_AT[a.stage];
    return { ...b, boss: true, lv, hp: Math.round((50 + lv * 12) * 1.1), atk: (4 + lv * 1.5) * 1.1, spd: 3 + lv * .5, wis: 2 + lv * .4 };
  }

  // ---------- Mosho : petite boule de ki qui grandit (création originale) ----------
  const STAGES = ["Bébé Mosho", "Mosho à bras", "Mosho costaud", "Mosho guerrier", "Mosho maître"];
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
    { n: "Fantôme NULL", s: "NULL", c: "#9a978f", t: "Il hante les colonnes vides." },
    { n: "Jumeau Doublon", s: "×2", c: "#6b9bff", t: "Il existe deux fois. Au moins." },
    { n: "Prompt Flou", s: "?!", c: "#b58cff", t: "Personne ne sait ce qu'il veut." },
    { n: "Golem Cartésien", s: "⨯", c: "#ff9a52", t: "Une jointure oubliée, un million de lignes." },
    { n: "Hallucination", s: "≈", c: "#ff7aa8", t: "Sûre d'elle, et fausse." },
    { n: "Bug 404", s: "404", c: "#4fd1d9", t: "Introuvable, mais il frappe." },
    { n: "Legacy Mainframe", s: "COBOL", c: "#ffd166", t: "Boss. Il était là avant toi." }
  ];
  function foe(a) {
    const b = BEASTS[a.wins % BEASTS.length];
    const tier = Math.floor(a.wins / BEASTS.length);
    const lv = 1 + Math.floor(a.wins * 0.8);
    const boss = b.n === "Legacy Mainframe" ? 1.3 : 1;
    return { ...b, lv, hp: Math.round((55 + lv * 9) * boss), atk: (5 + lv * 1.4) * boss, spd: 3 + lv * .6, wis: 2 + lv * .4, tier };
  }
  function foeSvg(f, size = 120) {
    return `<svg viewBox="0 0 120 130" width="${size}" height="${size * 130 / 120}" aria-label="${esc(f.n)}">
      <ellipse cx="60" cy="122" rx="34" ry="6" fill="#000" opacity=".35"/>
      <path d="M20 110 Q10 40 60 22 Q110 40 100 110 Q90 100 80 112 Q70 100 60 112 Q50 100 40 112 Q30 100 20 110Z" fill="${f.c}"/>
      <path d="M38 52 l14 6 M82 52 l-14 6" stroke="#1b1b1f" stroke-width="4" stroke-linecap="round"/>
      <circle cx="46" cy="64" r="6" fill="#1b1b1f"/><circle cx="74" cy="64" r="6" fill="#1b1b1f"/>
      <text x="60" y="96" text-anchor="middle" font-family="Outfit,system-ui,sans-serif" font-weight="800" font-size="${f.s.length > 3 ? 15 : 20}" fill="#1b1b1f">${esc(f.s)}</text>
    </svg>`;
  }

  // ---------- Vue Arène ----------
  function view(root) {
    const a = A();
    const today = window.APP.today;
    if (a.lastFree !== today) { a.tokens += 1; a.lastFree = today; save(); }
    const st = stats(a), lv = st.lv, [, bname] = belt(lv);
    const c = careNow(a); save();
    const ready = a.stage < 4 && lv >= EVOLVE_AT[a.stage];
    const gauge = (lab, v, col) => `<div class="stat"><span>${lab}</span><div class="sbar"><i style="width:${Math.round(v)}%;background:${col}"></i></div><b>${Math.round(v)}</b></div>`;
    const trained = a.tr.day === today ? a.tr.n : 0;
    const prevXp = 15 * (lv - 1) * (lv - 1), nx = nextLevelXp(lv);
    const pct = Math.round((total(a) - prevXp) / (nx - prevXp) * 100);
    const bar = (lab, v, c) => `<div class="stat"><span>${lab}</span><div class="sbar"><i style="width:${Math.min(100, v * 2)}%;background:var(${c})"></i></div><b>${v}</b></div>`;
    const f = foe(a);
    root.innerHTML = `
      <h2 class="section">Ton Mosho <span>戦士</span></h2>
      <div class="fighter">
        <div class="fav" id="pet" title="Caresse-le">${avatar(lv, 150, a.stage)}<span class="heart" id="heart">♥</span></div>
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

      <div class="care">
        <div class="cg">${gauge("Faim", c.f, "#ffb347")}${gauge("Propre", c.p, "#4fd1d9")}${gauge("Joie", c.b, "#ff7aa8")}</div>
        <div class="cbtns">
          <button class="opt" id="feed" ${a.food ? "" : "disabled"}>飯 Nourrir (${a.food})</button>
          <button class="opt" id="wash">洗 Laver</button>
        </div>
        <p class="note">${st.mood > 1 ? "Ton Mosho est en pleine forme : +10 % en combat." : st.mood < 1 ? "Ton Mosho est négligé : −15 % en combat. Nourris-le et lave-le." : "Caresse-le, nourris-le, lave-le : un Mosho heureux se bat mieux."}</p>
      </div>
      ${ready ? `<div class="evolve"><p class="lutitle">Ton Mosho est prêt à évoluer !</p>
        <p class="fsub">Bats ${esc(BOSSES[a.stage].n)} pour devenir ${STAGES[a.stage + 1]}.</p>
        <button class="btn big" id="boss" ${a.tokens ? "" : "disabled"}>Affronter le boss · 1 jeton</button></div>` : a.stage < 4 ? `<p class="note">Prochaine évolution : niveau ${EVOLVE_AT[a.stage]}, puis un boss à battre.</p>` : ""}
      ${(() => {
        const n = pendingChoices(a);
        if (!n) return "";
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
      <button class="btn big" id="fight" ${a.tokens ? "" : "disabled"}>${a.tokens ? `Combattre · ${a.tokens} jeton${a.tokens > 1 ? "s" : ""}` : "Plus de jeton : réussis un exercice"}</button>
      <p class="note" style="text-align:center">${a.wins} victoires · ${a.losses} défaites · 1 jeton offert par jour, +1 par exercice réussi</p>

      <h2 class="section">Boutique et entraînement <span>店</span></h2>
      <p class="ryo">両 <b>${a.ryo}</b> ryō · gagnés en réussissant des exercices (+20) et des combats (+10)</p>
      <div class="shop">
        <button class="shopit" data-train="atk" ${a.ryo >= TRAIN_PRICE && trained < TRAIN_MAX ? "" : "disabled"}><span class="kanji" style="--c:var(--work)">力</span><b>Entraîner la force</b><small>+1 attaque · ${TRAIN_PRICE} ryō</small></button>
        <button class="shopit" data-train="spd" ${a.ryo >= TRAIN_PRICE && trained < TRAIN_MAX ? "" : "disabled"}><span class="kanji" style="--c:var(--kiz)">速</span><b>Entraîner l'agilité</b><small>+1 vitesse · ${TRAIN_PRICE} ryō</small></button>
        <button class="shopit" data-train="wis" ${a.ryo >= TRAIN_PRICE && trained < TRAIN_MAX ? "" : "disabled"}><span class="kanji" style="--c:var(--ai)">心</span><b>Méditer</b><small>+1 esprit · ${TRAIN_PRICE} ryō</small></button>
        ${Object.entries(SHOP).map(([id, x]) => {
          const owned = x.item && a.items.includes(id);
          return `<button class="shopit" data-buy="${id}" ${owned || a.ryo < x.price ? "disabled" : ""}><span class="kanji" style="--c:var(--accent)">${x.k}</span><b>${x.n}</b><small>${owned ? "Équipé ✓" : `${x.d} · ${x.price} ryō`}</small></button>`;
        }).join("")}
      </div>
      <p class="note">Entraînements aujourd'hui : ${trained}/${TRAIN_MAX}</p>

      <h2 class="section">Dojo du code <span>修行</span></h2>
      ${Object.entries(L).map(([k, t]) => {
        const done = t.lessons.filter(l => a.done[l.id]).length;
        return `<div class="row" style="--c:var(${t.color})" data-track="${k}">
          <span class="kanji">${t.kanji}</span>
          <div style="flex:1"><h4>${t.name}</h4><p>${t.stat === "data" ? "Data" : t.stat === "build" ? "Build" : "IA"} · ${done}/${t.lessons.length} réussies</p>
          <div class="mini"><i style="width:${done / t.lessons.length * 100}%"></i></div></div>
          <span class="chev">›</span></div>`;
      }).join("")}`;
    root.querySelector("#fight").onclick = () => fight(root);
    const bb = root.querySelector("#boss"); if (bb) bb.onclick = () => fight(root, true);
    root.querySelector("#pet").onclick = () => {
      careNow(a); a.care.b = Math.min(100, a.care.b + 4); save();
      const h = root.querySelector("#heart"); h.classList.remove("pop"); void h.offsetWidth; h.classList.add("pop");
    };
    const fe = root.querySelector("#feed"); fe.onclick = () => { if (!a.food) return; a.food--; careNow(a); a.care.f = Math.min(100, a.care.f + 35); a.care.b = Math.min(100, a.care.b + 5); save(); view(root); };
    root.querySelector("#wash").onclick = () => { careNow(a); a.care.p = 100; save(); view(root); };
    root.querySelectorAll("[data-train]").forEach(b => b.onclick = () => {
      if (a.tr.day !== today) { a.tr.day = today; a.tr.n = 0; }
      if (a.ryo < TRAIN_PRICE || a.tr.n >= TRAIN_MAX) return;
      a.ryo -= TRAIN_PRICE; a.tr.n++; a.tr[b.dataset.train] += 1; careNow(a); a.care.f = Math.max(0, a.care.f - 8); save(); view(root);
    });
    root.querySelectorAll("[data-buy]").forEach(b => b.onclick = () => {
      const x = SHOP[b.dataset.buy]; if (a.ryo < x.price) return;
      a.ryo -= x.price;
      if (x.item) a.items.push(b.dataset.buy); else a.food++;
      save(); view(root);
    });
    root.querySelectorAll("[data-skill]").forEach(b => b.onclick = () => { a.skills.push(b.dataset.skill); save(); view(root); });
    root.querySelector("#rename").onclick = () => {
      window.APP.open(`<div class="tagline"><span class="kanji">名</span>Nom de ton Mosho</div><h3>Comment s'appelle-t-il ?</h3>
        <input id="nm" class="nameinput" maxlength="16" value="${esc(a.name)}"><button class="btn" id="nmok">Valider</button>`, "--accent");
      document.querySelector("#sheet-body #nmok").onclick = () => {
        const v = document.querySelector("#sheet-body #nm").value.trim(); if (v) { a.name = v; save(); }
        window.APP.close(); view(root);
      };
    };
    root.querySelectorAll("[data-track]").forEach(el => el.onclick = () => openTrack(el.dataset.track, root));
  }

  // ---------- Combat ----------
  function fight(root, isBoss) {
    window.APP.track(isBoss ? "boss" : "fight");
    const a = A();
    if (!a.tokens) return;
    a.tokens--; careNow(a); a.care.f = Math.max(0, a.care.f - 6); a.care.p = Math.max(0, a.care.p - 10); save();
    const me = stats(a), f = isBoss ? bossFoe(a) : foe(a);
    let hp1 = me.hp, hp2 = f.hp;
    const log = [];
    const rnd = () => Math.random();
    let turn = has(a, "irimi") || me.spd + rnd() * 3 >= f.spd + rnd() * 3 ? 0 : 1;
    const critP = Math.min(.45, me.wis / 40 + (has(a, "ki") ? .12 : 0));
    const comboP = Math.min(.4, me.spd / 60 + (has(a, "combo") ? .15 : 0));
    const dodgeP = Math.min(.4, me.wis / 50 + (has(a, "esquive") ? .12 : 0));
    const moves = ["coup de poing", "balayage", "projection irimi nage", "kote gaeshi", "frappe de bokken", "rafale de ki"];
    for (let i = 0; i < 40 && hp1 > 0 && hp2 > 0; i++) {
      if (turn === 0) {
        if (has(a, "regen") && hp1 < me.hp) { hp1 = Math.min(me.hp, hp1 + 3); }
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
    const win = hp1 > 0 && hp2 <= 0;
    root.innerHTML = `
      <h2 class="section">Combat <span>勝負</span></h2>
      <div class="arena">
        <div class="side"><div id="p1" class="fighterbox">${avatar(me.lv, 110, a.stage)}</div><div class="hp"><i id="h1" style="width:100%"></i></div><p class="fsub">${esc(a.name)} · niv. ${me.lv}</p></div>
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
      setTimeout(step, reduce ? 120 : 650);
    };
    const finish = () => {
      let evolved = false;
      if (win) {
        a.xp.data += 2; a.xp.build += 2; a.xp.ia += 2; a.care.b = Math.min(100, a.care.b + 10);
        if (isBoss) { a.stage++; a.ryo += 30; evolved = true; } else { a.wins++; a.ryo += 10; }
      } else a.losses++;
      save();
      root.querySelector("#end").innerHTML = evolved ? `
        <div class="result win evo"><div class="evoimg">${avatar(me.lv, 130, a.stage)}</div>
        <h3>Évolution !</h3><p>${esc(a.name)} devient <b>${STAGES[a.stage]}</b>. +30 ryō.</p></div>
        <button class="btn" id="back">Retour</button>` : `
        <div class="result ${win ? "win" : ""}"><h3>${win ? "Victoire !" : "Défaite…"}</h3>
        <p>${win ? "+6 XP, +10 ryō. Le prochain adversaire sera plus coriace." : isBoss ? "Le boss est trop fort pour l'instant. Entraîne ton Mosho et réussis des exercices, puis retente." : "Entraîne-toi au Dojo du code pour monter tes stats, puis reviens."}</p></div>
        <button class="btn" id="back">Retour</button>`;
      root.querySelector("#back").onclick = () => view(root);
    };
    step();
  }

  // ---------- Leçons ----------
  function openTrack(k, root) {
    const t = L[k], a = A();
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

  function openLesson(k, i, root) {
    const t = L[k], l = t.lessons[i];
    window.APP.track("lesson:" + l.id);
    let fails = 0;
    const success = () => {
      const a = A();
      const first = !a.done[l.id];
      if (first) { a.done[l.id] = true; a.xp[t.stat] += 30; a.tokens += 1; a.ryo += 20; a.food += 1; }
      save(); window.APP.markDone("code");
      out.innerHTML = `<div class="result win"><h3>Réussi !</h3><p>${first ? `+30 XP ${t.stat === "data" ? "Data" : t.stat === "build" ? "Build" : "IA"}, +1 jeton de combat, +20 ryō et 1 onigiri.` : "Déjà validée : c'est de l'entraînement pur."}</p></div>
        ${t.lessons[i + 1] ? `<button class="btn" id="next">Leçon suivante</button>` : ""}<button class="btn ghost" id="toArena">Vers l'arène</button>`;
      const n = out.querySelector("#next"); if (n) n.onclick = () => openLesson(k, i + 1, root);
      out.querySelector("#toArena").onclick = () => { window.APP.close(); view(root); };
    };
    const fail = msg => {
      fails++;
      out.innerHTML = `<div class="result"><h3>Pas encore</h3><p class="mono">${esc(msg)}</p>
        ${fails >= 1 && l.hint ? `<details><summary>Indice</summary><p class="mono">${esc(l.hint)}</p></details>` : ""}</div>`;
    };

    if (l.quiz) {
      window.APP.open(`<div class="tagline"><span class="kanji">${t.kanji}</span>${t.name} · ${i + 1}/${t.lessons.length}</div>
        <h3>${esc(l.title)}</h3><p>${esc(l.q)}</p>
        <div class="opts">${l.options.map((o, j) => `<button class="opt" data-o="${j}">${esc(o)}</button>`).join("")}</div><div id="out"></div>`, t.color);
      var out = document.querySelector("#sheet-body #out");
      document.querySelectorAll("#sheet-body [data-o]").forEach(b => b.onclick = () => {
        const ok = +b.dataset.o === l.answer;
        b.classList.add(ok ? "ok" : "ko");
        if (ok) { success(); out.insertAdjacentHTML("afterbegin", `<p style="margin-top:12px">${esc(l.explain)}</p>`); }
        else fail("Relis bien les options.");
      });
      return;
    }

    const lang = k;
    window.APP.open(`<div class="tagline"><span class="kanji">${t.kanji}</span>${t.name} · ${i + 1}/${t.lessons.length}</div>
      <h3>${esc(l.title)}</h3>
      <div class="base">${esc(l.base).replace(/\n/g, "<br>")}</div>
      <p class="task"><b>Mission :</b> ${esc(l.task)}</p>
      <textarea id="code" class="code" rows="9" spellcheck="false" autocapitalize="off" autocorrect="off">${esc(l.starter)}</textarea>
      <button class="btn" id="run">▶ Exécuter</button>
      ${lang === "sql" ? `<button class="btn ghost" id="tables">Voir les tables</button>` : ""}
      <div id="out"></div>`, t.color);
    var out = document.querySelector("#sheet-body #out");
    const code = document.querySelector("#sheet-body #code");
    code.addEventListener("keydown", e => { if (e.key === "Tab") { e.preventDefault(); const s = code.selectionStart; code.setRangeText("  ", s, code.selectionEnd, "end"); } });
    const tb = document.querySelector("#sheet-body #tables");
    if (tb) tb.onclick = async () => {
      out.innerHTML = `<p class="note">Chargement…</p>`;
      try {
        const db = await sqlDb();
        out.innerHTML = ["anime", "impressions", "clients_src", "clients_cible"].map(n => `<p class="mono" style="margin-top:12px"><b>${n}</b></p>` + table(db.exec(`SELECT * FROM ${n}`)[0])).join("");
      } catch (e) { out.innerHTML = `<p class="note">Impossible de charger SQL : ${esc(e.message)}</p>`; }
    };
    document.querySelector("#sheet-body #run").onclick = async () => {
      out.innerHTML = `<p class="note">${lang === "py" && !window._py ? "Premier lancement : Python se télécharge (~10 s)…" : "Exécution…"}</p>`;
      try {
        if (lang === "sql") {
          const db = await sqlDb();
          let res;
          try { res = db.exec(code.value); } catch (e) { return fail(e.message); }
          const got = res[res.length - 1];
          const exp = (await sqlDb()).exec(l.solution)[0];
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
  async function sqlDb() {
    if (!SQL) { await loadScript(SQLJS + "sql-wasm.js"); SQL = await window.initSqlJs({ locateFile: f => SQLJS + f }); }
    const db = new SQL.Database(); db.exec(window.SQL_SEED); return db;
  }
  async function pyodide() {
    if (!window._py) { await loadScript(PYO + "pyodide.js"); window._py = await window.loadPyodide({ indexURL: PYO }); }
    return window._py;
  }

  window.ARENA = { view };
})();
