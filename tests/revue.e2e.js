// Revue du 2026-12-19 : examen ouvert sans gâcher l’essai, double toucher, ✕ en combat : node tests/revue.e2e.js  (serveur : python3 -m http.server 8141)
const { chromium } = require("playwright");
let fail=0;const ok=(c,m)=>{console.log((c?"✓ ":"✗ ")+m);if(!c)fail++};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
const p=await ctx.newPage();const errs=[];p.on("pageerror",e=>errs.push(e.message));
await p.goto("http://localhost:8141/");await p.waitForTimeout(4000);
// examen prêt : toutes les leçons du grade 1 de SQL réussies
await p.evaluate(()=>{const g=CURSUS.sql.grades[0];const a=APP.store.arena;a.done=a.done||{};g.lessons.forEach(l=>a.done[l.id]=1);APP.save()});
const key=await p.evaluate(()=>CURSUS.sql.grades[0].key);
await p.evaluate(()=>ARENA.openVoie('sql',{exam:true}));await p.waitForTimeout(800);
const opts=await p.locator("#sheet-body [data-o]").count();console.log("  options affichées :",opts);
ok(opts>0,"l'examen s'ouvre");
ok(!(await p.evaluate(k=>(APP.store.arena.examTry||{})[k]===APP.today,key)),"ouvrir l'examen ne consomme pas l'essai du jour");
await p.locator("#sheet .sheet-close").tap();await p.waitForTimeout(500);
ok(!(await p.evaluate(k=>(APP.store.arena.examTry||{})[k]===APP.today,key)),"fermer sans répondre : essai toujours dispo");
await p.evaluate(()=>ARENA.openVoie('sql',{exam:true}));await p.waitForTimeout(800);
const q1=await p.locator("#sheet-body .task").textContent();
await p.locator("#sheet-body [data-o]").first().scrollIntoViewIfNeeded();await p.waitForTimeout(400);const bb=await p.locator("#sheet-body [data-o]").first().boundingBox();
await p.touchscreen.tap(bb.x+bb.width/2,bb.y+bb.height/2);await p.waitForTimeout(80);await p.touchscreen.tap(bb.x+bb.width/2,bb.y+bb.height/2);await p.waitForTimeout(500);
ok(await p.evaluate(k=>(APP.store.arena.examTry||{})[k]===APP.today,key),"la 1re réponse consomme l'essai");
const tag=await p.locator("#sheet-body .tagline").textContent();console.log("  ",tag.trim().slice(-8));
ok(/2\/\d+/.test(tag),"double toucher : une seule réponse comptée (on est à la question 2)");
await p.locator("#sheet .sheet-close").tap();await p.waitForTimeout(400);
// ✕ au-dessus du terrain de combat
await p.evaluate(()=>ISLES.battle('sql'));await p.waitForTimeout(1200);
const x=await p.locator("#sheet .sheet-close").boundingBox();
const top=await p.evaluate(([x,y])=>{const e=document.elementFromPoint(x,y);return e&&(e.closest('.sheet-close')?'close':e.className)},[x.x+x.width/2,x.y+x.height/2]);
ok(top==='close',"combat sauvage : le ✕ est touchable ("+top+")");
await p.evaluate(()=>document.querySelector('#sheet-body').scrollTop=200);await p.waitForTimeout(200);
const top2=await p.evaluate(([x,y])=>{const e=document.elementFromPoint(x,y);return e&&(e.closest('.sheet-close')?'close':e.className)},[x.x+x.width/2,x.y+x.height/2]);
ok(top2==='close',"après défilement aussi ("+top2+")");
ok(errs.length===0,"zéro erreur "+errs.join(" | "));
console.log(fail?fail+" échec(s)":"OK");await b.close();process.exit(fail?1:0)})();
