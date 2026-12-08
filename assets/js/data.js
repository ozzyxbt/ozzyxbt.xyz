/* ============================================================
   ozzyxbt.xyz — SITE CONTENT
   Everything you'd want to edit lives in this one file.
   ============================================================ */
window.SITE = {
  profile: {
    handle: "ozzyxbt",
    name: "OZZY",
    kana: "オジー",
    role: "Web3 full-stack & on-chain data",
    base: "Istanbul",
    about:
      "Web3 full-stack and on-chain data engineer. I ship smart contracts, DeFi frontends " +
      "and verifiable indexing pipelines across EVM and Solana.",
    file: [
      ["Base", "Istanbul"],
      ["Since", "2021"],
      ["Status", "Open to roles"],
    ],
  },

  // Speech bubble on the home page (click / Enter to advance)
  intro: [
    "Yo. I'm Ozan, but online I go by Ozzy.",
    "Web3 full-stack, smart contract and on-chain data engineer, based in Istanbul.",
    "Right now I'm building DUEL.PERP: 1v1 perp trading duels on Hyperliquid.",
    "Everything else is in WORKS and the LOG. Scroll on.",
  ],

  // Lines when someone pokes the avatar
  pokes: ["Hands off the shades.", "gm.", "Shipping > talking.", "Verify, don't trust.", "..."],

  // Power chart. Grades: S A B C D E (edit freely)
  stats: [
    ["Contracts", "A"],
    ["On-chain data", "S"],
    ["Frontend", "A"],
    ["Infra", "B"],
    ["Trading sys", "A"],
    ["Ship speed", "A"],
  ],

  // Shown inside the profile panel. Keep it short.
  skills: [
    { title: "Software", items: ["Solidity", "Rust", "Python", "TypeScript", "React / Next.js", "SQL"] },
    { title: "Infra", items: ["Linux servers", "Docker", "PostgreSQL", "CI/CD", "On-chain indexing"] },
  ],

  // Projects. The first one with featured: true gets the big panel.
  works: [
    {
      name: "DUEL.PERP", status: "WIP", featured: true, tags: ["Hyperliquid", "HyperEVM", "Solidity", "Next.js"],
      desc: "A 1v1 perpetual trading duel arena on Hyperliquid. Matched traders compete on time-weighted return over fixed rounds, with stakes held in Foundry-tested DuelEscrow contracts and a Python settlement proof engine.",
      links: [["Visit", "https://duelperp.com"]],
    },
    {
      name: "LET'S TRADE", status: "DEVNET", tags: ["Solana", "Rust", "TypeScript"],
      desc: "Non-custodial atomic swaps for vaulted TCG collectibles on Solana. Trade graded slabs plus optional USDC for another card in one all-or-nothing transaction, with an SDK and drop-in widget any marketplace can embed.",
      links: [["Visit", "https://letstrade.lol"], ["Code", "https://github.com/ozzyxbt/lets-trade"]],
    },
    {
      name: "FLYBRAIN", status: "LIVE", tags: ["Python", "Verifiable"],
      desc: "A fly brain launched a coin. A simulated fly connectome picks between precommitted options, and every frame, spike and decision is hash-chained and re-verifiable with one command. It also plays beer pong.",
      links: [["Play", "https://flypong.xyz"], ["Code", "https://github.com/ozzyxbt/flybrain"]],
    },
    {
      name: "GRAIL ANALYTICS", status: "LIVE", tags: ["Base", "Uniswap V4", "DuckDB"],
      desc: "On-chain user analytics for Grail on Base, straight from public RPC logs across 26+ pools and vaults: realized and unrealized P&L, router attribution, sniper detection, auto-deployed every 20 minutes.",
      links: [["Dashboard", "https://ozzyxbt.github.io/grail-analytics/"], ["Code", "https://github.com/ozzyxbt/grail-analytics"]],
    },
  ],

  // Blog posts. Add a file in /posts and list it here (newest first).
  posts: [
    {
      no: 2, slug: "ink-over-pixels", title: "Ink over pixels",
      date: "2026-12-08", tags: ["Design", "Web"],
      excerpt: "Why this site went from neon pixel art to black-and-white manga panels, and how the panels are built.",
    },
    {
      no: 1, slug: "hello-world", title: "Hello, World!",
      date: "2026-12-07", tags: ["Meta"],
      excerpt: "First entry in the log. What this place is and what will end up here.",
    },
  ],

  links: [
    { label: "X", href: "https://x.com/ozzyxbt" },
    { label: "GitHub", href: "https://github.com/ozzyxbt" },
    { label: "LinkedIn", href: "https://linkedin.com/in/ozanxyz" },
    { label: "Email", href: "mailto:info@ozzyxbt.xyz" },
  ],
};
