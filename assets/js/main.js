/* ozzyxbt.xyz — header/footer, home, log, post. No dependencies. */
(function () {
  const S = window.SITE;
  const body = document.body;
  const root = body.dataset.root || ".";
  const page = body.dataset.page;
  const $ = (q, r = document) => r.querySelector(q);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad = (n, w = 3) => String(n).padStart(w, "0");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ext = 'target="_blank" rel="noopener"';
  const snd = (name) => window.SOUND && window.SOUND[name]();
  const linkAttrs = (href) => (href.startsWith("http") ? ext : "");

  document.documentElement.classList.add("js");

  /* ---------- header + footer ---------- */
  function chrome() {
    const cur = (p) => (page === p || (p === "log" && page === "post") ? ' aria-current="page"' : "");
    const header = document.createElement("header");
    header.className = "wrap top";
    header.innerHTML =
      `<a class="logo" href="${root}/index.html">${esc(S.profile.handle.toUpperCase())}<span lang="ja">${esc(S.profile.kana)}</span></a>` +
      `<nav aria-label="Main"><a href="${root}/index.html"${cur("home")}>Home</a><a href="${root}/log.html"${cur("log")}>Log</a>` +
      S.links.slice(0, 2).map((l) => `<a href="${esc(l.href)}" ${ext}>${esc(l.label)}</a>`).join("") +
      `</nav>`;
    body.prepend(header);

    const footer = document.createElement("footer");
    footer.className = "end";
    footer.innerHTML =
      `<span class="tbc">TO BE CONTINUED</span>` +
      `<nav class="links" aria-label="Elsewhere">${S.links.map((l) => `<a href="${esc(l.href)}" ${linkAttrs(l.href)}>${esc(l.label)}</a>`).join("")}</nav>` +
      `<small>© ${new Date().getFullYear()} ${esc(S.profile.handle)} · drawn in ink, served as HTML</small>`;
    body.append(footer);
  }

  /* ---------- reveal on scroll ---------- */
  function reveal() {
    const els = document.querySelectorAll(".rv");
    if (!("IntersectionObserver" in window) || reduced) return els.forEach((e) => e.classList.add("in"));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e, i) => {
        if (!e.isIntersecting) return;
        setTimeout(() => e.target.classList.add("in"), i * 70);
        io.unobserve(e.target);
      });
    }, { rootMargin: "0px 0px -6% 0px" });
    els.forEach((e) => io.observe(e));
  }

  /* ---------- speech bubble ---------- */
  function bubble() {
    const el = $("#bubble");
    if (!el) return;
    const txt = $(".txt", el), meta = $(".count", el);
    const lines = S.intro;
    let i = 0, timer = null, full = "", auto = null, held = false;
    const AUTO_MS = 5000;

    // advance on its own every 5s and stop at the last line (no looping);
    // hold while the visitor hovers or focuses the bubble
    function queue() {
      clearTimeout(auto);
      if (!held && i < lines.length - 1) auto = setTimeout(() => next(true), AUTO_MS);
    }
    const hold = (v) => () => { held = v; v ? clearTimeout(auto) : el.classList.contains("typing") || queue(); };
    el.addEventListener("mouseenter", hold(true));
    el.addEventListener("mouseleave", hold(false));
    el.addEventListener("focus", hold(true));
    el.addEventListener("blur", hold(false));

    function type(str, label) {
      clearInterval(timer);
      full = str;
      meta.textContent = label;
      clearTimeout(auto);
      if (reduced) { txt.textContent = str; queue(); return; }
      el.classList.add("typing");
      let n = 0;
      txt.textContent = "";
      timer = setInterval(() => {
        txt.textContent = str.slice(0, ++n);
        if (n % 2 === 1 && str[n - 1] !== " ") snd("blip");
        if (n >= str.length) { clearInterval(timer); el.classList.remove("typing"); queue(); }
      }, 26);
    }
    const show = (k) => type(lines[k], `${k + 1}/${lines.length}`);
    function next(fromAuto) {
      if (el.classList.contains("typing")) {
        clearInterval(timer); txt.textContent = full; el.classList.remove("typing"); queue(); return;
      }
      if (fromAuto !== true) snd("pop");
      i = (i + 1) % lines.length;
      show(i);
    }
    el.addEventListener("click", () => next());
    show(0);

    // poke the avatar
    const av = $("#avatar"), pop = $(".sfx-pop");
    let p = 0;
    av && av.addEventListener("click", () => {
      av.classList.remove("hit"); pop.classList.remove("on");
      void av.offsetWidth;
      av.classList.add("hit"); pop.classList.add("on");
      snd("thud");
      type(S.pokes[p++ % S.pokes.length], "!!");
    });
  }

  /* ---------- power chart ---------- */
  function radar(stats) {
    const G = { S: 1, A: 0.82, B: 0.64, C: 0.46, D: 0.3, E: 0.15 };
    const n = stats.length, cx = 200, cy = 150, R = 92;
    const pt = (i, r) => {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
      return [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
    };
    const poly = (r) => stats.map((_, i) => pt(i, r).map((v) => v.toFixed(1)).join(",")).join(" ");
    const rings = [1, 0.8, 0.6, 0.4, 0.2].map((k) => `<polygon points="${poly(R * k)}" class="${k === 1 ? "ring0" : "ring"}"/>`).join("");
    const axes = stats.map((_, i) => { const [x, y] = pt(i, R); return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}"/>`; }).join("");
    const shape = stats.map(([, g], i) => pt(i, R * (G[g] || 0.5)).map((v) => v.toFixed(1)).join(",")).join(" ");
    const labels = stats.map(([name, g], i) => {
      const [x, y] = pt(i, R + 24);
      const anchor = x < cx - 5 ? "end" : x > cx + 5 ? "start" : "middle";
      const dy = y < cy - R ? -14 : y > cy + R ? 6 : -4;
      return `<text x="${x.toFixed(1)}" y="${(y + dy).toFixed(1)}" text-anchor="${anchor}"><tspan class="lab">${esc(name.toUpperCase())}</tspan>` +
        `<tspan class="grade" x="${x.toFixed(1)}" dy="22">${esc(g)}</tspan></text>`;
    }).join("");
    return `<svg viewBox="0 0 400 300" role="img" aria-label="Power chart: ${stats.map(([a, b]) => `${a} ${b}`).join(", ")}">` +
      `<defs><pattern id="rtone" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="2.5" cy="2.5" r="1.3" fill="#0b0b0b"/></pattern></defs>` +
      `<g class="grid">${rings}${axes}</g>` +
      `<polygon class="shape" points="${shape}" style="transform-origin:${cx}px ${cy}px"/>` +
      `<g class="labels">${labels}</g></svg>`;
  }

  /* ---------- home ---------- */
  function logRows(list) {
    return list.map((p) =>
      `<li><a href="${root}/posts/${esc(p.slug)}.html">` +
      `<span class="n">#${pad(p.no)}</span><span class="t">${esc(p.title)}</span><span class="date">${esc(p.date)}</span>` +
      `<p class="ex">${esc(p.excerpt)}</p></a></li>`
    ).join("");
  }

  function home() {
    const P = S.profile;
    $("#about").textContent = P.about;
    $("#file").innerHTML = P.file.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("");
    $("#radar").innerHTML = radar(S.stats);
    $("#skills").innerHTML = S.skills.map((g) =>
      `<div class="srow"><span class="slbl">${esc(g.title)}</span><ul class="skills">${g.items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`
    ).join("");

    $("#works-grid").innerHTML = S.works.map((w, i) => {
      const head = `<div class="w-head"><span class="ch">CH.${pad(i + 1, 2)}</span><span class="stamp ${w.status.toLowerCase()}">${esc(w.status)}</span></div>`;
      const inner =
        `<h3>${esc(w.name)}</h3><p>${esc(w.desc)}</p>` +
        `<ul class="tags">${w.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` +
        `<div class="w-links">${w.links.map(([l, h]) => `<a href="${esc(h)}" ${ext}>${esc(l)} →</a>`).join("")}</div>`;
      if (w.featured) {
        return `<article class="panel work feat rv"><div>${head}${inner}</div>` +
          `<div class="feat-bubble" aria-hidden="true">NOW<br>BUILDING<small>${w.status === "WIP" ? "WORK IN PROGRESS" : esc(w.status)}</small></div></article>`;
      }
      return `<article class="panel work rv">${head}${inner}</article>`;
    }).join("");

    $("#latest").innerHTML = logRows(S.posts.slice(0, 3));
    bubble();
  }

  /* ---------- log ---------- */
  function log() {
    $("#log-count").textContent = `${S.posts.length} ${S.posts.length === 1 ? "entry" : "entries"} so far`;
    $("#log-list").innerHTML = logRows(S.posts);
  }

  /* ---------- post ---------- */
  function post() {
    const slug = body.dataset.slug;
    const i = S.posts.findIndex((p) => p.slug === slug);
    if (i < 0) return;
    const p = S.posts[i];
    $("#ep").textContent = `第${p.no}話`;
    $("#post-meta").textContent = `#${pad(p.no)} · ${p.date} · ${p.tags.join(" / ")}`;
    const newer = S.posts[i - 1], older = S.posts[i + 1];
    const link = (q, label, cls) => `<a class="${cls}" href="./${esc(q.slug)}.html"><small>${label}</small><b>${esc(q.title)}</b></a>`;
    $("#post-nav").innerHTML = (older ? link(older, "← PREVIOUS", "pv") : "") + (newer ? link(newer, "NEXT →", "nx") : "");
  }

  chrome();
  ({ home, log, post }[page] || (() => {}))();
  reveal();
})();
