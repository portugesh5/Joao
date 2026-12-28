// Refonte du 2026-12-08 (audit validé par João) : Combat du jour en 3 rounds, arcs de 3 semaines,
// niveau de puissance sur preuves, rival du dimanche, Pokédex de compétences, question d'entretien en anglais.
(() => {
  const esc = s => String(s ?? "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  const APP = () => window.APP, AR = () => window.ARENA;
  const CU = () => window.CURSUS || {};
  const today = () => window.APP.today;
  const pad = n => String(n).padStart(2, "0");
  const addDays = (day, n) => { const [y, m, d] = day.split("-").map(Number); const x = new Date(y, m - 1, d + n); return `${x.getFullYear()}-${pad(x.getMonth() + 1)}-${pad(x.getDate())}`; };
  const diff = (a, b) => Math.round((new Date(b) - new Date(a)) / 864e5);
  const shuffle = arr => arr.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(p => p[1]);

  // ---------- Arcs ----------
  function goalDone(g, arc) {
    const st = APP().store, a = st.arena || {};
    if (g.kind === "exam") return !!(a.exams || {})[g.key];
    if (g.kind === "cv") return !!(st.cvweek && st.cvweek >= addDays(arc.start, -6)) || (st.notes || []).some(n => n.d >= arc.start);
    if (g.kind === "proof") return ((st.status || {}).proofs || []).some(p => p.tag === g.tag);
    if (g.kind === "mission") return !!((a.missions || {})[arc.id]) || ((st.status || {}).proofs || []).some(p => p.tag === g.tag);
    return false;
  }
  function arcNow() {
    const A = window.ARCS || [], t = today();
    for (const arc of A) {
      if (arc.start > t) return { arc, future: true };
      if (!arc.goals.every(g => goalDone(g, arc))) return { arc, left: diff(t, arc.end), day: diff(arc.start, t) + 1 };
    }
    return { arc: null };
  }
  const arcBoost = cid => { const n = arcNow(); return (n.arc && !n.future && n.arc.boost && n.arc.boost[cid]) || 1; };
  function arcBanner() {
    const n = arcNow();
    if (!n.arc) return `<div class="arcban" data-go="voyage"><span class="kanji">${esc(window.ARC_FINAL.k)}</span><div><p class="fsub">Tous les arcs sont terminés</p><h4>${esc(window.ARC_FINAL.n)}</h4></div><span class="chev">›</span></div>`;
    const arc = n.arc, ok = arc.goals.filter(g => goalDone(g, arc)).length;
    return `<div class="arcban" data-go="voyage"><span class="kanji">${esc(arc.k)}</span><div style="flex:1"><p class="fsub">Arc en cours · ${n.left >= 0 ? `jour ${n.day}/21 · ${n.left} j restants` : `prolongé de ${-n.left} j`}</p><h4>${esc(arc.n)}</h4>
      <div class="mini"><i style="width:${ok / arc.goals.length * 100}%"></i></div><p class="fsub">${ok}/${arc.goals.length} objectifs du boss</p></div><span class="chev">›</span></div>`;
  }
  function arcMap() {
    const A = window.ARCS || [], n = arcNow(), cur = n.arc && n.arc.id;
    const node = arc => {
      const done = arc.goals.every(g => goalDone(g, arc)), on = arc.id === cur;
      return `<div class="arcnode ${done ? "done" : on ? "on" : "next"}">
        <div class="arcdot">${done ? "✓" : esc(arc.k)}</div>
        <div style="flex:1"><p class="fsub">${esc(arc.start.split("-").reverse().slice(0, 2).join("/"))} → ${esc(arc.end.split("-").reverse().slice(0, 2).join("/"))}${on ? (n.left >= 0 ? ` · ${n.left} j restants` : ` · prolongé de ${-n.left} j`) : ""}</p>
          <h4>${esc(arc.n)}</h4>
          ${on || done ? `<div class="arcfoe">${AR() ? AR().foeSvg(arc.foe, 54) : ""}<div><b>${esc(arc.foe.n)}</b><p class="fsub">${esc(arc.foe.t)}</p></div></div>
          <ul class="goals">${arc.goals.map((g, i) => `<li class="${goalDone(g, arc) ? "ok" : "act"}" ${goalDone(g, arc) ? "" : `data-goal="${arc.id}:${i}"`}>${goalDone(g, arc) ? "✓" : "○"} ${esc(g.t)}${goalDone(g, arc) ? "" : " <b>›</b>"}</li>`).join("")}</ul>
          ${arc.mission ? `<div class="mission"><p class="stype">任務 Mission · ${esc(arc.mission.client)}</p><p>${esc(arc.mission.brief)}</p><p class="fsub">🎯 ${esc(arc.mission.livrable)}</p></div>` : ""}
          ${on ? `<p class="note">${esc(arc.rule)} Le Combat du jour puise dans cette voie.</p>` : ""}` : `<p class="fsub">${arc.goals.map(g => esc(g.t)).join(" · ")}</p>`}
        </div></div>`;
    };
    return `<div class="arcmap">${A.map(node).join("")}<div class="arcnode final"><div class="arcdot">${(window.ART || {}).bossFinal ? `<img src="img/${esc(window.ART.bossFinal)}" alt="" style="width:100%;height:100%;object-fit:cover;object-position:top;border-radius:50%">` : esc(window.ARC_FINAL.k)}</div><div><p class="fsub">Boss final</p><h4>${esc(window.ARC_FINAL.n)}</h4><p class="fsub">${esc(window.ARC_FINAL.t)}</p></div></div></div>`;
  }

  // ---------- Objectifs du boss : chacun s'ouvre en un geste (v6.2) ----------
  function goalAct(id) {
    const [aid, i] = String(id).split(":"), arc = (window.ARCS || []).find(x => x.id === aid), g = arc && arc.goals[+i];
    if (!g) return;
    if (g.kind === "exam") { const cid = Object.keys(CU()).find(c => CU()[c].grades.some(x => x.key === g.key)); if (cid) { APP().close && APP().close(); return AR().openVoie(cid); } }
    if (g.kind === "cv") return APP().ui.openWorkReview();
    if (g.kind === "mission") return mission(arc, g);
    APP().open(`<h3>${esc(g.t)}</h3><p>${esc(arc.mission ? arc.mission.livrable : "")}</p><p class="note">Quand c'est publié, dis-le à Claude : il l'ajoute à tes preuves.</p><button class="btn ghost" data-close>OK</button>`, "--accent");
  }
  function wireGoals(root) { (root || document).querySelectorAll("[data-goal]").forEach(el => el.onclick = e => { e.stopPropagation(); goalAct(el.dataset.goal); }); }
  // Mission d'arc jouable : 5 cas de mission (data/cases.js) des catégories de l'arc, 4 justes pour réussir.
  function mission(arc, g, after) {
    const a = AR()._A(), pool = shuffle((window.CASES || []).filter(c => (g.cats || []).includes(c.cat))).slice(0, 5), need = Math.min(4, pool.length);
    if (!pool.length) return;
    let n = 0, ok = 0; const log = [];
    const show = () => {
      if (n >= pool.length) {
        const win = ok >= need;
        if (win) { a.missions = a.missions || {}; a.missions[arc.id] = { d: today(), s: ok }; a.ryo += 40; }
        APP().track("mission:" + arc.id + (win ? ":win" : "")); APP().save();
        if (win && window.MOSHO) window.MOSHO.fx("boss", "Mission accomplie", `${ok}/${pool.length} · ${arc.foe.n} vacille`);
        APP().open(`<div class="result ${win ? "win" : ""}"><h3>${win ? "Mission accomplie ✓" : "Mission pas encore bouclée"}</h3>
          <p>${ok}/${pool.length} (il en faut ${need}). ${win ? "+40 ryō, et une preuve de plus contre le boss." : "Relis les explications et relance : les cas changent à chaque fois."}</p></div>
          ${log.filter(x => !x.ok).map(x => `<div class="crow"><b>${esc(x.c.title)}</b><p class="fsub">Bonne réponse : ${esc(x.c.options[x.c.answer])}</p><p class="fsub">${esc(x.c.explain || "")}</p></div>`).join("")}
          ${win ? "" : `<button class="btn" id="mre">Relancer la mission</button>`}<button class="btn ghost" data-close>Fermer</button>`, "--accent");
        const re = document.querySelector("#sheet-body #mre"); if (re) re.onclick = () => mission(arc, g, after);
        if (after) after(); return;
      }
      const c = pool[n], order = shuffle(c.options.map((_, j) => j));
      APP().open(`<p class="stype">任務 ${esc(arc.mission ? arc.mission.client : "Mission")} · cas ${n + 1}/${pool.length}</p>
        <h3>${esc(c.title)}</h3><p class="fsub">${esc((window.CASE_CATS || {})[c.cat] || "Cas")}</p><div class="base">${esc(c.sit)}</div>
        ${window.QCODE ? window.QCODE(c) : ""}
        <p class="task">${esc(c.q)}</p>
        <div class="opts">${order.map(j => `<button class="opt" data-o="${j}">${esc(c.options[j])}</button>`).join("")}</div><div id="mfb"></div>`, "--accent");
      document.querySelectorAll("#sheet-body [data-o]").forEach(b => b.onclick = () => {
        const good = +b.dataset.o === c.answer; if (good) ok++; log.push({ c, ok: good }); n++;
        document.querySelectorAll("#sheet-body [data-o]").forEach(x => { x.disabled = true; if (+x.dataset.o === c.answer) x.classList.add("ok"); else if (x === b) x.classList.add("ko"); });
        document.querySelector("#sheet-body #mfb").innerHTML = `<p class="note">${good ? "✓ Juste." : "✗ Pas cette fois."} ${esc(c.explain || "")}</p><button class="btn" id="mnext">${n >= pool.length ? "Voir le résultat" : "Cas suivant"}</button>`;
        document.querySelector("#sheet-body #mnext").onclick = show;
      });
    };
    show();
  }

  // ---------- Niveau de puissance : ne monte que sur preuve ----------
  function power() {
    const st = APP().store, a = st.arena || {}, ex = a.exams || {}, out = [];
    Object.entries(CU()).forEach(([cid, c]) => c.grades.forEach((g, gi) => { if (ex[g.key]) out.push({ t: `Grade ${c.name.replace(/^Voie (du |de l'|des |de la |de )/, "")} ${g.name}`, p: [500, 1000, 2000][gi] || 500, d: ex[g.key].d }); }));
    Object.entries(a.examW || {}).forEach(([k, o]) => { const n = Object.keys(o).length; if (n && !ex[k]) out.push({ t: `${n} script(s) d'examen Master validé(s)`, p: n * 150 }); });
    const cv = (st.notes || []).length; if (cv) out.push({ t: `${cv} ligne(s) pour ton CV`, p: Math.min(cv, 30) * 60 });
    const off = (st.offers || []).length; if (off) out.push({ t: `${off} proposition(s) reçue(s) sans chercher`, p: off * 300 });
    ((st.status || {}).proofs || []).forEach(p => out.push({ t: p.t, p: p.pts || 300, d: p.d }));
    const iv = Object.keys(st.interview || {}).length; if (iv) out.push({ t: `${iv} réponse(s) d'entretien en anglais`, p: iv * 40 });
    return { total: out.reduce((s, x) => s + x.p, 0), list: out };
  }
  const POWER_RANKS = [[0, "Civil"], [500, "Apprenti"], [1500, "Combattant"], [3000, "Guerrier d'élite"], [6000, "Maître"], [10000, "Légende"]];
  function powerCard() {
    const P = power(), r = POWER_RANKS.filter(x => P.total >= x[0]).pop(), nx = POWER_RANKS.find(x => x[0] > P.total);
    return `<div class="power">
      <div class="scouter"><span>戦闘力</span><b>${P.total.toLocaleString("fr-BE")}</b><em>${esc(r[1])}</em></div>
      ${nx ? `<div class="mini"><i style="width:${Math.round((P.total - r[0]) / (nx[0] - r[0]) * 100)}%"></i></div><p class="fsub">Prochain palier : ${esc(nx[1])} à ${nx[0].toLocaleString("fr-BE")}</p>` : ""}
      <p class="note">Ne monte que sur preuve : grade obtenu, script d'examen validé, ligne de CV, réponse d'entretien, projet publié, proposition reçue. 100 leçons ne valent pas un examen.</p>
      ${P.list.length ? `<details><summary>D'où vient ta puissance</summary>${P.list.map(x => `<p class="fsub">+${x.p} · ${esc(x.t)}</p>`).join("")}</details>` : ""}
    </div>`;
  }

  // ---------- Combat du jour ----------
  const lessonOf = id => { const L = window.LESSONS || {}; for (const [k, t] of Object.entries(L)) { const l = t.lessons.find(x => x.id === id); if (l) return { k, t, l }; } return null; };
  function curGrade(cid) {
    const c = CU()[cid], a = AR()._A(); if (!c) return null;
    const ex = a.exams || {}, gi = c.grades.findIndex(g => !ex[g.key]);
    return gi < 0 ? null : { c, g: c.grades[gi], gi };
  }
  function resolve(ref) {
    const p = ref.split(":");
    if (p[0] === "l") { const f = lessonOf(p[1]); return f && f.l.quiz ? { kind: "l", ...f, cid: f.t.cursus } : null; }
    if (p[0] === "c") { const l = (window.CASES || []).find(x => x.id === p[1]); return l ? { kind: "c", l: { ...l, base: l.sit }, cid: null } : null; }
    if (p[0] === "d") { const c = CU()[p[1]], g = c && c.grades[+p[2]], l = g && (g.drill || [])[+p[3]]; return l ? { kind: "d", l, t: window.LESSONS[g.key], cid: p[1], gi: +p[2], k: g.key } : null; }
    return null;
  }
  // v10.4 (revue du 2026-12-27 : après 2 grades le 23/12, l'appli ouverte 3 jours sans une action, et le Combat du jour du 25 lâché à la question 1) :
  // après au moins 2 jours sans rien faire, le Combat du jour devient une « Reprise express » de 4 questions (révision, voie, cas, langue).
  // Récompenses et règle de victoire (60 %) inchangées : le but est juste de remettre le pied à l'étrier.
  function lastActive() {
    const st = APP().store, t = today(), ds = st.days || {}, us = st.usage || {};
    const a = Object.keys(ds).filter(d => d < t && (ds[d] || []).length);
    const b = Object.keys(us).filter(d => d < t && Object.keys(us[d] || {}).some(k => /^(lesson:|daily:|isle:fight|exam:|cours:|prat)/.test(k)));
    return a.concat(b).sort().pop() || null;
  }
  function build() {
    const a = AR()._A(), t = today(), n = arcNow(), cid = (n.arc && !n.future && CU()[n.arc.voie]) ? n.arc.voie : "py";
    const la = lastActive(), gap = la ? diff(la, t) : 0, ex = gap >= 3, R2 = ex ? 1 : 2;
    const q = [], used = new Set(), add = (r, ref) => { if (!used.has(ref) && resolve(ref)) { used.add(ref); q.push({ r, ref }); return true; } return false; };
    // Round 1 : les questions ratées qui reviennent, puis les révisions en retard, puis des rappels de la voie.
    const R1 = ex ? 1 : 2;
    (a.dretry || []).filter(x => x.due <= t).forEach(x => q.filter(y => y.r === 1).length < R1 && add(1, x.ref));
    AR().dueList(a).forEach(id => q.filter(y => y.r === 1).length < R1 && add(1, "l:" + id));
    const cg = curGrade(cid) || curGrade("py");
    const pool = cg ? cg.c.grades.flatMap(g => g.lessons.filter(l => l.quiz && a.done[l.id])) : [];
    shuffle(pool).forEach(l => q.filter(y => y.r === 1).length < R1 && add(1, "l:" + l.id));
    // Round 2 : la suite de la voie de l'arc (2 leçons), ou l'entraînement d'examen si le grade est fini.
    if (cg) {
      const next = cg.g.lessons.filter(l => !a.done[l.id]);
      if (next.length && next[0].quiz) next.slice(0, R2).forEach(l => add(2, "l:" + l.id));
      const drills = shuffle((cg.g.drill || []).map((_, i) => `d:${cg.c === CU()[cid] ? cid : "py"}:${cg.gi}:${i}`));
      while (q.filter(y => y.r === 2).length < R2 && drills.length) add(2, drills.shift());
      // Round 3 : une question d'examen (drill inédit, sinon une leçon difficile du grade).
      // v8.2 (revue du 2026-12-13 : 2 Combats du jour perdus sur 4 avec des questions de niveaux pas encore vus) : uniquement ce qui est appris.
      // Drill si le grade est fini (examen prêt), sinon la leçon réussie la plus avancée du grade, sinon une leçon réussie d'une autre voie.
      const allDone = cg.g.lessons.every(l => !l.quiz || a.done[l.id]);
      const learned = cg.g.lessons.filter(l => l.quiz && a.done[l.id]).sort((x, y) => (y.lv || 0) - (x.lv || 0));
      if (!ex && !(allDone && drills.some(d => add(3, d)))) learned.slice(0, 4).some(l => add(3, "l:" + l.id));
    }
    // v3 : round 4, un cas de mission (data migration, qualité, IA, conformité), en rotation sans répétition.
    const cs = window.CASES || [];
    if (cs.length) { const seen = a.caseSeen || []; const fresh = cs.filter(c => !seen.includes(c.id)); add(4, "c:" + (fresh.length ? fresh[0] : shuffle(cs)[0]).id); }
    // v3 : round 5, une question de langue (néerlandais les jours pairs, japonais les jours impairs) : la suite de la voie.
    const lg = (Math.floor(new Date(t).getTime() / 864e5) % 2) ? "jp" : "nl", lc = curGrade(lg);
    if (lc) { const nx = lc.g.lessons.find(l => l.quiz && !l.speak && !a.done[l.id]) || shuffle(lc.g.lessons.filter(l => l.quiz && !l.speak))[0]; if (nx) add(5, "l:" + nx.id); }
    if (q.length < 3) shuffle(Object.values(window.LESSONS || {}).filter(x => x.cursus && !x.lang).flatMap(x => x.lessons.filter(l => l.quiz && a.done[l.id]))).forEach(l => q.length < 5 && add(q.length < 3 ? 1 : 3, "l:" + l.id));
    return { d: t, arc: n.arc && !n.future ? n.arc.id : null, cid, q, i: 0, ok: [], done: false, ...(ex ? { ex: gap - 1 } : {}) };
  }
  function state() {
    const st = APP().store;
    if (!st.daily || st.daily.d !== today()) { st.daily = build(); APP().save(); }
    return st.daily;
  }
  // v7.4 (demandé par João) : un monstre sauvage illustré différent chaque jour (ISLES.WILD), le boss d'arc reste dans la bannière d'arc.
  const wildOfDay = D => { const W = (window.ISLES || {}).WILD || []; if (!W.length) return null; const n = Math.round(new Date(D.d + "T12:00:00") / 864e5), w = W[((n % W.length) + W.length) % W.length]; return { n: w.n, w: w.id, s: "", c: w.c, k: w.k, t: w.t }; };
  const foeOf = D => wildOfDay(D) || foeArc(D);
  const foeArc = D => { const arc = (window.ARCS || []).find(x => x.id === D.arc); return arc ? arc.foe : { n: "Ombre de la routine", s: "zzz", c: "#b58cff", k: "cloud", t: "Elle gagne quand tu remets à demain." }; };
  const need = D => Math.ceil(D.q.length * .6);
  const ROUNDS = { 1: "Round 1 · Révisions", 2: "Round 2 · La voie de l'arc", 3: "Round 3 · Question d'examen", 4: "Round 4 · Cas de mission", 5: "Round 5 · Langue" };

  function card() {
    if (!AR()) return "";
    const D = state(), f = foeOf(D), n = D.q.length;
    const hits = D.ok.filter(Boolean).length;
    const body = !n ? `<p class="fsub">Pas encore de questions : fais une première leçon dans le Voyage.</p>`
      : D.done ? `<p class="dres ${D.win ? "win" : ""}">${D.win ? "Victoire" : "Défaite honorable"} · ${hits}/${n} ${D.win ? "✓" : ""}</p><p class="fsub">${D.win ? "Reviens demain : un nouveau monstre t'attend." : "Les questions ratées reviennent demain au round 1."}</p>`
      : `<p class="fsub">${D.i ? `Reprendre · question ${D.i + 1}/${n}` : `${D.ex ? `Reprise express après ${D.ex} jours de pause · ${n} questions · 3 min` : `${n} questions · 10 min · ${[1, 2, 3, 4, 5].map(r => D.q.filter(x => x.r === r).length).filter(Boolean).join(" + ")} par round`}`}</p><button class="btn big" id="dgo">⚔ ${D.i ? "Reprendre le combat" : "Lancer le combat du jour"}</button>`;
    return `<div class="dcard ${D.done ? "done" : ""}"><div class="dfoe">${AR().foeSvg(f, 70)}</div><div style="flex:1"><p class="stype">闘 Combat du jour</p><h3>${esc(f.n)}</h3>${body}</div></div>`;
  }
  function wireCard(root, after) { const b = root.querySelector("#dgo"); if (b) b.onclick = () => run(after); }

  function hpBars(D) {
    const n = D.q.length, nd = need(D), hits = D.ok.filter(Boolean).length, miss = D.ok.filter(x => x === false).length;
    const foeHp = Math.max(0, 100 - hits / nd * 100), meHp = Math.max(4, 100 - miss / (n - nd + 1) * 100);
    return { foeHp, meHp };
  }
  function run(after) {
    const D = state(), a = AR()._A(), f = foeOf(D), lv = AR().level(a);
    if (!D.q.length || D.done) return;
    const show = () => {
      if (D.i >= D.q.length) return finish();
      const it = D.q[D.i], R = resolve(it.ref);
      if (!R) { D.i++; APP().save(); return show(); }
      const l = R.l, order = shuffle(l.options.map((_, j) => j)), hp = hpBars(D);
      const baseShown = !!(l.base && R.kind === "l" && (it.r === 2 || it.r === 5) && !a.done[l.id]);
      APP().open(`<div class="dfight">
          <div class="dside" id="dme">${(window.MOSHO.art || window.MOSHO.draw)(a, lv, 72)}<div class="hp"><i style="width:${hp.meHp}%"></i></div></div>
          <div class="vs">VS</div>
          <div class="dside" id="dfoe">${AR().foeSvg(f, 66)}<div class="hp foe"><i style="width:${hp.foeHp}%"></i></div></div>
        </div>
        <p class="stype">${ROUNDS[it.r]} · ${D.i + 1}/${D.q.length}</p>${window.RECALL && R.kind !== "c" ? window.RECALL.ctx(l, R.cid) : ""}
        <h3>${esc(R.cid === "nl" || R.cid === "jp" ? "Langue · " + (R.cid === "nl" ? "néerlandais" : "japonais") : l.title || (R.kind === "d" ? "Question inédite" : ""))}</h3>
        ${R.kind === "c" ? `<p class="fsub">${esc((window.CASE_CATS || {})[l.cat] || "Cas")}</p><div class="base">${esc(l.sit)}</div>` : ""}
        ${l.base && R.kind === "l" && (it.r === 2 || it.r === 5) && !a.done[l.id] ? `<div class="base">${esc(l.base)}</div>` : ""}
        ${l.ex ? `<p class="word lx">${esc(l.ex)}</p>${l.exr ? `<p class="fsub" style="text-align:center">${esc(l.exr)}</p>` : ""}${R.cid === "nl" || R.cid === "jp" ? `<button class="say big" id="dsay">🔊 Écouter</button>` : ""}` : ""}
        ${window.QCODE ? window.QCODE(l) : ""}
        ${l.want ? `<p class="fsub" style="margin-top:10px">Résultat attendu</p><pre class="codeblk want">${esc(l.want)}</pre>` : ""}
        <p class="task">${esc(l.q)}</p>
        <div class="opts ${l.want ? "codeopts" : ""}">${order.map(j => `<button class="opt" data-o="${j}">${esc(l.options[j])}</button>`).join("")}</div>
        ${(a.hints || 0) > 0 && l.options.length > 2 ? `<button class="btn ghost" id="dhint">💡 Utiliser un indice (${a.hints})</button>` : ""}<div id="dfb"></div>`, "--accent");
      { const pn = document.querySelector("#sheet .sheet-panel"); if (pn) pn.scrollTop = 0; }
      const sy = document.querySelector("#sheet-body #dsay"); if (sy) sy.onclick = () => window.LANG && window.LANG.say(R.cid, l.ex);
      const hb = document.querySelector("#sheet-body #dhint");
      if (hb) hb.onclick = () => { const wrong = [...document.querySelectorAll("#sheet-body [data-o]")].filter(x => +x.dataset.o !== l.answer && !x.disabled); if (!wrong.length) return; const w = wrong[Math.floor(Math.random() * wrong.length)]; w.disabled = true; w.style.opacity = ".3"; a.hints--; APP().save(); APP().track("hint"); hb.remove(); };
      document.querySelectorAll("#sheet-body [data-o]").forEach(b => b.onclick = () => {
        const good = +b.dataset.o === l.answer; const hb2 = document.querySelector("#sheet-body #dhint"); if (hb2) hb2.remove();
        document.querySelectorAll("#sheet-body [data-o]").forEach(x => { x.disabled = true; if (+x.dataset.o === l.answer) x.classList.add("ok"); else if (x === b) x.classList.add("ko"); });
        const gain = reward(R, it, good, a);
        { const xg = /\+(\d+) XP/.exec(gain || ""); if (xg) D.xp = (D.xp || 0) + +xg[1]; } // v8.7 : pour le récap (affichage seul)
        D.ok[D.i] = good; D.i++; APP().save();
        const hp2 = hpBars(D), tgt = document.querySelector(good ? "#sheet-body #dfoe" : "#sheet-body #dme");
        document.querySelector("#sheet-body #dfoe .hp i").style.width = hp2.foeHp + "%";
        document.querySelector("#sheet-body #dme .hp i").style.width = hp2.meHp + "%";
        if (tgt) { tgt.classList.add("hit"); tgt.insertAdjacentHTML("beforeend", `<span class="hitfx">${good ? "バキッ！" : "ドカッ！"}</span>`); }
        // v9.1 (João) : le retour s'ouvre en pop-up (bonne réponse, explication, « Revoir la notion »), puis OK = question suivante.
        const LGQ = R.cid === "nl" || R.cid === "jp", fb = { good, id: "dnext", answer: l.options[l.answer], code: !!l.want, want: l.want, title: LGQ ? l.title : "", explain: l.explain, gain,
          sub: good ? "Coup critique !" : "Il encaisse. Cette question revient demain.", review: !good && window.RECALL && R.kind !== "c" ? window.RECALL.review(l, R.cid, { noBase: baseShown }) : "", ok: show };
        if (window.ISLES && window.ISLES.pop) setTimeout(() => window.ISLES.pop(fb), matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 420);
        else { document.querySelector("#sheet-body #dfb").innerHTML = `<p class="note">${good ? "✓" : "✗"} ${esc(l.explain || "")}</p><button class="btn" id="dnext">OK</button>`; document.querySelector("#sheet-body #dnext").onclick = show; }
      });
    };
    const finish = () => {
      const hits = D.ok.filter(Boolean).length, win = hits >= need(D);
      D.done = true; D.win = win;
      a.food += win ? 2 : 1; a.ryo += win ? 60 : 25;
      if (win) { a.dwins = (a.dwins || 0) + 1; }
      APP().markDone("code"); APP().track("daily:" + (win ? "win" : "lose")); APP().save();
      if (win && window.MOSHO) window.MOSHO.fx("win", "Victoire !", `${hits}/${D.q.length} · ${foeOf(D).n} est battu`);
      const AR = window.ART || {}, pose = AR[win ? "win" : "lose"] ? `<img class="art-pose" src="img/${AR[win ? "win" : "lose"]}" alt="" decoding="async">` : "";
      // v8.7 « Lois UX » (règle du pic et de la fin) : la fin du combat devient un récap mémorable. Récompenses inchangées (ci-dessus).
      APP().open(recapHtml(D, { win, hits, pose, ryo: win ? 60 : 25, food: win ? 2 : 1, foe: foeOf(D) }), "--accent");
      wireRecap();
      wireBonus();
      if (after) after();
    };
    show();
  }
  // ---------- v8.7 « Lois UX » : récap de fin de combat et prochain pas ----------
  const shortName = c => String((c && c.name) || "").replace(/^Voie (du |de l'|des |de la |de )/, "");
  // Le prochain pas, partagé par le récap et La page : examen prêt, sinon la leçon suivante de la voie de l'arc, sinon une autre voie.
  function nextStep() {
    if (!AR()) return null;
    const a = AR()._A(), done = a.done || {}, K = window.KEIKO, ex = K && K.examReady && K.examReady();
    if (ex) return ex.tried
      ? { k: "🥋", t: `Entraînement d'examen · ${shortName(ex.c)} ${ex.g.name}`, s: "Le vrai examen se retente demain. Ce soir : questions inédites, avec correction.", cta: "S'entraîner", go: () => AR().openVoie(ex.cid) }
      : { k: "🏆", t: `Passage de grade · ${shortName(ex.c)} ${ex.g.name}`, s: `${ex.g.exam.items.length} questions, il en faut ${ex.g.exam.pass}${ex.fail ? ` · dernier essai ${ex.fail.s}` : ""}.`, cta: "Passer le grade", go: () => AR().openVoie(ex.cid) };
    const n = arcNow(), first = n.arc && !n.future && CU()[n.arc.voie] ? n.arc.voie : "py";
    for (const cid of [first, "py", "sql", "js", "donnee", "ia", "agents", "claude", "outils", "lake"]) {
      const cg = curGrade(cid); if (!cg) continue;
      const l = cg.g.lessons.find(x => !done[x.id]); if (!l) continue;
      return { k: cg.g.kanji || "道", t: `Leçon suivante · ${shortName(cg.c)} ${cg.g.name}`, s: l.title || "", cta: "Continuer la voie", go: () => AR().openVoie(cid) };
    }
    return window.TOME && window.TOME.quick ? { k: "⚡", t: "Combat rapide", s: "Tes voies sont à jour : un combat de révision sur ce que tu sais déjà.", cta: "Combat rapide", go: () => { APP().close(); window.TOME.quick(); } } : null;
  }
  function roundsOf(D) {
    const out = [];
    [1, 2, 3, 4, 5].forEach(r => {
      const idx = D.q.map((x, i) => x.r === r ? i : -1).filter(i => i >= 0); if (!idx.length) return;
      const what = [];
      idx.forEach(i => {
        const R = resolve(D.q[i].ref); if (!R) return;
        const w = R.kind === "c" ? ((window.CASE_CATS || {})[R.l.cat] || "Cas de mission")
          : R.cid === "nl" ? "Néerlandais" : R.cid === "jp" ? "Japonais"
          : `${shortName(CU()[R.cid]) || "Voie"}${R.kind === "d" ? " · question d'examen" : R.l.title ? " · " + R.l.title : ""}`;
        if (!what.includes(w)) what.push(w);
      });
      out.push({ r, label: ROUNDS[r], ok: idx.filter(i => D.ok[i]).length, n: idx.length, marks: idx.map(i => D.ok[i] ? 1 : 0), what: what.slice(0, 2) });
    });
    return out;
  }
  function recapHtml(D, o) {
    const st = APP().streak ? APP().streak() : { n: 0 }, gift = Math.floor(st.n / 3) * 3 + 3, ns = nextStep(), xp = D.xp || 0, R = roundsOf(D);
    const rw = (v, l, cls) => `<div class="rc-rw ${cls}"><b data-count="${v}">+${v}</b><small>${l}</small></div>`;
    return `<div class="rc ${o.win ? "win" : "lose"}" role="group" aria-label="Récap du Combat du jour">
      <div class="rc-head"><div class="rc-burst" aria-hidden="true"></div>${o.pose}
        <p class="rc-k" aria-hidden="true">${o.win ? "撃破" : "根性"}</p>
        <h2 class="rc-title">${o.win ? "Victoire !" : "Bel effort !"}</h2>
        <p class="rc-sub">${o.hits}/${D.q.length} coups portés · il en fallait ${need(D)}. ${o.win ? `${esc(o.foe.n)} est battu.` : "Les ratés reviennent demain au round 1 : c'est là que ça rentre."}</p></div>
      <div class="rc-rws">${rw(o.ryo, "ryō", "ryo")}${rw(o.food, "onigiri", "food")}${xp ? rw(xp, "XP", "xp") : ""}</div>
      <p class="rc-h">Ce que tu as entraîné</p>
      <ul class="rc-rounds">${R.map((x, i) => `<li style="--d:${i}"><div class="rc-rl"><b>${esc(x.label)}</b><span class="rc-sc">${x.ok}/${x.n}</span></div>
        <div class="rc-what">${x.what.map(w => `<span>${esc(w)}</span>`).join("")}</div>
        <div class="rc-bar"><i style="--w:${Math.round(x.ok / x.n * 100)}%"></i></div></li>`).join("")}</ul>
      <div class="rc-streak"><span class="rc-fire" aria-hidden="true">🔥</span><div><b>${st.n} jour${st.n > 1 ? "s" : ""} d'affilée</b><small>${st.joker ? "Joker de la semaine utilisé · " : ""}cadeau de série à ${gift} jours${gift - st.n === 1 ? " : demain !" : ""}</small></div></div>
      ${ns ? `<button class="btn big rc-next" id="rcnext"><small>Ton prochain pas</small>${esc(ns.k)} ${esc(ns.t)} ▸</button>${ns.s ? `<p class="rc-ns">${esc(ns.s)}</p>` : ""}` : ""}
    </div>
    ${bonusHtml()}
    <button class="btn ghost" data-close>Fermer</button>`;
  }
  function wireRecap() {
    const b = document.querySelector("#sheet-body"); if (!b) return;
    const nb = b.querySelector("#rcnext"); if (nb) nb.onclick = () => { const ns = nextStep(); APP().track("recap:next"); if (ns) ns.go(); };
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (RM) return;
    b.querySelectorAll("[data-count]").forEach((el, k) => {
      const to = +el.dataset.count, t0 = performance.now() + 380 + k * 160;
      el.textContent = "+0";
      const step = now => { const p = Math.max(0, Math.min(1, (now - t0) / 900)), e = 1 - Math.pow(1 - p, 3); el.textContent = "+" + Math.round(to * e); if (p < 1 && el.isConnected) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    });
  }

  function reward(R, it, good, a) {
    const t = today(), stat = (CU()[R.cid] || {}).stat;
    const addXp = n => { if (stat && a.xp[stat] != null) { a.xp[stat] += n; return `+${n} XP`; } return ""; };
    if (R.kind === "c") {
      a.caseSeen = [...(a.caseSeen || []).filter(x => x !== R.l.id), R.l.id];
      a.dretry = (a.dretry || []).filter(x => x.ref !== it.ref);
      if (!good) { a.dretry.push({ ref: it.ref, due: addDays(t, 1) }); return ""; }
      const k = R.l.cat === "ia" ? "ia" : "data"; a.xp[k] += 15; return "+15 XP";
    }
    if (R.cid === "nl" || R.cid === "jp") APP().markDone(R.cid);
    if (R.kind === "d") {
      a.dretry = (a.dretry || []).filter(x => x.ref !== it.ref);
      if (!good) { a.dretry.push({ ref: it.ref, due: addDays(t, 1) }); return ""; }
      return addXp(10);
    }
    const id = R.l.id;
    if (!good) { a.rev[id] = { due: addDays(t, 1), step: 0 }; return ""; }
    if (!a.done[id]) { a.done[id] = true; a.rev[id] = { due: addDays(t, 1), step: 0 }; APP().track("lesson:" + id); return addXp(30 * arcBoost(R.cid)); }
    const r = a.rev[id];
    if (r && r.due <= t) { const step = (r.step || 0) + 1; if (step >= 3) delete a.rev[id]; else a.rev[id] = { due: addDays(t, [1, 3, 7][step]), step }; }
    return addXp(5);
  }

  // ---------- Bonus du jour : une leçon de langue OU la question d'entretien (OU le boost) ----------
  const IQ = () => window.INTERVIEW || [];
  const dayIdx = () => Math.floor(new Date(today()).getTime() / 864e5);
  const iqOfDay = () => IQ().length ? IQ()[dayIdx() % IQ().length] : null;
  function bonusDone() { const st = APP().store; return !!((st.interview || {})[today()] || (st.days[today()] || []).some(x => x === "nl" || x === "jp")); }
  function bonusHtml() {
    const q = iqOfDay(), done = bonusDone();
    return `<div class="bonus"><p class="stype">🎁 Bonus au choix · 5 min ${done ? "· fait ✓" : ""}</p>
      <div class="bopts">
        ${q ? `<button class="bopt" data-bonus="iq"><b>英</b>Question d'entretien en anglais</button>` : ""}
        <button class="bopt" data-bonus="nl"><b>蘭</b>Une leçon de néerlandais</button>
        <button class="bopt" data-bonus="jp"><b>日</b>Une leçon de japonais</button>
      </div><p class="note">Un des trois garde ta série « complète ».</p></div>`;
  }
  function wireBonus(root) {
    (root || document).querySelectorAll("[data-bonus]").forEach(b => b.onclick = () => {
      const k = b.dataset.bonus; APP().track("bonus:" + k);
      if (k === "iq") return interview();
      if (AR()) AR().openVoie(k);
    });
  }
  function interview() {
    const q = iqOfDay(); if (!q) return;
    const st = APP().store; st.interview = st.interview || {};
    const prev = st.interview[today()];
    APP().open(`<div class="tagline"><span class="kanji">英</span>Interview practice · ${esc(q.cat)}</div>
      <h3>${esc(q.q)}</h3>
      <p class="fsub">${esc(q.fr)}</p>
      <details><summary>Une structure qui marche</summary><p>${esc(q.tip)}</p><p class="fsub">${esc(q.key)}</p></details>
      <textarea id="iqa" rows="6" placeholder="Answer in English, 4 to 6 sentences. Dictate it with the microphone of your keyboard.">${esc(prev ? prev.a : "")}</textarea>
      <button class="btn ghost" id="iqmic" style="width:100%">🎙 Dicter en anglais</button><p class="note" id="iqmicn" hidden></p>
      <button class="btn" id="iqok" style="background:var(--ai)">Enregistrer ma réponse</button>
      <p class="note">Je relis tes réponses le dimanche et je te renvoie un retour dans le Radar (onglet Moi › Carrière).</p>`, "--ai");
    // Revue du 2026-12-20 : 1 seule réponse d'entretien en 3 semaines, et João dicte plus qu'il ne tape.
    // Dictée en anglais (en-GB) qui s'ajoute au texte déjà écrit ; sans reconnaissance vocale, on renvoie au micro du clavier.
    { const R = window.SpeechRecognition || window.webkitSpeechRecognition, mb = document.querySelector("#sheet-body #iqmic"),
        ta = document.querySelector("#sheet-body #iqa"), nt = document.querySelector("#sheet-body #iqmicn");
      let rec = null;
      mb.onclick = () => {
        if (rec) { rec.stop(); return; }
        if (!R) { nt.hidden = false; nt.textContent = "Ton navigateur ne fait pas la dictée intégrée : touche le 🎤 de ton clavier (langue anglaise) et parle."; ta.focus(); return; }
        try {
          const base = ta.value.trim(); rec = new R(); rec.lang = "en-GB"; rec.interimResults = true; rec.continuous = true;
          mb.textContent = "⏹ Arrêter la dictée"; mb.classList.add("rec");
          rec.onresult = e => { const t = [...e.results].map(x => x[0].transcript).join(" ").trim(); ta.value = (base ? base + " " : "") + t; };
          const end = () => { rec = null; mb.textContent = "🎙 Dicter en anglais"; mb.classList.remove("rec"); };
          rec.onend = end; rec.onerror = () => { end(); nt.hidden = false; nt.textContent = "Micro refusé : autorise-le, ou écris."; };
          rec.start(); APP().track("interview:voice");
        } catch { rec = null; ta.focus(); }
      }; }
    document.querySelector("#sheet-body #iqok").onclick = () => {
      const v = document.querySelector("#sheet-body #iqa").value.trim(); if (v.length < 20) return;
      st.interview[today()] = { id: q.id, q: q.q, a: v }; APP().markDone("en"); APP().track("interview"); APP().save();
      APP().open(`<div class="result win"><h3>Saved ✓</h3><p>Réponse enregistrée. Retour dimanche. +40 de puissance.</p></div><button class="btn ghost" data-close>Fermer</button>`, "--ai");
      APP().refresh();
    };
  }

  // ---------- Rival du dimanche : toi contre ta semaine passée ----------
  function weekStats(start) {
    const st = APP().store, U = st.usage || {}, a = st.arena || {};
    let lessons = 0, active = 0, daily = 0;
    for (let i = 0; i < 7; i++) {
      const d = addDays(start, i), u = U[d] || {};
      lessons += Object.keys(u).filter(k => k.startsWith("lesson:")).length;
      daily += (u["daily:win"] || 0) + (u["daily:lose"] || 0);
      if ((st.days[d] || []).length) active++;
    }
    const exams = Object.values(a.exams || {}).filter(e => e.d >= start && e.d <= addDays(start, 6)).length;
    const iv = Object.keys(st.interview || {}).filter(d => d >= start && d <= addDays(start, 6)).length;
    return { active, daily, lessons, exams, iv };
  }
  function rival() {
    const t = new Date(today()), mon = addDays(today(), -((t.getDay() + 6) % 7));
    const me = weekStats(mon), old = weekStats(addDays(mon, -7));
    const rows = [["Jours actifs", "active"], ["Combats du jour", "daily"], ["Leçons", "lessons"], ["Grades", "exams"], ["Réponses en anglais", "iv"]];
    const score = rows.reduce((s, [, k]) => s + Math.sign(me[k] - old[k]), 0);
    return `<div class="rival"><p class="stype">⚔ Rival : toi, la semaine dernière ${new Date(today()).getDay() === 0 ? "· c'est dimanche, verdict !" : ""}</p>
      ${rows.map(([n, k]) => `<div class="rrow"><span>${n}</span><b class="${me[k] > old[k] ? "up" : me[k] < old[k] ? "down" : ""}">${me[k]}</b><em>${old[k]}</em></div>`).join("")}
      <p class="fsub">${score > 0 ? "Tu bats ton rival. Garde le rythme, pas l'excès." : score < 0 ? "Ton rival mène. Un combat du jour par jour suffit à le rattraper." : "Égalité. Le prochain combat fait la différence."}</p></div>`;
  }

  // ---------- Pokédex de compétences : une carte par niveau de voie maîtrisé ----------
  function dex() {
    const a = AR() ? AR()._A() : {}, cards = [];
    Object.entries(CU()).forEach(([cid, c]) => c.grades.forEach((g, gi) => (g.levels || []).forEach((lvName, n) => {
      const ls = g.lessons.filter(l => l.lv === n + 1); if (!ls.length) return;
      const ok = ls.every(l => a.done[l.id]), anchored = ok && ls.every(l => !(a.rev || {})[l.id]);
      cards.push({ cid, c, g, gi, n: lvName, ok, rar: !ok ? 0 : (a.exams || {})[g.key] ? 3 : anchored ? 2 : 1 });
    })));
    const got = cards.filter(x => x.ok).length, R = ["", "Commune", "Rare", "Légendaire"];
    const sets = Object.entries(CU()).map(([cid, c]) => { const cs = cards.filter(x => x.cid === cid); return { c, cid, got: cs.filter(x => x.ok).length, tot: cs.length }; });
    return `<p class="fsub" style="margin:0 4px 8px">${got}/${cards.length} cartes · commune = niveau réussi, rare = révisions ancrées, légendaire = grade obtenu</p>
      ${sets.map(s => `<details class="dexset"><summary>${esc(s.c.kanji)} ${esc(s.c.name)} · ${s.got}/${s.tot}${s.got === s.tot && s.tot ? " · série complète 🏆" : ""}</summary>
        <div class="dexgrid">${cards.filter(x => x.cid === s.cid).map(x => `<div class="dexc r${x.rar}" title="${esc(R[x.rar] || "À découvrir")}"><i>${x.ok ? esc(x.g.kanji) : "?"}</i><span>${x.ok ? esc(x.n) : "???"}</span><em>${esc(x.g.name)}</em></div>`).join("")}</div></details>`).join("")}`;
  }

  // ---------- v3 : rappel aïkido en un geste (ressenti du cours, ou « pas de cours ») ----------
  const FEEL = ["😣", "😕", "🙂", "😃", "🔥"];
  function aikiNudge() {
    const st = APP().store, t = today(), log = ((st.aiki || {}).log || []);
    if (!st.showAiki) return ""; // v10.5 (João, 2026-12-28) : l'aïkido sort de cette appli (future appli du club)
    if (st.aikiAsk === t || log.some(e => e.d === t)) return "";
    return `<div class="dayref aikin"><span class="kanji" style="--c:var(--aiki)">合</span><div style="flex:1"><p class="fsub">Aïkido · 1 geste</p><h4>Cours aujourd'hui ? Ton ressenti :</h4>
      <div class="feelrow">${FEEL.map((f, i) => `<button class="opt feel" data-feel="${i}">${f}</button>`).join("")}<button class="opt feel" data-feel="-1">Pas de cours</button></div></div></div>`;
  }
  function wireAiki(root, after) {
    root.querySelectorAll("[data-feel]").forEach(b => b.onclick = () => {
      const st = APP().store, r = +b.dataset.feel;
      st.aikiAsk = today();
      if (r >= 0) { st.aiki = st.aiki || { st: {}, ts: {} }; st.aiki.log = st.aiki.log || []; st.aiki.log.push({ d: today(), ids: [], r, n: "" }); APP().markDone("aiki"); APP().track("aiki-log"); }
      APP().save(); if (after) after();
    });
  }

  window.DAILY = { nextStep, goalAct, wireGoals, mission, aikiNudge, wireAiki, card, wireCard, run, arcNow, arcBoost, arcBanner, arcMap, power, powerCard, bonusHtml, wireBonus, interview, rival, dex, goalDone };
})();
