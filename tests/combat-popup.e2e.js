// v9.1 « Combat posé » : node tests/combat-popup.e2e.js  (serveur : python3 -m http.server 8157)
// Pop-up de réponse (juste / faux) → OK → question suivante, au combat sauvage et au Combat du jour ; champs ≥ 16 px ; aucun flash plein écran.
const { chromium } = require("playwright");
const PORT = process.env.PORT || 8157, SHOT = process.env.SHOT || "";
let fail=0;const ok=(c,m)=>{console.log((c?"✓ ":"✗ ")+m);if(!c)fail++};
(async()=>{const b=await chromium.launch();
const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true,serviceWorkers:"block"});
await ctx.route(/cdn\.jsdelivr\.net/,r=>r.abort());
const p=await ctx.newPage();const errs=[];p.on("pageerror",e=>errs.push(e.message));
await p.goto(`http://localhost:${PORT}/`);await p.waitForTimeout(4000);
const theme=t=>p.evaluate(t=>{const B=document.body.classList;B.toggle("th-kit",t==="kit"||t==="neo");B.toggle("th-neo",t==="neo");B.toggle("th-sh",t==="shonen")},t);
const shot=async n=>{if(!SHOT)return;for(const th of ["neo","kit","shonen","encre"]){await theme(th);await p.waitForTimeout(150);await p.screenshot({path:`${SHOT}/popup-${n}-${th}.png`})}await theme("neo")};
await p.evaluate(()=>{const a=ARENA._A();CURSUS.sql.grades[0].lessons.filter(l=>l.lv<=4).forEach(l=>a.done[l.id]=true);APP.save();
  window.__full=0;new MutationObserver(rs=>rs.forEach(r=>r.addedNodes.forEach(n=>{if(n.nodeType===1&&n.parentElement===document.body){const q=n.getBoundingClientRect();if(q.width>=innerWidth*.9&&q.height>=innerHeight*.9&&!n.classList.contains("mfx"))window.__full++}}))).observe(document.body,{childList:true})});
const all=()=>Object.values(CURSUS).flatMap(c=>c.grades.flatMap(g=>[...g.lessons,...(g.drill||[])]));
// question du combat sauvage affichée → sa bonne réponse
const wildQ=()=>p.evaluate(()=>{const t=document.querySelector("#sheet-body .pk-q .task");if(!t)return null;const h=document.querySelector("#sheet-body .pk-q h4");
  const L=Object.values(CURSUS).flatMap(c=>c.grades.flatMap(g=>[...g.lessons,...(g.drill||[])])).filter(l=>l.q===t.textContent&&(!h||l.title===h.textContent));
  const tour=document.querySelector("#sheet-body .pk-q .stype").textContent;return L.length?{ans:L[0].answer,n:L[0].options.length,txt:String(L[0].options[L[0].answer]),tour}:null});
const popInfo=()=>p.evaluate(()=>{const e=document.querySelector("#sheet > .pk-pop");if(!e)return null;const r=e.querySelector(".pk-pop-ok").getBoundingClientRect();
  return {cls:e.className,h:e.querySelector(".pk-pop-h").textContent,a:(e.querySelector(".pk-pop-a")||{}).textContent||"",rev:!!e.querySelector(".rc-rev"),okVis:r.top>=0&&r.bottom<=innerHeight,okTxt:e.querySelector(".pk-pop-ok").textContent.trim()}});

// ---------- 1 Combat sauvage (île SQL) ----------
await p.evaluate(()=>ISLES.battle("sql"));await p.waitForTimeout(500);
let q=await wildQ();ok(!!q,"combat sauvage : question reconnue ("+(q&&q.tour)+")");
await p.tap(`#sheet-body [data-o="${(q.ans+1)%q.n}"]`);await p.waitForTimeout(250);
await p.waitForTimeout(500);
let pi=await popInfo();
ok(pi&&/bad/.test(pi.cls)&&/Pas cette fois/.test(pi.h),"faux : pop-up « ✗ Pas cette fois »");
ok(pi&&pi.a.trim()===q.txt.trim(),"le pop-up donne la bonne réponse (« "+(pi&&pi.a.trim().slice(0,40))+" »)");
ok(pi&&pi.rev,"après une erreur : « Revoir la notion » dans le pop-up");
ok(pi&&pi.okVis&&pi.okTxt==="OK","un seul bouton « OK », visible sans défiler");
ok(await p.evaluate(()=>document.querySelectorAll("#sheet > .pk-pop .btn").length===1),"aucun autre bouton dans le pop-up");
await shot("faux");
const t1=q.tour;
await p.tap("#sheet > .pk-pop .pk-pop-ok");await p.waitForTimeout(400);
ok(!(await p.$("#sheet > .pk-pop")),"OK ferme le pop-up");
q=await wildQ();ok(q&&q.tour!==t1&&/Tour 2/.test(q.tour),"OK passe directement à la question suivante ("+(q&&q.tour)+")");
await p.tap(`#sheet-body [data-o="${q.ans}"]`);await p.waitForTimeout(800);
pi=await popInfo();
ok(pi&&/good/.test(pi.cls)&&/Juste/.test(pi.h)&&!pi.rev,"juste : pop-up « ✓ Juste ! », sans « Revoir la notion »");
await shot("juste");
await p.tap("#sheet > .pk-pop .pk-pop-ok");await p.waitForTimeout(400);
q=await wildQ();ok(q&&/Tour 3/.test(q.tour),"OK → tour 3");
// on finit le combat : OK mène à la fin
for(let k=0;k<20;k++){q=await wildQ();if(!q)break;await p.tap(`#sheet-body [data-o="${q.ans}"]`);await p.waitForTimeout(700);await p.tap("#sheet > .pk-pop .pk-pop-ok");await p.waitForTimeout(350)}
ok(await p.evaluate(()=>!!document.querySelector("#sheet-body .result")&&!document.querySelector("#sheet > .pk-pop")),"le dernier OK mène à la fin du combat");
await p.evaluate(()=>APP.close());

// ---------- 2 Combat du jour ----------
await p.evaluate(()=>{const a=ARENA._A();a.dretry=[];a.rev=a.rev||{};CURSUS.sql.grades[0].lessons.filter(l=>l.lv<=4).forEach(l=>a.rev[l.id]={due:APP.today,step:0});APP.store.daily=null;DAILY.run()});await p.waitForTimeout(500);
const dq=()=>p.evaluate(()=>{const D=APP.store.daily,it=D.q[D.i];if(!it||!document.querySelector("#sheet-body .dfight"))return null;const id=it.ref.split(":").slice(1).join(":");
  const l=Object.values(CURSUS).flatMap(c=>c.grades.flatMap(g=>[...g.lessons,...(g.drill||[])])).find(x=>x.id===id)||(window.CASES||[]).find(x=>x.id===id);
  const txt=[...document.querySelectorAll("#sheet-body [data-o]")].map(b=>b.textContent);
  const opts=l?l.options:null;return {i:D.i,ans:l?l.answer:0,n:opts?opts.length:txt.length,st:document.querySelector("#sheet-body .stype").textContent,txt:opts?String(opts[l.answer]):""}});
let d=await dq();ok(!!d,"Combat du jour : 1re question ("+(d&&d.st)+")");
await p.tap(`#sheet-body [data-o="${(d.ans+1)%d.n}"]`);await p.waitForTimeout(800);
pi=await popInfo();
ok(pi&&/bad/.test(pi.cls)&&pi.a.trim()===d.txt.trim(),"faux : pop-up avec la bonne réponse");
ok(pi&&pi.okVis&&pi.okTxt==="OK","bouton OK visible");
await p.tap("#sheet > .pk-pop .pk-pop-ok");await p.waitForTimeout(400);
let d2=await dq();ok(d2&&d2.i===d.i+1,"OK → question suivante du Combat du jour ("+(d2&&d2.st)+")");
await p.tap(`#sheet-body [data-o="${d2.ans}"]`);await p.waitForTimeout(800);
pi=await popInfo();ok(pi&&/good/.test(pi.cls),"juste : pop-up « ✓ Juste ! »");
await p.tap("#sheet > .pk-pop .pk-pop-ok");await p.waitForTimeout(400);
ok((await dq()||{}).i===d2.i+1,"OK → question suivante");
await p.evaluate(()=>APP.close());

// ---------- 3 Champs de saisie ≥ 16 px (pas de zoom iOS) ----------
const sql=await p.evaluate(()=>{const g=CURSUS.sql.grades.find(g=>g.lessons.some(l=>!l.quiz&&l.starter));if(!g)return null;const l=g.lessons.find(l=>!l.quiz&&l.starter);const f=ARENA.findLesson(l.id);ARENA.openLesson(f.k,f.i,null,null,{review:true});return l.id});
await p.waitForTimeout(300);
const fs=await p.evaluate(()=>[...document.querySelectorAll("textarea,input:not([type=checkbox]):not([type=radio])")].map(e=>[e.id||e.className,parseFloat(getComputedStyle(e).fontSize)]));
ok(sql&&fs.some(x=>x[0]==="code"),"leçon SQL à écrire ouverte ("+sql+")");
ok(fs.length&&fs.every(x=>x[1]>=16),"tous les champs à 16 px ou plus : "+fs.map(x=>x[0]+" "+x[1]).join(", "));
const vp=await p.evaluate(()=>document.querySelector("meta[name=viewport]").content);
ok(!/maximum-scale|user-scalable=no/.test(vp),"le zoom de la page reste permis ("+vp+")");
await p.evaluate(()=>APP.close());
await p.evaluate(()=>COURS.open("sql",0));await p.waitForTimeout(600);
const cf=await p.evaluate(()=>[...document.querySelectorAll(".cr-code")].map(e=>parseFloat(getComputedStyle(e).fontSize)));
ok(cf.length&&cf.every(x=>x>=16),"Cours : éditeurs à 16 px ("+cf.join(", ")+")");
await p.evaluate(()=>APP.close());

// ---------- 4 Pas de flash plein écran, décor figé sous la feuille ----------
ok(await p.evaluate(()=>window.__full===0),"aucun flash plein écran pendant les combats");
await p.evaluate(()=>ISLES.battle("sql"));await p.waitForTimeout(400);
ok(await p.evaluate(()=>getComputedStyle(document.querySelector("#app"),"::before").animationPlayState==="paused"),"feuille ouverte : le ciel animé derrière est figé");
await p.evaluate(()=>APP.close());
ok(errs.length===0,"zéro erreur de page "+(errs.join(" | ")));
await b.close();console.log(fail?`${fail} échec(s)`:"tout est vert");process.exit(fail?1:0)})();
