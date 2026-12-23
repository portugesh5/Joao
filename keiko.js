// v4 « Keiko » (validée par João le 2026-12-09) : chaque journée est un cours d'aïkido.
// 礼 Rei (énergie) → 技 Waza (une tâche focus selon l'énergie) → 乱 Randori (3 petites victoires) → 黙想 Mokuso (clôture du soir).
// 帳 Carnet : tâches Travail / Privé / Kizuna, dictées ou écrites (« Travail : … »), plus celles que Claude ajoute
// (status.json → tasks, via une conversation). 道場 Dojos : Travail, Perso, Loisirs (actu, fun fact, progression, contenus).
// Mode tableau (#tableau) : la même appli en tableau de bord plein écran pour une tablette.
// L'appli apprend : énergie par jour (store.energy), heures d'activité (store.hours), mot du Sensei écrit par Claude (status.sensei).
(() => {
  const APP = window.APP, S = APP.store, U = () => APP.ui;
  const esc = s => String(s ?? "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  const pad = n => String(n).padStart(2, "0");
  const dk = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const T = APP.today;
  const addD = (day, n) => { const [y, m, d] = day.split("-").map(Number); return dk(new Date(y, m - 1, d + n)); };
  const $v = () => document.querySelector("#view");
  const vib = ms => { try { navigator.vibrate && navigator.vibrate(ms); } catch {} };

  // ---------- Catégories de tâches (demandées par João) ----------
  const CAT = {
    travail: { k: "仕", n: "Travail", c: "#ffb066", g: "255,160,67" },
    prive: { k: "私", n: "Privé", c: "#8fb8ff", g: "120,170,255" },
    kizuna: { k: "絆", n: "Kizuna", c: "#ff8fc8", g: "255,120,190" }
  };
  const CATS = Object.keys(CAT);
  const KW = {
    travail: /\b(travail|boulot|job|work|bureau|r[ée]union|client|mapping|migration|sql|python|databricks|manager|coll[èe]gue|projet|cv|recruteur|linkedin)\b/i,
    kizuna: /\b(kizuna|3d|imprim\w*|print\w*|filament|makerworld|vinted|instagram|tiktok|p2s|bambu|porte-cl[ée]s|stl)\b/i
  };
  const DAYS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
  function parseWhen(txt) {
    const t = txt.toLowerCase(), now = new Date(T);
    if (/aujourd['’ ]?hui|ce soir|ce matin|cet apr[eè]s-midi/.test(t)) return { due: T, when: /ce soir/.test(t) ? "Ce soir" : "Aujourd'hui" };
    if (/apr[eè]s-demain/.test(t)) return { due: addD(T, 2), when: "Après-demain" };
    if (/demain/.test(t)) return { due: addD(T, 1), when: "Demain" };
    if (/week-?end/.test(t)) { const n = (6 - now.getDay() + 7) % 7 || 7; return { due: addD(T, now.getDay() === 6 ? 0 : n), when: "Ce week-end" }; }
    if (/semaine prochaine/.test(t)) return { due: addD(T, 7 - ((now.getDay() + 6) % 7)), when: "Semaine prochaine" };
    for (let i = 0; i < 7; i++) if (new RegExp("\\b" + DAYS[i] + "\\b").test(t)) { const n = (i - now.getDay() + 7) % 7 || 7; return { due: addD(T, n), when: DAYS[i][0].toUpperCase() + DAYS[i].slice(1) }; }
    return { due: null, when: "" };
  }
  function parseTask(raw) {
    let txt = raw.trim(), cat = null;
    const m = txt.match(/^\s*(travail|boulot|job|pro|priv[ée]|perso|personnel|kizuna|3d)\s*[:,.\-–]?\s*(.*)$/i);
    if (m) { const k = m[1].toLowerCase(); cat = /^(travail|boulot|job|pro)$/.test(k) ? "travail" : /^(kizuna|3d)$/.test(k) ? "kizuna" : "prive"; txt = m[2]; }
    if (!cat) cat = KW.kizuna.test(txt) ? "kizuna" : KW.travail.test(txt) ? "travail" : "prive";
    txt = txt.replace(/^je dois\s+/i, "").replace(/^il faut (que je )?/i, "");
    const w = parseWhen(raw);
    if (w.due) txt = txt.replace(/[\s,]*(pour |d'ici |avant )?(aujourd['’ ]?hui|ce soir|ce matin|cet apr[eè]s-midi|apr[eè]s-demain|demain|ce week-?end|le week-?end|la semaine prochaine|semaine prochaine|(ce |le )?(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)( prochain)?)\s*$/i, "");
    txt = txt.charAt(0).toUpperCase() + txt.slice(1);
    return { cat, t: txt, ...parseWhen(raw), guessed: !m };
  }

  // ---------- Tâches : celles de l'appli (journal.json) + celles de Claude (status.json → tasks) ----------
  const st = () => { S.tasks = S.tasks || []; S.taskState = S.taskState || {}; return S; };
  function allTasks() {
    st();
    const fromClaude = (((S.status || {}).tasks) || []).filter(x => x && x.id && x.t).map(x => ({ ...x, src: "claude", cat: CAT[x.cat] ? x.cat : "prive", ...(S.taskState[x.id] || {}) }));
    return [...S.tasks, ...fromClaude].filter(x => !x.del);
  }
  const open_ = () => allTasks().filter(x => !x.done);
  const rank = x => (x.due && x.due < T ? 0 : x.due === T ? 1 : !x.due ? 3 : 2);
  const sortT = arr => arr.slice().sort((a, b) => rank(a) - rank(b) || (a.due || "9").localeCompare(b.due || "9") || (b.d || "").localeCompare(a.d || ""));
  function setTask(id, patch) {
    st();
    const own = S.tasks.find(x => x.id === id);
    if (own) Object.assign(own, patch); else S.taskState[id] = { ...(S.taskState[id] || {}), ...patch };
    APP.save();
  }
  function addTask(raw) {
    const p = parseTask(raw); if (!p.t) return null;
    const x = { id: "t" + Date.now().toString(36), cat: p.cat, t: p.t, due: p.due, when: p.when, d: T, done: false };
    st().tasks.unshift(x); APP.track("task:add"); APP.save(); vib(12);
    return { ...x, guessed: p.guessed };
  }
  const dueLabel = x => x.done ? "Fait" : x.due ? (x.due < T ? `En retard · ${x.when || x.due.split("-").reverse().slice(0, 2).join("/")}` : x.due === T ? (x.when === "Ce soir" ? "Ce soir" : "Aujourd'hui") : x.when || x.due.split("-").reverse().slice(0, 2).join("/")) : "Quand ?";

  // ---------- Énergie, rythme, ce que l'appli apprend de toi ----------
  const EN = [["Basse", "Calme, un petit pas suffit"], ["Moyenne", "On avance sur l'essentiel"], ["Haute", "On vise le gros morceau"]];
  const energy = () => (S.energy || {})[T];
  function setEnergy(i) { S.energy = S.energy || {}; S.energy[T] = i; APP.track("energy:" + i); APP.save(); vib(8); aura(); }
  function aura() {
    const e = energy(), h = new Date().getHours(), night = h >= 21 || h < 6;
    const P = e == null ? ["255,138,30", "91,155,255"] : [["90,200,220", "120,140,255"], ["255,138,30", "91,155,255"], ["255,90,170", "255,200,70"]][e];
    const r = document.documentElement.style;
    r.setProperty("--aura1", P[0]); r.setProperty("--aura2", P[1]); r.setProperty("--auraA", night ? ".10" : ".20");
  }
  function insights() {
    const out = [], wk = [...Array(7)].map((_, i) => addD(T, -i));
    const en = wk.map(d => (S.energy || {})[d]).filter(x => x != null);
    if (en.length >= 2) { const c = [0, 1, 2].map(i => en.filter(x => x === i).length); out.push(`Énergie sur 7 jours : ${c[2]} haute, ${c[1]} moyenne, ${c[0]} basse.`); }
    const done = allTasks().filter(x => x.done && x.doneAt && x.doneAt >= wk[6]).length;
    if (done) out.push(`${done} tâche${done > 1 ? "s" : ""} terminée${done > 1 ? "s" : ""} cette semaine.`);
    const H = S.hours || {}, tot = Object.values(H).reduce((a, b) => a + b, 0);
    if (tot > 20) { const sl = { matin: 0, midi: 0, soir: 0, nuit: 0 }; Object.entries(H).forEach(([h, n]) => { h = +h; sl[h < 12 && h >= 5 ? "matin" : h < 18 && h >= 12 ? "midi" : h < 23 && h >= 18 ? "soir" : "nuit"] += n; }); const best = Object.entries(sl).sort((a, b) => b[1] - a[1])[0][0]; out.push(`Ton moment le plus actif : ${best === "midi" ? "l'après-midi" : best === "nuit" ? "la nuit" : "le " + best}.`); }
    const kc = Object.values(S.keiko || {}).filter(k => k.focus).length;
    if (kc) out.push(`${kc} keiko${kc > 1 ? "s" : ""} terminé${kc > 1 ? "s" : ""} (tâche focus faite) depuis le début.`);
    return out;
  }
  function senseiLine() {
    const s = (S.status || {}).sensei;
    if (s && s.t && s.d && s.d >= addD(T, -1)) return { t: s.t, by: "Claude" };
    const late = open_().filter(x => x.due && x.due < T).length, e = energy(), h = new Date().getHours();
    if (late) return { t: `${late} tâche${late > 1 ? "s" : ""} en retard dans ton carnet. Donne-leur un nouveau « quand » : reporter n'est pas échouer.`, by: "Keiko" };
    if (e == null) return { t: h < 12 ? "Commence par le salut : dis-moi ton énergie, je choisis ta technique du jour." : "Pas encore salué aujourd'hui : un geste, et ton keiko démarre.", by: "Keiko" };
    if (h >= 18) return { t: "Le soir est là : 2 minutes de Mokuso pour vider ta tête avant de dormir.", by: "Keiko" };
    return { t: ["Basse énergie : on garde le rythme, pas la performance.", "Une seule technique à la fois. Le reste attend dans le carnet.", "Énergie haute : c'est le jour du gros morceau."][e], by: "Keiko" };
  }

  // ---------- Waza : la tâche focus, choisie selon l'énergie et ton état réel ----------
  function examReady() {
    const CU = window.CURSUS || {}, a = S.arena || {}, ex = a.exams || {}, done = a.done || {};
    for (const cid of ["py", "sql", "donnee", "lake", "ia", "js", "outils", "claude", "agents"]) {
      const c = CU[cid]; if (!c) continue;
      const g = c.grades.find(x => !ex[x.key]); if (!g || g.exam.kind !== "quiz") continue;
      if (g.lessons.every(l => done[l.id])) return { cid, c, g, tried: (a.examTry || {})[g.key] === T, fail: (a.examFail || {})[g.key], drill: (a.drillLog || {})[g.key], drillOk: !!((a.drillLog || {})[g.key] && a.drillLog[g.key].okN >= 1 && a.drillLog[g.key].s >= g.exam.pass) };
    }
    return null;
  }
  function focus() {
    const e = energy() ?? 1, K = (S.keiko || {})[T] || {}, ex = examReady(), D = S.daily, dailyDone = !!(D && D.d === T && D.done);
    const tk = sortT(open_()).find(x => x.due && x.due <= T);
    const C = {
      exam: ex && !ex.tried && ex.drillOk && { id: "exam", t: `Passer l'examen ${ex.c.name.replace(/^Voie (du |de l'|des |de la |de )/, "")} ${ex.g.name}`, why: `${ex.fail ? `Dernier essai : ${ex.fail.s}/${ex.g.exam.items.length}. ` : ""}Il en faut ${ex.g.exam.pass}. Énergie haute = le moment du vrai passage de grade.`, min: 20, act: () => window.ARENA.openVoie(ex.cid) },
      drill: ex && { id: "drill", t: `Entraînement d'examen · ${ex.c.name.replace(/^Voie (du |de l'|des |de la |de )/, "")} ${ex.g.name}`, why: ex && ex.drillOk ? "Tu as déjà le niveau à l'entraînement : un dernier pour confirmer, ou le vrai examen." : `D'abord ${ex ? ex.g.exam.pass : 10}/12 à l'entraînement${ex && ex.drill ? ` (meilleur : ${ex.drill.best})` : ""}, puis le vrai examen. Questions inédites, correction complète à la fin.`, min: 15, act: () => window.ARENA.openVoie(ex.cid) },
      daily: !dailyDone && { id: "daily", t: "Le Combat du jour", why: "7 questions : révisions, ta voie, un cas de mission, une langue. Le cœur de ta progression.", min: 10, act: () => window.DAILY.run(() => KEIKO.home()) },
      task: tk && { id: "task", t: tk.t, why: `${CAT[tk.cat].k} ${CAT[tk.cat].n} · prévu ${dueLabel(tk).toLowerCase()}. Une tâche réelle bat dix leçons.`, min: 15, act: () => goCarnet(), taskId: tk.id },
      lang: { id: "lang", t: "5 cartes de néerlandais", why: "Énergie basse : 5 minutes, zéro effort de décision.", min: 5, act: () => window.LANG && window.LANG.session("nl") }
    };
    const order = [["task", "lang", "daily"], ["daily", "task", "drill", "lang"], ["exam", "drill", "daily", "task"]][e];
    const f = order.map(k => C[k]).find(Boolean) || C.lang;
    f.done = !!K.focus || (f.id === "daily" && dailyDone) || (f.id === "exam" && ex && ex.tried);
    return f;
  }
  function keikoDay() { S.keiko = S.keiko || {}; return S.keiko[T] = S.keiko[T] || {}; }

  // ---------- Randori : 3 petites victoires, une par dojo, cochées d'après ce que tu as vraiment fait ----------
  function randori() {
    const days = (S.days || {})[T] || [], aikiLog = ((S.aiki || {}).log || []).some(x => x.d === T);
    return [
      { id: "iv", k: "仕", c: "#ffb066", n: "Travail", t: "Question d'entretien en anglais", min: "5 min", done: !!(S.interview || {})[T], act: () => window.DAILY.interview() },
      { id: "lg", k: "心", c: "#8fb8ff", n: "Perso", t: "Une leçon de langue", min: "5 min", done: days.includes("nl") || days.includes("jp"), act: () => window.ARENA.openVoie(new Date(T).getDay() % 2 ? "jp" : "nl") },
      { id: "ak", k: "遊", c: "#ff8fc8", n: "Loisirs", t: "Ton ressenti d'aïkido, ou « pas de cours »", min: "10 s", done: aikiLog || S.aikiAsk === T, act: () => { APP.open(`<div class="tagline"><span class="kanji">合</span>Aïkido</div>${window.DAILY.aikiNudge() || "<p>Déjà noté aujourd'hui ✓</p>"}`, "--aiki"); window.DAILY.wireAiki(document.querySelector("#sheet-body"), () => { APP.close(); home(); }); } }
    ];
  }

  // ---------- Widget des tâches (accueil, tableau) ----------
  function widget(big) {
    const all = open_(), n = big ? 5 : 2;
    return `<section class="k-widget ${big ? "big" : ""}" aria-label="Tes tâches à faire">
      <header><p class="k-eyebrow">帳 À faire</p><button class="k-link" data-go="carnet">${all.length} ouverte${all.length > 1 ? "s" : ""} ›</button></header>
      <div class="k-cols">${CATS.map(c => { const L = sortT(all.filter(x => x.cat === c)); return `<div class="k-col" style="--kc:${CAT[c].c};--kg:${CAT[c].g}">
        <p class="k-colh"><b>${CAT[c].k}</b>${CAT[c].n}<span>${L.length}</span></p>
        ${L.slice(0, n).map(x => `<p class="k-ti ${rank(x) === 0 ? "late" : rank(x) === 1 ? "today" : ""}">${esc(x.t)}<small>${esc(dueLabel(x))}</small></p>`).join("") || `<p class="k-ti none">Rien. Respire.</p>`}
        ${L.length > n ? `<p class="k-more">+${L.length - n}</p>` : ""}</div>`; }).join("")}</div></section>`;
  }

  // ---------- 稽古 Keiko : l'accueil ----------
  function home() {
    aura();
    const v = $v(), e = energy(), f = focus(), R = randori(), sen = senseiLine(), D = window.DAILY, ui = U();
    const h = new Date().getHours(), evening = h >= 17, K = keikoDay();
    const wins = R.filter(x => x.done).length + (f.done ? 1 : 0);
    const fri = new Date().getDay() === 5 && S.cvweek !== ui.weekId(new Date());
    v.innerHTML = `
      <section class="k-hero">
        <p class="k-eyebrow">稽古 Keiko du jour · ${wins}/4</p>
        <div class="k-ringw" aria-hidden="true"><div class="k-ring" style="--p:${wins / 4}"></div><b>${wins}<small>/4</small></b></div>
        <p class="k-sensei"><span>${sen.by === "Claude" ? "先生 Sensei" : "先生"}</span>${esc(sen.t)}</p>
      </section>

      <section class="k-card k-rei">
        <p class="k-eyebrow">礼 Rei · ton énergie, là, maintenant</p>
        <div class="k-energy" role="radiogroup" aria-label="Ton énergie">${EN.map(([l, s], i) => `<button role="radio" aria-checked="${e === i}" class="${e === i ? "on" : ""}" data-en="${i}">
          <span class="k-bars" aria-hidden="true">${[0, 1, 2].map(j => `<i class="${j <= i ? "f" : ""}"></i>`).join("")}</span><b>${l}</b><small>${s}</small></button>`).join("")}</div>
      </section>

      <section class="k-card k-waza ${f.done ? "done" : ""}">
        <p class="k-eyebrow">技 Waza · ta technique du jour${e == null ? " (énergie moyenne par défaut)" : ""}</p>
        <h2>${esc(f.t)}</h2>
        <p class="k-why">${esc(f.why)}</p>
        <div class="k-actions"><button class="k-cta" id="wgo">${f.done ? "Fait ✓ · refaire" : "Je commence"}</button><span>${f.min} min</span>
        ${f.done ? "" : `<button class="k-ghost" id="wdone">C'est fait</button>`}</div>
      </section>

      <section class="k-card">
        <p class="k-eyebrow">乱 Randori · 3 petites victoires</p>
        ${R.map(r => `<button class="k-win ${r.done ? "done" : ""}" data-win="${r.id}" style="--kc:${r.c}"><span class="k-check" aria-hidden="true">${r.done ? "✓" : ""}</span>
          <span class="k-wt"><small>${r.k} ${r.n}</small>${esc(r.t)}</span><em>${r.min}</em></button>`).join("")}
      </section>

      ${widget(false)}
      <button class="k-kiai" data-go="carnet"><span>気合</span>Dicte une tâche : « Travail : … », « Privé : … », « Kizuna : … »</button>

      ${D ? `<section class="k-card k-daily">${D.card()}</section>` : ""}
      ${fri ? `<button class="k-card k-row" id="cvgo"><b>履</b><span><strong>Vendredi : ton CV en 3 questions</strong><small>30 secondes, à choix</small></span>›</button>` : ""}
      ${ui.nextCard()}

      <section class="k-card k-mokuso ${evening ? "hot" : ""}">
        <p class="k-eyebrow">黙想 Mokuso · ${K.mokuso ? "fait ✓" : evening ? "c'est l'heure" : "ce soir"}</p>
        <p>${K.mokuso ? esc(K.mokuso) : "2 minutes pour fermer la journée : ce qui est fait, ce qui glisse à demain, ta victoire."}</p>
        <button class="k-ghost" id="moku">${K.mokuso ? "Revoir" : "Fermer ma journée"}</button>
      </section>

      ${insights().length ? `<section class="k-card k-learn"><p class="k-eyebrow">学 Ce que l'appli apprend de toi</p>${insights().map(x => `<p>${esc(x)}</p>`).join("")}</section>` : ""}
      ${ui.newsLite()}
      <details class="extra"><summary>Plus pour aujourd'hui : surprise, bonus, arc, carrière</summary>
        <div class="plan">
          <div class="pstep" id="dayref"><i>驚</i><div><b>Surprise du jour</b><p class="fsub">10 secondes</p></div><span class="chev">›</span></div>
          <div class="pstep"><i>贈</i><div style="flex:1">${D ? D.bonusHtml() : ""}</div></div>
        </div>
        ${ui.boostOfDay() ? ui.boostCard() : ""}
        ${D ? D.arcBanner() : ""}
        <div class="dayref" id="offquick"><span class="kanji" style="--c:var(--accent)">📩</span><div><p class="fsub">Carrière · 1 geste</p><h4>J'ai reçu une proposition sans chercher</h4></div><span class="chev">›</span></div>
      </details>
      <p class="foot">Keiko v4 · l'appli s'adapte à ton énergie et à ce que tu fais. <button class="k-link" id="tabl">Mode tableau (tablette)</button></p>`;
    wire(v);
  }
  function wire(v) {
    const D = window.DAILY, ui = U(), q = s => v.querySelector(s);
    v.querySelectorAll("[data-en]").forEach(b => b.onclick = () => { setEnergy(+b.dataset.en); home(); });
    const f = focus();
    q("#wgo") && (q("#wgo").onclick = () => { APP.track("focus:" + f.id); f.act(); });
    q("#wdone") && (q("#wdone").onclick = () => { keikoDay().focus = f.id; if (f.taskId) setTask(f.taskId, { done: true, doneAt: T }); APP.markDone("keiko"); APP.save(); vib([10, 40, 10]); window.MOSHO && window.MOSHO.fx("win", "Waza réussi", "Ta technique du jour est faite"); home(); });
    v.querySelectorAll("[data-win]").forEach(b => b.onclick = () => { const r = randori().find(x => x.id === b.dataset.win); APP.track("randori:" + r.id); r.act(); });
    v.querySelectorAll("[data-go]").forEach(b => b.onclick = () => APP.goTab(b.dataset.go));
    q("#moku") && (q("#moku").onclick = mokuso);
    q("#tabl") && (q("#tabl").onclick = () => { history.replaceState(history.state, "", "#tableau"); tableau(); });
    q("#cvgo") && (q("#cvgo").onclick = () => ui.openCvWeek());
    q("#dayref") && (q("#dayref").onclick = () => ui.surprise(true));
    q("#offquick") && (q("#offquick").onclick = () => ui.offerQuick());
    const an = q("#allnews"); if (an) an.onclick = ui.openNews;
    const bref = q("#boostref"); if (bref) bref.onclick = () => ui.openBoost();
    v.querySelectorAll("[data-next]").forEach(el => el.onclick = () => { APP.track("next:" + el.dataset.next); window.ARENA.openVoie(el.dataset.next); });
    if (D) { D.wireCard(v, () => home()); D.wireBonus(v); }
  }

  // ---------- 黙想 Mokuso : la clôture du soir ----------
  function mokuso() {
    const K = keikoDay(), R = randori(), f = focus();
    const doneT = allTasks().filter(x => x.done && x.doneAt === T), late = sortT(open_().filter(x => x.due && x.due <= T));
    APP.open(`<div class="tagline"><span class="kanji">黙</span>Mokuso · fin du cours</div>
      <h3>${R.filter(x => x.done).length + (f.done ? 1 : 0) + doneT.length} victoire(s) aujourd'hui</h3>
      <p class="fsub">${[f.done ? "✓ " + f.t : "", ...R.filter(x => x.done).map(x => "✓ " + x.t), ...doneT.map(x => "✓ " + x.t)].filter(Boolean).map(esc).join("<br>") || "Aucune case cochée : demain, un seul petit pas suffit."}</p>
      ${late.length ? `<p class="k-eyebrow" style="margin-top:16px">Glisse à demain, sans culpabilité</p>${late.map(x => `<p class="fsub">${CAT[x.cat].k} ${esc(x.t)}</p>`).join("")}<button class="btn ghost" id="slide">Tout passer à demain</button>` : ""}
      <label class="k-eyebrow" for="mwin" style="display:block;margin-top:16px">Ta victoire du jour, en une phrase</label>
      <input id="mwin" class="nameinput" maxlength="140" value="${esc(K.mokuso || "")}" placeholder="J'ai enfin…">
      <button class="btn big" id="mok">Fermer ma journée</button>`, "--ai");
    const b = document.querySelector("#sheet-body");
    const sl = b.querySelector("#slide"); if (sl) sl.onclick = () => { late.forEach(x => setTask(x.id, { due: addD(T, 1), when: "Demain" })); APP.track("mokuso:slide"); sl.outerHTML = `<p class="note">Passé à demain ✓</p>`; };
    b.querySelector("#mok").onclick = () => { K.mokuso = b.querySelector("#mwin").value.trim() || "Journée fermée."; APP.markDone("keiko"); APP.track("mokuso"); APP.save(); APP.close(); vib([10, 60, 10]); home(); };
  }

  // ---------- 帳 Carnet ----------
  let filter = "all", lastAdd = null;
  function goCarnet() { APP.goTab("carnet"); }
  function carnet() {
    const v = $v(), all = allTasks(), openL = sortT(all.filter(x => !x.done)), doneL = all.filter(x => x.done).sort((a, b) => (b.doneAt || "").localeCompare(a.doneAt || "")).slice(0, 8);
    const shown = filter === "all" ? openL : openL.filter(x => x.cat === filter);
    v.innerHTML = `
      <section class="k-card k-capture">
        <p class="k-eyebrow">気合 Kiai · vide ta tête</p>
        <label for="kin" class="k-why">Dicte avec le micro du clavier : « Travail : préparer le mapping jeudi », « Privé : prendre rendez-vous demain », « Kizuna : imprimer 10 porte-clés ce week-end ». L'appli range et comprend le jour.</label>
        <form class="k-inrow" id="kform"><input id="kin" autocomplete="off" enterkeyhint="done" placeholder="Privé : …"><button class="k-cta" aria-label="Ajouter">＋</button></form>
        ${lastAdd ? `<p class="k-added">${CAT[lastAdd.cat].k} Rangé dans ${CAT[lastAdd.cat].n}${lastAdd.when ? ` · ${esc(lastAdd.when)}` : " · sans date"}${lastAdd.guessed ? " (deviné, touche la pastille pour changer)" : ""}</p>` : ""}
        <p class="note">Tu peux aussi me dire dans une conversation Claude : « ajoute une tâche dans l'app ». Elle arrive ici avec la marque ✦.</p>
      </section>
      ${widget(true)}
      <div class="segs k-filter">${[["all", "Tout"], ...CATS.map(c => [c, CAT[c].k + " " + CAT[c].n])].map(([id, l]) => `<button data-f="${id}" class="${filter === id ? "on" : ""}">${l}</button>`).join("")}</div>
      <section class="k-list">${shown.map(x => taskRow(x)).join("") || `<p class="note" style="text-align:center">Rien d'ouvert ici. Profite.</p>`}</section>
      ${doneL.length ? `<details class="extra"><summary>Fait récemment · ${doneL.length}</summary>${doneL.map(x => taskRow(x)).join("")}</details>` : ""}
      <p class="foot"><button class="k-link" id="tabl">Mode tableau (tablette)</button></p>`;
    const form = v.querySelector("#kform"), inp = v.querySelector("#kin");
    form.onsubmit = ev => { ev.preventDefault(); const r = addTask(inp.value); if (r) { lastAdd = r; carnet(); setTimeout(() => { const i = document.querySelector("#kin"); i && i.focus(); }, 30); } };
    v.querySelectorAll("[data-f]").forEach(b => b.onclick = () => { filter = b.dataset.f; carnet(); });
    wireRows(v, carnet);
    v.querySelector("#tabl").onclick = () => { history.replaceState(history.state, "", "#tableau"); tableau(); };
  }
  const taskRow = x => `<div class="k-task ${x.done ? "done" : ""} ${rank(x) === 0 && !x.done ? "late" : ""}" style="--kc:${CAT[x.cat].c}">
      <button class="k-check" data-tdone="${x.id}" aria-label="${x.done ? "Rouvrir" : "Marquer comme fait"}">${x.done ? "✓" : ""}</button>
      <div class="k-tbody"><p>${x.src === "claude" ? `<span class="k-claude" title="Ajoutée par Claude">✦</span>` : ""}${esc(x.t)}</p>
        <div class="k-chips"><button data-tcat="${x.id}" class="k-chip">${CAT[x.cat].k} ${CAT[x.cat].n}</button><button data-twhen="${x.id}" class="k-chip ${x.due ? "" : "ask"}">${esc(dueLabel(x))}</button></div></div>
      <button class="k-del" data-tdel="${x.id}" aria-label="Supprimer">✕</button></div>`;
  function wireRows(root, again) {
    const find = id => allTasks().find(x => x.id === id);
    root.querySelectorAll("[data-tdone]").forEach(b => b.onclick = () => { const x = find(b.dataset.tdone); setTask(x.id, x.done ? { done: false, doneAt: null } : { done: true, doneAt: T }); if (!x.done) { APP.track("task:done"); APP.markDone("keiko"); vib([10, 40, 10]); } again(); });
    root.querySelectorAll("[data-tdel]").forEach(b => b.onclick = () => { setTask(b.dataset.tdel, { del: true }); again(); });
    root.querySelectorAll("[data-tcat]").forEach(b => b.onclick = () => { const x = find(b.dataset.tcat); setTask(x.id, { cat: CATS[(CATS.indexOf(x.cat) + 1) % 3] }); again(); });
    root.querySelectorAll("[data-twhen]").forEach(b => b.onclick = () => {
      const x = find(b.dataset.twhen), ch = [["Aujourd'hui", 0], ["Ce soir", 0], ["Demain", 1], ["Ce week-end", null], ["Semaine prochaine", null], ["Sans date", "x"]];
      APP.open(`<div class="tagline"><span class="kanji">時</span>Quand ?</div><h3>${esc(x.t)}</h3><p class="fsub">Choisir le moment précis aide à passer à l'acte, et libère la tête.</p>
        <div class="opts">${ch.map(([l]) => `<button class="opt" data-w="${l}">${l}</button>`).join("")}</div>`, "--accent");
      document.querySelectorAll("#sheet-body [data-w]").forEach(o => o.onclick = () => {
        const l = o.dataset.w, p = l === "Sans date" ? { due: null, when: "" } : parseWhen(l);
        setTask(x.id, { due: p.due, when: p.when || l }); APP.close(); again();
      });
    });
  }

  // ---------- 道場 Dojos : Travail, Perso, Loisirs ----------
  const DOJO = {
    travail: { k: "仕", n: "Travail", c: "#ffb066", news: ["ia"], facts: "蛇表機棋穿虫碁", pitch: "Data migration, qualité, couche IA : ce qui te rend précieux sur le marché." },
    perso: { k: "心", n: "Perso", c: "#8fb8ff", news: ["local"], facts: "食曲金絵", pitch: "Ta vie à toi : ce qui se passe autour de toi, tes langues, tes habitudes." },
    loisirs: { k: "遊", n: "Loisirs", c: "#ff8fc8", news: ["3d", "jp"], facts: "合翡層蹴舟", pitch: "Aïkido, Japon, Kizuna et impression 3D, ton Mosho : ce qui te recharge." }
  };
  function factFor(d) {
    const F = (window.SURPRISES || []).filter(x => x.type === "fact" && DOJO[d].facts.includes(x.k));
    if (!F.length) return null;
    return F[Math.floor(new Date(T).getTime() / 864e5) % F.length];
  }
  function dojos() {
    const d = S.dojoTab = DOJO[S.dojoTab] ? S.dojoTab : "travail", o = DOJO[d], ui = U(), v = $v();
    const N = ((S.status || {}).news || {}).sections || [], items = N.filter(s => o.news.includes(s.id)).flatMap(s => (s.items || []).slice(0, 3));
    const fact = factFor(d);
    v.innerHTML = `
      <div class="segs k-filter">${Object.entries(DOJO).map(([id, x]) => `<button data-dj="${id}" class="${id === d ? "on" : ""}">${x.k} ${x.n}</button>`).join("")}</div>
      <p class="k-why" style="margin:12px 4px">${esc(o.pitch)}</p>
      ${items.length ? `<section class="k-card"><p class="k-eyebrow" style="color:${o.c}">報 L'actu qui te concerne</p>${items.map(n => `<div class="k-news"><p>${esc(n.t)}</p>${n.why ? `<small>Pour toi : ${esc(n.why)}</small>` : ""}${/^https?:\/\//i.test(n.u || "") ? `<a href="${esc(n.u)}" target="_blank" rel="noopener">${esc(n.src || "Source")} ↗</a>` : ""}</div>`).join("")}</section>` : ""}
      ${fact ? `<section class="k-card k-fact"><p class="k-eyebrow">知 Fun fact</p><h3>${esc(fact.title)}</h3><p>${esc(fact.text)}</p>${fact.more ? `<details class="more"><summary>Développe</summary>${fact.more.map(m => `<p>${esc(m)}</p>`).join("")}${fact.src ? `<p class="note">Source : <a href="${esc(fact.src.u)}" target="_blank" rel="noopener">${esc(fact.src.n)}</a></p>` : ""}</details>` : ""}</section>` : ""}
      <div id="djbody"></div>`;
    v.querySelectorAll("[data-dj]").forEach(b => b.onclick = () => { S.dojoTab = b.dataset.dj; APP.saveLocal(); APP.track("dojo:" + b.dataset.dj); dojos(); });
    const box = v.querySelector("#djbody"), D = window.DAILY;
    if (d === "travail") {
      box.innerHTML = `<h2 class="section">La carte du voyage <span>地図</span></h2>${D ? D.arcMap() : ""}<div id="dojo"></div>
        <h2 class="section">Pokédex de compétences <span>図鑑</span></h2>${D ? D.dex() : ""}
        <details class="extra"><summary>Training IA du jour (Claude Academy)</summary>${ui.row("ai", "知", "--ai", "Training IA du jour", (ui.C.training[new Date().getDay()] || {}).t || "Repos le week-end")}</details>`;
      if (window.ARENA) window.ARENA.view(box.querySelector("#dojo"), "dojo");
      if (D && D.wireGoals) D.wireGoals(box);
    } else if (d === "perso") {
      const [first, ...rest] = ui.C.home;
      box.innerHTML = `<h2 class="section">Langues <span>言葉</span></h2>
        ${ui.row("nl", "蘭", "--nl", "Néerlandais", "La voie (lecture, grammaire, oral), tes cartes et le néerlandais de réunion")}
        ${ui.row("jp", "日", "--jp", "Japonais", "La voie jusqu'au N4, tes cartes de révision")}
        <h2 class="section">Habitudes <span>習慣</span></h2>
        <div class="daily">${ui.habits.map(x => `<div class="ring ${ui.doneToday(x.id) ? "done" : ""}" style="--c:var(${x.c})" data-h="${x.id}"><div class="dot">${x.icon}</div><span>${x.label}</span></div>`).join("")}</div>
        <h2 class="section">Bibliothèque <span>書庫</span></h2>
        <details class="extra"><summary>Lectures du jour (6 thèmes)</summary><div class="grid">${ui.tileHtml(first, true)}${rest.map((t, i) => ui.tileHtml(t, rest.length % 2 && i === rest.length - 1)).join("")}</div></details>`;
      ui.wireTiles(box);
    } else {
      box.innerHTML = `<h2 class="section">Aïkido <span>合気道</span></h2>
        ${ui.row("tech", "合", "--aiki", "Techniques", "3 niveaux, vidéos, suivi de maîtrise")}
        ${ui.row("arms", "杖", "--aiki", "Armes (Saito)", "Suburi, kumitachi, kumijo, katas en vidéo")}
        <h2 class="section">Ton Mosho et l'Arène <span>戦</span></h2>
        <button class="row" data-go2="me" style="width:100%;text-align:left;color:inherit"><span class="kanji" style="--c:var(--accent)">戦</span><div><h4>Ton partenaire, l'Arène, la garde-robe</h4><p>Combats avec cas de mission, évolution sur preuve</p></div><span class="chev">›</span></button>
        <h2 class="section">Kizuna 3D <span>絆</span></h2>
        <div class="k-card">${(() => { const L = sortT(open_().filter(x => x.cat === "kizuna")); return L.length ? L.slice(0, 4).map(x => `<p class="fsub" style="margin:6px 0">絆 ${esc(x.t)} · ${esc(dueLabel(x))}</p>`).join("") : `<p class="fsub">Aucune tâche Kizuna ouverte. Dicte « Kizuna : … » dans le carnet.</p>`; })()}</div>`;
      box.querySelectorAll("[data-go2]").forEach(b => b.onclick = () => { S.meTab = "hero"; APP.goTab("me"); });
    }
    box.querySelectorAll("[data-row]").forEach(el => el.onclick = () => ui.openHabit(el.dataset.row));
    box.querySelectorAll("[data-h]").forEach(el => el.onclick = () => ui.openHabit(el.dataset.h));
  }

  // ---------- Mode tableau : la tablette devient le tableau de bord ----------
  let tTimer = null, wake = null;
  async function keepAwake() { try { if ("wakeLock" in navigator) wake = await navigator.wakeLock.request("screen"); } catch {} }
  function tableau() {
    document.body.classList.add("k-tableau"); aura();
    const v = $v(), f = focus(), sen = senseiLine(), now = new Date();
    const N = (S.status || {}).news || {}, tops = (N.sections || []).map(s => (s.items || [])[0] && { k: s.k, t: s.items[0].t }).filter(Boolean).slice(0, 4);
    const fact = factFor(["travail", "perso", "loisirs"][now.getDate() % 3]);
    v.innerHTML = `<div class="k-board">
      <section class="k-card k-clock"><p class="k-time">${pad(now.getHours())}:${pad(now.getMinutes())}</p><p class="k-date">${now.toLocaleDateString("fr-BE", { weekday: "long", day: "numeric", month: "long" })}</p>
        <p class="k-sensei"><span>先生</span>${esc(sen.t)}</p></section>
      <section class="k-card k-waza ${f.done ? "done" : ""}"><p class="k-eyebrow">技 Technique du jour</p><h2>${esc(f.t)}</h2><p class="k-why">${esc(f.why)}</p></section>
      ${widget(true)}
      ${N.brief ? `<section class="k-card"><p class="k-eyebrow">報 L'essentiel</p><p class="k-why">${esc(N.brief)}</p>${tops.map(x => `<p class="fsub" style="margin-top:8px"><b>${esc(x.k || "")}</b> ${esc(x.t)}</p>`).join("")}</section>` : ""}
      ${fact ? `<section class="k-card k-fact"><p class="k-eyebrow">知 Fun fact</p><h3>${esc(fact.title)}</h3><p>${esc(fact.text)}</p></section>` : ""}
      <button class="k-ghost k-exit" id="texit">Quitter le mode tableau</button></div>`;
    v.querySelector("#texit").onclick = () => { history.replaceState(history.state, "", location.pathname + location.search); exitTableau(); APP.goTab("home"); };
    keepAwake();
    clearInterval(tTimer);
    let n = 0;
    tTimer = setInterval(() => { if (!document.body.classList.contains("k-tableau")) return clearInterval(tTimer); if (++n % 15 === 0 && window.SYNC) window.SYNC.start(); tableau(); }, 60000);
  }
  function exitTableau() { document.body.classList.remove("k-tableau"); clearInterval(tTimer); try { wake && wake.release(); } catch {} }
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && document.body.classList.contains("k-tableau")) keepAwake(); });

  const KEIKO = window.KEIKO = { home, carnet, dojos, tableau, exitTableau, addTask, parseTask, allTasks, widget, mokuso, focus, CAT, sortT, dueLabel, setTask, examReady };
})();
