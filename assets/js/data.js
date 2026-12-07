/* ============================================================
   ozzyxbt.xyz — SITE CONTENT
   Everything you'd want to edit lives in this one file.
   ============================================================ */
window.SITE = {
  profile: {
    handle: "ozzyxbt",
    name: "OZZY",
    level: 27,
    idNo: "0x0ZZ7",
    klass: "ONCHAIN BUILDER",
    base: "ISTANBUL",
    since: "2022-04-28", // "PLAY TIME" counts up from this date
    about:
      "I build onchain data pipelines, verifiable protocols and crypto tooling across Base, Solana and EVM. " +
      "Everything I ship aims to be verifiable by default: hash-chained runs, resumable fetchers, reproducible analyses.",
  },

  // Typewriter dialog on the home page (click / Enter to advance)
  intro: [
    "Hello there! Welcome to OZZY's corner of cyberspace.",
    "I build onchain data pipelines, verifiable protocols and crypto tooling across Base, Solana and EVM.",
    "Right now I'm building DUEL.PERP. Everything else lives in my PARTY and my LOG.",
    "Psst... the tall grass down below rustles sometimes.",
  ],

  // 8 gym-style badges on the trainer card. shape: diamond | star | circle | shield
  badges: [
    { name: "SOLIDITY",      shape: "diamond", c: "#9a8cff", d: "#5a46d6" },
    { name: "RUST",          shape: "shield",  c: "#ff9a5a", d: "#c4541c" },
    { name: "PYTHON",        shape: "circle",  c: "#ffd23e", d: "#3a6ec4" },
    { name: "TYPESCRIPT",    shape: "circle",  c: "#5ab4ff", d: "#2464c4" },
    { name: "DATA ANALYSIS", shape: "star",    c: "#3ef2ff", d: "#1a9ab0" },
    { name: "SQL / DUCKDB",  shape: "diamond", c: "#ffe27a", d: "#c48a00" },
    { name: "SERVER MGMT",   shape: "shield",  c: "#9aa8c8", d: "#4a5878" },
    { name: "WEB3 TOOLS",    shape: "star",    c: "#ff7ac8", d: "#c42a86" },
  ],

  // Tag -> "type" color
  types: {
    PERPS: "#d84848", RUST: "#d8642a", TRADING: "#c8641c", GAME: "#48a848", DATA: "#22a888",
    BASE: "#2a5ae0", EVM: "#5a6a9a", PYTHON: "#3a6ec4", TS: "#3a8ee6",
    SOLIDITY: "#6a5ae8", VERIFIABLE: "#2a9a5a", WEB: "#2aa8c8", DESIGN: "#e0348c",
    META: "#8a4ae8", THOUGHTS: "#a07850",
  },

  // Party = projects (max 6). sprite: blob | ghost | cat | moth | bot | egg
  // status: LIVE | WIP | R&D | EGG    hp: 0-100 (how "alive" the project is)
  party: [
    {
      name: "DUEL.PERP", sprite: "cat", pal: { y: "#ff3ea5", m: "#3ef2ff" },
      lv: 42, hp: 88, status: "WIP", types: ["PERPS", "GAME"],
      desc: "Head-to-head perp trading duels. The thing I'm building right now.",
      moves: [["1V1 DUEL", "GAME"], ["LONG / SHORT", "PERPS"], ["MATCHMAKE", "GAME"], ["LEADERBOARD", "TRADING"]],
      links: [["VISIT", "https://duelperp.com"]],
    },
    {
      name: "FLYBRAIN", sprite: "moth", pal: { m: "#7cf0a0", c: "#2a1a40", w: "#ff3ea5", y: "#ffd23e" },
      lv: 36, hp: 74, status: "LIVE", types: ["PYTHON", "VERIFIABLE"],
      desc: "A fly brain launched a coin. A simulated fly connectome picks between precommitted options, and every frame, spike and decision is hash-chained and re-verifiable. It also plays beer pong.",
      moves: [["CONNECTOME", "PYTHON"], ["HASH CHAIN", "VERIFIABLE"], ["VERIFY RUN", "VERIFIABLE"], ["BEER PONG", "GAME"]],
      links: [["PLAY", "https://flypong.xyz"], ["CODE", "https://github.com/ozzyxbt/flybrain"]],
    },
    {
      name: "GRAIL ANALYTICS", sprite: "ghost", pal: { p: "#d8a01a", m: "#ff7ac8" },
      lv: 33, hp: 95, status: "LIVE", types: ["DATA", "BASE", "PYTHON"],
      desc: "Onchain user analytics for Grail on Base: wallet P&L, venue attribution, pack mints, card vaulting and sniper detection, built entirely from public RPC logs.",
      moves: [["P&L TRACE", "DATA"], ["VENUE MAP", "DATA"], ["SNIPER SCAN", "BASE"], ["VAULT AUDIT", "BASE"]],
      links: [["DASHBOARD", "https://ozzyxbt.github.io/grail-analytics/"], ["CODE", "https://github.com/ozzyxbt/grail-analytics"]],
    },
    {
      name: "COIN FOUNTAIN", sprite: "blob", pal: { c: "#5ab4ff", d: "#2464c4", y: "#3ef2ff" },
      lv: 24, hp: 62, status: "LIVE", types: ["EVM", "SOLIDITY", "TS"],
      desc: "A blazingly fast multi-chain dapp for making transactions with the lowest possible gas. Zero fees, verified contracts.",
      moves: [["MULTICHAIN", "EVM"], ["ZERO FEE", "EVM"], ["GAS SAVER", "SOLIDITY"], ["VERIFIED", "SOLIDITY"]],
      links: [["VISIT", "https://coinfountain.app"], ["CODE", "https://github.com/ozzyxbt/coin-fountain"]],
    },
    {
      name: "CHIPMON", sprite: "bot", pal: {},
      lv: 7, hp: 100, status: "LIVE", types: ["WEB", "DESIGN"],
      desc: "This very website. Hand-placed pixels, live-synthesized chiptune, zero frameworks.",
      moves: [["PIXEL PUSH", "DESIGN"], ["CHIPTUNE", "WEB"], ["GLITCH", "DESIGN"], ["SAVE FILE", "WEB"]],
      links: [],
    },
    {
      name: "EGG", sprite: "egg", pal: {},
      lv: 0, hp: 0, status: "EGG", types: ["META"],
      desc: "Something is moving inside... It's going to hatch soon.",
      moves: [], links: [],
    },
  ],

  // Blog posts. Add a file in /posts and list it here (newest number = newest post).
  posts: [
    {
      no: 2, slug: "building-a-save-file", title: "Building a website like a save file",
      date: "2026-12-07", types: ["DESIGN", "WEB"],
      excerpt: "Sprites drawn from strings, chiptune synthesized in the browser, and why I skipped every framework.",
    },
    {
      no: 1, slug: "hello-world", title: "Hello, World!",
      date: "2026-12-07", types: ["META"],
      excerpt: "First entry in the log. What this place is and what will end up here.",
    },
  ],

  links: [
    { label: "X / TWITTER", href: "https://x.com/ozzyxbt" },
    { label: "GITHUB", href: "https://github.com/ozzyxbt" },
    { label: "DUEL.PERP", href: "https://duelperp.com" },
  ],
};
