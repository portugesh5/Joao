// v9.0 « Reconnaître » (heuristique de Nielsen : reconnaître plutôt que se souvenir, demandé par João le 2026-12-20).
// En révision (combat sauvage, Combat du jour, révisions dues), la question porte un rappel discret de son contexte :
// la voie, le niveau et le jour où tu l'as vue, sans jamais donner la réponse. Après une erreur, « 📖 Revoir la notion »
// déplie la notion sur place (la fiche du Cours du niveau, sinon le rappel de la leçon) sans quitter le combat.
// En langue : pour un mot, la phrase de la leçon où il est apparu, jamais sa traduction avant la réponse (v7.9).
// Rien n'est stocké, aucune récompense ni règle d'examen ne change (l'examen reste sans aide : rien n'est branché dessus).
(() => {
  const esc = s => String(s ?? "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  const CU = () => window.CURSUS || {};
  const A = () => (window.ARENA && window.ARENA._A) ? window.ARENA._A() : {};
  const short = c => String((c && c.name) || "").replace(/^Voie (du |de l'|des |de la |de )/, "").replace(/^./, x => x.toUpperCase());
  const isLang = cid => cid === "nl" || cid === "jp" || !!(CU()[cid] || {}).lang;

  // Index paresseux : leçon (par id et par objet), exercices d'entraînement (par objet), mots des langues.
  let IDX = null, OBJ = null, WORD = null;
  function index() {
    if (IDX) return;
    IDX = new Map(); OBJ = new WeakMap(); WORD = new Map();
    for (const cid of Object.keys(CU())) {
      const c = CU()[cid];
      (c.grades || []).forEach((g, gi) => {
        (g.lessons || []).forEach(l => {
          const r = { cid, c, g, gi, l, lv: l.lv };
          if (l.id) IDX.set(l.id, r); OBJ.set(l, r);
          (l.words || []).forEach(w => { if (w && w.w) { const k = cid + "|" + w.w; if (!WORD.has(k)) WORD.set(k, []); WORD.get(k).push(r); } });
        });
        (g.drill || []).forEach(l => OBJ.set(l, { cid, c, g, gi, l, drill: true }));
      });
    }
  }
  // Le premier jour où la leçon a été ouverte (usage « lesson:<id> »), sinon null.
  function seenDay(id) {
    const U = (window.APP && window.APP.store.usage) || {};
    for (const d of Object.keys(U).sort()) if (U[d] && U[d]["lesson:" + id]) return d;
    return null;
  }
  function dayLabel(d) {
    if (!d) return "";
    const t = window.APP.today, diff = Math.round((new Date(t + "T12:00:00") - new Date(d + "T12:00:00")) / 864e5);
    if (diff <= 0) return "Vu aujourd'hui";
    if (diff === 1) return "Vu hier";
    return `Vu le ${d.slice(8, 10)}/${d.slice(5, 7)}`;
  }
  // D'où vient la question : null si c'est une question neuve (rien à rappeler).
  function info(l, cid) {
    if (!l) return null;
    index();
    const a = A(), done = a.done || {};
    const wm = /^w[12]:(.+)$/.exec(l.id || "");
    if (l.word && wm) {
      const L = (WORD.get(cid + "|" + wm[1]) || []).slice().sort((x, y) => (done[y.l.id] ? 1 : 0) - (done[x.l.id] ? 1 : 0));
      const r = L[0]; if (!r) return null;
      return { ...r, word: wm[1], dir: l.id[1], day: seenDay(r.l.id) };
    }
    const r = OBJ.get(l) || (l.id && IDX.get(l.id));
    if (!r) return null;
    if (r.drill) return { ...r, day: null };
    if (!done[r.l.id]) return null;
    return { ...r, day: seenDay(r.l.id) };
  }
  const norm = s => " " + String(s || "").toLowerCase().replace(/\.\.\.|…|[!?.,;:«»"'’()。、！？「」~〜]/g, " ").replace(/\s+/g, " ").trim() + " ";
  // La phrase d'une leçon DÉJÀ vue qui contient le mot (la leçon d'origine d'abord). Latin : mot entier ; japonais : sous-chaîne.
  function sentenceFor(I) {
    const done = A().done || {}, jp = I.cid === "jp", k = jp ? norm(I.word).trim() : norm(I.word);
    if (k.trim().length < 2) return null;
    const L = [I.l, ...(CU()[I.cid].grades || []).flatMap(g => g.lessons)].filter(x => x.ex && (x === I.l || done[x.id]));
    return L.find(x => norm(x.ex).includes(k)) || null;
  }
  // Rappel de contexte au-dessus de la question. En langue : jamais le nom du niveau ni le titre de la leçon (= indice de traduction).
  function ctx(l, cid) {
    const I = info(l, cid); if (!I) return "";
    const lang = isLang(I.cid), lvl = I.lv ? `niv. ${I.lv}` : "";
    const lvName = !lang && I.lv && I.g.levels ? I.g.levels[I.lv - 1] : "";
    const where = [`${short(I.c)} ${I.g.name}`, lvl].filter(Boolean).join(" · ");
    const head = I.drill ? `Question d'entraînement · ${short(I.c)} ${I.g.name}` : `${I.word ? (I.day ? "Mot " + dayLabel(I.day).toLowerCase() : "Mot déjà vu") : (dayLabel(I.day) || "Déjà vu")} · ${where}`;
    let sent = "";
    // Le mot (sens) : la phrase de la leçon où il est apparu, si elle le contient. Pas dans l'autre sens (elle donnerait la réponse).
    const X = I.word && I.dir === "1" ? sentenceFor(I) : null;
    if (X) sent = `<span class="rc-ex">Vu dans : « ${esc(X.ex)} »${X.exr ? ` <small>${esc(X.exr)}</small>` : ""}</span>`;
    return `<div class="rc-ctx" data-rc="${esc(I.cid)}"><span class="rc-t"><span class="rc-k" aria-hidden="true">🔁</span> ${esc(head)}${lvName ? ` <i>${esc(lvName)}</i>` : ""}</span>${sent}</div>`;
  }
  // « 📖 Revoir la notion » après une erreur : se déplie sur place, le combat continue. opt.noBase = le rappel est déjà à l'écran.
  function review(l, cid, opt) {
    opt = opt || {};
    index();
    const wm = /^w[12]:(.+)$/.exec((l && l.id) || "");
    let r = l && (OBJ.get(l) || (l.id && IDX.get(l.id)));
    if (!r && l && l.word && wm) r = (WORD.get(cid + "|" + wm[1]) || [])[0];
    if (!r) return "";
    const lang = isLang(r.cid), V = (window.COURS_DATA || {})[r.cid];
    const F = !lang && r.gi === 0 && V && (V.fiches || []).find(f => f.lv === r.lv);
    let body = "";
    if (F) {
      const e = (F.ex || [])[0];
      const out = e && e.out ? (e.out.text != null ? e.out.text : e.out.cols ? [e.out.cols.join(" | "), ...(e.out.rows || []).slice(0, 4).map(x => x.map(v => v == null ? "NULL" : v).join(" | "))].join("\n") : "") : "";
      body = `<div class="rc-h">学 Cours · ${esc(F.t)}</div><div>${esc(F.idea)}</div>${F.pont ? `<div class="fsub">${esc(F.pont)}</div>` : ""}${e ? `<pre class="codeblk">${esc(e.c)}</pre>${out ? `<pre class="codeblk want">${esc(out)}</pre>` : ""}${e.n ? `<div class="fsub">${esc(e.n)}</div>` : ""}` : ""}<div class="fsub">La fiche entière t'attend dans 学 Cours.</div>`;
    } else {
      const src = r.l, lvName = r.g.levels && r.lv ? r.g.levels[r.lv - 1] : "";
      if (src.base && !opt.noBase) body += `<div>${esc(src.base)}</div>`;
      if (lang && src.ex && (l.word || src !== l)) body += `<div class="word lx">${esc(src.ex)}</div>${src.exr ? `<div class="fsub" style="text-align:center">${esc(src.exr)}</div>` : ""}${src.title ? `<div class="fsub" style="text-align:center">= ${esc(src.title)}</div>` : ""}`;
      if (!body) return "";
      body = `<div class="rc-h">${esc(short(r.c))} ${esc(r.g.name)}${r.lv ? ` · niveau ${r.lv}` : ""}${lvName ? ` · ${esc(lvName)}` : ""}</div>` + body;
    }
    return `<details class="rc-rev"><summary>📖 Revoir la notion</summary><div class="rc-body">${body}</div></details>`;
  }
  window.RECALL = { ctx, review, info };
})();
