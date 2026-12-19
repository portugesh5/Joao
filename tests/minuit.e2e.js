// Revue du 2026-12-19 : passage à minuit et démarrage hors ligne : node tests/minuit.e2e.js  (serveur : python3 -m http.server 8141)
const { chromium } = require("playwright");
let fail=0;const ok=(c,m)=>{console.log((c?"✓ ":"✗ ")+m);if(!c)fail++};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:844}});const p=await ctx.newPage();const errs=[];p.on("pageerror",e=>errs.push(e.message));
await p.clock.install({time:new Date("2026-12-19T23:59:20")});
await p.goto("http://localhost:8141/");await p.waitForTimeout(3000);
const d0=await p.evaluate(()=>APP.today);
await p.clock.fastForward("02:00");await p.waitForTimeout(3000);
const d1=await p.evaluate(()=>APP.today);ok(d0==="2026-12-19"&&d1==="2026-12-20","minuit : l'appli passe au nouveau jour ("+d0+" → "+d1+")");
// hors ligne après une visite
const p2=await ctx.newPage();await p2.goto("http://localhost:8141/");await p2.waitForTimeout(5000);
await p2.reload();await p2.waitForTimeout(3000);
await ctx.setOffline(true);await p2.reload();await p2.waitForTimeout(3000);
ok(await p2.evaluate(()=>!!window.APP),"hors ligne : l'appli démarre");
ok(errs.length===0,"zéro erreur "+errs.join(" | "));console.log(fail?fail+" échec(s)":"OK");await b.close()})();
