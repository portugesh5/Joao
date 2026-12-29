// v10.6 « Mes lectures » : node tests/lectures.e2e.js  (serveur : python3 -m http.server 8163). Données fictives, jamais les vraies.
const { chromium } = require("playwright");
let fail=0;const ok=(c,m)=>{console.log((c?"✓ ":"✗ ")+m);if(!c)fail++};
(async()=>{const b=await chromium.launch(),p=await (await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,serviceWorkers:"block"})).newPage(),errs=[];p.on("pageerror",e=>errs.push(e.message));
await p.route(u=>!/localhost/.test(u.host),r=>r.abort());await p.goto("http://localhost:8163/");await p.waitForTimeout(2500);
await p.evaluate(()=>{APP.close();APP.store.dailyPop=APP.today;APP.store.moiMode="fiche";TOME.show("moi")});await p.waitForTimeout(400);
ok(!await p.$("#tbooks"),"rien ne s'affiche sans livres");
await p.evaluate(()=>{APP.store.status={...(APP.store.status||{}),books:{top:[{t:"Top A",b:"Livre",p:"P",y:"Y",g:"G"}],skip:"Saute",list:[{id:"x",k:"本",t:"Livre <b>test</b>",a:"Auteur",ideas:[{t:"Idée A",p:"Texte A",g:"Geste A"},{t:"Idée B",p:"Texte B"}],crit:"Avis"}]}}});
for(const t of ["nuit","papier"]){await p.evaluate(t=>{APP.store.theme=t;TOME.init();TOME.show("moi")},t);await p.waitForTimeout(400);
 await p.evaluate(()=>{const d=document.querySelector("#tbooks");d.open=true;d.querySelector(".t-mission").open=true;d.scrollIntoView()});await p.waitForTimeout(400);
 const r=await p.evaluate(()=>{const d=document.querySelector("#tbooks");return{t:d.innerText,ov:document.documentElement.scrollWidth>innerWidth,inj:!!d.querySelector("summary b")}});
 ok(/idée du jour/i.test(r.t)&&/Top A/.test(r.t)&&/Saute/.test(r.t)&&/Idée A/.test(r.t)&&/Idée B/.test(r.t)&&/Avis/.test(r.t),t+" : idée du jour, idées et regard critique");ok(!r.ov&&!r.inj,t+" : rien ne dépasse, texte échappé");
 if(process.env.SHOT)await p.screenshot({path:process.env.SHOT+t+".png"})}
ok(!errs.length,"aucune erreur de page "+errs.join(" | "));await b.close();process.exit(fail?1:0)})();
