// Revue du 2026-12-20 : entraînement d'examen du japonais niveau 1 et dictée de l'entretien : node tests/revue20.e2e.js  (serveur : python3 -m http.server 8159)
const { chromium } = require("playwright");
let fail=0;const ok=(c,m)=>{console.log((c?"✓ ":"✗ ")+m);if(!c)fail++};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
const p=await ctx.newPage();const errs=[];p.on("pageerror",e=>errs.push(e.message));
await p.goto("http://localhost:8159/");await p.waitForTimeout(4000);
ok(await p.evaluate(()=>CURSUS.jp.grades[0].drill.length)>=12,"vjp1 a son entraînement inédit");
await p.evaluate(()=>{const g=CURSUS.jp.grades[0];const a=APP.store.arena;a.done=a.done||{};g.lessons.forEach(l=>a.done[l.id]=1);a.examTry=a.examTry||{};a.examTry[g.key]=APP.today;APP.save()});
await p.evaluate(()=>ARENA.openVoie('jp'));await p.waitForTimeout(900);
const dr=p.locator("#sheet-body #drill");ok(await dr.count()>0,"bouton 🥋 entraînement visible");
if(await dr.count()){await dr.click();await p.waitForTimeout(600);
  const t=await p.locator("#sheet-body").textContent();ok(/Entraînement/.test(t),"l'entraînement s'ouvre");
  await p.locator("#sheet-body [data-o]").first().click();await p.waitForTimeout(300);
  ok(await p.locator("#sheet-body #fb .note").count()>0,"correction affichée");}
await p.evaluate(()=>DAILY.interview());await p.waitForTimeout(500);
ok(await p.locator("#sheet-body #iqmic").count()===1,"bouton de dictée dans l'entretien");
await p.locator("#sheet-body #iqmic").click();await p.waitForTimeout(400);
ok(await p.locator("#sheet-body #iqmicn").isVisible()||/Arrêter/.test(await p.locator("#sheet-body #iqmic").textContent()),"la dictée démarre ou renvoie au micro du clavier");
ok(errs.length===0,"zéro erreur "+errs.join(" | "));
console.log(fail?fail+" échec(s)":"OK");await b.close();process.exit(fail?1:0)})();
