/* ============================================================
   Pixel sprites, drawn from strings.
   Each sprite is the LEFT HALF of the image; it gets mirrored,
   so an 8-char row becomes a 16px symmetric row.
   One char = one pixel. "." = transparent. Colors below.
   ============================================================ */
(function () {
  const BASE = {
    k: "#1a1028", // outline
    w: "#ffffff",
    y: "#ffd23e",
    m: "#ff3ea5",
    c: "#3ef2ff",
    d: "#1fa3b8",
    p: "#9a5cff",
    g: "#48d058",
    s: "#f8c8a0", // skin
    h: "#2a1a40", // hair
    r: "#f83800",
    e: "#c8c0e0", // egg shade
    b: "#86c6dc", // ozzy body
    l: "#c4ecf8",
    n: "#5e9fbb",
    t: "#f2d66e", // belly
    z: "#c29a3a",
    a: "#b8643c", // shell rim
    x: "#0e0e16", // shades
    u: "#7f8fc0", // shades reflection
    v: "#0a0b18",
    o: "#dcb69a",
    q: "#b0846a",
  };

  const S = {
    blob: [
      "........",
      ".......k",
      "......ky",
      ".......k",
      ".......k",
      ".....kkk",
      "....kccc",
      "...kcwcc",
      "..kcwccc",
      "..kcckcc",
      ".kccckcc",
      ".kcmmccc",
      ".kccccck",
      ".kdccccc",
      "..kdddcc",
      "...kkkkk",
    ],
    ghost: [
      "........",
      "....kkkk",
      "...kpppp",
      "..kppppp",
      ".kpppppp",
      ".kppkkkk",
      ".kpkcccc",
      ".kpkccwc",
      ".kppkkkk",
      ".kpppppp",
      ".kppmmpp",
      ".kpppppp",
      ".kpppppp",
      ".kppkppk",
      "..kk.kk.",
      "........",
    ],
    cat: [
      "........",
      ".k......",
      ".kk.....",
      ".kyk....",
      ".kyyk...",
      ".kyyykkk",
      ".kyyyyyy",
      "kyyyyyyy",
      "kyykkyyy",
      "kyykwyyy",
      "kyyyyyyy",
      "kmmyyyyk",
      ".kyyyyyy",
      "..kyyyyy",
      "...kkkkk",
      "........",
    ],
    moth: [
      "........",
      ".....k..",
      "......k.",
      "kk.....k",
      "kmmk..kk",
      "kmmmkkcc",
      "kmwmmkcc",
      "kmmmmkck",
      ".kmmmkcc",
      ".kmmkkcc",
      "kmmmmkcc",
      "kmymmkcc",
      ".kmmk.kc",
      "..kk..kk",
      "........",
      "........",
    ],
    bot: [
      ".......k",
      "......ky",
      ".......k",
      "..kkkkkk",
      "..kggggg",
      "..kgkkkk",
      "..kgkccc",
      "..kgkcwc",
      "..kgkkkk",
      "..kggggg",
      "kkkgmgmg",
      "kgkggggg",
      "kkkkkkkk",
      "...kgk..",
      "...kkk..",
      "........",
    ],
    egg: [
      "........",
      "........",
      "......kk",
      ".....kww",
      "....kwcw",
      "...kwccw",
      "...kwwww",
      "..kwwwww",
      "..kwwwcc",
      "..kwwwcc",
      "..kwwwww",
      "..kewwww",
      "...kewww",
      "....keee",
      ".....kkk",
      "........",
    ],
    trainer: [ // ozzy: close-up portrait, cat-eye shades (32x32, not mirrored)
      "................................",
      "................................",
      "............kkkkkkkk............",
      "..........kkllbbbbbbkk..........",
      "........kkllbbbbbbbbbbkk........",
      "xk.....kllbbbbbbbbbbbbbbk.....kx",
      "xxk...kllbbbbbbbbbbbbbbbnk...kxx",
      ".kwkkkbbbbbbbbbbbbbbbbbbbnkkkwk.",
      ".kxxxkkkbbbbbbbbbbbbbbbbkkkxxxk.",
      ".kxxxxxxkkkkkkkkkkkkkkkkxxxxxxk.",
      "..kxxxxxxuxxuxxxxxxxxxuxxuxxxk..",
      "...kxxxxuxxuxxxxxxxxxuxxuxxxk...",
      "...kxxxuxxuxxxxxxxxxuxxuxxxxk...",
      "...kkkuxxuxxxxkkkkxuxxuxxxkkk...",
      "...kbbkkkkkkkkbbbbkkkkkkkknnk...",
      "....kbbbbbbbbbbbbbbbbbbbbbnk....",
      "....kbbbbbbbbbbbbbbbbbbbbnnk....",
      "....kbbbbbbbbbbbbbbbbbbbbnnk....",
      ".....kbbbbbbbbnbbbnbbbbbnnk.....",
      ".....kbbbbbbbbbbbbbbbknnnnk.....",
      "......kbbbbkbbbbbbbkkbnnnk......",
      ".......knbbbkkkkkkkbbnnnk.......",
      "...kkkk.kknbbbbbbbnnnnkk........",
      ".kkaaaakk.kknnnnnnnnkk..........",
      "aaaaaaaaakkkkkkkkkkkkkk.........",
      "aaaaaaakkbbbbkkkkkkbbbbkk.......",
      "aaaaaakbbbbkktttzttkkbbbbk......",
      "aaaaakbbbbktttttzttttkbbbbk.....",
      "aaaakbbbbkttttttztttttkbbbbk....",
      "aaakbbbbkzzzzzzzzzzzzzzkbbbbk...",
      "aakbbbbkttttttttztttttttkbbbbk..",
      "aabbbbbtttttttttzttttttttbbbbb..",
    ],
    // badges: 12x12 (6-char halves)
    diamond: [
      ".....k", "....kc", "...kcw", "..kcwc", ".kcccc", "kccccc",
      "kddddd", ".kdddd", "..kddd", "...kdd", "....kd", ".....k",
    ],
    star: [
      ".....k", "....kc", "....kc", "kkkkcw", ".kcccc", "..kccc",
      "..kccc", ".kccdd", ".kcdkk", "kcdk..", "kk....", "......",
    ],
    circle: [
      "...kkk", ".kkccc", ".kcwcc", "kcwccc", "kccccc", "kccccc",
      "kddddd", "kddddd", ".kdddd", ".kkddd", "...kkk", "......",
    ],
    shield: [
      "kkkkkk", "kccccc", "kcwccc", "kcwccc", "kccccc", "kcccck",
      "kddddd", ".kdddd", ".kdddd", "..kddd", "...kdd", "....kk",
    ],
    // tall-grass tile (full width, not mirrored)
    grass: [
      "........",
      "..k...k.",
      ".kgk.kgk",
      ".kgkkggk",
      "kggkgggk",
      "kgggggdk",
      "gggdgggg",
      "dggggdgg",
    ],
  };

  const FULL = new Set(["trainer"]); // sprites written at full width
  function rows(name, mirror) {
    const src = S[name] || S.blob;
    return mirror && !FULL.has(name) ? src.map((r) => r + [...r].reverse().join("")) : src;
  }

  function draw(canvas, name, pal, mirror = true) {
    const P = Object.assign({}, BASE, pal || {});
    const R = rows(name, mirror);
    const w = Math.max(...R.map((r) => r.length));
    canvas.width = w;
    canvas.height = R.length;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, w, R.length);
    R.forEach((r, y) =>
      [...r].forEach((ch, x) => {
        if (ch === "." || !P[ch]) return;
        ctx.fillStyle = P[ch];
        ctx.fillRect(x, y, 1, 1);
      })
    );
    return canvas;
  }

  // <canvas data-sprite="blob" data-pal='{"c":"#f00"}'>
  function paint(root = document) {
    root.querySelectorAll("canvas[data-sprite]").forEach((cv) => {
      let pal = {};
      try { pal = JSON.parse(cv.dataset.pal || "{}"); } catch (e) {}
      draw(cv, cv.dataset.sprite, pal, cv.dataset.mirror !== "false");
      cv.classList.add("sprite");
    });
  }

  function dataURL(name, pal, mirror = true) {
    return draw(document.createElement("canvas"), name, pal, mirror).toDataURL();
  }

  window.PX = { BASE, S, draw, paint, dataURL };
})();
