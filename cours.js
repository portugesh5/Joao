// 学 Cours (v7.3, demandé par João le 2026-12-10) : une fiche par niveau, avec des exemples commentés que tu lances et modifies en direct.
// Contenu : data/cours.js (GÉNÉRÉ et vérifié par tools/cours.py). Moteurs : JavaScript dans un Worker (isolé, coupé après 3 s),
// Python par Pyodide et SQL par sql.js (chargés à la demande, partagés avec l'arène : ARENA.engines).
(function () {
  const APP = () => window.APP, D = () => window.COURS_DATA || {};
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const S = () => APP().store;
  const ORDER = ["js", "py", "sql", "ia", "agents", "claude", "donnee", "outils", "lake"]; // v7.8 : vague 3 (IA, Agents, Claude) ; v8.6 : vagues 1 (Donnée) et 2 (Outils, Lakehouse)
  // v8.7 « Lois UX » (seuil de Doherty) : retour immédiat quand le moteur n'est pas prêt, et préchargement à l'ouverture du Cours.
  const E = () => (window.ARENA && window.ARENA.engines) || {};
  const busy = lang => E().busyLabel ? E().busyLabel(lang) : "⏳ …";
  const wait = lang => (E().ready && !E().ready(lang) && E().waitHtml) ? E().waitHtml(lang) : "";

  // ---------- Affichage d'un résultat ----------
  function outHtml(o, live) {
    if (!o) return "";
    const lab = `<p class="cr-lab">${live ? "⚡ Résultat en direct" : "Résultat"}</p>`;
    if (o.err) return `${lab}<pre class="cr-out err">${esc(o.err)}</pre>`;
    if (o.cols) {
      if (!o.rows.length) return `${lab}<p class="cr-out empty">Aucune ligne.</p>`;
      return `${lab}<div class="cr-tw"><table class="cr-t"><tr>${o.cols.map(c => `<th>${esc(c)}</th>`).join("")}</tr>${o.rows.map(r => `<tr>${r.map(x => `<td class="${x == null ? "nul" : ""}">${x == null ? "NULL" : esc(x)}</td>`).join("")}</tr>`).join("")}</table></div><p class="cr-n">${o.rows.length} ligne${o.rows.length > 1 ? "s" : ""}</p>`;
    }
    return `${lab}<pre class="cr-out">${esc(o.text || "(rien d'affiché : ajoute un console.log ou un print)")}</pre>`;
  }

  // ---------- Moteurs ----------
  // JavaScript : Worker isolé, console.log formaté comme node (textes entre ' dans les objets et tableaux).
  const WORKER = `
    const fmt = (v, d) => {
      if (v === null) return "null"; if (v === undefined) return "undefined";
      if (typeof v === "string") return d ? "'" + v + "'" : v;
      if (Array.isArray(v)) return v.length ? "[ " + v.map(x => fmt(x, 1)).join(", ") + " ]" : "[]";
      if (typeof v === "object") { const k = Object.keys(v); return k.length ? "{ " + k.map(x => x + ": " + fmt(v[x], 1)).join(", ") + " }" : "{}"; }
      return String(v);
    };
    console.log = (...a) => postMessage({ line: a.map(x => fmt(x, 0)).join(" ") });
    onmessage = async e => {
      try { await (new Function("return (async () => {" + e.data + "\\n})()"))(); setTimeout(() => postMessage({ done: 1 }), 400); }
      catch (err) { postMessage({ err: err.name + ": " + err.message }); }
    };`;
  function runJs(code) {
    return new Promise(ok => {
      const w = new Worker(URL.createObjectURL(new Blob([WORKER], { type: "text/javascript" }))), lines = [];
      const end = r => { clearTimeout(t); w.terminate(); ok(r); };
      const t = setTimeout(() => end({ text: lines.join("\n"), err: lines.length ? null : "Arrêté après 3 secondes (une boucle sans fin ?)" }), 3000);
      w.onmessage = e => { if (e.data.line != null) lines.push(e.data.line); else if (e.data.err) end({ err: (lines.length ? lines.join("\n") + "\n" : "") + e.data.err }); else end({ text: lines.join("\n") }); };
      w.onerror = e => end({ err: e.message || "Erreur" });
      w.postMessage(code);
    });
  }
  async function runPy(code) {
    const py = await window.ARENA.engines.pyodide(), lines = [];
    py.setStdout({ batched: s => lines.push(s) }); py.setStderr({ batched: s => lines.push(s) });
    const ns = py.globals.get("dict")();
    try { await py.runPythonAsync(code, { globals: ns }); return { text: lines.join("\n") }; }
    catch (e) { const m = String(e.message || e).trim().split("\n"); return { err: (lines.length ? lines.join("\n") + "\n" : "") + m[m.length - 1] }; }
    finally { py.setStdout({}); py.setStderr({}); ns.destroy && ns.destroy(); }
  }
  async function runSql(code) {
    const db = await window.ARENA.engines.sqlDb();
    try { const r = db.exec(code); const last = r[r.length - 1]; return last ? { cols: last.columns, rows: last.values } : { cols: ["résultat"], rows: [] }; }
    catch (e) { return { err: String(e.message || e) }; }
    finally { db.close(); }
  }
  const RUN = { js: runJs, py: runPy, sql: runSql };

  // ---------- Vue de l'onglet ----------
  function view(el) {
    const st = S(), seen = st.coursSeen || {}, cid = ORDER.includes(st.coursVoie) ? st.coursVoie : "js", V = D()[cid], prat = st.coursMode === "pratique";
    if (!V) { el.innerHTML = `<p class="note">Les cours arrivent.</p>`; return; }
    if (E().preload && (V.lang === "py" || V.lang === "sql")) E().preload(V.lang);
    el.innerHTML = `
      <div class="t-top"><div><small>${prat ? "Fais-le toi-même" : "Lis, lance, modifie"}</small><h1>${prat ? "Pratique" : "Cours"}</h1></div><span class="t-vol">${prat ? "工" : "学"}</span></div>
      <div class="cr-mode"><button class="${prat ? "" : "on"}" data-cm="cours">📖 Cours</button><button class="${prat ? "on" : ""}" data-cm="pratique">🛠 Pratique</button></div>
      <div class="cr-tabs">${ORDER.filter(k => D()[k]).map(k => { const n = D()[k].fiches.filter(f => seen[f.id]).length; return `<button class="${k === cid ? "on" : ""}" data-cv="${k}"><b>${esc(D()[k].kanji)}</b>${esc(D()[k].name)}<small>${n}/${D()[k].fiches.length}</small></button>`; }).join("")}</div>
      ${prat ? practice(cid, V) : `<section class="t-card cr-intro"><p>${esc(V.intro)}</p></section>
      <div class="cr-list">${V.fiches.map((f, i) => `<button class="cr-f ${seen[f.id] ? "seen" : ""}" data-cf="${i}"><i>${f.lv}</i><span><b>${esc(f.t)}</b><small>${f.ex.length} exemple${f.ex.length > 1 ? "s" : ""} à lancer · niveau ${f.lv} de la voie</small></span><em>${seen[f.id] ? "✓" : "›"}</em></button>`).join("")}</div>
      <p class="note">Chaque fiche correspond à un niveau du grade Débutant. Une fois l'idée claire, « S'entraîner » t'emmène aux questions de ce niveau, et le défi te fait écrire la pièce suivante de ton projet.</p>`}`;
    el.querySelectorAll("[data-cv]").forEach(b => b.onclick = () => { st.coursVoie = b.dataset.cv; APP().save(); view(el); });
    el.querySelectorAll("[data-cf]").forEach(b => b.onclick = () => open(cid, +b.dataset.cf, () => view(el)));
    el.querySelectorAll("[data-cm]").forEach(b => b.onclick = () => { st.coursMode = b.dataset.cm; APP().save(); view(el); });
    el.querySelectorAll("[data-cd]").forEach(b => b.onclick = () => defi(cid, +b.dataset.cd, () => view(el)));
    const eg = el.querySelector(".cr-proj .ep-go"); if (eg) eg.onclick = () => { APP().track("ep:prat:" + cid); open(cid, 0, () => view(el)); };
    const pr = el.querySelector("#crproj"); if (pr) pr.onclick = () => { const bx = el.querySelector("#crpout"); runProject(cid, bx).catch(e => { if (bx) bx.innerHTML = `<p class="note">Le moteur n'a pas pu démarrer (connexion ?) : ${esc(e.message || e)}</p>`; }); };
  }

  // ---------- Une fiche ----------
  function open(cid, i, back) {
    const V = D()[cid], f = V && V.fiches[i]; if (!f) return;
    const st = S(); st.coursSeen = st.coursSeen || {}; if (!st.coursSeen[f.id]) { st.coursSeen[f.id] = APP().today; APP().save(); }
    APP().track("cours:" + f.id);
    // v8.8 « Reprendre » : une fiche dont le défi reste à faire est une chose entamée (carte « ↩ Reprendre » de La page).
    if (f.defi && !done(f.defi.id)) { st.resume = { k: "fiche", id: f.id, t: f.t, at: Date.now() }; APP().saveLocal(); }
    const prev = V.fiches[i - 1], next = V.fiches[i + 1];
    APP().open(`<div class="cr-sheet">
      <div class="tagline"><span class="kanji">学</span>${esc(V.name)} · niveau ${f.lv}</div>
      <h3>${esc(f.t)}</h3>
      <p class="cr-idea">${esc(f.idea)}</p>
      ${f.pont ? `<p class="cr-pont"><b>Le pont</b> ${esc(f.pont)}</p>` : ""}
      ${f.ex.map((e, j) => `<div class="cr-ex" data-ex="${j}">
        <p class="cr-lab">Exemple ${j + 1}</p>
        <textarea class="cr-code" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" rows="${Math.min(14, e.c.split("\n").length + 1)}">${esc(e.c)}</textarea>
        <div class="cr-btns"><button class="btn cr-run">▶ Lancer</button><button class="btn ghost cr-reset" hidden>↺ Remettre l'exemple</button></div>
        <p class="cr-note">💡 ${esc(e.n)}</p>
        <div class="cr-res">${outHtml(e.out, false)}</div></div>`).join("")}
      <div class="cr-essai"><b>À toi</b><p>${esc(f.essai)}</p></div>
      ${f.defi ? `<button class="btn big cr-dbtn" id="crdefi">🛠 Le défi de ce cours${done(f.defi.id) ? " ✓" : ""}<small>Pièce ${f.lv}/${V.fiches.length} de ton projet « ${esc((V.projet || {}).name || "")} »</small></button>` : ""}
      <div class="cr-nav">${prev ? `<button class="btn ghost" id="crp">‹ ${esc(prev.t)}</button>` : "<span></span>"}${next ? `<button class="btn ghost" id="crn">${esc(next.t)} ›</button>` : ""}</div>
      ${window.ARENA && window.CURSUS && window.CURSUS[cid] ? `<button class="btn big" id="crtrain">⚔ S'entraîner sur ce niveau</button>` : ""}</div>`, "--accent");
    const b = document.querySelector("#sheet-body");
    b.querySelectorAll(".cr-ex").forEach(box => {
      const j = +box.dataset.ex, ta = box.querySelector("textarea"), res = box.querySelector(".cr-res"), rs = box.querySelector(".cr-reset"), run = box.querySelector(".cr-run");
      ta.oninput = () => { rs.hidden = ta.value === f.ex[j].c; };
      rs.onclick = () => { ta.value = f.ex[j].c; rs.hidden = true; res.innerHTML = outHtml(f.ex[j].out, false); };
      run.onclick = async () => {
        run.disabled = true; run.setAttribute("aria-busy", "true"); run.textContent = busy(V.lang); { const w = wait(V.lang); if (w) res.innerHTML = w; }
        let o; try { o = await RUN[V.lang](ta.value); } catch (e) { o = { err: "Le moteur n'a pas pu démarrer (connexion ?) : " + (e.message || e) }; }
        res.innerHTML = outHtml(o, true); run.disabled = false; run.removeAttribute("aria-busy"); run.textContent = "▶ Lancer";
        APP().track("cours:run"); res.classList.remove("flash"); void res.offsetWidth; res.classList.add("flash");
      };
    });
    const go = k => () => open(cid, k, back);
    if (prev) b.querySelector("#crp").onclick = go(i - 1);
    if (next) b.querySelector("#crn").onclick = go(i + 1);
    const db = b.querySelector("#crdefi"); if (db) db.onclick = () => defi(cid, i, back);
    const tr = b.querySelector("#crtrain"); if (tr) tr.onclick = () => { APP().close(); window.ARENA.openVoie(cid); };
    if (back) { const sh = document.querySelector("#sheet"); const obs = new MutationObserver(() => { if (sh.hidden) { obs.disconnect(); back(); } }); obs.observe(sh, { attributes: true, attributeFilter: ["hidden"] }); }
  }

  // ---------- 🛠 Pratique : un défi par cours, les pièces forment un projet ----------
  const P = () => { const st = S(); return st.prat = st.prat || {}; };
  const done = id => !!(P()[id] && P()[id].ok);
  // v8.9 « Progrès offert » : le projet démarre avec un vrai pas déjà fait, le cours 1 lu (1re case cochée, barre en 11 étapes).
  // Cours pas encore lu : la case reste vide et propose de le lire. Le compteur de pièces reste le vrai (n/10).
  function projSteps(cid) {
    const V = D()[cid]; if (!V) return null;
    const F = V.fiches.filter(f => f.defi), f1 = V.fiches[0], seen = S().coursSeen || {};
    return { gift: { t: "Cours 1 lu", ok: !!(f1 && seen[f1.id]), btn: "📖 Lire le cours 1 (5 min)" }, steps: F.map(f => done(f.defi.id)), n: F.filter(f => done(f.defi.id)).length, m: F.length };
  }
  function projBar(cid, V) {
    const P = projSteps(cid), AR = window.ARENA;
    if (!AR || !AR.ep) return `<div class="cr-bar"><i style="width:${P.n / P.m * 100}%"></i></div><p class="cr-n">${P.n}/${P.m} pièces écrites par toi</p>`;
    return AR.ep({ gift: P.gift, steps: P.steps, aria: "Progression du projet", sub: `${P.n}/${P.m} pièces écrites par toi` });
  }
  function practice(cid, V) {
    const F = V.fiches.filter(f => f.defi), n = F.filter(f => done(f.defi.id)).length, pj = V.projet || {};
    let prefix = 0; while (prefix < F.length && done(F[prefix].defi.id)) prefix++;
    return `<section class="t-card cr-proj"><span class="t-chip" style="color:var(--t-or)">Ton projet ${esc(V.name)}</span><h3>${esc(pj.name || "")}</h3><p class="fsub">${esc(pj.pitch || "")}</p>
      ${projBar(cid, V)}
      ${prefix ? `<button class="btn big" id="crproj">▶ Lancer ${n === F.length ? "mon projet complet" : `mes ${prefix} première${prefix > 1 ? "s" : ""} pièce${prefix > 1 ? "s" : ""}`}</button>` : `<p class="note">Fais le défi 1 pour poser la première pièce.</p>`}
      <div id="crpout"></div></section>
      <div class="cr-list">${F.map((f, i) => `<button class="cr-f ${done(f.defi.id) ? "seen" : ""}" data-cd="${V.fiches.indexOf(f)}"><i>${i + 1}</i><span><b>${esc(f.defi.t)}</b><small>après le cours « ${esc(f.t)} »</small></span><em>${done(f.defi.id) ? "✓" : "›"}</em></button>`).join("")}</div>
      <p class="note">Les pièces s'emboîtent : la 4 réutilise ce que tu as écrit à la 1, la 8 ta fonction de la 7. À 10/10, ton projet tourne en entier et je le mets sur ta vitrine si tu veux.</p>`;
  }
  const jsHarness = (d, code) => d.pre + "\n" + code + "\n;await (async () => { const __code = " + JSON.stringify(code) + "; for (const [n, e] of " + JSON.stringify(d.tests.map(t => [t.n, t.e])) + ") { let ok = false; try { ok = e.startsWith('__async:') ? await eval(e.slice(8)) : eval(e); } catch (x) {} console.log('§' + (ok ? '✓ ' : '✗ ') + n); } })();";
  const pyHarness = (d, code) => d.pre + "\n" + code + "\n__code = " + JSON.stringify(code) + "\nfor __n, __e in " + JSON.stringify(d.tests.map(t => [t.n, t.e])) + ":\n    try:\n        __ok = bool(eval(__e))\n    except Exception:\n        __ok = False\n    print('§' + ('✓ ' if __ok else '✗ ') + __n)\n";
  const rowsKey = o => (o.rows || []).map(r => JSON.stringify(r.map(x => x == null ? null : String(x)))).sort().join("|");
  async function check(V, d, code) {
    if (V.lang === "sql") {
      const o = await runSql(code); if (o.err) return { o, ok: false, list: [] };
      const ok = o.cols.length === d.want.cols.length && rowsKey(o) === rowsKey(d.want);
      return { o, ok, list: [[ok, ok ? "Même résultat que la réponse attendue" : `Pas encore le bon résultat (attendu : ${d.want.rows.length} ligne${d.want.rows.length > 1 ? "s" : ""}, ${d.want.cols.length} colonne${d.want.cols.length > 1 ? "s" : ""})`]] };
    }
    const r = await RUN[V.lang](V.lang === "js" ? jsHarness(d, code) : pyHarness(d, code));
    const all = (r.text || "") + (r.err ? "\n" + r.err : ""), L = all.split("\n"), marks = L.filter(l => l.startsWith("§"));
    const list = marks.map(l => [l.startsWith("§✓"), l.slice(3)]);
    const o = { text: L.filter(l => !l.startsWith("§")).join("\n"), err: r.err && !marks.length ? r.err : null };
    if (!marks.length && !o.err) o.err = "Le code ne s'exécute pas jusqu'au bout. Il reste un ___ ? Une parenthèse oubliée ?";
    return { o, ok: marks.length > 0 && list.every(x => x[0]), list };
  }
  function defi(cid, i, back) {
    const V = D()[cid], f = V.fiches[i], d = f.defi, st = P(), mine = st[d.id] || {};
    APP().track("prat:open:" + d.id);
    if (!mine.ok) { S().resume = { k: "defi", id: d.id, t: d.t, at: Date.now() }; APP().saveLocal(); }
    APP().open(`<div class="cr-sheet">
      <div class="tagline"><span class="kanji">工</span>Défi ${f.lv}/${V.fiches.length} · ${esc((V.projet || {}).name || "")}</div>
      <h3>${esc(d.t)}${mine.ok ? " ✓" : ""}</h3>
      <p class="cr-idea">${esc(d.consigne)}</p>
      <p class="cr-note">Remplace <code>___</code> par ton code, puis teste. ${V.lang === "sql" ? "Ta requête doit donner le même résultat que la réponse attendue." : "Les tests disent ce qui marche et ce qui manque."}</p>
      <textarea class="cr-code" id="dcode" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" rows="${Math.min(14, d.starter.split("\n").length + 1)}">${esc(mine.code || d.starter)}</textarea>
      <div class="cr-btns"><button class="btn cr-run" id="dtest">▶ Tester</button><button class="btn ghost" id="dreset">↺ Recommencer</button></div>
      <div id="dres"></div>
      ${d.indice ? `<details class="cr-hint"><summary>💡 Un indice</summary><p>${esc(d.indice)}</p></details>` : ""}
      <details class="cr-hint" id="dsol" ${(mine.fails || 0) >= 2 || mine.ok ? "" : "hidden"}><summary>Voir une solution</summary><pre class="cr-out">${esc(d.sol)}</pre></details>
      <div class="cr-nav"><button class="btn ghost" id="dcours">📖 Revoir le cours</button>${V.fiches[i + 1] && V.fiches[i + 1].defi ? `<button class="btn ghost" id="dnext">Défi suivant ›</button>` : ""}</div></div>`, "--accent");
    const b = document.querySelector("#sheet-body"), ta = b.querySelector("#dcode"), res = b.querySelector("#dres"), bt = b.querySelector("#dtest");
    ta.oninput = () => { st[d.id] = { ...(st[d.id] || {}), code: ta.value }; APP().saveLocal ? APP().saveLocal() : APP().save(); };
    b.querySelector("#dreset").onclick = () => { ta.value = d.starter; st[d.id] = { ...(st[d.id] || {}), code: d.starter }; res.innerHTML = ""; };
    bt.onclick = async () => {
      bt.disabled = true; bt.setAttribute("aria-busy", "true"); bt.textContent = busy(V.lang); { const w = wait(V.lang); if (w) res.innerHTML = w; }
      let r; try { r = await check(V, d, ta.value); } catch (e) { r = { o: { err: "Le moteur n'a pas pu démarrer (connexion ?) : " + (e.message || e) }, ok: false, list: [] }; }
      bt.disabled = false; bt.removeAttribute("aria-busy"); bt.textContent = "▶ Tester";
      const m = st[d.id] = { ...(st[d.id] || {}), code: ta.value };
      const first = r.ok && !m.ok;
      if (r.ok) m.ok = m.ok || APP().today; else m.fails = (m.fails || 0) + 1;
      if (first) { const rs = S().resume; if (rs && (rs.id === d.id || rs.id === f.id)) delete S().resume; }
      if (first) { const a = window.ARENA && window.ARENA._A ? window.ARENA._A() : null; if (a) a.ryo = (a.ryo || 0) + 20; APP().track("prat:ok:" + d.id); }
      APP().save();
      const nOk = V.fiches.filter(x => x.defi && done(x.defi.id)).length;
      res.innerHTML = `<ul class="cr-tests">${r.list.map(([ok, n]) => `<li class="${ok ? "ok" : "ko"}">${ok ? "✓" : "✗"} ${esc(n)}</li>`).join("")}</ul>${outHtml(r.o, true)}
        ${r.ok ? `<p class="cr-win">${first ? "Pièce posée ! +20 ryō. " : "Toujours bon. "}Ton projet « ${esc((V.projet || {}).name || "")} » : ${nOk}/${V.fiches.length} pièces.</p>` : (m.fails >= 2 ? `<p class="note">Deux essais : la solution est dépliable plus bas. Lis-la, puis réécris-la toi-même sans regarder.</p>` : "")}`;
      if (!r.ok && m.fails >= 2) b.querySelector("#dsol").hidden = false;
      if (r.ok && window.MOSHO && first) try { window.MOSHO.fx("win", "Pièce posée", d.t); } catch {}
    };
    b.querySelector("#dcours").onclick = () => open(cid, i, back);
    const nx = b.querySelector("#dnext"); if (nx) nx.onclick = () => defi(cid, i + 1, back);
    if (back) { const sh = document.querySelector("#sheet"); const obs = new MutationObserver(() => { if (sh.hidden) { obs.disconnect(); back(); } }); obs.observe(sh, { attributes: true, attributeFilter: ["hidden"] }); }
  }
  async function runProject(cid, box) {
    const V = D()[cid], F = V.fiches.filter(f => f.defi), st = P(); let k = 0; while (k < F.length && done(F[k].defi.id)) k++;
    if (!k || !box) return;
    box.innerHTML = wait(V.lang) || `<p class="note">⏳ Assemblage de tes pièces…</p>`;
    APP().track("prat:project:" + cid);
    if (V.lang === "sql") {
      const parts = [];
      for (const f of F.slice(0, k)) { const o = await runSql(st[f.defi.id].code); parts.push(`<p class="cr-lab">${esc(f.defi.t)}</p>${outHtml(o, true).replace(/<p class="cr-lab">[^<]*<\/p>/, "")}`); }
      box.innerHTML = `<p class="cr-win">Ton rapport de réconciliation, écrit par toi :</p>${parts.join("")}`; return;
    }
    const code = F.slice(0, k).map(f => st[f.defi.id].code).join("\n") + (k === F.length ? "\n" + (V.projet.demo || "") : "");
    const o = await RUN[V.lang](code);
    box.innerHTML = `${k === F.length ? `<p class="cr-win">Ton ${esc(V.projet.name)} tourne en entier, avec TON code.</p>` : `<p class="note">${k} pièce${k > 1 ? "s" : ""} assemblée${k > 1 ? "s" : ""}. Le rapport final apparaît à 10/10.</p>`}${outHtml(o, true)}
      <details class="cr-hint"><summary>Voir le code assemblé (${code.split("\n").length} lignes)</summary><pre class="cr-out">${esc(code)}</pre></details>`;
  }

  window.COURS = { view, open, defi, runProject, projSteps, check: (cid, i, code) => check(D()[cid], D()[cid].fiches[i].defi, code), run: (lang, code) => RUN[lang](code), ORDER };
})();
