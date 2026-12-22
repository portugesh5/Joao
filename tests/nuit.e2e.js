// v10 « Nuit » et « Papier » : node tests/nuit.e2e.js  (serveur : python3 -m http.server 8151)
const { chromium } = require("playwright");
let fail=0;const ok=(c,m)=>{console.log((c?"✓ ":"✗ ")+m);if(!c)fail++};
(async()=>{const b=await chromium.launch(),ctx=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,serviceWorkers:"block"}),p=await ctx.newPage(),errs=[];p.on("pageerror",e=>errs.push(e.message));
await p.route(u=>!/localhost/.test(u.host),r=>r.abort());
const cls=()=>p.evaluate(()=>document.body.className),bg=()=>p.evaluate(()=>getComputedStyle(document.body).backgroundColor);
await p.goto("http://localhost:8151/");await p.waitForTimeout(2500);await p.evaluate(()=>{APP.close();APP.store.dailyPop=APP.today;TOME.show("page")});await p.waitForTimeout(400);
ok(/th-nu/.test(await cls())&&!/th-day/.test(await cls()),"Nuit par défaut");
ok(await bg()==="rgb(13, 14, 18)","fond noir");
await p.tap("#tsun");await p.waitForTimeout(400);
ok(/th-day/.test(await cls())&&await bg()==="rgb(244, 241, 234)","☀ passe en Papier");
await p.reload();await p.waitForTimeout(2500);await p.evaluate(()=>{APP.close();TOME.show("page")});await p.waitForTimeout(300);
ok(/th-day/.test(await cls()),"le choix est gardé après rechargement");
await p.tap("#tsun");await p.waitForTimeout(300);ok(!/th-day/.test(await cls()),"☾ revient en Nuit");
const seen=[];await p.evaluate(()=>{APP.store.moiMode="fiche";TOME.show("moi")});
for(let i=0;i<6;i++){await p.waitForTimeout(250);await p.evaluate(()=>document.querySelector("#ttheme").click());await p.waitForTimeout(150);seen.push(await p.evaluate(()=>APP.store.theme))}
ok(["nuit","papier","neo","kit","shonen","encre"].every(t=>seen.includes(t)),"les 6 thèmes restent au choix ("+seen.join(", ")+")");
for(const t of ["nuit","papier"]){await p.evaluate(t=>{APP.store.theme=t;APP.store.daily=null;TOME.init();TOME.show("page")},t);await p.waitForTimeout(300);
  const h=await p.evaluate(()=>{const e=document.querySelector(".t-pn.hero"),r=e.getBoundingClientRect(),f=e.querySelector(".t-foe"),t=e.querySelector("h3").getBoundingClientRect(),g=f&&f.getBoundingClientRect(),n=document.createRange();n.selectNodeContents(e.querySelector("h3"));const q=n.getBoundingClientRect();return{d:getComputedStyle(e).backgroundColor!==getComputedStyle(document.querySelector(".t-pn:not(.hero)")).backgroundColor,n:document.querySelectorAll(".t-pn.hero").length,w:r.width,hit:g?q.right>g.left:false,ov:document.documentElement.scrollWidth>innerWidth}});
  ok(h.n===1&&h.w>340&&h.d,t+" : une seule vedette, pleine largeur, couleur à elle");ok(!h.hit,t+" : le titre ne touche pas le monstre");ok(!h.ov,t+" : rien ne dépasse en largeur");
  const k=await p.evaluate(()=>{const e=document.querySelector(".t-cover"),i=e&&e.querySelector(".t-cimg img");return{img:!!i&&i.complete&&i.naturalWidth>0&&i.getBoundingClientRect().height>200&&i.getBoundingClientRect().width>300,h:e&&e.querySelector("h1").textContent,w:e&&e.querySelectorAll(".t-week i").length,now:e&&e.querySelectorAll(".t-week .now").length,page:/Page \d/.test([...document.querySelectorAll("#view h1")].map(x=>x.textContent).join())}});
  ok(k.img&&/^Bon(jour|soir) João$/.test(k.h)&&k.w===7&&k.now===1&&!k.page,t+" : couverture avec João en grand, sa semaine, plus de « Page N »");
  await p.evaluate(()=>document.querySelector('.t-cover [data-en="2"]').click());await p.waitForTimeout(200);ok(await p.evaluate(()=>document.querySelector('.t-cover [data-en="2"]').classList.contains("on")),t+" : l'énergie se choisit sur la couverture");
  await p.evaluate(()=>DAILY.run());await p.waitForTimeout(500);await p.evaluate(()=>document.querySelector("#sheet-body [data-o]").click());await p.waitForTimeout(300);
  const c=await p.evaluate(()=>[...document.querySelectorAll("#sheet-body .opt.ok,#sheet-body .opt.ko")].map(e=>getComputedStyle(e).backgroundColor));
  ok(c.includes("rgb(24, 122, 71)"),t+" : la bonne réponse est verte");await p.evaluate(()=>APP.close())}
ok(!errs.length,"aucune erreur de page "+errs.join(" | "));await b.close();process.exit(fail?1:0)})();
