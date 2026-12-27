// Revue du 2026-12-27 : Reprise express du Combat du jour après une pause, 2 cas DORA / Solvency II : node tests/revue27.e2e.js  (serveur : python3 -m http.server 8161)
const { chromium } = require("playwright");
let fail=0;const ok=(c,m)=>{console.log((c?"✓ ":"✗ ")+m);if(!c)fail++};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
const p=await ctx.newPage();const errs=[];p.on("pageerror",e=>errs.push(e.message));
await p.goto("http://localhost:8161/");await p.waitForTimeout(4000);
ok(await p.evaluate(()=>CASES.length)===50,"50 cas de mission");
ok(await p.evaluate(()=>CASES.some(c=>/2025\/301/.test(c.explain))&&CASES.some(c=>/Solvency II/.test(c.title))),"cas DORA et Solvency II présents");
const mk=gap=>p.evaluate(g=>{const S=APP.store,d=new Date(APP.today);d.setDate(d.getDate()-g);const k=d.toISOString().slice(0,10);
  S.days={};S.days[k]=["code"];S.usage={};const a=S.arena;a.done=a.done||{};CURSUS.py.grades[0].lessons.slice(0,6).forEach(l=>a.done[l.id]=1);delete S.daily;APP.save();
  const h=DAILY.card();return {n:S.daily.q.length,ex:S.daily.ex||0,h}},gap);
let r=await mk(5);ok(r.ex===4&&r.n<=4&&/Reprise express/.test(r.h),"pause de 4 jours : reprise express ("+r.n+" questions)");
r=await mk(1);ok(!r.ex&&r.n>4&&!/Reprise express/.test(r.h),"veille active : combat normal ("+r.n+" questions)");
r=await mk(5);await p.evaluate(()=>DAILY.run(()=>{}));await p.waitForTimeout(700);
ok(/1\/4|1\/3/.test(await p.locator("#sheet-body").textContent()),"le combat express se lance");
await p.evaluate(()=>APP.close());
for(const [cid,label] of [["sql","voie SQL"],["jp","voie japonais"]]){await p.evaluate(c=>ARENA.openVoie(c),cid);await p.waitForTimeout(700);ok(await p.locator("#sheet-body").textContent().then(t=>t.length>50),label+" s'ouvre");await p.evaluate(()=>APP.close());}
for(const v of ["combat","moi","cours","page"]){await p.evaluate(v=>APP.go?APP.go(v):TOME.go(v),v).catch(()=>{});await p.waitForTimeout(600);}
ok(errs.length===0,"zéro erreur "+errs.join(" | "));
console.log(fail?fail+" échec(s)":"OK");await b.close();process.exit(fail?1:0)})();
