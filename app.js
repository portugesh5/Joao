(() => {
  const C = window.CONTENT;
  const $ = s => document.querySelector(s);
  const view = $("#view");
  const KEY = "joao-app-v1";
  const store = (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } })();
  const saveLocal = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch {} };
  const save = () => { store._ts = Date.now(); saveLocal(); if (window.SYNC) window.SYNC.schedule(); };
  // Ce que tu utilises, pour que Claude améliore l'appli selon tes habitudes
  const track = key => {
    store.usage = store.usage || {};
    const d = store.usage[dayKey(new Date())] = store.usage[dayKey(new Date())] || {};
    d[key] = (d[key] || 0) + 1; save();
  };

  const now = new Date();
  const pad = n => String(n).padStart(2, "0");
  const dayKey = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const today = dayKey(now);
  const dayIndex = Math.floor(new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime() / 864e5 + 0.5);
  const pick = arr => arr[dayIndex % arr.length];


  // ---------- Série de jours (souple) ----------
  // Un jour compte dès qu'une action est faite (store.days, même format qu'avant) ; 1 joker de repos par semaine (lundi → dimanche).
  store.days = store.days || {};
  const markDone = id => {
    const d = store.days[today] = store.days[today] || [];
    if (!d.includes(id)) d.push(id);
    save(); renderStreak();
  };
  const active = d => (store.days[dayKey(d)] || []).length > 0;
  const wk = d => { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return dayKey(x); };
  function streakInfo() {
    let n = 0; const used = {}, d = new Date(now);
    if (!active(d)) d.setDate(d.getDate() - 1);
    for (let g = 0; g < 800; g++) {
      if (active(d)) n++;
      else {
        const p = new Date(d); p.setDate(p.getDate() - 1);
        if (used[wk(d)] || !active(p)) break;
        used[wk(d)] = dayKey(d);
      }
      d.setDate(d.getDate() - 1);
    }
    return { n, joker: used[wk(now)] || null };
  }
  function renderStreak() { const s = streakInfo(); $("#streak b").textContent = s.n; $("#streak small").textContent = s.joker ? "jours 🃏" : s.n > 1 ? "jours" : "jour"; $("#streak").title = s.joker ? `Joker de la semaine utilisé (${s.joker.split("-").reverse().slice(0, 2).join("/")}) · touche pour la surprise` : "Jours d'affilée · 1 joker de repos par semaine · touche pour la surprise"; }

  // ---------- Feuille (sheet) ----------
  const sheet = $("#sheet"), body = $("#sheet-body");
  function open(html, color) {
    body.style.setProperty("--c", `var(${color || "--work"})`);
    body.innerHTML = html; sheet.hidden = false; body.scrollTop = 0;
  }
  sheet.addEventListener("click", e => { if (e.target.closest("[data-close]")) { sheet.hidden = true; refresh(); } });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !sheet.hidden) { sheet.hidden = true; refresh(); } });
  const close = () => { sheet.hidden = true; };
  let current = "home";
  const refresh = force => { if ((force || sheet.hidden) && tabs[current]) { const y = window.scrollY; tabs[current](); window.scrollTo(0, y); } renderStreak(); };
  window.APP = { store, save, saveLocal, today, markDone, open, close, track, refresh, streak: streakInfo };
  const esc = s => String(s ?? "").replace(/[&<>"]/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]));
  const SE = () => window.SEANCE, DJ = () => window.DOJO;

  // ---------- Actu ----------
  // Bulle actu : 4 volets (local, ia, 3d, jp), « l'essentiel » en tête, pastilles non lues.
  const NEWS_C = { local: "--work", ia: "--ai", "3d": "--kiz", jp: "--jp" };
  const NEWS_K = { local: "地", ia: "知", "3d": "造", jp: "日" };
  function newsBox() {
    const N = store.status && store.status.news;
    const head = `<h2 class="section">L'actu du jour <span>報</span></h2>`;
    if (!N || !N.sections || !N.sections.length) return head + `<div class="news empty"><p class="fsub">Chaque matin, 4 volets choisis pour toi :</p>
      <div class="nvolets">${[["local", "Autour de toi"], ["ia", "IA & marché"], ["3d", "Impression 3D"], ["jp", "Japon"]].map(([id, l]) => `<span style="--c:var(${NEWS_C[id]})"><b>${NEWS_K[id]}</b>${l}</span>`).join("")}</div>
      <p class="fsub">Connecte la synchro (en bas de l'onglet Infos) pour les recevoir.</p></div>`;
    const rd = store.newsRead && store.newsRead.u === N.updated ? store.newsRead : (store.newsRead = { u: N.updated, ids: [] });
    const unread = sec => (sec.items || []).filter((_, i) => !rd.ids.includes(sec.id + i)).length;
    const cur = N.sections.find(x => x.id === store.newsTab) || N.sections[0];
    const col = x => `var(${NEWS_C[x.id] || "--accent"})`;
    const fresh = N.updated === today;
    const total = N.sections.reduce((n, x) => n + unread(x), 0);
    return head + `<div class="news" style="--c:${col(cur)}">
      <div class="nhead"><span class="npill ${fresh ? "live" : ""}">${fresh ? "Ce matin" : "Du " + esc((N.updated || "").split("-").reverse().slice(0, 2).join("/"))}</span>
        <span class="ncount">${total ? total + " à lire" : "Tout lu ✓"}</span></div>
      ${N.brief ? `<p class="nbrief"><b>L'essentiel</b>${esc(N.brief)}</p>` : ""}
      <div class="ntabs">${N.sections.map(x => { const u = unread(x); return `<button data-ntab="${esc(x.id)}" class="${x.id === cur.id ? "on" : ""}" style="--c:${col(x)}"><b>${esc(x.k || NEWS_K[x.id] || "")}</b>${esc(x.label)}${u ? `<i>${u}</i>` : ""}</button>`; }).join("")}</div>
      <div class="nlist">${(cur.items || []).map((i, n) => `<div class="nitem ${rd.ids.includes(cur.id + n) ? "read" : ""}" data-nid="${esc(cur.id + n)}">
        <p class="ndate">${i.tag ? `<span class="ntag">${esc(i.tag)}</span>` : ""}${esc(i.d ? i.d.split("-").reverse().slice(0, 2).join("/") : "")}</p>
        <h4>${esc(i.t)}</h4>
        <p class="nsum">${esc(i.s)}</p>
        <div class="ndet">${i.why ? `<p class="nwhy"><b>Pour toi</b>${esc(i.why)}</p>` : ""}${i.u ? `<a href="${esc(i.u)}" target="_blank" rel="noopener">${esc(i.src || "Source")} ↗</a>` : ""}</div>
        <span class="nchev">›</span>
      </div>`).join("")}</div>
      <p class="foot">Touche une actu pour le « pour toi » et la source</p></div>`;
  }

  function wireNews(root, rerender) {
    root.querySelectorAll("[data-ntab]").forEach(b => b.onclick = () => { store.newsTab = b.dataset.ntab; saveLocal(); track("news:" + b.dataset.ntab); rerender(); });
    root.querySelectorAll(".nitem").forEach(el => el.onclick = e => {
      if (e.target.closest("a")) return;
      el.classList.toggle("open");
      if (el.classList.contains("open")) {
        track("news:open");
        const rd = store.newsRead;
        if (rd && !rd.ids.includes(el.dataset.nid)) { rd.ids.push(el.dataset.nid); el.classList.add("read"); saveLocal(); }
      }
    });
  }
  // Actu allégée : l'essentiel + 3 titres, le reste en un geste.
  function newsLite() {
    const N = store.status && store.status.news;
    if (!N || !N.sections || !N.sections.length) return "";
    const tops = N.sections.slice(0, 3).map(x => ({ x, i: (x.items || [])[0] })).filter(o => o.i);
    return `<h2 class="section">L'actu en 1 minute <span>報</span></h2><div class="news lite">
      ${N.brief ? `<p class="nbrief"><b>L'essentiel${N.updated === today ? " · ce matin" : ""}</b>${esc(N.brief)}</p>` : ""}
      ${tops.map(o => `<p class="ntop" style="--c:var(${NEWS_C[o.x.id] || "--accent"})"><b>${esc(o.x.k || NEWS_K[o.x.id] || "")}</b>${esc(o.i.t)}</p>`).join("")}
      <button class="btn ghost" id="allnews">Toutes les actus et les sources · 報 Infos</button></div>`;
  }

  // ---------- 今 Aujourd'hui : un seul plan, déjà choisi ----------
  function home() {
    const sDone = store.surpriseDay === today, it = sDone && store.surpriseIdx != null ? (window.SURPRISES || [])[store.surpriseIdx] : null;
    view.innerHTML = `
      <div class="surpline" id="surp"><span class="kanji">${esc(it ? it.k : "驚")}</span><div style="flex:1"><p class="fsub">Surprise du jour</p><h4>${it ? esc(it.title) : "Ouvre ta surprise"}</h4></div><span class="chev">${sDone ? "Revoir ›" : "›"}</span></div>
      <h2 class="section">Séance du jour <span>修</span></h2>
      ${SE() ? SE().card() : ""}
      <h2 class="section">Langue du jour <span>言</span></h2>
      ${SE() ? SE().langDay() : ""}
      <h2 class="section">Cap <span>的</span></h2>
      ${SE() ? SE().capLine() : ""}
      ${newsLite()}`;
    view.querySelector("#surp").onclick = () => surprise(true);
    if (SE()) SE().wire(view);
    const an = view.querySelector("#allnews"); if (an) an.onclick = () => goTab("infos");
  }

  // ---------- 修 Training : progression, cap, voies, langues, aïkido, défis ----------
  function row(id, icon, c, title, sub) {
    return `<div class="row" style="--c:var(${c})" data-row="${id}"><span class="kanji">${icon}</span><div style="flex:1"><h4>${title}</h4><p>${sub}</p></div><span class="chev">›</span></div>`;
  }
  function langSub(lang) {
    const d = DJ(), n = d && d.nextLesson(lang);
    if (!n) return "Les 5 niveaux sont validés";
    return `Niveau ${n.g.n}/5 · ${esc(n.g.name)} · ${n.st.done}/${n.st.total} leçons · cartes de mots dans la même feuille`;
  }
  function training() {
    const d = DJ();
    view.innerHTML = `
      <h2 class="section">Ta progression <span>証</span></h2>
      ${SE() ? SE().progress() : ""}
      <h2 class="section">Cap <span>的</span></h2>
      ${SE() ? SE().capCard() : ""}
      <h2 class="section">Toutes les voies <span>道</span></h2>
      <p class="fsub" style="margin:0 4px 8px">Lire, compléter, écrire · un examen de passage par grade · en mode libre</p>
      ${d ? d.cursusCards() : ""}
      <h2 class="section">Langues <span>言葉</span></h2>
      ${row("nl", "蘭", "--nl", "Néerlandais", langSub("nl"))}
      ${row("jp", "日", "--jp", "Japonais", langSub("jp"))}
      <h2 class="section">Aïkido <span>合気道</span></h2>
      ${row("tech", "合", "--aiki", "Techniques", "3 niveaux, vidéos, suivi de maîtrise")}
      ${row("arms", "杖", "--aiki", "Armes (Saito)", "Suburi, kumitachi, kumijo, katas en vidéo")}
      <h2 class="section">Défis infinis <span>無限</span></h2>
      ${row("sql", "表", "--work", "Défi SQL", "Une requête à écrire, tirée au hasard sur les tables d'exemple")}
      ${row("py", "蛇", "--ai", "Lecture Python", "Qu'affiche ce code ? Réponses vérifiées contre Python")}`;
    if (SE()) SE().wire(view);
    if (d) d.wireCursus(view);
    view.querySelectorAll("[data-row]").forEach(el => el.onclick = () => openRow(el.dataset.row));
  }
  function openRow(id) {
    track("row:" + id);
    const d = DJ();
    if (id === "nl" || id === "jp") { track("lang:" + id); return d ? d.openVoie(id) : window.LANG && window.LANG.home(id); }
    if (id === "tech" || id === "arms") { track("aiki:" + id); sheet.hidden = true; window.AIKI.view(view, id === "tech" ? "taijutsu" : "armes"); return window.scrollTo(0, 0); }
    if (id === "sql") return d.sqlChallenge();
    if (id === "py") return d.pyChallenge();
  }

  // ---------- 報 Infos : actu, lectures, surprises passées, message de Claude, synchro ----------
  function infos() {
    const S = window.SURPRISES || [], past = (store.seen || []).slice().reverse().filter((i, n, arr) => S[i] && !S[i].tokens && arr.indexOf(i) === n);
    view.innerHTML = `
      ${newsBox()}
      <h2 class="section">Lectures <span>書庫</span></h2>
      <div class="lectures">${C.home.map(t => `<div class="row" style="--c:var(${t.color})" data-home="${t.id}"><span class="kanji">${t.icon}</span><div style="flex:1"><p class="fsub">${esc(t.label)}</p><h4>${esc(t.title)}</h4></div><span class="chev">›</span></div>`).join("")}</div>
      <h2 class="section">Surprises passées <span>思出</span></h2>
      ${past.length ? `<div class="past">${past.map(i => { const x = S[i]; return `<details class="pastitem"><summary><span class="kanji">${esc(x.k)}</span><span><small>${esc(TYPES[x.type] || "Surprise")}</small>${esc(x.title)}</span></summary>
        <p>${esc(x.text)}</p>${(x.more || []).map(m => `<p>${esc(m)}</p>`).join("")}${x.reveal ? `<p class="note">Réponse : ${esc(x.reveal)}</p>` : ""}${x.src ? `<p class="note">Source : <a href="${esc(x.src.u)}" target="_blank" rel="noopener">${esc(x.src.n)}</a></p>` : ""}</details>`; }).join("")}</div>` : `<p class="fsub">Tes surprises s'afficheront ici une fois vues.</p>`}
      <h2 class="section">Message de Claude <span>話</span></h2>
      <div id="claude"></div>
      <details class="extra syncbox"><summary>Synchro avec ton dépôt privé${window.SYNC ? (window.SYNC.connected() ? " · connectée" : " · à connecter") : ""}</summary><div id="sync"></div></details>`;
    wireNews(view, infos);
    view.querySelectorAll("[data-home]").forEach(el => el.onclick = () => {
      const t = C.home.find(x => x.id === el.dataset.home);
      track("tile:" + t.id);
      open(`<div class="tagline"><span class="kanji">${t.icon}</span>${t.label}</div><h3>${esc(t.title)}</h3>
        ${t.items.map(i => `<div class="item"><h4>${esc(i.h)}</h4><p>${esc(i.p)}</p>${i.more ? `<details class="more"><summary>Développe</summary><p>${esc(i.more)}</p></details>` : ""}</div>`).join("")}
        ${t.note ? `<p class="note">${esc(t.note)}</p>` : ""}`, t.color);
    });
    view.querySelectorAll(".pastitem").forEach(d => d.addEventListener("toggle", () => { if (d.open) track("surprise:past"); }));
    if (window.SYNC) { window.SYNC.message(view.querySelector("#claude")); window.SYNC.panel(view.querySelector("#sync")); }
  }

  // ---------- Navigation ----------
  const tabs = { home, training, infos };
  // Anciens noms d'onglets : des cartes ou des surprises y renvoient encore.
  const ALIAS = { play: "training", arena: "training", voyage: "training", me: "training", radar: "infos" };
  function goTab(name) {
    sheet.hidden = true;
    name = ALIAS[name] || (tabs[name] ? name : "home");
    document.querySelectorAll(".tabbar button").forEach(x => { x.classList.toggle("active", x.dataset.tab === name); x.setAttribute("aria-current", x.dataset.tab === name ? "page" : "false"); });
    current = name; track("tab:" + name);
    try { tabs[name](); }
    catch (e) { view.innerHTML = `<div class="result"><h3>Oups, un bug</h3><p>Ferme et rouvre l'appli. Si ça persiste, envoie ce message à Claude :</p><pre class="mono">${esc(name + " : " + (e && e.message))}</pre></div>`; }
    window.scrollTo(0, 0);
  }
  document.querySelectorAll(".tabbar button").forEach(b => b.onclick = () => goTab(b.dataset.tab));
  window.APP.goTab = goTab;

  // ---------- Surprise du jour ----------
  // Les anciennes surprises « cadeau » (jetons de combat) sont ignorées : il n'y a plus de monnaie.
  const TYPES = { ref: "Réf d'enfance", fact: "Le savais-tu ?", defi: "Mini-défi", bonus: "Cadeau" };
  function surprise(force) {
    const S = window.SURPRISES || [];
    if (!S.length) return;
    store.seen = store.seen || [];
    if (!force && store.surpriseDay === today) return;
    let item = store.surpriseDay === today && store.surpriseIdx != null ? S[store.surpriseIdx] : null;
    if (!item) {
      const ok = i => S[i] && !S[i].tokens;
      let idx = S.findIndex((x, i) => ok(i) && !store.seen.includes(i));
      // Toutes vues : on reprend la plus ancienne, et l'historique (store.seen) reste complet.
      if (idx < 0) { idx = store.seen.find(ok); store.seen = store.seen.filter(i => i !== idx); }
      if (idx == null || idx < 0) return;
      item = S[idx];
      store.seen.push(idx); store.surpriseIdx = idx;
    }
    store.surpriseDay = today; save(); track("surprise");
    open(`<div class="surprise">
        <div class="burst"><span>${esc(item.k)}</span></div>
        <p class="stype">${TYPES[item.type] || "Surprise"} · ${esc(today.split("-").reverse().join("/"))}</p>
        <h3>${esc(item.title)}</h3>
        <p>${esc(item.text)}</p>
        ${item.more ? `<button class="btn ghost" id="more">Développe ▾</button><div id="morebox" class="morebox" hidden>${item.more.map(m => `<p>${esc(m)}</p>`).join("")}${item.src ? `<p class="note">Source : <a href="${esc(item.src.u)}" target="_blank" rel="noopener">${esc(item.src.n)}</a></p>` : ""}</div>` : ""}
        ${item.reveal ? `<p id="rv" class="reveal">${esc(item.reveal)}</p><p class="note">Touche le flou pour voir la réponse.</p>` : ""}
      </div><p class="fsub" style="text-align:center;margin-top:10px">Elle reste dans 報 Infos › Surprises passées.</p><button class="btn ghost" data-close>À demain !</button>`, item.type === "ref" ? "--accent" : item.type === "defi" ? "--psy" : "--ai");
    const mb = body.querySelector("#more"); if (mb) mb.onclick = () => { body.querySelector("#morebox").hidden = false; mb.remove(); track("surprise:more"); };
    const rv = body.querySelector("#rv"); if (rv) rv.onclick = () => rv.classList.add("on");
    if (current === "home" && force !== true) refresh(true);
  }
  $("#streak").onclick = () => surprise(true);

  // Les autres modules (Dojo, Séance) se chargent après app.js : on attend qu'ils soient là.
  const start = () => { renderStreak(); goTab("home"); if (window.__bootDone) window.__bootDone(); setTimeout(() => { surprise(false); refresh(true); }, 600); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) navigator.serviceWorker.register("sw.js").catch(() => {});
})();
