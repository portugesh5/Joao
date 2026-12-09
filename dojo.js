// Dojo : le moteur d'apprentissage (voies, leçons, révisions espacées, examens, défis infinis).
// Refonte « Infos + Training » (REFONTE.md, 2026-12-08) : plus d'XP, de monnaie ni de combat ; la progression = grades, niveaux, série.
(() => {
  const L = window.LESSONS;
  // Voies (data/cursus-*.js) : chaque grade devient un parcours, verrouillé par l'examen du grade précédent.
  const CU = window.CURSUS || {};
  Object.entries(CU).forEach(([cid, c]) => c.grades.forEach((g, gi) => {
    L[g.key] = { name: `${c.name} · ${g.name}`, stat: c.stat, kanji: g.kanji, color: g.color, runner: g.runner, intro: g.intro,
      cursus: cid, lang: c.lang, grade: g.n, needExam: gi ? c.grades[gi - 1].key : null, lessons: g.lessons };
  }));
  const SQLJS = "https://cdn.jsdelivr.net/npm/sql.js@1.13.0/dist/";
  const PYO = "https://cdn.jsdelivr.net/pyodide/v0.29.5/full/";
  const esc = s => String(s ?? "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));

  // La progression reste dans store.arena (même place, même format) : les anciennes clés (xp, ryo, jetons…) sont gardées mais ignorées.
  const A = () => {
    const s = window.APP.store;
    s.arena = s.arena || { done: {} };
    const a = s.arena;
    a.done = a.done || {}; a.rev = a.rev || {};
    if (!a.revSeeded) { Object.keys(a.done).forEach((id, n) => { if (!a.rev[id]) a.rev[id] = { due: addDays(window.APP.today, 1 + (n % 3)), step: 0 }; }); a.revSeeded = true; }
    return a;
  };
  const save = () => window.APP.save();
  const pad2 = n => String(n).padStart(2, "0");
  function addDays(day, n) { const [y, m, d] = day.split("-").map(Number); const x = new Date(y, m - 1, d + n); return `${x.getFullYear()}-${pad2(x.getMonth() + 1)}-${pad2(x.getDate())}`; }
  const REV_STEPS = [1, 3, 7];
  function findLesson(id) { for (const [k, t] of Object.entries(L)) { const i = t.lessons.findIndex(l => l.id === id); if (i >= 0) return { k, i }; } return null; }
  function dueList(a) { const today = window.APP.today; return Object.entries(a.rev || {}).filter(([id, r]) => { const f = r.due <= today && findLesson(id); return f && L[f.k].cursus && !L[f.k].lang; }).map(([id]) => id).slice(0, 10); }
  const locked = (a, t) => !!(t.requires && L[t.requires].lessons.some(l => !a.done[l.id])) || !!(t.needExam && !(a.exams || {})[t.needExam]);
  // Ordre d'affichage des voies du code (REFONTE.md § 3).
  const ORDER = ["py", "sql", "lake", "donnee", "js", "outils", "ia", "agents", "claude"];

  // ---------- Défis SQL aléatoires (infinis) ----------
  const pickOne = arr => arr[Math.floor(Math.random() * arr.length)];
  function randomSql() {
    const T = [
      () => { const x = pickOne([8.2, 8.4, 8.5, 8.6, 9]); const op = pickOne([[">", "strictement au-dessus de"], [">=", "à partir de"], ["<", "en dessous de"]]);
        return { task: `Combien d'anime ont une note ${op[1]} ${x} ? (une seule valeur)`, solution: `SELECT COUNT(*) FROM anime WHERE note ${op[0]} ${x};`, starter: "SELECT COUNT(*)\nFROM anime\nWHERE \n", hint: `WHERE note ${op[0]} ${x}` }; },
      () => { const st = pickOne(["Bones", "Madhouse", "White Fox"]), y = pickOne([2008, 2010, 2012, 2015]);
        return { task: `Titre et année des anime du studio ${st} sortis après ${y} (strictement), du plus récent au plus ancien.`, solution: `SELECT titre, annee FROM anime WHERE studio = '${st}' AND annee > ${y} ORDER BY annee DESC;`, ordered: true, starter: "SELECT titre, annee\nFROM anime\n", hint: `WHERE studio = '${st}' AND annee > ${y} ORDER BY annee DESC` }; },
      () => { const f = pickOne(["PLA", "PETG", "TPU"]);
        return { task: `Total de grammes et total de minutes pour le filament ${f}.`, solution: `SELECT SUM(grammes), SUM(minutes) FROM impressions WHERE filament = '${f}';`, starter: "SELECT \nFROM impressions\n", hint: `SELECT SUM(grammes), SUM(minutes) ... WHERE filament = '${f}'` }; },
      () => ({ task: "Note moyenne par studio, de la meilleure moyenne à la moins bonne.", solution: "SELECT studio, AVG(note) FROM anime GROUP BY studio ORDER BY AVG(note) DESC;", ordered: true, starter: "SELECT studio, \nFROM anime\n", hint: "AVG(note) ... GROUP BY studio ORDER BY AVG(note) DESC" }),
      () => { const n = pickOne([2, 3]);
        return { task: `Les ${n} impressions les plus longues : objet et minutes, de la plus longue à la plus courte.`, solution: `SELECT objet, minutes FROM impressions ORDER BY minutes DESC LIMIT ${n};`, ordered: true, starter: "SELECT objet, minutes\nFROM impressions\n", hint: `ORDER BY minutes DESC LIMIT ${n}` }; },
      () => ({ task: "Chiffre d'affaires total des impressions vendues (vendu = 1).", solution: "SELECT SUM(prix) FROM impressions WHERE vendu = 1;", starter: "SELECT \nFROM impressions\n", hint: "SELECT SUM(prix) ... WHERE vendu = 1" }),
      () => ({ task: "Les ids de clients_cible absents de clients_src (lignes « en trop » dans la cible).", solution: "SELECT c.id FROM clients_cible c LEFT JOIN clients_src s ON c.id = s.id WHERE s.id IS NULL;", starter: "SELECT c.id\nFROM clients_cible c\nLEFT JOIN clients_src s ON \n", hint: "ON c.id = s.id WHERE s.id IS NULL (ici : aucune ligne, c'est aussi une réponse !)" }),
      () => ({ task: "Pour chaque nom de clients_src, le nombre de clients, uniquement les noms présents plus d'une fois.", solution: "SELECT nom, COUNT(*) FROM clients_src GROUP BY nom HAVING COUNT(*) > 1;", starter: "SELECT nom, COUNT(*)\nFROM clients_src\n", hint: "GROUP BY nom HAVING COUNT(*) > 1" }),
      () => { const g = pickOne([20, 30, 40]);
        return { task: `Objet et prix des impressions de plus de ${g} grammes qui ont un prix (pas NULL).`, solution: `SELECT objet, prix FROM impressions WHERE grammes > ${g} AND prix IS NOT NULL;`, starter: "SELECT objet, prix\nFROM impressions\nWHERE \n", hint: `grammes > ${g} AND prix IS NOT NULL` }; },
      () => ({ task: "Contrôle qualité : les emails de clients_src partagés par des clients aux noms DIFFÉRENTS (email non vide), avec le nombre de noms distincts.", solution: "SELECT email, COUNT(DISTINCT nom) FROM clients_src WHERE email IS NOT NULL GROUP BY email HAVING COUNT(DISTINCT nom) > 1;", starter: "SELECT email, COUNT(DISTINCT nom)\nFROM clients_src\nWHERE \n", hint: "WHERE email IS NOT NULL GROUP BY email HAVING COUNT(DISTINCT nom) > 1 (un même email pour deux personnes = suspect avant migration)" }),
      () => ({ task: "Nombre d'anime par décennie de sortie (2000, 2010, 2020), triés par décennie.", solution: "SELECT (annee / 10) * 10 AS decennie, COUNT(*) FROM anime GROUP BY decennie ORDER BY decennie;", ordered: true, starter: "SELECT (annee / 10) * 10 AS decennie, COUNT(*)\nFROM anime\n", hint: "GROUP BY decennie ORDER BY decennie" })
    ];
    const c = pickOne(T)();
    return { id: "rnd", gen: "sql", title: "Défi aléatoire", base: "Un défi tiré au hasard sur les tables d'exemple. Touche « Voir les tables » si tu as un doute.", ...c };
  }

  // ---------- Lecture Python infinie : « que va afficher ce code ? » ----------
  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pyList = arr => "[" + arr.map(x => typeof x === "string" ? `'${x}'` : x).join(", ") + "]";
  function randomPy() {
    const T = [
      () => { const a = ri(2, 9), b = ri(2, 9); return { code: `a = ${a}\nb = ${b}\nprint(a + b * 2)`, good: a + b * 2, bad: [(a + b) * 2, a + b], explain: "Comme en maths et en SQL : la multiplication passe avant l'addition." }; },
      () => { const m = ["Gand", "Liège", "Namur", "Mons", "Bruges"].sort(() => Math.random() - .5).slice(0, 4), i = ri(0, 3); return { code: `villes = ${pyList(m)}\nprint(villes[${i}])`, good: m[i], bad: [m[(i + 1) % 4], m[(i + 3) % 4]], explain: `Python compte à partir de 0 : villes[0] est ${m[0]}.` }; },
      () => { const n = ri(2, 5), l = Array.from({ length: n }, () => ri(1, 9)); return { code: `notes = ${pyList(l)}\nnotes.append(${ri(1, 9)})\nprint(len(notes))`, good: n + 1, bad: [n, n + 2], explain: "append ajoute un élément, len compte : comme un COUNT(*) après un INSERT." }; },
      () => { const l = Array.from({ length: 5 }, () => ri(1, 20)), t = ri(5, 15); const f = x => pyList(l.filter(x)); return { code: `nums = ${pyList(l)}\nprint([n for n in nums if n > ${t}])`, good: f(n => n > t), bad: [f(n => n <= t), f(n => n >= t + 3)], explain: `On garde les nombres strictement plus grands que ${t} : ton WHERE.` }; },
      () => { const w = ["ki", "do", "ha"][ri(0, 2)], k = ri(2, 4); return { code: `print("${w}" * ${k})`, good: w.repeat(k), bad: [w + k, w.repeat(k + 1)], explain: "Un texte multiplié par un nombre est répété." }; },
      () => { const l = Array.from({ length: 4 }, () => ri(1, 15)), s = l.reduce((x, y) => x + y, 0); return { code: `total = 0\nfor n in ${pyList(l)}:\n    total += n\nprint(total)`, good: s, bad: [s - l[3], l[3]], explain: "La boucle additionne chaque valeur : c'est un SUM()." }; },
      () => { const v = ["Hélécine", "Iwama", "Tokyo"][ri(0, 2)], n = ["Kenji", "Uke", "Tori"][ri(0, 2)]; return { code: `c = {"nom": "${n}", "ville": "${v}"}\nprint(c["ville"])`, good: v, bad: [n, "ville"], explain: "On lit la valeur de la clé \"ville\", comme une colonne d'une ligne." }; },
      () => { const x = ri(1, 20), t = ri(5, 15); return { code: `x = ${x}\nif x > ${t}:\n    print("grand")\nelse:\n    print("petit")`, good: x > t ? "grand" : "petit", bad: [x > t ? "petit" : "grand", "grand petit"], explain: `${x} > ${t} est ${x > t ? "vrai" : "faux"}, donc on passe dans le ${x > t ? "if" : "else"}.` }; },
      () => { const k = ["email", "ville", "tel"][ri(0, 2)], v = { email: "a@b.be", ville: "Wavre", tel: null }; const has = k !== "tel"; return { code: `client = {"nom": "Maes", "email": "a@b.be", "ville": "Wavre"}\nprint(client.get("${k}", "inconnu"))`, good: has ? v[k] : "inconnu", bad: has ? ["inconnu", k] : ["None", "Une erreur"], explain: has ? `La clé "${k}" existe : get renvoie sa valeur.` : `La clé "tel" n'existe pas : get renvoie la valeur par défaut, sans planter. C'est ton COALESCE(tel, 'inconnu') en SQL.` }; },
      () => { const s = ["  Data ", " AIKIDO", "Sql  "][ri(0, 2)]; return { code: `txt = "${s}"\nprint(txt.strip().lower())`, good: s.trim().toLowerCase(), bad: [s.trim(), s.toLowerCase()], explain: "strip enlève les espaces autour, lower met en minuscules : un nettoyage de données classique." }; },
      () => { const pool = ["12", "7", "30", "x", "n/a", "4,5", "8"].sort(() => Math.random() - .5).slice(0, 4), bad = pool.filter(v => !/^[0-9]+$/.test(v)).length; return { code: `rejets = 0\nfor v in ${pyList(pool)}:\n    try:\n        int(v)\n    except ValueError:\n        rejets += 1\nprint(rejets)`, good: bad, bad: [4 - bad, 4], explain: `int() plante sur une valeur qui n'est pas un entier ("x", "n/a", "4,5" avec sa virgule) : except attrape l'erreur et on compte un rejet au lieu de tout arrêter. Ici ${bad} rejet(s), comme ta table de rejets dans une migration.` }; },
      () => { const a = ri(1, 9) * 10 + ri(1, 9), b = ri(1, 9), conv = Math.random() < .5; return { code: conv ? `a = "${a}"\nb = "${b}"\nprint(int(a) + int(b))` : `a = "${a}"\nb = "${b}"\nprint(a + b)`, good: conv ? a + b : `${a}${b}`, bad: conv ? [`${a}${b}`, "Une erreur"] : [a + b, "Une erreur"], explain: conv ? "int() transforme le texte en nombre : on additionne vraiment. C'est ton CAST(col AS INT) en SQL." : "Entre guillemets, ce sont des textes : + les colle bout à bout. Un CSV lu sans conversion donne ce piège, d'où le CAST en SQL ou int() en Python." }; }
    ];
    let c, opts;
    do { c = pickOne(T)(); opts = [String(c.good), ...c.bad.map(String)]; } while (new Set(opts).size < 3);
    return { id: "rndpy", gen: "py", quiz: true, title: "Lecture Python", base: "Lis le code et devine ce qu'il affiche.", code: c.code, q: "Qu'affiche ce code ?", options: opts, answer: 0, explain: c.explain };
  }

  // ---------- Voies du code : grades, niveaux, examens de passage ----------
  const gradeState = (a, g) => {
    const done = g.lessons.filter(l => a.done[l.id]).length;
    const t = L[g.key];
    return { done, total: g.lessons.length, passed: !!(a.exams || {})[g.key], open: !locked(a, t) };
  };
  function cursusCards(a) {
    const ids = [...ORDER.filter(id => CU[id]), ...Object.keys(CU).filter(id => !CU[id].lang && !ORDER.includes(id))];
    if (!ids.length) return "";
    return `<div class="voies">${ids.map(cid => {
      const c = CU[cid], st = c.grades.map(g => gradeState(a, g));
      const cur = st.findIndex(s => !s.passed), master = cur < 0, g = c.grades[master ? c.grades.length - 1 : cur], s = st[master ? st.length - 1 : cur];
      return `<div class="voie" data-voie="${cid}" style="--c:var(${master ? "--accent" : g.color})">
        <div class="vhead"><span class="kanji">${master ? "皆" : esc(c.kanji)}</span><h4>${esc((s => s[0].toUpperCase() + s.slice(1))(c.name.replace(/^Voie (du |de l'|des |de la |de )/, "")))}</h4></div>
        <p class="vg">${master ? `${c.diploma} Maître` : `${c.grades.map((x, n) => st[n].passed ? "✓" : n === cur ? x.kanji : "·").join(" ")} · ${esc(g.verb)}`}</p>
        ${master ? "" : `<div class="mini"><i style="width:${s.done / s.total * 100}%"></i></div><p class="vs">${s.done === s.total ? "📜 Examen prêt" : `${s.done}/${s.total} · ${esc(g.name)}`}</p>`}
      </div>`;
    }).join("")}</div>`;
  }
  function openVoie(cid, root, gsel) {
    const a = A(), c = CU[cid];
    const st = c.grades.map(g => gradeState(a, g));
    const gi = gsel != null ? gsel : Math.max(0, st.findIndex(s => !s.passed) < 0 ? c.grades.length - 1 : st.findIndex(s => !s.passed));
    const g = c.grades[gi], s = st[gi], t = L[g.key];
    const tried = (a.examTry || {})[g.key] === window.APP.today;
    const drillBtn = !s.passed && s.done >= s.total && g.exam.kind === "quiz" ? `<button class="btn ghost" id="drill">🥋 Entraînement d'examen · questions inédites, avec correction${(a.examFail || {})[g.key] ? ` · dernier essai ${a.examFail[g.key].s}/${g.exam.items.length}` : ""}</button>` : "";
    const examBtn = s.passed ? `<div class="result win"><h3>Grade obtenu ✓</h3><p>${esc(g.name)} · ${esc(g.verb)}, réussi le ${esc(a.exams[g.key].d.split("-").reverse().join("/"))}${a.exams[g.key].s != null ? ` avec ${a.exams[g.key].s}/${g.exam.items.length}` : ""}.</p></div>`
      : s.done < s.total ? `<p class="note">📜 Examen de passage : se débloque quand les ${s.total} leçons sont réussies (${s.done}/${s.total}).</p>`
      : tried && g.exam.kind === "quiz" ? `<p class="note">📜 Examen tenté aujourd'hui${(a.examFail || {})[g.key] && a.examFail[g.key].d === window.APP.today ? ` (${a.examFail[g.key].s}/${g.exam.items.length})` : ""}. Comme un vrai passage de grade, tu peux le retenter demain. En attendant, entraîne-toi ci-dessous.</p>${drillBtn}`
      : `${drillBtn}<button class="btn big" id="exam">📜 Passer l'examen · ${g.exam.kind === "quiz" ? `${g.exam.pass}/${g.exam.items.length} pour réussir` : `${g.exam.items.length} scripts à réussir`}</button>`;
    let idx = 0;
    window.APP.open(`<div class="tagline"><span class="kanji">${c.kanji}</span>${esc(c.name)}</div>
      <div class="gtabs">${c.grades.map((x, n) => `<button data-g="${n}" class="${n === gi ? "on" : ""}" style="--c:var(${x.color})">${st[n].passed ? "✓" : st[n].open ? x.kanji : "🔒"} ${esc(x.name)}</button>`).join("")}</div>
      <h3>${esc(g.name)} · ${esc(g.verb)}</h3><p>${esc(g.intro)}</p>
      ${c.lang ? "" : (window.APP.store.capPin === cid ? `<p class="note">🎯 C'est ton cap : la séance du jour puise dans cette voie. <a href="#" id="unpin">Revenir au cap automatique</a></p>` : `<button class="btn ghost" id="pin">🎯 En faire mon cap</button>`)}
      ${!s.open ? `<p class="note">🔒 Réussis d'abord l'examen du grade ${esc(c.grades[gi - 1].name)}.</p>` : g.levels.map((lvName, n) => {
        const ls = g.lessons.map((l, i) => ({ l, i })).filter(x => x.l.lv === n + 1);
        const ok = ls.every(x => a.done[x.l.id]);
        return `<p class="lvhead ${ok ? "ok" : ""}">${ok ? "✓" : n + 1} · Niveau ${n + 1} · ${esc(lvName)}</p>` + ls.map(({ l, i }) => {
          const unlocked = i === 0 || a.done[g.lessons[i - 1].id];
          return `<div class="row lesson ${unlocked ? "" : "locked"}" data-l="${i}" style="--c:var(${g.color})">
            <span class="kanji">${a.done[l.id] ? "済" : ++idx}</span><div style="flex:1"><h4>${esc(l.title)}</h4></div><span class="chev">${unlocked ? "›" : "🔒"}</span></div>`;
        }).join("");
      }).join("") + examBtn}
      ${c.lang ? `<h3 style="margin-top:20px">Tes cartes de mots</h3><p class="fsub">Les mots des leçons réussies rejoignent tes cartes de révision espacée.</p>
        <button class="btn" id="cards">🔁 Réviser 5 cartes</button>${cid === "nl" ? `<button class="btn ghost" id="meet">💼 Néerlandais de réunion data</button>` : ""}<button class="btn ghost" id="words">Tous les mots</button>` : ""}`, g.color);
    const pn = document.querySelector("#sheet-body #pin"); if (pn) pn.onclick = () => { window.APP.store.capPin = cid; window.APP.store.daily = null; save(); window.APP.track("cap:" + cid); openVoie(cid, root, gsel); window.APP.refresh(true); };
    const up = document.querySelector("#sheet-body #unpin"); if (up) up.onclick = e => { e.preventDefault(); delete window.APP.store.capPin; window.APP.store.daily = null; save(); openVoie(cid, root, gsel); window.APP.refresh(true); };
    const cb = document.querySelector("#sheet-body #cards"); if (cb) cb.onclick = () => window.LANG.session(cid);
    const mb = document.querySelector("#sheet-body #meet"); if (mb) mb.onclick = () => window.LANG.session(cid, "Réunion data");
    const wb = document.querySelector("#sheet-body #words"); if (wb) wb.onclick = () => window.LANG.list(cid);
    document.querySelectorAll("#sheet-body [data-g]").forEach(b => b.onclick = () => openVoie(cid, root, +b.dataset.g));
    document.querySelectorAll("#sheet-body [data-l]").forEach(el => el.onclick = () => { if (!el.classList.contains("locked")) openLesson(g.key, +el.dataset.l, root); });
    const ex = document.querySelector("#sheet-body #exam");
    if (ex) ex.onclick = () => g.exam.kind === "quiz" ? examQuiz(cid, gi, root) : examWrite(cid, gi, root);
    const dr = document.querySelector("#sheet-body #drill");
    if (dr) dr.onclick = () => examDrill(cid, gi, root);
  }
  // Entraînement d'examen : questions inédites du grade (g.drill) + leçons du grade tirées au hasard, avec correction, sans limite.
  function examDrill(cid, gi, root) {
    const c = CU[cid], g = c.grades[gi], LG = c.lang, mix = a => a.map(x => x).sort(() => Math.random() - .5);
    const pool = mix(g.drill || []).concat(mix(g.lessons.filter(l => l.quiz && l.lv >= 6)).slice(0, 4), mix(g.lessons.filter(l => l.quiz)));
    const items = pool.filter((x, i) => pool.indexOf(x) === i).slice(0, g.exam.items.length);
    let n = 0, score = 0;
    window.APP.track("drill:" + g.key);
    const show = () => {
      if (n >= items.length) {
        const ok = score >= g.exam.pass;
        window.APP.open(`<div class="tagline"><span class="kanji">${g.kanji}</span>🥋 Entraînement · ${esc(g.name)}</div><h3>${score}/${items.length}</h3>
          <div class="result ${ok ? "win" : ""}"><p>${ok ? `Niveau examen atteint (il faut ${g.exam.pass}). ${(A().examTry || {})[g.key] === window.APP.today ? "Passe le vrai demain, à froid." : "Tu peux tenter le vrai maintenant."}` : `Il en faut ${g.exam.pass} au vrai examen. Relis les corrections et relance un entraînement : les questions changent.`}</p></div>
          <button class="btn" id="again">🥋 Encore un</button><button class="btn ghost" id="back">Retour à la voie</button>`, g.color);
        document.querySelector("#sheet-body #again").onclick = () => examDrill(cid, gi, root);
        document.querySelector("#sheet-body #back").onclick = () => openVoie(cid, root, gi);
        return;
      }
      const l = items[n], order = l.options.map((_, j) => j).sort(() => Math.random() - .5);
      window.APP.open(`<div class="tagline"><span class="kanji">${g.kanji}</span>🥋 Entraînement · ${esc(g.name)} · ${n + 1}/${items.length}</div>
        <div class="mini"><i style="width:${n / items.length * 100}%"></i></div>
        ${l.code ? `<pre class="codeblk">${esc(l.code)}</pre>` : ""}
        ${l.ex ? `<p class="word lx">${esc(l.ex)}</p>${l.exr ? `<p class="fsub" style="text-align:center">${esc(l.exr)}</p>` : ""}${LG ? `<button class="say big" data-sayx="${esc(l.ex)}">🔊 Écouter</button>` : ""}` : ""}
        ${l.want ? `<p class="fsub" style="margin-top:10px">Résultat attendu</p><pre class="codeblk want">${esc(l.want)}</pre>` : ""}
        <p class="task">${esc(l.q)}</p>
        <div class="opts ${l.want ? "codeopts" : ""}">${order.map(j => `<button class="opt" data-o="${j}">${esc(l.options[j])}</button>`).join("")}</div><div id="fb"></div>`, g.color);
      document.querySelectorAll("#sheet-body [data-sayx]").forEach(b => b.onclick = () => window.LANG && window.LANG.say(LG, b.dataset.sayx));
      document.querySelectorAll("#sheet-body [data-o]").forEach(b => b.onclick = () => {
        const good = +b.dataset.o === l.answer; if (good) score++;
        document.querySelectorAll("#sheet-body [data-o]").forEach(x => { x.disabled = true; if (+x.dataset.o === l.answer) x.classList.add("ok"); else if (x === b) x.classList.add("ko"); });
        const fb = document.querySelector("#sheet-body #fb");
        fb.innerHTML = `<p class="note">${good ? "✓ Juste." : "✗ Pas cette fois."} ${esc(l.explain || "")}</p><button class="btn" id="next">${n + 1 < items.length ? "Suivante" : "Résultat"}</button>`;
        fb.querySelector("#next").onclick = () => { n++; show(); };
      });
    };
    show();
  }
  function gradeWon(cid, gi, root, score) {
    const a = A(), c = CU[cid], g = c.grades[gi], today = window.APP.today;
    a.exams = a.exams || {};
    a.exams[g.key] = { d: today, s: score };
    save(); window.APP.markDone(c.lang || "code"); window.APP.track("exam:" + g.key);
    const last = gi === c.grades.length - 1;
    return `<div class="result win"><span class="gradebadge" style="--c:var(${g.color})">${last ? esc(c.diploma) : esc(g.kanji)}</span><h3>${last ? "Diplôme de maître !" : "Grade obtenu !"}</h3><p>${esc(c.name)} · ${esc(g.name)} (${esc(g.verb.toLowerCase())}) validé${score != null && g.exam.kind === "quiz" ? ` avec ${score}/${g.exam.items.length}` : ""}.${last ? ` ${esc(c.doneMsg || "")}` : ` Le grade ${esc(c.grades[gi + 1].name)} t'attend : ${esc(c.grades[gi + 1].verb.toLowerCase())}.`}</p></div>`;
  }
  function examQuiz(cid, gi, root) {
    const c = CU[cid], g = c.grades[gi], items = g.exam.items.map(x => x).sort(() => Math.random() - .5), LG = c.lang;
    let n = 0, score = 0;
    const a0 = A(); a0.examTry = a0.examTry || {}; a0.examTry[g.key] = window.APP.today; save();
    const show = () => {
      if (n >= items.length) {
        const ok = score >= g.exam.pass;
        if (!ok) { const af = A(); af.examFail = af.examFail || {}; af.examFail[g.key] = { d: window.APP.today, s: score }; save(); }
        const res = ok ? gradeWon(cid, gi, root, score) : `<div class="result"><h3>Pas encore</h3><p>${score}/${items.length}. Il en faut ${g.exam.pass}. Retente demain. D'ici là, l'entraînement d'examen (questions inédites, avec correction) est ouvert dans la voie.</p></div>`;
        window.APP.open(`<div class="tagline"><span class="kanji">${g.kanji}</span>📜 Examen · ${esc(g.name)}</div><h3>Résultat : ${score}/${items.length}</h3>${res}<button class="btn ghost" id="back">Retour à la voie</button>`, g.color);
        document.querySelector("#sheet-body #back").onclick = () => openVoie(cid, root, ok && gi + 1 < c.grades.length ? gi + 1 : gi);
        return;
      }
      const l = items[n], order = l.options.map((_, j) => j).sort(() => Math.random() - .5);
      window.APP.open(`<div class="tagline"><span class="kanji">${g.kanji}</span>📜 Examen · ${esc(g.name)} · ${n + 1}/${items.length}</div>
        <div class="mini"><i style="width:${n / items.length * 100}%"></i></div>
        ${l.code ? `<pre class="codeblk">${esc(l.code)}</pre>` : ""}
        ${l.ex ? `<p class="word lx">${esc(l.ex)}</p>${l.exr ? `<p class="fsub" style="text-align:center">${esc(l.exr)}</p>` : ""}${LG ? `<button class="say big" data-sayx="${esc(l.ex)}">🔊 Écouter</button>` : ""}` : ""}
        ${l.want ? `<p class="fsub" style="margin-top:10px">Résultat attendu</p><pre class="codeblk want">${esc(l.want)}</pre>` : ""}
        <p class="task">${esc(l.q)}</p>
        <div class="opts ${l.want ? "codeopts" : ""}">${order.map(j => `<button class="opt" data-o="${j}">${esc(l.options[j])}</button>`).join("")}</div>
        <p class="note">Pas de correction pendant l'examen : une seule réponse par question.</p>`, g.color);
      document.querySelectorAll("#sheet-body [data-sayx]").forEach(b => b.onclick = () => window.LANG && window.LANG.say(LG, b.dataset.sayx));
      document.querySelectorAll("#sheet-body [data-o]").forEach(b => b.onclick = () => { if (+b.dataset.o === l.answer) score++; n++; show(); });
    };
    show();
  }
  function examWrite(cid, gi, root) {
    const a = A(), c = CU[cid], g = c.grades[gi], done = ((a.examW || {})[g.key]) || {};
    window.APP.open(`<div class="tagline"><span class="kanji">${g.kanji}</span>📜 Examen · ${esc(g.name)}</div>
      <h3>Examen de maître</h3><p>${g.exam.items.length} scripts, sans indice. Tu peux exécuter autant de fois que tu veux : comme au travail, c'est le test qui décide.</p>
      ${g.exam.items.map((x, n) => `<div class="row lesson" data-x="${n}" style="--c:var(${g.color})"><span class="kanji">${done[x.id] ? "済" : n + 1}</span><div style="flex:1"><h4>${esc(x.title)}</h4></div><span class="chev">›</span></div>`).join("")}
      <button class="btn ghost" id="back">Retour à la voie</button>`, g.color);
    document.querySelectorAll("#sheet-body [data-x]").forEach(el => el.onclick = () => openLesson(g.key, -1, root, g.exam.items[+el.dataset.x], { exam: { cid, gi } }));
    document.querySelector("#sheet-body #back").onclick = () => openVoie(cid, root, gi);
  }
  function examWriteOk(ex, id, root, out) {
    const a = A(), g = CU[ex.cid].grades[ex.gi];
    a.examW = a.examW || {}; a.examW[g.key] = a.examW[g.key] || {}; a.examW[g.key][id] = true; save();
    const n = g.exam.items.filter(x => a.examW[g.key][x.id]).length;
    out.innerHTML = n >= g.exam.items.length && !(a.exams || {})[g.key] ? gradeWon(ex.cid, ex.gi, root, n)
      : `<div class="result win"><h3>Script validé</h3><p>${n}/${g.exam.items.length} réussis.</p></div>`;
    out.insertAdjacentHTML("beforeend", `<button class="btn ghost" id="back">Retour à l'examen</button>`);
    out.querySelector("#back").onclick = () => examWrite(ex.cid, ex.gi, root);
  }

  // Exercice oral : il lit la phrase en français, la dit dans la langue, la reconnaissance vocale compare.
  const normTxt = s => String(s).toLowerCase().normalize("NFKC").replace(/[.,!?;:'"«»“”‘’、。！？「」\s-]/g, "");
  function similar(a, b) {
    a = normTxt(a); b = normTxt(b);
    if (!a || !b) return 0;
    let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
      const cur = [i];
      for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return 1 - prev[b.length] / Math.max(a.length, b.length);
  }
  function speakLesson(t, l, i, success) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const targets = [l.target, ...(l.alts || [])];
    window.APP.open(`<div class="tagline"><span class="kanji">${t.kanji}</span>${esc(t.name)} · ${i + 1}/${t.lessons.length} · 🗣 À l'oral</div>
      <h3>${esc(l.title)}</h3>
      ${l.base ? `<div class="base">${esc(l.base)}</div>` : ""}
      <p class="fsub" style="margin-top:12px">Dis à voix haute :</p><p class="word" style="font-size:22px">${esc(l.fr)}</p>
      <button class="btn big" id="mic" ${SR ? "" : "disabled"}>🎤 ${SR ? "Parler" : "Micro non disponible ici"}</button>
      <button class="btn ghost" id="reveal">Voir et écouter la réponse</button>
      <div id="out"></div>`, t.color);
    const out = document.querySelector("#sheet-body #out");
    const show = () => {
      out.innerHTML = `<p class="word lx">${esc(l.target)}</p>${l.r ? `<p class="fsub" style="text-align:center">${esc(l.r)}</p>` : ""}<button class="say big" id="sayt">🔊 Écouter</button>
        ${l.explain ? `<p style="margin-top:10px">${esc(l.explain)}</p>` : ""}
        <p class="note">Répète-la à voix haute deux fois, puis sois honnête avec toi-même :</p><button class="btn" id="selfok">Je l'ai dite correctement</button>`;
      const st = out.querySelector("#sayt"); st.onclick = () => window.LANG && window.LANG.say(t.lang, l.target); st.onclick();
      out.querySelector("#selfok").onclick = () => success();
    };
    document.querySelector("#sheet-body #reveal").onclick = show;
    const mic = document.querySelector("#sheet-body #mic");
    if (SR) mic.onclick = () => {
      const rec = new SR(); rec.lang = t.lang === "jp" ? "ja-JP" : "nl-BE"; rec.interimResults = false; rec.maxAlternatives = 5;
      mic.textContent = "🎤 Je t'écoute…"; mic.disabled = true;
      rec.onresult = e => {
        const heard = Array.from(e.results[0]).map(x => x.transcript);
        const best = Math.max(...heard.flatMap(h => targets.map(tg => similar(h, tg))));
        mic.disabled = false; mic.textContent = "🎤 Réessayer";
        if (best >= .75) { success(); out.insertAdjacentHTML("afterbegin", `<p class="note">J'ai entendu : « ${esc(heard[0])} » (${Math.round(best * 100)} %).</p><p class="word lx">${esc(l.target)}</p>`); }
        else { out.innerHTML = `<div class="result"><h3>Pas encore</h3><p>J'ai entendu : « ${esc(heard[0])} » (${Math.round(best * 100)} % de ressemblance, il en faut 75).</p></div><button class="btn ghost" id="rv2">Voir et écouter la réponse</button>`; out.querySelector("#rv2").onclick = show; }
      };
      rec.onerror = ev => { mic.disabled = false; mic.textContent = "🎤 Réessayer"; out.innerHTML = `<p class="note">Micro indisponible (${esc(ev.error)}). Utilise « Voir et écouter la réponse ».</p>`; };
      rec.onend = () => { if (mic.disabled) { mic.disabled = false; mic.textContent = "🎤 Réessayer"; } };
      try { rec.start(); } catch { mic.disabled = false; mic.textContent = "🎤 Réessayer"; }
    };
  }

  function openTrack(k, root) {
    const t = L[k], a = A();
    if (locked(a, t)) return window.APP.open(`<div class="tagline"><span class="kanji">${t.kanji}</span>${t.name}</div><h3>Pas encore</h3>
      <p>Ici, tu écris le code toi-même. Commence par « ${esc(L[t.requires].name)} » : tu y apprends à lire le code, pas à pas, avec des ponts vers le SQL. Ce parcours se débloque juste après.</p>
      <button class="btn" id="gobase">Aller à ${esc(L[t.requires].name)}</button>`, t.color), document.querySelector("#sheet-body #gobase").onclick = () => openTrack(t.requires, root);
    window.APP.open(`<div class="tagline"><span class="kanji">${t.kanji}</span>${t.name}</div>
      <h3>${t.name}</h3><p>${esc(t.intro)}</p>
      ${t.lessons.map((l, i) => {
        const unlocked = i === 0 || a.done[t.lessons[i - 1].id];
        return `<div class="row lesson ${unlocked ? "" : "locked"}" data-l="${i}" style="--c:var(${t.color});margin-top:10px">
          <span class="kanji">${a.done[l.id] ? "済" : i + 1}</span>
          <div style="flex:1"><h4>${esc(l.title)}</h4></div>
          <span class="chev">${unlocked ? "›" : "🔒"}</span></div>`;
      }).join("")}`, t.color);
    document.querySelectorAll("#sheet-body [data-l]").forEach(el => el.onclick = () => {
      if (el.classList.contains("locked")) return;
      openLesson(k, +el.dataset.l, root);
    });
  }

  function openLesson(k, i, root, custom, mode) {
    const t = L[k], l = custom || t.lessons[i], review = !!(mode && mode.review);
    let out;
    window.APP.track("lesson:" + l.id);
    let fails = 0;
    const success = () => {
      if (mode && mode.exam) return examWriteOk(mode.exam, l.id, root, out);
      const a = A(), today = window.APP.today;
      let msg;
      if (review) {
        const r = a.rev[l.id] || { step: 0 }, step = (r.step || 0) + 1;
        if (step >= REV_STEPS.length) { delete a.rev[l.id]; msg = "Révision réussie : notion ancrée pour de bon !"; }
        else { a.rev[l.id] = { due: addDays(today, REV_STEPS[step]), step }; msg = `Révision réussie : elle reviendra dans ${REV_STEPS[step]} jours.`; }
      } else if (custom) {
        a.rnd = a.rnd && a.rnd.day === today ? a.rnd : { day: today, n: 0 };
        a.rnd.n++;
        msg = `Défi réussi. ${a.rnd.n} aujourd'hui.`;
      } else {
        const first = !a.done[l.id];
        const isLang = !!t.lang;
        if (first) { a.done[l.id] = true; if (!isLang) a.rev[l.id] = { due: addDays(today, 1), step: 0 }; }
        const gs = t.cursus ? gradeState(a, CU[t.cursus].grades.find(x => x.key === k)) : null;
        msg = first ? `${isLang ? "Les mots de la leçon rejoignent tes cartes." : "Elle reviendra en révision demain."}${gs ? ` ${gs.done}/${gs.total} leçons du grade${gs.done >= gs.total ? " : l'examen de passage est prêt 📜" : ""}.` : ""}` : "Déjà validée : c'est de l'entraînement pur.";
      }
      save(); window.APP.markDone(t.lang || "code");
      out.innerHTML = `<div class="result win"><h3>Réussi !</h3><p>${msg}</p></div>
        ${review ? (dueList(a).length ? `<button class="btn" id="nextrev">Révision suivante · ${dueList(a).length}</button>` : `<p class="note">Révisions du jour terminées.</p>`)
          : custom ? `<button class="btn" id="again">Nouveau défi</button>` : t.lessons[i + 1] ? `<button class="btn" id="next">Leçon suivante</button>` : ""}<button class="btn ghost" id="toArena">Fermer</button>`;
      const n = out.querySelector("#next"); if (n) n.onclick = () => openLesson(k, i + 1, root);
      const ag = out.querySelector("#again"); if (ag) ag.onclick = () => custom.gen === "py" ? openLesson("pybase", -1, root, randomPy()) : openLesson("sql", -1, root, randomSql());
      const nr = out.querySelector("#nextrev"); if (nr) nr.onclick = () => { const f = findLesson(dueList(a)[0]); openLesson(f.k, f.i, root, null, { review: true }); };
      out.querySelector("#toArena").onclick = () => { window.APP.close(); window.APP.refresh(); };
    };
    const fail = msg => {
      fails++;
      if (review && fails === 1) { const a = A(); a.rev[l.id] = { due: addDays(window.APP.today, 1), step: 0 }; save(); msg += " (Cette notion reviendra demain.)"; }
      out.innerHTML = `<div class="result"><h3>Pas encore</h3><p class="mono">${esc(msg)}</p>
        ${fails >= 1 && l.hint && !(mode && mode.exam) ? `<details><summary>Indice</summary><p class="mono">${esc(l.hint)}</p></details>` : ""}</div>`;
    };

    if (l.speak) { speakLesson(t, l, i, success); out = document.querySelector("#sheet-body #out"); return; }
    if (l.quiz) {
      const LG = t.lang;
      const order = l.options.map((_, j) => j).sort(() => Math.random() - .5);
      window.APP.open(`<div class="tagline"><span class="kanji">${t.kanji}</span>${review ? "🔁 Révision · " + esc(t.name) : custom ? "Défi aléatoire" : `${t.name} · ${i + 1}/${t.lessons.length}`}</div>
        <h3>${esc(l.title)}</h3>
        ${l.base ? `<div class="base">${esc(l.base)}</div>` : ""}
        ${l.code ? `<pre class="codeblk">${esc(l.code)}</pre>` : ""}
        ${l.ex ? `<p class="word lx">${esc(l.ex)}</p>${l.exr ? `<p class="fsub" style="text-align:center">${esc(l.exr)}</p>` : ""}${LG ? `<button class="say big" data-sayx="${esc(l.ex)}">🔊 Écouter</button>` : ""}` : ""}
        ${l.want ? `<p class="fsub" style="margin-top:10px">Résultat attendu</p><pre class="codeblk want">${esc(l.want)}</pre>` : ""}
        <p class="task">${esc(l.q)}</p>
        <div class="opts ${l.want ? "codeopts" : ""}">${order.map(j => `<button class="opt" data-o="${j}">${esc(l.options[j])}</button>`).join("")}</div><div id="out"></div>`, t.color);
      out = document.querySelector("#sheet-body #out");
      document.querySelectorAll("#sheet-body [data-sayx]").forEach(b => b.onclick = () => window.LANG && window.LANG.say(LG, b.dataset.sayx));
      document.querySelectorAll("#sheet-body [data-o]").forEach(b => b.onclick = () => {
        if (b.parentElement.dataset.done) return;
        const ok = +b.dataset.o === l.answer;
        b.classList.add(ok ? "ok" : "ko");
        if (ok) b.parentElement.dataset.done = 1;
        if (ok) { success(); out.insertAdjacentHTML("afterbegin", `<p style="margin-top:12px">${esc(l.explain)}</p>`); }
        else fail("Relis bien les options.");
      });
      return;
    }

    const lang = t.runner || k;
    window.APP.open(`<div class="tagline"><span class="kanji">${t.kanji}</span>${mode && mode.exam ? "📜 Examen de passage · " + esc(t.name) : review ? "🔁 Révision · " + esc(t.name) : custom ? "Défi aléatoire" : `${t.name} · ${i + 1}/${t.lessons.length}`}</div>
      <h3>${esc(l.title)}</h3>
      ${l.base ? `<div class="base">${esc(l.base).replace(/\n/g, "<br>")}</div>` : ""}
      <p class="task"><b>Mission :</b> ${esc(l.task)}</p>
      <textarea id="code" class="code" rows="9" spellcheck="false" autocapitalize="off" autocorrect="off">${esc(l.starter)}</textarea>
      <button class="btn" id="run">▶ Exécuter</button>
      ${lang === "sql" ? `<button class="btn ghost" id="tables">Voir les tables</button>` : ""}
      <div id="out"></div>`, t.color);
    out = document.querySelector("#sheet-body #out");
    const code = document.querySelector("#sheet-body #code");
    code.addEventListener("keydown", e => { if (e.key === "Tab") { e.preventDefault(); const s = code.selectionStart; code.setRangeText("  ", s, code.selectionEnd, "end"); } });
    const tb = document.querySelector("#sheet-body #tables");
    if (tb) tb.onclick = async () => {
      out.innerHTML = `<p class="note">Chargement…</p>`;
      try {
        const db = await sqlDb(l.seed);
        const names = l.seed ? [...l.seed.matchAll(/CREATE TABLE\s+(\w+)/gi)].map(m => m[1]) : ["anime", "impressions", "clients_src", "clients_cible"];
        out.innerHTML = names.map(n => `<p class="mono" style="margin-top:12px"><b>${n}</b></p>` + table(db.exec(`SELECT * FROM ${n}`)[0])).join("");
      } catch (e) { out.innerHTML = `<p class="note">Impossible de charger SQL : ${esc(e.message)}</p>`; }
    };
    document.querySelector("#sheet-body #run").onclick = async () => {
      out.innerHTML = `<p class="note">${lang === "py" && !window._py ? "Premier lancement : Python se télécharge (~10 s)…" : "Exécution…"}</p>`;
      try {
        if (lang === "sql") {
          const db = await sqlDb(l.seed);
          let res;
          try { res = db.exec(code.value); } catch (e) { return fail(e.message); }
          const got = res[res.length - 1];
          const exp = (await sqlDb(l.seed)).exec(l.solution)[0];
          const norm = r => {
            const rows = (r ? r.values : []).map(row => JSON.stringify(row.map(v => typeof v === "number" ? Math.round(v * 100) / 100 : v)));
            return l.ordered ? rows.join("|") : rows.sort().join("|");
          };
          const view = table(got);
          if (norm(got) === norm(exp)) { success(); out.insertAdjacentHTML("afterbegin", view); }
          else {
            let msg = "Ta requête ne renvoie rien.";
            if (got) {
              const rows = r => (r ? r.values : []).map(row => JSON.stringify(row.map(v => typeof v === "number" ? Math.round(v * 100) / 100 : v)));
              const g = rows(got), e = rows(exp);
              const extra = g.filter(x => !e.includes(x)).length, missing = e.filter(x => !g.includes(x)).length;
              const ncol = got.columns.length, ecol = exp ? exp.columns.length : 0;
              if (ncol !== ecol) msg = `Tu affiches ${ncol} colonne${ncol > 1 ? "s" : ""}, il en faut ${ecol}.`;
              else if (!extra && !missing && g.length === e.length) msg = "Les bonnes lignes, mais pas dans le bon ordre.";
              else msg = `Tu as ${g.length} ligne${g.length > 1 ? "s" : ""}, il en faut ${e.length}.` + (extra ? ` ${extra} en trop : relis bien la condition (strictement ? égal ?).` : "") + (missing ? ` ${missing} manquante${missing > 1 ? "s" : ""}.` : "");
            }
            fail(msg); out.insertAdjacentHTML("beforeend", view);
          }
        } else if (lang === "py") {
          const py = await pyodide();
          if (l.pkgs) { out.innerHTML = `<p class="note">Chargement de ${esc(l.pkgs.join(", "))} (une seule fois, ~15 s)…</p>`; await py.loadPackage(l.pkgs); }
          let printed = "";
          py.setStdout({ batched: s => printed += s + "\n" });
          const ns = py.globals.get("dict")();
          try { py.runPython(code.value + "\n" + l.tests, { globals: ns }); success(); }
          catch (e) {
            const m = String(e.message || e).trim().split("\n").filter(Boolean);
            fail(m.some(x => x.startsWith("AssertionError")) ? "Un test échoue : le résultat n'est pas celui attendu." : m[m.length - 1]);
          } finally { ns.destroy(); }
          if (printed) out.insertAdjacentHTML("beforeend", `<pre class="mono">${esc(printed)}</pre>`);
        } else {
          const logs = [];
          const eq = (got, exp) => { if (JSON.stringify(got) !== JSON.stringify(exp)) throw new Error(`Attendu ${JSON.stringify(exp)}, obtenu ${JSON.stringify(got)}`); };
          const con = { log: (...x) => logs.push(x.map(v => typeof v === "string" ? v : JSON.stringify(v)).join(" ")) };
          try { new Function("eq", "console", code.value + "\n" + l.tests)(eq, con); success(); }
          catch (e) { fail(e.message); }
          if (logs.length) out.insertAdjacentHTML("beforeend", `<pre class="mono">${esc(logs.join("\n"))}</pre>`);
        }
      } catch (e) { out.innerHTML = `<p class="note">Problème de chargement (connexion ?) : ${esc(e.message)}</p>`; }
    };
  }

  function table(r) {
    if (!r) return `<p class="note">Aucune ligne.</p>`;
    return `<div class="scroll"><table class="res"><tr>${r.columns.map(c => `<th>${esc(c)}</th>`).join("")}</tr>
      ${r.values.slice(0, 30).map(v => `<tr>${v.map(x => `<td>${x === null ? "<i>NULL</i>" : esc(x)}</td>`).join("")}</tr>`).join("")}</table></div>`;
  }

  // ---------- Moteurs ----------
  const loadScript = src => new Promise((ok, ko) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = () => ko(new Error("script " + src)); document.head.appendChild(s); });
  let SQL;
  async function sqlDb(seed) {
    if (!SQL) { await loadScript(SQLJS + "sql-wasm.js"); SQL = await window.initSqlJs({ locateFile: f => SQLJS + f }); }
    const db = new SQL.Database(); db.exec(window.SQL_SEED); if (seed) db.exec(seed); return db;
  }
  async function pyodide() {
    if (!window._py) { await loadScript(PYO + "pyodide.js"); window._py = await window.loadPyodide({ indexURL: PYO }); }
    return window._py;
  }
  // Prochaine leçon d'une voie (grade courant), pour les boutons « Continuer ».
  function nextLesson(cid) {
    const a = A(), c = CU[cid]; if (!c) return null;
    const gi = c.grades.findIndex(g => !(a.exams || {})[g.key]); if (gi < 0) return null;
    const g = c.grades[gi], i = g.lessons.findIndex(l => !a.done[l.id]);
    return { c, g, gi, i, l: i >= 0 ? g.lessons[i] : null, st: gradeState(a, g), open: !locked(a, L[g.key]) };
  }
  function wireCursus(root) { root.querySelectorAll("[data-voie]").forEach(el => el.onclick = () => { window.APP.track("voie:" + el.dataset.voie); openVoie(el.dataset.voie, null); }); }
  window.DOJO = { A, L, CU, ORDER, esc, addDays, dueList, findLesson, locked, gradeState, nextLesson, cursusCards: () => cursusCards(A()), wireCursus,
    openLesson, openTrack, openVoie: (cid, gi) => openVoie(cid, null, gi), examDrill: (cid, gi) => examDrill(cid, gi, null), examQuiz: (cid, gi) => examQuiz(cid, gi, null), examWrite: (cid, gi) => examWrite(cid, gi, null),
    voieState: cid => { const a = A(), c = CU[cid]; return c ? c.grades.map(g => gradeState(a, g)) : []; },
    randomSql, randomPy, sqlChallenge: () => openLesson("sql", -1, null, randomSql()), pyChallenge: () => openLesson("pybase", -1, null, randomPy()) };
  // Alias le temps de la transition : lang.js et d'anciennes surprises appellent encore ARENA.
  window.ARENA = window.DOJO;
})();
