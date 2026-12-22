// v8.7 « Lois UX » : récap du Combat du jour, moteur qui se prépare, case en vedette : node tests/ux.e2e.js  (serveur : python3 -m http.server 8141)
const { chromium } = require("playwright");
let fail=0;const ok=(c,m)=>{console.log((c?"✓ ":"✗ ")+m);if(!c)fail++};
(async()=>{const b=await chromium.launch();
// serviceWorkers bloqués : sinon les requêtes vers jsdelivr passent par le SW et échappent à page.route
const ctx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:"block"});
let cdn=0;
await ctx.route(/cdn\.jsdelivr\.net/,async r=>{cdn++;await new Promise(z=>setTimeout(z,2500));r.abort()}); // moteur lent puis indisponible : jamais téléchargé pendant le test
const p=await ctx.newPage();const errs=[];p.on("pageerror",e=>errs.push(e.message));
await p.goto("http://localhost:8141/");await p.waitForTimeout(4000);
await p.evaluate(()=>{APP.close();TOME.show("page")});await p.waitForTimeout(400);

// ---------- 3 Von Restorff : une seule case en vedette ----------
let h=await p.evaluate(()=>({n:document.querySelectorAll(".t-pn.hero").length,go:!!document.querySelector(".t-pn.hero #tgo"),flag:!!document.querySelector(".t-pn.hero .t-heroflag")}));
ok(h.n===1,"La page : exactement une case en vedette ("+h.n+")");
ok(h.go&&h.flag,"avant le combat, la vedette = l'entraînement (Combat du jour) avec « À faire maintenant »");
for(const th of ["neo","kit","shonen","encre"]){
  const r=await p.evaluate(t=>{const B=document.body.classList;B.remove("th-nu","th-day");B.toggle("th-kit",t==="kit"||t==="neo");B.toggle("th-neo",t==="neo");B.toggle("th-sh",t==="shonen");
    const hero=document.querySelector(".t-pn.hero"),other=document.querySelector(".t-pn:not(.hero)"),cs=getComputedStyle(hero),co=getComputedStyle(other);
    return {n:document.querySelectorAll(".t-pn.hero").length,diff:(cs.boxShadow+cs.outlineStyle+cs.borderColor)!==(co.boxShadow+co.outlineStyle+co.borderColor),calm:co.filter!=="none"}},th);
  ok(r.n===1&&r.diff&&r.calm,`thème ${th} : la vedette se distingue, les autres cases sont plus calmes`);
}
await p.evaluate(()=>{const B=document.body.classList;B.add("th-kit","th-neo");B.remove("th-sh")});

// ---------- 1 Pic et fin : récap du Combat du jour ----------
const play=async(good)=>{
  for(let k=0;k<20;k++){
    const st=await p.evaluate(()=>({has:!!document.querySelector("#sheet-body [data-o]:not([disabled])"),rc:!!document.querySelector("#sheet-body .rc")}));
    if(st.rc||!st.has)break;
    const ans=await p.evaluate(()=>{const D=APP.store.daily,ref=D.q[D.i].ref.split(":");let l=null;
      if(ref[0]==="l")for(const t of Object.values(LESSONS)){l=t.lessons.find(x=>x.id===ref[1]);if(l)break}
      else if(ref[0]==="c")l=CASES.find(x=>x.id===ref[1]);else if(ref[0]==="d")l=CURSUS[ref[1]].grades[+ref[2]].drill[+ref[3]];
      return {a:l.answer,n:l.options.length}});
    const pick=good?ans.a:(ans.a+1)%ans.n;
    await p.click(`#sheet-body [data-o="${pick}"]`);await p.waitForTimeout(120);
    await p.click("#sheet #dnext");await p.waitForTimeout(150);
  }
};
const r0=await p.evaluate(()=>{APP.store.daily=null;const a=ARENA._A();return {ryo:a.ryo,food:a.food}});
await p.evaluate(()=>DAILY.run());await p.waitForTimeout(300);
await play(false);await p.waitForTimeout(400);
let rc=await p.evaluate(()=>({t:(document.querySelector("#sheet-body .rc-title")||{}).textContent,rounds:document.querySelectorAll("#sheet-body .rc-rounds li").length,next:!!document.querySelector("#sheet-body #rcnext"),streak:(document.querySelector("#sheet-body .rc-streak")||{}).textContent||"",bonus:!!document.querySelector("#sheet-body [data-bonus]"),ryo:ARENA._A().ryo,food:ARENA._A().food,done:APP.store.daily.done}));
ok(rc.t==="Bel effort !","défaite : titre bienveillant (« "+rc.t+" »)");
ok(rc.rounds>=3,"récap : les rounds entraînés sont listés ("+rc.rounds+")");
ok(rc.next,"récap : un bouton « Ton prochain pas »");
ok(/jours? d'affilée/.test(rc.streak),"récap : la série est affichée");
ok(rc.bonus,"récap : le bonus au choix est toujours là");
ok(rc.done&&rc.ryo-r0.ryo===25&&rc.food-r0.food===1,"défaite : récompenses inchangées (+25 ryō, +1 onigiri)");
await p.waitForTimeout(1600);
const shown=await p.evaluate(()=>[...document.querySelectorAll("#sheet-body .rc-rw b")].map(x=>x.textContent).join(" "));
ok(/\+25/.test(shown),"le compteur de ryō arrive à +25 ("+shown+")");
const r1=await p.evaluate(()=>{APP.store.daily=null;const a=ARENA._A();return {ryo:a.ryo,food:a.food}});
await p.evaluate(()=>DAILY.run());await p.waitForTimeout(300);
await play(true);await p.waitForTimeout(400);
rc=await p.evaluate(()=>({t:(document.querySelector("#sheet-body .rc-title")||{}).textContent,xp:!!document.querySelector("#sheet-body .rc-rw.xp"),ryo:ARENA._A().ryo,food:ARENA._A().food}));
ok(rc.t==="Victoire !","victoire : grand titre « Victoire ! »");
ok(rc.ryo-r1.ryo===60&&rc.food-r1.food===2,"victoire : récompenses inchangées (+60 ryō, +2 onigiri)");
ok(rc.xp,"victoire : l'XP gagnée est montrée");
const before=await p.evaluate(()=>document.querySelector("#sheet-body #rcnext").textContent);
const cv=cdn;await p.click("#sheet-body #rcnext");await p.waitForTimeout(500);
ok(await p.evaluate(()=>!document.querySelector("#sheet-body .rc")&&!document.querySelector("#sheet").hidden),"« Ton prochain pas » ouvre la suite ("+before.trim().replace(/\s+/g," ")+")");
await p.evaluate(()=>{APP.close();TOME.show("page")});await p.waitForTimeout(400);
h=await p.evaluate(()=>({n:document.querySelectorAll(".t-pn.hero").length,next:!!document.querySelector(".t-pn.hero #tnext")}));
ok(h.n===1&&h.next,"combat fait : la vedette = le prochain pas");

// ---------- 2 Seuil de Doherty : le moteur se prépare ----------
await p.waitForTimeout(2600);
ok(/Python/.test(before)?cdn>cv:true,"voie Python ouverte : Python se précharge en arrière-plan");
const c0=cdn;
await p.evaluate(()=>{APP.store.coursVoie="sql";APP.store.coursMode="cours";TOME.show("cours")});await p.waitForTimeout(3500);
ok(cdn>c0,"Cours SQL ouvert : sql.js se précharge en arrière-plan");
const c1=cdn;await p.evaluate(()=>{TOME.show("page");TOME.show("cours");APP.store.coursVoie="py";TOME.show("cours")});await p.waitForTimeout(3500);
ok(cdn===c1,"préchargement une seule fois par moteur et par session");
await p.evaluate(()=>COURS.open("py",0));await p.waitForTimeout(300);
const t0=Date.now();await p.click("#sheet-body .cr-run");
const w=await p.evaluate(()=>{const b=document.querySelector("#sheet-body .cr-run"),wt=document.querySelector("#sheet-body .eng-wait");return {dis:b.disabled,busy:b.getAttribute("aria-busy"),bt:b.textContent,wt:wt&&wt.textContent,bar:!!document.querySelector("#sheet-body .eng-bar i")}});
const dt=Date.now()-t0;
ok(w.wt&&/Python se prépare… \(une seule fois\)/.test(w.wt)&&w.bar,"lancer sans moteur prêt : barre + « Python se prépare… (une seule fois) » ("+dt+" ms)");
ok(w.dis&&w.busy==="true"&&/se prépare/.test(w.bt),"le bouton n'est pas figé : il dit ce qui se passe");
await p.waitForTimeout(3500);
const after=await p.evaluate(()=>{const b=document.querySelector("#sheet-body .cr-run");return {dis:b.disabled,txt:(document.querySelector("#sheet-body .cr-res")||{}).textContent}});
ok(!after.dis&&/pas pu démarrer/.test(after.txt),"moteur indisponible : message clair et bouton rendu");
const sd=await p.evaluate(()=>{Object.defineProperty(navigator,"connection",{value:{saveData:true},configurable:true});return ARENA.engines.preload("sql")});
ok(sd===false,"économie de données : pas de préchargement");
ok(errs.length===0,"zéro erreur "+errs.join(" | "));
console.log(fail?fail+" échec(s)":"OK");await b.close();process.exit(fail?1:0)})();
