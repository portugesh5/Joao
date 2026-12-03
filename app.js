(() => {
  const C = window.CONTENT;
  const $ = s => document.querySelector(s);
  const view = $("#view");
  const KEY = "joao-app-v1";
  const store = (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } })();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch {} };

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
  function streakCount() {
    let n = 0; const d = new Date(now);
    if (!(store.days[dayKey(d)] || []).length) d.setDate(d.getDate() - 1);
    while ((store.days[dayKey(d)] || []).length) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  function renderStreak() { $("#streak b").textContent = streakCount(); }

  // ---------- Sheet ----------
  const sheet = $("#sheet"), body = $("#sheet-body");
  function open(html, color) {
    body.style.setProperty("--c", `var(${color || "--work"})`);
    body.innerHTML = html; sheet.hidden = false;
  }
  sheet.addEventListener("click", e => { if (e.target.closest("[data-close]")) sheet.hidden = true; });
  const esc = s => String(s).replace(/[&<>"]/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]));

  // ---------- Vues ----------
  function home() {
    const [first, ...rest] = C.home;
    const tile = (t, wide) => `
      <div class="tile ${wide ? "wide" : ""}" style="--c:var(${t.color})" data-k="${t.icon}" data-home="${t.id}">
        <span class="kanji">${t.icon}</span><span class="label">${t.label}</span>
        <h3>${esc(t.title)}</h3>
        <p>${esc(t.teaser)}</p>
        <span class="sfx">${t.sfx || ""}</span>
      </div>`;
    view.innerHTML = `
      <h2 class="section">Aujourd'hui <span>今日</span></h2>
      <div class="grid">${tile(first, true)}${rest.map((t, i) => tile(t, rest.length % 2 && i === rest.length - 1)).join("")}</div>
      <p class="foot">Mis à jour le ${C.updated}</p>`;
    view.querySelectorAll("[data-home]").forEach(el => el.onclick = () => {
      const t = C.home.find(x => x.id === el.dataset.home);
      open(`<div class="tagline"><span class="kanji">${t.icon}</span>${t.label}</div><h3>${esc(t.title)}</h3>
        ${t.items.map(i => `<div class="item"><h4>${esc(i.h)}</h4><p>${esc(i.p)}</p></div>`).join("")}
        ${t.note ? `<p class="note">${esc(t.note)}</p>` : ""}`, t.color);
    });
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

      <h2 class="section">Entraînement <span>修行</span></h2>
      ${row("ai", "知", "--ai", "Training IA du jour", tr ? tr.t : "Repos le week-end")}
      ${row("jp", "日", "--jp", "Japonais du jour", "Un mot, 1 minute")}
      ${row("nl", "蘭", "--nl", "Néerlandais du jour", "Doucement, sans pression")}
      ${row("code", "技", "--work", "Code : SQL et Python", "Objectif 10/10", true)}

      <h2 class="section">Aïkido <span>合気道</span></h2>
      ${row("tech", "合", "--aiki", "Techniques", "Basique, intermédiaire, avancé", true)}
      ${row("arms", "杖", "--aiki", "Armes (Saito)", "Suburi, kumitachi, kumijo, katas", true)}`;

    view.querySelectorAll("[data-h]").forEach(el => el.onclick = () => openHabit(el.dataset.h));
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
    if (id === "ai") {
      const tr = C.training[now.getDay()];
      if (!tr) return open(`<div class="tagline"><span class="kanji">知</span>Training IA</div><h3>Week-end : repos</h3><p>Reviens lundi pour la suite.</p>`, "--ai");
      open(`<div class="tagline"><span class="kanji">知</span>Training IA du jour</div><h3>${esc(tr.t)}</h3><p>${esc(tr.d)}</p>
        <p style="margin-top:10px">Fais une leçon (5 à 10 min), puis reviens cocher.</p>
        <a class="btn" style="background:var(--ai);text-decoration:none" href="${tr.url}" target="_blank" rel="noopener">Ouvrir la leçon</a>
        <div>${doneBtn("ai", "--ai")}</div>`, "--ai");
      return wireDone();
    }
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
    const soon = { code: ["技 Code", "--work", "Le jeu de code arrive à l'étape 2 : un test de niveau, puis des exercices SQL et Python qui montent avec toi."],
      tech: ["合 Techniques", "--aiki", "Le catalogue arrive à l'étape 4, avec vidéos et 3 niveaux. Envoie-moi le programme de grades de ton dojo pour qu'il colle à ta réalité."],
      arms: ["杖 Armes", "--aiki", "Suburi, kumitachi, kumijo et katas de Saito, avec vidéos : étape 4."] }[id];
    if (soon) open(`<div class="tagline">${soon[0]}</div><h3>Bientôt…</h3><p>${soon[2]}</p>`, soon[1]);
  }

  function radar() {
    store.notes = store.notes || [];
    view.innerHTML = `
      <h2 class="section">Pour mon CV <span>履歴書</span></h2>
      <div class="row" style="--c:var(--fin);cursor:default;flex-direction:column;align-items:stretch">
        <textarea id="note" rows="3" placeholder="Une mission, une formation, un résultat, une proposition reçue…"></textarea>
        <button class="btn" id="add" style="background:var(--fin);margin-top:10px">Ajouter</button>
        <p class="note">Reste sur ton téléphone. Quand tu veux mettre ton CV à jour, copie-les-moi.</p>
      </div>
      ${store.notes.slice().reverse().map((n, i) => `
        <div class="row" style="--c:var(--fin);cursor:default">
          <div><p style="color:var(--mute);font-size:12px">${n.d}</p><h4 style="font-weight:500">${esc(n.t)}</h4></div>
          <span class="chev" data-del="${store.notes.length - 1 - i}" style="cursor:pointer">✕</span></div>`).join("")}
      ${store.notes.length ? `<button class="btn ghost" id="copy">Tout copier pour Claude</button>` : ""}

      <h2 class="section">Conseils <span>助言</span></h2>
      ${C.radar.map(r => `<div class="row" style="--c:var(--fin);cursor:default"><span class="kanji">星</span><div><h4>${esc(r.h)}</h4><p>${esc(r.p)}</p></div></div>`).join("")}`;

    $("#add").onclick = () => {
      const t = $("#note").value.trim(); if (!t) return;
      store.notes.push({ d: today, t }); save(); radar();
    };
    view.querySelectorAll("[data-del]").forEach(el => el.onclick = () => { store.notes.splice(+el.dataset.del, 1); save(); radar(); });
    const cp = $("#copy");
    if (cp) cp.onclick = async () => {
      const txt = "Mise à jour CV :\n" + store.notes.map(n => `- ${n.d} : ${n.t}`).join("\n");
      try { await navigator.clipboard.writeText(txt); cp.textContent = "Copié ✓"; } catch { cp.textContent = "Copie impossible"; }
    };
  }

  // ---------- Navigation ----------
  const tabs = { home, play, radar };
  document.querySelectorAll(".tabbar button").forEach(b => b.onclick = () => {
    document.querySelectorAll(".tabbar button").forEach(x => x.classList.toggle("active", x === b));
    tabs[b.dataset.tab](); window.scrollTo(0, 0);
  });

  renderStreak(); home();
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
})();
