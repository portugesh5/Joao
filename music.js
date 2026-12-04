// Musique de fond générée en direct (Web Audio) : gamme japonaise « yo », notes pincées façon koto,
// nappe douce et écho. Aucun fichier audio, aucun droit d'auteur. Bouton 🎵 dans l'en-tête, choix mémorisé.
(() => {
  const KEY = "joao-music";
  const pref = () => { try { return localStorage.getItem(KEY) === "on"; } catch { return false; } };
  const setPref = on => { try { localStorage.setItem(KEY, on ? "on" : "off"); } catch {} };
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);
  const YO = [0, 2, 5, 7, 9];                 // gamme yo (pentatonique japonaise, lumineuse)
  const ROOTS = [62, 57, 60, 55];              // ré, la, do, sol : une couleur par phrase
  let ctx, master, wet, timer, on = false, step = 0, phrase = 0, last = 2;

  function build() {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain(); master.gain.value = 0;
    const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -24;
    master.connect(comp).connect(ctx.destination);
    // écho doux (delay + feedback filtré) pour l'espace
    const d = ctx.createDelay(1.5); d.delayTime.value = 0.42;
    const fb = ctx.createGain(); fb.gain.value = 0.32;
    const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 2200;
    wet = ctx.createGain(); wet.gain.value = 0.35;
    wet.connect(d); d.connect(lp).connect(fb).connect(d); lp.connect(master);
  }

  function koto(freq, t, vel = 1) {
    const o1 = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter();
    o1.type = "triangle"; o2.type = "sine"; o1.frequency.value = freq; o2.frequency.value = freq * 2.01;
    f.type = "lowpass"; f.frequency.setValueAtTime(3800, t); f.frequency.exponentialRampToValueAtTime(700, t + 1.2);
    const g2 = ctx.createGain(); g2.gain.value = 0.25;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.22 * vel, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 2.6);
    o1.connect(f); o2.connect(g2).connect(f); f.connect(g); g.connect(master); g.connect(wet);
    o1.start(t); o2.start(t); o1.stop(t + 2.7); o2.stop(t + 2.7);
  }

  function pad(root, t, dur) {
    [root - 24, root - 17].forEach((m, i) => {
      const o = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter();
      o.type = "sine"; o.frequency.value = hz(m); o.detune.value = i ? 4 : -4;
      f.type = "lowpass"; f.frequency.value = 500;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.05, t + dur * 0.35);
      g.gain.linearRampToValueAtTime(0.0001, t + dur);
      o.connect(f).connect(g).connect(master); o.start(t); o.stop(t + dur + 0.1);
    });
  }

  // Une croche toutes les 0,42 s (~72 bpm), phrases de 32 croches avec silences pour respirer.
  const BEAT = 0.42;
  function tick() {
    if (!on) return;
    const t = ctx.currentTime + 0.05, root = ROOTS[phrase % ROOTS.length];
    if (step % 32 === 0) pad(root, t, BEAT * 32);
    const inRest = (step % 32) >= 26;                  // fin de phrase : on laisse sonner
    if (!inRest && Math.random() < (step % 4 === 0 ? 0.8 : 0.38)) {
      last = Math.max(0, Math.min(9, last + [-2, -1, -1, 0, 1, 1, 2][Math.floor(Math.random() * 7)]));
      const deg = YO[last % 5] + 12 * Math.floor(last / 5);
      koto(hz(root + deg), t, step % 8 === 0 ? 1 : 0.7);
      if (step % 16 === 0 && Math.random() < 0.5) koto(hz(root + deg - 12), t + 0.02, 0.5);
    }
    step++; if (step % 32 === 0) phrase++;
  }

  function start() {
    if (!ctx) build();
    if (ctx.state === "suspended") ctx.resume();
    on = true;
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setTargetAtTime(0.55, ctx.currentTime, 1.2);   // fondu d'entrée, volume discret
    clearInterval(timer); timer = setInterval(tick, BEAT * 1000);
    ui();
  }
  function stop() {
    on = false; clearInterval(timer);
    if (ctx) master.gain.setTargetAtTime(0, ctx.currentTime, 0.4);
    ui();
  }
  function ui() { const b = document.getElementById("music"); if (b) { b.classList.toggle("on", on); b.title = on ? "Couper la musique" : "Musique de fond"; } }

  function init() {
    const b = document.getElementById("music");
    if (!b) return;
    b.onclick = e => { e.stopPropagation(); if (on) { stop(); setPref(false); } else { start(); setPref(true); } };
    // Les navigateurs exigent un geste : si la musique était allumée, elle repart au premier toucher.
    if (pref()) {
      const go = () => { if (!on && pref()) start(); document.removeEventListener("pointerdown", go, true); };
      document.addEventListener("pointerdown", go, true);
    }
    document.addEventListener("visibilitychange", () => { if (!ctx) return; if (document.hidden) { clearInterval(timer); ctx.suspend(); } else if (on) { ctx.resume(); clearInterval(timer); timer = setInterval(tick, BEAT * 1000); } });
    ui();
  }
  window.MUSIC = { start, stop, get on() { return on; } };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
