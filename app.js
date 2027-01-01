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
    d[key] = (d[key] || 0) + 1;
    // v4 : l'appli apprend ton rythme (heures d'activité), pour Keiko et la revue du dimanche.
    store.hours = store.hours || {}; const hh = new Date().getHours(); store.hours[hh] = (store.hours[hh] || 0) + 1;
    save();
  };

  const now = new Date();
  const pad = n => String(n).padStart(2, "0");
  const dayKey = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const today = dayKey(now);
  const dayIndex = Math.floor(new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime() / 864e5 + 0.5);
  const pick = arr => arr[dayIndex % arr.length];

  $("#today").textContent = now.toLocaleDateString("fr-BE", { weekday: "long", day: "numeric", month: "long" });
  const h = now.getHours();
  $("#hello").textContent = h < 12 ? "おはよう · Bonjour" : h < 18 ? "こんにちは · Bon après-midi" : "こんばんは · Bonsoir";

  // ---------- Habitudes du jour + série ----------
  store.days = store.days || {};
  const habits = [
    { id: "code", label: "Code", icon: "技", c: "--work" },
    { id: "ai", label: "IA", icon: "知", c: "--ai" },
    { id: "jp", label: "Japonais", icon: "日", c: "--jp" },
    { id: "nl", label: "Néerl.", icon: "蘭", c: "--nl" }
  ];
  const doneToday = id => (store.days[today] || []).includes(id);
  const markDone = id => {
    const d = store.days[today] = store.days[today] || [];
    if (!d.includes(id)) d.push(id);
    save(); renderStreak();
  };
  // Série souple (refonte 2026-12-08) : 10 min suffisent, et 1 joker de repos par semaine (lundi → dimanche).
  // v11.0 « Joker de reprise » : un jour racheté en ryō (store.jokerBuy) compte pour la série, jamais pour le reste (pages, tome, usage).
  let simKeys = null;
  const active = d => { const k = dayKey(d); return (store.days[k] || []).length > 0 || !!(store.jokerBuy || {})[k] || !!(simKeys && simKeys.includes(k)); };
  const wk = d => { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return dayKey(x); };
  function streakInfo(sim) {
    simKeys = sim || null;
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
    simKeys = null;
    return { n, joker: used[wk(now)] || null };
  }
  const streakCount = () => streakInfo().n;
  function renderStreak() { const s = streakInfo(); $("#streak b").textContent = s.n; $("#streak small").textContent = s.joker ? "jours 🃏" : "jours"; $("#streak").title = s.joker ? `Joker de la semaine utilisé (${s.joker.split("-").reverse().slice(0, 2).join("/")})` : "Jours d'affilée · 1 joker de repos par semaine"; }

  // ---------- Sheet ----------
  const sheet = $("#sheet"), body = $("#sheet-body");
  function open(html, color) {
    body.style.setProperty("--c", `var(${color || "--work"})`);
    sheet.querySelectorAll(":scope > .pk-pop").forEach(n => n.remove()); // v9.1 : un pop-up de combat ne survit jamais à l'écran suivant
    window.APP.up = null; // écran « au-dessus » pour le bouton précédent (retour.js), posé par qui ouvre un sous-écran
    body.innerHTML = html; sheet.hidden = false;
  }
  sheet.addEventListener("click", e => { if (e.target.closest("[data-close]")) sheet.hidden = true; });
  const close = () => { sheet.hidden = true; sheet.querySelectorAll(":scope > .pk-pop").forEach(n => n.remove()); };
  let current = "home";
  const refresh = () => { if (sheet.hidden) { if (document.body.classList.contains("t-kiosk") && window.TOME) window.TOME.kiosque(); else if (document.body.classList.contains("k-tableau") && window.KEIKO) window.KEIKO.tableau(); else if (tabs[current]) tabs[current](); } renderStreak(); };
  window.APP = { store, save, saveLocal, today, markDone, open, close, track, refresh, streak: streakInfo };
  const esc = s => String(s).replace(/[&<>"]/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]));

  // ---------- Vues ----------
  // Bulle actu : 5 volets (local, ia, 3d, jp, manga), « l'essentiel » en tête, pastilles non lues.
  const NEWS_C = { local: "--work", ia: "--ai", "3d": "--kiz", jp: "--jp", manga: "--fun" };
  const NEWS_K = { local: "地", ia: "知", "3d": "造", jp: "日", manga: "漫" };
  function newsBox() {
    const N = store.status && store.status.news;
    const head = `<h2 class="section">L'actu du jour <span>報</span></h2>`;
    if (!N || !N.sections || !N.sections.length) return head + `<div class="news empty"><p class="fsub">Chaque matin, 5 volets choisis pour toi :</p>
      <div class="nvolets">${[["local", "Autour de toi"], ["ia", "IA & marché"], ["3d", "Impression 3D"], ["jp", "Japon"], ["manga", "Manga & anime"]].map(([id, l]) => `<span style="--c:var(${NEWS_C[id]})"><b>${NEWS_K[id]}</b>${l}</span>`).join("")}</div>
      <p class="fsub">Connecte la synchro dans le Radar pour les recevoir.</p></div>`;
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
        <div class="ndet">${i.why ? `<p class="nwhy"><b>Pour toi</b>${esc(i.why)}</p>` : ""}${/^https?:\/\//i.test(i.u || "") ? `<a href="${esc(i.u)}" target="_blank" rel="noopener">${esc(i.src || "Source")} ↗</a>` : ""}</div>
        <span class="nchev">›</span>
      </div>`).join("")}</div>
      <p class="foot">Touche une actu pour le « pour toi » et la source</p></div>`;
  }

  // ---------- 今日 Aujourd'hui (refonte 2026-12-08) : un seul fil, l'appli choisit, tu exécutes ----------
  function tileHtml(t, wide) {
    return `<div class="tile ${wide ? "wide" : ""}" style="--c:var(${t.color})" data-k="${t.icon}" data-home="${t.id}">
        <span class="kanji">${t.icon}</span><span class="label">${t.label}</span>
        <h3>${esc(t.title)}</h3><p>${esc(t.teaser)}</p><span class="sfx">${t.sfx || ""}</span></div>`;
  }
  function wireTiles(root) {
    root.querySelectorAll("[data-home]").forEach(el => el.onclick = () => {
      const t = C.home.find(x => x.id === el.dataset.home);
      track("tile:" + t.id);
      open(`<div class="tagline"><span class="kanji">${t.icon}</span>${t.label}</div><h3>${esc(t.title)}</h3>
        ${t.items.map(i => `<div class="item"><h4>${esc(i.h)}</h4><p>${esc(i.p)}</p>${i.more ? `<details class="more"><summary>Développe</summary><p>${esc(i.more)}</p></details>` : ""}</div>`).join("")}
        ${t.note ? `<p class="note">${esc(t.note)}</p>` : ""}`, t.color);
    });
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
      <button class="btn ghost" id="allnews">Toutes les actus et les sources</button></div>`;
  }
  function openNews() {
    track("news:all");
    open(newsBox(), "--accent");
    wireNews(body, openNews);
  }
  function planDone(id) {
    if (id === "surprise") return store.surpriseDay === today;
    if (id === "daily") return !!(store.daily && store.daily.d === today && store.daily.done);
    return false;
  }
  // v3 : noter une proposition reçue en 2 touches (avant : saisie libre, jamais utilisée).
  function offerQuick() {
    const K = [["Recruteur (LinkedIn, mail)", "recruteur"], ["Contact de mon réseau", "réseau"], ["Interne (autre équipe, promotion)", "interne"], ["Client ou partenaire", "client"]];
    open(`<div class="tagline"><span class="kanji">📩</span>Proposition reçue</div><h3>D'où vient-elle ?</h3>
      <div class="opts">${K.map(([l, k]) => `<button class="opt" data-ok="${k}">${esc(l)}</button>`).join("")}</div>
      <p class="note">Chaque proposition reçue sans chercher est un signal de ta valeur sur le marché : +300 de puissance.</p>`, "--accent");
    document.querySelectorAll("#sheet-body [data-ok]").forEach(b => b.onclick = () => {
      store.offers = store.offers || []; store.offers.push({ d: today, note: b.dataset.ok, src: b.dataset.ok }); save(); track("offer");
      close(); if (window.MOSHO) window.MOSHO.fx("win", "Signal +1", "Le marché vient vers toi"); home();
    });
  }
  function home() {
    const D = window.DAILY, fri = now.getDay() === 5;
    const b = boostOfDay();
    // v3 (validée par João le 2026-12-09) : ordre fixe Combat du jour, prochain pas, actu ; le reste replié.
    view.innerHTML = `
      <h2 class="section">Aujourd'hui <span>今日</span></h2>
      <div class="plan">
        <div class="pstep main ${planDone("daily") ? "ok" : ""}"><i>${planDone("daily") ? "✓" : "闘"}</i><div style="flex:1">${D ? D.card() : ""}</div></div>
        ${fri && store.cvweek !== weekId(now) ? `<div class="pstep hot" id="cvgo"><i>履</i><div><b>Vendredi : ton CV en 3 questions</b><p class="fsub">30 secondes, à choix</p></div><span class="chev">›</span></div>` : ""}
      </div>
      ${nextCard()}
      ${D && D.aikiNudge ? D.aikiNudge() : ""}
      ${newsLite()}
      <details class="extra"><summary>Plus pour aujourd'hui : surprise, bonus, arc, carrière</summary>
        <div class="plan">
          <div class="pstep ${planDone("surprise") ? "ok" : ""}" id="dayref"><i>${planDone("surprise") ? "✓" : "驚"}</i><div><b>Surprise du jour</b><p class="fsub">10 secondes</p></div><span class="chev">›</span></div>
          <div class="pstep"><i>贈</i><div style="flex:1">${D ? D.bonusHtml() : ""}</div></div>
        </div>
        ${b ? `<p class="fsub" style="margin:8px 4px">⚡ Mission bonus : ${esc(b.t)} · ${b.min} min${boostDone(b) ? " ✓" : ""}</p>${boostCard()}` : ""}
        ${D ? D.arcBanner() : ""}
        <div class="dayref" id="offquick"><span class="kanji" style="--c:var(--accent)">📩</span><div><p class="fsub">Carrière · 1 geste</p><h4>J'ai reçu une proposition sans chercher</h4></div><span class="chev">›</span></div>
      </details>
      <p class="foot">Le reste (voies, langues, aïkido, bibliothèque) est dans 道 Voyage. Mis à jour le ${C.updated}.</p>`;
    view.querySelector("#dayref").onclick = () => surprise(true);
    if (D) { D.wireCard(view, () => { renderStreak(); }); D.wireBonus(view); }
    view.querySelectorAll("[data-go]").forEach(el => el.onclick = () => goTab(el.dataset.go));
    const bref = view.querySelector("#boostref"); if (bref) bref.onclick = () => openBoost();
    const cg = view.querySelector("#cvgo"); if (cg) cg.onclick = () => openCvWeek();
    const oq = view.querySelector("#offquick"); if (oq) oq.onclick = () => offerQuick();
    if (D && D.wireAiki) D.wireAiki(view, home);
    const an = view.querySelector("#allnews"); if (an) an.onclick = openNews;
    view.querySelectorAll("[data-next]").forEach(el => el.onclick = () => { track("next:" + el.dataset.next); if (window.ARENA) window.ARENA.openVoie(el.dataset.next); });
  }

  // ---------- 道 Voyage : l'arc, les voies en mode libre, langues, aïkido, bibliothèque ----------
  function voyage() {
    const D = window.DAILY, [first, ...rest] = C.home, tr = C.training[now.getDay()];
    view.innerHTML = `
      <h2 class="section">La carte du voyage <span>地図</span></h2>
      ${D ? D.arcMap() : ""}
      <div id="dojo"></div>
      <h2 class="section">Langues <span>言葉</span></h2>
      ${row("nl", "蘭", "--nl", "Néerlandais", "La voie (lecture, grammaire, oral), tes cartes et le néerlandais de réunion")}
      ${row("jp", "日", "--jp", "Japonais", "La voie jusqu'au N4, tes cartes de révision")}
      <h2 class="section">Aïkido <span>合気道</span></h2>
      ${row("tech", "合", "--aiki", "Techniques", "3 niveaux, vidéos, suivi de maîtrise")}
      ${row("arms", "杖", "--aiki", "Armes (Saito)", "Suburi, kumitachi, kumijo, katas en vidéo")}
      <h2 class="section">Pokédex de compétences <span>図鑑</span></h2>
      ${D ? D.dex() : ""}
      <h2 class="section">Bibliothèque <span>書庫</span></h2>
      <details class="extra"><summary>Lectures du jour (6 thèmes)</summary><div class="grid">${tileHtml(first, true)}${rest.map((t, i) => tileHtml(t, rest.length % 2 && i === rest.length - 1)).join("")}</div></details>
      <details class="extra"><summary>Missions et cercles d'habitudes</summary>
        <div class="daily">${habits.map(x => `<div class="ring ${doneToday(x.id) ? "done" : ""}" style="--c:var(${x.c})" data-h="${x.id}"><div class="dot">${x.icon}</div><span>${x.label}</span></div>`).join("")}</div>
        ${(() => { try { const q = window.ARENA.questInfo(); return `<div class="quest ${q.done ? "done" : ""}" id="pquest" style="margin-top:12px"><span class="kanji" style="--c:var(--accent)">${q.done ? "済" : "任"}</span><div style="flex:1"><p class="fsub">Quête du jour · XP ×2</p><h4>${esc(q.label)}</h4></div><span class="chev">›</span></div>`; } catch { return ""; } })()}
      </details>
      <details class="extra"><summary>Training IA du jour (Claude Academy)</summary>${row("ai", "知", "--ai", "Training IA du jour", tr ? tr.t : "Repos le week-end")}</details>`;
    if (window.ARENA) window.ARENA.view(view.querySelector("#dojo"), "dojo");
    if (window.DAILY && window.DAILY.wireGoals) window.DAILY.wireGoals(view);
    wireTiles(view);
    view.querySelectorAll("[data-h]").forEach(el => el.onclick = () => openHabit(el.dataset.h));
    view.querySelectorAll("[data-row]").forEach(el => el.onclick = () => openHabit(el.dataset.row));
    const pq = view.querySelector("#pquest"); if (pq) pq.onclick = () => { window.scrollTo(0, view.querySelector("#dojo").offsetTop - 60); };
  }

  // ---------- 己 Moi : héros et Mosho, portrait, carrière ----------
  function me() {
    const sub = store.meTab || "hero";
    view.innerHTML = `<div class="segs">${[["hero", "戦 Héros"], ["portrait", "己 Portrait"], ["career", "履 Carrière"]].map(([id, l]) => `<button data-seg="${id}" class="${id === sub ? "on" : ""}">${l}</button>`).join("")}</div><div id="mesub"></div>`;
    view.querySelectorAll("[data-seg]").forEach(b => b.onclick = () => { store.meTab = b.dataset.seg; saveLocal(); track("me:" + b.dataset.seg); me(); });
    const box = view.querySelector("#mesub");
    if (sub === "portrait") return window.PORTRAIT.view(box);
    if (sub === "career") return radar(box);
    box.innerHTML = `<h2 class="section">Niveau de puissance <span>戦闘力</span></h2>${window.DAILY ? window.DAILY.powerCard() : ""}
      <h2 class="section">Rival de la semaine <span>好敵手</span></h2>${window.DAILY ? window.DAILY.rival() : ""}<div id="fighter"></div>`;
    if (window.ARENA) window.ARENA.view(box.querySelector("#fighter"), "fighter");
  }

  function play() {
    const wd = now.getDay();
    const tr = C.training[wd];
    view.innerHTML = `
      <h2 class="section">Missions du jour <span>任務</span></h2>
      <div class="daily">${habits.map(x => `
        <div class="ring ${doneToday(x.id) ? "done" : ""}" style="--c:var(${x.c})" data-h="${x.id}">
          <div class="dot">${x.icon}</div><span>${x.label}</span></div>`).join("")}
      </div>

      ${(() => { try { const q = window.ARENA.questInfo(); return `<div class="quest ${q.done ? "done" : ""}" id="pquest" style="margin-top:12px"><span class="kanji" style="--c:var(--accent)">${q.done ? "済" : "任"}</span>
        <div style="flex:1"><p class="fsub">Quête du jour · XP ×2</p><h4>${esc(q.label)}</h4></div><span class="chev">›</span></div>`; } catch { return ""; } })()}
      <h2 class="section">Entraînement <span>修行</span></h2>
      ${row("ai", "知", "--ai", "Training IA du jour", tr ? tr.t : "Repos le week-end")}
      ${row("jp", "日", "--jp", "Japonais", "Sessions de 5 cartes, autant que tu veux")}
      ${row("nl", "蘭", "--nl", "Néerlandais", "Doucement, sans pression, à ton rythme")}
      ${row("code", "技", "--work", "Dojo du code", "SQL, Python, JavaScript, IA · fais progresser ton combattant")}

      <h2 class="section">Aïkido <span>合気道</span></h2>
      ${row("tech", "合", "--aiki", "Techniques", "3 niveaux, vidéos, suivi de maîtrise")}
      ${row("arms", "杖", "--aiki", "Armes (Saito)", "Suburi, kumitachi, kumijo, katas en vidéo")}`;

    view.querySelectorAll("[data-h]").forEach(el => el.onclick = () => openHabit(el.dataset.h));
    const pq = view.querySelector("#pquest"); if (pq) pq.onclick = () => goTab("voyage");
    view.querySelectorAll("[data-row]").forEach(el => el.onclick = () => openHabit(el.dataset.row));
  }
  function row(id, icon, c, title, sub, soon) {
    return `<div class="row" style="--c:var(${c})" data-row="${id}">
      <span class="kanji">${icon}</span>
      <div><h4>${title}</h4><p>${sub}</p></div>
      ${soon ? `<span class="soon">bientôt</span>` : `<span class="chev">›</span>`}</div>`;
  }

  function doneBtn(id, color) {
    return doneToday(id)
      ? `<p class="note">済 Fait aujourd'hui. Ton ki monte.</p>`
      : `<button class="btn" style="background:var(${color})" data-done="${id}">C'est fait</button>`;
  }
  function wireDone() {
    body.querySelectorAll("[data-done]").forEach(b => b.onclick = () => {
      markDone(b.dataset.done); sheet.hidden = true; play();
    });
  }

  function openHabit(id) {
    track("habit:" + id);
    if (id === "ai") {
      const tr = C.training[now.getDay()];
      if (!tr) return open(`<div class="tagline"><span class="kanji">知</span>Training IA</div><h3>Week-end : repos</h3><p>Reviens lundi pour la suite.</p>`, "--ai");
      open(`<div class="tagline"><span class="kanji">知</span>Training IA du jour</div><h3>${esc(tr.t)}</h3><p>${esc(tr.d)}</p>
        <p style="margin-top:10px">Fais une leçon (5 à 10 min), puis reviens cocher.</p>
        <a class="btn" style="background:var(--ai);text-decoration:none" href="${tr.url}" target="_blank" rel="noopener">Ouvrir la leçon</a>
        <div>${doneBtn("ai", "--ai")}</div>`, "--ai");
      return wireDone();
    }
    if ((id === "jp" || id === "nl") && window.ARENA && window.CURSUS && window.CURSUS[id]) return window.ARENA.openVoie(id);
    if ((id === "jp" || id === "nl") && window.LANG) return window.LANG.home(id);
    if (id === "jp" || id === "nl") {
      const w = pick(C[id]);
      open(`<div class="tagline"><span class="kanji">${id === "jp" ? "日" : "蘭"}</span>${id === "jp" ? "Japonais" : "Néerlandais"} du jour</div>
        <p class="word">${esc(w.w)}</p>
        ${w.r ? `<p style="font-size:17px">${esc(w.r)}</p>` : ""}
        <p id="reveal" style="margin-top:12px;filter:blur(6px);cursor:pointer" title="Touche pour voir">${esc(w.f)}</p>
        <p class="note">Devine d'abord, puis touche pour révéler. Dis-le à voix haute.</p>
        ${doneBtn(id, id === "jp" ? "--jp" : "--nl")}`, id === "jp" ? "--jp" : "--nl");
      body.querySelector("#reveal").onclick = e => e.target.style.filter = "none";
      return wireDone();
    }
    if (id === "code") return goTab("voyage");
    if (id === "tech" || id === "arms") { sheet.hidden = true; window.AIKI.view(view, id === "tech" ? "taijutsu" : "armes"); return window.scrollTo(0, 0); }
    const soon = { tech: ["合 Techniques", "--aiki", "Le catalogue arrive à l'étape 4, avec vidéos et 3 niveaux. Envoie-moi le programme de grades de ton dojo pour qu'il colle à ta réalité."],
      arms: ["杖 Armes", "--aiki", "Suburi, kumitachi, kumijo et katas de Saito, avec vidéos : étape 4."] }[id];
    if (soon) open(`<div class="tagline">${soon[0]}</div><h3>Bientôt…</h3><p>${soon[2]}</p>`, soon[1]);
  }

  // Semaine ISO (lundi) pour la carte CV hebdomadaire
  const weekId = d => { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return dayKey(x); };
  // CV en 3 questions à choix (refonte 2026-12-08) : 30 secondes le vendredi, je réécris le CV avec.
  const CVQ = [
    { id: "m", q: "Cette semaine, tu as surtout travaillé sur…", multi: true, o: ["Mapping et règles de transformation", "Réconciliation source / cible", "Contrôles de qualité des données", "Chargement à blanc ou bascule", "Spécifications et ateliers métier", "Reporting et tableaux de bord", "Automatisation avec l'IA", "Encadrement ou formation d'une équipe"] },
    { id: "r", q: "Un résultat chiffré ?", multi: false, o: ["Oui, je le note ci-dessous", "Pas cette semaine"], free: "Ex. 1,2 M de lignes réconciliées, 0 écart au go-live" },
    { id: "a", q: "Appris ou utilisé de nouveau ?", multi: true, o: ["SQL avancé", "Python / pandas", "Databricks ou Spark", "Un outil d'IA", "Réglementation (RGPD, NIS2, AI Act)", "Rien de neuf"], free: "Un détail ? (facultatif)" }
  ];
  function cvWeekCard() {
    if (store.cvweek === weekId(now)) return `<div class="cvweek ok"><b>済 Bilan CV de la semaine fait.</b> Prochain bilan vendredi.</div>`;
    const fri = now.getDay() === 5;
    return `<div class="cvweek ${fri ? "hot" : ""}">
      <p class="lutitle">${fri ? "C'est vendredi : ton CV en 3 questions" : "Ton CV en 3 questions (30 s)"}</p>
      <p class="fsub">Touche ce qui est vrai. Je transforme tes réponses en lignes de CV, en anglais.</p>
      ${CVQ.map(x => `<p class="cvq">${esc(x.q)}</p><div class="chips" data-cvq="${x.id}" data-multi="${x.multi ? 1 : ""}">${x.o.map(o => `<button class="chip" data-v="${esc(o)}">${esc(o)}</button>`).join("")}</div>${x.free ? `<input class="nameinput" id="cvf-${x.id}" placeholder="${esc(x.free)}">` : ""}`).join("")}
      <button class="btn" id="cvwsave" style="background:var(--fin)">Enregistrer le bilan</button>
      <button class="btn ghost" id="cvwork" onclick="APP.ui.openWorkReview()">✍️ Plutôt raconter ta semaine en 3 phrases</button></div>`;
  }
  function wireCv(root, after) {
    root.querySelectorAll("[data-cvq] .chip").forEach(c => c.onclick = () => {
      const box = c.parentElement; if (!box.dataset.multi) box.querySelectorAll(".chip").forEach(x => x !== c && x.classList.remove("on"));
      c.classList.toggle("on");
    });
    const cvw = root.querySelector("#cvwsave"); if (!cvw) return;
    cvw.onclick = () => {
      const lab = { m: "Mission", r: "Résultat", a: "Appris" }; let n = 0;
      CVQ.forEach(x => {
        const picks = [...root.querySelectorAll(`[data-cvq="${x.id}"] .chip.on`)].map(c => c.dataset.v).filter(v => !/^(Pas cette semaine|Rien de neuf|Oui, je le note ci-dessous)$/.test(v));
        const f = root.querySelector("#cvf-" + x.id), fv = f ? f.value.trim() : "";
        const txt = [picks.join(", "), fv].filter(Boolean).join(" · ");
        if (txt) { store.notes.push({ d: today, t: `${lab[x.id]} : ${txt}` }); n++; }
      });
      if (!n) { cvw.textContent = "Touche au moins une réponse"; return; }
      store.cvweek = weekId(new Date()); save(); track("cvweek");
      try { window.MOSHO && window.MOSHO.fx("equip", "Bilan CV enregistré", `+${n * 60} de puissance`); } catch {}
      if (after) after();
    };
  }
  // v6.2 (demandé par João le 2026-12-10) : « demande-moi ce que j'ai fait cette semaine au taf ». 3 questions ouvertes,
  // réponses dans notes (Claude les reformule en lignes de CV en anglais dans cv.md). Compte comme bilan CV de la semaine.
  const WORKQ = [
    { id: "w", lab: "Bilan taf", q: "Qu'est-ce que tu as fait cette semaine au taf ?", ph: "Ex. : j'ai cadré le mapping des contrats avec le métier, corrigé 3 règles de rejet…", req: 1 },
    { id: "r", lab: "Résultat", q: "Un résultat, un chiffre, un problème réglé ?", ph: "Ex. : 2 000 lignes rejetées en moins, une réunion débloquée, un délai tenu… (facultatif)" },
    { id: "o", lab: "Outils", q: "Avec quoi ?", chips: ["SQL", "Qlik", "Python", "Excel", "IA / Claude", "Mapping", "Qualité des données", "Réunions métier", "Pilotage / planning", "Tests / recette"] }
  ];
  function openWorkReview() {
    store.notes = store.notes || [];
    const done = store.cvweek === weekId(now);
    open(`<p class="stype">履 Bilan de ta semaine au taf</p><h3>Raconte, je m'occupe du CV</h3>
      <p class="fsub">Écris comme tu parles (ou dicte avec le micro du clavier). Je reformule en lignes de CV en anglais, chiffrées.${done ? " Ton bilan de la semaine est déjà fait : tu peux en ajouter." : ""}</p>
      ${WORKQ.map(x => `<p class="cvq">${esc(x.q)}</p>${x.chips ? `<div class="chips" data-wq="${x.id}">${x.chips.map(c => `<button class="chip" data-v="${esc(c)}">${esc(c)}</button>`).join("")}</div><input class="nameinput" id="wq-${x.id}-f" placeholder="Autre…">` : `<textarea class="nameinput" id="wq-${x.id}" rows="3" placeholder="${esc(x.ph)}"></textarea>`}`).join("")}
      <button class="btn" id="wqsave" style="background:var(--fin)">Enregistrer</button><div id="wqmsg"></div>`, "--fin");
    body.querySelectorAll("[data-wq] .chip").forEach(c => c.onclick = () => c.classList.toggle("on"));
    body.querySelector("#wqsave").onclick = () => {
      const w = body.querySelector("#wq-w").value.trim();
      if (w.length < 8) { body.querySelector("#wqmsg").innerHTML = `<p class="note">Une phrase suffit, mais il me faut au moins ce que tu as fait.</p>`; return; }
      const r = body.querySelector("#wq-r").value.trim();
      const o = [...body.querySelectorAll("[data-wq] .chip.on")].map(c => c.dataset.v).concat(body.querySelector("#wq-o-f").value.trim() || []).filter(Boolean).join(", ");
      store.notes.push({ d: today, t: `Bilan taf : ${w}` });
      if (r) store.notes.push({ d: today, t: `Résultat : ${r}` });
      if (o) store.notes.push({ d: today, t: `Outils : ${o}` });
      store.cvweek = weekId(new Date()); save(); track("cvweek"); track("workreview");
      try { window.MOSHO && window.MOSHO.fx("equip", "Bilan enregistré", "Une preuve de plus contre le boss"); } catch {}
      open(`<div class="result win"><h3>Bilan enregistré ✓</h3><p>Je le transforme en ligne de CV en anglais au prochain passage. Tu le retrouves dans Moi › Carrière.</p></div><button class="btn ghost" data-close>Fermer</button>`, "--fin");
      refresh();
    };
  }
  function openCvWeek() {
    store.notes = store.notes || [];
    open(cvWeekCard(), "--fin"); wireCv(body, () => { close(); refresh(); });
  }
  function interviewBox() {
    const iv = store.interview || {}, n = Object.keys(iv).length, fb = store.status && store.status.interviewFeedback;
    return `<h2 class="section">Entretien en anglais <span>英</span></h2>
      <div class="cvweek"><p class="fsub">Une question par jour (bonus du plan), réponse dictée. Je te fais un retour le dimanche.</p>
      <p><b>${n}</b> réponse${n > 1 ? "s" : ""} enregistrée${n > 1 ? "s" : ""}${iv[today] ? " · celle du jour est faite ✓" : ""}</p>
      ${fb ? `<div class="result"><h3>Retour de Claude · ${esc((fb.d || "").split("-").reverse().join("/"))}</h3><p>${esc(fb.t)}</p></div>` : ""}
      <button class="btn" id="ivgo" style="background:var(--ai)">Question du jour</button></div>`;
  }

  function marketBox() {
    const m = store.status && store.status.market;
    if (!m || !m.items || !m.items.length) return `<div class="cvweek"><p class="fsub">Chaque dimanche, je relève les compétences les plus demandées pour un profil Data Migration / Data Quality Lead avec une couche IA, et je les compare aux tiennes. Premier relevé dimanche soir.</p></div>`;
    return `<div class="cvweek"><p class="fsub">Relevé du ${esc(m.updated || "")}${m.source ? " · " + esc(m.source) : ""}</p>
      ${m.items.map(x => `<div class="mkt"><span class="${x.have ? "ok" : "gap"}">${x.have ? "✓" : "↗"}</span><div><b>${esc(x.skill)}</b><p class="fsub">${esc(x.why || "")}</p></div></div>`).join("")}
      <p class="note">↗ = à renforcer : je transforme ces manques en leçons au Dojo.</p></div>`;
  }
  function offersBox() {
    store.offers = store.offers || [];
    const ym = today.slice(0, 7), month = store.offers.filter(o => o.d.startsWith(ym)).length;
    const months = []; for (let k = 5; k >= 0; k--) { const d = new Date(now.getFullYear(), now.getMonth() - k, 1); const key = `${d.getFullYear()}-${pad(d.getMonth() + 1)}`; months.push([d.toLocaleDateString("fr-BE", { month: "short" }), store.offers.filter(o => o.d.startsWith(key)).length]); }
    const max = Math.max(1, ...months.map(x => x[1]));
    return `<div class="cvweek">
      <p class="fsub">Ton signal : recevoir des propositions sans les chercher, assez pour pouvoir en refuser.</p>
      <div class="offk"><div><b>${month}</b><span>ce mois</span></div><div><b>${store.offers.length}</b><span>au total</span></div></div>
      <div class="offbars">${months.map(([n, v]) => `<div><i style="height:${v / max * 100}%"></i><span>${n}</span></div>`).join("")}</div>
      <input id="offnote" class="nameinput" placeholder="Qui, quel poste ? (facultatif)">
      <button class="btn" id="offadd" style="background:var(--accent)">+1 proposition reçue</button>
      ${store.offers.slice(-3).reverse().map(o => `<p class="fsub" style="margin-top:6px">${o.d.split("-").reverse().join("/")} · ${esc(o.note || "Proposition")}</p>`).join("")}
    </div>`;
  }

  function radar(root) {
    root = root || view;
    store.notes = store.notes || [];
    root.innerHTML = `
      <h2 class="section">Claude & toi <span>話</span></h2>
      <div id="claude"></div>
      ${cvWeekCard()}
      ${interviewBox()}
      <h2 class="section">Pour mon CV <span>履歴書</span></h2>
      <div class="row" style="--c:var(--fin);cursor:default;flex-direction:column;align-items:stretch">
        <textarea id="note" rows="3" placeholder="Une mission, une formation, un résultat, une proposition reçue…"></textarea>
        <button class="btn" id="add" style="background:var(--fin);margin-top:10px">Ajouter</button>
        <p class="note">${window.SYNC && window.SYNC.connected() ? "Envoyé à Claude (dépôt privé). Je mets ton CV à jour avec." : "Pour l'instant sur cet appareil seulement : connecte l'appli à Claude ci-dessus."}</p>
      </div>
      ${store.notes.slice().reverse().map((n, i) => `
        <div class="row" style="--c:var(--fin);cursor:default">
          <div><p style="color:var(--mute);font-size:12px">${n.d}</p><h4 style="font-weight:500">${esc(n.t)}</h4></div>
          <span class="chev" data-del="${store.notes.length - 1 - i}" style="cursor:pointer">✕</span></div>`).join("")}
      ${store.notes.length ? `<button class="btn ghost" id="copy">Tout copier pour Claude</button>` : ""}

      <h2 class="section">Mon marché <span>市場</span></h2>
      ${marketBox()}
      <h2 class="section">Signal de sécurité <span>安心</span></h2>
      ${offersBox()}
      <a class="row" href="vitrine.html" target="_blank" rel="noopener" style="--c:var(--accent);text-decoration:none;color:inherit"><span class="kanji">展</span><div style="flex:1"><h4>Ma vitrine</h4><p>Ce que tu as construit avec l'IA, à partager sur LinkedIn</p></div><span class="chev">›</span></a>
      <h2 class="section">Conseils <span>助言</span></h2>
      ${C.radar.map(r => `<div class="row" style="--c:var(--fin);cursor:default"><span class="kanji">星</span><div><h4>${esc(r.h)}</h4><p>${esc(r.p)}</p></div></div>`).join("")}`;

    if (window.SYNC) window.SYNC.panel($("#claude"));
    const ivg = root.querySelector("#ivgo"); if (ivg) ivg.onclick = () => window.DAILY && window.DAILY.interview();
    const oa = $("#offadd"); if (oa) oa.onclick = () => { store.offers.push({ d: today, note: $("#offnote").value.trim() }); save(); track("offer"); me(); if (window.MOSHO) window.MOSHO.fx("win", "Signal +1", "Le marché vient vers toi"); };
    wireCv(root, me);
    $("#add").onclick = () => {
      const t = $("#note").value.trim(); if (!t) return;
      store.notes.push({ d: today, t }); save(); me();
    };
    root.querySelectorAll("[data-del]").forEach(el => el.onclick = () => { store.notes.splice(+el.dataset.del, 1); save(); me(); });
    const cp = $("#copy");
    if (cp) cp.onclick = async () => {
      const txt = "Mise à jour CV :\n" + store.notes.map(n => `- ${n.d} : ${n.t}`).join("\n");
      try { await navigator.clipboard.writeText(txt); cp.textContent = "Copié ✓"; } catch { cp.textContent = "Copie impossible"; }
    };
  }

  // ---------- Navigation ----------
  // v4 Keiko : 稽古 accueil, 帳 carnet, 道場 dojos, 己 moi. L'ancien accueil et Voyage restent dans le code (repli si keiko.js manque).
  const K = () => window.KEIKO;
  const tabs = { home: () => K() ? K().home() : home(), carnet: () => K() ? K().carnet() : home(), dojos: () => K() ? K().dojos() : voyage(), voyage, me,
    // v5 « Le Tome » (tome.js) : 4 vues, la version classique reste accessible (store.classic).
    page: () => TM().show("page"), combat: () => TM().show("combat"), tome: () => TM().show("tome"), moi: () => TM().show("moi"), cours: () => tomeOn() ? TM().show("cours") : (window.COURS && window.COURS.view(document.querySelector("#view") || document.body)) };
  const TM = () => window.TOME, tomeOn = () => !!(window.TOME && window.TOME.on());
  const TOME_MAP = { home: "page", dojos: "combat", voyage: "combat", play: "combat", arena: "combat", me: "moi", radar: "moi" };
  // v6 (demandé par João) : les tables lues par une question sont affichées avant la requête, pour ne jamais répondre à l'aveugle.
  // v6.3 (2026-12-10, João : « je n'ai même pas de vision sur les champs ») : quand le code commence par CREATE TABLE / INSERT,
  // on montre les données en VRAIS tableaux et on ne garde en code que la requête. Contrôlé contre sqlite par tools/check_qcode.py.
  const sqlStmts = code => { const out = []; let cur = "", q = false; for (const ch of code) { if (ch === "'") q = !q; if (ch === ";" && !q) { out.push(cur.trim()); cur = ""; } else cur += ch; } if (cur.trim()) out.push(cur.trim()); return out.filter(Boolean); };
  const sqlVals = s => { const rows = []; let i = 0; while ((i = s.indexOf("(", i)) >= 0) { const row = []; let v = "", q = false, j = i + 1, str = false; for (; j < s.length; j++) { const ch = s[j]; if (q) { if (ch === "'" && s[j + 1] === "'") { v += "'"; j++; } else if (ch === "'") q = false; else v += ch; continue; } if (ch === "'") { q = true; str = true; continue; } if (ch === "," || ch === ")") { const t = str ? v : v.trim(); row.push(!str && /^null$/i.test(t) ? "NULL" : t); v = ""; str = false; if (ch === ")") break; continue; } v += ch; } rows.push(row); i = j + 1; } return rows; };
  window.QSPLIT = code => {
    if (!code || !/^\s*CREATE TABLE/i.test(code)) return null;
    const st = sqlStmts(code), T = {}, order = []; let k = 0;
    for (; k < st.length; k++) {
      let m = st[k].match(/^CREATE TABLE\s+(\w+)\s*\(([\s\S]*)\)$/i);
      if (m) { T[m[1]] = { n: m[1], cols: m[2].split(",").map(c => c.trim().split(/\s+/)[0]), rows: [] }; order.push(m[1]); continue; }
      m = st[k].match(/^INSERT INTO\s+(\w+)\s*(?:\(([^)]*)\))?\s*VALUES\s*([\s\S]*)$/i);
      if (m && T[m[1]]) { const t = T[m[1]], cols = m[2] ? m[2].split(",").map(c => c.trim()) : t.cols; sqlVals(m[3]).forEach(r => t.rows.push(t.cols.map(c => { const i = cols.indexOf(c); return i < 0 ? "NULL" : r[i]; }))); continue; }
      break;
    }
    if (!order.length || k >= st.length) return null;
    return { tables: order.map(n => T[n]), code: st.slice(k).join(";\n") + ";" };
  };
  window.QCODE = l => {
    if (!l) return "";
    const sp = !l.tables && window.QSPLIT(l.code);
    if (sp) return window.QTABLES({ tables: sp.tables }) + `<p class="fsub">La requête :</p><pre class="codeblk">${esc(sp.code)}</pre>`;
    return window.QTABLES(l) + (l.code ? `<pre class="codeblk">${esc(l.code)}</pre>` : "");
  };
  window.QTABLES = l => !l || !l.tables || !l.tables.length ? "" : `<div class="qtabs"><p class="fsub">Les données${l.tables.length > 1 ? " (" + l.tables.length + " tables)" : ""} :</p>${l.tables.map(t => `<div class="qtab"><b>${esc(t.n)}</b><div class="qscroll"><table><tr>${t.cols.map(c => `<th>${esc(c)}</th>`).join("")}</tr>${t.rows.map(r => `<tr>${r.map(v => `<td class="${v === "NULL" ? "nul" : ""}">${esc(String(v))}</td>`).join("")}</tr>`).join("")}</table></div></div>`).join("")}</div>`;
  window.APP.ui = { radar, nextCard, newsLite, openNews, boostOfDay, boostCard, openBoost, offerQuick, openCvWeek, openWorkReview, surprise, row, openHabit, tileHtml, wireTiles, weekId, habits, doneToday, C };
  // Anciens noms d'onglets (avant la refonte) : ils mènent au bon endroit.
  const ALIAS = { play: ["dojos"], voyage: ["dojos"], arena: ["me", "hero"], radar: ["me", "career"] };
  function goTab(name) {
    sheet.hidden = true;
    if (window.KEIKO && document.body.classList.contains("k-tableau")) window.KEIKO.exitTableau();
    if (tomeOn()) { if (name === "radar") store.tomeMe = "career"; if (TOME_MAP[name]) name = TOME_MAP[name]; }
    else if (["page", "combat", "tome", "moi"].includes(name)) name = { page: "home", combat: "dojos", tome: "home", moi: "me" }[name];
    if (ALIAS[name]) { const [t, sub] = ALIAS[name]; if (sub) store.meTab = sub; name = t; }
    document.querySelectorAll(".tabbar button").forEach(x => x.classList.toggle("active", x.dataset.tab === name));
    current = name; track("tab:" + name);
    try { tabs[name](); }
    catch (e) { view.innerHTML = `<div class="result"><h3>Oups, un bug</h3><p>Ferme et rouvre l'appli. Si ça persiste, envoie-moi ce message à Claude :</p><pre class="mono">${esc(name + " : " + (e && e.message))}</pre></div>`; }
    window.scrollTo(0, 0);
  }
  document.querySelectorAll(".tabbar button").forEach(b => b.onclick = () => goTab(b.dataset.tab));
  window.APP.goTab = goTab;

  // ---------- Bouton « précédent » du téléphone (retour.js) ----------
  if (window.RETOUR) {
    const T = () => tomeOn() && window.TOME, q = s => document.querySelector(s), kio = () => document.body.classList.contains("t-kiosk") || document.body.classList.contains("k-tableau"), fx = () => q(".mfx, .t-inked");
    const fight = () => !sheet.hidden && body.querySelector(".pk-field, .dfight") && !body.querySelector(".result, #back, #pkagain, [data-close]");
    setTimeout(() => window.RETOUR.init({
      get home() { return T() ? "page" : "home"; },
      id: () => T() ? (T().cur === "moi" ? "moi:" + (store.moiMode || "fiche") : T().cur) : current,
      go: id => { const [n, m] = id.split(":"); if (m) store.moiMode = m; goTab(n); },
      layers: () => (fx() ? 1 : 0) + (sheet.hidden ? 0 : 1 + (body.querySelector("#back") || window.APP.up ? 1 : 0)) + (kio() ? 1 : 0),
      busy: () => !fx() && fight() ? "Encore une fois pour quitter le combat" : "",
      up: () => {
        if (fx()) return fx().click();
        if (!sheet.hidden) { const b = body.querySelector("#back"), u = window.APP.up; if (b) return b.click(); if (u) return u(); sheet.querySelector(".sheet-close").click(); return close(); }
        const x = q("#texit"); if (document.body.classList.contains("k-tableau") && x) return x.click();
        if (window.TOME) window.TOME.exitKiosque(); goTab("moi");
      }
    }), 0);
  }

  // ---------- Boost du jour : une mini-mission utile pour João (data/boosts.js) ----------
  function boostOfDay() {
    const B = window.BOOSTS || []; if (!B.length) return null;
    const wd = now.getDay() || 7, list = B.filter(b => b.d === wd);
    if (!list.length) return null;
    return list[Math.floor(dayIndex / 7) % list.length];
  }
  function boostDone(b) { return !!(store.boostLog && store.boostLog[today] === b.id); }
  function boostHtml(b) {
    const cat = (window.BOOST_CATS || {})[b.d] || "Boost", done = boostDone(b);
    return `<div class="boost ${done ? "done" : ""}">
      <p class="stype">⚡ Ton boost du jour · ${esc(cat)} · ${b.min} min</p>
      <h3><span class="kanji" style="--c:var(--accent)">${esc(b.k)}</span>${esc(b.t)}</h3>
      <p>${esc(b.s)}</p>
      <p class="btodo"><b>À faire :</b> ${esc(b.todo).replace(/\n/g, "<br>")}</p>
      ${b.reveal ? `<pre id="brv" class="reveal mono">${esc(b.reveal)}</pre><p class="note">Touche le flou pour voir une solution.</p>` : ""}
      ${done ? `<p class="bok">✓ Fait aujourd'hui. Bien joué !</p>` : `<button class="btn" id="bdone">C'est fait ✓ · +15 ryō</button>`}
    </div>`;
  }
  function wireBoost(b) {
    const rv = body.querySelector("#brv"); if (rv) rv.onclick = () => rv.classList.add("on");
    const bd = body.querySelector("#bdone"); if (!bd) return;
    bd.onclick = () => {
      store.boostLog = store.boostLog || {}; store.boostLog[today] = b.id;
      const a = (window.ARENA && window.ARENA._A) ? window.ARENA._A() : store.arena; if (a) a.ryo = (a.ryo || 0) + 15;
      save(); track("boost:" + b.id);
      bd.outerHTML = `<p class="bok">✓ Fait aujourd'hui. +15 ryō pour ton compagnon.</p>`;
      try { window.MOSHO && window.MOSHO.fx("equip", "Boost réussi !", "+15 ryō"); } catch {}
      const act = document.querySelector(".tabbar button.active"); if (!act || act.dataset.tab === "home") home();
    };
  }
  // Prochain pas (revue du 2026-12-06) : un examen prêt ou raté, et une langue délaissée depuis 2 jours ou plus.
  function nextCard() {
    const CU = window.CURSUS || {}, a = store.arena || {}, done = a.done || {}, ex = a.exams || {}, out = [];
    const cur = c => { const gi = c.grades.findIndex(g => !ex[g.key]); return gi < 0 ? null : c.grades[gi]; };
    for (const cid of ["py", "sql", "js", "donnee", "ia", "outils", "claude", "agents"]) {
      const c = CU[cid], g = c && cur(c); if (!g) continue;
      const n = g.lessons.filter(l => done[l.id]).length;
      if (n < g.lessons.length) continue;
      const fail = (a.examFail || {})[g.key], tried = (a.examTry || {})[g.key];
      const t = tried === today ? "Entraîne-toi aujourd'hui, retente l'examen demain" : tried ? "Ton examen t'attend : 5 min d'entraînement, puis tu le passes" : "Examen de passage prêt";
      out.push({ cid, k: g.kanji, h: `${c.name} · ${g.name}`, p: `${t}${fail ? ` (dernier essai ${fail.s}/${g.exam.items.length}, il en faut ${g.exam.pass})` : ""}` });
      if (out.length) break;
    }
    const days = store.days || {}, since = l => { const d = Object.keys(days).filter(k => (days[k] || []).includes(l)).sort().pop(); return d ? Math.round((new Date(today) - new Date(d)) / 864e5) : null; };
    const lg = [["nl", "Néerlandais", "蘭"], ["jp", "Japonais", "日"]].map(([l, n, k]) => ({ l, n, k, s: since(l) })).filter(x => CU[x.l] && x.s != null && x.s >= 2).sort((x, y) => y.s - x.s)[0];
    if (lg) { const c = CU[lg.l], g = cur(c); if (g) out.push({ cid: lg.l, k: lg.k, h: `${lg.n} : ${lg.s} jours sans pratique`, p: `Une leçon de la voie (${g.lessons.filter(l => done[l.id]).length}/${g.lessons.length} en ${g.name}), 5 min, et tes mots rejoignent les cartes` }); }
    return out.map(x => `<div class="dayref" data-next="${x.cid}"><span class="kanji" style="--c:var(--accent)">${esc(x.k)}</span><div><p class="fsub">Ton prochain pas</p><h4>${esc(x.h)}</h4><p class="fsub">${esc(x.p)}</p></div><span class="chev">›</span></div>`).join("");
  }
  function boostCard() {
    const b = boostOfDay(); if (!b) return "";
    const cat = (window.BOOST_CATS || {})[b.d] || "Boost";
    return `<div class="dayref boostref" id="boostref"><span class="kanji" style="--c:var(--accent2,#4cc9ff)">${esc(b.k)}</span><div><p class="fsub">Boost du jour · ${esc(cat)} · ${b.min} min</p><h4>${esc(b.t)}</h4></div><span class="chev">${boostDone(b) ? "✓" : "›"}</span></div>`;
  }
  function openBoost() {
    const b = boostOfDay(); if (!b) return;
    track("boost:open"); open(boostHtml(b) + `<button class="btn ghost" data-close>Fermer</button>`, "--ai"); wireBoost(b);
  }

  // ---------- Surprise du jour ----------
  const TYPES = { ref: "Réf d'enfance", fact: "Le savais-tu ?", defi: "Mini-défi", bonus: "Cadeau" };
  function surprise(force) {
    const S = window.SURPRISES || [];
    if (!S.length) return;
    store.seen = store.seen || [];
    if (!force && store.surpriseDay === today) return;
    let item = store.surpriseDay === today && store.surpriseIdx != null ? S[store.surpriseIdx] : null;
    if (!item) {
      let idx = S.findIndex((x, i) => !store.seen.includes(i));
      if (idx < 0) { store.seen = []; idx = dayIndex % S.length; }
      item = S[idx];
      store.seen.push(idx); store.surpriseIdx = idx;
      if (item.tokens && window.APP.store) { const a = store.arena || (store.arena = { xp: { data: 0, build: 0, ia: 0 }, done: {}, tokens: 1, wins: 0, losses: 0, lastFree: "" }); a.ryo = (a.ryo || 0) + item.tokens * 15; }
    }
    store.surpriseDay = today; save(); track("surprise");
    open(`<div class="surprise">
        <div class="burst"><span>${esc(item.k)}</span></div>
        <p class="stype">${TYPES[item.type] || "Surprise"} · ${esc(today.split("-").reverse().join("/"))}</p>
        <h3>${esc(item.title)}</h3>
        <p>${esc(item.text)}</p>
        ${item.more ? `<button class="btn ghost" id="more">Développe ▾</button><div id="morebox" class="morebox" hidden>${item.more.map(m => `<p>${esc(m)}</p>`).join("")}${item.src ? `<p class="note">Source : <a href="${esc(item.src.u)}" target="_blank" rel="noopener">${esc(item.src.n)}</a></p>` : ""}</div>` : ""}
        ${item.reveal ? `<p id="rv" class="reveal">${esc(item.reveal)}</p><p class="note">Touche le flou pour voir la réponse.</p>` : ""}
        ${item.tokens ? `<button class="btn" id="go">Vers le Combat du jour</button>` : ""}
      </div>${boostOfDay() ? boostHtml(boostOfDay()) : ""}${item.tokens ? "" : `<button class="btn ghost" data-close>À demain !</button>`}`, item.type === "ref" ? "--accent" : item.type === "bonus" ? "--fun" : item.type === "defi" ? "--psy" : "--ai");
    const mb = body.querySelector("#more"); if (mb) mb.onclick = () => { body.querySelector("#morebox").hidden = false; mb.remove(); track("surprise:more"); };
    const rv = body.querySelector("#rv"); if (rv) rv.onclick = () => rv.classList.add("on");
    const go = body.querySelector("#go"); if (go) go.onclick = () => goTab("home");
    if (boostOfDay()) wireBoost(boostOfDay());
  }
  $("#streak").onclick = () => surprise(true);

  // Les autres modules (Arène, Combat du jour) se chargent après app.js : on attend qu'ils soient là.
  const start = () => {
    renderStreak();
    const qt = new URLSearchParams(location.search).get("tab");
    if (window.TOME) window.TOME.init();
    const kiosk = location.hash === "#tableau" || location.hash === "#kiosque";
    if (kiosk && tomeOn()) window.TOME.kiosque();
    else if (kiosk && window.KEIKO) window.KEIKO.tableau(); else goTab(tabs[qt] ? qt : "home");
    if (window.__bootDone) window.__bootDone();
    // v5 : en mode Tome, la surprise ne s'ouvre plus d'elle-même (elle est dans la case « Le monde »).
    if (!kiosk && !tomeOn()) setTimeout(() => surprise(false), 600); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) navigator.serviceWorker.register("sw.js").catch(() => {});
  // Changement de jour : toute l'appli calcule « aujourd'hui » au chargement, donc on recharge quand la date change
  // (retour sur l'appli le matin, ou kiosque resté ouvert la nuit). Jamais au milieu d'une feuille ouverte (leçon, examen, combat).
  const dayChanged = () => dayKey(new Date()) !== today;
  const sheetOpen = () => { const d = document.getElementById("sheet"); return !!(d && (d.open || (!d.hidden && d.innerHTML.trim() && getComputedStyle(d).display !== "none"))); };
  const rollover = force => { if (dayChanged() && (force || !sheetOpen())) { try { saveLocal(); } catch (e) {} location.reload(); } };
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") rollover(true); });
  window.addEventListener("focus", () => rollover(true));
  setInterval(() => rollover(false), 60000);
})();
