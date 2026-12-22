// v9.0 « Reconnaître » (Nielsen : reconnaître plutôt que se souvenir) : node tests/recognize.e2e.js  (serveur : python3 -m http.server 8155)
const { chromium } = require("playwright");
const PORT = process.env.PORT || 8155, SHOT = process.env.SHOT || "";
let fail=0;const ok=(c,m)=>{console.log((c?"✓ ":"✗ ")+m);if(!c)fail++};
(async()=>{const b=await chromium.launch();
const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,serviceWorkers:"block"});
await ctx.route(/cdn\.jsdelivr\.net/,r=>r.abort());
const p=await ctx.newPage();const errs=[];p.on("pageerror",e=>errs.push(e.message));
await p.goto(`http://localhost:${PORT}/`);await p.waitForTimeout(4000);
const theme=t=>p.evaluate(t=>{const B=document.body.classList;B.toggle("th-kit",t==="kit"||t==="neo");B.toggle("th-neo",t==="neo");B.toggle("th-sh",t==="shonen")},t);
const shot=async(n,sel)=>{if(!SHOT)return;for(const th of ["neo","shonen"]){await theme(th);await p.evaluate(s=>{const e=document.querySelector(s);e&&e.scrollIntoView({block:"center"})},sel);await p.waitForTimeout(400);await p.screenshot({path:`${SHOT}/recognize-${n}-${th}.png`})}await theme("neo")};

// Préparation : niveaux 1 à 4 de SQL Débutant et 1-2 du néerlandais et du japonais réussis, ouverts le 14/12.
const D0="2026-12-14";
await p.evaluate(D0=>{const a=ARENA._A(),U=APP.store.usage=APP.store.usage||{};U[D0]=U[D0]||{};
  const L=[...CURSUS.sql.grades[0].lessons.filter(l=>l.lv<=4),...CURSUS.nl.grades[0].lessons.filter(l=>l.lv<=2),...CURSUS.jp.grades[0].lessons.filter(l=>l.lv<=2)];
  L.forEach(l=>{a.done[l.id]=true;U[D0]["lesson:"+l.id]=1});APP.save()},D0);
const before=await p.evaluate(()=>JSON.stringify(Object.keys(APP.store).sort()));

// ---------- 1 Combat de révision (île SQL) : rappel de contexte, sans la réponse ----------
await p.evaluate(()=>ISLES.battle("sql"));await p.waitForTimeout(500);
const q1=await p.evaluate(()=>{const c=document.querySelector("#sheet-body .rc-ctx"),h=document.querySelector("#sheet-body .pk-q h4").textContent,t=document.querySelector("#sheet-body .pk-q .task").textContent;
  const l=CURSUS.sql.grades[0].lessons.find(x=>x.title===h&&x.q===t);return {c:c&&c.textContent,l:l&&{lv:l.lv,ans:String(l.options[l.answer]),answer:l.answer,n:l.options.length,lvn:CURSUS.sql.grades[0].levels[l.lv-1]}}});
ok(q1.c&&/Vu le 14\/12 · SQL Débutant · niv\. \d/.test(q1.c),"combat sauvage : « "+(q1.c||"").trim()+" »");
ok(q1.l&&q1.c.includes("niv. "+q1.l.lv)&&q1.c.includes(q1.l.lvn),"le niveau rappelé est celui de la leçon d'origine");
ok(q1.l&&!q1.c.includes(q1.l.ans.split("\n")[0])||(q1.l&&q1.l.ans.length<3),"le rappel ne contient pas la bonne réponse");
ok(!(await p.$("#sheet-body .rc-rev")),"pas de « Revoir la notion » avant de répondre");
await shot("ctx","#sheet-body .rc-ctx");
// Erreur : « Revoir la notion » se déplie sur place, le combat continue
const wrong=(q1.l.answer+1)%q1.l.n;
const ryo0=await p.evaluate(()=>ARENA._A().ryo);
await p.click(`#sheet-body [data-o="${wrong}"]`);await p.waitForTimeout(800);
ok(!!(await p.$("#sheet .pk-pop .rc-rev summary")),"après une erreur : bouton « 📖 Revoir la notion »");
await p.click("#sheet .rc-rev summary");await p.waitForTimeout(300);
const rv=await p.evaluate(()=>{const d=document.querySelector("#sheet .rc-rev");return {open:d.open,h:(d.querySelector(".rc-h")||{}).textContent||"",code:!!d.querySelector("pre.codeblk"),next:!!document.querySelector("#sheet #pknext"),pk:!!document.querySelector("#sheet-body .pk-field")}});
ok(rv.open&&/学 Cours ·/.test(rv.h)&&rv.code,"la notion s'ouvre : fiche du Cours du niveau, avec son exemple ("+rv.h+")");
ok(rv.next&&rv.pk,"on reste dans le combat (pop-up, bouton « OK » toujours là)");
ok(await p.evaluate(()=>!APP.store.coursSeen||!Object.keys(APP.store.coursSeen).length),"revoir la notion ne coche pas « Cours lu » (barres honnêtes)");
ok(await p.evaluate(r=>ARENA._A().ryo===r,ryo0),"aucune récompense touchée par l'erreur");
await shot("revoir","#sheet-body .rc-rev");
// Bonne réponse : pas de bouton
await p.click("#sheet #pknext");await p.waitForTimeout(400);
const q2=await p.evaluate(()=>{const h=document.querySelector("#sheet-body .pk-q h4");if(!h)return null;const t=document.querySelector("#sheet-body .pk-q .task").textContent;const l=CURSUS.sql.grades[0].lessons.find(x=>x.title===h.textContent&&x.q===t);return l?l.answer:null});
if(q2!=null){await p.click(`#sheet-body [data-o="${q2}"]`);await p.waitForTimeout(800);ok(!!(await p.$("#sheet .pk-pop"))&&!(await p.$("#sheet .rc-rev")),"bonne réponse : pas de « Revoir la notion »")}
await p.evaluate(()=>APP.close());

// ---------- 2 Langue : le mot et sa phrase d'origine, jamais la traduction ----------
const lg=await p.evaluate(()=>{const out=[];for(const cid of ["nl","jp"]){const L=CURSUS[cid].grades[0].lessons.filter(l=>l.lv<=2);
  for(const l of L)for(const w of (l.words||[])){const h1=RECALL.ctx({id:"w1:"+w.w,word:true,quiz:true},cid),h2=RECALL.ctx({id:"w2:"+w.w,word:true,quiz:true},cid);
    const tt=CURSUS[cid].grades.flatMap(g=>g.lessons).filter(x=>x.title&&x.title.length>3).map(x=>x.title);
    out.push({cid,w:w.w,h1,h2,leakF:h1.includes(w.f)||h2.includes(w.f),leakT:cid==="jp"&&tt.some(t=>h1.includes(t)||h2.includes(t)),leakLv:CURSUS[cid].grades[0].levels.some(n=>h1.includes(n)||h2.includes(n)),sent:/Vu dans/.test(h1),sent2:/Vu dans/.test(h2)})}}return out});
ok(lg.length>20&&lg.every(x=>/Mot vu le 14\/12 · (Néerlandais|Japonais) /.test(x.h1)),"mots : « Mot vu le 14/12 · Néerlandais … » sur les "+lg.length+" mots");
ok(lg.every(x=>!x.leakF),"jamais la traduction du mot dans le rappel");
ok(lg.every(x=>!x.leakLv),"jamais le nom du niveau en langue (indice de traduction)");
ok(lg.every(x=>!x.leakT),"jamais le titre d'une leçon de japonais (= la traduction)");
ok(lg.some(x=>x.sent)&&lg.every(x=>!x.sent2),"le sens d'un mot montre la phrase de la leçon où il est apparu ("+lg.filter(x=>x.sent).length+" mots) ; « Comment dit-on » jamais (elle donnerait la réponse)");
const jp=await p.evaluate(()=>{const w="はじめまして";return RECALL.ctx({id:"w1:"+w,word:true,quiz:true},"jp")});
ok(/Vu dans : « はじめまして。/.test(jp)&&/Hajimemashite/.test(jp)&&!/Enchanté/i.test(jp),"japonais : phrase et romaji, sans « Enchanté »");
// Un combat de langue réel : rappel présent, aucun titre avant la réponse
await p.evaluate(()=>ISLES.battle("jp"));await p.waitForTimeout(500);
const jb=await p.evaluate(()=>{const q=document.querySelector("#sheet-body .pk-q"),T=CURSUS.jp.grades[0].lessons.map(l=>l.title);return {c:!!q.querySelector(".rc-ctx"),leak:T.some(t=>t&&q.textContent.includes(t))}});
ok(jb.c&&!jb.leak,"combat de japonais : rappel affiché, aucun titre de leçon avant la réponse");
await shot("langue","#sheet-body .rc-ctx");
await p.evaluate(()=>APP.close());

// ---------- 3 Combat du jour, round 1 ----------
await p.evaluate(()=>{const a=ARENA._A();a.dretry=[];a.rev=a.rev||{};CURSUS.sql.grades[0].lessons.filter(l=>l.lv<=4).forEach(l=>a.rev[l.id]={due:APP.today,step:0});APP.store.daily=null;DAILY.run()});await p.waitForTimeout(500);
const d1=await p.evaluate(()=>{const st=document.querySelector("#sheet-body .stype").textContent,c=document.querySelector("#sheet-body .rc-ctx");const it=APP.store.daily.q[APP.store.daily.i];const id=it.ref.split(":")[1];
  const l=Object.values(CURSUS).flatMap(c=>c.grades.flatMap(g=>g.lessons)).find(x=>x.id===id);return {st,c:c&&c.textContent,ans:l?l.answer:0,n:l?l.options.length:3}});
ok(/Round 1/.test(d1.st)&&d1.c&&/Vu le 14\/12 · SQL Débutant/.test(d1.c),"Combat du jour round 1 : « "+(d1.c||"").trim()+" »");
await p.click(`#sheet-body [data-o="${(d1.ans+1)%d1.n}"]`);await p.waitForTimeout(800);
ok(!!(await p.$("#sheet .pk-pop .rc-rev"))&&!!(await p.$("#sheet .pk-pop #dnext")),"erreur au Combat du jour : « Revoir la notion », la suite reste là");
await p.evaluate(()=>APP.close());

// ---------- 4 Révisions dues (🔁 Révision) ----------
const r4=await p.evaluate(()=>{const id=CURSUS.sql.grades[0].lessons.find(l=>l.lv===3&&l.quiz).id,f=ARENA.findLesson(id);ARENA.openLesson(f.k,f.i,null,null,{review:true});const l=CURSUS.sql.grades[0].lessons.find(x=>x.id===id);return {ans:l.answer,n:l.options.length}});
await p.waitForTimeout(400);
ok(await p.evaluate(()=>/Vu le 14\/12 · SQL Débutant · niv\. 3/.test((document.querySelector("#sheet-body .rc-ctx")||{}).textContent||"")),"révision due : rappel « Vu le 14/12 · SQL Débutant · niv. 3 »");
await p.click(`#sheet-body [data-o="${(r4.ans+1)%r4.n}"]`);await p.waitForTimeout(400);
ok(await p.evaluate(()=>{const d=document.querySelector("#sheet-body .rc-rev");return !!d&&/学 Cours/.test(d.textContent)}),"révision ratée : « Revoir la notion » avec la fiche du Cours");
await p.evaluate(()=>APP.close());
// Leçon neuve (pas une révision) : rien
await p.evaluate(()=>{const l=CURSUS.sql.grades[0].lessons.find(l=>l.lv===6),f=ARENA.findLesson(l.id);ARENA.openLesson(f.k,f.i)});await p.waitForTimeout(300);
ok(!(await p.$("#sheet-body .rc-ctx")),"leçon neuve : pas de rappel (rien à reconnaître)");
await p.evaluate(()=>APP.close());

// ---------- 5 L'examen reste sans aide ----------
await p.evaluate(()=>{const a=ARENA._A();CURSUS.sql.grades[0].lessons.forEach(l=>a.done[l.id]=true);a.exams=a.exams||{};delete a.exams[CURSUS.sql.grades[0].key];a.examTry={};ARENA.openVoie("sql",{exam:true})});await p.waitForTimeout(500);
const ex=await p.evaluate(()=>({pk:!!document.querySelector("#sheet-body .pk-field.champ, #sheet-body .opts, #sheet-body [data-o]"),rc:!!document.querySelector("#sheet-body .rc-ctx")}));
ok(ex.pk&&!ex.rc,"examen : aucun rappel de contexte");
const exo=await p.$("#sheet-body [data-o]");if(exo){await exo.click();await p.waitForTimeout(400);ok(!(await p.$("#sheet-body .rc-rev")),"examen : jamais « Revoir la notion »")}
await p.evaluate(()=>APP.close());
ok(await p.evaluate(b=>{const k=Object.keys(APP.store).filter(k=>/^rc/.test(k));return !k.length},before),"rien de neuf stocké (aucune clé rc*)");

// ---------- 6 Rendus des 4 thèmes ----------
await p.evaluate(()=>ISLES.battle("sql"));await p.waitForTimeout(400);
for(const th of ["nuit","neo","shonen","kit","encre"]){await theme(th==="nuit"?"neo":th);await p.evaluate(n=>document.body.classList.toggle("th-nu",n),th==="nuit");
  const s=await p.evaluate(()=>{const c=document.querySelector("#sheet-body .rc-ctx"),r=c.getBoundingClientRect(),cs=getComputedStyle(c),q=getComputedStyle(c.closest(".pk-q")||document.body);return {h:r.height,w:r.width,bg:cs.backgroundColor,fg:cs.color,qbg:q.backgroundColor,bd:parseFloat(cs.borderTopWidth)}});
  ok(s.h>14&&s.h<80&&s.w>120&&(s.bg!==s.qbg||s.bd>=1)&&s.fg!==s.bg,`thème ${th} : rappel rendu (${Math.round(s.w)}×${Math.round(s.h)} px, fond distinct)`);
}
await theme("neo");await p.evaluate(()=>APP.close());
ok(!errs.length,"zéro erreur de page"+(errs.length?" : "+errs.join(" | "):""));
await b.close();console.log(fail?`${fail} échec(s)`:"tout est vert");process.exit(fail?1:0)})();
