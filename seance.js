// Séance du jour, cap et progression (refonte « Infos + Training », REFONTE.md, 2026-12-08).
// Pas de monstre, pas de points de vie, pas de monnaie : des questions, une correction immédiate, un score.
(() => {
  const esc = s => String(s ?? "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  const APP = () => window.APP, D = () => window.DOJO;
  const today = () => window.APP.today;
  const shuffle = arr => arr.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(p => p[1]);
  const short = c => { const s = c.name.replace(/^Voie (du |de l'|des |de la |de )/, ""); return s[0].toUpperCase() + s.slice(1); };

  // ---------- Cap : la voie prioritaire ----------
  function capOf() {
    const d = D(), a = d.A(), CU = d.CU, pin = APP().store.capPin;
    const qcmLeft = cid => { const c = CU[cid]; return !!c && !c.lang && c.grades.some(g => g.exam.kind === "quiz" && !(a.exams || {})[g.key]); };
    const cid = pin && CU[pin] && !CU[pin].lang && d.nextLesson(pin) ? pin : (window.CAP || []).find(qcmLeft) || d.ORDER.find(qcmLeft);
    if (!cid) return null;
    const n = d.nextLesson(cid);
    return n && { cid, ...n, pinned: cid === pin };
  }
  // État d'un grade : examen prêt, tenté, raté, ou leçons restantes.
  function gradeNote(cid, n) {
    const a = D().A(), g = n.g, s = n.st;
    if (s.done < s.total) return { ready: false, txt: `${s.done}/${s.total} leçons` };
    const tried = (a.examTry || {})[g.key] === today(), fail = (a.examFail || {})[g.key];
    const last = fail ? ` · dernier essai ${fail.s}/${g.exam.items.length}, il en faut ${g.exam.pass}` : "";
    return { ready: true, tried, fail, txt: `${s.done}/${s.total} leçons · ${tried ? "examen tenté aujourd'hui, retente demain" : "examen prêt"}${last}` };
  }
  // Ligne « Objectif » de l'accueil. Comme l'ancienne carte « prochain pas » : un examen prêt ou raté passe en premier.
  function capLine() {
    const d = D(), cap = capOf(), out = [];
    d.ORDER.forEach(cid => {
      if (out.length || (cap && cid === cap.cid)) return;
      const n = d.nextLesson(cid);
      if (n && n.open && n.g.exam.kind === "quiz" && n.st.done >= n.st.total) out.push({ cid, n, hot: true });
    });
    if (cap) out.unshift({ cid: cap.cid, n: cap });
    if (!out.length) return `<div class="capline" data-s="train"><span class="kanji">皆</span><div><p class="fsub">Objectif</p><h4>Toutes les voies du cap sont validées</h4></div><span class="chev">›</span></div>`;
    return out.map(({ cid, n, hot }) => {
      const c = n.c, gn = gradeNote(cid, n);
      return `<div class="capline ${gn.ready ? "ready" : ""}" data-s="voie:${cid}" style="--c:var(${n.g.color})"><span class="kanji">${esc(n.g.kanji)}</span>
        <div style="flex:1"><p class="fsub">${hot ? "Examen prêt aussi" : "Objectif"}${!hot && n.pinned ? " · épinglé" : ""}</p><h4>Grade ${esc(short(c))} ${esc(n.g.name)}</h4><p class="fsub">${esc(gn.txt)}</p>
        <div class="mini"><i style="width:${n.st.done / n.st.total * 100}%"></i></div></div><span class="chev">›</span></div>`;
    }).join("");
  }
  // Grande carte du cap, en tête de l'onglet Training.
  function capCard() {
    const cap = capOf();
    if (!cap) return `<div class="capcard"><h3>Cap atteint</h3><p class="fsub">Tous les grades à QCM de tes voies sont validés. Choisis une voie ci-dessous et vise le grade Master.</p></div>`;
    const { cid, c, g, gi, st, l, i } = cap, gn = gradeNote(cid, cap);
    const act = !gn.ready ? (l ? `<button class="btn big" data-s="lesson:${g.key}:${i}">Continuer · ${esc(l.title)}</button>` : "")
      : g.exam.kind !== "quiz" ? `<button class="btn big" data-s="write:${cid}:${gi}">📜 Examen de maître · ${g.exam.items.length} scripts</button>`
      : gn.tried ? `<button class="btn big" data-s="drill:${cid}:${gi}">🥋 Entraînement d'examen</button>`
      : `<button class="btn big" data-s="exam:${cid}:${gi}">📜 Passer l'examen · ${g.exam.pass}/${g.exam.items.length} pour réussir</button><button class="btn ghost" data-s="drill:${cid}:${gi}">🥋 M'entraîner d'abord</button>`;
    return `<div class="capcard" style="--c:var(${g.color})">
      <div class="caphead"><span class="kanji">${esc(c.kanji)}</span><div style="flex:1"><p class="fsub">Ton cap${cap.pinned ? " · épinglé" : ""}</p><h3>${esc(c.name)}</h3><p class="fsub">Grade ${esc(g.name)} · ${esc(g.verb)}</p></div></div>
      <div class="gsteps">${c.grades.map((x, n) => `<span class="${n < gi ? "ok" : n === gi ? "on" : ""}" style="--c:var(${x.color})">${n < gi ? "✓" : esc(x.kanji)} ${esc(x.name)}</span>`).join("")}</div>
      <div class="mini big"><i style="width:${st.done / st.total * 100}%"></i></div><p class="fsub">${esc(gn.txt)}</p>
      ${act}<button class="btn ghost" data-s="voie:${cid}">Voir la voie</button></div>`;
  }

  // ---------- Progression : de vraies preuves ----------
  function progress() {
    const d = D(), a = d.A(), CU = d.CU, ex = a.exams || {}, badges = [];
    [...d.ORDER, "nl", "jp", ...Object.keys(CU)].filter((x, i, arr) => CU[x] && arr.indexOf(x) === i).forEach(cid => CU[cid].grades.forEach(g => {
      if (ex[g.key]) badges.push(`<span class="gbadge" style="--c:var(${g.color})" title="Réussi le ${esc(ex[g.key].d.split("-").reverse().join("/"))}"><b>${esc(g.kanji)}</b>${esc(short(CU[cid]))} · ${esc(g.name)}</span>`);
    }));
    const lessons = Object.keys(a.done || {}).length, due = d.dueList(a).length, s = APP().streak();
    return `<div class="progress">
      <div class="pstats"><div><b>${s.n}</b><span>jour${s.n > 1 ? "s" : ""} de suite${s.joker ? " 🃏" : ""}</span></div><div><b>${badges.length}</b><span>grade${badges.length > 1 ? "s" : ""}</span></div><div><b>${lessons}</b><span>leçons réussies</span></div></div>
      <div class="gbadges">${badges.join("") || `<p class="fsub">Pas encore de grade : le premier t'attend au bout de ton cap.</p>`}</div>
      ${due ? `<div class="revrow"><span>🔁 <b>${due}</b> révision${due > 1 ? "s" : ""} en attente</span><button class="btn small" data-s="rev">Les faire</button></div>` : `<p class="fsub">✓ Aucune révision en attente.</p>`}
    </div>`;
  }

  // ---------- Langue du jour : néerlandais lun, mar, jeu, ven ; japonais mer, sam ; dimanche libre ----------
  const LANGS = { nl: ["Néerlandais", "蘭", "--nl"], jp: ["Japonais", "日", "--jp"] };
  const WEEK = { 1: "nl", 2: "nl", 3: "jp", 4: "nl", 5: "nl", 6: "jp", 0: null };
  function langDay() {
    const lang = WEEK[new Date().getDay()];
    if (!lang) return `<div class="langday"><p class="fsub">Langue du jour</p><h4>Dimanche libre</h4><p class="fsub">Si l'envie te prend :</p>
      <div class="two"><button class="btn ghost" data-s="voie:nl">蘭 Néerlandais</button><button class="btn ghost" data-s="voie:jp">日 Japonais</button></div></div>`;
    const [name, k, col] = LANGS[lang], n = D().nextLesson(lang), done = ((APP().store.days || {})[today()] || []).includes(lang);
    if (!n) return `<div class="langday" style="--c:var(${col})" data-s="voie:${lang}"><p class="fsub">Langue du jour · ${name}</p><h4>Les 5 niveaux sont validés</h4></div>`;
    const sub = n.l ? `Niveau ${n.g.n} · leçon ${n.i + 1}/${n.st.total} · ${esc(n.l.title)}` : "Examen de passage prêt 📜";
    return `<div class="langday ${done ? "ok" : ""}" style="--c:var(${col})"><span class="kanji">${k}</span><div style="flex:1"><p class="fsub">Langue du jour · ${name}${done ? " · fait ✓" : ""}</p><h4>${sub}</h4></div>
      <button class="btn small" data-s="${n.l && n.open ? `lesson:${n.g.key}:${n.i}` : `voie:${lang}`}">${done ? "Encore une" : "Ouvrir"}</button></div>`;
  }

  // ---------- Séance du jour : 3 blocs ----------
  const BLOCS = { 1: ["Révisions", "復"], 2: ["Avancer", "進"], 3: ["Examen", "試"] };
  const lessonOf = id => { const L = window.LESSONS || {}; for (const [k, t] of Object.entries(L)) { const l = t.lessons.find(x => x.id === id); if (l) return { k, t, l }; } return null; };
  function resolve(ref) {
    const p = ref.split(":");
    if (p[0] === "l") { const f = lessonOf(p[1]); return f && f.l.quiz ? { kind: "l", ...f, cid: f.t.cursus } : null; }
    if (p[0] === "d") { const c = D().CU[p[1]], g = c && c.grades[+p[2]], l = g && (g.drill || [])[+p[3]]; return l ? { kind: "d", l, t: window.LESSONS[g.key], cid: p[1], gi: +p[2], k: g.key } : null; }
    return null;
  }
  function build() {
    const d = D(), a = d.A(), t = today(), cap = capOf();
    const q = [], used = new Set(), nb = r => q.filter(x => x.r === r).length;
    const add = (r, ref) => { if (used.has(ref) || !resolve(ref)) return false; used.add(ref); q.push({ r, ref }); return true; };
    // Bloc 1 : les questions ratées qui reviennent, puis les révisions dues (3 max).
    (a.dretry || []).filter(x => x.due <= t).forEach(x => nb(1) < 3 && add(1, x.ref));
    d.dueList(a).forEach(id => nb(1) < 3 && add(1, "l:" + id));
    if (cap) {
      // Bloc 2 : la suite de la voie prioritaire ; si le grade est fini, des questions inédites du grade.
      if (cap.open) cap.g.lessons.filter(l => !a.done[l.id]).slice(0, 2).forEach(l => l.quiz && add(2, "l:" + l.id));
      const drills = shuffle((cap.g.drill || []).map((_, i) => `d:${cap.cid}:${cap.gi}:${i}`));
      while (!nb(2) && drills.length) add(2, drills.shift());
      // Bloc 3 : 1 à 2 questions d'examen du grade visé.
      while (nb(3) < 2 && drills.length) add(3, drills.shift());
      if (!nb(3)) shuffle(cap.g.lessons.filter(l => l.quiz && l.lv >= 6 && a.done[l.id])).slice(0, 2).forEach(l => add(3, "l:" + l.id));
    }
    if (q.length < 3) shuffle(Object.values(window.LESSONS || {}).filter(x => x.cursus && !x.lang).flatMap(x => x.lessons.filter(l => l.quiz && a.done[l.id]))).forEach(l => q.length < 5 && add(1, "l:" + l.id));
    q.sort((x, y) => x.r - y.r);
    return { d: t, cid: cap && cap.cid, q, i: 0, ok: [], done: false };
  }
  function state() {
    const st = APP().store;
    if (!st.daily || st.daily.d !== today() || !Array.isArray(st.daily.q)) { st.daily = build(); APP().save(); }
    return st.daily;
  }
  const hits = S => S.ok.filter(Boolean).length;
  const perBloc = S => [1, 2, 3].map(r => { const idx = S.q.map((x, i) => x.r === r ? i : -1).filter(i => i >= 0); return idx.length ? `${BLOCS[r][0]} ${idx.filter(i => S.ok[i]).length}/${idx.length}` : ""; }).filter(Boolean).join(" · ");

  function card() {
    if (!D()) return "";
    const S = state(), n = S.q.length;
    const blocs = `<div class="sblocs">${[1, 2, 3].map(r => { const c = S.q.filter(x => x.r === r).length; return c ? `<span><b>${BLOCS[r][1]}</b>${BLOCS[r][0]} · ${c}</span>` : ""; }).join("")}</div>`;
    const bodyHtml = !n ? `<p class="fsub">Pas encore de questions : fais une première leçon de ton cap dans 修 Training.</p>`
      : S.done ? `<p class="sscore">${hits(S)}/${n} <span>✓ faite</span></p><p class="fsub">${esc(perBloc(S))}. Les ratées reviennent demain en révision.</p><button class="btn ghost" data-s="practice">Rejouer en entraînement (sans effet)</button>`
      : `${blocs}<button class="btn big" data-s="go">${S.i ? `Reprendre · question ${S.i + 1}/${n}` : `Commencer · ${n} questions, ~10 min`}</button>`;
    return `<div class="scard ${S.done ? "done" : ""}"><p class="stype">修 Séance du jour</p>${bodyHtml}</div>`;
  }
  function reward(R, it, good) {
    const d = D(), a = d.A(), t = today();
    if (R.kind === "d") {
      a.dretry = (a.dretry || []).filter(x => x.ref !== it.ref);
      if (!good) a.dretry.push({ ref: it.ref, due: d.addDays(t, 1) });
      return;
    }
    const id = R.l.id;
    a.rev = a.rev || {};
    if (!good) { a.rev[id] = { due: d.addDays(t, 1), step: 0 }; return; }
    if (!a.done[id]) { a.done[id] = true; a.rev[id] = { due: d.addDays(t, 1), step: 0 }; APP().track("lesson:" + id); return; }
    const r = a.rev[id];
    if (r && r.due <= t) { const step = (r.step || 0) + 1; if (step >= 3) delete a.rev[id]; else a.rev[id] = { due: d.addDays(t, [1, 3, 7][step]), step }; }
  }
  function run(practice) {
    const S0 = state();
    if (!S0.q.length || (!practice && S0.done)) return;
    const S = practice ? { q: S0.q, i: 0, ok: [] } : S0;
    APP().track(practice ? "seance:practice" : "seance:start");
    const show = () => {
      if (S.i >= S.q.length) return finish();
      const it = S.q[S.i], R = resolve(it.ref);
      if (!R) { S.i++; if (!practice) APP().save(); return show(); }
      const l = R.l, order = shuffle(l.options.map((_, j) => j)), a = D().A();
      APP().open(`<p class="stype">${practice ? "Entraînement · " : ""}Bloc ${it.r} · ${BLOCS[it.r][0]} · ${S.i + 1}/${S.q.length}</p>
        <div class="segbar">${S.q.map((x, n) => `<i class="${n < S.i ? (S.ok[n] ? "ok" : "ko") : n === S.i ? "on" : ""}"></i>`).join("")}</div>
        <h3>${esc(l.title || (R.kind === "d" ? "Question d'examen" : ""))}</h3>
        ${l.base && R.kind === "l" && it.r === 2 && !a.done[l.id] ? `<div class="base">${esc(l.base)}</div>` : ""}
        ${l.code ? `<pre class="codeblk">${esc(l.code)}</pre>` : ""}
        ${l.ex ? `<p class="word lx">${esc(l.ex)}</p>` : ""}
        ${l.want ? `<p class="fsub" style="margin-top:10px">Résultat attendu</p><pre class="codeblk want">${esc(l.want)}</pre>` : ""}
        <p class="task">${esc(l.q)}</p>
        <div class="opts ${l.want ? "codeopts" : ""}">${order.map(j => `<button class="opt" data-o="${j}">${esc(l.options[j])}</button>`).join("")}</div><div id="sfb"></div>`, "--accent");
      document.querySelectorAll("#sheet-body [data-o]").forEach(b => b.onclick = () => {
        const good = +b.dataset.o === l.answer;
        document.querySelectorAll("#sheet-body [data-o]").forEach(x => { x.disabled = true; if (+x.dataset.o === l.answer) x.classList.add("ok"); else if (x === b) x.classList.add("ko"); });
        if (!practice) reward(R, it, good);
        S.ok[S.i] = good; S.i++;
        if (!practice) APP().save();
        document.querySelector("#sheet-body #sfb").innerHTML = `<p class="note">${good ? "✓ Juste." : `✗ Pas cette fois.${practice ? "" : " Elle revient demain."}`} ${esc(l.explain || "")}</p><button class="btn" id="snext">${S.i < S.q.length ? "Question suivante" : "Voir le score"}</button>`;
        document.querySelector("#sheet-body #snext").onclick = show;
      });
    };
    const finish = () => {
      const h = hits(S), n = S.q.length, pct = h / n;
      if (!practice) { S.done = true; S.score = h; APP().markDone("code"); APP().track("seance:done"); APP().save(); }
      APP().open(`<div class="result ${pct >= .6 ? "win" : ""}"><p class="stype">${practice ? "Entraînement terminé" : "Séance du jour terminée"}</p><p class="sscore big">${h}/${n}</p>
        <p>${esc(perBloc(S))}.</p><p>${pct === 1 ? "Sans faute. Ton cerveau a bien bossé." : pct >= .6 ? "Solide. Les ratées reviennent demain en révision, c'est comme ça qu'elles s'ancrent." : "Normal de buter : ce sont justement ces questions qui reviennent demain. C'est là que tu progresses."}</p></div>
        <button class="btn ghost" data-close>Fermer</button>`, "--accent");
      APP().refresh(true);
    };
    show();
  }

  // ---------- Actions (data-s) ----------
  function wire(root) {
    root.querySelectorAll("[data-s]").forEach(el => el.onclick = e => {
      if (el.tagName !== "BUTTON" && e.target.closest("button") && e.target.closest("button") !== el) return;
      e.stopPropagation();
      const [act, x, y] = el.dataset.s.split(":"), d = D();
      if (act === "go") return run(false);
      if (act === "practice") return run(true);
      if (act === "train") return APP().goTab("training");
      if (act === "voie") { APP().track("voie:" + x); return d.openVoie(x); }
      if (act === "lesson") return d.openLesson(x, +y, null);
      if (act === "exam") return d.examQuiz(x, +y);
      if (act === "drill") return d.examDrill(x, +y);
      if (act === "write") return d.examWrite(x, +y);
      if (act === "rev") { const id = d.dueList(d.A())[0], f = id && d.findLesson(id); APP().track("rev:start"); if (f) d.openLesson(f.k, f.i, null, null, { review: true }); }
    });
  }

  window.SEANCE = { card, run, capOf, capLine, capCard, progress, langDay, wire, state };
})();
