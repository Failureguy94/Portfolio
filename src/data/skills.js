// Only list a skill if it was used in a project on the page.
// `usedIn` holds project titles, shown as small text under each name.

export const skillGroups = [
  {
    name: 'Languages',
    items: [
      { name: 'Python', usedIn: ['QuantTrade'] },
      { name: 'TypeScript', usedIn: ['QuantTrade', 'Veri Bounty', 'STOIC', 'Codekick'] },
      { name: 'JavaScript', usedIn: ['Veri Bounty', 'Codekick'] },
      { name: 'Rust', usedIn: ['Veri Bounty'] },
      { name: 'Kotlin', usedIn: ['STOIC'] },
    ],
  },
  {
    name: 'Web',
    items: [
      { name: 'React', usedIn: ['Veri Bounty', 'STOIC', 'Codekick'] },
      { name: 'Next.js', usedIn: ['QuantTrade', 'STOIC', 'Codekick'] },
      { name: 'React Native', usedIn: ['STOIC'] },
      { name: 'Express', usedIn: ['Veri Bounty'] },
      { name: 'FastAPI', usedIn: ['QuantTrade'] },
    ],
  },
  {
    name: 'Blockchain',
    items: [
      { name: 'Solana', usedIn: ['Veri Bounty'] },
      { name: 'Anchor', usedIn: ['Veri Bounty'] },
      { name: 'Wallet adapters', usedIn: ['Veri Bounty'] },
    ],
  },
  {
    name: 'Tools',
    items: [
      { name: 'PostgreSQL', usedIn: ['QuantTrade'] },
      { name: 'MongoDB', usedIn: ['Veri Bounty'] },
      { name: 'Supabase', usedIn: ['Codekick'] },
      { name: 'Electron', usedIn: ['STOIC'] },
      { name: 'Gemini API', usedIn: ['Veri Bounty', 'Codekick'] },
    ],
  },
]
