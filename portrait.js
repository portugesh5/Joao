// Onglet João : fiche de personnage (forces, faiblesses, heatmap).
// Le portrait est PRIVÉ : il vient de status.json (dépôt privé joao-data), écrit par Claude.
// Ce fichier public ne contient que l'affichage et les signaux calculés en direct depuis l'appli.
(function () {
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const COLORS = ["#20242f", "#2b3352", "#2f6fe0", "#8a6bd8", "#e0662a", "#ffbf3c"];
  const LABELS = ["Absent", "Faible", "En chantier", "Correct", "Fort", "Arme fatale"];

  // Signaux en direct : ce que l'appli mesure elle-même
  function live() {
    const st = window.APP.store, a = st.arena || {}, done = a.done || {}, L = window.LESSONS || {};
    const pct = k => { const t = (L[k] && L[k].lessons) || []; if (!t.length) return 0; return t.filter(l => done[l.id]).length / t.length; };
    const lvl = p => p >= .95 ? 5 : p >= .7 ? 4 : p >= .4 ? 3 : p > 0 ? 2 : 1;
    const langs = st.langs || {}, wl = g => { const lv = Object.values((langs[g] || {}).lv || {}); return lv.length ? lv.reduce((x, y) => x + y, 0) / lv.length : 0; };
    const aiki = Object.values((st.aiki || {}).st || {}), am = aiki.filter(v => v === 2).length;
    // Depuis la refonte : mesuré sur les Voies (grades réussis et leçons faites), plus sur les anciens parcours masqués.
    const CU = window.CURSUS || {}, ex = a.exams || {};
    const cells = Object.entries(CU).filter(([, c]) => !c.lang).map(([cid, c]) => {
      const tot = c.grades.reduce((n, g) => n + g.lessons.length, 0), dn = c.grades.reduce((n, g) => n + g.lessons.filter(l => done[l.id]).length, 0);
      const gr = c.grades.filter(g => ex[g.key]).length, p = tot ? dn / tot : 0;
      const v = gr >= 3 ? 5 : gr === 2 ? 4 : gr === 1 ? 3 : p > 0 ? 2 : 1;
      return { s: c.name.replace(/^Voie (du |de l'|des |de la |de )/, ""), v, n: `${gr}/3 grade(s) obtenu(s), ${Math.round(p * 100)} % des leçons réussies. Un grade compte plus que des leçons.` };
    });
    cells.push({ s: "Japonais", v: Math.min(5, 1 + Math.round(wl("jp"))), n: "Niveau moyen de tes cartes de japonais" });
    cells.push({ s: "Néerlandais", v: Math.min(5, 1 + Math.round(wl("nl"))), n: "Niveau moyen de tes cartes de néerlandais" });
    cells.push({ s: "Techniques aïkido", v: am >= 20 ? 5 : am >= 12 ? 4 : am >= 6 ? 3 : am >= 1 ? 2 : 1, n: `${am} technique(s) marquée(s) maîtrisée(s) dans l'appli` });
    return { d: "En direct de l'appli", live: true, c: cells };
  }

  const cell = c => `<button class="hcell" data-n="${esc(c.n || "")}" data-s="${esc(c.s)}" data-v="${c.v}" style="--h:${COLORS[Math.max(0, Math.min(5, c.v))]};color:${c.v >= 5 ? "#1a0d05" : "#fff"}"><span>${esc(c.s)}</span><i>${"●".repeat(c.v)}${"○".repeat(5 - c.v)}</i></button>`;
  const row = r => `<div class="hrow"><h4>${r.live ? `<span class="livedot"></span>` : ""}${esc(r.d)}</h4><div class="hgrid">${r.c.map(cell).join("")}</div></div>`;
  const items = (arr, cls) => (arr || []).map(x => `<div class="trait ${cls}"><b>${esc(x.t)}</b><p>${esc(x.n || "")}</p></div>`).join("");

  function view(root) {
    const st = window.APP.store, P = st.status && st.status.portrait, a = st.arena || {};
    // Ton héros (toi, en combattant de shōnen) : son stade suit ton niveau dans l'appli. Ton compagnon se tient à côté.
    const xp = a.xp || { data: 0, build: 0, ia: 0 }, myLv = Math.floor(Math.sqrt(((xp.data || 0) + (xp.build || 0) + (xp.ia || 0)) / 15)) + 1;
    const M = window.MOSHO;
    const mate = M && a.species ? (M.art || M.draw)(a, myLv, 110) : "";
    const heroBox = M && M.hero ? `<div class="phero">${M.decor(a.decor || "dojo")}<div class="phero-h">${M.hero(myLv, 170)}</div>${mate ? `<div class="phero-m">${mate}</div>` : ""}</div>` : "";
    const rows = [...((P && P.heat) || []), live()];
    const stats = (P && P.stats) || [];
    root.innerHTML = `
      <section class="pcard">
        <div class="pglow"></div>
        ${heroBox}
        <div class="phead">
          <div class="pava">己</div>
          <div style="flex:1">
            <p class="pclass">${esc(P ? P.classe : "Passeur de données")}</p>
            <h2>João <span class="plv">Niv. ${esc(P ? P.level : "?")}</span></h2>
            <p class="ptitle">${esc(P ? P.titre : "")}</p>
          </div>
        </div>
        ${P ? `<p class="ppitch">${esc(P.pitch)}</p>` : `<p class="ppitch">Ton portrait complet est dans ton dépôt privé : connecte la synchro dans le Radar pour l'afficher. En attendant, voici ce que l'appli mesure elle-même.</p>`}
        ${stats.length ? `<div class="pstats">${stats.map(s => `<div class="pstat"><span>${esc(s.k)}</span><b>${esc(s.n)}</b><div class="pbar"><i style="width:${Math.max(4, Math.min(100, s.v))}%"></i></div><em>${esc(String(s.v))}</em></div>`).join("")}</div>` : ""}
      </section>

      <details class="extra hmap"><summary>熱 Le détail compétence par compétence (heatmap)</summary>
      <div class="hlegend">${LABELS.map((l, i) => i ? `<span><i style="background:${COLORS[i]}"></i>${l}</span>` : "").join("")}</div>
      <p class="note">Touche une case pour voir pourquoi.</p>
      <div id="hnote" class="hnote" hidden></div>
      ${rows.map(row).join("")}
      </details>

      ${P ? `
      <h2 class="section">Forces <span>強</span></h2>${items(P.forces, "up")}
      <h2 class="section">Faiblesses <span>弱</span></h2>${items(P.faiblesses, "down")}
      <h2 class="section">Passifs <span>技</span></h2>${items(P.passifs, "pass")}
      <h2 class="section">Combo signature <span>合</span></h2>${items(P.combo ? [P.combo] : [], "up")}
      <h2 class="section">Boss à battre <span>鬼</span></h2>${items(P.boss ? [P.boss] : [], "boss")}
      <h2 class="section">Quête principale <span>道</span></h2>${items(P.quete ? [P.quete] : [], "pass")}
      <p class="note">Portrait mis à jour par Claude le ${esc((P.updated || "").split("-").reverse().join("/"))}, à partir de ce que tu m'as dit et de ce que tu fais dans l'appli. Revu chaque dimanche.</p>` : ""}
    `;
    const hn = root.querySelector("#hnote");
    root.querySelectorAll(".hcell").forEach(b => b.onclick = () => {
      hn.hidden = false;
      hn.innerHTML = `<b>${esc(b.dataset.s)}</b> · ${LABELS[+b.dataset.v]}<p>${esc(b.dataset.n || "")}</p>`;
      hn.scrollIntoView({ block: "nearest", behavior: "smooth" });
    });
  }
  window.PORTRAIT = { view };
})();
