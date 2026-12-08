/* ============================================================
   ozzyxbt.xyz — sound
   A calm generative loop (soft pad, sine bass, sparse plucks,
   a little tape hiss) plus small UI sounds. All synthesized
   with Web Audio: no files. The on/off choice is remembered.
   Browsers only allow audio after the visitor interacts, so
   the music starts on the first click / key / tap.
   ============================================================ */
(function () {
  const KEY = "ozzy-sound";
  let on = localStorage.getItem(KEY) !== "off";
  let ctx, master, music, sfx, verb, hiss, timer;
  let running = false, nextBar = 0, bar = 0, unlockedAt = 0, lastNote = 3;
  let btn;

  const BPM = 66, BEAT = 60 / BPM, BAR = BEAT * 4;
  const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);
  // Fmaj7 → Em7 → Dm9 → Cmaj7, voiced soft and close
  const CHORDS = [
    { bass: 41, pad: [57, 60, 64, 65] },
    { bass: 40, pad: [55, 59, 62, 64] },
    { bass: 38, pad: [57, 60, 64, 65] },
    { bass: 36, pad: [55, 59, 60, 64] },
  ];
  const SCALE = [72, 74, 76, 79, 81, 84, 86, 88]; // C major pentatonic

  function impulse(sec) {
    const len = Math.floor(ctx.sampleRate * sec);
    const b = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = b.getChannelData(c);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.8);
    }
    return b;
  }

  function init() {
    if (ctx) return true;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0;
    const comp = ctx.createDynamicsCompressor();
    master.connect(comp);
    comp.connect(ctx.destination);

    verb = ctx.createConvolver();
    verb.buffer = impulse(3.6);
    const wet = ctx.createGain();
    wet.gain.value = 0.4;
    verb.connect(wet);
    wet.connect(master);

    music = ctx.createGain();
    music.gain.value = 0.28; // keep it in the background
    music.connect(master);
    music.connect(verb);

    sfx = ctx.createGain();
    sfx.gain.value = 0.9;
    sfx.connect(master);
    const sv = ctx.createGain();
    sv.gain.value = 0.2;
    sfx.connect(sv);
    sv.connect(verb);

    document.addEventListener("visibilitychange", () => {
      if (!ctx) return;
      if (document.hidden) ctx.suspend();
      else if (on && running) ctx.resume();
    });
    return true;
  }

  /* ---------- instruments ---------- */
  function env(g, t, peak, a, hold, rel) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + a);
    g.gain.setValueAtTime(peak, t + a + hold);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + hold + rel);
  }

  function pad(notes, t, dur) {
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 760;
    lp.Q.value = 0.4;
    lp.connect(music);
    notes.forEach((m) => {
      [["triangle", 0], ["sine", 7]].forEach(([type, cents]) => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = type;
        o.frequency.value = hz(m);
        o.detune.value = cents;
        env(g, t, 0.032, 1.6, dur - 1.6, 2.4);
        o.connect(g);
        g.connect(lp);
        o.start(t);
        o.stop(t + dur + 2.6);
      });
    });
  }

  function bass(m, t, len, peak = 0.11) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = "sine";
    o.frequency.value = hz(m);
    env(g, t, peak, 0.08, 0.2, len);
    o.connect(g);
    g.connect(music);
    o.start(t);
    o.stop(t + len + 0.4);
  }

  function pluck(m, t, peak = 0.05) {
    const g = ctx.createGain();
    env(g, t, peak, 0.006, 0, 1.8);
    g.connect(music);
    [[1, "sine", 1], [2, "triangle", 0.25]].forEach(([mul, type, lvl]) => {
      const o = ctx.createOscillator(), og = ctx.createGain();
      o.type = type;
      o.frequency.value = hz(m) * mul;
      og.gain.value = lvl;
      o.connect(og);
      og.connect(g);
      o.start(t);
      o.stop(t + 2);
    });
  }

  function startHiss() {
    const len = ctx.sampleRate * 2;
    const b = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = b.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    hiss = ctx.createBufferSource();
    hiss.buffer = b;
    hiss.loop = true;
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 1400;
    const g = ctx.createGain();
    g.gain.value = 0.003;
    hiss.connect(lp);
    lp.connect(g);
    g.connect(master);
    hiss.start();
  }

  function playBar(n, t) {
    const c = CHORDS[n % CHORDS.length];
    pad(c.pad, t, BAR);
    bass(c.bass, t, BAR * 0.9);
    if (n % 2 === 1) bass(c.bass + 12, t + BEAT * 2.5, BEAT * 1.2, 0.05);
    const sparse = n % 8 >= 6; // breathe every few bars
    for (let s = 0; s < 8; s++) {
      if (Math.random() > (sparse ? 0.08 : s === 0 ? 0.5 : 0.22)) continue;
      lastNote = Math.max(0, Math.min(SCALE.length - 1, lastNote + Math.round((Math.random() - 0.5) * 4)));
      const swing = s % 2 ? 0.06 : 0;
      pluck(SCALE[lastNote], t + s * (BEAT / 2) + swing, 0.035 + Math.random() * 0.025);
    }
  }

  function schedule() {
    while (nextBar < ctx.currentTime + 1.2) {
      playBar(bar++, nextBar);
      nextBar += BAR;
    }
  }

  /* ---------- transport ---------- */
  function start() {
    if (running || !init()) return;
    running = true;
    ctx.resume();
    nextBar = ctx.currentTime + 0.15;
    if (!hiss) startHiss();
    schedule();
    timer = setInterval(schedule, 300);
    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(master.gain.value, now);
    master.gain.linearRampToValueAtTime(1, now + 3);
    paint();
  }

  function stop() {
    if (!ctx) return;
    running = false;
    clearInterval(timer);
    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(master.gain.value, now);
    master.gain.linearRampToValueAtTime(0, now + 0.4);
    setTimeout(() => { if (!running) ctx.suspend(); }, 500);
    paint();
  }

  function unlock() {
    if (!on || running) return;
    unlockedAt = performance.now();
    start();
  }

  function toggle() {
    if (performance.now() - unlockedAt < 700) return; // this click just started the music
    on = !on;
    localStorage.setItem(KEY, on ? "on" : "off");
    on ? start() : stop();
    paint();
  }

  const live = () => on && running && ctx && ctx.state === "running";

  /* ---------- UI sounds ---------- */
  function blip() {
    if (!live()) return;
    const t = ctx.currentTime;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = "triangle";
    o.frequency.value = [660, 740, 880, 990][Math.floor(Math.random() * 4)];
    env(g, t, 0.03, 0.004, 0, 0.06);
    o.connect(g);
    g.connect(sfx);
    o.start(t);
    o.stop(t + 0.1);
  }

  function pop() {
    if (!live()) return;
    const t = ctx.currentTime;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(520, t);
    o.frequency.exponentialRampToValueAtTime(820, t + 0.08);
    env(g, t, 0.08, 0.005, 0.02, 0.18);
    o.connect(g);
    g.connect(sfx);
    o.start(t);
    o.stop(t + 0.3);
  }

  function thud() {
    if (!live()) return;
    const t = ctx.currentTime;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(150, t);
    o.frequency.exponentialRampToValueAtTime(52, t + 0.22);
    env(g, t, 0.3, 0.004, 0.03, 0.3);
    o.connect(g);
    g.connect(sfx);
    o.start(t);
    o.stop(t + 0.4);
  }

  /* ---------- button ---------- */
  function paint() {
    if (!btn) return;
    const state = !on ? "off" : running ? "on" : "wait";
    btn.dataset.state = state;
    btn.setAttribute("aria-pressed", String(on));
    btn.querySelector(".lbl").textContent = { off: "Sound off", on: "Sound on", wait: "Tap for sound" }[state];
  }

  function mount() {
    btn = document.createElement("button");
    btn.type = "button";
    btn.className = "snd";
    btn.setAttribute("aria-label", "Music and sound");
    btn.innerHTML = '<span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="lbl"></span>';
    btn.addEventListener("click", toggle);
    document.body.append(btn);
    paint();
    ["pointerdown", "keydown", "touchstart"].forEach((e) => window.addEventListener(e, unlock, { capture: true, passive: true }));
  }

  window.SOUND = { blip, pop, thud };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();
