// v5 « Le Tome » (demandée par João le 2026-12-09 après l'audit d'usage) : ta vie est un manga shōnen, Claude en est le mangaka.
// 頁 La page : chaque jour = une page de 4 cases (réveil, entraînement, mission, le monde). 4 cases encrées = page finie (完).
// 戦 Combat : l'arc en cours, son boss, le Combat du jour et les voies (moteur ARENA/DAILY inchangé).
// 巻 Le tome : les pages forment des chapitres (une semaine), Claude écrit le chapitre du dimanche (status.json → chapters).
// 己 Moi : preuves, portrait, carrière et synchro, aïkido, mode kiosque, version classique.
// 声 Kiai : dictée vocale d'une mission (Travail, Privé, Kizuna), rangée et datée par KEIKO.parseTask.
// Rien n'est supprimé : la version classique (v4 Keiko) reste accessible depuis Moi (store.classic).
(() => {
  const APP = window.APP, S = APP.store, T = APP.today, K = () => window.KEIKO, U = () => APP.ui;
  const esc = s => String(s ?? "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  const pad = n => String(n).padStart(2, "0");
  const dk = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const addD = (day, n) => { const [y, m, d] = day.split("-").map(Number); return dk(new Date(y, m - 1, d + n)); };
  const diff = (a, b) => Math.round((new Date(b) - new Date(a)) / 864e5);
  const vib = ms => { try { navigator.vibrate && navigator.vibrate(ms); } catch {} };
  const $v = () => document.querySelector("#view");
  const dayN = Math.floor(new Date(T).getTime() / 864e5);
  const START = "2026-11-30"; // lundi de la première semaine d'utilisation : chapitre 1
  // v5.10 : le choix « version classique » reste sur l'appareil (localStorage), il n'est plus synchronisé :
  // avant, la synchro remettait l'ancien choix au redémarrage et on ne pouvait plus revenir au Tome.
  const CK = "joao-classic";
  const on = () => { try { return localStorage.getItem(CK) !== "1"; } catch { return true; } };
  const setClassic = v => { try { v ? localStorage.setItem(CK, "1") : localStorage.removeItem(CK); } catch {} delete S.classic; APP.save(); setTimeout(() => location.reload(), 150); };
  const tm = () => { S.tome = S.tome || {}; return S.tome; }; // { mission:{d:1}, world:{d:1}, inked:{d:1}, skip:{d:n} }
  const sub = o => (o || {});

  // ---------- Les 4 cases d'un jour, calculées depuis ce que tu as vraiment fait ----------
  function cases(d) {
    const u = sub((S.usage || {})[d]), keys = Object.keys(u), days = (S.days || {})[d] || [];
    const tasksDone = (K() ? K().allTasks() : []).some(x => x.done && x.doneAt === d);
    return {
      a: (S.energy || {})[d] != null,
      b: keys.some(k => /^(lesson|daily|drill|exam|lang):/.test(k)) || days.some(x => ["code", "nl", "jp", "ai"].includes(x)) || !!(S.daily && S.daily.d === d && S.daily.done),
      c: tasksDone || !!sub(tm().mission)[d] || keys.some(k => /^(prat:ok|prat:project|interview)/.test(k)),
      d: keys.some(k => /^(news|surprise)/.test(k)) || !!sub(tm().world)[d]
    };
  }
  const score = d => Object.values(cases(d)).filter(Boolean).length;
  const activeDay = d => Object.keys(sub((S.usage || {})[d])).length > 0 || score(d) > 0;
  function pageNo() { let n = 0; for (let d = START; d <= T; d = addD(d, 1)) if (activeDay(d) || d === T) n++; return n; }
  const chapNo = d => Math.floor(diff(START, d) / 7) + 1;
  const monday = d => addD(START, (chapNo(d) - 1) * 7);

  // ---------- L'arc en cours (data/arcs.js) ----------
  function arc() {
    const D = window.DAILY, n = D ? D.arcNow() : { arc: null };
    if (!n.arc) return null;
    const goals = n.arc.goals.map(g => ({ ...g, ok: D.goalDone(g, n.arc) }));
    return { ...n, goals, ok: goals.filter(g => g.ok).length, idx: (window.ARCS || []).indexOf(n.arc) + 1 };
  }
  const foeSvg = (f, s) => { const F = (window.ART || {}).foe || {}, id = ((window.ARCS || []).find(x => x.foe === f) || {}).id; if (id && F[id]) return `<img class="t-art" src="img/${esc(F[id])}" alt="${esc(f.n)}" decoding="async">`; return window.ARENA ? window.ARENA.foeSvg(f, s) : ""; };
  const A = () => window.ARENA ? window.ARENA._A() : (S.arena || {});
  const lvl = () => { try { return window.ARENA.level(A()); } catch { return 1; } };

  // ---------- Énergie et sensei ----------
  const energy = () => (S.energy || {})[T];
  function setEnergy(i) { S.energy = S.energy || {}; S.energy[T] = i; APP.track("energy:" + i); APP.save(); vib(10); }
  const MOOD = [["😮‍💨", "À plat"], ["🙂", "Ça va"], ["🔥", "En feu"]];
  function sensei() {
    const s = (S.status || {}).sensei;
    // v6.3 : le message du matin peut être dépassé par ta journée (ex. « retente l'examen » alors que tu l'as eu). Un grade du jour passe devant.
    const won = Object.entries(A().exams || {}).filter(([, x]) => x && x.d === T).map(([k]) => gradeName(k)).filter(Boolean);
    if (won.length) return { t: `${won.join(" et ")} : obtenu${won.length > 1 ? "s" : ""} aujourd'hui. Ça, c'est une preuve, pas une leçon de plus. Savoure, puis une seule petite chose ce soir, ou rien.`, by: "Sensei" };
    if (s && s.t && s.d && s.d >= addD(T, -1)) return { t: s.t, by: "Claude" };
    const e = energy(), h = new Date().getHours(), late = openTasks().filter(x => x.due && x.due < T).length;
    if (e == null) return { t: h < 12 ? "Bonjour João. Dis-moi comment tu te sens, je cale ta page du jour dessus." : "Une case à la fois. Commence par me dire ton énergie.", by: "Sensei" };
    if (late) return { t: `${late} mission${late > 1 ? "s" : ""} en retard. Pas grave : donne-leur un nouveau « quand », ou fais-en une seule.`, by: "Sensei" };
    return { t: ["Énergie basse : on fait petit. 2 minutes de cartes, et la case est encrée quand même.", "Une page de plus dans ton tome. Le combat du jour t'attend, 10 minutes.", "Tu es en feu : c'est le jour du gros morceau."][e], by: "Sensei" };
  }
  function gradeName(key) { for (const c of Object.values(window.CURSUS || {})) { const g = (c.grades || []).find(x => x.key === key); if (g) return `${c.name.replace(/^Voie (du |de l'|des |de la |de )/, "")} ${g.name}`; } return ""; }
  // v6.3 : boss d'arc vaincu = une vraie scène de victoire, une seule fois (S.arcWon), +150 ryō.
  function arcVictory() {
    const D = window.DAILY; if (!D || document.querySelector("#sheet:not([hidden])")) return;
    S.arcWon = S.arcWon || {};
    const arcz = (window.ARCS || []).filter(x => x.start <= T && !S.arcWon[x.id] && x.goals.every(g => D.goalDone(g, x)));
    const w = arcz[0]; if (!w) return;
    S.arcWon[w.id] = T; const a = A(); if (a && a.ryo != null) a.ryo += 150;
    APP.track("arc:won:" + w.id); APP.save(); vib([30, 60, 30, 60, 80]);
    const all = window.ARCS || [], nx = all[all.indexOf(w) + 1], F = (ART().foe || {})[w.id];
    APP.open(`<div class="t-victory"><p class="stype">${esc(w.k)} Arc ${all.indexOf(w) + 1} · ${esc(w.n)}</p>
      <div class="t-vic-art">${ART().win ? img(ART().win, "Victoire", "art-pose") : ""}${F ? `<img class="t-vic-foe" src="img/${esc(F)}" alt="">` : ""}<span class="t-vic-ono">撃破</span></div>
      <h2>${esc(w.foe.n)} est vaincu !</h2>
      <ul class="goals">${w.goals.map(g => `<li class="ok">✓ ${esc(g.t)}</li>`).join("")}</ul>
      <p class="note">+150 ryō. Trois preuves réelles, pas trois heures d'écran. C'est ça qui fait monter ta valeur.</p>
      ${nx ? `<p class="fsub">Prochain arc : <b>${esc(nx.n)}</b> · ${esc(nx.foe.n)}. ${esc(nx.foe.t)}</p>` : ""}
      <button class="btn big" data-close>Tourner la page ▸</button></div>`, "--accent");
    try { window.MOSHO && window.MOSHO.fx("boss", "Boss d'arc vaincu", w.foe.n); } catch {}
  }
  const ART = () => window.ART || {};
  const pimg = (k, on) => { const P = (ART().page || {})[k]; return P ? `<div class="t-pimg${on ? " ink" : ""}" style="background-image:url(img/${esc(P[on ? 1 : 0])})"></div>` : ""; };
  const img = (src, alt, cls) => `<img class="${cls || "t-art"}" src="img/${esc(src)}" alt="${esc(alt)}" decoding="async">`;
  function hero(size) {
    const e = energy(), H = ART().hero || [];
    if (H[e ?? 1]) return img(H[e ?? 1], "João");
    if (!window.MOSHO) return "";
    const lv = lvl();
    return window.MOSHO.hero(e === 2 ? Math.max(lv, 20) : lv, size);
  }

  // ---------- Tâches (KEIKO) ----------
  const openTasks = () => K() ? K().allTasks().filter(x => !x.done) : [];
  function missionOfDay() {
    const L = K() ? K().sortT(openTasks()) : [];
    if (!L.length) return null;
    return L[(sub(tm().skip)[T] || 0) % L.length];
  }

  // ---------- v10.5 (audit du 2026-12-28 validé par João) : la case 3 = le défi Pratique du jour (tu écris du code) ----------
  // Dans la voie de l'arc si elle a un Cours (la Donnée en ce moment), sinon la 1re voie du Cours avec un défi pas fait.
  function defiOfDay() {
    const CD = window.COURS_DATA || {}, P = S.prat || {}, a = arc(), order = (window.COURS && window.COURS.ORDER) || Object.keys(CD);
    const list = [a && a.arc && a.arc.voie, ...order].filter((x, i, l) => x && CD[x] && l.indexOf(x) === i);
    for (const cid of list) { const V = CD[cid], i = V.fiches.findIndex(f => f.defi && !(P[f.defi.id] || {}).ok); if (i >= 0) return { cid, i, V, f: V.fiches[i], d: V.fiches[i].defi }; }
    return null;
  }
  const defiDone = () => Object.keys(sub((S.usage || {})[T])).find(k => /^prat:ok:/.test(k));

  // ---------- Case 2 : l'entraînement, choisi selon l'énergie ----------
  function training() {
    const e = energy() ?? 1, D = S.daily, dailyDone = !!(D && D.d === T && D.done), ex = K() && K().examReady && K().examReady();
    const lang = dayN % 2 ? "jp" : "nl";
    if (e === 2 && ex && !ex.tried) return { t: `Passage de grade : ${ex.c.name.replace(/^Voie (du |de l'|des |de la |de )/, "")} ${ex.g.name}`, s: `${ex.g.exam.items.length} questions · il en faut ${ex.g.exam.pass}${ex.fail ? ` · dernier essai ${ex.fail.s}` : ""}`, go: () => window.ARENA.openVoie(ex.cid), cta: "Passer le grade" };
    if (e === 0 && !dailyDone) return { t: `Révision éclair · ${lang === "nl" ? "néerlandais" : "japonais"}`, s: "5 cartes · 2 min · zéro décision", go: () => window.LANG && window.LANG.session(lang), cta: "5 cartes" };
    if (D && D.d === T && D.done) { const nx = window.DAILY && window.DAILY.nextStep ? window.DAILY.nextStep() : null; return { t: D.win ? "Combat du jour gagné" : "Combat du jour livré", s: `${D.ok.filter(Boolean).length}/${D.q.length} coups portés${D.win ? "" : " · les ratés reviennent demain"}`, done: true, next: nx }; }
    const n = D && D.d === T ? D.q.length : 7;
    return { t: D && D.d === T && D.i ? "Reprendre le combat" : "Combat du jour", s: D && D.d === T && D.ex ? `Reprise express · ${n} coups · 3 min, pour relancer après ${D.ex} jours de pause` : `${n} coups · 10 min · révisions, ta voie, un cas, une langue`, go: () => window.DAILY.run(() => rerender()), cta: D && D.i ? "Reprendre" : "Combattre" };
  }

  // ---------- Case 4 : le monde ----------
  function fact() {
    const F = (window.SURPRISES || []).filter(x => x.type === "fact");
    return F.length ? F[dayN % F.length] : null;
  }
  function suivre() {
    const s = (S.status || {}).suivre;
    if (s && s.d === T && s.t) return s.t;
    const ex = K() && K().examReady && K().examReady(), a = arc();
    if (ex) return `Le grade ${ex.c.name.replace(/^Voie (du |de l'|des |de la |de )/, "")} ${ex.g.name} t'attend${ex.fail ? ` : ${ex.fail.s}/${ex.g.exam.items.length} au dernier essai, il en faut ${ex.g.exam.pass}` : ""}. Un jour d'énergie haute, et il tombe.`;
    if (a && !a.future) { const g = a.goals.find(x => !x.ok); if (g) return `${a.arc.foe.n} tient encore. Prochaine preuve pour le faire tomber : ${g.t.toLowerCase()}.`; }
    return "Demain, une nouvelle page. Une case suffit pour qu'elle compte.";
  }

  // ---------- v8.8 « Reprendre » (effet Zeigarnik : on revient plus volontiers à ce qui est inachevé) ----------
  // LA chose commencée et pas finie la plus récente : store.resume (écrit à l'ouverture d'une leçon de voie, d'une fiche du Cours
  // ou d'un défi de Pratique, effacé quand c'est réussi), sinon ce que tu as ouvert ces 14 derniers jours (usage), sinon un niveau
  // entamé ou un grade à 1-3 leçons de l'examen. Rien d'entamé = pas de carte.
  const vName = c => c.name.replace(/^Voie (du |de l'|des |de la |de )/, "").replace(/^./, x => x.toUpperCase());
  function resumeItem() {
    const a = A(), done = a.done || {}, CU = window.CURSUS || {}, CD = window.COURS_DATA || {}, P = S.prat || {}, AR = window.ARENA, CO = window.COURS;
    const lessonAt = id => { for (const [cid, c] of Object.entries(CU)) { const G = c.grades || []; for (let gi = 0; gi < G.length; gi++) { const i = (G[gi].lessons || []).findIndex(l => l.id === id); if (i >= 0) return { cid, c, g: G[gi], gi, i }; } } return null; };
    const ficheAt = (id, defi) => { for (const [cid, V] of Object.entries(CD)) { const i = (V.fiches || []).findIndex(f => defi ? f.defi && f.defi.id === id : f.id === id); if (i >= 0) return { cid, V, i, f: V.fiches[i] }; } return null; };
    const lesson = x => {
      if (!x || !AR || !AR.openLesson) return null;
      const { cid, c, g, gi, i } = x, l = g.lessons[i];
      if (done[l.id] || (i > 0 && !done[g.lessons[i - 1].id])) return null;
      const st = AR.voieState ? AR.voieState(cid)[gi] : null; if (st && (!st.open || st.passed)) return null;
      const blk = l.lv ? g.lessons.filter(y => y.lv === l.lv) : g.lessons, n = blk.filter(y => done[y.id]).length, left = g.lessons.filter(y => !done[y.id]).length;
      return { kind: "lesson", id: l.id, k: c.kanji || "道", t: c.lang ? `Leçon ${i + 1}` : (l.title || `Leçon ${i + 1}`), // en langue, le titre donne la traduction (v7.9)
        w: `${vName(c)} ${g.name}${l.lv ? ` · niveau ${l.lv}` : ""}`, n, m: blk.length, unit: l.lv ? `du niveau ${l.lv}` : "",
        gift: gi === 0 && l.lv && AR.ficheSeen && (AR.ficheSeen(cid, l.lv) || {}).ok ? "fiche du Cours lue" : "", // v8.9 : un vrai pas déjà fait
        s: left <= 3 ? `encore ${left} leçon${left > 1 ? "s" : ""} avant l'examen` : "", cta: "Reprendre la leçon", title: l.title || "", go: () => AR.openLesson(g.key, i) };
    };
    const proj = x => { const F = x.V.fiches.filter(f => f.defi), g = CO && CO.projSteps ? CO.projSteps(x.cid).gift : null; return { n: F.filter(f => P[f.defi.id] && P[f.defi.id].ok).length, m: F.length, gift: g && g.ok ? "cours 1 lu" : "" }; };
    const fiche = x => { if (!x || !CO || !x.f.defi || (P[x.f.defi.id] || {}).ok) return null;
      return { kind: "fiche", id: x.f.id, k: "学", t: x.f.t, w: `Cours ${x.V.name} · niveau ${x.f.lv}`, ...proj(x), unit: "pièces du projet", s: "le défi de ce cours t'attend", cta: "Rouvrir la fiche", go: () => CO.open(x.cid, x.i) }; };
    const defi = x => { if (!x || !CO) return null; const me = P[x.f.defi.id] || {}; if (me.ok) return null;
      return { kind: "defi", id: x.f.defi.id, k: "工", t: x.f.defi.t, w: `Pratique ${x.V.name} · défi ${x.f.lv}`, ...proj(x), unit: "pièces du projet", s: me.fails ? `${me.fails} essai${me.fails > 1 ? "s" : ""} déjà, tu y es presque` : "", cta: "Reprendre le défi", go: () => CO.defi(x.cid, x.i) }; };
    const of = (k, id) => k === "lesson" ? lesson(lessonAt(id)) : k === "fiche" ? fiche(ficheAt(id)) : k === "defi" ? defi(ficheAt(id, true)) : null;
    // 1) la mémoire (pas plus vieille que 21 jours)
    const R = S.resume;
    if (R && R.k && R.id && (!R.at || Date.now() - R.at < 21 * 864e5)) { const r = of(R.k, R.id); if (r) return r; }
    // 2) ce que tu as ouvert ces 14 derniers jours (le plus récent d'abord)
    for (let j = 0; j < 14; j++) {
      const ks = Object.keys(sub((S.usage || {})[addD(T, -j)])).reverse();
      for (const key of ks) {
        let m, r = null;
        if ((m = key.match(/^lesson:(.+)$/))) r = of("lesson", m[1]);
        else if ((m = key.match(/^prat:open:(.+)$/))) r = of("defi", m[1]);
        else if ((m = key.match(/^cours:(.+)$/)) && m[1] !== "run") r = of("fiche", m[1]);
        if (r) return r;
      }
    }
    // 3) un grade à 1-3 leçons de l'examen, puis un niveau (bloc de 3) entamé
    const n0 = window.DAILY && window.DAILY.arcNow ? window.DAILY.arcNow() : {}, av = n0.arc && !n0.future ? n0.arc.voie : null;
    const ids = [...new Set([av, "py", "sql", "js", "donnee", "ia", "agents", "claude", "outils", "lake", "nl", "jp"].filter(x => x && CU[x]))];
    const cand = [];
    ids.forEach(cid => { const c = CU[cid], st = AR && AR.voieState ? AR.voieState(cid) : []; const gi = st.findIndex(x => !x.passed); if (gi < 0 || !st[gi].open) return;
      const g = c.grades[gi], i = g.lessons.findIndex(l => !done[l.id]); if (i <= 0) return;
      const r = lesson({ cid, c, g, gi, i }); if (r) cand.push({ r, near: g.lessons.filter(l => !done[l.id]).length <= 3, part: r.n > 0 }); });
    const pick = cand.find(x => x.near) || cand.find(x => x.part);
    return pick ? pick.r : null;
  }
  // v8.9 « Progrès offert » : si un vrai pas est déjà fait (fiche du Cours lue, cours 1 lu), il remplit la 1re part de la barre
  // (n+1 sur m+1) et il est nommé ; le compteur affiché reste le vrai (n/m).
  const resumeBar = r => { const g = r.gift ? 1 : 0, N = r.n + g, M = r.m + g;
    return `<div class="t-rs-bar${g ? " gifted" : ""}" role="progressbar" aria-valuemin="0" aria-valuemax="${M}" aria-valuenow="${N}">${g ? `<b class="t-rs-g" style="width:${Math.round(100 / M)}%"></b>` : ""}<i style="width:${M ? Math.round(N / M * 100) : 0}%"></i></div><span class="t-rs-n">${g ? `<span class="t-rs-gift">✓ ${esc(r.gift)}</span> · ` : ""}${r.n}/${r.m}${r.unit ? " " + esc(r.unit) : ""}</span>`; };

  // ---------- 頁 La page ----------
  // v11.0 « Joker de reprise » (lot 3 de l'audit : des ryō qui achètent ce qui compte). Seulement APRÈS une vraie action aujourd'hui :
  // les 1 à 3 jours manqués juste avant peuvent être rachetés (100 ryō le jour) pour relier la série d'avant. Le moins cher qui donne la meilleure série.
  const JOKER_PRICE = 100;
  function jokerOffer() {
    const act = d => (S.days[d] || []).length > 0, bought = S.jokerBuy || {};
    if (!act(T) || !APP.streak || (S.jokerSkip || {})[T]) return null;
    const miss = []; let d = addD(T, -1);
    while (miss.length < 4 && !act(d) && !bought[d]) { miss.push(d); d = addD(d, -1); }
    if (!miss.length || miss.length > 3 || !(act(d) || bought[d])) return null;
    const now = APP.streak().n; let best = null;
    for (let m = 1; m < 1 << miss.length; m++) {
      const ks = miss.filter((_, i) => m & (1 << i)), n = APP.streak(ks).n;
      const real = n - ks.length; // jours vraiment joués reliés : à égalité, le moins de jours rachetés
      if (n > now && real > now && (!best || real > best.real || (real === best.real && ks.length < best.days.length))) best = { days: ks, after: n, real };
    }
    return best && { ...best, now, cost: best.days.length * JOKER_PRICE };
  }
  // v11.1 « Vendredi pro » (lot 3 de l'audit) : le vendredi, 2 gestes pour la carrière sur La page, rattrapables le week-end.
  // Bilan du taf (openWorkReview → notes, puis ligne de CV en anglais au passage suivant) + entretien oral (DAILY.interview, dictée en-GB).
  // Chaque geste est coché pour la semaine (S.cvweek = lundi, S.interview daté) ; la carte disparaît le week-end quand les 2 sont faits.
  function proWeek() {
    const dow = new Date(T + "T12:00:00").getDay(); if (dow !== 5 && dow !== 6 && dow !== 0) return null;
    const mon = addD(T, -((dow + 6) % 7)), sun = addD(mon, 6);
    if ((S.proSkip || {})[mon]) return null;
    const work = S.cvweek === mon, iv = Object.keys(S.interview || {}).some(d => d >= mon && d <= sun);
    if (work && iv) return null;
    return { mon, work, iv, late: dow !== 5 };
  }
  function page() {
    const v = $v(), c = cases(T), e = energy(), sen = sensei(), tr = training(), m = missionOfDay(), a = arc(), N = (S.status || {}).news, F = fact();
    const cat = m && K() ? K().CAT[m.cat] : null, n = Object.values(c).filter(Boolean).length;
    const foe = a ? a.arc.foe : { n: "Ombre de la routine", s: "zzz", c: "#b58cff", k: "cloud" };
    const hp = a ? Math.round(100 - a.ok / a.goals.length * 100) : 100;
    // v8.7 « Lois UX » (effet Von Restorff) : UNE seule case en vedette, l'action la plus importante du jour.
    // Le Combat du jour s'il reste à faire (ou ce que l'énergie propose), sinon le prochain pas (grade, leçon) ; à défaut, la mission.
    // v8.8 « Reprendre » : si la chose entamée EST le prochain pas, elle vit dans la case vedette ; sinon, une carte discrète sous les cases.
    const rs = resumeItem(), rsIn = !!(rs && tr.done && tr.next && rs.kind === "lesson" && /^Leçon suivante/.test(tr.next.t) && tr.next.s === rs.title);
    if (rsIn) tr.next = { ...tr.next, t: `${rs.w} · ${tr.next.s}`, cta: "↩ " + rs.cta, go: rs.go };
    const heroB = !!((!tr.done && tr.go) || tr.next), heroFlag = `<span class="t-heroflag">À faire maintenant</span>`;
    // v10.1 (choisi par João) : en Nuit et Papier, la couverture remplace « Page N » : lui en grand, ce qui reste à faire, son énergie, sa semaine.
    const nu = thName() === "nuit" || thName() === "papier", hr = new Date().getHours();
    const left = [!c.b && "ton entraînement", !c.c && "ton défi du jour", !c.d && "l'actu du matin"].filter(Boolean);
    const line = sen.by === "Claude" ? sen.t : left.length ? `Il te reste ${left.length > 1 ? left.slice(0, -1).join(", ") + " et " + left[left.length - 1] : left[0]}.` : e == null ? "Il ne manque que ton énergie du jour." : "Page encrée. Tout est fait, profite de ta soirée.";
    const mon = addD(T, -((new Date(T + "T12:00:00").getDay() + 6) % 7));
    const week = ["L", "M", "M", "J", "V", "S", "D"].map((l, i) => { const d = addD(mon, i), k = d <= T ? score(d) : 0; return `<i class="${k >= 4 ? "ok" : k ? "part" : ""}${d === T ? " now" : ""}" aria-label="${d.slice(8)}/${d.slice(5, 7)} : ${d > T ? "à venir" : k + " cases sur 4"}">${l}</i>`; }).join("");
    const moods = `<div class="t-moods" role="radiogroup" aria-label="Ton énergie">${MOOD.map(([ic, l], i) => `<button role="radio" aria-checked="${e === i}" class="${e === i ? "on" : ""}" data-en="${i}"><span>${ic}</span>${l}</button>`).join("")}</div>`;
    const tr2 = `<div class="t-tr">${a && !a.future ? `<button class="t-vol" data-tab="combat">Arc ${a.idx} · J${a.day}/21</button>` : ""}<button class="t-sun" id="tsun" aria-label="${thName() === "papier" ? "Passer en Nuit" : "Passer en Papier, plus lisible au soleil"}">${thName() === "papier" ? "☾" : "☀"}</button></div>`;
    const cover = `<section class="t-pn wide t-cover ${c.a ? "done" : ""}">${tr2}<div class="t-cimg ${e === 0 ? "low" : ""}">${hero(320)}</div>
          <div class="t-ctx"><small>${new Date().toLocaleDateString("fr-BE", { weekday: "long", day: "numeric", month: "long" })} · page ${pageNo()}</small><h1>${hr < 18 && hr >= 5 ? "Bonjour" : "Bonsoir"} João</h1><p>${esc(line)}</p></div>
          ${moods}<button class="t-week" id="tweek" aria-label="Ta semaine, ouvrir le tome">${week}</button></section>`;
    v.innerHTML = `
      ${nu ? "" : `<div class="t-top"><div><small>${new Date().toLocaleDateString("fr-BE", { weekday: "short", day: "numeric", month: "short" })} · Tome 1 · Chap. ${chapNo(T)}</small><h1>Page ${pageNo()}</h1></div>
        ${tr2}</div>`}
      <div class="t-page has-hero">
        ${nu ? cover : `<section class="t-pn wide ${c.a ? "done" : ""}"><div class="t-speed"></div>${pimg("a", c.a)}
          <div class="t-wake"><div class="t-hero ${e === 0 ? "low" : ""}">${hero(150)}</div><div>
            <div class="t-bub"><small>${sen.by === "Claude" ? "Ton sensei · Claude" : "Ton sensei"}</small>${esc(sen.t)}</div>
            ${moods}
          </div></div><span class="t-ono" style="left:8px;right:auto;font-size:42px">ハッ</span></section>`}
        <section class="t-pn tall ${c.b ? "done" : ""}${heroB ? " hero" : ""}"><div class="t-speed"></div>${pimg("b", c.b)}${heroB ? heroFlag : ""}
          <p class="t-lab"><b>戦</b>L'entraînement</p><div class="t-foe">${foeSvg(foe, 78)}</div>
          <h3>${esc(tr.t)}</h3><p>${esc(tr.s)}</p>
          <p class="t-foen">${esc(foe.n)}${a ? ` · ${a.ok}/${a.goals.length} preuves` : ""}</p><div class="t-hp"><i style="width:${hp}%"></i></div>
          ${tr.done || !tr.go ? "" : `<button class="t-cta" id="tgo">${esc(tr.cta)} ▸</button>`}
          ${tr.done && tr.next ? `<p class="t-nextl">Ton prochain pas</p><button class="t-cta" id="tnext" title="${esc(tr.next.s)}">${esc(tr.next.cta)} ▸</button><p class="t-nexts">${esc(tr.next.t)}</p>${rsIn ? `<div class="t-rs-in">${resumeBar(rs)}</div>` : ""}` : ""}
          <span class="t-ono">ドン</span></section>
        <section class="t-pn tall b2 ${c.c ? "done" : ""}${heroB ? "" : " hero"}"><div class="t-speed"></div>${pimg("c", c.c)}${heroB ? "" : heroFlag}
          <p class="t-lab"><b>工</b>Le défi du jour</p>
          ${(() => { const df = defiOfDay(), dn = defiDone();
            if (dn) return `<h3>Défi écrit.</h3><p>Tu as écrit ton code aujourd'hui : c'est ça qui compte pour un recruteur.</p>${df ? `<button class="t-ghost" id="tdefi">Un autre défi ▸</button>` : ""}`;
            if (!df) return `<h3>Tous les défis sont faits.</h3><p>Lance un projet complet dans 学 Cours › Pratique.</p>`;
            return `<span class="t-chip">${esc(df.V.name)} · défi ${df.f.lv}/${df.V.fiches.length} · 5 min</span><h3>${esc(df.d.t)}</h3><p>${esc(df.d.consigne)}</p><button class="t-cta" id="tdefi">Écrire le code ▸</button>`; })()}
          ${m ? `<p class="t-nexts">✦ Tâche : ${esc(m.t)} <button class="k-link" id="mdone">fait</button></p>` : ""}
          <span class="t-ono" style="-webkit-text-stroke-color:var(--t-bl)">ズバッ</span></section>
        <section class="t-pn wide b3 ${c.d ? "done" : ""}"><div class="t-speed"></div>${pimg("d", c.d)}
          <p class="t-lab"><b>世</b>Le monde, ce matin</p>
          ${N && N.brief ? `<div class="t-narr"><small>L'essentiel${N.updated === T ? "" : " · " + esc((N.updated || "").split("-").reverse().slice(0, 2).join("/"))}</small>${esc(N.brief)}</div>` : ""}
          ${F && S.showFact ? `<div class="t-narr warm" id="tfact"><small>Le savais-tu ?</small><b>${esc(F.title)}</b> ${esc(F.text)}</div>` : ""}
          <div class="t-row">${N ? `<button class="t-ghost" id="tnews">Toutes les actus ▸</button>` : ""}<button class="t-ghost" id="tsurp">Surprise du jour</button></div>
          <span class="t-ono" style="-webkit-text-stroke-color:var(--t-pk)">ピカ</span></section>
      </div>
      ${(() => { const pr = proWeek(); if (!pr) return ""; const n = (pr.work ? 1 : 0) + (pr.iv ? 1 : 0);
        return `<section class="t-resume t-pro" id="tpro"><b class="k">💼</b><div class="t-rs-b"><small>Vendredi pro${pr.late ? " · rattrapage" : ""} · ${n}/2</small>
        <b class="t-rs-t">2 gestes pour ta carrière · 6 min</b><span class="t-rs-w">Ton bilan du taf devient une ligne de CV en anglais, ta réponse orale prépare ton prochain entretien.</span>
        <div class="t-pro-b"><button class="t-ghost${pr.work ? " ok" : ""}" id="tprow">${pr.work ? "✓ Bilan fait" : "✍️ Bilan du taf · 3 min"}</button><button class="t-ghost${pr.iv ? " ok" : ""}" id="tproi">${pr.iv ? "✓ Entretien fait" : "🎙 Entretien oral · 3 min"}</button></div>
        <button class="k-link" id="tprono" style="align-self:flex-start;text-align:left;padding:2px 0;margin-top:2px">Pas cette semaine</button></div></section>`; })()}
      ${(() => { const jk = jokerOffer(); if (!jk) return ""; const ry = (A().ryo || 0), ok = ry >= jk.cost, nd = jk.days.length;
        return `<section class="t-resume t-joker" id="tjoker"><b class="k">🃏</b><div class="t-rs-b"><small>Joker de reprise</small>
        <b class="t-rs-t">Ta série repasse de ${jk.now} à ${jk.after} jours</b><span class="t-rs-w">Tu es revenu : rachète ${nd > 1 ? `les ${nd} jours manqués` : "le jour manqué"} · ${jk.cost} ryō (tu en as ${ry})</span>
        <button class="k-link" id="tjokno" style="align-self:flex-start;text-align:left;padding:2px 0;margin-top:2px">Non merci</button></div><button class="t-ghost" id="tjok" ${ok ? "" : "disabled"}>${ok ? "Racheter ▸" : "Pas assez de ryō"}</button></section>`; })()}
      ${rs && !rsIn ? `<section class="t-resume" id="tresume"><b class="k">↩</b><div class="t-rs-b"><small>Reprendre là où tu t'es arrêté</small>
        <b class="t-rs-t">${esc(rs.t)}</b><span class="t-rs-w">${esc(rs.k)} ${esc(rs.w)}${rs.s ? " · " + esc(rs.s) : ""}</span>${resumeBar(rs)}</div>
        <button class="t-ghost" id="tres">${esc(rs.cta)} ▸</button></section>` : ""}
      <div class="t-ink"><div class="t-bar"><i style="width:${n * 25}%"></i></div><span>${n}/4 cases encrées</span></div>
      <div class="t-suivre"><b class="k">続</b><div><b>À suivre…</b><br>${esc(suivre())}</div></div>`;
    const q = s => v.querySelector(s);
    v.querySelectorAll("[data-en]").forEach(b => b.onclick = () => { const first = energy() == null; setEnergy(+b.dataset.en); page(); if (first) toast("Case 1 encrée · ta page est calée sur ton énergie"); checkInk(); });
    q("#tweek") && (q("#tweek").onclick = () => { APP.track("tome:week"); show("tome"); });
    q("#tsun").onclick = () => { S.theme = thName() === "papier" ? "nuit" : "papier"; APP.save(); theme(); page(); APP.track("theme:" + S.theme); };
    q("#tgo") && (q("#tgo").onclick = () => { APP.track("tome:train"); tr.go(); });
    q("#tnext") && (q("#tnext").onclick = () => { APP.track(rsIn ? "tome:resume" : "tome:next"); tr.next.go(); });
    q("#tjok") && (q("#tjok").onclick = () => { const jk = jokerOffer(), a = A(); if (!jk || (a.ryo || 0) < jk.cost) return;
      a.ryo -= jk.cost; S.jokerBuy = Object.assign({}, S.jokerBuy); jk.days.forEach(k => S.jokerBuy[k] = T);
      S.streakGift = Math.floor(jk.after / 3) * 3; // pas de cadeau de série pour des jours rachetés
      APP.track("streak:joker:" + jk.days.length); APP.save(); vib([10, 30, 10]); page(); toast(`🃏 Série reliée : ${jk.after} jours. −${jk.cost} ryō`); });
    q("#tprow") && (q("#tprow").onclick = () => { APP.track("pro:work"); U() && U().openWorkReview && U().openWorkReview(); });
    q("#tproi") && (q("#tproi").onclick = () => { APP.track("pro:iv"); window.DAILY && window.DAILY.interview && window.DAILY.interview(); });
    q("#tprono") && (q("#tprono").onclick = () => { const pr = proWeek(); if (pr) { S.proSkip = { [pr.mon]: 1 }; APP.saveLocal(); page(); } });
    q("#tjokno") && (q("#tjokno").onclick = () => { S.jokerSkip = { [T]: 1 }; APP.saveLocal(); page(); });
    q("#tres") && (q("#tres").onclick = () => { APP.track("tome:resume"); rs.go(); });
    q("#tresume") && q("#tresume").addEventListener("click", e => { if (!e.target.closest("button")) q("#tres").click(); });
    // v7.6 : toute la case L'entraînement lance le combat d'un geste.
    { const g = q("#tgo") || q("#tnext"), pn = g && g.closest(".t-pn"); if (pn) { pn.style.cursor = "pointer"; pn.addEventListener("click", e => { if (!e.target.closest("button,a,input")) g.click(); }); } }
    q("#mdone") && (q("#mdone").onclick = () => { K().setTask(m.id, { done: true, doneAt: T }); tm().mission = { ...sub(tm().mission), [T]: m.id }; APP.markDone("keiko"); APP.track("task:done"); APP.save(); vib([10, 40, 10]); page(); toast(`${cat.k} Mission accomplie`); checkInk(); });
    q("#tdefi") && (q("#tdefi").onclick = () => { const df = defiOfDay(); if (df && window.COURS) { APP.track("tome:defi"); window.COURS.defi(df.cid, df.i, () => page()); } });
    q("#mnext") && (q("#mnext").onclick = () => { tm().skip = { [T]: (sub(tm().skip)[T] || 0) + 1 }; APP.saveLocal(); page(); });
    q("#tnews") && (q("#tnews").onclick = () => { world(); U().openNews(); });
    q("#tsurp") && (q("#tsurp").onclick = () => { world(); U().surprise(true); });
    q("#tfact") && (q("#tfact").onclick = () => { world(); openFact(F); });
    v.querySelectorAll("[data-kiai]").forEach(b => b.onclick = () => kiai(true));
    v.querySelectorAll("[data-tab]").forEach(b => b.onclick = () => APP.goTab(b.dataset.tab));
    setTimeout(afterPage, 900);
  }
  const sheetOpen = () => !!document.querySelector("#sheet:not([hidden])");
  function afterPage() { if (sheetOpen()) return; arcVictory(); if (!sheetOpen()) chapterSheet(); streakGift(); }
  // Chapitre du lundi (v69) : le dernier chapitre écrit par Claude pour une semaine finie s'ouvre une fois, comme une page de manga.
  function chapterSheet() {
    const mon = monday(T), C = ((S.status || {}).chapters || []).filter(c => c.w && c.w < mon).sort((x, y) => y.w.localeCompare(x.w))[0];
    S.chapSeen = S.chapSeen || {};
    if (!C || S.chapSeen[C.w] || energy() == null) return; // après le salut du matin
    S.chapSeen[C.w] = T; APP.track("chapter:seen"); APP.save();
    APP.open(`<div class="t-chapter"><p class="stype">巻 Le tome · semaine du ${esc(C.w.split("-").reverse().slice(0, 2).join("/"))}</p>
      <h2>${esc(C.n)}</h2><p class="t-story">${esc(C.t)}</p>
      ${C.q ? `<div class="t-chq"><b>La question du mangaka</b><p>${esc(C.q)}</p><button class="btn" id="tchq">J'y réponds (3 questions, 2 min)</button></div>` : ""}
      <button class="btn big ghost" data-close>Tourner la page ▸</button></div>`, "--accent");
    const b = document.querySelector("#tchq"); b && (b.onclick = () => { APP.close(); U() && U().openWorkReview && U().openWorkReview(); });
  }
  // Série (v69) : un cadeau tous les 3 jours d'affilée, une fois par palier ; la série cassée remet les paliers à zéro.
  function streakGift() {
    const n = APP.streak ? APP.streak().n : 0, m = Math.floor(n / 3) * 3, a = A();
    if (S.streakGift == null || n < S.streakGift) { S.streakGift = m; APP.save(); return; }
    if (m < 3 || m <= S.streakGift || !a) return;
    S.streakGift = m;
    const ryo = Math.min(30 + (m - 3) * 5, 100); a.ryo = (a.ryo || 0) + ryo; if (m % 7 === 0 || m % 9 === 0) a.food = (a.food || 0) + 2;
    APP.track("streak:gift:" + m); APP.save(); vib([20, 40, 20]);
    toast(`🔥 ${m} jours d'affilée : +${ryo} ryō${m % 7 === 0 || m % 9 === 0 ? " et 2 onigiri" : ""}. Prochain cadeau à ${m + 3}.`);
  }
  function world() { tm().world = { ...sub(tm().world), [T]: 1 }; APP.track("news:tome"); APP.save(); setTimeout(checkInk, 300); }
  function openFact(F) {
    APP.open(`<div class="tagline"><span class="kanji">${esc(F.k || "知")}</span>Le savais-tu ?</div><h3>${esc(F.title)}</h3><p>${esc(F.text)}</p>
      ${(F.more || []).map(x => `<p>${esc(x)}</p>`).join("")}${F.src ? `<p class="note">Source : <a href="${esc(F.src.u)}" target="_blank" rel="noopener">${esc(F.src.n)}</a></p>` : ""}
      <button class="btn ghost" data-close>Fermer</button>`, "--ai");
  }
  function checkInk() {
    if (score(T) < 4 || sub(tm().inked)[T]) return;
    tm().inked = { ...sub(tm().inked), [T]: 1 }; APP.track("tome:inked"); APP.save(); vib([20, 60, 20, 60, 40]);
    const w = document.createElement("div"); w.className = "t-inked";
    w.innerHTML = `<div>${ART().pageFull ? `<img class="t-inkimg" src="img/${esc(ART().pageFull)}" alt="Ta page encrée">` : ""}<b>完</b><p>Page ${pageNo()} encrée</p><span>Elle rejoint le chapitre ${chapNo(T)} de ton tome.</span><button class="t-cta" id="tink">Voir mon tome</button></div>`;
    document.body.appendChild(w);
    w.onclick = e => { if (e.target.id === "tink") APP.goTab("tome"); w.remove(); };
  }

  // ---------- 声 Kiai : dicter une mission ----------
  function kiai(o) {
    const listen = o === true || (o && o.listen);
    const CAT = K().CAT, all = openTasks();
    const cols = Object.keys(CAT).map(k => { const L = K().sortT(all.filter(x => x.cat === k)); return `<div class="t-col" style="--kc:${CAT[k].c}"><h4><span><i>${CAT[k].k}</i> ${CAT[k].n}</span><span>${L.length}</span></h4>
      ${L.slice(0, 4).map(x => `<button class="t-li" data-tdone="${x.id}" title="Marquer comme fait"><b>${x.src === "claude" ? "✦ " : ""}${esc(x.t)}</b><span>${esc(K().dueLabel(x))}</span></button>`).join("") || `<p class="t-none">Rien. Respire.</p>`}</div>`; }).join("");
    APP.open(`<div class="tagline"><span class="kanji">声</span>Kiai · vide ta tête</div>
      <p class="fsub">Le 声 écoute dès l'ouverture : parle, la mission se range toute seule (« Kizuna, acheter du filament PETG samedi »). Faux ? Touche-la ci-dessous, elle sort de la liste. Tu peux aussi me dire dans Claude : « ajoute une tâche dans l'app ».</p>
      <button class="t-mic" id="tmic" aria-label="Dicter">声</button>
      <form class="t-field" id="tform"><input id="tin" autocomplete="off" enterkeyhint="done" placeholder="ou écris : Travail : envoyer le devis vendredi"><button class="t-cta" aria-label="Ajouter">＋</button></form>
      <div class="t-parsed" id="tpp"></div>
      <div class="t-cols">${cols}</div>
      <p class="note">Touche une mission pour la marquer comme faite. Le détail (changer la date, la catégorie) est dans <button class="k-link" id="tcarnet">le carnet complet</button>.</p>`, "--accent");
    const b = document.querySelector("#sheet-body"), inp = b.querySelector("#tin"), pp = b.querySelector("#tpp");
    const prev = () => { const t = inp.value.trim(); if (!t) { pp.innerHTML = ""; return; } const p = K().parseTask(t), c = CAT[p.cat]; pp.innerHTML = `<span class="t-chip" style="color:${c.c}"><i>${c.k}</i>${c.n}</span><span class="t-chip">${esc(p.when || "Quand ?")}</span><span class="t-chip" style="color:#f3efe6">${esc(p.t)}</span>`; };
    inp.oninput = prev;
    b.querySelector("#tform").onsubmit = ev => { ev.preventDefault(); const r = K().addTask(inp.value); if (!r) return; toast(`${CAT[r.cat].k} Rangé dans ${CAT[r.cat].n}${r.when ? " · " + r.when : ""}`); kiai(); rerenderBehind(); };
    b.querySelectorAll("[data-tdone]").forEach(x => x.onclick = () => { K().setTask(x.dataset.tdone, { done: true, doneAt: T }); APP.markDone("keiko"); APP.track("task:done"); vib([10, 40, 10]); toast("Fait ✓"); kiai(); rerenderBehind(); });
    b.querySelector("#tcarnet").onclick = () => { APP.close(); APP.goTab("carnet"); };
    const R = window.SpeechRecognition || window.webkitSpeechRecognition, mic = b.querySelector("#tmic");
    mic.onclick = () => {
      if (!R) { pp.innerHTML = `<p class="note t-hint">Ton navigateur ne fait pas la dictée intégrée (c'est le cas de Samsung Internet, Firefox ou Brave). Le champ est ouvert : touche le 🎤 de ton clavier et parle, c'est le même résultat. Pour la dictée directe, ouvre l'appli dans Chrome.</p>`; inp.focus(); return; }
      try {
        const r = new R(); r.lang = "fr-FR"; r.interimResults = true; mic.classList.add("rec");
        let fin = false;
        r.onresult = e => { inp.value = [...e.results].map(x => x[0].transcript).join(""); fin = [...e.results].every(x => x.isFinal); prev(); };
        r.onend = () => { mic.classList.remove("rec"); if (fin && inp.value.trim()) b.querySelector("#tform").requestSubmit(); else if (inp.value.trim()) inp.focus(); };
        r.onerror = () => { mic.classList.remove("rec"); toast("Micro refusé : autorise-le, ou écris"); };
        r.start(); APP.track("kiai:voice");
      } catch { mic.classList.remove("rec"); inp.focus(); }
    };
    APP.track("kiai:open");
    if (listen && R) mic.onclick();
  }
  const rerenderBehind = () => { const v = $v(); if (v && cur === "page") page(); };

  // ---------- 戦 Combat ----------
  // Les voies (code puis langues), état calculé depuis la progression réelle.
  function voies() {
    const CU = window.CURSUS || {}, a = A(), done = a.done || {}, ex = a.exams || {};
    const order = ["py", "sql", "donnee", "ia", "agents", "claude", "outils", "lake", "js", "nl", "jp"];
    return [...order.filter(id => CU[id]), ...Object.keys(CU).filter(id => !order.includes(id))].map(cid => {
      const c = CU[cid], passed = c.grades.filter(g => ex[g.key]).length, g = c.grades.find(x => !ex[x.key]);
      const d = g ? g.lessons.filter(l => done[l.id]).length : 0, tot = g ? g.lessons.length : 1;
      return { cid, k: c.kanji, n: c.name.replace(/^Voie (du |de l'|des |de la |de )/, ""), color: c.color || "#ffb066", g: g ? g.name : "", done: d, total: tot, pct: g ? Math.round(d / tot * 100) : 100, passed, master: !g, ready: !!g && d >= tot && g.exam && g.exam.kind === "quiz" };
    });
  }
  // v7.6 : le Combat du jour en pop-up, une fois par jour, à l'ouverture de l'onglet Combat (s'il n'est pas déjà livré).
  function dailyPop() {
    const D = window.DAILY; if (!D || !window.ARENA || S.dailyPop === T || !document.getElementById("sheet").hidden) return;
    const st = S.daily; if (st && st.d === T && st.done) return;
    const html = D.card(); if (!html || html.indexOf('id="dgo"') < 0) return;
    S.dailyPop = T; APP.save();
    setTimeout(() => { APP.open(`<div class="t-dpop">${html}<button class="btn ghost" id="dlater" style="width:100%;margin-top:10px">Plus tard</button><p class="fsub" style="text-align:center">Tu le retrouves sur ta page, case L'entraînement.</p></div>`);
      const b = document.querySelector("#sheet-body"); if (!b) return; D.wireCard(b, () => rerender()); const l = b.querySelector("#dlater"); if (l) l.onclick = () => APP.close(); }, 350);
  }
  function combat() {
    const v = $v(), a = arc(), D = window.DAILY;
    const f = a ? a.arc.foe : null;
    v.innerHTML = `
      <div class="t-top"><div><small>${a ? `Arc ${a.idx} · ${esc(a.arc.n)}` : "Entre deux arcs"}</small><h1>Combat</h1></div>${a && !a.future ? `<span class="t-vol">${a.left} j restants</span>` : ""}</div>
      ${a ? `<details class="t-arc t-arcd" ${S.arcOpen ? "open" : ""}><summary><div class="t-foe sm">${foeSvg(f, 56)}</div><div class="t-arcs">
        <span class="t-chip" style="color:var(--t-pk)">Boss d'arc${a.future ? " · bientôt" : ` · J${a.day}/21`} · ${a.ok}/${a.goals.length}</span>
        <h2>${esc(f.n)}</h2>
        <div class="t-hp"><i style="width:${Math.round(100 - a.ok / a.goals.length * 100)}%"></i></div></div><b class="t-arcx">›</b></summary>
        <p>${esc(f.t)}</p>
        <ul class="t-goals">${a.goals.map((g, i) => `<li class="${g.ok ? "ok" : "act"}" ${g.ok ? "" : `data-goal="${a.arc.id}:${i}"`}><span>${g.ok ? "✓" : ""}</span>${esc(g.t)}${g.ok ? "" : "<b>›</b>"}</li>`).join("")}</ul>
        ${a.arc.mission ? `<details class="t-mission"><summary>La mission · ${esc(a.arc.mission.client)}</summary><p>${esc(a.arc.mission.brief)}</p></details>` : ""}
      </details>` : ""}
      <!-- v7.6 (demandé par João) : le Combat du jour n'est plus une carte ici, il s'ouvre en pop-up une fois par jour (dailyPop). -->
      ${(() => { const n = window.ARENA ? window.ARENA.dueList(A()).length : 0; return n ? `<button class="t-card t-rowb" id="trev"><b>復</b><span><strong>Révisions du jour · ${n}</strong><small>Ce que tu as appris revient au bon moment : 1, 3 puis 7 jours</small></span>›</button>` : ""; })()}
      ${window.ISLES ? `<p class="t-h2">Ton archipel · ${voies().length} îles, un compagnon par thème</p>${window.ISLES.map()}` : ""}
      <p class="t-h2" ${window.ISLES ? "hidden" : ""}>Tes techniques · ${voies().length} voies</p>
      <div class="t-voies" ${window.ISLES ? "hidden" : ""}>${voies().map(x => `<button class="t-voie ${x.ready ? "ready" : ""} ${x.master ? "master" : ""}" data-voie="${x.cid}" style="--vc:${x.color}">
        <b>${esc(x.k)}</b><span>${esc(x.n)}</span><em>${x.master ? "免許皆伝" : esc(x.g)}</em>
        <i class="t-vbar"><i style="width:${x.pct}%"></i></i><small>${x.ready ? "🥋 Examen prêt" : x.master ? "Maîtrisée" : `${x.done}/${x.total}`}${x.passed ? ` · ${"★".repeat(x.passed)}` : ""}</small></button>`).join("")}</div>
      <!-- v6.4 (demandé par João le 2026-12-10 : « n'ont plus lieu d'être ») : masqués, pas supprimés. #tdojo sert encore au bouton Révisions. -->
      <details class="t-more" id="tdojod" hidden><summary>Dojo complet : quête, défis SQL et Python, anciens parcours</summary><div id="tdojo"></div></details>
      <details class="t-more" id="tfight" hidden><summary>Arène libre et ton compagnon</summary><div id="tfighter"></div></details>`;
    const ad = v.querySelector(".t-arcd"); if (ad) ad.ontoggle = () => { S.arcOpen = ad.open; APP.save(); };
    dailyPop();
    if (window.DAILY && window.DAILY.wireGoals) window.DAILY.wireGoals(v);
    if (window.ISLES) window.ISLES.wire(v);
    setTimeout(arcVictory, 900);
    v.querySelectorAll("[data-voie]").forEach(b => b.onclick = () => { APP.track("tome:voie:" + b.dataset.voie); window.ARENA.openVoie(b.dataset.voie); });
    // v5.9 : rendu robuste (on refait le rendu si la boîte est vide, et une erreur s'affiche au lieu d'une case vide)
    const fill = (el, part) => { if (!el || el.children.length || !window.ARENA) return; try { window.ARENA.view(el, part); if (!el.children.length) throw new Error("rendu vide"); } catch (e) { el.innerHTML = `<p class="note">Oups, cette partie n'a pas pu s'afficher (${esc(e.message)}). Ferme et rouvre, ou envoie une capture à Claude.</p>`; } };
    const dj = v.querySelector("#tdojod"), dojo = () => fill(v.querySelector("#tdojo"), "dojo");
    dj.ontoggle = () => { if (dj.open) dojo(); };
    const tr = v.querySelector("#trev"); if (tr) tr.onclick = () => { dojo(); const r = v.querySelector("#tdojo #rev"); if (r) r.click(); };
    const fd = v.querySelector("#tfight"); fd.ontoggle = () => { if (fd.open) { fill(v.querySelector("#tfighter"), "fighter"); APP.track("tome:arena"); } };
  }

  // ---------- 巻 Le tome ----------
  function thumbs(mon) {
    const L = ["L", "M", "M", "J", "V", "S", "D"];
    return L.map((l, i) => {
      const d = addD(mon, i);
      if (d > T) return `<div class="t-th none"><small>${l}</small></div>`;
      const s = score(d), prev2 = !activeDay(addD(d, -1)) && !activeDay(addD(d, -2)) && d > "2026-12-03";
      const cls = d === T && s < 4 ? "today" : s >= 4 ? "full" : s >= 2 ? "half" : s === 1 ? (prev2 ? "fill" : "thin") : "none";
      return `<div class="t-th ${cls}" title="${d} · ${s}/4">${d === T && s < 4 ? "今" : cls === "fill" ? "F" : ""}<small>${l}</small></div>`;
    }).join("");
  }
  function pagesOf(mon) { let n = 0; for (let i = 0; i < 7; i++) { const d = addD(mon, i); if (d <= T && score(d) >= 2) n++; } return n; }
  function tome() {
    const v = $v(), ch = chapNo(T), mon = monday(T), a = arc(), C = ((S.status || {}).chapters || []).slice().sort((x, y) => (y.w || "").localeCompare(x.w || ""));
    const me = pagesOf(mon), lastMon = addD(mon, -7), wd = diff(mon, T);
    let shadow = 0; for (let i = 0; i <= wd; i++) if (score(addD(lastMon, i)) >= 2) shadow++;
    let total = 0; for (let d = START; d <= T; d = addD(d, 1)) if (score(d) >= 4) total++;
    const cov = (a && !a.future && (ART().covers || {})[a.arc.id]) || ART().cover;
    const arcEnd = a && a.arc.end ? a.arc.end.split("-").reverse().slice(0, 2).join("/") : "";
    v.innerHTML = `
      <div class="t-top"><div><small>Écrit par toi, raconté par Claude</small><h1>Le tome</h1></div><span class="t-vol">${pageNo()} pages</span></div>
      <section class="t-card t-cover"><div class="t-cv ${cov ? "art" : ""}">${cov ? img(cov, "Couverture du tome", "t-cvimg") : ""}<b>JOÃO</b><i>壱巻</i>${cov ? "" : hero(130)}</div>
        <div><span class="t-chip" style="color:var(--t-or2)">Tome 1 · Arcs 1 à 4</span><h3>La voie du data lead</h3><p class="fsub">${total} page${total > 1 ? "s" : ""} entièrement encrée${total > 1 ? "s" : ""}. À la fin de l'arc 4, le tome est relié.</p></div></section>
      <section class="t-card"><span class="t-chip" style="color:var(--t-or)">En cours</span><h3>Chapitre ${ch}${a && !a.future ? ` · ${esc(a.arc.n)}` : ""}</h3>
        <div class="t-thumbs">${thumbs(mon)}</div>
        <p class="fsub small">Orange : 4 cases · bleu : 2 ou 3 · rayé F : épisode filler, ton retour après une pause (ta série ne casse pas).</p></section>
      <section class="t-card"><h3>L'Ombre · toi, la semaine dernière</h3>
        <div class="t-vs"><div><b>${me}</b><span>pages cette semaine</span></div><em>VS</em><div><b class="dim">${shadow}</b><span>l'Ombre, à ce stade</span></div></div>
        <p class="fsub small" style="text-align:center">${me > shadow ? "Tu mènes. Une page de plus et l'Ombre décroche." : me === shadow ? "Égalité. Encre une page aujourd'hui pour passer devant." : `Encre ${shadow - me + 1} page${shadow - me + 1 > 1 ? "s" : ""} pour battre ton Ombre.`} (une page compte dès 2 cases)</p></section>
      ${C.length ? C.map(c => `<section class="t-card"><span class="t-chip" style="color:var(--t-bl)">Écrit par Claude · ${esc((c.w || "").split("-").reverse().slice(0, 2).join("/"))}</span><h3>${esc(c.n)}</h3><p class="t-story">${esc(c.t)}</p>${c.q ? `<p class="fsub small"><b>Question de la semaine :</b> ${esc(c.q)}</p>` : ""}</section>`).join("")
        : `<section class="t-card"><h3>Le chapitre du dimanche</h3><p class="fsub">Chaque dimanche, Claude écrit ton chapitre à partir de ce que tu as vraiment fait. Personne d'autre n'a ce manga.</p></section>`}
      <section class="t-card t-medal"><div class="t-m">${esc(a ? a.arc.k : "壱")}</div><div><h3>Médaille d'arc à imprimer</h3><p class="fsub">Fin d'arc${arcEnd ? ` (${arcEnd})` : ""} : Claude te prépare un fichier 3MF pour ta P2S. Un vrai trophée sur ton bureau.</p></div></section>`;
  }

  // ---------- 己 Moi : ta fiche de personnage (v5.3, refaite à la demande de João) ----------
  const RANKS = [[0, "Civil"], [500, "Apprenti"], [1500, "Combattant"], [3000, "Guerrier d'élite"], [6000, "Maître"], [10000, "Légende"]];
  function moi() {
    const v = $v(), D = window.DAILY, P = D ? D.power() : { total: 0, list: [] }, r = RANKS.filter(x => P.total >= x[0]).pop(), nx = RANKS.find(x => x[0] > P.total);
    const V = voies(), grades = V.reduce((n, x) => n + x.passed, 0), ready = V.filter(x => x.ready);
    let inked = 0; for (let d = START; d <= T; d = addD(d, 1)) if (score(d) >= 4) inked++;
    const e = energy(), moodN = ["à plat", "en forme", "en feu"][e ?? 1];
    const badges = V.flatMap(x => (window.CURSUS[x.cid].grades || []).map((g, gi) => ({ x, g, gi, ok: !!(A().exams || {})[g.key] }))).filter(b => b.ok);
    v.innerHTML = `
      <section class="t-sheet">
        <div class="t-sheet-art">${hero(220)}${window.MOSHO && window.MOSHO.art ? `<span class="t-pet">${window.MOSHO.art(A(), 1, 74)}</span>` : ""}<span class="t-mood">${e == null ? "Humeur ?" : "Aujourd'hui : " + moodN}</span></div>
        <div class="t-sheet-id"><small>Fiche de personnage</small><h1>João</h1><p>Data lead · couche IA</p>
          <div class="t-power"><span>戦闘力</span><b>${P.total.toLocaleString("fr-BE")}</b><em>${esc(r[1])}</em></div>
          ${nx ? `<div class="t-hp" style="width:100%"><i style="width:${Math.round((P.total - r[0]) / (nx[0] - r[0]) * 100)}%"></i></div><small>Prochain rang : ${esc(nx[1])} à ${nx[0].toLocaleString("fr-BE")}</small>` : ""}
        </div>
      </section>
      <div class="t-stats">
        <div><b>${lvl()}</b><span>Niveau</span></div><div><b>${grades}</b><span>Grades</span></div><div><b>${inked}</b><span>Pages encrées</span></div><div><b>${pageNo()}</b><span>Pages</span></div>
      </div>
      ${ready.length ? `<button class="t-card t-rowb hot" data-voie="${ready[0].cid}"><b>🥋</b><span><strong>Passage de grade prêt : ${esc(ready[0].n)} ${esc(ready[0].g)}</strong><small>Il fait monter ta puissance de 500. Le jour où tu es en feu.</small></span>›</button>` : ""}
      <section class="t-card"><h3>Tes ceintures</h3>
        <div class="t-badges">${badges.length ? badges.map(b => `<div class="t-badge" style="--vc:${b.x.color}"><b>${esc(b.g.kanji || b.x.k)}</b><span>${esc(b.x.n)}</span><em>${esc(b.g.name)}</em></div>`).join("") : `<p class="fsub">Pas encore de grade. Le premier est à portée : ${ready.length ? esc(ready[0].n) + " " + esc(ready[0].g) : "termine les 30 leçons d'une voie"}.</p>`}</div></section>
      <section class="t-card"><h3>D'où vient ta puissance</h3><p class="fsub small">Elle ne monte que sur preuve : grade, livrable publié, ligne de CV, réponse d'entretien. 100 leçons ne valent pas un examen.</p>
        ${P.list.length ? P.list.map(x => `<p class="t-proof"><b>+${x.p}</b>${esc(x.t)}</p>`).join("") : `<p class="fsub">Rien encore : ton premier grade sera ta première preuve.</p>`}</section>
      ${(() => { // v8.2 (revue du 2026-12-13) : l'entretien en anglais n'avait plus d'entrée dans le Tome (1 réponse en 2 semaines).
        const iv = S.interview || {}, did = !!iv[T], fb = (S.status || {}).interviewFeedback, n = Object.keys(iv).length;
        return `<section class="t-card"><h3>🎙 Entretien en anglais · ${n} réponse${n > 1 ? "s" : ""}</h3>
          <p class="fsub small">Une question par jour, 3 phrases suffisent. Le dimanche, Claude te renvoie une version plus forte. +40 de puissance par réponse.</p>
          ${fb && fb.t ? `<details class="t-mission"><summary>Retour de Claude · ${esc(fb.d || "")}</summary><p>${esc(fb.t)}</p></details>` : ""}
          <button class="btn ${did ? "ghost" : ""}" id="tiv" style="width:100%;margin-top:8px">${did ? "✓ Répondu aujourd'hui · relire" : "Répondre à la question du jour"}</button></section>`; })()}
      ${(() => { // v10.8 (lot 2 de l'audit) : posts LinkedIn prêts à copier, écrits par Claude dans status.json → posts [{id, d, t, n}] (privé)
        const L = ((S.status || {}).posts || []).filter(p => p && p.t); if (!L.length) return "";
        const p = L[L.length - 1], cp = (S.postCopied || {})[p.id];
        return `<section class="t-card" id="tpost"><h3>📣 Prêt à poster sur LinkedIn</h3>
          <p class="fsub small">${esc(p.n || "Relis, change ce qui ne sonne pas comme toi, puis colle-le. Un post honnête sur ce que tu apprends vaut mieux qu'un post parfait.")}</p>
          <details class="t-mission"><summary>Lire le post (${esc(p.d || "")})</summary><p style="white-space:pre-line">${esc(p.t)}</p></details>
          <button class="btn ${cp ? "ghost" : ""}" id="tpostcp" style="width:100%;margin-top:8px">${cp ? "✓ Copié le " + esc(cp) + " · recopier" : "Copier le post"}</button></section>`; })()}
      ${(() => { // v10.6 : Mes lectures (contenu PRIVÉ, status.json → books ; ici, seulement l'affichage)
        const BK = (S.status || {}).books || {}, L = BK.list || []; if (!L.length) return "";
        const all = L.flatMap(b => (b.ideas || []).map(i => ({ b, i }))), day = Math.floor(Date.parse(T) / 864e5), o = all[(day * 7) % all.length];
        const idea = i => `<strong style="display:block;margin-top:14px">${esc(i.t)}</strong><p>${esc(i.p)}</p>${i.g ? `<p class="fsub">👉 ${esc(i.g)}</p>` : ""}`;
        return `<details class="t-more" id="tbooks"><summary>書 Mes lectures (l'essentiel de ${L.length} livre${L.length > 1 ? "s" : ""})</summary><div class="t-books">
          ${(BK.top || []).length ? `<section class="t-card"><h3>L'essentiel pour toi</h3>${BK.top.map((x, n) => `<strong style="display:block;margin-top:16px">${n + 1}. ${esc(x.t)}</strong><p>${esc(x.p)}</p><p><b>Pourquoi toi.</b> ${esc(x.y)}</p><p class="fsub">👉 ${esc(x.g)}</p><p class="fsub small">${esc(x.b)}</p>`).join("")}${BK.skip ? `<p class="fsub small" style="margin-top:16px">${esc(BK.skip)}</p>` : ""}</section>` : ""}
          ${o ? `<section class="t-card"><h3>L'idée du jour</h3>${idea(o.i)}<p class="fsub small">${esc(o.b.t)}, ${esc(o.b.a)}</p></section>` : ""}
          ${L.map(b => `<details class="t-mission"><summary>${esc(b.k || "書")} ${esc(b.t)} · ${esc(b.a)}</summary>${(b.ideas || []).map(idea).join("")}${b.crit ? `<p class="fsub small"><b>Regard critique.</b> ${esc(b.crit)}</p>` : ""}</details>`).join("")}</div></details>`; })()}
      <details class="t-more" id="tport"><summary>己 Ton portrait par Claude (forces, faiblesses, quête)</summary><div id="tportbox"></div></details>
      <details class="t-more" id="tcar"><summary>履 Carrière, CV et lien avec Claude (synchro)</summary><div id="tcarbox"></div></details>
      ${S.showAiki ? `<details class="t-more" id="taiki"><summary>合 Aïkido : techniques, carnet, vidéos</summary><div id="taikibox"></div></details>` : ""}
      <div class="t-settings">
        <button id="ttheme">色 ${THEMES[thName()]}</button>
        <button id="tmusic">楽 Musique</button>
        <button id="tkiosk">板 Kiosque</button>
        <button id="ttasks">帳 Mes tâches</button>
      </div>`;
    const lazy = (id, box, fn) => { const d = v.querySelector(id); d.ontoggle = () => { if (d.open && !d.dataset.ok) { d.dataset.ok = 1; fn(v.querySelector(box)); APP.track("me:" + id.slice(2)); } }; };
    lazy("#tport", "#tportbox", el => window.PORTRAIT && window.PORTRAIT.view(el));
    const tb = v.querySelector("#tbooks"); if (tb) tb.ontoggle = () => { if (tb.open && !tb.dataset.ok) { tb.dataset.ok = 1; APP.track("me:books"); } };
    lazy("#tcar", "#tcarbox", el => U().radar && U().radar(el));
    v.querySelector("#taiki") && lazy("#taiki", "#taikibox", el => {
      if (!window.AIKI) return;
      el.innerHTML = `<div class="gtabs"><button class="on" data-ak="taijutsu">体 Techniques</button><button data-ak="armes">剣 Armes</button></div><div id="takv"></div>`;
      const show = k => { el.querySelectorAll("[data-ak]").forEach(b => b.classList.toggle("on", b.dataset.ak === k)); window.AIKI.view(el.querySelector("#takv"), k); };
      el.querySelectorAll("[data-ak]").forEach(b => b.onclick = () => show(b.dataset.ak)); show("taijutsu");
    });
    if (S.tomeMe === "career") { S.tomeMe = ""; const d = v.querySelector("#tcar"); d.open = true; d.ontoggle(); }
    v.querySelectorAll("[data-voie]").forEach(b => b.onclick = () => window.ARENA.openVoie(b.dataset.voie));
    const tiv = v.querySelector("#tiv"); if (tiv) tiv.onclick = () => D && D.interview && D.interview();
    const tpc = v.querySelector("#tpostcp"); if (tpc) tpc.onclick = async () => {
      const L = ((S.status || {}).posts || []).filter(p => p && p.t), p = L[L.length - 1];
      let ok = false; try { await navigator.clipboard.writeText(p.t); ok = true; } catch (e) { }
      if (!ok) { const ta = document.createElement("textarea"); ta.value = p.t; document.body.appendChild(ta); ta.select(); try { ok = document.execCommand("copy"); } catch (e) { } ta.remove(); }
      if (ok) { S.postCopied = Object.assign({}, S.postCopied, { [p.id]: T }); APP.track("me:post:copy"); APP.save(); moi(); }
      toast(ok ? "Post copié : colle-le dans LinkedIn" : "Copie impossible : ouvre « Lire le post » et sélectionne le texte");
    };
    v.querySelector("#tkiosk").onclick = () => { history.replaceState(history.state, "", "#kiosque"); kiosque(); };
    v.querySelector("#ttheme").onclick = () => { const k = THEME_PICK; S.theme = k[(k.indexOf(thName()) + 1) % k.length]; APP.save(); theme(); moi(); toast(THEMES[S.theme]); };
    v.querySelector("#tmusic").onclick = () => { const m = document.querySelector("#music"); if (m) { m.click(); toast(m.classList.contains("on") ? "Musique ✓" : "Musique coupée"); } };
    v.querySelector("#ttasks").onclick = () => kiai(false); // v10.5 : les tâches quittent La page (0 en 20 jours), elles restent ici
    // v10.5 : la version classique et l'aïkido sont rangés (aïkido : future appli du club). setClassic et AIKI restent dans le code.
  }

  // ---------- 板 Mode kiosque (tablette) ----------
  let kTimer = null, lock = null;
  function kiosque() {
    document.body.classList.add("t-kiosk");
    const v = $v(), now = new Date(), c = cases(T), n = Object.values(c).filter(Boolean).length, tr = training(), sen = sensei(), N = (S.status || {}).news, a = arc();
    v.innerHTML = `<div class="t-kgrid">
      <section class="t-kclock"><b>${pad(now.getHours())}:${pad(now.getMinutes())}</b><span>${now.toLocaleDateString("fr-BE", { weekday: "long", day: "numeric", month: "long" })}</span>
        <p class="t-bub" style="margin-top:14px"><small>Ton sensei</small>${esc(sen.t)}</p>
        <div class="t-ink"><div class="t-bar"><i style="width:${n * 25}%"></i></div><span>Page ${pageNo()} · ${n}/4</span></div>
        <p class="fsub">戦 ${esc(tr.t)}${a && !a.future ? ` · ${esc(a.arc.foe.n)}` : ""}</p>
        ${N && N.brief ? `<div class="t-narr"><small>L'essentiel</small>${esc(N.brief)}</div>` : ""}
        <button class="t-ghost" id="kexit" style="margin-top:14px">Quitter le kiosque</button></section>
      <section>${K() ? K().widget(true) : ""}<div class="t-suivre"><b class="k">続</b><div><b>À suivre…</b><br>${esc(suivre())}</div></div></section></div>`;
    v.querySelector("#kexit").onclick = exitKiosque;
    try { if (!lock && navigator.wakeLock) navigator.wakeLock.request("screen").then(l => { lock = l; }).catch(() => {}); } catch {}
    if (!kTimer) { let i = 0; kTimer = setInterval(() => { if (!document.body.classList.contains("t-kiosk")) { clearInterval(kTimer); kTimer = null; return; } if (++i % 15 === 0 && window.SYNC) window.SYNC.start(); kiosque(); }, 60000); }
  }
  function exitKiosque() { document.body.classList.remove("t-kiosk"); if (location.hash) history.replaceState(history.state, "", location.pathname + location.search); try { lock && lock.release(); } catch {} lock = null; APP.goTab("page"); }

  // ---------- Navigation ----------
  let cur = "page";
  function nav() {
    if (document.querySelector(".t-nav")) return;
    const n = document.createElement("nav"); n.className = "t-nav";
    n.innerHTML = `<button data-t="page"><b>頁</b>La page</button><button data-t="combat"><b>戦</b>Combat</button><button class="t-kiai" id="tkiai" aria-label="Combat rapide"><span>⚡</span></button><button data-t="cours"><b>学</b>Cours</button><button data-t="moi"><b>己</b>Moi</button>`;
    document.body.appendChild(n);
    n.querySelectorAll("[data-t]").forEach(b => b.onclick = () => APP.goTab(b.dataset.t));
    // v7.7 (demandé par João) : le bouton du milieu lance un combat rapide ; la dictée Kiai reste dans la case « Vide ta tête ».
    n.querySelector("#tkiai").onclick = () => quick();
  }
  // ⚡ Combat rapide : un domaine (ou au hasard), un monstre sauvage, des questions déjà apprises (révision comptée).
  function quick() {
    const I = window.ISLES; if (!I || !I.ready) return;
    const R = I.ready(); APP.track("tome:quick");
    if (!R.length) { APP.open(`<div class="t-qk"><p class="stype">⚡ Combat rapide</p><h3>Pas encore de questions</h3><p class="fsub">Le combat rapide reprend ce que tu as déjà appris. Fais une première leçon dans une île de l'onglet Combat.</p></div>`); return; }
    const go = cid => { APP.close(); setTimeout(() => I.battle(cid), 120); };
    APP.open(`<div class="t-qk"><p class="stype">⚡ Combat rapide</p><h3>Quel domaine ?</h3><p class="fsub">Un monstre sauvage, tes questions déjà apprises : ryō, niveau du compagnon, et ça compte comme révision.</p>
      ${(() => { const h = R.filter(x => x.due).sort((x, y) => y.due - x.due)[0]; return h ? `<button class="btn big" data-q="${h.cid}" style="width:100%;margin:10px 0 0">🎯 Là où ça presse : ${esc(h.n)} · ${h.due} à revoir</button>` : ""; })()}
      <button class="btn big" data-q="*" style="width:100%;margin:10px 0">🎲 Au hasard</button>
      <div class="t-qgrid">${R.map(x => `<button class="t-qb" data-q="${x.cid}"><b>${esc(x.k)}</b><span>${esc(x.n)}</span><small>${x.n2} question${x.n2 > 1 ? "s" : ""}${x.due ? ` · ${x.due} à revoir` : ""}</small></button>`).join("")}</div></div>`);
    document.querySelectorAll("#sheet-body [data-q]").forEach(b => b.onclick = () => { const q = b.dataset.q; go(q === "*" ? R[Math.floor(Math.random() * R.length)].cid : q); });
  }
  function mark(name) { cur = name; document.querySelectorAll(".t-nav [data-t]").forEach(b => b.classList.toggle("on", b.dataset.t === name)); }
  // v7.7 (demandé par João) : Le tome et Moi fusionnés dans 己 Moi, bascule « Ma fiche » / « Mon tome » (S.moiMode).
  const moiSeg = () => { const v = $v(), t = S.moiMode === "tome", d = document.createElement("div"); d.className = "cr-mode t-moiseg";
    d.innerHTML = `<button class="${t ? "" : "on"}" data-mm="fiche">己 Ma fiche</button><button class="${t ? "on" : ""}" data-mm="tome">巻 Mon tome</button>`;
    v.prepend(d); d.querySelectorAll("[data-mm]").forEach(b => b.onclick = () => { S.moiMode = b.dataset.mm; APP.save(); VIEWS.moi(); window.scrollTo(0, 0); }); };
  const moiAll = () => { (S.moiMode === "tome" ? tome : moi)(); moiSeg(); };
  const VIEWS = { page, combat, tome: () => { S.moiMode = "tome"; mark("moi"); moiAll(); }, moi: moiAll, cours: () => { const v = $v(); if (window.COURS) window.COURS.view(v); window.scrollTo(0, 0); } };
  window.TOME_ARCWIN = arcVictory;
  function show(name) { if (document.body.classList.contains("t-kiosk")) document.body.classList.remove("t-kiosk"); mark(name); VIEWS[name](); }
  function rerender() { if (document.body.classList.contains("t-kiosk")) return kiosque(); (VIEWS[cur] || page)(); }
  function toast(t) {
    let e = document.querySelector(".t-toast"); if (!e) { e = document.createElement("div"); e.className = "t-toast"; document.body.appendChild(e); }
    e.textContent = t; e.classList.add("on"); clearTimeout(e._t); e._t = setTimeout(() => e.classList.remove("on"), 2000);
  }
  function init() {
    if (!on()) {
      // Version classique : un bouton pour revenir au Tome.
      const h = document.querySelector("header.top .row1");
      if (h && !document.querySelector("#tback")) { const b = document.createElement("button"); b.id = "tback"; b.className = "musicbtn"; b.title = "Revenir au Tome"; b.textContent = "巻"; b.onclick = () => setClassic(false); const f = document.createElement("button"); f.className = "t-backfloat"; f.textContent = "巻 Revenir au Tome"; f.onclick = b.onclick; document.body.appendChild(f); h.insertBefore(b, h.querySelector("#streak")); }
      return;
    }
    if (S.classic) { delete S.classic; APP.save(); } // ancien choix synchronisé : ignoré, il bloquait le retour au Tome
    document.body.classList.add("tome"); theme(); nav();
  }
  // Thème : « Shōnen 90 » par défaut (demandé par João : look manga des années 90, original), « Encre » = sombre.
  // v6 : 3 thèmes. « kit » (défaut, d'après la planche de styles Gemini), « shonen » (v5.1), « encre » (sombre).
  // v8.4 (demandé par João : « vraiment moderne ») : « Néo » devient le défaut (structure du Kit + verre, ciel aurore). Les 3 autres restent au choix.
  // v10 (choisis par João sur maquettes) : « Nuit » par défaut, « Papier » pour le plein jour (nuit.css). Bascule ☀/☾ en haut de La page.
  const THEMES = { nuit: "Thème Nuit", papier: "Thème Papier", neo: "Thème Néo", kit: "Thème Kit", shonen: "Thème Shōnen 90", encre: "Thème Encre" };
  const thName = () => THEMES[S.theme] ? S.theme : "nuit";
  // v10.5 (audit du 2026-12-28 validé par João) : au choix, Nuit et Papier seulement. Néo, Kit, Shōnen 90 et Encre restent dans le code (rangés).
  const THEME_PICK = ["nuit", "papier"];
  function theme() {
    if (!S.themeV6) { S.themeV6 = 1; S.theme = "kit"; APP.save(); } // une fois : tout le monde passe au nouveau style
    if (!S.themeV8) { S.themeV8 = 1; S.theme = "neo"; APP.save(); } // une fois : passage au thème Néo
    if (!S.themeV10) { S.themeV10 = 1; S.theme = "nuit"; APP.save(); } // une fois : passage au thème Nuit
    if (!S.themeV11) { S.themeV11 = 1; if (!THEME_PICK.includes(S.theme)) S.theme = "nuit"; APP.save(); } // v10.5 : thèmes rangés
    const t = thName(), nu = t === "nuit" || t === "papier";
    document.body.classList.toggle("th-nu", nu);
    document.body.classList.toggle("th-day", t === "papier");
    document.body.classList.toggle("th-kit", t === "kit" || t === "neo" || nu);
    document.body.classList.toggle("th-neo", t === "neo" || nu);
    document.body.classList.toggle("th-sh", t === "shonen");
    const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = t === "nuit" ? "#0d0e12" : t === "papier" ? "#f4f1ea" : t === "neo" ? "#eef1f8" : t === "kit" ? "#2f5fa7" : t === "shonen" ? "#ff8a1e" : "#0a0a0e";
  }

  window.TOME = { on, init, show, quick, rerender, page, combat, tome, moi, kiai, kiosque, exitKiosque, cases, score, toast, resume: () => resumeItem(), joker: () => jokerOffer(), pro: () => proWeek(), get cur() { return cur; } };
})();
