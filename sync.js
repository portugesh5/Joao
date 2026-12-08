// Lien entre l'appli et Claude, via un dépôt GitHub PRIVÉ (par défaut portugesh5/joao-data).
// L'appli écrit journal.json (tes notes, ta progression, ce que tu utilises).
// Claude écrit status.json (son mot, l'état de ton CV, ses propositions) que l'appli affiche.
// Le jeton reste uniquement sur l'appareil, jamais dans le dépôt public.
(() => {
  const APP = window.APP, S = APP.store;
  const KEY = "joao-sync";
  const esc = s => String(s ?? "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  const cfg = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
  const setCfg = c => { try { localStorage.setItem(KEY, JSON.stringify(c)); } catch {} };
  const enc = t => btoa(unescape(encodeURIComponent(t)));
  const dec = b => decodeURIComponent(escape(atob(b.replace(/\n/g, ""))));

  async function gh(path, opt = {}) {
    const c = cfg();
    return fetch(`https://api.github.com/repos/${c.repo}/contents/${path}`, {
      ...opt, cache: "no-store",
      headers: { Authorization: `Bearer ${c.token}`, Accept: "application/vnd.github+json", ...(opt.headers || {}) }
    });
  }
  async function getFile(path) {
    const r = await gh(path);
    if (r.status === 404) return null;
    if (!r.ok) throw new Error("GitHub " + r.status);
    const j = await r.json();
    return { sha: j.sha, text: dec(j.content) };
  }
  async function putFile(path, text, sha, msg) {
    const r = await gh(path, { method: "PUT", body: JSON.stringify({ message: msg, content: enc(text), ...(sha ? { sha } : {}) }) });
    if (r.status === 409 || r.status === 422) { const f = await getFile(path); return putFile(path, text, f && f.sha, msg); }
    if (!r.ok) throw new Error("GitHub " + r.status);
    return (await r.json()).content.sha;
  }

  let timer, busy = false, sha = null;
  async function push() {
    const c = cfg();
    if (!c.token || busy) return;
    busy = true;
    try {
      if (!sha) { const f = await getFile("journal.json"); sha = f && f.sha; }
      const data = { ...S }; delete data.status;
      sha = await putFile("journal.json", JSON.stringify(data, null, 1), sha, "journal : mise à jour depuis l'appli");
      c.last = new Date().toISOString(); delete c.err; setCfg(c);
    } catch (e) { sha = null; c.err = e.message; setCfg(c); }
    finally { busy = false; }
  }
  const schedule = () => { clearTimeout(timer); timer = setTimeout(push, 4000); };
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden" && timer) { clearTimeout(timer); push(); } });

  // Poids d'un état : ce qui ne fait que grandir (XP, leçons, combats, notes, jours actifs, techniques).
  function weight(x) {
    const ar = x.arena || {}, xp = ar.xp || {};
    return (xp.data || 0) + (xp.build || 0) + (xp.ia || 0) + 5 * Object.keys(ar.done || {}).length + 3 * (ar.wins || 0) + 3 * (ar.stage || 0)
      + 10 * (x.notes || []).length + 2 * Object.keys(x.days || {}).length + 5 * Object.keys((x.aiki && x.aiki.st) || {}).length;
  }

  // Au démarrage : récupère le journal le plus récent (autre appareil) et le mot de Claude.
  async function start() {
    const c = cfg();
    if (!c.token) return;
    try {
      const j = await getFile("journal.json");
      if (j) {
        sha = j.sha;
        const remote = JSON.parse(j.text);
        // On ne remplace jamais une progression plus riche par une plus pauvre (ex. un nouvel appareil vide).
        if ((remote._ts || 0) > (S._ts || 0) && weight(remote) >= weight(S)) { Object.keys(S).forEach(k => delete S[k]); Object.assign(S, remote); APP.saveLocal(); APP.refresh(); }
        else if (weight(S) > weight(remote)) schedule();
      }
      const st = await getFile("status.json");
      if (st) { S.status = JSON.parse(st.text); APP.saveLocal(); APP.refresh(); }
      delete c.err; setCfg(c);
    } catch (e) { c.err = e.message; setCfg(c); }
  }

  // État de la connexion (onglet Infos, ligne repliable)
  function panel(el) {
    const c = cfg(), st = S.status;
    if (!c.token) {
      el.innerHTML = `
        <div class="claudebox">
          <h4>Connecte l'appli à Claude</h4>
          <p>Pour que je lise tes notes, ta progression et ce que tu utilises, l'appli les envoie dans ton dépôt GitHub privé.</p>
          <input id="repo" value="${esc(c.repo || "portugesh5/joao-data")}" autocomplete="off" aria-label="Dépôt privé">
          <input id="tok" type="password" placeholder="Colle ton jeton GitHub ici" autocomplete="off" aria-label="Jeton GitHub">
          <button class="btn" id="link">Connecter</button>
          <p class="note" id="lmsg">Le jeton reste sur cet appareil uniquement.</p>
        </div>`;
      el.querySelector("#link").onclick = async () => {
        const repo = el.querySelector("#repo").value.trim(), token = el.querySelector("#tok").value.trim();
        const msg = el.querySelector("#lmsg");
        if (!repo || !token) return msg.textContent = "Il manque le dépôt ou le jeton.";
        msg.textContent = "Vérification…";
        try {
          const r = await fetch(`https://api.github.com/repos/${repo}`, { headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" } });
          if (!r.ok) throw new Error(r.status === 404 ? "dépôt introuvable ou jeton sans accès" : "erreur " + r.status);
          const j = await r.json();
          if (!j.private) throw new Error("ce dépôt est public : utilise un dépôt privé");
          setCfg({ repo, token });
          await start(); await push();
          panel(el);
        } catch (e) { msg.textContent = "Échec : " + e.message; }
      };
      return;
    }
    el.innerHTML = `<p class="syncline">${c.err ? "⚠️ Synchro : " + esc(c.err) : c.last ? "✓ Synchro OK · " + new Date(c.last).toLocaleString("fr-BE") : "Synchro en attente"} · dépôt ${esc(c.repo || "")}
      · <a href="#" id="unlink">déconnecter</a></p>`;
    el.querySelector("#unlink").onclick = e => { e.preventDefault(); setCfg({ repo: c.repo }); panel(el); APP.refresh(true); };
  }
  // Message de Claude (onglet Infos) : le topo de status.json et les propositions Oui / Non / Plus tard (réponses dans answers).
  function message(el) {
    const st = S.status, props = (st && st.proposals) || [];
    S.answers = S.answers || {};
    if (!cfg().token && !st) { el.innerHTML = `<div class="claudebox"><p class="fsub">Connecte la synchro (en bas de cette page) pour recevoir mon mot et mes propositions.</p></div>`; return; }
    el.innerHTML = `
      <div class="claudebox on">
        <div class="cbhead"><span class="kanji" style="--c:var(--accent)">話</span><div><h4>Le mot de Claude</h4>
          <p class="fsub">${st && st.updated ? "Mis à jour le " + esc(st.updated.split("-").reverse().join("/")) : "Rien encore : mon premier passage arrive bientôt."}</p></div></div>
        ${st && st.topo ? `<p class="topo">${esc(st.topo).replace(/\n/g, "<br>")}</p>` : ""}
        ${props.length ? `<p class="fsub" style="margin-top:10px">Mes propositions : ta réponse décide.</p>` : ""}
        ${props.map(p => `<div class="prop"><p>${esc(p.text)}</p>
          <div class="pbtn">${["Oui", "Non", "Plus tard"].map(v => `<button class="opt ${S.answers[p.id] === v ? "ok" : ""}" data-p="${esc(p.id)}" data-v="${v}">${v}</button>`).join("")}</div></div>`).join("")}
      </div>`;
    el.querySelectorAll("[data-p]").forEach(b => b.onclick = () => { S.answers[b.dataset.p] = b.dataset.v; APP.track("answer:" + b.dataset.p); APP.save(); message(el); });
  }

  window.SYNC = { schedule, push, start, panel, message, connected: () => !!cfg().token };
  start();
})();
