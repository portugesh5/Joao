// Évolution des compagnons de l'archipel : node tests/evolution.e2e.js (serveur : python3 -m http.server 8151)
const { chromium } = require("playwright"); let fail = 0; const ok = (c, m) => { console.log((c ? "✓ " : "✗ ") + m); if (!c) fail++; };
(async () => {
  const b = await chromium.launch(), p = await (await b.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: "block" })).newPage(), errs = []; p.on("pageerror", e => errs.push(e.message));
  await p.route(u => !/localhost/.test(u.host), r => r.abort()); await p.goto(process.env.URL || "http://localhost:8151/"); await p.waitForTimeout(2500);
  // n grades réussis, leçons faites, notions révisées `step` fois, forme de départ fm
  const st = (cid, n, step, fm = 0) => p.evaluate(([cid, n, step, fm]) => { const a = APP.store.arena, g = CURSUS[cid].grades; a.exams = {}; a.done = {}; a.rev = {}; a.isle = { [cid]: { w: 0, fm } };
    g.slice(0, n).forEach(x => { a.exams[x.key] = { d: APP.today, s: 10 }; x.lessons.forEach(l => { a.done[l.id] = 1; a.rev[l.id] = { due: "2099-01-01", step }; }); }); const s = ISLES.state(cid); return s.form + (s.master ? "M" : ""); }, [cid, n, step, fm]);
  ok(await st("sql", 0, 0) === "0", "aucun grade : bébé"); ok(await st("sql", 1, 0) === "0", "1 grade sans révision : encore bébé (règle v7.2)"); ok(await st("sql", 1, 2) === "1", "1 grade révisé : 2e forme");
  ok(await st("sql", 2, 2) === "2", "2 grades révisés : forme finale"); ok(await st("sql", 3, 0) === "2", "3 grades : forme finale, pas encore légendaire"); ok(await st("jp", 2, 0) === "1", "langue, 2 grades : 2e forme"); ok(await st("sql", 0, 0, 2) === "2", "une forme gagnée ne se perd jamais");
  ok(await st("sql", 2, 0) === "1", "2 grades sans révision : 2e forme (le cas de João)");
  await p.evaluate(() => { APP.close(); ISLES.open("sql"); }); await p.waitForTimeout(500);
  ok(/Évolution/.test(await p.locator(".mfx").textContent().catch(() => "")), "l'évolution est annoncée"); const t = await p.locator("#sheet-body").textContent(); ok(/forme finale/.test(t) && /ou le grade Master/.test(t), "la fiche dit ce qu'il manque");
  if (process.env.SHOT) { await p.waitForTimeout(4000); await p.screenshot({ path: process.env.SHOT }); }
  await p.evaluate(() => { document.querySelectorAll(".mfx").forEach(e => e.remove()); APP.close(); ISLES.open("sql"); }); await p.waitForTimeout(400); ok(await p.locator(".mfx").count() === 0, "annoncée une seule fois");
  ok(!errs.length, "aucune erreur de page " + errs.join(" | ")); await b.close(); process.exit(fail ? 1 : 0);
})();
