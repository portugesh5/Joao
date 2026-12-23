// Bouton « précédent » du téléphone : node tests/retour.e2e.js (serveur : python3 -m http.server 8151)
const { chromium } = require("playwright"); let fail = 0; const ok = (c, m) => { console.log((c ? "✓ " : "✗ ") + m); if (!c) fail++; };
const mk = async (url, init) => { const b = await chromium.launch(), x = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, reducedMotion: "reduce", serviceWorkers: "block" }), p = await x.newPage(), errs = []; p.on("pageerror", e => errs.push(e.message)); await p.route(u => !/localhost/.test(u.host), r => r.abort()); if (init) await p.addInitScript(init); await p.goto("about:blank"); await p.goto(url); await p.waitForTimeout(2800);
  const w = ms => p.waitForTimeout(ms), back = async (ms = 500) => { await p.evaluate(() => history.back()).catch(() => {}); await w(ms); }, tap = async s => { await p.locator(s).first().tap({ timeout: 5000 }); await w(1300); }, on = () => p.url().startsWith("http"); return { b, p, errs, w, back, tap, on }; };

(async () => {
  const { b, p, errs, w, back, tap, on } = await mk(process.env.URL || "http://localhost:8151/");
  const cur = () => p.evaluate(() => TOME.cur), sheet = () => p.evaluate(() => !document.querySelector("#sheet").hidden), shut = async () => { await p.evaluate(() => APP.close()); await w(100); }, txt = () => p.evaluate(() => document.querySelector("#sheet-body").textContent);
  await p.evaluate(() => { const S = APP.store; S.dailyPop = APP.today; APP.goTab("page"); }); await shut(); await w(1200);
  await tap('.t-nav [data-t="combat"]'); await shut(); await tap('.t-nav [data-t="cours"]'); await tap('.t-nav [data-t="moi"]');
  await back(); ok(await cur() === "cours", "Moi → précédent = Cours"); await back(); ok(await cur() === "combat", "2e précédent de suite = Combat"); await shut(); await back(); ok(await cur() === "page", "3e = La page"); ok(on(), "toujours dans l'appli");
  await tap('.t-nav [data-t="cours"]'); await tap(".cr-f"); ok(await sheet(), "une fiche est ouverte"); await back(); ok(!(await sheet()) && await cur() === "cours", "précédent ferme la fiche, reste sur Cours");
  await tap(".cr-f"); await tap(".sheet-close"); await w(900); await back(); ok(await cur() === "page", "fiche fermée à la main : pas de précédent « dans le vide »");
  await p.evaluate(() => ISLES.open("sql")); await w(200); await tap("#ivoie"); const v = await txt(); await p.evaluate(() => document.querySelector("#sheet-body [data-l]:not(.locked)").click()); await w(300); await tap("#sheet-body h3"); ok(await txt() !== v, "une leçon est ouverte depuis la voie");
  await back(); ok(await sheet() && await p.locator("#sheet-body [data-l]").count() > 0, "leçon → précédent = sa voie"); await back(); ok(await p.locator("#ivoie").count() === 1, "voie → précédent = son île"); await back(); ok(!(await sheet()), "île → précédent = l'écran d'avant");
  await p.evaluate(() => { const L = CURSUS.sql.grades[0].lessons || []; L.slice(0, 6).forEach(l => { APP.store.arena.done[l.id] = 1; }); ISLES.battle("sql"); }); await w(500); await tap(".pk-field"); ok(await p.locator(".pk-field").count() === 1, "un combat est en cours");
  await back(); ok(await sheet() && (await p.locator("#rt-toast").textContent()).includes("combat"), "en combat, 1er précédent = un simple avertissement"); await back(); ok(!(await sheet()), "2e précédent = quitte le combat"); await w(2700);
  await p.evaluate(() => APP.goTab("page")); await tap(".t-ctx"); const h = await p.evaluate(() => RETOUR.state); ok(h.H === 1 && !h.stack.length, "à l'accueil : un seul cran");
  await back(); ok(on() && (await p.locator("#rt-toast").textContent()).includes("quitter"), "accueil : avertissement, l'appli reste"); await w(2800); await back(); ok(on(), "après un moment : de nouveau protégé"); await back(700); ok(!on(), "deux fois de suite : on sort vraiment");
  ok(!errs.length, "aucune erreur de page " + errs.join(" | ")); await b.close(); process.exit(fail ? 1 : 0);
})();
