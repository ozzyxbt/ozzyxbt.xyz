/* ============================================================
   ozzyxbt.xyz — main.js
   chrome (header/footer) · katakana cipher · neon city bg ·
   home / party / log / post pages · chiptune BGM ·
   boot screen · wild encounter
   ============================================================ */
(() => {
  "use strict";
  const D = window.SITE;
  const body = document.body;
  const ROOT = body.dataset.root || ".";
  const PAGE = body.dataset.page || "";
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const h = (html) => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const url = (p) => (/^(https?:|mailto:|#)/.test(p) ? p : `${ROOT}/${p}`);
  const pad = (n) => String(n).padStart(3, "0");
  const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
  const fmtDate = (iso) => { const [y, m, d] = iso.split("-"); return `${MONTHS[+m - 1]} ${d}, ${y}`; };
  const typeChips = (types = []) =>
    `<div class="types">${types.map((t) => `<span class="type" style="--tc:${D.types[t] || "#888"}">${esc(t)}</span>`).join("")}</div>`;
  const postURL = (p) => url(`posts/${p.slug}.html`);
  const palAttr = (pal) => esc(JSON.stringify(pal || {}));
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  /* ---------------- header / footer ---------------- */
  function chrome() {
    const nav = [["HOME", "index.html", "home"], ["PARTY", "party.html", "party"], ["LOG", "log.html", "log"]];
    const cur = (k) => PAGE === k || (PAGE === "post" && k === "log");
    body.prepend(h(`
      <header class="site-header">
        <a class="logo glitch" data-text="${esc(D.profile.handle)}" href="${url("index.html")}">${esc(D.profile.handle)}<span class="cursor"></span></a>
        <nav class="nav" aria-label="Main">
          ${nav.map(([l, p, k]) => `<a href="${url(p)}"${cur(k) ? ' aria-current="page"' : ""}>${l}</a>`).join("")}
        </nav>
      </header>`));

    const ext = (href) => (/^https?:/.test(href) ? ' target="_blank" rel="noopener"' : "");
    const footer = h(`
      <footer class="site-footer">
        <nav class="socials" aria-label="Elsewhere">
          ${D.links.map((l) => `<a href="${esc(url(l.href))}"${ext(l.href)}>${esc(l.label)}</a>`).join("")}
        </nav>
        <button class="grass" type="button" aria-label="Walk into the tall grass" title="...something is rustling"></button>
        <p class="copy">© ${new Date().getFullYear()} ${esc(D.profile.handle)} · <span class="glyph" data-cipher="save file"></span> · no frameworks were harmed</p>
      </footer>`);
    $(".grass", footer).style.backgroundImage = `url(${PX.dataURL("grass", {}, false)})`;
    body.append(footer);
  }

  /* ---------------- katakana cipher (our "alien script") ---------------- */
  const KATA = "アカサタナハマヤラワイキシチニヒミリウクスツヌフムユルエケセテネヘメレオコソトノホモヨロヲン";
  const glyphOf = (s) =>
    [...s.toUpperCase()].map((ch) => {
      const c = ch.charCodeAt(0);
      if (c >= 65 && c <= 90) return KATA[((c - 65) * 3) % KATA.length];
      if (c >= 48 && c <= 57) return "〇一二三四五六七八九"[c - 48];
      return ch === " " ? "・" : ch;
    }).join("");

  function cipher(el) {
    const final = glyphOf(el.dataset.cipher);
    el.textContent = final;
    el.setAttribute("aria-hidden", "true");
    const scramble = () => {
      if (RM) return;
      clearInterval(el._t);
      let n = 0;
      el._t = setInterval(() => {
        n++;
        el.textContent = [...final].map((ch, i) => (i < n / 2 ? ch : KATA[(Math.random() * KATA.length) | 0])).join("");
        if (n / 2 >= final.length) { clearInterval(el._t); el.textContent = final; }
      }, 40);
    };
    (el.closest(".win") || el).addEventListener("mouseenter", scramble);
    scramble();
  }

  /* ---------------- background: stars, rain, neon city ---------------- */
  function background() {
    const cv = $("#bg");
    if (!cv) return;
    const ctx = cv.getContext("2d");
    const S = 2; // 1 canvas px = 2 screen px
    const rnd = (a, b) => a + Math.random() * (b - a);
    const STAR = ["#ffffff", "#ffffff", "#ffffff", "#bfefff", "#ffd6ef", "#3ef2ff", "#ff3ea5"];
    let W, H, stars, drops, city, wins, sky, raf;

    const drop = (init) => ({ x: rnd(0, W + 60), y: init ? rnd(-H, H) : rnd(-40, -5), l: rnd(3, 7) | 0, v: rnd(2.4, 4.2) });

    function build() {
      W = Math.ceil(innerWidth / S);
      H = Math.ceil(innerHeight / S);
      cv.width = W; cv.height = H;
      stars = Array.from({ length: Math.round((W * H) / 240) }, () => ({
        x: rnd(0, W) | 0, y: rnd(0, H * 0.78) | 0, ph: rnd(0, 6.3), sp: rnd(0.4, 1.8),
        c: STAR[(Math.random() * STAR.length) | 0], big: Math.random() < 0.07,
      }));
      drops = Array.from({ length: Math.round(W / 8) }, () => drop(true));

      sky = ctx.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, "#05040b");
      sky.addColorStop(0.6, "#0a0718");
      sky.addColorStop(1, "#2c0b3a");

      city = document.createElement("canvas");
      city.width = W; city.height = H;
      const g = city.getContext("2d");
      wins = [];
      const layers = [
        { col: "#140c2e", hmin: 0.12, hmax: 0.3, lit: 0.08, a: 0.4 },
        { col: "#07050f", hmin: 0.05, hmax: 0.19, lit: 0.15, a: 0.9 },
      ];
      layers.forEach((L, li) => {
        let x = -rnd(0, 12);
        while (x < W) {
          const bw = rnd(10, 30) | 0;
          const bh = (H * rnd(L.hmin, L.hmax)) | 0;
          const top = H - bh, bx = x | 0;
          g.fillStyle = L.col;
          g.fillRect(bx, top, bw, bh);
          if (Math.random() < 0.3) g.fillRect(bx + (bw >> 1), top - (rnd(3, 10) | 0), 1, 10);
          if (Math.random() < 0.25) g.fillRect(bx + 2, top - 2, bw - 4, 2);
          for (let wy = top + 3; wy < H - 2; wy += 3)
            for (let wx = bx + 2; wx < bx + bw - 2; wx += 3)
              if (Math.random() < L.lit)
                wins.push({ x: wx, y: wy, on: true, a: L.a, c: Math.random() < 0.7 ? "#ffd23e" : Math.random() < 0.5 ? "#3ef2ff" : "#ff3ea5" });
          if (li === 1 && bh > 24 && Math.random() < 0.22) {
            g.fillStyle = Math.random() < 0.5 ? "#ff3ea5" : "#3ef2ff";
            g.fillRect(bx + 2, top + 4, 2, Math.min(16, bh - 10));
          }
          x += bw + (rnd(0, 3) | 0);
        }
      });
    }

    function draw(t) {
      ctx.globalAlpha = 1;
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);
      for (const s of stars) {
        const a = 0.3 + 0.7 * Math.abs(Math.sin(s.ph + t * s.sp));
        ctx.globalAlpha = a;
        if (s.big) { // chromatic sparkle
          ctx.fillStyle = "#ff3ea5"; ctx.fillRect(s.x - 1, s.y, 1, 1);
          ctx.fillStyle = "#3ef2ff"; ctx.fillRect(s.x + 1, s.y, 1, 1);
          ctx.globalAlpha = a * 0.5; ctx.fillStyle = "#fff";
          ctx.fillRect(s.x, s.y - 1, 1, 1); ctx.fillRect(s.x, s.y + 1, 1, 1);
          ctx.globalAlpha = a;
        }
        ctx.fillStyle = s.c;
        ctx.fillRect(s.x, s.y, 1, 1);
      }
      ctx.globalAlpha = 1;
      ctx.drawImage(city, 0, 0);
      for (const w of wins) {
        if (!RM && Math.random() < 0.00015) w.on = !w.on;
        if (!w.on) continue;
        ctx.globalAlpha = w.a; ctx.fillStyle = w.c; ctx.fillRect(w.x, w.y, 1, 1);
      }
      if (!RM) {
        ctx.globalAlpha = 0.28; ctx.fillStyle = "#3ef2ff";
        for (const d of drops) {
          for (let i = 0; i < d.l; i++) ctx.fillRect((d.x + i * 0.35) | 0, (d.y - i) | 0, 1, 1);
          d.y += d.v; d.x -= d.v * 0.35;
          if (d.y > H) Object.assign(d, drop(false));
        }
      }
      ctx.globalAlpha = 1;
    }

    let last = 0;
    const loop = (t) => { raf = requestAnimationFrame(loop); if (t - last < 33) return; last = t; draw(t / 1000); };
    build();
    if (RM) draw(0); else raf = requestAnimationFrame(loop);
    let rt;
    addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { build(); if (RM) draw(0); }, 150); });
  }

  /* ---------------- RPG dialog box ---------------- */
  function dialog(el, pages) {
    const txt = $(".txt", el), cnt = $(".count", el);
    let cur = pages, i = 0, timer = null, typing = false;
    function show() {
      const s = cur[i];
      clearInterval(timer);
      el.classList.remove("done");
      if (cnt) cnt.textContent = cur === pages ? `${i + 1}/${cur.length}` : "!";
      if (RM) { txt.textContent = s; el.classList.add("done"); return; }
      let n = 0;
      typing = true;
      txt.textContent = "";
      timer = setInterval(() => {
        txt.textContent = s.slice(0, ++n);
        if (n >= s.length) { clearInterval(timer); typing = false; el.classList.add("done"); }
      }, 26);
    }
    function next() {
      if (typing) { clearInterval(timer); typing = false; txt.textContent = cur[i]; el.classList.add("done"); return; }
      if (cur !== pages && i + 1 >= cur.length) { cur = pages; i = 0; } else i = (i + 1) % cur.length;
      show();
    }
    el.addEventListener("click", next);
    el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); next(); } });
    show();
    return { say(lines) { cur = lines; i = 0; show(); } };
  }

  /* ---------------- HOME ---------------- */
  function home() {
    const P = D.profile;
    $("#pname").textContent = P.name;
    $("#lv").textContent = P.level;
    const now = new Date(), y0 = new Date(now.getFullYear(), 0, 1), y1 = new Date(now.getFullYear() + 1, 0, 1);
    setTimeout(() => {
      $("#hpbar").style.width = "100%";
      $("#expbar").style.width = (((now - y0) / (y1 - y0)) * 100).toFixed(1) + "%";
    }, 250);

    const talk = dialog($("#intro"), D.intro);
    const MOVES = ["HODL", "DYOR", "SHIP IT", "TOUCH GRASS", "WAGMI", "REFACTOR", "SEND IT"];
    const EFFECT = ["It's super effective!", "A critical hit!", "The market didn't notice...", "It doesn't affect the bears..."];
    const pick = (a) => a[(Math.random() * a.length) | 0];
    const poke = () => {
      const av = $("#avatar canvas");
      av.classList.remove("poke"); void av.offsetWidth; av.classList.add("poke");
      talk.say([`${P.name} used ${pick(MOVES)}!`, pick(EFFECT)]);
    };
    $("#avatar").addEventListener("click", poke);
    $("#avatar").addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); poke(); } });

    // trainer card
    const rows = [
      ["NAME", esc(P.name)],
      ["IDNo.", esc(P.idNo)],
      ["CLASS", esc(P.klass)],
      ["BASE", esc(P.base)],
      ["PARTY", `${D.party.filter((p) => p.status !== "EGG").length} PROJECTS`],
      ["LOG", `${D.posts.length} ENTRIES`],
      ["PLAY TIME", '<span id="playtime"></span>'],
    ];
    $("#tc-rows").innerHTML = rows.map(([k, v]) => `<div class="tc-row"><span>${k}</span><span>${v}</span></div>`).join("");
    $("#tc-about").textContent = P.about;
    const since = new Date(P.since + "T00:00:00");
    const tick = () => {
      const ms = Date.now() - since;
      $("#playtime").innerHTML = `${Math.floor(ms / 36e5).toLocaleString("en-US")}<span class="blinkc">:</span>${String(Math.floor(ms / 6e4) % 60).padStart(2, "0")}`;
    };
    tick(); setInterval(tick, 10000);

    $("#badges").innerHTML = D.badges.map((b) =>
      `<div class="badge" title="${esc(b.name)} BADGE"><canvas data-sprite="${b.shape}" data-pal="${palAttr({ c: b.c, d: b.d })}" aria-hidden="true"></canvas><small>${esc(b.name)}</small></div>`
    ).join("");
    PX.paint($("#badges"));

    $("#latest").innerHTML = D.posts.slice(0, 3).map((p) =>
      `<li><a href="${postURL(p)}"><span class="t">${esc(p.title)}</span><span class="d">No.${pad(p.no)} · ${fmtDate(p.date)}</span></a></li>`
    ).join("");

    bgm();
  }

  /* ---------------- chiptune BGM (WebAudio, original tune) ---------------- */
  function bgm() {
    const btn = $("#bgm-btn"), viz = $("#viz"), state = $("#bgm-state");
    if (!btn) return;
    const vctx = viz.getContext("2d");
    let ac, master, leadBus, analyser, wave, noiseBuf, timer, raf;
    let playing = false, step = 0, nextT = 0;
    const BPM = 132, STEP = 60 / BPM / 2; // 8th notes

    const freq = (n) => {
      const m = /^([A-G])(#?)(\d)$/.exec(n);
      if (!m) return 0;
      const semi = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[m[1]] + (m[2] ? 1 : 0);
      return 440 * Math.pow(2, (semi + (+m[3] + 1) * 12 - 69) / 12);
    };
    const seq = (str) => str.trim().split(/\s+/).flatMap((tok) => {
      const [n, l] = tok.split(":"); const len = +(l || 1);
      return [{ f: freq(n), len }, ...Array(len - 1).fill(null)];
    });
    // i–VI–III–VII in A minor. 8 bars x 8 eighths.
    const LEAD = seq(`
      A4 C5 E5:2 D5 C5 E5:2    F5:2 E5 C5 A4:3 -     G4 C5 E5 G5:2 E5 D5 C5   D5:2 B4 G4 D5:3 -
      A5 G5 E5:2 A5 G5 E5 D5   C5 D5 E5:2 F5:2 A5:2  G5:3 E5 C5:2 E5:2      D5 E5 D5 B4 G4:2 B4:2`);
    const ROOTS = ["A2", "F2", "C3", "G2"].map(freq);

    function init() {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      master = ac.createGain(); master.gain.value = 0;
      analyser = ac.createAnalyser(); analyser.fftSize = 64;
      master.connect(analyser).connect(ac.destination);
      leadBus = ac.createGain();
      const delay = ac.createDelay(1), fb = ac.createGain();
      delay.delayTime.value = STEP * 1.5; fb.gain.value = 0.28;
      leadBus.connect(master); leadBus.connect(delay); delay.connect(fb).connect(delay); delay.connect(master);
      const n = 32, re = new Float32Array(n), im = new Float32Array(n);
      for (let i = 1; i < n; i++) re[i] = (4 / (i * Math.PI)) * Math.sin(i * Math.PI * 0.25); // 25% pulse
      wave = ac.createPeriodicWave(re, im);
      noiseBuf = ac.createBuffer(1, ac.sampleRate * 0.3, ac.sampleRate);
      const d = noiseBuf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    function tone(f, t, dur, vol, out, type) {
      const o = ac.createOscillator(), g = ac.createGain();
      if (type) o.type = type; else o.setPeriodicWave(wave);
      o.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(vol, t + 0.006);
      g.gain.setValueAtTime(vol, t + dur * 0.7);
      g.gain.linearRampToValueAtTime(0, t + dur);
      o.connect(g).connect(out);
      o.start(t); o.stop(t + dur + 0.02);
    }
    function hiss(t, dur, vol, cutoff) {
      const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
      s.buffer = noiseBuf; f.type = "highpass"; f.frequency.value = cutoff;
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      s.connect(f).connect(g).connect(master);
      s.start(t); s.stop(t + dur);
    }
    function kick(t) {
      const o = ac.createOscillator(), g = ac.createGain();
      o.frequency.setValueAtTime(170, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.12);
      g.gain.setValueAtTime(0.8, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
      o.connect(g).connect(master); o.start(t); o.stop(t + 0.17);
    }
    function schedule() {
      while (nextT < ac.currentTime + 0.12) {
        const s = step % LEAD.length, ev = LEAD[s], b = s % 8;
        if (ev && ev.f) tone(ev.f, nextT, ev.len * STEP * 0.92, 0.13, leadBus);
        tone(ROOTS[Math.floor(s / 8) % 4] * (s % 2 ? 2 : 1), nextT, STEP * 0.85, 0.34, master, "triangle");
        if (b === 0 || b === 4) kick(nextT);
        if (b === 2 || b === 6) hiss(nextT, 0.13, 0.22, 1400);
        if (s % 2) hiss(nextT, 0.03, 0.07, 7000);
        nextT += STEP; step++;
      }
    }
    function drawViz() {
      const W = viz.width, H = viz.height;
      vctx.fillStyle = "#0b0718"; vctx.fillRect(0, 0, W, H);
      const data = new Uint8Array(analyser ? analyser.frequencyBinCount : 32);
      if (analyser && playing) analyser.getByteFrequencyData(data);
      for (let i = 0; i < 16; i++) {
        const v = Math.max(1, Math.round((data[i + 1] / 255) * H));
        for (let y = 0; y < v; y++) {
          vctx.fillStyle = y > H * 0.7 ? "#ff3ea5" : y > H * 0.4 ? "#ffd23e" : "#3ef2ff";
          vctx.fillRect(i * 2, H - 1 - y, 1, 1);
        }
      }
      if (playing) raf = requestAnimationFrame(drawViz);
    }
    drawViz();

    btn.addEventListener("click", async () => {
      if (!ac) init();
      if (playing) {
        playing = false;
        clearInterval(timer);
        master.gain.setTargetAtTime(0, ac.currentTime, 0.05);
      } else {
        await ac.resume();
        master.gain.setTargetAtTime(0.2, ac.currentTime, 0.05);
        playing = true; step = 0; nextT = ac.currentTime + 0.06;
        schedule(); timer = setInterval(schedule, 25);
        cancelAnimationFrame(raf); drawViz();
      }
      btn.textContent = playing ? "II" : "►";
      btn.setAttribute("aria-label", playing ? "Pause music" : "Play music");
      state.textContent = playing ? "NOW PLAYING" : "PAUSED";
    });
  }

  /* ---------------- PARTY (projects) ---------------- */
  function party() {
    const box = $("#party"), sum = $("#summary"), sumTitle = $("#sum-title");
    const hpCls = (hp) => (hp > 50 ? "" : hp > 20 ? "mid" : "low");
    const stCls = { LIVE: "", WIP: "wip", "R&D": "rd", EGG: "egg" };
    const slot = (p, i) => `
      <button class="slot${i === 0 ? " lead" : ""}${p.status === "EGG" ? " empty-egg" : ""}" type="button" aria-pressed="false" data-i="${i}">
        <canvas data-sprite="${p.sprite}" data-pal="${palAttr(p.pal)}" aria-hidden="true"></canvas>
        <span class="info">
          <span class="row"><span>${esc(p.name)}</span><span class="status ${stCls[p.status] || ""}">${esc(p.status)}</span></span>
          <span class="row" style="margin-top:4px"><span class="lv">Lv${p.status === "EGG" ? "??" : p.lv}</span></span>
          <span class="stat"><b>HP</b><span class="bar"><i class="${hpCls(p.hp)}" data-w="${p.hp}"></i></span></span>
          <span class="hpnum">${p.hp}/100</span>
        </span>
      </button>`;
    const [lead, ...rest] = D.party.slice(0, 6);
    box.innerHTML = `${slot(lead, 0)}<div class="party-side">${rest.map((p, i) => slot(p, i + 1)).join("")}</div>
      <div class="party-hint" aria-live="polite" id="party-hint">Choose a PROJECT.</div>`;
    PX.paint(box);
    setTimeout(() => $$(".bar i", box).forEach((b) => (b.style.width = b.dataset.w + "%")), 200);

    function select(i, focus) {
      const slots = $$(".slot", box);
      slots.forEach((s) => s.setAttribute("aria-pressed", String(+s.dataset.i === i)));
      if (focus) slots[i].focus();
      const p = D.party[i];
      $("#party-hint").textContent = p.status === "EGG" ? "It's not ready to battle yet." : `${p.name} is ready. Do what with it?`;
      sumTitle.textContent = `SUMMARY · ${p.name}`;
      sum.innerHTML = `
        <div class="summary">
          <div class="sum-art"><canvas class="bob" data-sprite="${p.sprite}" data-pal="${palAttr(p.pal)}" aria-hidden="true"></canvas></div>
          <div>
            <div class="sum-head"><h2>${esc(p.name)}</h2><span>No.${pad(i + 1)} · Lv${p.status === "EGG" ? "??" : p.lv}</span></div>
            ${typeChips(p.types)}
            <p>${esc(p.desc)}</p>
            ${p.moves.length ? `<div class="moves">${p.moves.map(([n, t]) => `<div class="move" style="--tc:${D.types[t] || "#888"}"><span>${esc(n)}</span><small>${esc(t)}</small></div>`).join("")}</div>` : ""}
            ${p.links.length ? `<div class="sum-links">${p.links.map(([l, href]) => `<a class="btn" href="${esc(href)}"${/^https?:/.test(href) ? ' target="_blank" rel="noopener"' : ""}>${esc(l)} ►</a>`).join("")}</div>` : ""}
          </div>
        </div>`;
      PX.paint(sum);
    }
    box.addEventListener("click", (e) => { const s = e.target.closest(".slot"); if (s) select(+s.dataset.i); });
    box.addEventListener("keydown", (e) => {
      const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      const s = e.target.closest(".slot");
      if (d == null || !s) return;
      e.preventDefault();
      const n = Math.min(D.party.length, 6);
      select((+s.dataset.i + d + n) % n, true);
    });
    select(0);
  }

  /* ---------------- LOG (blog index) ---------------- */
  function log() {
    const list = $("#dex-list"), scr = $("#dex-screen");
    $("#log-count").textContent = `${D.posts.length} ENTRIES`;
    list.innerHTML = D.posts.map((p, i) =>
      `<li><a href="${postURL(p)}" data-i="${i}"><span class="no">No.${pad(p.no)}</span><span class="t">${esc(p.title)}</span><span class="d">${fmtDate(p.date)}</span></a></li>`
    ).join("");
    const SPR = ["blob", "ghost", "cat", "moth", "bot"];
    function show(i) {
      const p = D.posts[i];
      $$("a", list).forEach((a) => a.classList.toggle("sel", +a.dataset.i === i));
      scr.innerHTML = `
        <div class="no">No.${pad(p.no)}</div>
        <h2>${esc(p.title)}</h2>
        ${typeChips(p.types)}
        <div class="d">${fmtDate(p.date)}</div>
        <p>${esc(p.excerpt)}</p>
        <a class="btn" href="${postURL(p)}">READ ►</a>
        <canvas class="corner bob" data-sprite="${SPR[p.no % SPR.length]}" aria-hidden="true"></canvas>`;
      PX.paint(scr);
    }
    const hover = (e) => { const a = e.target.closest("a[data-i]"); if (a) show(+a.dataset.i); };
    list.addEventListener("mouseover", hover);
    list.addEventListener("focusin", hover);
    if (D.posts.length) show(0);
  }

  /* ---------------- single post ---------------- */
  function post() {
    const idx = D.posts.findIndex((p) => p.slug === body.dataset.slug);
    if (idx < 0) return;
    const p = D.posts[idx], newer = D.posts[idx - 1], older = D.posts[idx + 1];
    $("#post-no").textContent = `LOG No.${pad(p.no)}`;
    $("#post-meta").innerHTML = `<span>${fmtDate(p.date)}</span>${typeChips(p.types)}`;
    $("#post-nav").innerHTML =
      (older ? `<a class="btn" href="${postURL(older)}">◄ OLDER</a>` : `<a class="btn" href="${url("log.html")}">◄ ALL LOGS</a>`) +
      (newer ? `<a class="btn" href="${postURL(newer)}">NEWER ►</a>` : "");
  }

  /* ---------------- boot screen (once per session, home only) ---------------- */
  function boot() {
    try { if (RM || sessionStorage.getItem("ozzy-booted")) return; sessionStorage.setItem("ozzy-booted", "1"); } catch (e) { return; }
    const el = h(`
      <div id="boot" role="dialog" aria-label="Boot screen, press any key">
        <pre class="boot-log"></pre>
        <div class="boot-logo" hidden>${esc(D.profile.handle.toUpperCase())}</div>
        <div class="boot-press" hidden>PRESS START</div>
      </div>`);
    body.append(el);
    const lines = [`OZZY-OS v0.${D.profile.level} (C) ${new Date().getFullYear()}`, "MEM CHECK ......... 64K OK", "LOADING SPRITES ... OK", "SYNC NEON GRID .... OK", "MOUNTING SAVE FILE  OK", `> ${location.host || "ozzyxbt.xyz"}`];
    const out = $(".boot-log", el);
    let i = 0, gone = false;
    const iv = setInterval(() => {
      if (i < lines.length) out.textContent += lines[i++] + "\n";
      else { clearInterval(iv); $(".boot-logo", el).hidden = false; $(".boot-press", el).hidden = false; }
    }, 200);
    const done = () => {
      if (gone) return; gone = true;
      clearInterval(iv);
      el.classList.add("off");
      setTimeout(() => el.remove(), 520);
      removeEventListener("keydown", done);
    };
    el.addEventListener("click", done);
    addEventListener("keydown", done);
    setTimeout(done, 6500);
  }

  /* ---------------- wild encounter (tall grass / konami) ---------------- */
  function encounter() {
    const P = D.profile;
    const el = h(`
      <div class="battle" hidden role="dialog" aria-modal="true" aria-label="Wild encounter">
        <div class="bscreen">
          <div class="bfield">
            <div class="plate eplate"><div class="plate-top"><span>RUGPULL</span><span>Lv99</span></div><div class="stat"><b>HP</b><span class="bar"><i id="ehp"></i></span></div></div>
            <span class="pad e"></span>
            <canvas class="esprite" data-sprite="moth" data-pal="${palAttr({ m: "#f83800", c: "#5a0a2a", w: "#ffd23e", y: "#ffffff", k: "#000000" })}" aria-hidden="true"></canvas>
            <span class="pad p"></span>
            <canvas class="psprite" data-sprite="trainer" aria-hidden="true"></canvas>
            <div class="plate pplate"><div class="plate-top"><span>${esc(P.name)}</span><span>Lv${P.level}</span></div><div class="stat"><b>HP</b><span class="bar"><i style="width:100%"></i></span></div><span class="hpnum">100/100</span></div>
          </div>
          <div class="bdialog">
            <p class="btxt" aria-live="polite"></p>
            <div class="bmenu" hidden>
              <button type="button" data-a="fight">FIGHT</button><button type="button" data-a="bag">BAG</button>
              <button type="button" data-a="party">PARTY</button><button type="button" data-a="run">RUN</button>
            </div>
          </div>
        </div>
      </div>`);
    body.append(el);
    PX.paint(el);
    const txt = $(".btxt", el), menu = $(".bmenu", el), scr = $(".bscreen", el), es = $(".esprite", el), ehp = $("#ehp", el);
    let open = false, busy = false, run = 0, lastFocus;

    async function type(s, id) {
      if (id !== run) return;
      if (RM) { txt.textContent = s; return; }
      for (let i = 1; i <= s.length; i++) { if (id !== run) return; txt.textContent = s.slice(0, i); await wait(22); }
    }
    const ask = async (id) => { await type(`What will ${P.name} do?`, id); if (id !== run) return; menu.hidden = false; busy = false; };

    async function start() {
      if (open) return;
      open = true; busy = true; const id = ++run;
      lastFocus = document.activeElement;
      el.hidden = false; menu.hidden = true; txt.textContent = "";
      es.classList.remove("faint", "hurt");
      ehp.className = ""; ehp.style.transition = "none"; ehp.style.width = "100%"; void ehp.offsetWidth; ehp.style.transition = "";
      scr.classList.remove("flash"); void scr.offsetWidth; scr.classList.add("flash");
      await wait(RM ? 0 : 750);
      await type("A wild RUGPULL appeared!", id);
      await wait(600);
      await ask(id);
      if (id === run) $("button", menu).focus();
    }
    function close() { run++; open = false; busy = false; el.hidden = true; if (lastFocus && lastFocus.focus) lastFocus.focus(); }

    menu.addEventListener("click", async (e) => {
      const b = e.target.closest("button");
      if (!b || busy) return;
      busy = true; menu.hidden = true;
      const id = run, a = b.dataset.a;
      if (a === "fight") {
        await type(`${P.name} used DYOR!`, id); await wait(400);
        es.classList.add("hurt"); ehp.className = "low"; ehp.style.width = "0%";
        await wait(1100); await type("It's super effective!", id);
        await wait(700); es.classList.add("faint"); await type("Wild RUGPULL fainted!", id);
        await wait(900); await type(`${P.name} gained 420 EXP. Points!`, id);
        await wait(1400); if (id === run) close();
      } else if (a === "bag") {
        await type("Only a cold wallet in here. Not your keys, not your coins.", id);
        await wait(1500); await ask(id); if (id === run) $('[data-a="bag"]', menu).focus();
      } else if (a === "party") {
        await type("Go! PARTY!", id); await wait(500); if (id === run) location.href = url("party.html");
      } else {
        await type("Got away safely!", id); await wait(900); if (id === run) close();
      }
    });
    menu.addEventListener("keydown", (e) => {
      const bs = $$("button", menu), i = bs.indexOf(document.activeElement);
      const m = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 2, ArrowUp: -2 }[e.key];
      if (m != null && i >= 0) { e.preventDefault(); bs[(i + m + 4) % 4].focus(); }
    });
    el.addEventListener("click", (e) => { if (e.target === el) close(); });
    addEventListener("keydown", (e) => { if (open && e.key === "Escape") close(); });

    const grass = $(".grass");
    grass.addEventListener("click", () => {
      grass.classList.remove("rustle"); void grass.offsetWidth; grass.classList.add("rustle");
      setTimeout(start, RM ? 0 : 750);
    });
    const K = ["arrowup", "arrowup", "arrowdown", "arrowdown", "arrowleft", "arrowright", "arrowleft", "arrowright", "b", "a"];
    let k = 0;
    addEventListener("keydown", (e) => {
      const key = e.key.toLowerCase();
      k = key === K[k] ? k + 1 : key === K[0] ? 1 : 0;
      if (k === K.length) { k = 0; start(); }
    });
  }

  /* ---------------- go ---------------- */
  chrome();
  PX.paint();
  $$("[data-cipher]").forEach(cipher);
  background();
  ({ home, party, log, post }[PAGE] || (() => {}))();
  encounter();
  if (PAGE === "home") boot();
})();
