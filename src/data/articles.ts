import type { Article, Author, Category } from '@/types/article'

const authors: Record<string, Author> = {
  amelia: {
    name: 'Amelia Hartwood',
    avatar: 'https://i.pravatar.cc/100?img=47',
    bio: 'Senior tech correspondent covering AI, hardware and the future of work.',
  },
  ravi: {
    name: 'Ravi Subramanian',
    avatar: 'https://i.pravatar.cc/100?img=12',
    bio: 'Markets and macroeconomics reporter based in Singapore.',
  },
  noor: {
    name: 'Noor El-Amin',
    avatar: 'https://i.pravatar.cc/100?img=32',
    bio: 'Geopolitics, conflict and diplomacy across the MENA region.',
  },
  julia: {
    name: 'Julia Castellanos',
    avatar: 'https://i.pravatar.cc/100?img=23',
    bio: 'Climate science, energy transitions and the planet.',
  },
  marcus: {
    name: 'Marcus Bell',
    avatar: 'https://i.pravatar.cc/100?img=68',
    bio: 'Sports columnist. Football, basketball, and the people behind the game.',
  },
  hana: {
    name: 'Hana Kobayashi',
    avatar: 'https://i.pravatar.cc/100?img=49',
    bio: 'Cultural criticism, film, and the streaming wars.',
  },
  aiden: {
    name: 'Aiden Brooks',
    avatar: 'https://i.pravatar.cc/100?img=33',
    bio: 'Health, biotech, and the science of longevity.',
  },
  zara: {
    name: 'Zara Okonkwo',
    avatar: 'https://i.pravatar.cc/100?img=44',
    bio: 'Space, physics, and the bleeding edge of discovery.',
  },
}

const lorem = (n: number) =>
  Array.from(
    { length: n },
    () =>
      'Industry insiders say the move could reshape the competitive landscape for years to come, with knock-on effects across supply chains, valuations and policy. Analysts caution that the picture remains fluid and warn against drawing firm conclusions before the next quarterly disclosures. Still, the underlying trend appears clear: an acceleration of capital, talent and attention toward a narrower set of strategic bets.',
  ).join('\n\n')

const img = (seed: string) => `https://picsum.photos/seed/${seed}/1200/720`

let id = 0
const make = (
  data: Omit<Article, 'id' | 'slug' | 'url' | 'content' | 'readMinutes'> & {
    contentParagraphs?: number
  },
): Article => {
  id += 1
  const slug = data.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 80)
  const paragraphs = data.contentParagraphs ?? 6
  return {
    id: `a-${id}`,
    slug,
    url: `#/article/${slug}`,
    content: lorem(paragraphs),
    readMinutes: Math.max(2, Math.round(paragraphs * 1.4)),
    ...data,
  }
}

const daysAgo = (d: number, h = 0) => {
  const t = new Date()
  t.setDate(t.getDate() - d)
  t.setHours(t.getHours() - h)
  return t.toISOString()
}

const cat = (c: Category) => c

export const ARTICLES: Article[] = [
  make({
    title: 'AI agents enter the enterprise: a pragmatic guide for 2026',
    description:
      'After two years of pilots, autonomous agents are quietly handling real workflows. Here is what changed, what broke, and where the value actually shows up.',
    category: cat('technology'),
    source: 'The Wire Daily',
    author: authors.amelia,
    imageUrl: img('ai-agents'),
    publishedAt: daysAgo(0, 2),
    tags: ['AI', 'Enterprise', 'Automation'],
    featured: true,
    trending: true,
    contentParagraphs: 9,
  }),
  make({
    title: 'Markets reset as central banks signal a slower path on rate cuts',
    description:
      'Sticky services inflation and resilient labor data are forcing investors to rethink the easing cycle that fueled last year’s rally.',
    category: cat('business'),
    source: 'Capital Pulse',
    author: authors.ravi,
    imageUrl: img('markets-reset'),
    publishedAt: daysAgo(0, 5),
    tags: ['Markets', 'Federal Reserve', 'Inflation'],
    featured: true,
    trending: true,
  }),
  make({
    title: 'Diplomatic shuttle resumes as ceasefire talks enter a fragile new phase',
    description:
      'Negotiators arrived overnight, but the gap on monitoring and reconstruction remains the largest obstacle to a durable agreement.',
    category: cat('world'),
    source: 'Atlas Report',
    author: authors.noor,
    imageUrl: img('diplomacy'),
    publishedAt: daysAgo(0, 8),
    tags: ['Diplomacy', 'MENA', 'Conflict'],
    trending: true,
  }),
  make({
    title: 'A record-warm spring is rewriting Europe’s power grid playbook',
    description:
      'Solar surpluses, negative prices and an accelerating buildout of grid-scale storage are changing the economics of the continent.',
    category: cat('science'),
    source: 'Greenline',
    author: authors.julia,
    imageUrl: img('grid-europe'),
    publishedAt: daysAgo(1, 1),
    tags: ['Climate', 'Energy', 'Europe'],
  }),
  make({
    title: 'Inside the rookie season that quietly redefined a franchise',
    description:
      'Coaches called it luck. Teammates called it inevitable. The numbers say something stranger and more interesting.',
    category: cat('sports'),
    source: 'Final Whistle',
    author: authors.marcus,
    imageUrl: img('rookie-season'),
    publishedAt: daysAgo(1, 4),
    tags: ['NBA', 'Profile'],
  }),
  make({
    title: 'Streaming’s long winter and the slow return of the cinema event',
    description:
      'Studios are recalibrating after a turbulent few years, and the theatrical window is — quietly — getting longer again.',
    category: cat('entertainment'),
    source: 'Reel & Pixel',
    author: authors.hana,
    imageUrl: img('cinema-event'),
    publishedAt: daysAgo(1, 7),
    tags: ['Film', 'Streaming', 'Box Office'],
  }),
  make({
    title: 'GLP-1s expand again: what the new cardiovascular data really tells us',
    description:
      'A landmark trial puts to rest several debates about long-term safety while opening fresh questions about access and cost.',
    category: cat('health'),
    source: 'Vital Signs',
    author: authors.aiden,
    imageUrl: img('glp1'),
    publishedAt: daysAgo(2, 0),
    tags: ['Health', 'Biotech', 'Pharma'],
    trending: true,
  }),
  make({
    title: 'A tiny moon, a giant mystery: what the new flyby data could mean',
    description:
      'Surprising plumes and an unexpected magnetic signature have planetary scientists rethinking the inner accounting of our outer system.',
    category: cat('science'),
    source: 'Orbit Notes',
    author: authors.zara,
    imageUrl: img('moon-mystery'),
    publishedAt: daysAgo(2, 3),
    tags: ['Space', 'Astronomy'],
    featured: true,
  }),
  make({
    title: 'Chipmakers race to ship next-gen accelerators before the buying window closes',
    description:
      'Hyperscaler capex remains historic, but customer concentration and geopolitical risk are turning the supply story sideways.',
    category: cat('technology'),
    source: 'Silicon Brief',
    author: authors.amelia,
    imageUrl: img('chipmakers'),
    publishedAt: daysAgo(2, 6),
    tags: ['Semiconductors', 'AI', 'Supply Chain'],
  }),
  make({
    title: 'Why a small currency shock is roiling emerging-market debt — again',
    description:
      'Local-currency yields snapped wider this week as a familiar pattern of dollar strength meets a new wave of fiscal anxiety.',
    category: cat('business'),
    source: 'Capital Pulse',
    author: authors.ravi,
    imageUrl: img('em-debt'),
    publishedAt: daysAgo(3, 1),
    tags: ['Emerging Markets', 'FX', 'Bonds'],
  }),
  make({
    title: 'The factory that runs itself — almost',
    description:
      'A new generation of self-optimizing plants is delivering startling productivity gains. The catch: a thinner, more specialized workforce.',
    category: cat('technology'),
    source: 'The Wire Daily',
    author: authors.amelia,
    imageUrl: img('smart-factory'),
    publishedAt: daysAgo(3, 4),
    tags: ['Manufacturing', 'Automation', 'Labor'],
  }),
  make({
    title: 'Asia’s quiet decoupling: trade flows are mapping a new regional order',
    description:
      'Container data and customs filings show the contours of a supply chain that is rerouting faster than headlines suggest.',
    category: cat('world'),
    source: 'Atlas Report',
    author: authors.noor,
    imageUrl: img('asia-trade'),
    publishedAt: daysAgo(3, 9),
    tags: ['Trade', 'Asia', 'Geopolitics'],
  }),
  make({
    title: 'How a midsize city reinvented public transit in 18 months',
    description:
      'Bus rapid transit, real-time payments and a contested bike-lane network turned a sleepy network into a national case study.',
    category: cat('general'),
    source: 'Civic Lens',
    author: authors.julia,
    imageUrl: img('city-transit'),
    publishedAt: daysAgo(4, 2),
    tags: ['Cities', 'Transit', 'Policy'],
  }),
  make({
    title: 'Underdogs no more: the tactical shift powering this season’s surprise leaders',
    description:
      'A patient pressing scheme and a generational midfielder have turned a relegation pick into the best story of the year.',
    category: cat('sports'),
    source: 'Final Whistle',
    author: authors.marcus,
    imageUrl: img('underdogs'),
    publishedAt: daysAgo(4, 5),
    tags: ['Football', 'Tactics'],
  }),
  make({
    title: 'A24 doubles down on auteur cinema with a slate that feels almost retro',
    description:
      'Five films, four debut directors, one unifying bet: that audiences still want movies that feel like the work of a single mind.',
    category: cat('entertainment'),
    source: 'Reel & Pixel',
    author: authors.hana,
    imageUrl: img('auteur-cinema'),
    publishedAt: daysAgo(4, 8),
    tags: ['Film', 'Indie'],
  }),
  make({
    title: 'A blood test for early-stage Alzheimer’s edges closer to the clinic',
    description:
      'New cohort data narrows the false-positive rate enough to make screening conversations realistic for primary care.',
    category: cat('health'),
    source: 'Vital Signs',
    author: authors.aiden,
    imageUrl: img('alzheimers'),
    publishedAt: daysAgo(5, 0),
    tags: ['Health', 'Diagnostics', 'Aging'],
  }),
  make({
    title: 'Quantum error correction crosses a threshold that almost nobody saw coming',
    description:
      'A logical qubit lifetime that exceeds its physical components is the milestone the field has been chasing for a decade.',
    category: cat('science'),
    source: 'Orbit Notes',
    author: authors.zara,
    imageUrl: img('quantum-ec'),
    publishedAt: daysAgo(5, 3),
    tags: ['Quantum', 'Computing'],
    trending: true,
  }),
  make({
    title: 'Open-source models are quietly winning the long tail of enterprise AI',
    description:
      'Cost, control and private deployment are tipping a meaningful share of production workloads back toward open weights.',
    category: cat('technology'),
    source: 'Silicon Brief',
    author: authors.amelia,
    imageUrl: img('open-source-ai'),
    publishedAt: daysAgo(5, 6),
    tags: ['AI', 'Open Source'],
  }),
  make({
    title: 'Private credit’s risk picture is finally getting a stress test',
    description:
      'A wave of refinancings is exposing the parts of the asset class that grew fastest — and that sat untested.',
    category: cat('business'),
    source: 'Capital Pulse',
    author: authors.ravi,
    imageUrl: img('private-credit'),
    publishedAt: daysAgo(6, 0),
    tags: ['Credit', 'Funds'],
  }),
  make({
    title: 'A coastal megacity rewrites its flood plan for a hotter century',
    description:
      'Hard infrastructure, blue-green corridors and a politically tricky retreat plan are all on the table — and on the budget.',
    category: cat('world'),
    source: 'Atlas Report',
    author: authors.noor,
    imageUrl: img('flood-plan'),
    publishedAt: daysAgo(6, 4),
    tags: ['Climate', 'Cities'],
  }),
  make({
    title: 'The midfield maestro who refuses to be a brand',
    description:
      'A long, careful conversation with the player who is changing how a national team thinks about possession.',
    category: cat('sports'),
    source: 'Final Whistle',
    author: authors.marcus,
    imageUrl: img('midfield-maestro'),
    publishedAt: daysAgo(7, 0),
    tags: ['Football', 'Profile'],
  }),
  make({
    title: 'Television is having a great year — quietly, and almost entirely outside the US',
    description:
      'From Seoul to Madrid to Lagos, a new generation of showrunners is producing the most interesting work on the small screen.',
    category: cat('entertainment'),
    source: 'Reel & Pixel',
    author: authors.hana,
    imageUrl: img('global-tv'),
    publishedAt: daysAgo(7, 5),
    tags: ['TV', 'Global'],
  }),
  make({
    title: 'Wearables move from steps to symptoms — and into the regulatory crosshairs',
    description:
      'Continuous monitoring promises earlier intervention. It also blurs the line between consumer devices and medical ones.',
    category: cat('health'),
    source: 'Vital Signs',
    author: authors.aiden,
    imageUrl: img('wearables'),
    publishedAt: daysAgo(8, 1),
    tags: ['Health', 'Wearables', 'Regulation'],
  }),
  make({
    title: 'A new map of the Milky Way’s dark matter halo, drawn with stellar streams',
    description:
      'Disrupted star clusters are turning out to be the most precise dark-matter probe astronomers have ever had.',
    category: cat('science'),
    source: 'Orbit Notes',
    author: authors.zara,
    imageUrl: img('milky-way'),
    publishedAt: daysAgo(8, 3),
    tags: ['Astronomy', 'Physics'],
  }),
  make({
    title: 'Why product teams are rebuilding their analytics stacks again',
    description:
      'Warehouse-native tools, semantic layers and a backlash against dashboard sprawl are reshaping the modern data platform.',
    category: cat('technology'),
    source: 'The Wire Daily',
    author: authors.amelia,
    imageUrl: img('analytics-stack'),
    publishedAt: daysAgo(9, 2),
    tags: ['Data', 'Analytics'],
  }),
  make({
    title: 'Boutique banks punch above their weight in a quieter dealmaking year',
    description:
      'With megamergers on hold, advisory fees are tilting toward firms that move fast and avoid balance-sheet conflicts.',
    category: cat('business'),
    source: 'Capital Pulse',
    author: authors.ravi,
    imageUrl: img('boutique-banks'),
    publishedAt: daysAgo(9, 6),
    tags: ['M&A', 'Banking'],
  }),
  make({
    title: 'A quiet revolution in microgrids is rewiring rural electrification',
    description:
      'Pay-as-you-go solar plus low-cost storage is finally delivering on a 15-year-old promise — at a scale that matters.',
    category: cat('world'),
    source: 'Greenline',
    author: authors.julia,
    imageUrl: img('microgrids'),
    publishedAt: daysAgo(10, 0),
    tags: ['Energy', 'Africa', 'Climate'],
  }),
  make({
    title: 'The unglamorous tech that makes modern stadiums work',
    description:
      'Crowd flow, payments, lighting and security have quietly become the most interesting engineering problem in live sport.',
    category: cat('sports'),
    source: 'Final Whistle',
    author: authors.marcus,
    imageUrl: img('stadium-tech'),
    publishedAt: daysAgo(10, 4),
    tags: ['Sports', 'Technology'],
  }),
  make({
    title: 'Music’s middle class is having its best year in a decade',
    description:
      'Direct-to-fan tools, smarter touring and a healthier sync market are quietly rebuilding sustainable careers.',
    category: cat('entertainment'),
    source: 'Reel & Pixel',
    author: authors.hana,
    imageUrl: img('music-middle-class'),
    publishedAt: daysAgo(11, 1),
    tags: ['Music', 'Industry'],
  }),
  make({
    title: 'A simple sleep intervention beat a popular drug in head-to-head trial',
    description:
      'CBT-I extended into primary care delivered effects that surprised even the trial’s sceptical reviewers.',
    category: cat('health'),
    source: 'Vital Signs',
    author: authors.aiden,
    imageUrl: img('sleep-cbti'),
    publishedAt: daysAgo(11, 5),
    tags: ['Sleep', 'Mental Health'],
  }),
  make({
    title: 'Asteroid sample returns are turning into a continuous program',
    description:
      'Three missions, three different bodies and a research pipeline that no longer pauses between launches.',
    category: cat('science'),
    source: 'Orbit Notes',
    author: authors.zara,
    imageUrl: img('asteroid-sample'),
    publishedAt: daysAgo(12, 0),
    tags: ['Space', 'Missions'],
  }),
  make({
    title: 'The browser is the operating system again — and AI is forcing the issue',
    description:
      'A fresh wave of agentic browsing tools is turning the humble tab into the most contested surface in software.',
    category: cat('technology'),
    source: 'Silicon Brief',
    author: authors.amelia,
    imageUrl: img('browser-os'),
    publishedAt: daysAgo(12, 4),
    tags: ['Browsers', 'AI'],
  }),
  make({
    title: 'A turning point in renewable financing as risk premia compress',
    description:
      'Lower spreads on green bonds and tighter project IRRs hint at a market that has matured faster than skeptics expected.',
    category: cat('business'),
    source: 'Greenline',
    author: authors.julia,
    imageUrl: img('renewables-finance'),
    publishedAt: daysAgo(13, 0),
    tags: ['Finance', 'Climate', 'Bonds'],
  }),
  make({
    title: 'Inside a new doctrine for cyber-resilient infrastructure',
    description:
      'After three years of escalating attacks, operators are formalizing playbooks that look more like emergency medicine than IT.',
    category: cat('world'),
    source: 'Atlas Report',
    author: authors.noor,
    imageUrl: img('cyber-doctrine'),
    publishedAt: daysAgo(13, 6),
    tags: ['Cybersecurity', 'Infrastructure'],
  }),
  make({
    title: 'How a small federation built the most efficient youth pipeline in Europe',
    description:
      'A flat coaching hierarchy, ruthless data discipline, and an unfashionable belief in patience.',
    category: cat('sports'),
    source: 'Final Whistle',
    author: authors.marcus,
    imageUrl: img('youth-pipeline'),
    publishedAt: daysAgo(14, 0),
    tags: ['Football', 'Development'],
  }),
  make({
    title: 'Late-night TV reinvents itself for the short-form era',
    description:
      'A format built for appointment viewing is finally finding a comfortable life inside vertical video.',
    category: cat('entertainment'),
    source: 'Reel & Pixel',
    author: authors.hana,
    imageUrl: img('late-night'),
    publishedAt: daysAgo(14, 5),
    tags: ['TV', 'Short Form'],
  }),
  make({
    title: 'Air pollution’s links to dementia are getting harder to dismiss',
    description:
      'Several large longitudinal cohorts now point in the same direction. The policy implications are uncomfortable.',
    category: cat('health'),
    source: 'Vital Signs',
    author: authors.aiden,
    imageUrl: img('air-pollution'),
    publishedAt: daysAgo(15, 0),
    tags: ['Health', 'Environment'],
  }),
  make({
    title: 'A pragmatic guide to building reliable agentic workflows',
    description:
      'Lessons from a year of shipping agents in production: where evals matter, where tools matter, and where humans still matter most.',
    category: cat('technology'),
    source: 'The Wire Daily',
    author: authors.amelia,
    imageUrl: img('agentic-workflows'),
    publishedAt: daysAgo(15, 3),
    tags: ['AI', 'Agents', 'Engineering'],
    contentParagraphs: 10,
  }),
  make({
    title: 'A small country quietly becomes a hub for biotech manufacturing',
    description:
      'Targeted incentives, a pragmatic regulator and a deep talent pool turned a niche bet into a strategic industry.',
    category: cat('business'),
    source: 'Capital Pulse',
    author: authors.ravi,
    imageUrl: img('biotech-hub'),
    publishedAt: daysAgo(16, 0),
    tags: ['Biotech', 'Manufacturing'],
  }),
  make({
    title: 'The new geopolitics of critical minerals',
    description:
      'Lithium, cobalt and rare earths are reshaping alliances in ways that look a lot like the energy politics of an earlier era.',
    category: cat('world'),
    source: 'Atlas Report',
    author: authors.noor,
    imageUrl: img('critical-minerals'),
    publishedAt: daysAgo(16, 5),
    tags: ['Geopolitics', 'Mining'],
  }),
  make({
    title: 'The forgotten middle of e-sports is turning into a billion-dollar tier',
    description:
      'Below the marquee leagues, a healthy ecosystem of regional circuits is producing surprisingly resilient economics.',
    category: cat('sports'),
    source: 'Final Whistle',
    author: authors.marcus,
    imageUrl: img('esports-middle'),
    publishedAt: daysAgo(17, 0),
    tags: ['Esports', 'Business'],
  }),
  make({
    title: 'Cinematographers explain how they shot the year’s most striking scenes',
    description:
      'Three directors of photography on lenses, lighting and the shots that almost did not make it.',
    category: cat('entertainment'),
    source: 'Reel & Pixel',
    author: authors.hana,
    imageUrl: img('cinematography'),
    publishedAt: daysAgo(17, 4),
    tags: ['Film', 'Craft'],
  }),
  make({
    title: 'How a tiny RNA edit may transform one of the world’s most common diseases',
    description:
      'A new generation of programmable RNA therapies is beginning to deliver durable effects where small molecules failed.',
    category: cat('health'),
    source: 'Vital Signs',
    author: authors.aiden,
    imageUrl: img('rna-edit'),
    publishedAt: daysAgo(18, 0),
    tags: ['Biotech', 'RNA'],
  }),
  make({
    title: 'A new generation of telescopes is rewriting the cosmic timeline',
    description:
      'Galaxies older, brighter and stranger than expected continue to appear, forcing models to bend in real time.',
    category: cat('science'),
    source: 'Orbit Notes',
    author: authors.zara,
    imageUrl: img('telescopes'),
    publishedAt: daysAgo(18, 5),
    tags: ['Astronomy', 'Cosmology'],
  }),
  make({
    title: 'The slow, structural rebirth of public-interest journalism',
    description:
      'Foundations, member models and a re-emerging local layer are quietly building something more durable than the last cycle.',
    category: cat('general'),
    source: 'Civic Lens',
    author: authors.julia,
    imageUrl: img('public-journalism'),
    publishedAt: daysAgo(20, 0),
    tags: ['Media', 'Cities'],
  }),
]
