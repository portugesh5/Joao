/* vivid.js (v8.4, demandé par João : « plus joli, plus visuel, plus cool ») : la couche « vivante » du Tome.
   Aucun écran n'est réécrit : tout se branche de l'extérieur.
   1 Ciel aurore qui suit l'heure (thème Néo)   2 Onglets qui glissent (View Transitions)   3 Cartes en cascade
   4 Ryō : pièces qui volent + compteur qui défile   5 Combat : tremblement, flash, étincelles, K.O.
   6 Archipel : vagues, nuages, zoom caméra sur l'île   7 Héros en léger relief au défilement */
(function () {
  "use strict";
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const anim = (el, kf, o) => { try { return el.animate(kf, o); } catch (e) { return null; } };
  const SPRING = "cubic-bezier(.22,1.3,.4,1)";
  let tap = { x: innerWidth / 2, y: innerHeight / 2, t: 0 };
  addEventListener("pointerdown", e => { tap = { x: e.clientX, y: e.clientY, t: Date.now() }; }, true);

  const css = `
::view-transition{pointer-events:none}
::view-transition-old(root),::view-transition-new(root){animation-duration:.34s;animation-timing-function:cubic-bezier(.3,.8,.3,1)}
html.vv-fwd::view-transition-old(root){animation-name:vvOutL}html.vv-fwd::view-transition-new(root){animation-name:vvInR}
html.vv-back::view-transition-old(root){animation-name:vvOutR}html.vv-back::view-transition-new(root){animation-name:vvInL}
@keyframes vvOutL{to{transform:translateX(-18%);opacity:0}}@keyframes vvInR{from{transform:translateX(18%);opacity:0}}
@keyframes vvOutR{to{transform:translateX(18%);opacity:0}}@keyframes vvInL{from{transform:translateX(-18%);opacity:0}}
.t-nav{view-transition-name:vv-nav}.tabbar{view-transition-name:vv-tabbar}
::view-transition-group(vv-nav),::view-transition-group(vv-tabbar){animation:none}
.vv-ryo{position:fixed;left:50%;top:calc(env(safe-area-inset-top) + 12px);z-index:99998;transform:translateX(-50%);display:flex;align-items:center;gap:8px;padding:8px 16px 8px 10px;border-radius:999px;background:rgba(22,32,58,.9);color:#fff;font:800 16px Outfit,Inter,sans-serif;box-shadow:0 14px 34px -12px rgba(0,0,0,.55);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);pointer-events:none;font-variant-numeric:tabular-nums}
.vv-ryo i{font-style:normal;width:26px;height:26px;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle at 35% 30%,#fff3b0,#ffc23d 50%,#e08a00);color:#7a4300;font-size:13px;box-shadow:inset 0 -2px 0 rgba(0,0,0,.18)}
.vv-ryo em{font-style:normal;color:#ffd36b;font-size:13px}
.vv-coin{position:fixed;z-index:99999;width:18px;height:18px;margin:-9px 0 0 -9px;border-radius:50%;pointer-events:none;background:radial-gradient(circle at 35% 30%,#fff3b0,#ffc23d 50%,#e08a00);box-shadow:0 2px 6px rgba(160,90,0,.45)}
.vv-spark{position:fixed;z-index:99999;width:6px;height:6px;margin:-3px 0 0 -3px;border-radius:50%;pointer-events:none}
.vv-flash{position:fixed;inset:0;z-index:99997;pointer-events:none}
.vv-ko{position:fixed;left:50%;top:42%;z-index:99999;pointer-events:none;font:900 84px/1 Outfit,Impact,sans-serif;color:#fff;-webkit-text-stroke:3px #16203a;text-shadow:6px 6px 0 #ff5e62,0 0 40px rgba(255,94,98,.7);transform:translate(-50%,-50%);letter-spacing:-.04em}
.isl-art{overflow:hidden}
.vv-sea{position:absolute;inset:0;pointer-events:none;z-index:0;background:repeating-linear-gradient(170deg,rgba(255,255,255,0) 0 22px,rgba(255,255,255,.09) 22px 24px);background-size:100% 240px;animation:vvSea 9s linear infinite;mix-blend-mode:screen}
@keyframes vvSea{to{background-position:0 240px}}
.vv-cloud{position:absolute;pointer-events:none;z-index:3;width:46%;height:16%;border-radius:50%;background:radial-gradient(closest-side,rgba(255,255,255,.75),rgba(255,255,255,0));filter:blur(4px);animation:vvCloud linear infinite}
@keyframes vvCloud{from{transform:translateX(-120%)}to{transform:translateX(260%)}}
.isl-art .isp{z-index:2}
.isl-art .isp.here .isp-mon,.isl-art .isp.ready .isp-mon{animation:vvBob 2.4s ease-in-out infinite}
@keyframes vvBob{50%{transform:translateY(-5px)}}
@media (prefers-reduced-motion:reduce){.vv-sea,.vv-cloud,.isl-art .isp .isp-mon{animation:none!important}}`;
  const st = document.createElement("style"); st.id = "vivid-css"; st.textContent = css; document.head.appendChild(st);

  /* ---------- 1 Ciel aurore qui suit l'heure ---------- */
  const SKY = [ // [de, à, s1, s2, s3]
    [5, 9, "#ffd3b0", "#ffc3d6", "#d8ccff"],   // aube : pêche, rose, lilas
    [9, 17, "#ffe0c2", "#c6dcff", "#e9d4ff"],  // jour : clair
    [17, 21, "#ffb58a", "#ff9fb8", "#b9a6ff"], // crépuscule : orange, rose, violet
    [21, 29, "#a9b8ff", "#c2a8ff", "#8fb6e8"]  // nuit : indigo doux
  ];
  function sky() {
    let h = new Date().getHours(); if (h < 5) h += 24;
    const s = SKY.find(x => h >= x[0] && h < x[1]) || SKY[1];
    ["--s1", "--s2", "--s3"].forEach((k, i) => document.body.style.setProperty(k, s[i + 2]));
  }
  sky(); setInterval(sky, 10 * 60 * 1000);

  /* ---------- 2 + 3 Onglets qui glissent, cartes en cascade ---------- */
  const ORDER = ["page", "combat", "cours", "moi", "tome", "home", "carnet", "dojos", "me"];
  let curTab = "page", cascadeUntil = 0;
  function cascade() {
    if (RM) return;
    const view = $("#view"); if (!view) return;
    let items = $$(":scope > *", view); if (items.length === 1 && items[0].children.length > 1) items = [...items[0].children];
    const flat = []; items.forEach(el => { if (el.classList.contains("t-page") || el.classList.contains("t-voies")) flat.push(...el.children); else flat.push(el); });
    flat.filter(el => { const r = el.getBoundingClientRect(); return r.top < innerHeight && r.height > 0; }).slice(0, 12)
      .forEach((el, i) => anim(el, [{ opacity: 0, transform: "translateY(18px) scale(.98)" }, { opacity: 1, transform: "none" }], { duration: 480, delay: 60 + i * 55, easing: SPRING, fill: "backwards" }));
  }
  function wrapGoTab() {
    const APP = window.APP; if (!APP || !APP.goTab || APP.goTab._vv) return false;
    const orig = APP.goTab;
    const wrapped = function (name) {
      const a = ORDER.indexOf(curTab), b = ORDER.indexOf(name), same = name === curTab; curTab = name;
      const run = () => orig.apply(this, arguments);
      if (RM || same || !document.startViewTransition || document.hidden) { run(); cascadeUntil = Date.now() + 400; requestAnimationFrame(cascade); return; }
      const h = document.documentElement; h.classList.remove("vv-fwd", "vv-back"); h.classList.add(b >= a ? "vv-fwd" : "vv-back");
      try {
        // la cascade part dans la même image que le nouveau contenu (sinon : affiché, effacé, puis cascade = saut)
        if (window.__vvT) try { window.__vvT.skipTransition(); } catch (e) {}
        const vt = window.__vvT = document.startViewTransition(() => { run(); cascade(); });
        vt.ready.catch(() => {}); vt.updateCallbackDone.catch(() => {}); vt.finished.catch(() => {}).finally(() => { if (window.__vvT === vt) window.__vvT = null; h.classList.remove("vv-fwd", "vv-back"); });
      } catch (e) { run(); cascade(); }
    };
    wrapped._vv = 1; APP.goTab = wrapped;
    // un toucher pendant l'animation la termine tout de suite : le 2e toucher n'est jamais perdu
    document.addEventListener("pointerdown", () => { const t = window.__vvT; if (t) try { t.skipTransition(); } catch (e) {} }, true);
    return true;
  }
  if (!wrapGoTab()) addEventListener("load", wrapGoTab);
  setTimeout(() => { wrapGoTab(); cascade(); }, 900);

  /* ---------- 4 Ryō : pièces qui volent, compteur qui défile ---------- */
  const ryoNow = () => { try { const a = window.ARENA && window.ARENA._A ? window.ARENA._A() : null; return a && typeof a.ryo === "number" ? a.ryo : null; } catch (e) { return null; } };
  let ryoLast = null, pill = null, pillTimer = 0;
  const fmt = n => Math.round(n).toLocaleString("fr-BE");
  function ryoShow(from, to) {
    if (!pill) { pill = document.createElement("div"); pill.className = "vv-ryo"; pill.innerHTML = `<i>両</i><b></b><em></em>`; document.body.appendChild(pill); anim(pill, [{ opacity: 0, transform: "translate(-50%,-20px) scale(.8)" }, { opacity: 1, transform: "translate(-50%,0) scale(1)" }], { duration: 420, easing: SPRING }); }
    const b = pill.querySelector("b"), em = pill.querySelector("em");
    em.textContent = `+${fmt(to - from)}`;
    const t0 = performance.now(), D = 900;
    b.textContent = fmt(from);
    if (!RM) {
      const r = pill.querySelector("i").getBoundingClientRect(), tx = r.left + r.width / 2, ty = r.top + r.height / 2;
      const fresh = Date.now() - tap.t < 3000, sx = fresh ? tap.x : innerWidth / 2, sy = fresh ? tap.y : innerHeight * .6;
      const n = Math.min(10, 3 + Math.floor((to - from) / 10));
      for (let i = 0; i < n; i++) {
        const c = document.createElement("div"); c.className = "vv-coin"; c.style.left = sx + "px"; c.style.top = sy + "px"; document.body.appendChild(c);
        const mx = sx + (Math.random() - .5) * 140, my = sy - 60 - Math.random() * 90;
        const a = anim(c, [{ transform: "translate(0,0) scale(.4)", opacity: 0 }, { transform: `translate(${mx - sx}px,${my - sy}px) scale(1.1)`, opacity: 1, offset: .35 }, { transform: `translate(${tx - sx}px,${ty - sy}px) scale(.6)`, opacity: .9 }],
          { duration: 820, delay: i * 55, easing: "cubic-bezier(.5,0,.3,1)", fill: "both" });
        if (a) a.onfinish = () => { c.remove(); anim(pill.querySelector("i"), [{ transform: "scale(1.35)" }, { transform: "scale(1)" }], { duration: 220, easing: SPRING }); }; else c.remove();
      }
    }
    const step = now => { const k = Math.min(1, (now - t0 - 350) / D); if (k > 0) b.textContent = fmt(from + (to - from) * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
    clearTimeout(pillTimer);
    pillTimer = setTimeout(() => { const p = pill; pill = null; const a = anim(p, [{ opacity: 1 }, { opacity: 0, transform: "translate(-50%,-16px) scale(.9)" }], { duration: 300, fill: "forwards" }); if (a) a.onfinish = () => p.remove(); else p.remove(); }, 2600);
  }
  const T0 = Date.now(); // les premières secondes : la synchro peut remonter des ryō, pas de pluie de pièces
  setInterval(() => { const v = ryoNow(); if (v == null) return; if (ryoLast != null && v > ryoLast && Date.now() - T0 > 6000 && !document.hidden) ryoShow(ryoLast, v); ryoLast = v; }, 400);

  /* ---------- 5 Combat : tremblement, flash, étincelles, K.O. ---------- */
  function sparks(x, y, col, n) {
    if (RM) return;
    for (let i = 0; i < (n || 14); i++) {
      const s = document.createElement("div"); s.className = "vv-spark"; s.style.left = x + "px"; s.style.top = y + "px";
      s.style.background = col[i % col.length]; s.style.boxShadow = `0 0 8px ${col[i % col.length]}`; document.body.appendChild(s);
      const ang = Math.random() * Math.PI * 2, d = 40 + Math.random() * 70;
      const a = anim(s, [{ transform: "translate(0,0) scale(1.4)", opacity: 1 }, { transform: `translate(${Math.cos(ang) * d}px,${Math.sin(ang) * d}px) scale(.2)`, opacity: 0 }], { duration: 500 + Math.random() * 300, easing: "cubic-bezier(.1,.7,.3,1)", fill: "forwards" });
      if (a) a.onfinish = () => s.remove(); else s.remove();
    }
  }
  function flash(color) { // gardé pour compatibilité ; plus appelé en combat (v9.1)
    if (RM) return; const f = document.createElement("div"); f.className = "vv-flash"; f.style.background = color; document.body.appendChild(f); const a = anim(f, [{ opacity: .55 }, { opacity: 0 }], { duration: 260, easing: "ease-out", fill: "forwards" }); if (a) a.onfinish = () => f.remove(); else f.remove(); }
  function shake(el, power) {
    if (RM || !el) return; const p = power || 8;
    anim(el, [{ translate: "0 0" }, { translate: `${-p}px ${p / 2}px` }, { translate: `${p}px ${-p / 2}px` }, { translate: `${-p / 2}px ${p / 3}px` }, { translate: `${p / 3}px 0` }, { translate: "0 0" }], { duration: 340, easing: "ease-out" });
  }
  // v9.1 (João : « des flashs en arrière-plan ») : plus aucun flash plein écran. La lueur reste sur la case touchée, douce,
  // et c'est le terrain du combat qui tremble un peu, pas toute la feuille.
  function glow(target, color) {
    if (RM || !target) return; const r = target.getBoundingClientRect(); if (!r.width) return;
    const f = document.createElement("div"); f.className = "vv-flash";
    Object.assign(f.style, { inset: "auto", left: r.left - 12 + "px", top: r.top - 12 + "px", width: r.width + 24 + "px", height: r.height + 24 + "px", borderRadius: "50%", background: `radial-gradient(closest-side,${color},transparent)` });
    document.body.appendChild(f);
    const a = anim(f, [{ opacity: .45 }, { opacity: 0 }], { duration: 320, easing: "ease-out", fill: "forwards" }); if (a) a.onfinish = () => f.remove(); else f.remove();
  }
  const field = t => (t && t.closest && t.closest(".pk-field,.dfight,.fight")) || t;
  function hit(target, good) {
    const r = target.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    sparks(x, y, good ? ["#ffd36b", "#ff9142", "#fff"] : ["#ff5e62", "#ff9fb8", "#fff"], good ? 14 : 8);
    shake(field(target), good ? 4 : 5);
    glow(target, good ? "rgba(255,236,190,.9)" : "rgba(229,72,77,.6)");
    anim(target, [{ filter: "brightness(1.35)" }, { filter: "none" }], { duration: 260 });
  }
  function ko() {
    if (RM) return; const k = document.createElement("div"); k.className = "vv-ko"; k.textContent = "K.O.!"; document.body.appendChild(k);
    shake(field($("#sheet-body #pkf,#sheet-body #dfoe")) || $("#sheet .sheet-panel"), 6);
    const a = anim(k, [{ transform: "translate(-50%,-50%) scale(3) rotate(-8deg)", opacity: 0 }, { transform: "translate(-50%,-50%) scale(.9) rotate(-4deg)", opacity: 1, offset: .25 }, { transform: "translate(-50%,-50%) scale(1) rotate(-4deg)", opacity: 1, offset: .8 }, { transform: "translate(-50%,-60%) scale(1.05) rotate(-4deg)", opacity: 0 }], { duration: 1300, easing: "ease-out", fill: "forwards" });
    if (a) a.onfinish = () => k.remove(); else k.remove();
    const r = k.getBoundingClientRect(); sparks(r.left + r.width / 2, r.top + r.height / 2, ["#ffd36b", "#ff5e62", "#7b5cff", "#fff"], 20);
  }

  /* ---------- 6 Archipel ---------- */
  function decorateMap(m) {
    if (m._vv || RM) return; m._vv = 1;
    const sea = document.createElement("div"); sea.className = "vv-sea"; m.prepend(sea);
    [[8, 26, 0], [40, 34, -14], [70, 30, -26]].forEach(([top, dur, delay]) => { const c = document.createElement("div"); c.className = "vv-cloud"; c.style.top = top + "%"; c.style.animationDuration = dur + "s"; c.style.animationDelay = delay + "s"; m.appendChild(c); });
  }
  let zoomed = null;
  document.addEventListener("click", e => {
    const isp = e.target.closest && e.target.closest(".isl-art .isp"); if (!isp || RM) return;
    const m = isp.closest(".isl-art"), r = m.getBoundingClientRect(), ir = isp.getBoundingClientRect();
    m.style.transformOrigin = `${ir.left + ir.width / 2 - r.left}px ${ir.top + ir.height / 2 - r.top}px`;
    // v9.1 (João : « un zoom sur la case pas très agréable ») : la caméra s'approche à peine (×1,06 au lieu de ×1,45).
    zoomed = anim(m, [{ transform: "scale(1)" }, { transform: "scale(1.06)" }], { duration: 360, easing: "cubic-bezier(.3,.9,.3,1)", fill: "forwards" });
  }, true);
  function unzoom() { if (!zoomed) return; const z = zoomed; zoomed = null; z.reverse(); z.onfinish = () => z.cancel(); }

  /* ---------- 7 Héros en relief ---------- */
  let ticking = false;
  addEventListener("scroll", () => {
    if (RM || ticking) return; ticking = true;
    requestAnimationFrame(() => { ticking = false; const y = scrollY; $$(".t-hero img, .t-sheet-art img").forEach(img => { img.style.translate = `0 ${Math.min(40, y * .12)}px`; img.style.scale = String(1 + Math.min(.08, y * .0003)); }); });
  }, { passive: true });

  /* ---------- observateur ---------- */
  const mo = new MutationObserver(recs => {
    for (const r of recs) {
      if (r.type === "attributes") {
        const t = r.target;
        if (r.attributeName === "hidden" && t.id === "sheet" && t.hidden) unzoom();
        // classe « hit » seule (sans .hitfx) : on attend une image pour voir si un .hitfx arrive, sinon on joue l'effet (jamais deux fois)
        if (r.attributeName === "class" && t.classList.contains("hit") && !(r.oldValue || "").split(" ").includes("hit") && t.id !== "pkf" && t.id !== "pkm") requestAnimationFrame(() => { if (!t.querySelector(".hitfx") && Date.now() - (t._vvHit || 0) > 300) hit(t, true); });
        if (r.attributeName === "style" && t.parentElement && t.style.width === "0%" && (t.parentElement.classList.contains("pk-hp") && t.closest(".pk-box.foe") || t.parentElement.classList.contains("hp") && t.closest("#dfoe"))) setTimeout(ko, 250);
        continue;
      }
      r.addedNodes.forEach(n => {
        if (n.nodeType !== 1) return;
        if (n.classList.contains("hitfx")) { const t = n.parentElement; if (t && Date.now() - (t._vvHit || 0) > 300) { t._vvHit = Date.now(); hit(t, t.id === "pkf" || t.id === "dfoe"); } }
        if (n.classList.contains("isl-art")) decorateMap(n); else if (n.querySelector) { const m = n.querySelector(".isl-art"); if (m) decorateMap(m); }
      });
    }
  });
  function start() {
    mo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeOldValue: true, attributeFilter: ["class", "hidden", "style"] });
    $$(".isl-art").forEach(decorateMap);
  }
  if (document.body) start(); else addEventListener("DOMContentLoaded", start);
  window.VIVID = { cascade, ko, sparks, ryoShow, sky };
})();
