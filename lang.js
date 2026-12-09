// Sessions de langues : 5 cartes par session, autant de sessions que tu veux.
// Répétition espacée simple : chaque mot a un niveau de 0 à 5 ; les mots ratés reviennent plus souvent.
(() => {
  const esc = s => String(s ?? "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  const META = { jp: { name: "Japonais", k: "日", c: "--jp", voice: "ja-JP" }, nl: { name: "Néerlandais", k: "蘭", c: "--nl", voice: "nl-BE" } };
  const pool = lang => {
    const seen = new Set(), out = [];
    // + les mots des leçons réussies de la voie de langue (niveaux 1 à 5)
    const done = (window.APP.store.arena && window.APP.store.arena.done) || {};
    const vw = ((window.CURSUS && window.CURSUS[lang] && window.CURSUS[lang].grades) || []).flatMap(g => g.lessons.filter(l => done[l.id]).flatMap(l => l.words || []));
    [...(window.LANGS[lang] || []), ...((window.CONTENT && window.CONTENT[lang]) || []), ...vw].forEach(x => { if (!seen.has(x.w)) { seen.add(x.w); out.push(x); } });
    return out;
  };
  const S = lang => { const s = window.APP.store; s.langs = s.langs || {}; return (s.langs[lang] = s.langs[lang] || { lv: {}, sessions: 0 }); };
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  function speak(lang, text) {
    try {
      if (!window.speechSynthesis) return false;
      const u = new SpeechSynthesisUtterance(text); u.lang = META[lang].voice; u.rate = .85;
      const v = speechSynthesis.getVoices().find(v => v.lang && v.lang.toLowerCase().startsWith(lang === "jp" ? "ja" : "nl"));
      if (v) u.voice = v;
      speechSynthesis.cancel(); speechSynthesis.speak(u); return true;
    } catch { return false; }
  }

  function pick(lang, theme) {
    const st = S(lang), all = pool(lang).filter(x => !theme || x.t === theme);
    const known = all.filter(x => st.lv[x.w] != null), fresh = all.filter(x => st.lv[x.w] == null);
    known.sort((a, b) => (st.lv[a.w] - st.lv[b.w]) || (Math.random() - .5));
    const review = known.slice(0, 3 + Math.max(0, 2 - fresh.length));
    const news = fresh.slice(0, 5 - review.length);
    return shuffle([...review, ...news]).slice(0, 5);
  }

  function home(lang) {
    const m = META[lang], st = S(lang), all = pool(lang);
    const mastered = all.filter(x => (st.lv[x.w] || 0) >= 4).length, started = all.filter(x => st.lv[x.w] != null).length;
    window.APP.open(`<div class="tagline"><span class="kanji">${m.k}</span>${m.name}</div>
      ${(() => {
        const c = window.CURSUS && window.CURSUS[lang];
        if (!c || !window.ARENA) return "";
        const st = window.ARENA.voieState(lang), cur = st.findIndex(s => !s.passed), g = c.grades[cur < 0 ? c.grades.length - 1 : cur], s = st[cur < 0 ? st.length - 1 : cur];
        return `<div class="voie" id="voie" style="--c:var(${m.c});margin-top:12px"><div class="vhead"><span class="kanji">${cur < 0 ? "皆" : esc(g.kanji)}</span><h4>${cur < 0 ? "Les 5 niveaux sont validés" : `Niveau ${g.n}/5 · ${esc(g.name)}`}</h4></div>
          <p class="vg">${st.map((x, n) => x.passed ? "✓" : n === cur ? "●" : "○").join(" ")} · ${esc(g.verb)}</p>
          ${cur < 0 ? "" : `<div class="mini"><i style="width:${s.done / s.total * 100}%"></i></div><p class="vs">${s.done === s.total ? "📜 Examen de passage prêt" : `${s.done}/${s.total} leçons · lecture, grammaire, oral`}</p>`}</div>`;
      })()}
      <h3>Session de 5 cartes</h3>
      <p>Des mots nouveaux et des révisions mélangés. Les mots que tu rates reviennent plus souvent. Tu peux enchaîner autant de sessions que tu veux.</p>
      <div class="xpbar" style="margin-top:14px"><i style="width:${all.length ? mastered / all.length * 100 : 0}%"></i></div>
      <p class="fsub">${mastered} maîtrisés · ${started} vus · ${all.length} au total · ${st.sessions} sessions</p>
      <button class="btn" style="background:var(${m.c})" id="go">Commencer</button>
      <button class="btn ghost" id="list">Voir tous les mots</button>`, m.c);
    document.querySelector("#sheet-body #go").onclick = () => session(lang);
    document.querySelector("#sheet-body #list").onclick = () => list(lang);
    const vo = document.querySelector("#sheet-body #voie"); if (vo) vo.onclick = () => window.ARENA.openVoie(lang);
  }

  function list(lang) {
    const m = META[lang], st = S(lang);
    const byTheme = {};
    pool(lang).forEach(x => (byTheme[x.t || "Mot du jour"] = byTheme[x.t || "Mot du jour"] || []).push(x));
    window.APP.open(`<div class="tagline"><span class="kanji">${m.k}</span>${m.name} · tous les mots</div><h3>Ton lexique</h3>
      ${Object.entries(byTheme).map(([t, xs]) => `<h4 class="ltheme">${esc(t)}</h4>${xs.map(x => `
        <div class="lrow"><button class="say" data-say="${esc(x.w)}" aria-label="Écouter">🔊</button>
        <div style="flex:1"><b>${esc(x.w)}</b>${x.r ? ` <span class="fsub">${esc(x.r)}</span>` : ""}<p class="fsub">${esc(x.f)}</p></div>
        <span class="lvdots">${"●".repeat(Math.min(5, st.lv[x.w] || 0))}${"○".repeat(5 - Math.min(5, st.lv[x.w] || 0))}</span></div>`).join("")}`).join("")}
      <button class="btn" style="background:var(${m.c})" id="go">Lancer une session</button>`, m.c);
    document.querySelectorAll("#sheet-body [data-say]").forEach(b => b.onclick = () => speak(lang, b.dataset.say));
    document.querySelector("#sheet-body #go").onclick = () => session(lang);
  }

  function session(lang, theme) {
    const m = META[lang], st = S(lang), all = pool(lang), cards = pick(lang, theme);
    let i = 0, score = 0;
    window.APP.track("lang:" + lang);
    const next = () => {
      if (i >= cards.length) return end();
      const x = cards[i], reverse = (st.lv[x.w] || 0) >= 2 && Math.random() < .5;
      const opts = shuffle([x, ...shuffle(all.filter(y => y.w !== x.w)).slice(0, 3)]);
      window.APP.open(`<div class="tagline"><span class="kanji">${m.k}</span>${m.name} · carte ${i + 1}/${cards.length}</div>
        ${reverse ? `<p class="fsub" style="margin-top:12px">Comment dit-on :</p><p class="word">${esc(x.f)}</p>`
          : `<p class="word">${esc(x.w)}</p>${x.r ? `<p style="font-size:17px">${esc(x.r)}</p>` : ""}<button class="say big" id="say">🔊 Écouter</button>`}
        <div class="opts">${opts.map((o, j) => `<button class="opt" data-o="${j}">${esc(reverse ? o.w : o.f)}${reverse && o.r ? ` <span class="fsub">${esc(o.r)}</span>` : ""}</button>`).join("")}</div>
        <div id="lfb"></div>`, m.c);
      const sb = document.querySelector("#sheet-body #say"); if (sb) sb.onclick = () => speak(lang, x.w);
      document.querySelectorAll("#sheet-body [data-o]").forEach(b => b.onclick = () => {
        if (b.closest(".opts").dataset.done) return;
        b.closest(".opts").dataset.done = 1;
        const ok = opts[+b.dataset.o].w === x.w;
        b.classList.add(ok ? "ok" : "ko");
        if (!ok) document.querySelectorAll("#sheet-body [data-o]").forEach(o => { if (opts[+o.dataset.o].w === x.w) o.classList.add("ok"); });
        const lv = st.lv[x.w] || 0;
        st.lv[x.w] = ok ? Math.min(5, lv + 1) : Math.max(0, lv - 1);
        if (ok) score++;
        window.APP.save();
        speak(lang, x.w);
        document.querySelector("#sheet-body #lfb").innerHTML = `<p class="note">${ok ? "Juste !" : "Pas cette fois, il reviendra bientôt."} ${esc(x.w)}${x.r ? " (" + esc(x.r) + ")" : ""} = ${esc(x.f)}</p>
          <button class="btn" style="background:var(${m.c})" id="nx">${i + 1 < cards.length ? "Suivante" : "Terminer"}</button>`;
        document.querySelector("#sheet-body #nx").onclick = () => { i++; next(); };
      });
    };
    const end = () => {
      st.sessions++;
      window.APP.markDone(lang);
      const s = window.APP.store; if (s.arena) s.arena.ryo = (s.arena.ryo || 0) + 5;
      window.APP.save();
      window.APP.open(`<div class="tagline"><span class="kanji">${m.k}</span>${m.name}</div>
        <h3>${score}/${cards.length} ${score === cards.length ? "· parfait !" : ""}</h3>
        <p>Mission du jour cochée, et +5 ryō pour ton Mosho.</p>
        <button class="btn" style="background:var(${m.c})" id="again">Encore 5 cartes</button>
        <button class="btn ghost" data-close>Fini pour aujourd'hui</button>`, m.c);
      document.querySelector("#sheet-body #again").onclick = () => session(lang, theme);
    };
    next();
  }

  window.LANG = { home, say: speak, session, list };
})();
