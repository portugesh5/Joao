// Catalogue Aïkido : techniques et armes, avec vidéo, repère de temps et suivi « je la maîtrise ».
(() => {
  const D = window.AIKIDO;
  const esc = s => String(s ?? "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  const STATES = ["À apprendre", "En cours", "Maîtrisée"];
  const S = () => { const s = window.APP.store; s.aiki = s.aiki || { st: {}, ts: {} }; return s.aiki; };
  const toSec = v => { const m = String(v).trim().match(/^(\d+)(?::(\d{1,2}))?$/); return m ? (m[2] != null ? +m[1] * 60 + +m[2] : +m[1]) : null; };
  const fmt = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

  function view(root, kind) {
    const A = S(), groups = D[kind];
    const all = groups.flatMap(g => g.items);
    const done = all.filter(i => A.st[i.id] === 2).length;
    root.innerHTML = `
      <button class="back" id="back">‹ Dojo</button>
      <h2 class="section">${kind === "armes" ? "Armes · Saito Sensei" : "Techniques"} <span>${kind === "armes" ? "武器" : "体術"}</span></h2>
      ${carnetBox()}
      <div class="aikiprog"><div class="xpbar"><i style="width:${all.length ? done / all.length * 100 : 0}%"></i></div>
        <p class="fsub">${done} / ${all.length} maîtrisées · chaque technique maîtrisée rapporte 10 ryō à ton Mosho</p></div>
      ${groups.map(g => {
        const gd = g.items.filter(i => A.st[i.id] === 2).length;
        return `<h3 class="lvl">${esc(g.title)} <span>${gd}/${g.items.length}</span></h3>
          ${g.items.map(i => {
            const st = A.st[i.id] || 0;
            return `<div class="tech" data-id="${i.id}">
              <div class="trow"><div style="flex:1"><h4>${esc(i.n)}</h4><p class="fsub">${esc(i.jp)}</p></div>
              <button class="pill s${st}" data-cycle="${i.id}">${STATES[st]}</button></div>
              <div class="tbody" hidden></div></div>`;
          }).join("")}`;
      }).join("")}
      <p class="note">Programme indicatif inspiré d'Iwama. Envoie-moi le programme de grades de ton dojo et je l'aligne. Vidéos trouvées par recherche web : je ne peux pas les regarder, alors ajoute tes repères (ex. 4:31) pour aller droit au passage utile.</p>`;
    root.querySelector("#back").onclick = () => window.APP.goTab("play");
    root.querySelector("#carnet").onclick = () => carnet(root, kind);
    root.querySelectorAll("[data-cycle]").forEach(b => b.onclick = e => {
      e.stopPropagation();
      const id = b.dataset.cycle, A2 = S(), prev = A2.st[id] || 0, next = (prev + 1) % 3;
      A2.st[id] = next;
      A2.paid = A2.paid || {};
      if (next === 2 && !A2.paid[id]) { A2.paid[id] = 1; const s = window.APP.store; if (s.arena) s.arena.ryo = (s.arena.ryo || 0) + 10; }
      window.APP.track("aiki:" + id); window.APP.save();
      const y = window.scrollY; view(root, kind); window.scrollTo(0, y);
    });
    root.querySelectorAll(".tech .trow").forEach(r => r.onclick = () => toggle(r.parentElement, all, kind));
  }

  // ---------- Carnet : après le cours ----------
  const FEEL = ["😣", "😕", "🙂", "😃", "🔥"];
  function carnetBox() {
    const log = S().log || [];
    const last = log[log.length - 1];
    return `<div class="carnet" id="carnet" style="cursor:pointer"><span class="kanji" style="--c:var(--aiki)">記</span>
      <div style="flex:1"><h4>Carnet : après le cours</h4><p class="fsub">${log.length ? `${log.length} cours notés · dernier le ${last.d.split("-").reverse().join("/")} ${FEEL[last.r] || ""}` : "Note ton cours en 20 secondes"}</p></div><span class="chev">›</span></div>`;
  }
  function carnet(root, kind) {
    const A = S(); A.log = A.log || [];
    const picked = new Set(); let feel = 3;
    const all = [...D.taijutsu, ...D.armes];
    window.APP.open(`<div class="tagline"><span class="kanji">記</span>Carnet d'aïkido</div>
      <h3>Le cours d'aujourd'hui</h3>
      <p class="fsub">Touche les techniques travaillées.</p>
      ${all.map(g => `<p class="ltheme" style="--c:var(--aiki)">${esc(g.title)}</p><div class="chips">${g.items.map(i => `<button class="chip" data-t="${i.id}">${esc(i.n)}</button>`).join("")}</div>`).join("")}
      <p class="ltheme" style="--c:var(--aiki)">Ressenti</p>
      <div class="feel">${FEEL.map((f, i) => `<button class="chip ${i === feel ? "on" : ""}" data-f="${i}">${f}</button>`).join("")}</div>
      <p class="ltheme" style="--c:var(--aiki)">Une remarque du sensei, un point à travailler ?</p>
      <textarea id="cnote" rows="3" placeholder="Ex. garder le centre bas sur shiho nage…"></textarea>
      <button class="btn" id="csave" style="background:var(--aiki)">Enregistrer le cours</button>
      ${A.log.length ? `<p class="ltheme" style="--c:var(--aiki)">Derniers cours</p>${A.log.slice(-5).reverse().map(e => `<div class="logrow"><b>${e.d.split("-").reverse().join("/")} ${FEEL[e.r] || ""}</b> · ${e.ids.length} technique${e.ids.length > 1 ? "s" : ""}<br><span class="fsub">${esc(e.ids.map(id => (all.flatMap(g => g.items).find(x => x.id === id) || {}).n).filter(Boolean).join(", "))}</span>${e.n ? `<br>${esc(e.n)}` : ""}</div>`).join("")}` : ""}`, "--aiki");
    const body = document.querySelector("#sheet-body");
    body.querySelectorAll("[data-t]").forEach(b => b.onclick = () => { b.classList.toggle("on"); b.classList.contains("on") ? picked.add(b.dataset.t) : picked.delete(b.dataset.t); });
    body.querySelectorAll("[data-f]").forEach(b => b.onclick = () => { feel = +b.dataset.f; body.querySelectorAll("[data-f]").forEach(x => x.classList.toggle("on", x === b)); });
    body.querySelector("#csave").onclick = () => {
      if (!picked.size) { body.querySelector("#csave").textContent = "Choisis au moins une technique"; return; }
      A.log.push({ d: window.APP.today, ids: [...picked], r: feel, n: body.querySelector("#cnote").value.trim() });
      picked.forEach(id => { if (!A.st[id]) A.st[id] = 1; });
      window.APP.track("aiki-log"); window.APP.save(); window.APP.close(); view(root, kind);
    };
  }

  function toggle(el, all, kind) {
    const body = el.querySelector(".tbody");
    if (!body.hidden) { body.hidden = true; body.innerHTML = ""; return; }
    const i = all.find(x => x.id === el.dataset.id), A = S(), ts = A.ts[i.id];
    window.APP.track("aiki-open:" + i.id);
    const yt = i.v ? `https://www.youtube.com/watch?v=${i.v}${ts ? `&t=${ts}s` : ""}` : `https://www.youtube.com/results?search_query=${encodeURIComponent(i.q)}`;
    body.innerHTML = `
      <p>${esc(i.d)}</p>
      ${i.v ? `<button class="thumb" data-play aria-label="Lire la vidéo"><img loading="lazy" alt="" src="https://i.ytimg.com/vi/${i.v}/hqdefault.jpg"><span>▶</span></button>
        <p class="fsub" style="margin-top:6px">${esc(i.vt || "")}</p>` : `<p class="fsub" style="margin-top:8px">Pas encore de vidéo choisie : la recherche YouTube s'ouvre.</p>`}
      <div class="tact">
        <a class="btn ghost" href="${yt}" target="_blank" rel="noopener">${i.v ? "Ouvrir sur YouTube" : "Chercher la vidéo"}</a>
        ${i.v ? `<a class="fsub" style="align-self:center" href="https://www.youtube.com/results?search_query=${encodeURIComponent(i.q || "Morihiro Saito " + i.n)}" target="_blank" rel="noopener">Vidéo indisponible ? Autres vidéos ↗</a>` : ""}
        ${i.v ? `<label class="mark">Repère <input inputmode="numeric" placeholder="4:31" value="${ts ? fmt(ts) : ""}" data-ts></label>` : ""}
      </div>`;
    body.hidden = false;
    const p = body.querySelector("[data-play]");
    if (p) p.onclick = () => {
      const t = S().ts[i.id] || 0;
      p.outerHTML = `<div class="vid"><iframe src="https://www.youtube-nocookie.com/embed/${i.v}?autoplay=1&playsinline=1${t ? `&start=${t}` : ""}" title="${esc(i.n)}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>`;
    };
    const inp = body.querySelector("[data-ts]");
    if (inp) inp.onchange = () => {
      const s = toSec(inp.value);
      if (s == null) delete S().ts[i.id]; else S().ts[i.id] = s;
      window.APP.save();
    };
  }

  window.AIKI = { view };
})();
