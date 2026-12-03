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
  const reqText = r => r.stage != null ? `Stade ${["Bébé", "à bras", "costaud", "guerrier", "maître", "sage", "légendaire"][r.stage]}` : r.lv ? `Niveau ${r.lv}` : r.rp ? `Rang ${["10e", "9e", "8e"][Math.floor(r.rp / 100)] || ""} kyu` : "";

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

  // ---------- Dessin ----------
  function fists(st) {
    if (st === 1) return [[36, 120, 10], [124, 120, 10]];
    if (st === 2) return [[28, 134, 9], [132, 134, 9]];
    if (st >= 3) return [[24, 142, 12], [136, 142, 12]];
    return [];
  }
  function draw(a, lv, size = 150, stOverride) {
    const st = stOverride ?? a.stage ?? 0, eq = a.eq || {};
    const BELTS = ["#f3f1ee", "#ffd166", "#ff9a52", "#4cd48a", "#6b9bff", "#9b6b43", "#111"];
    const bc = BELTS[Math.min(6, Math.floor((lv - 1) / 2))];
    const k = [0.7, 0.78, 0.86, 0.92, 0.96, 0.98, 1][st] || 1;
    const sp = SPECIES[a.species] || SPECIES.mosho, isMosho = sp === SPECIES.mosho;
    const body = st >= 6 && isMosho ? "url(#legend)" : sp.body, belly = st >= 6 && isMosho ? "#ffe3b8" : sp.belly;
    const LINE = sp.line;
    const F = fists(st), uid = Math.random().toString(36).slice(2, 7);
    const arm = side => {
      const x = side < 0 ? 40 : 120, f = side;
      if (st === 1) return `<ellipse cx="${x - 4 * f}" cy="120" rx="10" ry="8" fill="${body}" stroke="${LINE}" stroke-width="2.5" transform="rotate(${-25 * f} ${x - 4 * f} 120)"/>`;
      if (st === 2) return `<path d="M${x} 104 q${16 * f} -2 ${20 * f} 14 q2 14 -10 16" fill="${body}" stroke="${LINE}" stroke-width="2.5"/><circle cx="${x + 12 * f}" cy="134" r="9" fill="${body}" stroke="${LINE}" stroke-width="2.5"/>`;
      if (st >= 3) return `<path d="M${x} 98 q${26 * f} -10 ${30 * f} 10 q4 18 -12 26" fill="${body}" stroke="${LINE}" stroke-width="3"/><path d="M${x + 14 * f} 104 q${8 * f} 4 ${6 * f} 12" stroke="${LINE}" stroke-width="2" fill="none"/><circle cx="${x + 16 * f}" cy="142" r="12" fill="${body}" stroke="${LINE}" stroke-width="3"/>`;
      return "";
    };
    // Aura
    let aura = "";
    const au = eq.aura;
    if (au === "aura_fire") aura = [0, 45, 90, 135, 180, 225, 270, 315].map(r => `<path d="M80 18 q-10 16 0 30 q10 -14 0 -30z" fill="#ff8a1e" opacity=".75" transform="rotate(${r} 80 104) translate(0 -6)"/>`).join("") + `<ellipse cx="80" cy="104" rx="72" ry="86" fill="url(#aura${uid})" class="aura"/>`;
    else if (au === "aura_sakura") aura = [[18, 40], [140, 30], [26, 120], [146, 110], [60, 14], [110, 170], [12, 170], [150, 160]].map(([x, y], i) => `<path d="M${x} ${y} q5 -7 10 0 q-5 7 -10 0z" fill="#ffb7d0" transform="rotate(${i * 40} ${x + 5} ${y})" class="petal"/>`).join("");
    else if (au === "aura_storm" || st >= 6) aura = `<ellipse cx="80" cy="104" rx="76" ry="90" fill="url(#storm${uid})" class="aura"/><path d="M14 60 l14 14 l-8 4 l14 16 M146 70 l-14 12 l8 4 l-14 18 M30 160 l12 -8 l-2 10 l14 -6" stroke="#bfe3ff" stroke-width="3" fill="none" class="zap"/>`;
    else if (st >= 3) aura = `<ellipse cx="80" cy="104" rx="${70 + st * 3}" ry="${86 + st * 3}" fill="url(#aura${uid})" class="aura"/>`;
    // Dos
    let back = "";
    if (eq.back === "cape") back = `<path d="M46 96 Q80 88 114 96 L142 176 Q110 168 80 178 Q50 168 18 176Z" fill="#d7263d" stroke="#7a1020" stroke-width="2.5"/>`;
    if (eq.back === "scroll") back = `<g transform="rotate(-35 80 100)"><rect x="70" y="30" width="20" height="130" rx="8" fill="#e8d3a3" stroke="${LINE}" stroke-width="2.5"/><rect x="66" y="28" width="28" height="10" rx="4" fill="#9b2c2c"/><rect x="66" y="152" width="28" height="10" rx="4" fill="#9b2c2c"/></g>`;
    if (eq.back === "wings") back = `<path d="M44 100 Q0 60 6 120 Q20 110 26 130 Q34 116 44 128Z" fill="#e8f4ff" stroke="#8fb8e8" stroke-width="2.5"/><path d="M116 100 Q160 60 154 120 Q140 110 134 130 Q126 116 116 128Z" fill="#e8f4ff" stroke="#8fb8e8" stroke-width="2.5"/>`;
    // Tenue
    let outfit = "";
    const lapels = c => `<path d="M64 104 L80 132 L96 104" fill="none" stroke="${c}" stroke-width="3"/>`;
    if (eq.body === "gi_white") outfit = `<path d="M36 110 Q80 98 124 110 L128 150 Q80 170 32 150Z" fill="#f4f1ea" stroke="#c9c3b6" stroke-width="2"/>${lapels("#c9c3b6")}`;
    if (eq.body === "gi_navy") outfit = `<path d="M36 110 Q80 98 124 110 L128 150 Q80 170 32 150Z" fill="#1f2a4a" stroke="#0e1426" stroke-width="2"/>${lapels("#3a4a7a")}`;
    if (eq.body === "hakama") outfit = `<path d="M36 110 Q80 98 124 110 L124 140 L36 140Z" fill="#f4f1ea" stroke="#c9c3b6" stroke-width="2"/>${lapels("#c9c3b6")}<path d="M38 138 L30 178 Q80 186 130 178 L122 138Z" fill="#1d2440" stroke="#0e1222" stroke-width="2"/><path d="M60 142 L56 180 M80 142 V182 M100 142 L104 180" stroke="#0e1222" stroke-width="2"/>`;
    if (eq.body === "armor") outfit = `<path d="M38 104 Q80 92 122 104 L124 150 Q80 166 36 150Z" fill="#9b1d2a" stroke="#4a0b12" stroke-width="2.5"/>${[112, 124, 136].map(y => `<path d="M40 ${y} Q80 ${y - 6} 120 ${y}" stroke="#ffd166" stroke-width="2" fill="none"/>`).join("")}<circle cx="80" cy="118" r="6" fill="#ffd166"/>`;
    // Mains
    const handsIt = eq.hands;
    const hands = F.map(([x, y, r]) => handsIt === "gloves" ? `<circle cx="${x}" cy="${y}" r="${r + 1}" fill="#e5484d" stroke="#7a1020" stroke-width="2.5"/><path d="M${x - r + 3} ${y + 2} h${2 * r - 6}" stroke="#7a1020" stroke-width="2"/>`
      : handsIt === "gauntlets" ? `<circle cx="${x}" cy="${y}" r="${r + 1.5}" fill="#9aa3b5" stroke="#3a4250" stroke-width="2.5"/><circle cx="${x - 4}" cy="${y - 3}" r="1.6" fill="#3a4250"/><circle cx="${x + 4}" cy="${y - 3}" r="1.6" fill="#3a4250"/>`
      : handsIt === "wraps" ? `<path d="M${x - r} ${y - 3} h${2 * r} M${x - r} ${y + 2} h${2 * r} M${x - r + 2} ${y + 6} h${2 * r - 4}" stroke="#fff" stroke-width="2.5"/>` : "").join("");
    // Arme (main droite)
    let weapon = "";
    const R = F[1] || [124, 140, 10];
    const w = eq.weapon || (st >= 4 ? "bokken" : "");
    if (w === "bokken") weapon = `<rect x="${R[0] - 3}" y="${R[1] - 82}" width="7" height="92" rx="3" fill="#c9a26b" stroke="${LINE}" stroke-width="1.5" transform="rotate(22 ${R[0]} ${R[1]})"/>`;
    if (w === "jo") weapon = `<rect x="${R[0] - 3}" y="${R[1] - 110}" width="6" height="150" rx="3" fill="#b88a55" stroke="${LINE}" stroke-width="1.5"/>`;
    if (w === "tessen") weapon = `<path d="M${R[0]} ${R[1]} L${R[0] - 20} ${R[1] - 38} A44 44 0 0 1 ${R[0] + 26} ${R[1] - 34}Z" fill="#d7263d" stroke="#1b1b1f" stroke-width="2"/><path d="M${R[0]} ${R[1]} L${R[0] - 6} ${R[1] - 42} M${R[0]} ${R[1]} L${R[0] + 10} ${R[1] - 42}" stroke="#1b1b1f" stroke-width="1.5"/>`;
    if (w === "katana") weapon = `<g transform="rotate(25 ${R[0]} ${R[1]})"><rect x="${R[0] - 3}" y="${R[1] - 96}" width="6" height="88" rx="3" fill="#bfe3ff" class="glow"/><rect x="${R[0] - 9}" y="${R[1] - 10}" width="18" height="5" rx="2" fill="#ffd166"/><rect x="${R[0] - 3}" y="${R[1] - 6}" width="6" height="16" fill="#1b1b1f"/></g>`;
    // Tête
    const head = eq.head || (st >= 3 ? "band_red" : "");
    let headEl = "";
    if (head === "band_red" || head === "band_blue") { const c = head === "band_red" ? "#e5484d" : "#2f6fe0"; headEl = `<path d="M46 72 Q80 62 114 72 L114 80 Q80 70 46 80Z" fill="${c}"/><path d="M114 75 l14 -6 l-4 10 l10 2" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round"/>`; }
    if (head === "kabuto") headEl = `<path d="M38 76 Q80 22 122 76 Q80 64 38 76Z" fill="#2a2f3d" stroke="#0e1016" stroke-width="2.5"/><path d="M80 58 L56 22 M80 58 L104 22" stroke="#ffd166" stroke-width="5" stroke-linecap="round"/><circle cx="80" cy="60" r="5" fill="#ffd166"/>`;
    if (head === "crown") headEl = `<path d="M52 56 L56 32 L66 46 L80 26 L94 46 L104 32 L108 56Z" fill="#ffd166" stroke="#b8860b" stroke-width="2.5"/><circle cx="80" cy="44" r="3.5" fill="#e5484d"/>`;
    const showFlame = head !== "kabuto";
    const TOPS = {
      flame: () => `<path d="M80 ${44 - st * 2} q-10 -14 2 -28 q2 12 10 16 q-2 -10 6 -16 q8 18 -6 28 z" fill="${st >= 5 ? "#ffe066" : st >= 3 ? "#ffcf3c" : "#ffb347"}" stroke="${LINE}" stroke-width="2.5"/>`,
      drop: () => `<path d="M80 12 Q64 34 80 46 Q96 34 80 12Z" fill="#9fd3ff" stroke="${LINE}" stroke-width="2.5"/><ellipse cx="76" cy="32" rx="3" ry="5" fill="#fff" opacity=".7"/>`,
      rock: () => `<path d="M58 50 L64 28 L76 44Z M74 46 L84 20 L94 44Z M90 48 L100 30 L104 52Z" fill="#7d7065" stroke="${LINE}" stroke-width="2.5" stroke-linejoin="round"/>`,
      leaf: () => `<path d="M60 52 Q40 30 46 14 Q66 26 66 50Z" fill="#3fbf8a" stroke="${LINE}" stroke-width="2.5"/><path d="M100 52 Q120 30 114 14 Q94 26 94 50Z" fill="#3fbf8a" stroke="${LINE}" stroke-width="2.5"/>`,
      bolt: () => `<path d="M66 50 L58 30 L66 32 L60 12 L74 36 L68 34 L72 48Z M94 50 L102 30 L94 32 L100 12 L86 36 L92 34 L88 48Z" fill="#ffe066" stroke="${LINE}" stroke-width="2" stroke-linejoin="round"/>`,
      ears: () => `<path d="M54 60 L50 22 L74 46Z M106 60 L110 22 L86 46Z" fill="${sp.body}" stroke="${LINE}" stroke-width="2.5" stroke-linejoin="round"/><path d="M56 52 L54 32 L66 46Z M104 52 L106 32 L94 46Z" fill="#c9a8ff"/>`,
      crystal: () => `<path d="M80 10 L86 40 L80 46 L74 40Z M64 22 L72 44 L66 46Z M96 22 L88 44 L94 46Z" fill="#e8f7ff" stroke="${LINE}" stroke-width="2" stroke-linejoin="round"/>`,
      sprout: () => `<path d="M80 46 Q80 30 82 22" stroke="#2f6b1f" stroke-width="3.5" fill="none"/><path d="M82 24 Q96 10 104 22 Q92 30 82 24Z M81 28 Q66 16 60 28 Q72 34 81 28Z" fill="#5fbf3f" stroke="${LINE}" stroke-width="2"/>`,
      halo: () => `<ellipse cx="80" cy="26" rx="24" ry="7" fill="none" stroke="#ffd166" stroke-width="5" class="glow"/>`,
      star: () => `<path d="M80 46 V24" stroke="${LINE}" stroke-width="3"/><path d="M80 6 L84 16 L95 16 L86 22 L90 33 L80 26 L70 33 L74 22 L65 16 L76 16Z" fill="#ffd166" stroke="${LINE}" stroke-width="1.5"/>`
    };
    const flame = (TOPS[sp.top] || TOPS.flame)();
    // Visage
    const brows = st >= 3 ? `<path d="M62 80 l12 4 M98 80 l-12 4" stroke="${st >= 5 ? "#fff" : LINE}" stroke-width="${st >= 5 ? 4.5 : 3.5}" stroke-linecap="round"/>` : "";
    const eyes = st >= 6 ? `<circle cx="66" cy="88" r="6.5" fill="#1b1b1f"/><circle cx="94" cy="88" r="6.5" fill="#1b1b1f"/><circle cx="66" cy="88" r="3" fill="#7fd1ff"/><circle cx="94" cy="88" r="3" fill="#7fd1ff"/>`
      : sp.eye ? `<circle cx="66" cy="88" r="7.5" fill="${sp.eye}"/><circle cx="94" cy="88" r="7.5" fill="${sp.eye}"/><circle cx="67" cy="89" r="4" fill="#1b1b1f"/><circle cx="95" cy="89" r="4" fill="#1b1b1f"/>`
      : `<circle cx="66" cy="88" r="6" fill="#1b1b1f"/><circle cx="94" cy="88" r="6" fill="#1b1b1f"/><circle cx="68" cy="86" r="2" fill="#fff"/><circle cx="96" cy="86" r="2" fill="#fff"/>`;
    const beard = st === 5 ? `<path d="M72 102 Q80 118 88 102" fill="#fff" stroke="#c9c3b6" stroke-width="1.5"/>` : "";
    const mouth = st >= 2 ? `<path d="M72 98 q8 6 16 0" stroke="${LINE}" stroke-width="3" fill="none" stroke-linecap="round"/>` : `<ellipse cx="80" cy="98" rx="4" ry="3" fill="${LINE}"/>`;
    const abs = st >= 2 && !eq.body ? `<path d="M72 112 h16 M72 122 h16 M80 106 v24" stroke="${LINE}" stroke-width="2" opacity=".45"/>` : "";
    const beltEl = st >= 2 && eq.body !== "armor" ? `<rect x="46" y="136" width="68" height="9" rx="4" fill="${bc}" stroke="#555" stroke-width="1.5"/><path d="M74 145 l-5 12 M86 145 l5 12" stroke="${bc}" stroke-width="6" stroke-linecap="round"/>` : "";
    return `<svg viewBox="0 0 160 190" width="${size}" height="${size * 190 / 160}" aria-label="Mosho">
      <defs><radialGradient id="aura${uid}"><stop offset="55%" stop-color="#ffb347" stop-opacity="0"/><stop offset="85%" stop-color="#ffb347" stop-opacity=".45"/><stop offset="100%" stop-color="#ff7a2f" stop-opacity="0"/></radialGradient>
        <radialGradient id="storm${uid}"><stop offset="55%" stop-color="#7fd1ff" stop-opacity="0"/><stop offset="85%" stop-color="#7fd1ff" stop-opacity=".5"/><stop offset="100%" stop-color="#2f6fe0" stop-opacity="0"/></radialGradient>
        <linearGradient id="legend" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb347"/><stop offset="1" stop-color="#e5484d"/></linearGradient></defs>
      ${aura}
      <ellipse cx="80" cy="180" rx="${44 * k}" ry="6" fill="#000" opacity=".35"/>
      <g transform="translate(80 178) scale(${k}) translate(-80 -178)">
        ${back}
        <ellipse cx="64" cy="170" rx="13" ry="8" fill="${body}" stroke="${LINE}" stroke-width="2.5"/><ellipse cx="96" cy="170" rx="13" ry="8" fill="${body}" stroke="${LINE}" stroke-width="2.5"/>
        <path d="M80 44 C122 44 132 96 128 132 C124 162 104 170 80 170 C56 170 36 162 32 132 C28 96 38 44 80 44Z" fill="${body}" stroke="${LINE}" stroke-width="3"/>
        <ellipse cx="80" cy="128" rx="30" ry="${st >= 2 ? 30 : 26}" fill="${belly}"/>
        ${abs}${outfit}${beltEl}${arm(-1)}${arm(1)}${hands}${weapon}
        ${showFlame ? flame : ""}${headEl}${brows}${eyes}
        <ellipse cx="56" cy="99" rx="6" ry="3.5" fill="#ff6b6b" opacity=".45"/><ellipse cx="104" cy="99" rx="6" ry="3.5" fill="#ff6b6b" opacity=".45"/>
        ${mouth}${beard}
      </g>
    </svg>`;
  }

  // ---------- Décors (SVG plein cadre) ----------
  function decor(id) {
    const S = inner => `<svg class="decor" viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${inner}</svg>`;
    const D = {
      dojo: () => S(`<rect width="300" height="200" fill="#3a2a1e"/><rect width="300" height="130" fill="#e9dcc3"/><rect x="0" y="0" width="300" height="10" fill="#5a3b24"/>${[40, 100, 160, 220, 280].map(x => `<rect x="${x}" y="0" width="6" height="130" fill="#7a5638"/>`).join("")}<rect x="120" y="22" width="60" height="86" fill="#f7f1e3" stroke="#7a5638" stroke-width="3"/><text x="150" y="80" text-anchor="middle" font-size="40" font-weight="900" fill="#1b1b1f" font-family="serif">合</text>${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${i * 52}" y="130" width="50" height="70" fill="#c8b37a" stroke="#8c7a46"/>`).join("")}`),
      bamboo: () => S(`<rect width="300" height="200" fill="#cfe8c4"/>${[20, 60, 95, 140, 190, 235, 275].map((x, i) => `<rect x="${x}" y="0" width="${12 + (i % 3) * 3}" height="200" fill="${i % 2 ? "#5f9e4c" : "#79b862"}"/>${[40, 100, 160].map(y => `<rect x="${x - 1}" y="${y + i * 7}" width="${14 + (i % 3) * 3}" height="4" fill="#3f7a33"/>`).join("")}`).join("")}<rect y="170" width="300" height="30" fill="#6b8f52"/>`),
      fuji: () => S(`<defs><linearGradient id="fs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb08a"/><stop offset="1" stop-color="#ffe2c2"/></linearGradient></defs><rect width="300" height="200" fill="url(#fs)"/><circle cx="230" cy="50" r="24" fill="#e5484d"/><path d="M40 170 L150 50 L260 170Z" fill="#4a6fa5"/><path d="M122 80 L150 50 L178 80 L166 76 L158 86 L150 76 L140 88 L132 78Z" fill="#fff"/><rect y="165" width="300" height="35" fill="#6b8f52"/>`),
      sakura: () => S(`<rect width="300" height="200" fill="#ffe4ee"/><path d="M0 40 Q80 60 140 30 M60 48 Q90 90 70 120 M200 0 Q210 50 280 70" stroke="#6b4636" stroke-width="7" fill="none"/>${Array.from({ length: 26 }, (_, i) => `<circle cx="${(i * 47) % 300}" cy="${(i * 31) % 120 + 10}" r="${6 + (i % 4) * 3}" fill="${i % 2 ? "#ffb7d0" : "#ffcfe0"}"/>`).join("")}<rect y="170" width="300" height="30" fill="#f5c6d6"/>`),
      tokyo: () => S(`<rect width="300" height="200" fill="#121a3a"/><circle cx="250" cy="40" r="16" fill="#f6f1c7"/>${Array.from({ length: 30 }, (_, i) => `<circle cx="${(i * 53) % 300}" cy="${(i * 17) % 90}" r="1" fill="#fff" opacity=".7"/>`).join("")}${[[0, 90, 40], [40, 60, 30], [70, 100, 34], [104, 50, 26], [130, 80, 40], [170, 40, 30], [200, 70, 36], [236, 95, 30], [266, 60, 34]].map(([x, h, w]) => `<rect x="${x}" y="${200 - h - 30}" width="${w}" height="${h + 30}" fill="#0a0f24"/>${Array.from({ length: Math.floor(h / 14) }, (_, r) => `<rect x="${x + 6}" y="${200 - h - 20 + r * 14}" width="5" height="6" fill="${(r + x) % 3 ? "#ffd166" : "#2a3360"}"/><rect x="${x + w - 12}" y="${200 - h - 20 + r * 14}" width="5" height="6" fill="${(r + x) % 2 ? "#ff7aa8" : "#2a3360"}"/>`).join("")}`).join("")}`),
      temple: () => S(`<rect width="300" height="200" fill="#dfe8f3"/><rect y="150" width="300" height="50" fill="#fff"/><rect x="96" y="60" width="10" height="96" fill="#d7263d"/><rect x="194" y="60" width="10" height="96" fill="#d7263d"/><path d="M78 58 Q150 44 222 58 L222 68 Q150 56 78 68Z" fill="#d7263d"/><rect x="92" y="80" width="116" height="8" fill="#d7263d"/>${Array.from({ length: 34 }, (_, i) => `<circle cx="${(i * 37) % 300}" cy="${(i * 23) % 150}" r="${1.5 + (i % 3)}" fill="#fff"/>`).join("")}`),
      volcano: () => S(`<rect width="300" height="200" fill="#2a0f12"/><path d="M60 180 L130 70 L170 70 L240 180Z" fill="#3a1d1d"/><path d="M130 70 Q150 30 170 70Z" fill="#ff8a1e" opacity=".8"/><path d="M146 72 Q140 120 128 180 M156 72 Q162 120 176 180" stroke="#ff6b1e" stroke-width="5" fill="none"/>${Array.from({ length: 10 }, (_, i) => `<circle cx="${120 + i * 7}" cy="${20 + (i * 13) % 40}" r="2" fill="#ffb347"/>`).join("")}<rect y="178" width="300" height="22" fill="#1a0808"/>`),
      cosmos: () => S(`<rect width="300" height="200" fill="#070814"/>${Array.from({ length: 60 }, (_, i) => `<circle cx="${(i * 47) % 300}" cy="${(i * 29) % 200}" r="${(i % 3) * .6 + .5}" fill="#fff" opacity="${.4 + (i % 5) / 10}"/>`).join("")}<circle cx="240" cy="50" r="28" fill="#6b4fd8"/><ellipse cx="240" cy="50" rx="46" ry="9" fill="none" stroke="#b9a8ff" stroke-width="3"/><circle cx="50" cy="150" r="60" fill="#2f6fe0" opacity=".25"/>`)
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
      if (tab === "hands" && a.stage < 1) list += `<p class="note">Les objets des mains se voient dès que ton Mosho a des bras (stade 2).</p>`;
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
        ${open ? `<p class="fsub">Niv. ${lv} · ${["Bébé", "à bras", "costaud", "guerrier", "maître", "sage", "légendaire"][data.stage || 0]}</p><p class="cpass">${esc(sp.pd)}</p>` : `<p class="fsub">${nextLocked ? `Prochain : un compagnon passe niv. ${UNLOCK_LV} en légendaire` : "À découvrir"}</p>`}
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

  window.MOSHO = { init, bonus, draw, decor, fx, wardrobe, unlockedAt, ITEMS, DECORS, SPECIES, ORDER, passive, initCollection, switchTo, checkUnlock, collection, UNLOCK_LV };
})();
