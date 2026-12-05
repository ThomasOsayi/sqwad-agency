// All site copy in one place. Numbers are TheHoopGang's real TikTok Shop results; the 7-step
// readouts are from the HoopGang program as published on the previous site.

export const CASE = {
  revenue: '$60K+',
  units: '1,547',
  daysTo10k: '22',
  videos22: '136',
};

export const PLANS = [
  {
    id: 'performance',
    name: 'Performance',
    price: '$500/mo + 10%',
    line: 'Low base, plus 10% of the TikTok Shop revenue we generate.',
    recommended: true,
    items: [
      ['Monthly base', '$500'],
      ['TikTok Shop revenue we generate', '10%'],
      ['Creator program build + management', 'Incl.'],
      ['Spark Ads on winning videos', 'Incl.'],
      ['Setup fee', '$0'],
    ],
  },
  {
    id: 'flat',
    name: 'Flat',
    price: '$1,000/mo',
    line: 'Zero commission. Keep 100% of revenue to fund higher creator payouts.',
    recommended: false,
    items: [
      ['Flat monthly', '$1,000'],
      ['Commission', '0%'],
      ['Revenue you keep', '100%'],
      ['Creator program build + management', 'Incl.'],
      ['Spark Ads on winning videos', 'Incl.'],
      ['Setup fee', '$0'],
    ],
  },
] as const;

export const STEPS = [
  {
    title: 'The Foundation',
    text: 'We start with diagnosis, not execution. Brand audit, product fit, commission modeling, and a clear go or no-go on whether TikTok Shop is right for you right now.',
    stats: [['Brand audit', 'Done'], ['Margin analysis', 'Done'], ['Channel fit', 'Approved']],
  },
  {
    title: 'Affiliate Program',
    text: 'We architect the offer before we recruit a single creator. Commission structure, sample policy, content guidelines and full TikTok Shop backend setup, profitable from day one.',
    stats: [['Commission tier', 'Up to 25%'], ['Sample policy', 'Live'], ['Shop backend', 'Configured']],
  },
  {
    title: 'Creator Recruitment',
    text: 'Filtered by skill and niche fit, not follower count. Outbound DMs to proven sellers in your category, plus inbound sample requests triaged daily.',
    stats: [['Outbound contacted', '412'], ['Inbound applied', '87'], ['Approved', '42']],
  },
  {
    title: 'Creator Management',
    text: 'Every creator relationship managed end to end: communication, tracking, incentives, retention. Top performers stay active; underperformers are pruned without burning bridges.',
    stats: [['Daily DMs handled', '120+'], ['Active creators', '42'], ['Top performer rev', '$8.4K']],
  },
  {
    title: 'Sample Delivery',
    text: 'We coordinate product seeding to qualified creators and handle the logistics, tracked from request to delivery to first video.',
    stats: [['Samples shipped', '94'], ['Delivery to video', '5.2 days'], ['Conversion to post', '87%']],
  },
  {
    title: 'Content Fulfillment',
    text: 'We track what converts, find the winning formats and steer the whole roster toward what actually sells, not just what looks good.',
    stats: [['Videos live', '136'], ['Top format', 'Try-on POV'], ['Avg. views/video', '42K']],
  },
  {
    title: 'Spark Ads',
    text: 'Once organic videos are making real sales, we put Spark Ads behind them on the creator’s own handle. No guessing, no wasted spend.',
    stats: [['Spark Ads live', '5'], ['Spend', '$2,400'], ['Attributed rev', '$11,800']],
  },
];

export const FIT_YES = [
  'You sell physical product with margin to support up to 25% creator commission plus our 10%',
  'You’re a DTC brand doing $20K+ a month and want TikTok Shop as a new channel',
  'You have product-market fit but little TikTok presence and no affiliate program running',
  'Your product is visual, demonstrable and made for creator content',
  'You can fulfill orders reliably and ship samples within 3 to 5 days',
];

export const FIT_NO = [
  'You sell services, digital products or anything that can’t ship as a sample',
  'Your margins can’t support 25%+ in combined commission and agency fees',
  'You haven’t validated product-market fit yet (we scale what works, we don’t fix what’s broken)',
  'You want full creative control and won’t trust creators to make content their way',
  'You need guaranteed results in a set timeframe (we move fast, but TikTok is TikTok)',
];

export const FAQS = [
  {
    q: 'How does pricing work?',
    a: 'Two options, both with no setup fee. Performance is $500 a month plus 10% of the TikTok Shop revenue we generate, billed at month end on TikTok Shop’s reported attributed sales. Flat is $1,000 a month with zero commission, so you keep 100% of revenue and can put more toward creator payouts. Both cover the full program build and management. We help you pick the model that fits your margins on the strategy call.',
  },
  {
    q: 'What’s the minimum commitment?',
    a: 'A 3-month initial term. That gives us enough runway to launch the program, recruit creators and get content converting before results get judged. After that it continues month to month; cancel with 30 days’ notice.',
  },
  {
    q: 'Do I own the creators we recruit?',
    a: 'Yes. Every creator we recruit joins your TikTok Shop affiliate program under your account. If we ever part ways, the relationships stay with you, and we hand over creator contacts, performance data and the full program structure.',
  },
  {
    q: 'What categories do you specialize in?',
    a: 'We’ve worked deepest in apparel, streetwear and lifestyle DTC. We’ll evaluate beauty, accessories, supplements and home goods case by case, and turn down categories where we don’t think we can win for you.',
  },
  {
    q: 'Who actually runs the program day to day?',
    a: 'Our lead operator built TheHoopGang’s TikTok Shop from scratch and personally produced the $60K+ in revenue cited on this site. He’s a creator first who understands the platform from the inside. You’re not handed off to a junior account manager.',
  },
  {
    q: 'What happens once my TikTok Shop is scaling?',
    a: 'Most brands eventually want more control: creator-level revenue attribution, a branded portal for creators to apply through, automated content tracking and Meta Ads on top of TikTok organic. When that happens, we graduate clients to the SQWAD creator platform. Same philosophy, more infrastructure, lower variable cost.',
  },
  {
    q: 'How fast can we start?',
    a: 'Discovery call this week, audit and offer build next week, first creators contacted within 14 days of signing. We’ve taken brands from kickoff call to first creator video in under 21 days.',
  },
];
