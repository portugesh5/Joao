// Mosho : dessin du personnage avec équipements visibles, garde-robe, décors et effets manga.
(() => {
  const esc = s => String(s ?? "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  // ---------- Collection : 10 compagnons originaux, chacun avec un type et une particularité ----------
  const SPECIES = {
    mosho: { n: "Mosho", type: "Feu", k: "炎", body: "#ff9a4d", belly: "#ffd3a8", line: "#7a3d12", top: "flame", passive: { atk: .05 }, pd: "+5 % de dégâts" },
    mizuko: { n: "Mizuko", type: "Eau", k: "水", body: "#4fa3e8", belly: "#d6ecff", line: "#1d4f7a", top: "drop", passive: { regen: 4 }, pd: "Récupère 4 PV à chaque tour" },
    iwamo: { n: "Iwamo", type: "Roc", k: "岩", body: "#a8998a", belly: "#e2d9cd", line: "#4a4038", top: "rock", passive: { hp: .15 }, pd: "+15 % de PV" },
    kazemo: { n: "Kazemo", type: "Vent", k: "風", body: "#5fd4a8", belly: "#dcf8ec", line: "#1f6b4f", top: "leaf", passive: { dodge: .08 }, pd: "+8 % d'esquive" },
    raiko: { n: "Raiko", type: "Foudre", k: "雷", body: "#9b7bff", belly: "#e6ddff", line: "#3f2a8a", top: "bolt", passive: { spd: 2, combo: .08 }, pd: "Plus rapide, +8 % d'enchaînements" },
    kagemo: { n: "Kagemo", type: "Ombre", k: "影", body: "#57507a", belly: "#9a93b8", line: "#1b1828", top: "ears", eye: "#ffd166", passive: { crit: .08 }, pd: "+8 % de coups critiques" },
    yukimo: { n: "Yukimo", type: "Glace", k: "雪", body: "#bfe6ff", belly: "#ffffff", line: "#3f7aa3", top: "crystal", passive: { slow: .15 }, pd: "Ralentit l'adversaire de 15 %" },
    morimo: { n: "Morimo", type: "Nature", k: "森", body: "#7cc85a", belly: "#e6f7d8", line: "#2f6b1f", top: "sprout", passive: { mood: true }, pd: "Toujours de bonne humeur" },
    hikari: { n: "Hikari", type: "Lumière", k: "光", body: "#ffd970", belly: "#fff8de", line: "#9a7a14", top: "halo", passive: { wis: 2, regen: 2 }, pd: "+2 esprit, récupère 2 PV par tour" },
    hoshimo: { n: "Hoshimo", type: "Cosmos", k: "星", body: "#323a85", belly: "#7b86e0", line: "#0e1240", top: "star", eye: "#fff", passive: { atk: .05, hp: .05, spd: 1, wis: 1 }, pd: "Un peu de tout : le maître ultime" }
  };
  const ORDER = Object.keys(SPECIES);
  const UNLOCK_LV = 25;
  const passive = a => (SPECIES[a.species] || {}).passive || {};
  const LINE = "#7a3d12";

  // ---------- Objets (6 emplacements) ----------
  // bonus : atk (en %), hp, spd, wis. req : lv, stage ou rp minimum.
  const SLOTS = { head: "Tête", body: "Tenue", hands: "Mains", weapon: "Arme", back: "Dos", aura: "Aura" };
  const ITEMS = {
    band_red: { slot: "head", n: "Bandeau rouge", k: "巻", price: 60, bonus: { wis: .5 } },
    band_blue: { slot: "head", n: "Hachimaki bleu", k: "巻", price: 140, req: { lv: 5 }, bonus: { spd: .5, wis: .5 } },
    kabuto: { slot: "head", n: "Casque de samouraï", k: "兜", price: 420, req: { lv: 12 }, bonus: { hp: 15 } },
    crown: { slot: "head", n: "Couronne de ki", k: "冠", price: 900, req: { stage: 5 }, bonus: { wis: 1.5, hp: 10 } },
    gi_white: { slot: "body", n: "Keikogi blanc", k: "衣", price: 80, bonus: { hp: 6 } },
    gi_navy: { slot: "body", n: "Gi bleu nuit", k: "衣", price: 220, req: { lv: 6 }, bonus: { hp: 8, spd: .5 } },
    hakama: { slot: "body", n: "Hakama", k: "袴", price: 300, req: { lv: 8 }, bonus: { hp: 12 } },
    armor: { slot: "body", n: "Armure laquée", k: "鎧", price: 750, req: { lv: 14 }, bonus: { hp: 25 } },
    wraps: { slot: "hands", n: "Bandes de combat", k: "帯", price: 50, req: { stage: 1 }, bonus: { atk: .02 } },
    gloves: { slot: "hands", n: "Gants de ki", k: "手", price: 150, req: { stage: 1 }, bonus: { atk: .05 } },
    gauntlets: { slot: "hands", n: "Gantelets de fer", k: "鉄", price: 520, req: { lv: 12 }, bonus: { atk: .08 } },
    bokken: { slot: "weapon", n: "Bokken", k: "木", price: 200, req: { stage: 2 }, bonus: { atk: .04 } },
    jo: { slot: "weapon", n: "Jo", k: "杖", price: 200, req: { stage: 2 }, bonus: { spd: 1 } },
    tessen: { slot: "weapon", n: "Éventail de guerre", k: "扇", price: 460, req: { lv: 10 }, bonus: { wis: 1 } },
    katana: { slot: "weapon", n: "Sabre de lumière", k: "刀", price: 1200, req: { stage: 5 }, bonus: { atk: .1 } },
    cape: { slot: "back", n: "Cape rouge", k: "套", price: 260, req: { lv: 7 }, bonus: { spd: .5 } },
    scroll: { slot: "back", n: "Rouleau secret", k: "巻", price: 360, req: { lv: 9 }, bonus: { wis: 1 } },
    wings: { slot: "back", n: "Ailes de ki", k: "翼", price: 1500, req: { stage: 6 }, bonus: { spd: 2 } },
    aura_fire: { slot: "aura", n: "Aura de flammes", k: "炎", price: 320, req: { stage: 3 }, bonus: {} },
    aura_sakura: { slot: "aura", n: "Pétales de cerisier", k: "桜", price: 400, req: { lv: 9 }, bonus: {} },
    aura_storm: { slot: "aura", n: "Aura d'éclairs", k: "雷", price: 1000, req: { stage: 5 }, bonus: {} }
  };
  const DECORS = {
    dojo: { n: "Dojo", k: "道", req: {} },
    bamboo: { n: "Forêt de bambous", k: "竹", req: { lv: 3 } },
    fuji: { n: "Mont Fuji", k: "富", req: { stage: 1 } },
    sakura: { n: "Cerisiers en fleurs", k: "桜", price: 300, req: {} },
    tokyo: { n: "Tokyo la nuit", k: "京", req: { rp: 200 } },
    temple: { n: "Temple sous la neige", k: "寺", req: { stage: 3 } },
    volcano: { n: "Volcan", k: "火", req: { stage: 4 } },
    cosmos: { n: "Cosmos", k: "宙", req: { stage: 6 } }
  };

  const levelOf = a => Math.floor(Math.sqrt((a.xp.data + a.xp.build + a.xp.ia) / 15)) + 1;
  function reqOk(a, r) {
    if (!r) return true;
    return (!r.lv || levelOf(a) >= r.lv) && (r.stage == null || a.stage >= r.stage) && (!r.rp || (a.rp || 0) >= r.rp);
  }
  const reqText = r => r.stage != null ? `Stade ${["apprenti", "disciple", "combattant", "guerrier", "maître", "sage", "légendaire"][r.stage]}` : r.lv ? `Niveau ${r.lv}` : r.rp ? `Rang ${["10e", "9e", "8e"][Math.floor(r.rp / 100)] || ""} kyu` : "";

  function init(a) {
    initCollection(a);
    a.owned = a.owned || []; a.eq = a.eq || {}; a.decors = a.decors || []; a.decor = a.decor || "dojo";
    // Migration des anciens objets de la boutique
    const old = { gants: "gloves", kimono: "gi_white", bandeau: "band_red" };
    (a.items || []).forEach(o => { const id = old[o]; if (id && !a.owned.includes(id)) { a.owned.push(id); a.eq[ITEMS[id].slot] = a.eq[ITEMS[id].slot] || id; } });
    a.items = [];
    return a;
  }
  function bonus(a) {
    const b = { atk: 0, hp: 0, spd: 0, wis: 0 };
    Object.values(a.eq || {}).forEach(id => { const it = ITEMS[id]; if (it) Object.entries(it.bonus).forEach(([k, v]) => b[k] += v); });
    return b;
  }

  // ---------- Dessin (rendu moderne : formes arrondies, dégradés, lumière) ----------
  // Le héros de shōnen (drawHero) est João lui-même, affiché dans l'onglet João.
  // Les 10 compagnons sont des petits monstres qui évoluent en 3 formes (drawMonster). Équipement visible.
  const STG = ["apprenti", "disciple", "combattant", "guerrier", "maître", "sage", "légendaire"];
  const PAL = {
    mosho: { b: "#e2552b", s: "#9c2a14", h: "#ff9a5c", l: "#4a1206", p: "#ffd3a0", m1: "#ffe27a", m2: "#ff6a1a", e: "#ffb020" },
    mizuko: { b: "#2f86d6", s: "#17478a", h: "#7cc4ff", l: "#0a2550", p: "#d4eeff", m1: "#c8f4ff", m2: "#2fa8ff", e: "#7af7ff" },
    iwamo: { b: "#8a7f74", s: "#4f463e", h: "#bdb3a7", l: "#241f1a", p: "#ddd4c8", m1: "#d9cfc2", m2: "#7a6f64", e: "#ffb347" },
    kazemo: { b: "#2fb88a", s: "#16694f", h: "#86ecc6", l: "#0a3427", p: "#e2faf1", m1: "#f0fff9", m2: "#4fd1a0", e: "#f5ff7a" },
    raiko: { b: "#7a55e8", s: "#3a2398", h: "#b5a0ff", l: "#190d48", p: "#e6deff", m1: "#fff59a", m2: "#ffc400", e: "#fff27a" },
    kagemo: { b: "#433c60", s: "#1d1930", h: "#7a71a3", l: "#09070f", p: "#9890bf", m1: "#c9a3ff", m2: "#5a2fa8", e: "#ffd166" },
    yukimo: { b: "#a5d9f6", s: "#5b98c0", h: "#ecf9ff", l: "#1f4a66", p: "#ffffff", m1: "#ffffff", m2: "#9fdcff", e: "#2f9bff" },
    morimo: { b: "#5cae3e", s: "#2c6820", h: "#a3e483", l: "#14360d", p: "#e6f6d8", m1: "#ffc2d8", m2: "#ff7aa8", e: "#ffe066" },
    hikari: { b: "#f0bd45", s: "#ad7a0c", h: "#fff2bd", l: "#4f3604", p: "#fffaf0", m1: "#ffffff", m2: "#ffe27a", e: "#5ad1ff" },
    hoshimo: { b: "#2e3380", s: "#121442", h: "#6470d6", l: "#05061f", p: "#8f9bff", m1: "#e2d6ff", m2: "#7a5cf0", e: "#ffffff" }
  };
  function fists(st, hero) {
    if (hero) return [[35, 126, 7.5], [125, 126, 7.5]];
    if (st === 1) return [[42, 124, 6.5], [118, 124, 6.5]];
    if (st === 2) return [[36, 128, 8], [124, 128, 8]];
    if (st >= 3) return [[33, 130, 9.5], [127, 130, 9.5]];
    return [];
  }
  const mirror = s => `<g transform="translate(160 0) scale(-1 1)">${s}</g>`;

  // ----- Pièces communes : auras, dos, armes, mains -----
  function auraFx(id, st, P, u) {
    // Langues de flamme autour de la silhouette, toutes tournées vers le haut
    const tongues = (c1, c2, n = 10) => Array.from({ length: n }, (_, i) => {
      const t = Math.PI * (.05 + .9 * i / (n - 1)), side = Math.cos(t), x = 80 + side * 62, y = 70 + Math.sin(t) * 100, h = 26 + (1 - Math.abs(side)) * 6 + (i % 3) * 6;
      return `<path d="M${x - 7} ${y} C${x - 9} ${y - h * .45} ${x - 3 - side * 4} ${y - h * .8} ${x + side * 6} ${y - h} C${x + 2} ${y - h * .65} ${x + 9} ${y - h * .45} ${x + 7} ${y}C${x + 3} ${y + 4} ${x - 3} ${y + 4} ${x - 7} ${y}Z" fill="url(#ft${u})" opacity=".75"/>`;
    }).join("");
    const glow = (c, o = .55) => `<ellipse cx="80" cy="112" rx="74" ry="84" fill="url(#ag${u})" opacity="${o}" class="aura"/>`;
    if (id === "aura_fire") return glow() + `<g class="aura">${tongues()}</g>`;
    if (id === "aura_sakura") return [[16, 44], [142, 34], [24, 118], [148, 104], [58, 16], [112, 168], [14, 168], [150, 154], [100, 10]].map(([x, y], i) =>
      `<path d="M${x} ${y} C${x + 3} ${y - 7} ${x + 10} ${y - 6} ${x + 10} ${y} C${x + 10} ${y + 5} ${x + 4} ${y + 7} ${x} ${y}Z" fill="url(#pe${u})" transform="rotate(${i * 40} ${x + 5} ${y})" class="petal"/>`).join("");
    if (id === "aura_storm" || st >= 6) return `<ellipse cx="80" cy="112" rx="76" ry="86" fill="url(#sg${u})" class="aura"/>` +
      `<path d="M16 58 C22 66 26 70 22 76 C30 80 32 88 28 96 M146 66 C140 74 136 78 140 84 C132 88 130 96 136 106 M30 158 C36 152 40 150 44 154 C48 148 54 148 58 150" stroke="#cfeeff" stroke-width="2.6" fill="none" stroke-linecap="round" class="zap" filter="url(#gl${u})"/>`;
    if (st >= 3) return glow(null, .45) + (st >= 4 ? `<g class="aura" opacity=".55">${tongues(0, 0, 7)}</g>` : "");
    return "";
  }
  function backEl(id, P) {
    if (id === "cape") return `<path d="M50 88 C62 82 98 82 110 88 C122 120 134 156 146 182 C124 174 112 186 96 178 C84 186 70 176 58 182 C44 172 30 178 16 180 C28 152 38 120 50 88Z" fill="url(#cp${P.u})" stroke="#5a0b16" stroke-width="1.6" stroke-linejoin="round"/>`;
    if (id === "scroll") return `<g transform="rotate(-38 80 104)"><rect x="70" y="28" width="20" height="136" rx="10" fill="url(#sc${P.u})" stroke="#6b5232" stroke-width="1.4"/><rect x="65" y="24" width="30" height="11" rx="5.5" fill="#9b2c2c"/><rect x="65" y="158" width="30" height="11" rx="5.5" fill="#9b2c2c"/><path d="M80 60 v70" stroke="#b8945a" stroke-width="1.2" stroke-dasharray="4 5"/></g>`;
    if (id === "wings") return [1, -1].map(sd => `<g ${sd < 0 ? 'transform="translate(160 0) scale(-1 1)"' : ""}><path d="M60 96 C38 70 14 64 4 74 C14 78 18 84 16 92 C26 92 30 98 28 106 C38 106 44 112 44 120 C50 116 56 108 60 100Z" fill="url(#wg${P.u})" stroke="#9ccfff" stroke-width="1.2" opacity=".92"/><path d="M58 98 C44 86 30 80 16 80 M56 102 C46 96 36 96 28 98" stroke="#fff" stroke-width="1" fill="none" opacity=".6"/></g>`).join("");
    return "";
  }
  function weaponEl(w, R, u) {
    const [x, y] = R;
    if (w === "bokken") return `<g transform="rotate(24 ${x} ${y})"><path d="M${x - 3.5} ${y + 10} L${x - 3.5} ${y - 70} C${x - 3.5} ${y - 82} ${x + 1} ${y - 88} ${x + 3} ${y - 90} C${x + 4} ${y - 84} ${x + 3.5} ${y - 76} ${x + 3.5} ${y - 70} L${x + 3.5} ${y + 10}Z" fill="url(#wd${u})" stroke="#5a3a1a" stroke-width="1.2"/><ellipse cx="${x}" cy="${y - 6}" rx="8" ry="2.6" fill="#3a2414"/></g>`;
    if (w === "jo") return `<rect x="${x - 3}" y="${y - 112}" width="6" height="168" rx="3" fill="url(#wd${u})" stroke="#5a3a1a" stroke-width="1.1"/>`;
    if (w === "tessen") return `<g><path d="M${x} ${y} L${x - 26} ${y - 34} C${x - 14} ${y - 50} ${x + 14} ${y - 52} ${x + 28} ${y - 36}Z" fill="url(#fn${u})" stroke="#4a0b12" stroke-width="1.3" stroke-linejoin="round"/>${[-18, -8, 2, 12, 22].map(d => `<path d="M${x} ${y} L${x + d} ${y - 44}" stroke="#2a0a0e" stroke-width=".9" opacity=".7"/>`).join("")}<circle cx="${x}" cy="${y}" r="2.6" fill="#ffd166"/></g>`;
    if (w === "katana") return `<g transform="rotate(26 ${x} ${y})"><path d="M${x - 2.6} ${y - 6} L${x - 2.6} ${y - 92} C${x - 2} ${y - 98} ${x + 2} ${y - 100} ${x + 3} ${y - 102} L${x + 2.6} ${y - 6}Z" fill="url(#kt${u})" filter="url(#gl${u})"/><ellipse cx="${x}" cy="${y - 7}" rx="7" ry="2.6" fill="#ffd166"/><rect x="${x - 2.6}" y="${y - 5}" width="5.2" height="18" rx="2" fill="#1b1b22"/><path d="M${x - 2.6} ${y - 1} l5.2 3 M${x - 2.6} ${y + 5} l5.2 3" stroke="#e5484d" stroke-width="1.2"/></g>`;
    return "";
  }
  function fistEl([x, y, r], fill, line, item) {
    const base = `<path d="M${x - r} ${y - r * .3} C${x - r} ${y - r * 1.05} ${x + r} ${y - r * 1.05} ${x + r} ${y - r * .3} C${x + r * 1.05} ${y + r * .55} ${x + r * .55} ${y + r} ${x} ${y + r} C${x - r * .55} ${y + r} ${x - r * 1.05} ${y + r * .55} ${x - r} ${y - r * .3}Z" fill="${fill}" stroke="${line}" stroke-width="1.4"/><path d="M${x - r * .6} ${y - r * .25} C${x - r * .2} ${y - r * .5} ${x + r * .2} ${y - r * .5} ${x + r * .6} ${y - r * .25}" stroke="${line}" stroke-width="1" fill="none" opacity=".5"/>`;
    if (item === "gloves") return `<path d="M${x - r - 1.5} ${y - r * .3} C${x - r - 1.5} ${y - r * 1.2} ${x + r + 1.5} ${y - r * 1.2} ${x + r + 1.5} ${y - r * .3} C${x + r + 1.5} ${y + r * .7} ${x + r * .6} ${y + r + 1.5} ${x} ${y + r + 1.5} C${x - r * .6} ${y + r + 1.5} ${x - r - 1.5} ${y + r * .7} ${x - r - 1.5} ${y - r * .3}Z" fill="url(#gv${item})" stroke="#5a0b16" stroke-width="1.4"/><path d="M${x - r * .7} ${y + r * .35} h${r * 1.4}" stroke="#ffd166" stroke-width="1.6" stroke-linecap="round"/>`;
    if (item === "gauntlets") return `<path d="M${x - r - 2} ${y - r * .3} C${x - r - 2} ${y - r * 1.25} ${x + r + 2} ${y - r * 1.25} ${x + r + 2} ${y - r * .3} C${x + r + 2} ${y + r * .8} ${x + r * .6} ${y + r + 2} ${x} ${y + r + 2} C${x - r * .6} ${y + r + 2} ${x - r - 2} ${y + r * .8} ${x - r - 2} ${y - r * .3}Z" fill="url(#gtx)" stroke="#2a313e" stroke-width="1.4"/><circle cx="${x - r * .4}" cy="${y - r * .35}" r="1.3" fill="#e9eef6"/><circle cx="${x + r * .4}" cy="${y - r * .35}" r="1.3" fill="#e9eef6"/>`;
    if (item === "wraps") return base + `<path d="M${x - r} ${y - r * .1} C${x - r * .3} ${y - r * .4} ${x + r * .3} ${y - r * .4} ${x + r} ${y - r * .1} M${x - r * .95} ${y + r * .35} C${x - r * .3} ${y + r * .05} ${x + r * .3} ${y + r * .05} ${x + r * .95} ${y + r * .35}" stroke="#f7f3ea" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
    return base;
  }
  function defs(u, P, hair) {
    return `<defs>
      <linearGradient id="bd${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${P.h}"/><stop offset=".45" stop-color="${P.b}"/><stop offset="1" stop-color="${P.s}"/></linearGradient>
      <linearGradient id="bs${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${P.b}"/><stop offset="1" stop-color="${P.s}"/></linearGradient>
      <linearGradient id="pl${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".25" stop-color="${P.p}"/><stop offset="1" stop-color="${P.p}" stop-opacity=".75"/></linearGradient>
      <linearGradient id="mn${u}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${P.m2}"/><stop offset="1" stop-color="${P.m1}"/></linearGradient>
      <linearGradient id="hn${u}" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#d9c7a3"/><stop offset="1" stop-color="#fffaf0"/></linearGradient>
      <radialGradient id="ey${u}"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="${P.e}"/><stop offset="1" stop-color="${P.e}" stop-opacity="0"/></radialGradient>
      <radialGradient id="ag${u}" cx=".5" cy=".55" r=".5"><stop offset=".5" stop-color="${P.m2}" stop-opacity="0"/><stop offset=".85" stop-color="${P.m2}" stop-opacity=".55"/><stop offset="1" stop-color="${P.m1}" stop-opacity="0"/></radialGradient>
      <radialGradient id="sg${u}" cx=".5" cy=".55" r=".5"><stop offset=".45" stop-color="#7fd1ff" stop-opacity="0"/><stop offset=".85" stop-color="#7fd1ff" stop-opacity=".6"/><stop offset="1" stop-color="#2f6fe0" stop-opacity="0"/></radialGradient>
      <linearGradient id="ft${u}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${P.m2}"/><stop offset="1" stop-color="${P.m1}" stop-opacity=".2"/></linearGradient>
      <linearGradient id="pe${u}"><stop offset="0" stop-color="#ffd3e2"/><stop offset="1" stop-color="#ff8fb5"/></linearGradient>
      <linearGradient id="cp${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e0303f"/><stop offset="1" stop-color="#7a0f1c"/></linearGradient>
      <linearGradient id="sc${u}"><stop offset="0" stop-color="#d9c08e"/><stop offset=".5" stop-color="#f6e7c3"/><stop offset="1" stop-color="#c9a86e"/></linearGradient>
      <linearGradient id="wg${u}" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#7fc6ff" stop-opacity=".55"/></linearGradient>
      <linearGradient id="wd${u}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e0b47a"/><stop offset="1" stop-color="#a8723c"/></linearGradient>
      <linearGradient id="fn${u}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#8a0f1e"/><stop offset="1" stop-color="#ff4a5a"/></linearGradient>
      <linearGradient id="kt${u}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e8f7ff"/><stop offset="1" stop-color="#7fd1ff"/></linearGradient>
      <linearGradient id="gvgloves" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff6b70"/><stop offset="1" stop-color="#b3141f"/></linearGradient>
      <linearGradient id="gtx" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eef2f8"/><stop offset=".5" stop-color="#9aa6b8"/><stop offset="1" stop-color="#4a5466"/></linearGradient>
      <linearGradient id="mt${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5a6276"/><stop offset=".5" stop-color="#2a2f3d"/><stop offset="1" stop-color="#11141b"/></linearGradient>
      <linearGradient id="gd${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff2b0"/><stop offset=".5" stop-color="#ffd166"/><stop offset="1" stop-color="#c68a12"/></linearGradient>
      <linearGradient id="lq${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e2384a"/><stop offset="1" stop-color="#6e0c18"/></linearGradient>
      ${hair || ""}
      <filter id="gl${u}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.8" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      <filter id="sf${u}" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3"/></filter>
    </defs>`;
  }
  // Tenues : sur le héros et sur les bêtes (même silhouette de torse)
  function giTop(fill, trim, shade) {
    return `<path d="M50 88 C58 82 70 81 80 81 C90 81 102 82 110 88 C114 104 112 122 107 140 L53 140 C48 122 46 104 50 88Z" fill="${fill}"/>
      <path d="M80 81 C90 81 102 82 110 88 C114 104 112 122 107 140 L84 140Z" fill="${shade}" opacity=".35"/>
      <path d="M66 82 C72 96 78 108 86 122 M96 82 C92 92 86 102 80 112" stroke="${trim}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`;
  }
  function outfitEl(body, P, u, hero) {
    if (body === "gi_white") return giTop(`url(#gw${u})`, "#d9d2c3", "#8c8473");
    if (body === "gi_navy") return giTop(`url(#gn${u})`, "#ff8a3d", "#05070f");
    if (body === "hakama") return giTop(`url(#gw${u})`, "#d9d2c3", "#8c8473");
    if (body === "armor") return `<path d="M48 90 C56 82 70 80 80 80 C90 80 104 82 112 90 C116 108 112 126 106 142 L54 142 C48 126 44 108 48 90Z" fill="url(#lq${u})" stroke="#3a0610" stroke-width="1.4"/>
      ${[104, 116, 128].map(y => `<path d="M52 ${y} C66 ${y - 5} 94 ${y - 5} 108 ${y}" stroke="url(#gd${u})" stroke-width="2.2" fill="none"/>`).join("")}<circle cx="80" cy="94" r="5" fill="url(#gd${u})"/>
      <path d="M34 92 C36 82 50 78 60 84 C58 96 52 104 42 106 C36 102 34 98 34 92Z M126 92 C124 82 110 78 100 84 C102 96 108 104 118 106 C124 102 126 98 126 92Z" fill="url(#lq${u})" stroke="#3a0610" stroke-width="1.3"/><path d="M38 96 C44 92 50 90 56 90 M122 96 C116 92 110 90 104 90" stroke="url(#gd${u})" stroke-width="1.6" fill="none"/>`;
    return "";
  }
  const hakamaEl = u => `<path d="M54 136 C52 152 46 168 40 184 L76 184 L80 156 L84 184 L120 184 C114 168 108 152 106 136Z" fill="url(#hk${u})" stroke="#05070f" stroke-width="1.3" stroke-linejoin="round"/><path d="M64 142 C62 158 58 172 54 182 M96 142 C98 158 102 172 106 182" stroke="#2a3350" stroke-width="1.4" fill="none"/>`;
  const extraDefs = u => `<linearGradient id="gw${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d8d1c2"/></linearGradient>
      <linearGradient id="gn${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#34466f"/><stop offset="1" stop-color="#141c33"/></linearGradient>
      <linearGradient id="hk${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a3352"/><stop offset="1" stop-color="#0c1020"/></linearGradient>
      <linearGradient id="sk${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe0c2"/><stop offset=".55" stop-color="#f4bd93"/><stop offset="1" stop-color="#d48e66"/></linearGradient>`;
  function headItem(id, u, y0, w) {
    // y0 : ligne du front ; w : demi-largeur de la tête
    const L = 80 - w, R = 80 + w;
    if (id === "band_red" || id === "band_blue") {
      const c1 = id === "band_red" ? "#ff4b55" : "#4f8cff", c2 = id === "band_red" ? "#a8121e" : "#1a3f9c";
      return `<path d="M${L} ${y0 + 2} C${L + 10} ${y0 - 5} ${R - 10} ${y0 - 5} ${R} ${y0 + 2} L${R} ${y0 + 8} C${R - 10} ${y0 + 1} ${L + 10} ${y0 + 1} ${L} ${y0 + 8}Z" fill="${c1}" stroke="${c2}" stroke-width="1.2"/>
        <path d="M${R - 1} ${y0 + 4} C${R + 10} ${y0} ${R + 16} ${y0 + 6} ${R + 26} ${y0 + 2} M${R - 1} ${y0 + 6} C${R + 8} ${y0 + 8} ${R + 14} ${y0 + 16} ${R + 22} ${y0 + 16}" stroke="${c1}" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="${R - 1}" cy="${y0 + 5}" r="3" fill="${c2}"/>`;
    }
    if (id === "kabuto") return `<path d="M${L - 4} ${y0 + 8} C${L - 4} ${y0 - 22} ${R + 4} ${y0 - 22} ${R + 4} ${y0 + 8} C${R - 6} ${y0 + 2} ${L + 6} ${y0 + 2} ${L - 4} ${y0 + 8}Z" fill="url(#mt${u})" stroke="#07080c" stroke-width="1.4"/>
      <path d="M${L - 6} ${y0 + 6} C${L - 14} ${y0 + 12} ${L - 16} ${y0 + 20} ${L - 12} ${y0 + 24} M${R + 6} ${y0 + 6} C${R + 14} ${y0 + 12} ${R + 16} ${y0 + 20} ${R + 12} ${y0 + 24}" stroke="#2a2f3d" stroke-width="5" stroke-linecap="round" fill="none"/>
      <path d="M80 ${y0 - 8} C74 ${y0 - 20} 66 ${y0 - 30} 56 ${y0 - 36} C64 ${y0 - 26} 70 ${y0 - 16} 76 ${y0 - 6}Z M80 ${y0 - 8} C86 ${y0 - 20} 94 ${y0 - 30} 104 ${y0 - 36} C96 ${y0 - 26} 90 ${y0 - 16} 84 ${y0 - 6}Z" fill="url(#gd${u})" stroke="#8a5a08" stroke-width="1"/><circle cx="80" cy="${y0 - 6}" r="4.5" fill="url(#gd${u})" stroke="#8a5a08" stroke-width="1"/>`;
    if (id === "crown") return `<g filter="url(#gl${u})"><path d="M${L + 4} ${y0 - 10} L${L + 6} ${y0 - 30} L${L + 16} ${y0 - 20} L80 ${y0 - 36} L${R - 16} ${y0 - 20} L${R - 6} ${y0 - 30} L${R - 4} ${y0 - 10} C${R - 14} ${y0 - 14} ${L + 14} ${y0 - 14} ${L + 4} ${y0 - 10}Z" fill="url(#gd${u})" stroke="#9a6a0a" stroke-width="1.2" stroke-linejoin="round"/><circle cx="80" cy="${y0 - 22}" r="3.2" fill="#ff4b55"/></g>`;
    return "";
  }

  // ----- Le héros (espèce mosho) -----
  function drawHero(a, lv, size, st) {
    const eq = a.eq || {}, P = PAL.mosho, u = Math.random().toString(36).slice(2, 7);
    const k = [.66, .74, .8, .86, .92, .96, 1][st], hs = [1.32, 1.2, 1.1, 1.04, 1, 1, 1][st];
    const BELTS = ["#f3f1ee", "#ffd166", "#ff9a52", "#4cd48a", "#6b9bff", "#9b6b43", "#1b1b1f"];
    const bc = BELTS[Math.min(6, Math.floor((lv - 1) / 2))];
    const legend = st >= 6, sage = st === 5;
    const hairDef = `<linearGradient id="hr${u}" x1="0" y1="1" x2=".3" y2="0">${legend ? `<stop offset="0" stop-color="#ff3d1f"/><stop offset=".55" stop-color="#ff8a1e"/><stop offset="1" stop-color="#ffe08a"/>` : `<stop offset="0" stop-color="#0d0b16"/><stop offset=".6" stop-color="#231c38"/><stop offset="1" stop-color="#3b3160"/>`}</linearGradient>` + extraDefs(u);
    const F = fists(st, true), R = F[1];
    const muscle = st >= 2;
    // Corps
    const legs = `<path d="M58 136 C56 152 54 166 52 178 L72 180 L78 150 L82 150 L88 180 L108 178 C106 166 104 152 102 136Z" fill="url(#gn${u})" stroke="#05070f" stroke-width="1.3" stroke-linejoin="round"/>
      <path d="M82 150 L88 180 L108 178 C106 166 104 152 102 136 L86 136Z" fill="#05070f" opacity=".35"/>
      <path d="M48 178 C48 172 56 171 64 172 C70 172 74 175 74 179 C74 183 66 184 58 184 C52 184 48 182 48 178Z M86 179 C86 175 90 172 96 172 C104 171 112 172 112 178 C112 182 108 184 102 184 C94 184 86 183 86 179Z" fill="#17181f" stroke="#000" stroke-width="1"/>`;
    const skinArm = (side) => {
      const s = `<path d="M54 88 C46 90 40 98 37 108 C35 114 34 120 34 124 L44 126 C44 120 45 114 48 108 C50 102 54 98 58 96Z" fill="url(#sk${u})" stroke="#9a5a36" stroke-width="1.2"/>
        ${muscle ? `<path d="M52 87 C44 88 40 94 40 102 C44 100 50 99 56 98Z" fill="url(#sk${u})" stroke="#9a5a36" stroke-width="1.1"/><path d="M46 98 C42 102 40 108 40 112" stroke="#c98258" stroke-width="1.2" fill="none" opacity=".7"/>` : ""}`;
      return side > 0 ? mirror(s) : s;
    };
    const top = eq.body ? outfitEl(eq.body, P, u, true)
      : `<path d="M54 88 C62 83 70 82 80 82 C90 82 98 83 106 88 C110 104 109 122 105 138 L55 138 C51 122 50 104 54 88Z" fill="url(#tp${u})"/>
         <path d="M80 82 C90 82 98 83 106 88 C110 104 109 122 105 138 L84 138Z" fill="#000" opacity=".3"/>
         <path d="M70 83 C72 90 76 94 80 95 C84 94 88 90 90 83" stroke="#ff8a3d" stroke-width="2.4" fill="none"/>
         <path d="M54 88 C52 96 51 104 52 112 M106 88 C108 96 109 104 108 112" stroke="#ff8a3d" stroke-width="2" fill="none" opacity=".8"/>
         ${muscle ? `<path d="M68 104 C74 107 86 107 92 104 M80 108 V128" stroke="#000" stroke-width="1.3" opacity=".35" fill="none"/>` : ""}`;
    const tpDef = `<linearGradient id="tp${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a3f52"/><stop offset="1" stop-color="#15171f"/></linearGradient>`;
    const belt = eq.body === "armor" ? "" : `<path d="M54 130 C66 127 94 127 106 130 L106 138 C94 135 66 135 54 138Z" fill="${bc}" stroke="#000" stroke-opacity=".45" stroke-width="1"/><path d="M76 136 C74 144 70 150 66 156 M84 136 C86 144 90 150 94 156" stroke="${bc}" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M76 136 C74 144 70 150 66 156 M84 136 C86 144 90 150 94 156" stroke="#000" stroke-opacity=".25" stroke-width="1" fill="none"/>`;
    const bracers = st >= 4 && !eq.hands ? F.map(([x, y]) => `<rect x="${x - 6}" y="${y - 20}" width="12" height="9" rx="4" fill="#ff8a3d" stroke="#7a2e08" stroke-width="1"/>`).join("") : "";
    const hands = F.map(f => fistEl(f, `url(#sk${u})`, "#9a5a36", eq.hands)).join("");
    const pants = eq.body === "hakama" ? hakamaEl(u) : legs;
    // Tête
    const helmet = eq.head === "kabuto";
    const hairBack = (sage || legend) && !helmet ? `<path d="M62 38 C52 54 52 74 58 92 C60 86 62 82 65 80 C64 88 66 94 70 98 C71 90 73 84 76 82 L80 90 L84 82 C87 84 89 90 90 98 C94 94 96 88 95 80 C98 82 100 86 102 92 C108 74 108 54 98 38Z" fill="url(#hr${u})" stroke="${legend ? "#a8250c" : "#07060c"}" stroke-width="1.2" stroke-linejoin="round"/>` : "";
    const hair = helmet ? "" : `<path d="M62 52 C58 46 54 42 48 40 C54 38 58 37 60 35 C54 30 50 24 49 16 C56 21 61 23 66 23 C64 15 66 8 71 2 C73 10 77 15 81 17 C83 9 89 4 97 1 C95 8 95 14 97 20 C103 15 110 13 117 14 C111 19 107 25 105 30 C111 31 115 34 118 38 C112 39 107 41 101 42 C102 46 101 50 99 54 C97 48 93 44 88 42 C89 46 88 49 86 51 C84 46 80 43 74 43 C74 47 72 50 69 52 C68 48 66 46 63 45 C63 48 63 50 62 52Z" fill="url(#hr${u})" stroke="${legend ? "#a8250c" : "#07060c"}" stroke-width="1.3" stroke-linejoin="round" ${legend ? `filter="url(#gl${u})"` : ""}/>
      <path d="M71 6 C73 12 76 16 80 18 M97 4 C96 10 96 15 98 21 M52 20 C57 24 61 25 65 25" stroke="${legend ? "#fff3c4" : "#6d5fa8"}" stroke-width="1.4" fill="none" opacity=".75" stroke-linecap="round"/>`;
    const eyeC = legend ? "#ff9a1e" : "#3a2414";
    const face = `<path d="M64 48 C64 37 71 31 80 31 C89 31 96 37 96 48 C96 58 93 65 88 70 C85 73 82 75 80 75 C78 75 75 73 72 70 C67 65 64 58 64 48Z" fill="url(#sk${u})" stroke="#9a5a36" stroke-width="1.3"/>
      <path d="M88 36 C93 40 96 46 96 52 C95 60 92 66 87 70 C89 62 90 52 88 36Z" fill="#c98258" opacity=".35"/>
      <path d="M64 51 C61 50 60 54 62 57 C63 59 65 59 65.5 58 M96 51 C99 50 100 54 98 57 C97 59 95 59 94.5 58" fill="url(#sk${u})" stroke="#9a5a36" stroke-width="1.1"/>
      <g transform="translate(80 52) scale(1.18) translate(-80 -52)"><path d="M67.5 52 C69.5 49 74.5 48.5 77.5 51.5 C75.5 54.5 70 55 67.5 52Z M92.5 52 C90.5 49 85.5 48.5 82.5 51.5 C84.5 54.5 90 55 92.5 52Z" fill="#fff"/>
      ${legend ? `<circle cx="73.4" cy="51.8" r="5" fill="url(#ey${u})" opacity=".9"/><circle cx="86.6" cy="51.8" r="5" fill="url(#ey${u})" opacity=".9"/>` : ""}
      <circle cx="73.4" cy="51.8" r="2.5" fill="${eyeC}"/><circle cx="86.6" cy="51.8" r="2.5" fill="${eyeC}"/><circle cx="74.2" cy="51" r=".9" fill="#fff"/><circle cx="87.4" cy="51" r=".9" fill="#fff"/>
      <path d="M66.8 51.6 C69.5 47.6 75 47.4 78.4 51 M93.2 51.6 C90.5 47.6 85 47.4 81.6 51" stroke="#120d14" stroke-width="1.7" fill="none" stroke-linecap="round"/></g>
      <path d="M66 ${st >= 2 ? 45 : 46} C70 ${st >= 2 ? 43 : 44.5} 74 ${st >= 2 ? 43.5 : 44.5} 78 ${st >= 2 ? 46.5 : 46} M94 ${st >= 2 ? 45 : 46} C90 ${st >= 2 ? 43 : 44.5} 86 ${st >= 2 ? 43.5 : 44.5} 82 ${st >= 2 ? 46.5 : 46}" stroke="${legend ? "#a8250c" : "#120d14"}" stroke-width="${st >= 2 ? 2.4 : 1.8}" fill="none" stroke-linecap="round"/>
      <path d="M80.5 57 C80 59 79.5 60 80.8 60.6" stroke="#b56f48" stroke-width="1.1" fill="none" stroke-linecap="round"/>
      <path d="M75 65 C78 ${st >= 3 ? 67 : 67.5} 83 ${st >= 3 ? 67 : 67.5} 86 64.5" stroke="#6a2f1c" stroke-width="1.5" fill="none" stroke-linecap="round"/>
      ${st >= 4 ? `<path d="M90 58 l3 -4" stroke="#b56f48" stroke-width="1.2" stroke-linecap="round"/>` : ""}`;
    const bangs = helmet ? "" : `<path d="M66 44 C68 40 72 37 76 36 C74 40 73 43 73 46 C76 42 80 39 85 38 C83 41 82 44 82 47 C85 43 89 41 94 41 C93 44 93 46 94 48 C96 44 96 40 94 36 C88 32 74 32 66 38Z" fill="url(#hr${u})" stroke="${legend ? "#a8250c" : "#07060c"}" stroke-width="1.1" stroke-linejoin="round"/>`;
    const headEq = headItem(eq.head || (st >= 3 && !eq.head ? "band_red" : ""), u, 38, 16.5);
    const neck = `<path d="M74 70 L74 82 C77 84 83 84 86 82 L86 70Z" fill="url(#sk${u})" stroke="#9a5a36" stroke-width="1.1"/><path d="M74 76 C78 78 82 78 86 76" stroke="#c98258" stroke-width="1" fill="none"/>`;
    const markings = legend ? `<g filter="url(#gl${u})" opacity=".9"><path d="M40 104 C42 110 42 116 40 120 M120 104 C118 110 118 116 120 120" stroke="#ffb020" stroke-width="1.6" fill="none" stroke-linecap="round"/></g>` : "";
    const w = eq.weapon || (st >= 4 ? "bokken" : "");
    return `<svg viewBox="0 0 160 190" width="${size}" height="${size * 190 / 160}" aria-label="${esc(a.name || "Mosho")}">
      ${defs(u, P, hairDef + tpDef)}
      ${auraFx(eq.aura, st, P, u)}
      <ellipse cx="80" cy="184" rx="${42 * k}" ry="5" fill="#000" opacity=".35"/>
      <g transform="translate(80 184) scale(${k}) translate(-80 -184)">
        ${backEl(eq.back, { u })}
        ${pants}${skinArm(-1)}${skinArm(1)}${top}${belt}${markings}${bracers}${hands}${weaponEl(w, R, u)}
        <g transform="translate(80 82) scale(${hs}) translate(-80 -82)">${neck}${hairBack}${face}${bangs}${hair}${headEq}</g>
      </g>
    </svg>`;
  }

  // ----- Les 10 compagnons : des petits monstres qui évoluent en 3 formes (bébé, évolution, forme finale) -----
  // Stades 0-1 = bébé, 2-4 = évolution, 5-6 = forme finale (6 = légendaire, avec lueurs).
  const formOf = st => st <= 1 ? 0 : st <= 4 ? 1 : 2;
  const egg = (cx, cy, rx, ry, top = .82) => `M${cx} ${cy - ry} C${cx + rx * top} ${cy - ry} ${cx + rx} ${cy - ry * .3} ${cx + rx} ${cy + ry * .15} C${cx + rx} ${cy + ry * .8} ${cx + rx * .55} ${cy + ry} ${cx} ${cy + ry} C${cx - rx * .55} ${cy + ry} ${cx - rx} ${cy + ry * .8} ${cx - rx} ${cy + ry * .15} C${cx - rx} ${cy - ry * .3} ${cx - rx * top} ${cy - ry} ${cx} ${cy - ry}Z`;
  const mir = s => `<g transform="translate(160 0) scale(-1 1)">${s}</g>`;
  function eyePair(cx, cy, r, gap, P, u, fierce, glow, pupil = "slit") {
    const one = (x, d) => `${glow ? `<circle cx="${x}" cy="${cy}" r="${r * 1.7}" fill="url(#ey${u})" opacity=".55"/>` : ""}
      <path d="M${x - r * 1.15} ${cy + r * .1} C${x - r * .9} ${cy - r * 1.15} ${x + r * .9} ${cy - r * 1.2} ${x + r * 1.15} ${cy - r * .05} C${x + r * .8} ${cy + r * 1.05} ${x - r * .8} ${cy + r * 1.05} ${x - r * 1.15} ${cy + r * .1}Z" fill="#fff" stroke="${P.l}" stroke-width="1.1"/>
      <circle cx="${x + d * r * .08}" cy="${cy + r * .05}" r="${r * .72}" fill="url(#ir${u})"/>
      ${pupil === "slit" ? `<ellipse cx="${x + d * r * .08}" cy="${cy + r * .05}" rx="${r * .2}" ry="${r * .58}" fill="#0a0a12"/>` : `<circle cx="${x + d * r * .08}" cy="${cy + r * .08}" r="${r * .36}" fill="#0a0a12"/>`}
      <circle cx="${x + d * r * .08 + r * .28}" cy="${cy - r * .28}" r="${r * .24}" fill="#fff"/><circle cx="${x + d * r * .08 - r * .25}" cy="${cy + r * .32}" r="${r * .1}" fill="#fff" opacity=".8"/>
      ${fierce ? `<path d="M${x - d * r * 1.35} ${cy - r * 1.05} C${x - d * r * .6} ${cy - r * 1.35} ${x + d * r * .4} ${cy - r * 1.1} ${x + d * r * 1.25} ${cy - r * .45} C${x + d * r * .4} ${cy - r * .85} ${x - d * r * .5} ${cy - r * .95} ${x - d * r * 1.35} ${cy - r * .75}Z" fill="${P.l}"/>` : ""}`;
    return one(cx - gap, 1) + one(cx + gap, -1);
  }
  // ---- Accessoires d'anatomie (crêtes, cornes, queues, ailes) ----
  const A = {
    flameTuft: (P, u, cx, y, s) => `<path d="M${cx - 10 * s} ${y + 4} C${cx - 16 * s} ${y - 8 * s} ${cx - 8 * s} ${y - 18 * s} ${cx - 2 * s} ${y - 24 * s} C${cx - 2 * s} ${y - 14 * s} ${cx + 4 * s} ${y - 12 * s} ${cx + 6 * s} ${y - 14 * s} C${cx + 6 * s} ${y - 22 * s} ${cx + 12 * s} ${y - 28 * s} ${cx + 18 * s} ${y - 30 * s} C${cx + 14 * s} ${y - 18 * s} ${cx + 20 * s} ${y - 8 * s} ${cx + 10 * s} ${y + 4}Z" fill="url(#mn${u})" stroke="${P.m2}" stroke-width="1"/>`,
    horns: (P, u, cx, y, w, s, curl = 1) => [1, -1].map(d => `<path d="M${cx - d * w * .55} ${y + 6} C${cx - d * (w * .7 + 8 * s)} ${y - 10 * s} ${cx - d * (w * .7 + 14 * s * curl)} ${y - 22 * s} ${cx - d * (w * .55 + 22 * s * curl)} ${y - 30 * s} C${cx - d * (w * .5 + 6 * s)} ${y - 18 * s} ${cx - d * w * .25} ${y - 6 * s} ${cx - d * w * .2} ${y + 6}Z" fill="url(#hn${u})" stroke="${P.l}" stroke-width="1.1" stroke-linejoin="round"/>`).join(""),
    nubs: (P, u, cx, y, w) => [1, -1].map(d => `<path d="M${cx - d * w * .5} ${y + 5} C${cx - d * w * .55} ${y - 2} ${cx - d * w * .5} ${y - 6} ${cx - d * w * .42} ${y - 8} C${cx - d * w * .36} ${y - 4} ${cx - d * w * .3} ${y} ${cx - d * w * .28} ${y + 5}Z" fill="url(#hn${u})" stroke="${P.l}" stroke-width="1"/>`).join(""),
    dragonTail: (P, u, len, sp) => `<path d="M94 ${150} C${110 + len * .3} ${158} ${122 + len * .5} ${150} ${128 + len * .4} ${136 - len * .2} C${132 + len * .4} ${126 - len * .3} ${130 + len * .4} ${116 - len * .4} ${124 + len * .3} ${110 - len * .4} C${124 + len * .3} ${124 - len * .2} ${118 + len * .2} ${138} ${96} ${140}Z" fill="url(#bs${u})" stroke="${P.l}" stroke-width="1.3"/>` + (sp ? [[.35, .55], [.6, .75], [.85, .9]].map(([a, b]) => { const x = 96 + (32 + len * .4) * a, y = 150 - (36 + len * .6) * b + 8; return `<path d="M${x} ${y} C${x + 4} ${y - 7} ${x + 9} ${y - 8} ${x + 12} ${y - 6} C${x + 9} ${y - 2} ${x + 6} ${y + 2} ${x + 4} ${y + 4}Z" fill="url(#mn${u})"/>`; }).join("") : ""),
    finTail: (P, u, s) => `<path d="M94 150 C112 156 124 150 128 138 C${136 + 6 * s} ${128 - 6 * s} ${140 + 8 * s} ${112 - 10 * s} ${132} ${100 - 8 * s} C${128} ${116} ${120} ${132} ${96} ${140}Z" fill="url(#mn${u})" stroke="${P.l}" stroke-width="1.1" opacity=".95"/><path d="M104 146 C116 144 124 136 128 124 M110 148 C122 146 130 138 134 124" stroke="#fff" stroke-width=".9" fill="none" opacity=".5"/>`,
    spadeTail: (P, u) => `<path d="M94 152 C112 160 126 154 130 140 C132 132 130 126 126 122" stroke="${P.l}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M94 152 C112 160 126 154 130 140 C132 132 130 126 126 122" stroke="${P.s}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M126 108 C132 114 136 120 132 126 C129 124 126 124 123 126 C119 120 120 114 126 108Z" fill="url(#mn${u})" stroke="${P.l}" stroke-width="1"/>`,
    fluffTails: (P, u, n, ice) => Array.from({ length: n }, (_, i) => { const a = n === 1 ? 30 : -50 + i * (100 / (n - 1)); return `<g transform="rotate(${a} 80 160)"><path d="M80 160 C70 140 68 112 80 92 C92 112 90 140 80 160Z" fill="url(#bd${u})" stroke="${P.l}" stroke-width="1.1"/><path d="M80 112 C76 104 76 98 80 92 C84 98 84 104 80 112Z" fill="${ice ? `url(#mn${u})` : "#fff"}"/></g>`; }).join(""),
    starTail: (P, u) => `<path d="M94 156 C112 160 124 150 126 136 C127 128 124 122 120 118" stroke="${P.l}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M94 156 C112 160 124 150 126 136 C127 128 124 122 120 118" stroke="${P.b}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M120 104 L123 112 L131 112 L125 117 L127 125 L120 120 L113 125 L115 117 L109 112 L117 112Z" fill="#ffe27a" filter="url(#gl${u})"/>`,
    featherFan: (P, u, s) => [-62, -36, 36, 62].map(a => `<path d="M80 150 C${74} ${150 - 30 * s} ${76} ${150 - 50 * s} ${80} ${150 - 64 * s} C${84} ${150 - 50 * s} ${86} ${150 - 30 * s} ${80} 150Z" fill="url(#mn${u})" stroke="${P.l}" stroke-width=".9" transform="rotate(${a + 180} 80 150) translate(0 -2)"/>`).join(""),
    dragonWings: (P, u, s) => mir(`<path d="M62 104 C${50 - 10 * s} ${84 - 20 * s} ${30 - 20 * s} ${70 - 24 * s} ${10 - 10 * s} ${66 - 26 * s} C${18 - 8 * s} ${80 - 14 * s} ${16 - 6 * s} ${92 - 6 * s} ${22 - 4 * s} ${104} C${30} ${98} ${34} ${102} ${36} ${112} C${44} ${106} ${50} ${110} ${52} ${118}Z" fill="url(#wn${u})" stroke="${P.l}" stroke-width="1.2" stroke-linejoin="round"/><path d="M62 104 L${12 - 10 * s} ${68 - 26 * s} M58 108 L${24 - 4 * s} ${104} M56 112 L36 112" stroke="${P.l}" stroke-width="1" opacity=".6"/>`) + `<path d="M62 104 C${50 - 10 * s} ${84 - 20 * s} ${30 - 20 * s} ${70 - 24 * s} ${10 - 10 * s} ${66 - 26 * s} C${18 - 8 * s} ${80 - 14 * s} ${16 - 6 * s} ${92 - 6 * s} ${22 - 4 * s} ${104} C${30} ${98} ${34} ${102} ${36} ${112} C${44} ${106} ${50} ${110} ${52} ${118}Z" fill="url(#wn${u})" stroke="${P.l}" stroke-width="1.2" stroke-linejoin="round"/>`,
    batWings: (P, u, s) => { const w = `<path d="M60 ${108} C${48} ${92 - 10 * s} ${30 - 10 * s} ${86 - 14 * s} ${16 - 10 * s} ${90 - 10 * s} C${22 - 6 * s} ${98} ${20 - 4 * s} ${104} ${24 - 2 * s} ${112} C${32} ${106} ${38} ${110} ${40} ${118} C${46} ${112} ${52} ${114} ${56} ${120}Z" fill="url(#wn${u})" stroke="${P.l}" stroke-width="1.1" stroke-linejoin="round"/>`; return w + mir(w); },
    featherWings: (P, u, s, open) => { const w = open ? `<path d="M58 106 C${40} ${84 - 16 * s} ${18 - 10 * s} ${70 - 20 * s} ${2 - 6 * s} ${66 - 22 * s} C${8} ${80 - 10 * s} ${4} ${90} ${10} ${100} C${14} ${98} ${16} ${102} ${18} ${108} C${24} ${106} ${26} ${110} ${28} ${116} C${36} ${114} ${44} ${118} ${54} ${124}Z" fill="url(#wn${u})" stroke="${P.l}" stroke-width="1.1" stroke-linejoin="round"/>${[0, 1, 2].map(i => `<path d="M54 ${112 + i * 4} C${36 - i * 6} ${96 + i * 4} ${20 - i * 4} ${86 + i * 6} ${8 + i * 4} ${84 + i * 8}" stroke="#fff" stroke-width=".9" fill="none" opacity=".45"/>`).join("")}`
      : `<path d="M58 110 C46 112 40 124 42 138 C44 146 48 150 52 152 C52 144 54 136 58 128Z" fill="url(#wn${u})" stroke="${P.l}" stroke-width="1.1"/>`; return w + mir(w); },
    gills: (P, u, cx, cy, rx, s) => mir([-1, 0, 1].map(i => `<path d="M${cx - rx + 4} ${cy + i * 7 * s} C${cx - rx - 8 * s} ${cy - 4 + i * 9 * s} ${cx - rx - 16 * s} ${cy - 6 + i * 12 * s} ${cx - rx - 22 * s} ${cy - 2 + i * 14 * s} C${cx - rx - 14 * s} ${cy + 2 + i * 10 * s} ${cx - rx - 6 * s} ${cy + 4 + i * 8 * s} ${cx - rx + 4} ${cy + 4 + i * 7 * s}Z" fill="url(#mn${u})" stroke="${P.l}" stroke-width=".9"/>`).join("")) + [-1, 0, 1].map(i => `<path d="M${cx - rx + 4} ${cy + i * 7 * s} C${cx - rx - 8 * s} ${cy - 4 + i * 9 * s} ${cx - rx - 16 * s} ${cy - 6 + i * 12 * s} ${cx - rx - 22 * s} ${cy - 2 + i * 14 * s} C${cx - rx - 14 * s} ${cy + 2 + i * 10 * s} ${cx - rx - 6 * s} ${cy + 4 + i * 8 * s} ${cx - rx + 4} ${cy + 4 + i * 7 * s}Z" fill="url(#mn${u})" stroke="${P.l}" stroke-width=".9"/>`).join(""),
    finCrest: (P, u, cx, y, s) => `<path d="M${cx - 12 * s} ${y + 6} C${cx - 10 * s} ${y - 10 * s} ${cx - 2 * s} ${y - 22 * s} ${cx + 8 * s} ${y - 28 * s} C${cx + 4 * s} ${y - 16 * s} ${cx + 8 * s} ${y - 6 * s} ${cx + 12 * s} ${y + 4}Z" fill="url(#mn${u})" stroke="${P.l}" stroke-width="1"/><path d="M${cx - 6 * s} ${y} C${cx - 2 * s} ${y - 12 * s} ${cx + 2 * s} ${y - 18 * s} ${cx + 6 * s} ${y - 22 * s}" stroke="#fff" stroke-width=".9" fill="none" opacity=".6"/>`,
    pointEars: (P, u, cx, cy, rx, s) => mir(`<path d="M${cx - rx + 3} ${cy - 2} C${cx - rx - 10 * s} ${cy - 8 * s} ${cx - rx - 18 * s} ${cy - 16 * s} ${cx - rx - 24 * s} ${cy - 24 * s} C${cx - rx - 12 * s} ${cy - 20 * s} ${cx - rx - 2} ${cy - 16 * s} ${cx - rx + 8} ${cy - 10}Z" fill="url(#bd${u})" stroke="${P.l}" stroke-width="1.1"/>`) + `<path d="M${cx - rx + 3} ${cy - 2} C${cx - rx - 10 * s} ${cy - 8 * s} ${cx - rx - 18 * s} ${cy - 16 * s} ${cx - rx - 24 * s} ${cy - 24 * s} C${cx - rx - 12 * s} ${cy - 20 * s} ${cx - rx - 2} ${cy - 16 * s} ${cx - rx + 8} ${cy - 10}Z" fill="url(#bd${u})" stroke="${P.l}" stroke-width="1.1"/>`,
    tallEars: (P, u, cx, cy, rx, ry, s) => { const e = `<path d="M${cx - rx * .75} ${cy - ry * .45} C${cx - rx * .95} ${cy - ry - 14 * s} ${cx - rx * .8} ${cy - ry - 26 * s} ${cx - rx * .55} ${cy - ry - 34 * s} C${cx - rx * .3} ${cy - ry - 22 * s} ${cx - rx * .12} ${cy - ry - 8 * s} ${cx - rx * .15} ${cy - ry * .75}Z" fill="url(#bd${u})" stroke="${P.l}" stroke-width="1.1"/><path d="M${cx - rx * .66} ${cy - ry * .6} C${cx - rx * .8} ${cy - ry - 10 * s} ${cx - rx * .7} ${cy - ry - 20 * s} ${cx - rx * .55} ${cy - ry - 26 * s} C${cx - rx * .4} ${cy - ry - 16 * s} ${cx - rx * .28} ${cy - ry - 6 * s} ${cx - rx * .3} ${cy - ry * .75}Z" fill="${P.p}" opacity=".85"/>`; return e + mir(e); },
    rockCrown: (P, u, cx, y, s) => [[-12, 0, 9], [0, -6, 11], [12, 0, 9]].map(([dx, dy, r]) => `<path d="${egg(cx + dx * s, y + dy * s, r * s, r * .9 * s, .6)}" fill="url(#bd${u})" stroke="${P.l}" stroke-width="1.1"/>`).join(""),
    crystals: (P, u, x, y, s) => `<g filter="url(#gl${u})"><path d="M${x} ${y} L${x - 4 * s} ${y - 14 * s} L${x} ${y - 24 * s} L${x + 4 * s} ${y - 14 * s}Z M${x + 7 * s} ${y + 2} L${x + 5 * s} ${y - 10 * s} L${x + 10 * s} ${y - 16 * s} L${x + 12 * s} ${y - 6 * s}Z" fill="url(#mn${u})" stroke="${P.l}" stroke-width=".8"/></g>`,
    featherCrest: (P, u, cx, y, s) => [-16, 0, 16].map((a, i) => `<path d="M${cx} ${y + 4} C${cx - 6 * s} ${y - 10 * s} ${cx - 4 * s} ${y - 24 * s} ${cx} ${y - (32 + (i === 1 ? 8 : 0)) * s} C${cx + 4 * s} ${y - 24 * s} ${cx + 6 * s} ${y - 10 * s} ${cx} ${y + 4}Z" fill="url(#mn${u})" stroke="${P.l}" stroke-width=".9" transform="rotate(${a + 10} ${cx} ${y + 4})"/>`).join(""),
    plume: (P, u, cx, y, s) => `<path d="M${cx} ${y + 3} C${cx - 4 * s} ${y - 8 * s} ${cx + 2 * s} ${y - 18 * s} ${cx + 10 * s} ${y - 18 * s} C${cx + 16 * s} ${y - 18 * s} ${cx + 16 * s} ${y - 10 * s} ${cx + 11 * s} ${y - 9 * s} C${cx + 8 * s} ${y - 9 * s} ${cx + 6 * s} ${y - 11 * s} ${cx + 8 * s} ${y - 13 * s}" stroke="url(#mn${u})" stroke-width="${4 * s}" fill="none" stroke-linecap="round"/>`,
    halo: (P, u, cx, y, w) => `<ellipse cx="${cx}" cy="${y}" rx="${w}" ry="${w * .26}" fill="none" stroke="#ffe27a" stroke-width="3" filter="url(#gl${u})"/>`,
    crescent: (P, u, cx, y, s) => `<path d="M${cx - 7 * s} ${y} C${cx - 7 * s} ${y - 9 * s} ${cx + 4 * s} ${y - 12 * s} ${cx + 8 * s} ${y - 6 * s} C${cx + 2 * s} ${y - 8 * s} ${cx - 3 * s} ${y - 4 * s} ${cx - 1 * s} ${y + 3 * s} C${cx - 4 * s} ${y + 3 * s} ${cx - 7 * s} ${y + 2 * s} ${cx - 7 * s} ${y}Z" fill="#ffe27a" filter="url(#gl${u})"/>`,
    starMane: (P, u, cx, cy, r) => { const n = 14, pt = (i, m) => { const a = i / n * Math.PI * 2; return `${cx + Math.cos(a) * r * m} ${cy + Math.sin(a) * r * m * .95}`; }; return `<path d="M${pt(0, 1)} ${Array.from({ length: n }, (_, i) => `Q${pt(i + .5, 1.32)} ${pt(i + 1, 1)}`).join(" ")}Z" fill="url(#mn${u})" stroke="${P.l}" stroke-width="1"/>${Array.from({ length: 12 }, (_, i) => `<circle cx="${cx + Math.cos(i * .52) * r * 1.05}" cy="${cy + Math.sin(i * .52) * r}" r="${i % 3 ? .9 : 1.5}" fill="#fff" opacity=".9"/>`).join("")}`; },
    sprout: (P, u, cx, y, s) => `<path d="M${cx} ${y + 4} C${cx} ${y - 4 * s} ${cx + 1} ${y - 8 * s} ${cx + 2} ${y - 12 * s}" stroke="#5a8a2a" stroke-width="${2.4 * s}" fill="none"/><path d="M${cx + 2} ${y - 11 * s} C${cx + 10 * s} ${y - 22 * s} ${cx + 20 * s} ${y - 14 * s} ${cx + 18 * s} ${y - 10 * s} C${cx + 12 * s} ${y - 6 * s} ${cx + 6 * s} ${y - 8 * s} ${cx + 2} ${y - 11 * s}Z M${cx + 1} ${y - 8 * s} C${cx - 8 * s} ${y - 18 * s} ${cx - 16 * s} ${y - 10 * s} ${cx - 14 * s} ${y - 6 * s} C${cx - 8 * s} ${y - 3 * s} ${cx - 3 * s} ${y - 5 * s} ${cx + 1} ${y - 8 * s}Z" fill="#7cd35a" stroke="${P.l}" stroke-width=".9"/>`,
    tree: (P, u, cx, y, s) => `<path d="M${cx - 4 * s} ${y + 4} C${cx - 4 * s} ${y - 14 * s} ${cx - 2 * s} ${y - 24 * s} ${cx} ${y - 32 * s} C${cx + 2 * s} ${y - 24 * s} ${cx + 4 * s} ${y - 14 * s} ${cx + 4 * s} ${y + 4}Z" fill="#7a5230" stroke="#3a240f" stroke-width="1"/>${[[-14, -34, 15], [12, -38, 16], [0, -50, 17], [-22, -46, 11], [22, -50, 11]].map(([dx, dy, r], i) => `<circle cx="${cx + dx * s}" cy="${y + dy * s}" r="${r * s}" fill="${i % 2 ? `url(#mn${u})` : "#6cc04a"}" stroke="${P.l}" stroke-width=".8" opacity=".97"/>`).join("")}`,
    whiskers: (P, u, cx, y, s) => mir(`<path d="M${cx - 8} ${y} C${cx - 22 * s} ${y + 2} ${cx - 34 * s} ${y - 6} ${cx - 44 * s} ${y + 6 * s}" stroke="${P.m1}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`) + `<path d="M${cx - 8} ${y} C${cx - 22 * s} ${y + 2} ${cx - 34 * s} ${y - 6} ${cx - 44 * s} ${y + 6 * s}" stroke="${P.m1}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`,
    antlers: (P, u, cx, y, s) => { const h = `<path d="M${cx - 8} ${y + 4} C${cx - 12 * s} ${y - 8 * s} ${cx - 16 * s} ${y - 18 * s} ${cx - 22 * s} ${y - 26 * s} M${cx - 14 * s} ${y - 12 * s} C${cx - 22 * s} ${y - 14 * s} ${cx - 28 * s} ${y - 12 * s} ${cx - 32 * s} ${y - 8 * s} M${cx - 18 * s} ${y - 20 * s} C${cx - 14 * s} ${y - 26 * s} ${cx - 12 * s} ${y - 32 * s} ${cx - 12 * s} ${y - 38 * s}" stroke="url(#hn${u})" stroke-width="${3 * s}" fill="none" stroke-linecap="round"/>`; return h + mir(h); }
  };
  // ---- Les lignées : chaque forme décrit tête, corps, membres et ses accessoires ----
  const LINES = {
    mosho: [ // dragon de feu : salamandre, dragonnet, dragon ailé
      { head: [86, 27, 24, .7], body: [146, 21, 26], arms: "small", legs: "stub", mouth: "fang", eye: 7.2, scales: 1,
        back: (P, u) => A.dragonTail(P, u, 0, 1), top: (P, u, h) => A.flameTuft(P, u, 80, h.y, .8) + A.nubs(P, u, 80, h.y + 6, h.w * 1.4) },
      { head: [66, 24, 21, 1], body: [124, 25, 36], arms: "full", legs: "digi", mouth: "fang", eye: 5.6, fierce: 1, scales: 1,
        back: (P, u) => A.dragonTail(P, u, 20, 1), top: (P, u, h) => A.flameTuft(P, u, 80, h.y + 2, 1.05) + A.horns(P, u, 80, h.y + 4, h.w * 1.3, .8) },
      { head: [60, 25, 21, 1], body: [122, 30, 40], arms: "full", legs: "digi", mouth: "fang", eye: 5.4, fierce: 1, scales: 1,
        back: (P, u) => A.dragonWings(P, u, 1) + A.dragonTail(P, u, 34, 1), top: (P, u, h) => A.flameTuft(P, u, 80, h.y + 2, 1.25) + A.horns(P, u, 80, h.y + 4, h.w * 1.4, 1.2) }
    ],
    mizuko: [ // axolotl, ondin, dragon des mers
      { head: [94, 31, 22, .3], body: [148, 20, 24], arms: "small", legs: "stub", mouth: "smile", eye: 6.2, pupil: "round",
        back: (P, u) => A.finTail(P, u, 0), top: (P, u, h) => A.gills(P, u, 80, h.cy - 2, h.rx, .8) },
      { head: [70, 26, 20, .5], body: [126, 24, 34], arms: "full", legs: "digi", mouth: "fang", eye: 5.4, fierce: 1,
        back: (P, u) => A.finTail(P, u, 1), top: (P, u, h) => A.gills(P, u, 80, h.cy - 2, h.rx, 1) + A.finCrest(P, u, 80, h.y + 2, 1) },
      { head: [62, 26, 20, .7], body: [122, 29, 40], arms: "full", legs: "digi", mouth: "fang", eye: 5.2, fierce: 1,
        back: (P, u) => A.batWings(P, u, .6) + A.finTail(P, u, 1.6), top: (P, u, h) => A.gills(P, u, 80, h.cy - 2, h.rx, 1.2) + A.finCrest(P, u, 80, h.y + 2, 1.3) + A.horns(P, u, 80, h.y + 4, h.w * 1.2, .7, .6) }
    ],
    iwamo: [ // caillou, golem, titan de pierre
      { head: [148, 33, 30, 0], body: null, arms: "none", legs: "stub", mouth: "flat", eye: 6.4, pupil: "round", rock: 1,
        top: (P, u, h) => A.crystals(P, u, 92, h.y + 10, .7) },
      { head: [74, 19, 16, 0], body: [128, 34, 36], arms: "big", legs: "stub", mouth: "flat", eye: 4.6, fierce: 1, rock: 1,
        top: (P, u, h) => A.rockCrown(P, u, 80, h.y + 2, .7), over: (P, u) => A.crystals(P, u, 46, 100, .8) + mir(A.crystals(P, u, 46, 100, .8)) },
      { head: [70, 20, 17, 0], body: [126, 38, 40], arms: "big", legs: "stub", mouth: "flat", eye: 4.6, fierce: 1, rock: 1,
        top: (P, u, h) => A.rockCrown(P, u, 80, h.y + 2, .95), over: (P, u) => A.crystals(P, u, 42, 96, 1.2) + mir(A.crystals(P, u, 42, 96, 1.2)) }
    ],
    kazemo: [ // poussin, faucon, tengu des vents
      { head: [130, 30, 30, 0], body: null, arms: "wing", legs: "talon", mouth: "beak", eye: 7, pupil: "round",
        top: (P, u, h) => A.plume(P, u, 80, h.y + 2, 1) },
      { head: [70, 22, 20, 0], body: [126, 24, 34], arms: "wing", legs: "talon", mouth: "beak", eye: 5.4, fierce: 1,
        back: (P, u) => A.featherFan(P, u, .8), top: (P, u, h) => A.featherCrest(P, u, 80, h.y + 4, .8) },
      { head: [62, 22, 20, 0], body: [122, 27, 38], arms: "wingOpen", legs: "talon", mouth: "beak", eye: 5.2, fierce: 1, mask: 1,
        back: (P, u) => A.featherFan(P, u, 1.1), top: (P, u, h) => A.featherCrest(P, u, 80, h.y + 4, 1.2) }
    ],
    raiko: [ // dragon-serpent des orages, façon dragon céleste
      { serpent: 0 }, { serpent: 1 }, { serpent: 2 }
    ],
    kagemo: [ // diablotin, démon, seigneur des ombres
      { head: [96, 26, 24, .2], body: [150, 18, 22], arms: "small", legs: "stub", mouth: "grin", eye: 7, fierce: 0,
        back: (P, u) => A.batWings(P, u, 0) + A.spadeTail(P, u), top: (P, u, h) => A.pointEars(P, u, 80, h.cy, h.rx, .7) + `<path d="M76 ${h.y + 6} C76 ${h.y - 6} 79 ${h.y - 14} 84 ${h.y - 20} C84 ${h.y - 10} 86 ${h.y - 2} 86 ${h.y + 6}Z" fill="url(#hn${u})" stroke="${P.l}" stroke-width="1"/>` },
      { head: [68, 21, 20, .3], body: [124, 24, 34], arms: "full", legs: "digi", mouth: "grin", eye: 5.4, fierce: 1,
        back: (P, u) => A.batWings(P, u, .7) + A.spadeTail(P, u), top: (P, u, h) => A.pointEars(P, u, 80, h.cy, h.rx, .9) + A.horns(P, u, 80, h.y + 4, h.w * 1.2, .8, 1.3) },
      { head: [62, 21, 20, .3], body: [122, 29, 40], arms: "full", legs: "digi", mouth: "grin", eye: 5.2, fierce: 1,
        back: (P, u) => A.batWings(P, u, 1.5) + A.spadeTail(P, u), top: (P, u, h) => A.pointEars(P, u, 80, h.cy, h.rx, 1) + A.horns(P, u, 80, h.y + 4, h.w * 1.3, 1.25, 1.5) }
    ],
    yukimo: [ // renardeau, kitsune, kitsune à cinq queues
      { head: [102, 24, 20, .6], body: [152, 20, 24], arms: "none", legs: "paws", mouth: "cat", eye: 6.4,
        back: (P, u) => A.fluffTails(P, u, 1, 0), top: (P, u, h) => A.tallEars(P, u, 80, h.cy, h.rx, h.ry, .5) },
      { head: [82, 22, 19, .7], body: [138, 24, 32], arms: "none", legs: "paws", mouth: "cat", eye: 5.4, fierce: 1,
        back: (P, u) => A.fluffTails(P, u, 3, 1), top: (P, u, h) => A.tallEars(P, u, 80, h.cy, h.rx, h.ry, .7) + A.crystals(P, u, 80, h.y + 14, .5) },
      { head: [76, 22, 19, .7], body: [134, 27, 36], arms: "none", legs: "paws", mouth: "cat", eye: 5.2, fierce: 1,
        back: (P, u) => A.fluffTails(P, u, 5, 1), top: (P, u, h) => A.tallEars(P, u, 80, h.cy, h.rx, h.ry, .85) + A.crystals(P, u, 78, h.y + 12, .8) }
    ],
    morimo: [ // pousse-tortue, tortue-buisson, tortue-forêt
      { head: [118, 19, 16, .3], body: [158, 28, 20], shell: 1, arms: "none", legs: "stub", mouth: "smile", eye: 5.6, pupil: "round",
        top: (P, u, h) => A.sprout(P, u, 80, h.y + 2, 1) },
      { head: [104, 19, 16, .4], body: [150, 38, 28], shell: 1, arms: "none", legs: "stub", mouth: "fang", eye: 4.8, fierce: 1,
        back: (P, u) => A.tree(P, u, 104, 132, .6) + A.tree(P, u, 58, 134, .45), top: (P, u, h) => A.sprout(P, u, 80, h.y + 2, 1.2) },
      { head: [100, 19, 16, .4], body: [146, 44, 32], shell: 1, arms: "none", legs: "stub", mouth: "fang", eye: 4.8, fierce: 1,
        back: (P, u) => A.tree(P, u, 80, 120, 1.15), top: (P, u, h) => A.antlers(P, u, 80, h.y + 4, .8) }
    ],
    hikari: [ // boule-esprit, oiseau-esprit, phénix de lumière
      { head: [142, 30, 30, 0], body: null, arms: "wing", legs: "stub", mouth: "beak", eye: 6.6, pupil: "round",
        top: (P, u, h) => A.plume(P, u, 80, h.y + 2, 1.1) + A.plume(P, u, 74, h.y + 4, .7) },
      { head: [80, 22, 20, 0], body: [134, 25, 32], arms: "wing", legs: "talon", mouth: "beak", eye: 5.6,
        back: (P, u) => A.featherFan(P, u, .9), top: (P, u, h) => A.featherCrest(P, u, 80, h.y + 4, .7) },
      { head: [66, 21, 19, 0], body: [124, 26, 36], arms: "wingOpen", legs: "talon", mouth: "beak", eye: 5.2, fierce: 1,
        back: (P, u) => A.featherFan(P, u, 1.6), top: (P, u, h) => A.featherCrest(P, u, 80, h.y + 4, 1.1) + A.halo(P, u, 80, h.y - 26, 20) }
    ],
    hoshimo: [ // chaton cosmique, panthère des étoiles, lion céleste
      { head: [100, 25, 21, .35], body: [150, 19, 23], arms: "none", legs: "paws", mouth: "cat", eye: 7, stars: 1,
        back: (P, u) => A.starTail(P, u), top: (P, u, h) => A.tallEars(P, u, 80, h.cy, h.rx, h.ry, .3) },
      { head: [80, 21, 18, .5], body: [136, 24, 34], arms: "none", legs: "paws", mouth: "cat", eye: 5.4, fierce: 1, stars: 1,
        back: (P, u) => A.starTail(P, u), top: (P, u, h) => A.tallEars(P, u, 80, h.cy, h.rx, h.ry, .35) + A.crescent(P, u, 80, h.y + 10, 1) },
      { head: [76, 21, 18, .5], body: [134, 28, 38], arms: "none", legs: "paws", mouth: "cat", eye: 5.2, fierce: 1, stars: 1,
        back: (P, u, h) => A.starTail(P, u), top: (P, u, h) => A.tallEars(P, u, 80, h.cy, h.rx, h.ry, .35) + A.crescent(P, u, 80, h.y + 10, 1.2), mane: 1 }
    ]
  };
  // Vêtements posés sur le corps (découpés à sa forme)
  function garment(body, bodyPath, P, u, bc, st) {
    const [cx, cy, rx, ry] = body, cid = "cl" + u, clip = `<clipPath id="${cid}"><path d="${bodyPath}"/></clipPath>`;
    const lapels = c => `<path d="M${cx - rx * .55} ${cy - ry} C${cx - rx * .2} ${cy - ry * .4} ${cx} ${cy} ${cx + rx * .25} ${cy + ry * .35} M${cx + rx * .55} ${cy - ry} C${cx + rx * .25} ${cy - ry * .5} ${cx + rx * .1} ${cy - ry * .2} ${cx - rx * .05} ${cy + ry * .05}" stroke="${c}" stroke-width="${Math.max(3, rx * .16)}" fill="none" stroke-linecap="round"/>`;
    let inner = "";
    if (body && st != null) {
      const e = arguments[6] || "";
      if (e === "gi_white" || e === "hakama") inner = `<rect x="0" y="0" width="160" height="190" fill="url(#gw${u})"/>${lapels("#d9d2c3")}`;
      if (e === "gi_navy") inner = `<rect x="0" y="0" width="160" height="190" fill="url(#gn${u})"/>${lapels("#ff8a3d")}`;
      if (e === "hakama") inner += `<rect x="0" y="${cy + ry * .3}" width="160" height="190" fill="url(#hk${u})"/>${[-.5, 0, .5].map(d => `<path d="M${cx + d * rx} ${cy + ry * .35} L${cx + d * rx * 1.2} ${cy + ry * 1.2}" stroke="#2a3350" stroke-width="1.4"/>`).join("")}`;
      if (e === "armor") inner = `<rect x="0" y="0" width="160" height="190" fill="url(#lq${u})"/>${[-.45, -.1, .25].map(d => `<path d="M${cx - rx} ${cy + d * ry} C${cx - rx * .4} ${cy + d * ry - 5} ${cx + rx * .4} ${cy + d * ry - 5} ${cx + rx} ${cy + d * ry}" stroke="url(#gd${u})" stroke-width="2" fill="none"/>`).join("")}<circle cx="${cx}" cy="${cy - ry * .65}" r="${rx * .15}" fill="url(#gd${u})"/>`;
      if (st >= 2 && e !== "armor") inner += `<rect x="0" y="${cy + ry * .22}" width="160" height="${Math.max(6, ry * .2)}" fill="${bc}"/><rect x="0" y="${cy + ry * .22}" width="160" height="${Math.max(6, ry * .2)}" fill="#000" opacity=".12"/>`;
    }
    if (!inner) return "";
    const knot = st >= 2 && arguments[6] !== "armor" ? `<path d="M${cx - 3} ${cy + ry * .32} C${cx - 5} ${cy + ry * .55} ${cx - 8} ${cy + ry * .7} ${cx - 11} ${cy + ry * .82} M${cx + 3} ${cy + ry * .32} C${cx + 5} ${cy + ry * .55} ${cx + 8} ${cy + ry * .7} ${cx + 11} ${cy + ry * .82}" stroke="${bc}" stroke-width="4" stroke-linecap="round" fill="none"/>` : "";
    return `<defs>${clip}</defs><g clip-path="url(#${cid})" opacity=".97">${inner}</g>${knot}`;
  }
  function serpent(F, P, u, st, eq) {
    // Dragon-serpent flottant : corps en S, moustaches, cornes en bois, crinière
    const len = [0, 1, 2][F], k2 = 1 + F * .12;
    const spine = F === 0 ? "M56 170 C34 156 44 130 70 138 C96 146 112 128 102 110" : F === 1 ? "M40 168 C16 150 30 118 62 128 C96 138 120 120 110 96 C102 78 88 80 84 70" : "M30 176 C4 158 14 120 50 132 C88 144 128 136 126 104 C124 80 96 86 92 64";
    const tailTip = F === 0 ? [56, 170] : F === 1 ? [40, 168] : [30, 176];
    const head = F === 0 ? [102, 100] : F === 1 ? [84, 62] : [92, 56];
    const w = [13, 15, 17][F];
    const [hx, hy] = head;
    const body = `<path d="${spine}" stroke="${P.l}" stroke-width="${w + 3}" fill="none" stroke-linecap="round"/><path d="${spine}" stroke="url(#bd${u})" stroke-width="${w}" fill="none" stroke-linecap="round"/><path d="${spine}" stroke="${P.p}" stroke-width="${w * .32}" fill="none" stroke-linecap="round" stroke-dasharray="3 3" opacity=".75" transform="translate(1.5 2.5)"/>
      <path d="${spine}" stroke="url(#mn${u})" stroke-width="3" fill="none" stroke-dasharray="2 7" stroke-linecap="round" transform="translate(-2 -${w * .45})"/>`;
    const tuft = `<path d="M${tailTip[0]} ${tailTip[1]} C${tailTip[0] - 12} ${tailTip[1] + 4} ${tailTip[0] - 18} ${tailTip[1] - 6} ${tailTip[0] - 20} ${tailTip[1] - 16} C${tailTip[0] - 12} ${tailTip[1] - 8} ${tailTip[0] - 6} ${tailTip[1] - 10} ${tailTip[0] - 2} ${tailTip[1] - 4}Z" fill="url(#mn${u})"/>`;
    const claws = false ? [[62, 132], [104, 120]].map(([x, y]) => `<path d="M${x} ${y} C${x - 2} ${y + 6} ${x - 6} ${y + 10} ${x - 10} ${y + 12} M${x - 10} ${y + 12} l-3 2 M${x - 10} ${y + 12} l-1 4" stroke="${P.l}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`).join("") : "";
    const s = [.8, 1, 1.15][F];
    const hd = `<g transform="translate(${hx} ${hy}) scale(${s}) translate(-80 -60)">
      ${F >= 1 ? `<path d="M64 52 C54 44 50 34 52 24 C56 32 62 36 68 36 C64 28 66 20 72 14 C72 24 76 30 82 32 C84 24 90 18 98 16 C94 26 96 34 100 40 C104 36 110 34 114 36 C110 42 104 50 98 54Z" fill="url(#mn${u})" stroke="${P.l}" stroke-width="1"/>` : ""}
      ${A.antlers ? `<g transform="translate(0 2)">${F >= 1 ? A.antlers(P, u, 80, 46, .6 + F * .15) : A.nubs(P, u, 80, 46, 30)}</g>` : ""}
      <path d="M60 58 C60 46 70 40 82 40 C94 40 102 46 102 56 C104 60 110 62 114 66 C114 74 106 78 96 78 C88 80 76 80 68 76 C62 72 60 66 60 58Z" fill="url(#bd${u})" stroke="${P.l}" stroke-width="1.3"/>
      <path d="M90 66 C98 66 108 66 114 66 C112 72 104 76 94 76 C90 74 88 70 90 66Z" fill="url(#pl${u})" opacity=".9"/><circle cx="110" cy="64" r="1.3" fill="${P.l}"/>
      <path d="M94 74 l2 4 l2 -3 M100 74 l1.6 3.4 l1.6 -3" fill="#fff" stroke="${P.l}" stroke-width=".6"/>
      ${eyePair(80, 54, 5.2, 7, P, u, F >= 1, st >= 4)}
      <path d="M108 70 C118 74 126 72 ${132 + F * 8} ${80 + F * 4} M106 64 C116 58 124 58 ${130 + F * 8} ${50 - F * 2}" stroke="${P.m1}" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    </g>`;
    const bodyA = F === 0 ? [76, 140, 14, 14] : F === 1 ? [76, 130, 16, 14] : [76, 138, 18, 16];
    const markings = st >= 6 ? `<path d="${spine}" stroke="#fff" stroke-width="1.6" fill="none" opacity=".8" filter="url(#gl${u})" stroke-dasharray="10 14"/>` : "";
    return { under: tuft + body + claws + markings, head: hd, A: { head: [hx + (F === 0 ? 2 : 0), hy - 16 * s, 16 * s], body: bodyA, F: null } };
  }
  function drawMonster(a, lv, size, st) {
    const eq = a.eq || {}, id = SPECIES[a.species] ? a.species : "mosho", P = PAL[id], u = Math.random().toString(36).slice(2, 7);
    const f = formOf(st), C = LINES[id][f], legend = st >= 6;
    const k = [.7, .78, .78, .86, .93, .95, 1][st];
    const BELTS = ["#f3f1ee", "#ffd166", "#ff9a52", "#4cd48a", "#6b9bff", "#9b6b43", "#1b1b1f"];
    const bc = BELTS[Math.min(6, Math.floor((lv - 1) / 2))];
    const irisDef = `<radialGradient id="ir${u}" cx=".4" cy=".35"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="${legend ? "#fff6c2" : P.e}"/><stop offset="1" stop-color="${legend ? "#ff9a1e" : P.s}"/></radialGradient>
      <linearGradient id="wn${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${P.m1}"/><stop offset="1" stop-color="${P.m2}" stop-opacity=".9"/></linearGradient>`;
    let under = "", torso = "", over = "", head = "", Anch;
    if (C.serpent != null) {
      const S = serpent(C.serpent, P, u, st, eq); under = S.under; head = S.head; Anch = S.A;
    } else {
      const [hcy, hrx, hry, snout] = C.head, H = { cy: hcy, rx: hrx, ry: hry, y: hcy - hry, w: hrx };
      const B = C.body ? [80, C.body[0], C.body[1], C.body[2]] : [80, hcy + hry * .2, hrx * .9, hry * .8];
      const bodyPath = C.shell ? `M${80 - B[2]} ${B[1] + B[3] * .4} C${80 - B[2]} ${B[1] - B[3] * 1.2} ${80 + B[2]} ${B[1] - B[3] * 1.2} ${80 + B[2]} ${B[1] + B[3] * .4} C${80 + B[2] * .6} ${B[1] + B[3] * .7} ${80 - B[2] * .6} ${B[1] + B[3] * .7} ${80 - B[2]} ${B[1] + B[3] * .4}Z` : egg(80, B[1], B[2], B[3], .78);
      // jambes
      const foot = C.legs === "stub" ? `<path d="${egg(66, 178, C.rock ? 13 : 10, 7, .9)}" fill="url(#bd${u})" stroke="${P.l}" stroke-width="1.2"/>${mir(`<path d="${egg(66, 178, C.rock ? 13 : 10, 7, .9)}" fill="url(#bs${u})" stroke="${P.l}" stroke-width="1.2"/>`)}${C.rock ? "" : [60, 66, 72].map(x => `<path d="M${x} 184 l0 2.4" stroke="${P.p}" stroke-width="1.6" stroke-linecap="round"/>`).join("")}`
        : C.legs === "digi" ? (() => { const l = `<path d="M62 ${B[1] + B[3] * .55} C52 ${B[1] + B[3] * .65} 48 152 51 162 C53 168 57 170 59 172 C55 175 51 178 50 182 C56 185 68 185 73 183 C73 177 71 171 73 165 C77 157 77 ${B[1] + B[3] * .7} 73 ${B[1] + B[3] * .6}Z" fill="url(#bd${u})" stroke="${P.l}" stroke-width="1.3"/><path d="M52 183 l-2 3 M58 184.5 l-1 3 M64 184.5 l0 3" stroke="${P.p}" stroke-width="1.8" stroke-linecap="round"/>`; return l + mir(l.replace(`url(#bd${u})`, `url(#bs${u})`)); })()
        : C.legs === "talon" ? (() => { const l = `<path d="M70 ${B[1] + B[3] * .8} L68 176" stroke="#e8a23a" stroke-width="4" stroke-linecap="round"/><path d="M68 176 C64 178 60 181 58 184 M68 176 L68 185 M68 176 C72 178 75 181 77 184" stroke="#e8a23a" stroke-width="3" stroke-linecap="round" fill="none"/>`; return l + mir(l); })()
        : C.legs === "paws" ? `${mir(`<path d="${egg(58, 166, 16, 15, .8)}" fill="url(#bs${u})" stroke="${P.l}" stroke-width="1.2"/>`)}<path d="${egg(58, 166, 16, 15, .8)}" fill="url(#bd${u})" stroke="${P.l}" stroke-width="1.2"/>` : "";
      const paws = C.legs === "paws" ? [70, 90].map(x => `<path d="${egg(x, 179, 8, 6, .9)}" fill="url(#bd${u})" stroke="${P.l}" stroke-width="1.1"/><path d="M${x - 3} 182 v2 M${x} 182.6 v2 M${x + 3} 182 v2" stroke="${P.l}" stroke-width=".9" opacity=".6"/>`).join("") : "";
      under = (C.back ? C.back(P, u, H) : "") + foot;
      // corps
      if (C.body) {
        const bellyP = C.shell ? `<path d="M${80 - B[2] * .62} ${B[1] + B[3] * .45} C${80 - B[2] * .5} ${B[1] + B[3] * .2} ${80 + B[2] * .5} ${B[1] + B[3] * .2} ${80 + B[2] * .62} ${B[1] + B[3] * .45} C${80 + B[2] * .4} ${B[1] + B[3] * .62} ${80 - B[2] * .4} ${B[1] + B[3] * .62} ${80 - B[2] * .62} ${B[1] + B[3] * .45}Z" fill="url(#pl${u})"/>`
          : `<path d="${egg(80, B[1] + B[3] * .12, B[2] * .58, B[3] * .78, .7)}" fill="url(#pl${u})" stroke="${P.l}" stroke-width=".8" stroke-opacity=".4"/>` + (C.scales ? [-.25, .1, .45].map(d => `<path d="M${80 - B[2] * .45} ${B[1] + d * B[3]} C${80 - B[2] * .2} ${B[1] + d * B[3] + 3} ${80 + B[2] * .2} ${B[1] + d * B[3] + 3} ${80 + B[2] * .45} ${B[1] + d * B[3]}" stroke="${P.s}" stroke-width="1.1" fill="none" opacity=".5"/>`).join("") : "");
        const shellPat = C.shell ? `<g clip-path="url(#sh${u})" opacity=".55">${[-.6, -.2, .2, .6].map(d => `<path d="${egg(80 + d * B[2], B[1] - B[3] * .35, B[2] * .2, B[3] * .3, .8)}" fill="none" stroke="${P.l}" stroke-width="1.2"/>`).join("")}</g><defs><clipPath id="sh${u}"><path d="${bodyPath}"/></clipPath></defs>` : "";
        const rocky = C.rock ? `<path d="M${80 - B[2] * .7} ${B[1] - B[3] * .5} l8 6 M${80 + B[2] * .5} ${B[1] - B[3] * .2} l-6 9 M${80 - B[2] * .2} ${B[1] + B[3] * .5} l7 -4" stroke="${P.l}" stroke-width="1.2" opacity=".5"/>` : "";
        const stars = C.stars ? Array.from({ length: 7 }, (_, i) => `<circle cx="${80 + Math.cos(i * 2.1) * B[2] * .6}" cy="${B[1] + Math.sin(i * 1.7) * B[3] * .6}" r="${i % 3 ? .9 : 1.5}" fill="#fff" opacity=".85"/>`).join("") : "";
        torso = `<path d="${bodyPath}" fill="url(#bd${u})" stroke="${P.l}" stroke-width="1.4"/>${eq.body ? "" : bellyP}${shellPat}${rocky}${stars}<path d="M${80 - B[2] * .82} ${B[1] - B[3] * .3} C${80 - B[2] * .9} ${B[1]} ${80 - B[2] * .85} ${B[1] + B[3] * .3} ${80 - B[2] * .7} ${B[1] + B[3] * .55}" stroke="#fff" stroke-width="1.6" fill="none" opacity=".28" stroke-linecap="round"/>`;
        torso += garment(B, bodyPath, P, u, bc, st, eq.body);
      }
      // bras
      let F = null;
      const r = C.arms === "big" ? 12 : C.arms === "full" ? 9 : 5.5;
      if (C.arms === "small") { F = [[80 - B[2] - 2, B[1] + B[3] * .05, r], [80 + B[2] + 2, B[1] + B[3] * .05, r]]; over += `<path d="${egg(80 - B[2] + 1, B[1] - B[3] * .18, 5.5, 9, .8)}" fill="url(#bd${u})" stroke="${P.l}" stroke-width="1.1" transform="rotate(24 ${80 - B[2]} ${B[1] - B[3] * .18})"/>` + mir(`<path d="${egg(80 - B[2] + 1, B[1] - B[3] * .18, 5.5, 9, .8)}" fill="url(#bs${u})" stroke="${P.l}" stroke-width="1.1" transform="rotate(24 ${80 - B[2]} ${B[1] - B[3] * .18})"/>`); }
      if (C.arms === "full" || C.arms === "big") {
        const sx = 80 - B[2] + 4, sy = B[1] - B[3] * .68, fx = 80 - B[2] - (C.arms === "big" ? 14 : 11), fy = B[1] + B[3] * .2, t = C.arms === "big" ? 1.5 : 1;
        const arm = fill => `<path d="M${sx + 2} ${sy - 3} C${sx - 12 * t} ${sy - 1} ${fx - 6 * t} ${fy - 30} ${fx - 5 * t} ${fy - 4} L${fx + 7 * t} ${fy - 2} C${fx + 6 * t} ${fy - 20} ${sx - 2} ${sy + 14} ${sx + 6} ${sy + 8}Z" fill="${fill}" stroke="${P.l}" stroke-width="1.3"/><path d="M${sx - 6} ${sy + 6} C${sx - 10} ${sy + 12} ${fx - 1} ${fy - 24} ${fx - 1} ${fy - 14}" stroke="#fff" stroke-width="1.2" fill="none" opacity=".3"/>`;
        over += arm(`url(#bd${u})`) + mir(arm(`url(#bs${u})`));
        F = [[fx + t, fy + 2, r], [160 - fx - t, fy + 2, r]];
      }
      if (C.arms === "wing" || C.arms === "wingOpen") over += `<g transform="translate(80 ${B[1] - 118}) translate(-80 0)">${A.featherWings(P, u, C.arms === "wingOpen" ? 1.2 : .5, C.arms === "wingOpen")}</g>`;
      if (F) over += F.map((ff, i) => fistEl(ff, i ? `url(#bs${u})` : `url(#bd${u})`, P.l, eq.hands)).join("") + (eq.hands || C.rock ? "" : F.map(([x, y, rr]) => `<path d="M${x - rr * .55} ${y + rr * .8} l-.6 2.4 M${x} ${y + rr * .95} l0 2.6 M${x + rr * .55} ${y + rr * .8} l.6 2.4" stroke="${P.p}" stroke-width="1.4" stroke-linecap="round"/>`).join(""));
      if (st >= 4 && F && !eq.hands && C.arms !== "small") over += F.map(([x, y, rr]) => `<rect x="${x - rr * .7}" y="${y - rr * 2.1}" width="${rr * 1.4}" height="${rr * .85}" rx="${rr * .4}" fill="url(#mt${u})" stroke="#07080c"/>`).join("");
      if (C.over) over += C.over(P, u);
      if (legend) over += `<g filter="url(#gl${u})" opacity=".9"><path d="M${80 - B[2] * .4} ${B[1] - B[3] * .3} C${80 - B[2] * .25} ${B[1]} ${80 - B[2] * .25} ${B[1] + B[3] * .2} ${80 - B[2] * .4} ${B[1] + B[3] * .45} M${80 + B[2] * .4} ${B[1] - B[3] * .3} C${80 + B[2] * .25} ${B[1]} ${80 + B[2] * .25} ${B[1] + B[3] * .2} ${80 + B[2] * .4} ${B[1] + B[3] * .45}" stroke="${P.m1}" stroke-width="1.6" fill="none" stroke-linecap="round"/></g>`;
      over += paws;
      // tête
      const helmet = eq.head === "kabuto";
      const manes = C.mane ? A.starMane(P, u, 80, hcy + 2, hrx * 1.55) : "";
      const headP = `<path d="${egg(80, hcy, hrx, hry, .88)}" fill="url(#bd${u})" stroke="${P.l}" stroke-width="1.4"/>
        <path d="M${80 + hrx * .3} ${hcy - hry * .92} C${80 + hrx * .95} ${hcy - hry * .6} ${80 + hrx} ${hcy + hry * .4} ${80 + hrx * .45} ${hcy + hry * .9} C${80 + hrx * .75} ${hcy + hry * .2} ${80 + hrx * .7} ${hcy - hry * .4} ${80 + hrx * .3} ${hcy - hry * .92}Z" fill="${P.s}" opacity=".3"/>
        <path d="M${80 - hrx * .7} ${hcy - hry * .45} C${80 - hrx * .5} ${hcy - hry * .8} ${80 - hrx * .2} ${hcy - hry * .95} ${80 + hrx * .05} ${hcy - hry * .95}" stroke="#fff" stroke-width="1.6" fill="none" opacity=".35" stroke-linecap="round"/>`;
      const muzzle = snout > 0 && C.mouth !== "beak" ? `<path d="${egg(80, hcy + hry * .5, hrx * (.35 + snout * .2), hry * (.3 + snout * .1), .9)}" fill="url(#pl${u})" opacity=".95"/><path d="M${77} ${hcy + hry * .36} c.6 -1 1.6 -1 2 0 M${81.5} ${hcy + hry * .36} c.4 -1 1.4 -1 2 0" stroke="${P.l}" stroke-width="1" fill="none" stroke-linecap="round"/>` : "";
      const er = C.eye, ey = hcy + (C.mouth === "beak" ? -hry * .1 : -hry * .02), gap = hrx * (C.body ? .42 : .38);
      const mouthY = hcy + hry * (snout > 0 ? .7 : .5);
      const mouth = C.mouth === "beak" ? `<path d="M${74} ${ey + er + 1} C${76} ${ey + er + 8} ${84} ${ey + er + 8} ${86} ${ey + er + 1} C${83} ${ey + er + 3} ${77} ${ey + er + 3} ${74} ${ey + er + 1}Z" fill="#ffb53a" stroke="#8a4a08" stroke-width="1"/><path d="M75 ${ey + er + 2} C78 ${ey + er + 4} 82 ${ey + er + 4} 85 ${ey + er + 2}" stroke="#8a4a08" stroke-width=".8" fill="none"/>`
        : C.mouth === "flat" ? `<path d="M${74} ${mouthY} C${77} ${mouthY + 1.5} ${83} ${mouthY + 1.5} ${86} ${mouthY}" stroke="${P.l}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`
        : C.mouth === "cat" ? `<path d="M${78.5} ${mouthY - 4} L80 ${mouthY - 2.5} L81.5 ${mouthY - 4}Z" fill="${P.l}"/><path d="M${75} ${mouthY} C${77} ${mouthY + 2} ${79} ${mouthY + 1} 80 ${mouthY - 1} C${81} ${mouthY + 1} ${83} ${mouthY + 2} ${85} ${mouthY}" stroke="${P.l}" stroke-width="1.2" fill="none" stroke-linecap="round"/>`
        : C.mouth === "grin" ? `<path d="M${72} ${mouthY - 1} C${76} ${mouthY + 4} ${84} ${mouthY + 4} ${88} ${mouthY - 1} C${84} ${mouthY + 1} ${76} ${mouthY + 1} ${72} ${mouthY - 1}Z" fill="#3a0a14" stroke="${P.l}" stroke-width="1"/><path d="M${74} ${mouthY} l1.4 2.6 l1.4 -2 M${83.2} ${mouthY} l1.4 2 l1.4 -2.6" fill="#fff"/>`
        : C.mouth === "smile" ? `<path d="M${75} ${mouthY} C${77.5} ${mouthY + 2.5} ${82.5} ${mouthY + 2.5} ${85} ${mouthY}" stroke="${P.l}" stroke-width="1.4" fill="none" stroke-linecap="round"/>`
        : `<path d="M${73} ${mouthY} C${77} ${mouthY + 2.6} ${83} ${mouthY + 2.6} ${87} ${mouthY - .5}" stroke="${P.l}" stroke-width="1.4" fill="none" stroke-linecap="round"/><path d="M${83.5} ${mouthY + 1} L${84.6} ${mouthY + 4} L${85.8} ${mouthY + .6}" fill="#fff" stroke="${P.l}" stroke-width=".6"/>`;
      const mask = C.mask ? `<path d="M${80 - hrx * .9} ${ey - 2} C${80 - hrx * .5} ${ey - er * 1.8} ${80 + hrx * .5} ${ey - er * 1.8} ${80 + hrx * .9} ${ey - 2} C${80 + hrx * .5} ${ey + er * .6} ${80 - hrx * .5} ${ey + er * .6} ${80 - hrx * .9} ${ey - 2}Z" fill="#1b1b22" opacity=".55"/>` : "";
      const cheeks = !C.fierce && f === 0 ? `<ellipse cx="${80 - hrx * .62}" cy="${ey + er * 1.3}" rx="${er * .55}" ry="${er * .3}" fill="${P.m2}" opacity=".35"/><ellipse cx="${80 + hrx * .62}" cy="${ey + er * 1.3}" rx="${er * .55}" ry="${er * .3}" fill="${P.m2}" opacity=".35"/>` : "";
      head = `${helmet ? "" : manes}${helmet ? "" : (C.top ? C.top(P, u, H) : "")}${headP}${muzzle}${mask}${eyePair(80, ey, er, gap, P, u, !!C.fierce, st >= 4, C.pupil)}${cheeks}${mouth}`;
      Anch = { head: [80, H.y + 4, hrx * .95], body: C.body ? B : null, F };
    }
    // Équipement
    const F = Anch.F;
    const w = eq.weapon;
    const weapon = !w ? "" : F ? weaponEl(w, F[1], u) : `<g transform="translate(${Anch.body ? Anch.body[0] + Anch.body[2] + 14 : 122} ${Anch.body ? Anch.body[1] : 120}) rotate(-10) translate(-124 -130)" filter="url(#gl${u})">${weaponEl(w, [124, 130], u)}</g>`;
    const hb = Anch.body || [80, 140, 22, 26];
    const back = eq.back ? `<g transform="translate(${hb[0]} ${hb[1]}) scale(${(hb[3] * 2 + 30) / 96}) translate(-80 -128)">${backEl(eq.back, { u })}</g>` : "";
    const hitem = headItem(eq.head, u, Anch.head[1], Anch.head[2]);
    const hshift = Anch.head[0] !== 80 ? `<g transform="translate(${Anch.head[0] - 80} 0)">${hitem}</g>` : hitem;
    return `<svg viewBox="0 0 160 190" width="${size}" height="${size * 190 / 160}" aria-label="${esc(a.name || SPECIES[id].n)}">
      ${defs(u, P, extraDefs(u) + irisDef)}
      ${auraFx(eq.aura, st, P, u)}
      <ellipse cx="80" cy="185" rx="${36 * k}" ry="4.5" fill="#000" opacity=".35"/>
      <g transform="translate(80 185) scale(${k}) translate(-80 -185)">
        ${back}${under}${torso}${over}${F ? "" : weapon}${head}${hshift}${F ? weapon : ""}
      </g>
    </svg>`;
  }
  function draw(a, lv, size = 150, stOverride) {
    const st = Math.max(0, Math.min(6, stOverride ?? a.stage ?? 0));
    return drawMonster(a, lv, size, st);
  }
  // v5.4 : illustration du compagnon (data/art.js → mosho, lignée Mosho seulement), sinon le dessin SVG.
  // La garde-robe et l'arène gardent draw() pour que l'équipement reste visible.
  function art(a, lv, size = 150) {
    const M = (window.ART || {}).mosho || [], id = a && SPECIES[a.species] ? a.species : "mosho", f = formOf(Math.max(0, Math.min(6, (a && a.stage) || 0)));
    if (id === "mosho" && M[f]) return `<img class="art-mon" src="img/${esc(M[f])}" alt="${esc((a && a.name) || "Mosho")}" width="${size}" height="${size}" style="width:${size}px;height:${size}px;border-radius:50%;object-fit:cover;display:block;margin:0 auto" decoding="async">`;
    return draw(a, lv, size);
  }
  // Le héros de João (onglet João) : son stade suit son niveau dans l'appli.
  function hero(lv, size = 150) {
    // v5.2 : illustration dessinée (data/art.js) selon l'énergie du jour, sinon le dessin SVG.
    const H = (window.ART || {}).hero || [];
    if (H.length) { const st = window.APP && window.APP.store, e = st && st.energy ? st.energy[window.APP.today] : null, src = H[e ?? 1] || H[1] || H[0]; return `<img class="art-hero" src="img/${esc(src)}" alt="João" width="${size}" height="${Math.round(size * 4 / 3)}" style="width:${size}px;height:auto;border-radius:12px;display:block;margin:0 auto" decoding="async">`; }
    const st = lv >= 20 ? 6 : lv >= 15 ? 5 : lv >= 11 ? 4 : lv >= 8 ? 3 : lv >= 5 ? 2 : lv >= 3 ? 1 : 0;
    return drawHero({ name: "João", eq: {} }, lv, size, st);
  }

  // ---------- Décors (SVG plein cadre, ambiance anime : dégradés, profondeur, lumière) ----------
  function decor(id) {
    const u = Math.random().toString(36).slice(2, 7);
    const S = (defs, inner) => `<svg class="decor" viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>${defs}<filter id="bl${u}" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.5"/></filter><radialGradient id="vg${u}" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient></defs>${inner}<rect width="300" height="200" fill="url(#vg${u})"/></svg>`;
    const lg = (id2, a, b, c) => `<linearGradient id="${id2}${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/>${c ? `<stop offset=".6" stop-color="${b}"/><stop offset="1" stop-color="${c}"/>` : `<stop offset="1" stop-color="${b}"/>`}</linearGradient>`;
    const rnd = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
    const D = {
      dojo: () => S(lg("w", "#3b2618", "#1c120c") + lg("f", "#8a6a44", "#4a341f") + `<radialGradient id="lt${u}" cx=".5" cy=".3" r=".6"><stop offset="0" stop-color="#ffcf8a" stop-opacity=".55"/><stop offset="1" stop-color="#ffcf8a" stop-opacity="0"/></radialGradient>`,
        `<rect width="300" height="200" fill="url(#w${u})"/>${rnd(6, i => `<rect x="${i * 56 + 6}" y="0" width="7" height="140" fill="#2a1a10"/>`)}
         <rect x="104" y="18" width="92" height="104" rx="4" fill="#f2e6cc" opacity=".92"/><rect x="104" y="18" width="92" height="104" rx="4" fill="none" stroke="#5a3a22" stroke-width="3"/>
         <text x="150" y="88" text-anchor="middle" font-size="54" font-weight="900" fill="#1b1414" font-family="serif" opacity=".85">合</text>
         <rect width="300" height="200" fill="url(#lt${u})"/>
         <path d="M0 140 H300 V200 H0Z" fill="url(#f${u})"/>${rnd(7, i => `<path d="M${i * 50 - 10} 140 L${i * 62 - 60} 200" stroke="#3a2614" stroke-width="1.5" opacity=".6"/>`)}<path d="M0 140 H300" stroke="#c9a46a" stroke-opacity=".5"/>
         ${[30, 270].map(x => `<circle cx="${x}" cy="60" r="16" fill="#ffb347" filter="url(#bl${u})" opacity=".7"/><rect x="${x - 9}" y="48" width="18" height="24" rx="8" fill="#ffdca0"/><path d="M${x - 9} 56 h18 M${x - 9} 64 h18" stroke="#c9752a" stroke-width="1"/>`).join("")}`),
      bamboo: () => S(lg("s", "#0f2a24", "#2d5a45", "#6f9c74") + `<linearGradient id="bm${u}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2f6b3e"/><stop offset=".4" stop-color="#7cbf6a"/><stop offset="1" stop-color="#245a32"/></linearGradient>`,
        `<rect width="300" height="200" fill="url(#s${u})"/><circle cx="220" cy="46" r="22" fill="#eaf7d8" opacity=".85" filter="url(#bl${u})"/>
         ${rnd(9, i => `<rect x="${i * 36 + 4}" y="0" width="7" height="200" fill="#1c3a2c" opacity=".55"/>`)}
         ${[18, 70, 128, 186, 240, 280].map((x, i) => `<rect x="${x}" y="0" width="${12 + (i % 3) * 3}" height="200" rx="6" fill="url(#bm${u})"/>${[36, 92, 150].map(y => `<rect x="${x - 1}" y="${y + i * 9}" width="${14 + (i % 3) * 3}" height="4" rx="2" fill="#1f4a2c"/>`).join("")}<path d="M${x + 6} ${40 + i * 12} C${x + 26} ${30 + i * 12} ${x + 40} ${36 + i * 12} ${x + 50} ${46 + i * 12} C${x + 36} ${44 + i * 12} ${x + 22} ${44 + i * 12} ${x + 6} ${40 + i * 12}Z" fill="#5fa34f" opacity=".85"/>`).join("")}
         <rect y="150" width="300" height="50" fill="#dfeee0" opacity=".18" filter="url(#bl${u})"/><path d="M0 176 C80 168 220 168 300 176 V200 H0Z" fill="#20402c"/>`),
      fuji: () => S(lg("s", "#2b1d4a", "#c9566b", "#ffb27a") + lg("m", "#5d7fc4", "#2b3f73") + lg("h", "#3a2a52", "#1a1430"),
        `<rect width="300" height="200" fill="url(#s${u})"/><circle cx="226" cy="74" r="30" fill="#ffd9a0" opacity=".9"/><circle cx="226" cy="74" r="46" fill="#ffb27a" opacity=".35" filter="url(#bl${u})"/>
         <path d="M20 168 C70 120 112 66 150 48 C188 66 230 120 280 168Z" fill="url(#m${u})"/>
         <path d="M126 70 C136 58 144 50 150 48 C156 50 164 58 174 70 C166 68 162 76 156 72 C152 80 146 78 142 74 C136 78 132 72 126 70Z" fill="#f4f6ff"/>
         <path d="M0 176 C40 150 70 158 100 170 C140 150 180 156 210 172 C240 156 272 154 300 166 V200 H0Z" fill="url(#h${u})"/>
         ${rnd(5, i => `<path d="M${20 + i * 60} ${40 + (i % 2) * 16} c8 -4 16 -4 24 0 c-8 2 -16 2 -24 0Z" fill="#fff" opacity=".25"/>`)}`),
      sakura: () => S(lg("s", "#20163a", "#5a2a5a", "#a8506e") + `<radialGradient id="fl${u}"><stop offset="0" stop-color="#ffe3ee"/><stop offset="1" stop-color="#ff8fb5" stop-opacity=".0"/></radialGradient>`,
        `<rect width="300" height="200" fill="url(#s${u})"/><circle cx="60" cy="40" r="18" fill="#fff4e0" opacity=".9"/>
         <path d="M300 30 C250 40 220 70 200 110 M240 54 C250 80 248 100 236 120 M0 90 C40 92 70 80 96 60" stroke="#2a1420" stroke-width="7" fill="none" stroke-linecap="round"/>
         ${rnd(34, i => `<circle cx="${(i * 53 + 180) % 320 - 10}" cy="${(i * 37) % 110 + 10}" r="${10 + (i % 4) * 5}" fill="url(#fl${u})" opacity=".85"/>`)}
         ${rnd(16, i => `<path d="M${(i * 41) % 300} ${(i * 67) % 160 + 20} c3 -5 8 -4 8 0 c0 4 -5 6 -8 0Z" fill="#ffc6da" transform="rotate(${i * 30} ${(i * 41) % 300} ${(i * 67) % 160 + 20})"/>`)}
         ${[50, 250].map(x => `<line x1="${x}" y1="0" x2="${x}" y2="104" stroke="#2a1420"/><ellipse cx="${x}" cy="116" rx="10" ry="13" fill="#ff7a3d"/><ellipse cx="${x}" cy="116" rx="22" ry="22" fill="#ff9a52" opacity=".35" filter="url(#bl${u})"/>`).join("")}
         <path d="M0 172 C100 164 200 164 300 172 V200 H0Z" fill="#2a1626"/>`),
      tokyo: () => S(lg("s", "#070a1e", "#1a1446", "#4a1a5a") + `<linearGradient id="r${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff3d8b" stop-opacity=".0"/><stop offset="1" stop-color="#ff3d8b" stop-opacity=".35"/></linearGradient>`,
        `<rect width="300" height="200" fill="url(#s${u})"/><rect y="110" width="300" height="70" fill="url(#r${u})"/>
         ${rnd(26, i => `<circle cx="${(i * 53) % 300}" cy="${(i * 17) % 70}" r=".9" fill="#fff" opacity=".6"/>`)}
         ${[[0, 70, 34], [38, 110, 28], [70, 60, 34], [108, 130, 26], [138, 86, 36], [178, 120, 28], [210, 70, 34], [248, 104, 30], [280, 76, 24]].map(([x, h, w], j) => `<rect x="${x}" y="${178 - h}" width="${w}" height="${h}" fill="${j % 2 ? "#0d1130" : "#121842"}"/>${rnd(Math.floor(h / 12), r => `<rect x="${x + 4}" y="${184 - h + r * 12}" width="${w - 8}" height="3" rx="1.5" fill="${(r + j) % 4 === 0 ? "#ff5fa2" : (r + j) % 3 === 0 ? "#4cc9ff" : "#262d5e"}" opacity=".8"/>`)}`).join("")}
         <rect x="112" y="64" width="18" height="40" rx="3" fill="#ff3d8b" opacity=".9" filter="url(#bl${u})"/><text x="121" y="80" text-anchor="middle" font-size="11" fill="#fff" font-family="sans-serif" font-weight="800">気</text><text x="121" y="96" text-anchor="middle" font-size="11" fill="#fff" font-family="sans-serif" font-weight="800">道</text>
         <rect x="214" y="84" width="40" height="12" rx="3" fill="#4cc9ff" opacity=".85" filter="url(#bl${u})"/>
         <path d="M0 178 H300 V200 H0Z" fill="#06081a"/><path d="M0 178 H300" stroke="#ff5fa2" stroke-opacity=".6"/>${rnd(6, i => `<rect x="${i * 54 + 10}" y="186" width="26" height="2" rx="1" fill="#4cc9ff" opacity=".35"/>`)}`),
      temple: () => S(lg("s", "#1a2a4a", "#4a6a9a", "#b9cde6") + lg("t", "#ff4a3d", "#a8121e"),
        `<rect width="300" height="200" fill="url(#s${u})"/>
         <path d="M0 150 C60 120 120 128 180 116 C230 108 270 118 300 112 V200 H0Z" fill="#9fb6d6" opacity=".6"/>
         <path d="M96 64 L98 160 H110 L108 64Z M192 64 L190 160 H202 L204 64Z" fill="url(#t${u})"/>
         <path d="M70 58 C110 50 190 50 230 58 L236 50 C190 40 110 40 64 50Z" fill="url(#t${u})"/><path d="M64 50 C110 40 190 40 236 50" stroke="#2a0a0e" stroke-width="3" fill="none"/><rect x="88" y="78" width="124" height="8" rx="2" fill="url(#t${u})"/>
         <path d="M0 164 C80 156 220 156 300 164 V200 H0Z" fill="#f4f8ff"/>
         ${rnd(44, i => `<circle cx="${(i * 37) % 300}" cy="${(i * 23) % 170}" r="${1 + (i % 3) * .8}" fill="#fff" opacity="${.5 + (i % 4) / 8}"/>`)}`),
      volcano: () => S(lg("s", "#12060a", "#3a0f12", "#7a1e10") + lg("m", "#3a1a1a", "#160808") + `<linearGradient id="lv${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe27a"/><stop offset=".5" stop-color="#ff7a1e"/><stop offset="1" stop-color="#c8200e"/></linearGradient>`,
        `<rect width="300" height="200" fill="url(#s${u})"/><ellipse cx="150" cy="62" rx="70" ry="34" fill="#ff5a1e" opacity=".4" filter="url(#bl${u})"/>
         <path d="M40 180 C80 140 110 90 128 66 C140 62 160 62 172 66 C190 90 220 140 260 180Z" fill="url(#m${u})"/>
         <path d="M128 66 C136 54 164 54 172 66 C162 70 138 70 128 66Z" fill="url(#lv${u})"/>
         <path d="M146 70 C140 100 132 130 120 180 L132 180 C140 132 148 100 152 70Z M158 70 C164 104 172 140 186 180 L176 180 C164 140 158 104 156 70Z" fill="url(#lv${u})" opacity=".9"/>
         ${rnd(18, i => `<circle cx="${110 + (i * 23) % 80}" cy="${10 + (i * 13) % 50}" r="${1 + i % 3}" fill="#ffb347" opacity=".8"/>`)}
         <path d="M0 180 C100 174 200 174 300 180 V200 H0Z" fill="#0c0405"/><path d="M0 182 C100 176 200 176 300 182" stroke="#ff5a1e" stroke-opacity=".5"/>`),
      cosmos: () => S(`<radialGradient id="n${u}" cx=".3" cy=".7" r=".6"><stop offset="0" stop-color="#7a3cff" stop-opacity=".55"/><stop offset="1" stop-color="#7a3cff" stop-opacity="0"/></radialGradient><radialGradient id="n2${u}" cx=".75" cy=".3" r=".5"><stop offset="0" stop-color="#2fb4ff" stop-opacity=".45"/><stop offset="1" stop-color="#2fb4ff" stop-opacity="0"/></radialGradient><radialGradient id="p${u}" cx=".35" cy=".35"><stop offset="0" stop-color="#c9b8ff"/><stop offset="1" stop-color="#3a1f9a"/></radialGradient>`,
        `<rect width="300" height="200" fill="#04040f"/><rect width="300" height="200" fill="url(#n${u})"/><rect width="300" height="200" fill="url(#n2${u})"/>
         ${rnd(70, i => `<circle cx="${(i * 47) % 300}" cy="${(i * 29) % 200}" r="${(i % 3) * .5 + .4}" fill="#fff" opacity="${.3 + (i % 5) / 8}"/>`)}
         <circle cx="236" cy="52" r="26" fill="url(#p${u})"/><ellipse cx="236" cy="52" rx="44" ry="9" fill="none" stroke="#d6c8ff" stroke-width="2.4" opacity=".8" transform="rotate(-14 236 52)"/>
         <path d="M0 186 C100 176 200 176 300 186 V200 H0Z" fill="#0c0a24"/><path d="M0 186 C100 176 200 176 300 186" stroke="#8f7bff" stroke-opacity=".6"/>`)
    };
    return (D[id] || D.dojo)();
  }

  // ---------- Effets manga ----------
  function fx(kind, title, sub) {
    try {
      const SFX = { levelup: "ドン！", evolve: "ゴゴゴ…", win: "勝利！", equip: "キラッ", boss: "ドドド！" };
      const el = document.createElement("div");
      el.className = "mfx " + kind;
      el.innerHTML = `<div class="mfx-lines"></div><div class="mfx-in"><p class="mfx-sfx">${SFX[kind] || "ドン！"}</p><p class="mfx-title">${esc(title)}</p>${sub ? `<p class="mfx-sub">${esc(sub)}</p>` : ""}</div>`;
      el.onclick = () => el.remove();
      document.body.appendChild(el);
      try { navigator.vibrate && navigator.vibrate(kind === "evolve" ? [60, 40, 120] : 40); } catch {}
      setTimeout(() => el.classList.add("out"), kind === "evolve" ? 2200 : kind === "equip" ? 700 : 1400);
      setTimeout(() => el.remove(), kind === "evolve" ? 2700 : kind === "equip" ? 1100 : 1900);
    } catch {}
  }

  // ---------- Garde-robe ----------
  function wardrobe(a, lv, onChange, tab = "head") {
    const save = () => { window.APP.save(); onChange && onChange(); };
    const tabs = { ...SLOTS, decor: "Décor" };
    const preview = `<div class="wprev">${decor(a.decor)}${draw(a, lv, 130)}</div>`;
    let list = "";
    if (tab === "decor") {
      list = Object.entries(DECORS).map(([id, d]) => {
        const owned = !d.price ? reqOk(a, d.req) : a.decors.includes(id);
        const on = a.decor === id;
        const state = on ? `<span class="wst on">Actif</span>` : owned ? `<button class="wbtn" data-decor="${id}">Choisir</button>`
          : d.price ? `<button class="wbtn buy" data-buydecor="${id}" ${a.ryo < d.price ? "disabled" : ""}>${d.price} ryō</button>` : `<span class="wst">🔒 ${reqText(d.req)}</span>`;
        return `<div class="witem ${on ? "on" : ""}"><div class="wthumb">${decor(id)}</div><div style="flex:1"><b>${d.n}</b></div>${state}</div>`;
      }).join("");
    } else {
      list = Object.entries(ITEMS).filter(([, it]) => it.slot === tab).map(([id, it]) => {
        const own = a.owned.includes(id), on = a.eq[tab] === id, ok = reqOk(a, it.req);
        const bon = Object.entries(it.bonus).map(([k, v]) => k === "atk" ? `+${Math.round(v * 100)} % dégâts` : k === "hp" ? `+${v} PV` : k === "spd" ? `+${v} vitesse` : `+${v} esprit`).join(", ") || "Style";
        const state = on ? `<button class="wbtn on" data-unequip="${tab}">Équipé ✓</button>` : own ? `<button class="wbtn" data-equip="${id}">Équiper</button>`
          : ok ? `<button class="wbtn buy" data-buy="${id}" ${a.ryo < it.price ? "disabled" : ""}>${it.price} ryō</button>` : `<span class="wst">🔒 ${reqText(it.req)}</span>`;
        return `<div class="witem ${on ? "on" : ""}"><span class="kanji" style="--c:var(--accent)">${it.k}</span><div style="flex:1"><b>${it.n}</b><p class="fsub">${bon}</p></div>${state}</div>`;
      }).join("");
      { const C = (LINES[a.species] || LINES.mosho)[formOf(a.stage || 0)]; if (tab === "hands" && !["small", "full", "big"].includes(C.arms)) list += `<p class="note">${esc(SPECIES[a.species].n)} n'a pas de mains sous cette forme : les objets des mains ne se voient pas, mais leur bonus compte. Son arme flotte à côté de lui, tenue par son ki.</p>`; }
    }
    window.APP.open(`<div class="tagline"><span class="kanji" style="--c:var(--accent)">衣</span>Garde-robe · 両 ${a.ryo} ryō</div>
      ${preview}
      <div class="wtabs">${Object.entries(tabs).map(([id, n]) => `<button class="chip ${tab === id ? "on" : ""}" data-tab="${id}">${n}</button>`).join("")}</div>
      <div class="wlist">${list}</div>`, "--accent");
    const b = document.querySelector("#sheet-body");
    b.querySelectorAll("[data-tab]").forEach(x => x.onclick = () => wardrobe(a, lv, onChange, x.dataset.tab));
    b.querySelectorAll("[data-equip]").forEach(x => x.onclick = () => { const id = x.dataset.equip; a.eq[ITEMS[id].slot] = id; save(); fx("equip", ITEMS[id].n); wardrobe(a, lv, onChange, tab); });
    b.querySelectorAll("[data-unequip]").forEach(x => x.onclick = () => { delete a.eq[x.dataset.unequip]; save(); wardrobe(a, lv, onChange, tab); });
    b.querySelectorAll("[data-buy]").forEach(x => x.onclick = () => { const id = x.dataset.buy, it = ITEMS[id]; if (a.ryo < it.price) return; a.ryo -= it.price; a.owned.push(id); a.eq[it.slot] = id; save(); fx("equip", it.n, "Acheté et équipé"); wardrobe(a, lv, onChange, tab); });
    b.querySelectorAll("[data-decor]").forEach(x => x.onclick = () => { a.decor = x.dataset.decor; save(); wardrobe(a, lv, onChange, tab); });
    b.querySelectorAll("[data-buydecor]").forEach(x => x.onclick = () => { const id = x.dataset.buydecor, d = DECORS[id]; if (a.ryo < d.price) return; a.ryo -= d.price; a.decors.push(id); a.decor = id; save(); fx("equip", d.n, "Nouveau décor"); wardrobe(a, lv, onChange, tab); });
  }

  // ---------- Collection ----------
  const PER = ["xp", "stage", "skills", "eq", "name", "care", "tr", "lastLv", "seenUnlocks"];
  function fresh(id) {
    return { xp: { data: 0, build: 0, ia: 0 }, stage: 0, skills: [], eq: {}, name: SPECIES[id].n, care: { f: 80, p: 80, b: 80, t: Date.now() }, tr: { atk: 0, spd: 0, wis: 0, day: "", n: 0 }, lastLv: 1, seenUnlocks: [] };
  }
  function initCollection(a) {
    a.species = a.species || "mosho"; a.unlocked = a.unlocked || ["mosho"]; a.col = a.col || {}; a.unlockedFrom = a.unlockedFrom || {};
  }
  function switchTo(a, id) {
    if (id === a.species || !a.unlocked.includes(id)) return;
    const snap = {}; PER.forEach(k => snap[k] = a[k]); a.col[a.species] = JSON.parse(JSON.stringify(snap));
    const next = a.col[id] || fresh(id);
    PER.forEach(k => a[k] = JSON.parse(JSON.stringify(next[k] ?? fresh(id)[k])));
    a.care.t = Date.now();
    a.species = id;
  }
  // Débloque le compagnon suivant quand le compagnon actif atteint le niveau 25 au stade légendaire.
  function checkUnlock(a) {
    if (levelOf(a) < UNLOCK_LV || a.stage < 6 || a.unlockedFrom[a.species]) return null;
    const next = ORDER.find(id => !a.unlocked.includes(id));
    if (!next) return null;
    a.unlocked.push(next); a.unlockedFrom[a.species] = next;
    return next;
  }
  function collection(a, onChange) {
    const cards = ORDER.map((id, i) => {
      const sp = SPECIES[id], open = a.unlocked.includes(id), active = a.species === id;
      const data = active ? a : { ...(a.col[id] || fresh(id)), species: id, owned: a.owned };
      const lv = open ? levelOf(data) : 1;
      const nextLocked = !open && ORDER.findIndex(x => !a.unlocked.includes(x)) === i;
      return `<div class="ccard ${active ? "on" : ""} ${open ? "" : "locked"}">
        <div class="cimg">${open ? draw(data, lv, 82) : `<div class="sil">${draw({ ...fresh(id), species: id, stage: 2 }, 3, 82)}</div>`}</div>
        <b>${open ? esc(data.name || sp.n) : nextLocked ? "???" : "???"}</b>
        <p class="fsub">${open || nextLocked ? `${sp.k} ${sp.type}` : "Type inconnu"}</p>
        ${open ? `<p class="fsub">Niv. ${lv} · ${["apprenti", "disciple", "combattant", "guerrier", "maître", "sage", "légendaire"][data.stage || 0]}</p><p class="cpass">${esc(sp.pd)}</p>` : `<p class="fsub">${nextLocked ? `Prochain : un compagnon passe niv. ${UNLOCK_LV} en légendaire` : "À découvrir"}</p>`}
        ${open ? (active ? `<span class="wst on">Partenaire</span>` : `<button class="wbtn" data-pick="${id}">Choisir</button>`) : ""}
      </div>`;
    }).join("");
    window.APP.open(`<div class="tagline"><span class="kanji" style="--c:var(--accent)">集</span>Collection · ${a.unlocked.length}/${ORDER.length}</div>
      <h3>Tes compagnons</h3>
      <p class="fsub">Mène ton partenaire au stade légendaire puis au niveau ${UNLOCK_LV} pour débloquer le suivant. Chaque compagnon garde son niveau, ses compétences et sa tenue : tu peux revenir à l'un d'eux quand tu veux. Les objets achetés sont partagés.</p>
      <div class="cgrid">${cards}</div>`, "--accent");
    document.querySelectorAll("#sheet-body [data-pick]").forEach(b => b.onclick = () => {
      switchTo(a, b.dataset.pick); window.APP.save(); fx("equip", SPECIES[a.species].n, "est ton nouveau partenaire"); window.APP.close(); onChange && onChange();
    });
  }

  // Nouveautés débloquées (pour l'annoncer après une montée de niveau)
  function unlockedAt(a) {
    const out = [];
    Object.values(ITEMS).forEach(it => { if (it.req && reqOk(a, it.req)) out.push(it.n); });
    Object.values(DECORS).forEach(d => { if (!d.price && d.req && Object.keys(d.req).length && reqOk(a, d.req)) out.push("Décor " + d.n); });
    return out;
  }

  window.MOSHO = { init, bonus, draw, art, hero, decor, fx, wardrobe, unlockedAt, ITEMS, DECORS, SPECIES, ORDER, passive, initCollection, switchTo, checkUnlock, collection, UNLOCK_LV };
})();
