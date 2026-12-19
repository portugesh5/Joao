// v8.8 « Reprendre » (effet Zeigarnik) : carte « ↩ Reprendre là où tu t'es arrêté » de La page : node tests/resume.e2e.js  (serveur : python3 -m http.server 8151)
const { chromium } = require("playwright");
const PORT = process.env.PORT || 8151, SHOT = process.env.SHOT || "";
let fail=0;const ok=(c,m)=>{console.log((c?"✓ ":"✗ ")+m);if(!c)fail++};
(async()=>{const b=await chromium.launch();
const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,serviceWorkers:"block"});
await ctx.route(/cdn\.jsdelivr\.net/,r=>r.abort());
const p=await ctx.newPage();const errs=[];p.on("pageerror",e=>errs.push(e.message));
await p.goto(`http://localhost:${PORT}/`);await p.waitForTimeout(4000);
const page=async()=>{await p.evaluate(()=>{APP.close();TOME.show("page")});await p.waitForTimeout(350)};
const card=()=>p.evaluate(()=>{const c=document.querySelector("#tresume");return c?{t:c.querySelector(".t-rs-t").textContent,n:c.querySelector(".t-rs-n").textContent,cta:c.querySelector("#tres").textContent,w:c.querySelector(".t-rs-w").textContent}:null});
const answer=async()=>{const a=await p.evaluate(()=>{const h=document.querySelector("#sheet-body h3").textContent;for(const g of CURSUS.py.grades){const l=g.lessons.find(x=>x.title===h);if(l)return l.answer}return null});
  await p.click(`#sheet-body [data-o="${a}"]`);await p.waitForTimeout(400)};
const L=await p.evaluate(()=>CURSUS.py.grades[0].lessons.slice(0,3).map(l=>({id:l.id,t:l.title,lv:l.lv})));

await page();
ok(!(await card()),"rien d'entamé : pas de carte");

// ---------- 1 Une leçon ouverte, pas finie ----------
await p.evaluate(()=>ARENA.openVoie("py"));await p.waitForTimeout(400);
await p.click('#sheet-body [data-l="0"]');await p.waitForTimeout(400);
await page();
let c=await card();
ok(c&&c.t===L[0].t,"leçon ouverte puis quittée : la carte la montre ("+(c&&c.t)+")");
ok(c&&/0\/3 du niveau 1/.test(c.n)&&/Reprendre la leçon/.test(c.cta),"barre « 0/3 du niveau 1 » et un seul bouton « Reprendre la leçon »");
ok(await p.evaluate(()=>APP.store.resume&&APP.store.resume.k==="lesson"),"mémoire légère store.resume {k, t, at}");
ok(await p.evaluate(()=>document.querySelectorAll(".t-pn.hero").length===1&&!document.querySelector(".t-pn.hero #tresume")),"la case vedette reste unique, la carte est sous les cases");
for(const th of ["neo","shonen","kit","encre"]){
  await p.evaluate(t=>{const B=document.body.classList;B.toggle("th-kit",t==="kit"||t==="neo");B.toggle("th-neo",t==="neo");B.toggle("th-sh",t==="shonen")},th);
  const r=await p.evaluate(()=>{const e=document.querySelector("#tresume"),cs=getComputedStyle(e),bar=getComputedStyle(e.querySelector(".t-rs-bar i"));return {bg:cs.backgroundColor+cs.backgroundImage,h:e.getBoundingClientRect().height,bar:bar.backgroundImage,barc:bar.backgroundColor}});
  ok(r.h>40&&r.h<180&&/gradient|rgb/.test(r.bar+r.barc),`thème ${th} : la carte est rendue (${Math.round(r.h)} px)`);
  if(SHOT&&(th==="neo"||th==="shonen")){await p.evaluate(()=>document.querySelector("#tresume").scrollIntoView({block:"center"}));await p.waitForTimeout(500);await p.screenshot({path:`${SHOT}/resume-${th}.png`})}
}
await p.evaluate(()=>{const B=document.body.classList;B.add("th-kit","th-neo");B.remove("th-sh")});
await p.click("#tres");await p.waitForTimeout(400);
ok(await p.evaluate(t=>!document.querySelector("#sheet").hidden&&document.querySelector("#sheet-body h3").textContent===t,L[0].t),"le bouton mène directement à la leçon");
await answer();
ok(await p.evaluate(id=>!!ARENA._A().done[id]&&!APP.store.resume,L[0].id),"leçon réussie : la mémoire est effacée");
await page();c=await card();
ok(c&&c.t===L[1].t&&/1\/3 du niveau 1/.test(c.n),"niveau entamé (1/3) : la carte propose la leçon suivante du bloc");

// ---------- 2 Fin du bloc : la carte disparaît ----------
await p.click("#tres");await p.waitForTimeout(400);await answer();
await p.evaluate(()=>{APP.close();ARENA.openVoie("py")});await p.waitForTimeout(400);
await p.click('#sheet-body [data-l="2"]');await p.waitForTimeout(400);
await page();c=await card();
ok(c&&c.t===L[2].t&&/2\/3/.test(c.n),"dernière leçon du bloc ouverte : « 2/3 »");
await p.click("#tres");await p.waitForTimeout(400);await answer();
await page();
ok(!(await card()),"bloc fini : plus de carte");

// ---------- 3 Défi de Pratique commencé ----------
const D=await p.evaluate(()=>{const f=COURS_DATA.js.fiches[0];return {t:f.defi.t,sol:f.defi.sol,id:f.defi.id,ft:f.t}});
await p.evaluate(()=>COURS.defi("js",0));await p.waitForTimeout(300);
await page();c=await card();
ok(c&&c.t===D.t&&/Reprendre le défi/.test(c.cta)&&/0\/10 pièces du projet/.test(c.n),"défi ouvert : « Reprendre le défi », 0/10 pièces");
await p.click("#tres");await p.waitForTimeout(400);
ok(await p.evaluate(t=>document.querySelector("#sheet-body h3").textContent.startsWith(t),D.t),"le bouton rouvre le défi");
await p.fill("#sheet-body #dcode",D.sol);await p.click("#sheet-body #dtest");await p.waitForTimeout(1500);
ok(await p.evaluate(id=>!!(APP.store.prat[id]||{}).ok,D.id),"défi réussi (moteur JS local)");
await page();
ok(!(await card()),"défi réussi : plus de carte");

// ---------- 4 Fiche du Cours ouverte ----------
await p.evaluate(()=>COURS.open("js",1));await p.waitForTimeout(300);
await page();c=await card();
ok(c&&/Rouvrir la fiche/.test(c.cta)&&/1\/10/.test(c.n),"fiche ouverte (défi à faire) : « Rouvrir la fiche », 1/10 pièces");
await p.click("#tres");await p.waitForTimeout(400);
ok(await p.evaluate(()=>!!document.querySelector("#sheet-body .cr-sheet .cr-ex")),"le bouton rouvre la fiche");

// ---------- 5 Quand c'est LE prochain pas : dans la case vedette ----------
await p.evaluate(()=>{APP.close();const nx=DAILY.nextStep();let f=null;for(const [cid,cu] of Object.entries(CURSUS))for(const g of cu.grades){const i=g.lessons.findIndex(l=>l.title===nx.s);if(i>=0&&!f)f={k:g.key,i}}
  APP.store.daily={d:APP.today,done:true,win:true,ok:[true],q:[{}]};ARENA.openLesson(f.k,f.i)});await p.waitForTimeout(300);
await page();
const h=await p.evaluate(()=>({n:document.querySelectorAll(".t-pn.hero").length,card:!!document.querySelector("#tresume"),bar:!!document.querySelector(".t-pn.hero .t-rs-in .t-rs-bar"),cta:(document.querySelector(".t-pn.hero #tnext")||{}).textContent||""}));
ok(h.n===1&&!h.card&&h.bar&&/↩ Reprendre la leçon/.test(h.cta),"c'est le prochain pas : la reprise vit dans la case vedette, pas de seconde carte ("+h.cta.trim()+")");
if(SHOT){await p.evaluate(()=>document.querySelector(".t-pn.hero").scrollIntoView({block:"center"}));await p.waitForTimeout(400);await p.screenshot({path:`${SHOT}/resume-hero-neo.png`})}
await p.click(".t-pn.hero #tnext");await p.waitForTimeout(400);
ok(await p.evaluate(()=>!document.querySelector("#sheet").hidden&&!!document.querySelector("#sheet-body [data-o]")),"la case vedette ouvre la leçon directement");

ok(errs.length===0,"zéro erreur de page "+errs.join(" | "));
console.log(fail?fail+" échec(s)":"OK");await b.close();process.exit(fail?1:0)})();
