// v10.8 Prêt à poster : node tests/post.e2e.js  (serveur : python3 -m http.server 8151)
const { chromium } = require("playwright");
let fail=0;const ok=(c,m)=>{console.log((c?"✓ ":"✗ ")+m);if(!c)fail++};
(async()=>{const b=await chromium.launch(),ctx=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,serviceWorkers:"block",permissions:["clipboard-read","clipboard-write"]}),p=await ctx.newPage(),errs=[];p.on("pageerror",e=>errs.push(e.message));
await p.route(u=>!/localhost/.test(u.host),r=>r.abort());
await p.goto("http://localhost:8151/");await p.waitForTimeout(2500);
for(const v of ["page","combat","cours","moi"]){await p.evaluate(v=>{APP.close();APP.store.dailyPop=APP.today;TOME.show(v)},v);await p.waitForTimeout(700);}
ok(await p.evaluate(()=>!document.querySelector("#tpost")),"sans post : pas de carte");
await p.evaluate(()=>{APP.store.status=Object.assign({},APP.store.status,{posts:[{id:"post-x",d:"2026-12-31",t:"Line one\nLine two #DataQuality",n:"note"}]});APP.store.moiMode="fiche";TOME.show("moi")});await p.waitForTimeout(500);
ok(await p.evaluate(()=>!!document.querySelector("#tpost")&&/Copier le post/.test(document.querySelector("#tpostcp").textContent)),"carte Prêt à poster affichée");
await p.evaluate(()=>document.querySelector("#tpostcp").click());await p.waitForTimeout(600);
ok(await p.evaluate(()=>!!(APP.store.postCopied||{})["post-x"]),"copie notée");
ok(await p.evaluate(()=>/Copié le/.test(document.querySelector("#tpostcp").textContent)),"bouton passe en Copié");
const clip=await p.evaluate(()=>navigator.clipboard.readText().catch(()=>""));ok(clip==="Line one\nLine two #DataQuality","texte dans le presse-papiers");
for(const t of ["nuit","papier"]){await p.evaluate(t=>{APP.store.theme=t;TOME.init();APP.store.moiMode="fiche";TOME.show("moi")},t);await p.waitForTimeout(400);
 await p.evaluate(()=>document.querySelector("#tpost details").open=true);await p.waitForTimeout(200);
 await p.evaluate(()=>document.querySelector("#tpost").scrollIntoView());await p.screenshot({path:"/tmp/post-"+t+".png"});}
ok(!errs.length,"aucune erreur de page "+errs.join(" | "));await b.close();process.exit(fail?1:0)})();
