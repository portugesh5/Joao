// v8.9 « Progrès offert » (endowed progress honnête) : node tests/endowed.e2e.js  (serveur : python3 -m http.server 8153)
const { chromium } = require("playwright");
const PORT = process.env.PORT || 8153, SHOT = process.env.SHOT || "";
let fail=0;const ok=(c,m)=>{console.log((c?"✓ ":"✗ ")+m);if(!c)fail++};
(async()=>{const b=await chromium.launch();
const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,serviceWorkers:"block"});
await ctx.route(/cdn\.jsdelivr\.net/,r=>r.abort());
const p=await ctx.newPage();const errs=[];p.on("pageerror",e=>errs.push(e.message));
await p.goto(`http://localhost:${PORT}/`);await p.waitForTimeout(4000);
const ep=()=>p.evaluate(()=>{const e=document.querySelector("#sheet-body .ep, #tv .cr-proj .ep, .cr-proj .ep");if(!e)return null;const s=[...e.querySelectorAll(".ep-seg i")];
  return {m:s.length,on:s.filter(i=>i.classList.contains("on")).length,first:s[0].classList.contains("on"),gift:e.querySelector(".ep-gift").textContent.trim(),n:e.querySelector(".ep-n").textContent.trim(),now:+e.getAttribute("aria-valuenow"),max:+e.getAttribute("aria-valuemax"),go:!!e.querySelector(".ep-go")}});
const shot=async n=>{if(!SHOT)return;for(const th of ["neo","shonen"]){await p.evaluate(t=>{const B=document.body.classList;B.toggle("th-kit",t==="neo");B.toggle("th-neo",t==="neo");B.toggle("th-sh",t==="shonen")},th);
  await p.evaluate(()=>{const e=document.querySelector(".ep");e&&e.scrollIntoView({block:"center"})});await p.waitForTimeout(500);await p.screenshot({path:`${SHOT}/endowed-${n}-${th}.png`})}
  await p.evaluate(()=>{const B=document.body.classList;B.add("th-kit","th-neo");B.remove("th-sh")})};

// ---------- 1 Voie neuve, Cours pas lu : 1re case VIDE (aucun faux progrès) ----------
await p.evaluate(()=>ARENA.openVoie("py"));await p.waitForTimeout(400);
let e=await ep();
ok(e&&e.m===12&&e.on===0&&!e.first,"voie Python neuve, cours pas lu : 12 étapes, aucune cochée ("+(e&&e.n)+")");
ok(e&&/○ Cours lu/.test(e.gift)&&e.go&&/0\/30 leçons/.test(e.n),"la 1re étape « Cours lu » est une action à faire, 0/30 leçons");
await p.click("#sheet-body .ep-go");await p.waitForTimeout(400);
ok(await p.evaluate(()=>!!document.querySelector("#sheet-body .cr-sheet")&&!!APP.store.coursSeen.py1),"le bouton ouvre la fiche 1 du Cours (et la compte comme lue)");

// ---------- 2 Fiche lue : la barre démarre avec un VRAI pas coché ----------
await p.evaluate(()=>{APP.close();ARENA.openVoie("py")});await p.waitForTimeout(400);
e=await ep();
ok(e&&e.first&&e.on===1&&e.now===1&&e.max===12&&/✓ Cours lu/.test(e.gift)&&!e.go,"fiche lue : 1re case cochée « ✓ Cours lu », 1/12 étapes");
await shot("voie");
// un niveau fini = une case de plus, compteurs réels
await p.evaluate(()=>{const a=ARENA._A();CURSUS.py.grades[0].lessons.filter(l=>l.lv===1).forEach(l=>a.done[l.id]=APP.today);APP.close();ARENA.openVoie("py")});await p.waitForTimeout(400);
e=await ep();
ok(e&&e.on===2&&/2\/12 étapes/.test(e.n)&&/3\/30 leçons/.test(e.n),"niveau 1 fini : 2/12 étapes, 3/30 leçons (compteurs réels)");

// ---------- 3 Grade débloqué : le grade réussi est le 1er pas ----------
const g2=await p.evaluate(()=>{const a=ARENA._A(),g=CURSUS.py.grades[0];g.lessons.forEach(l=>a.done[l.id]=APP.today);a.exams=a.exams||{};a.exams[g.key]={d:APP.today,s:11};APP.close();ARENA.openVoie("py");return {n:g.name,lv:CURSUS.py.grades[1].levels.length}});
await p.waitForTimeout(400);
e=await ep();
ok(e&&e.first&&e.on===1&&e.m===g2.lv+2&&e.gift==="✓ Grade "+g2.n+" réussi"&&/0\/30 leçons/.test(e.n),"nouveau grade : « ✓ Grade "+g2.n+" réussi » coché, 1/"+(g2.lv+2)+", 0/30 leçons");
ok(await p.evaluate(()=>ARENA.voieState("py")[1].done===0&&!ARENA.voieState("py")[1].passed),"aucune règle de grade touchée : 0 leçon du grade 2 comptée");

// ---------- 4 Langue (pas de Cours) : la voie ouverte ----------
await p.evaluate(()=>{APP.close();ARENA.openVoie("nl")});await p.waitForTimeout(400);
e=await ep();
ok(e&&e.first&&/✓ Voie ouverte/.test(e.gift),"voie de langue : « ✓ Voie ouverte »");

// ---------- 5 Projet de Pratique ----------
await p.evaluate(()=>{APP.close();APP.store.coursVoie="sql";APP.store.coursMode="pratique";TOME.show("cours")});await p.waitForTimeout(500);
e=await ep();
ok(e&&e.m===11&&!e.first&&e.on===0&&e.go&&/0\/10 pièces/.test(e.n),"projet SQL, cours 1 pas lu : 11 étapes, aucune cochée, 0/10 pièces");
await p.click(".cr-proj .ep-go");await p.waitForTimeout(400);
ok(await p.evaluate(()=>!!APP.store.coursSeen.sql1&&!!document.querySelector("#sheet-body .cr-sheet")),"le bouton ouvre le cours 1");
await p.evaluate(()=>APP.close());await p.waitForTimeout(500);
e=await ep();
ok(e&&e.first&&e.on===1&&/✓ Cours 1 lu/.test(e.gift)&&/1\/11 étapes · 0\/10 pièces écrites par toi/.test(e.n),"cours lu : « ✓ Cours 1 lu », 1/11 étapes, 0/10 pièces (vrai compteur)");
ok(await p.evaluate(()=>!Object.keys(APP.store.prat||{}).some(k=>/sql/.test(k)&&APP.store.prat[k].ok)),"aucun défi compté comme réussi");
await shot("projet");

// ---------- 6 Carte Reprendre : la fiche lue remplit la 1re part de la barre ----------
const L1=await p.evaluate(()=>{const g=CURSUS.sql.grades[0];APP.store.resume={k:"lesson",id:g.lessons[0].id,t:g.lessons[0].title,at:Date.now()};APP.store.daily=null;TOME.show("page");return g.lessons[0].lv});
await p.waitForTimeout(500);
const r=await p.evaluate(()=>{const c=document.querySelector("#tresume")||document.querySelector(".t-rs-in");if(!c)return null;const bar=c.querySelector(".t-rs-bar");return {n:c.querySelector(".t-rs-n").textContent,g:!!bar.querySelector(".t-rs-g"),now:+bar.getAttribute("aria-valuenow"),max:+bar.getAttribute("aria-valuemax")}});
ok(r&&r.g&&/✓ fiche du Cours lue · 0\/3 du niveau 1/.test(r.n)&&r.now===1&&r.max===4,"Reprendre : « ✓ fiche du Cours lue · 0/3 du niveau 1 », barre 1/4 ("+(r&&r.n)+")");
if(SHOT){for(const th of ["neo","shonen"]){await p.evaluate(t=>{const B=document.body.classList;B.toggle("th-kit",t==="neo");B.toggle("th-neo",t==="neo");B.toggle("th-sh",t==="shonen")},th);await p.evaluate(()=>{const e=document.querySelector("#tresume")||document.querySelector(".t-rs-in");e.scrollIntoView({block:"center"})});await p.waitForTimeout(400);await p.screenshot({path:`${SHOT}/endowed-reprendre-${th}.png`})}}

// ---------- rendus des 4 thèmes ----------
await p.evaluate(()=>ARENA.openVoie("py"));await p.waitForTimeout(400);
for(const th of ["neo","shonen","kit","encre"]){
  await p.evaluate(t=>{const B=document.body.classList;B.toggle("th-kit",t==="kit"||t==="neo");B.toggle("th-neo",t==="neo");B.toggle("th-sh",t==="shonen")},th);
  const s=await p.evaluate(()=>{const e=document.querySelector("#sheet-body .ep"),g=e.querySelector(".ep-seg i.gift"),o=e.querySelector(".ep-seg i:not(.on)");return {h:e.getBoundingClientRect().height,g:getComputedStyle(g).backgroundImage+getComputedStyle(g).backgroundColor,o:getComputedStyle(o).backgroundImage+getComputedStyle(o).backgroundColor}});
  ok(s.h>30&&s.h<160&&s.g!==s.o,`thème ${th} : barre rendue (${Math.round(s.h)} px), 1re case distincte`);
}
ok(!errs.length,"zéro erreur de page"+(errs.length?" : "+errs.join(" | "):""));
await b.close();console.log(fail?`${fail} échec(s)`:"tout est vert");process.exit(fail?1:0)})();
