// Projects, strongest first. `poster` picks the SVG composition in src/components/posters.
// `repo` / `live`: set to null to hide the link.

export const projects = [
  {
    id: 'quanttrade',
    title: 'QuantTrade',
    poster: 'candles',
    tagline: 'Lose the money on paper first.',
    synopsis: [
      'A trading idea looks great until it meets fees, slippage and a bad month.',
      'I built a research and paper-trading platform: a bar-driven backtester with commission and slippage, paper orders with a state machine and a double-entry ledger, and historical, parametric and Monte Carlo Value-at-Risk.',
      'Every backtest is stored as a reproducible experiment, and the demo is live. It trades paper money only.',
    ],
    cast: [
      ['API', 'FastAPI, async SQLAlchemy'],
      ['Data', 'PostgreSQL'],
      ['Market data', 'Yahoo Finance'],
      ['Web', 'Next.js, TypeScript'],
    ],
    repo: 'https://github.com/Failureguy94/QuantTrade',
    live: 'https://quanttrade-ten.vercel.app',
    posterAlt:
      'Poster: candlesticks climbing across a mustard field, with an orange dashed equity curve over them and a bell curve whose left tail is shaded orange.',
  },
  {
    id: 'veribounty',
    title: 'Veri Bounty',
    poster: 'vault',
    tagline: 'Put money on the truth.',
    synopsis: [
      'Fact-checking bounties need a stake, a review step and a payout that cannot leak funds.',
      'I architected the dApp: an Anchor program that holds the bounty in a PDA vault, an Express and MongoDB backend with a Gemini pre-screen, and a React client with wallet adapters.',
      'It runs on Solana devnet with automated payouts.',
    ],
    cast: [
      ['Chain', 'Solana'],
      ['Escrow', 'Anchor, Rust'],
      ['Backend', 'Express, MongoDB'],
      ['Client', 'React, TypeScript'],
    ],
    repo: 'https://github.com/Failureguy94/VeriBounty',
    live: null,
    posterAlt:
      'Poster: an orange vault door on black, with a mustard magnifying glass showing a check mark.',
  },
  {
    id: 'stoic',
    title: 'STOIC',
    poster: 'cairn',
    tagline: 'A pause before the scroll.',
    synopsis: [
      'Students lose study hours to apps built to keep them scrolling.',
      'STOIC started as a first-year course project at IIIT Nagpur. I built an Android app with pauses before opening apps, daily limits, bedtime schedules and focus sessions, plus a browser extension, a desktop tray app and a website of guides.',
      'Everything stays on the phone: no account, no server.',
    ],
    cast: [
      ['Android', 'Expo, React Native, Kotlin'],
      ['Browser', 'Chrome extension'],
      ['Desktop', 'Electron'],
      ['Website', 'Next.js, MDX'],
    ],
    repo: 'https://github.com/Failureguy94/Stoic',
    live: 'https://stoic-psi-one.vercel.app',
    posterAlt:
      'Poster: a stack of balanced stones on an orange field beside a phone whose screen shows a pause sign and asks "still worth it?", under a crescent moon.',
  },
  {
    id: 'codekick',
    title: 'Codekick',
    poster: 'signpost',
    tagline: 'For the first-year who doesn’t know where to start.',
    synopsis: [
      'Incoming freshmen kept asking which tech domain to start with and which resources to trust.',
      'Codekick lays out each domain’s trade-offs and a roadmap, with an AI chatbot for the follow-up questions.',
      'I built it full stack.',
    ],
    cast: [
      ['App', 'Next.js, React'],
      ['Data', 'Supabase'],
      ['Chatbot', 'Gemini'],
    ],
    repo: 'https://github.com/Failureguy94/codekick',
    live: 'https://codepunch.vercel.app',
    posterAlt:
      'Poster: a crooked signpost with three arrows pointing in different directions, labelled Web, ML and Web3.',
  },
]
