// Problem / solution highlights for the home page. Two chapters of seven.
// "id" picks the animated sketch in components/Challenges.js.
// These are potential pain points, not claims about any specific provider.

export const challengeChapters = [
  {
    label: 'Chapter 01',
    line: 'Your Business. Your Vision.',
    accent: 'Your Control.',
    text: 'The operational and commercial challenges your technology should solve.',
    items: [
      { id: 'vendor', title: 'Vendor dependency', q: 'Does your technology partner control your business data?', a: 'Your data remains yours, with exportable business records.' },
      { id: 'supplier', title: 'Supplier restrictions', q: 'Are you limited to someone else’s supplier network?', a: 'Connect suppliers through your own contracts and credentials.' },
      { id: 'fragmented', title: 'Fragmented systems', q: 'Are separate portals slowing down your operations?', a: 'Connect admin, agent and customer channels through a shared core.' },
      { id: 'slow', title: 'Slow supplier response', q: 'Does one slow supplier interrupt the entire search?', a: 'Multi-source search with fallback to responding suppliers.' },
      { id: 'pricing', title: 'Uncontrolled pricing', q: 'Are manual markups putting margins at risk?', a: 'Configure pricing by route, carrier and agent tier.' },
      { id: 'postbooking', title: 'Post-booking complexity', q: 'Are refund and reissue requests getting lost?', a: 'Track servicing requests, penalties and their history.' },
      { id: 'blind', title: 'Financial blind spots', q: 'Can you trace every deposit, balance and booking?', a: 'Bring wallets, approvals and accounting records together.' },
    ],
  },
  {
    label: 'Chapter 02',
    line: 'Technology That Moves',
    accent: 'Your Business Forward.',
    text: 'A stronger foundation for commercial control, operational clarity and growth.',
    items: [
      { id: 'costs', title: 'Unpredictable costs', q: 'Will your platform costs rise with every ticket?', a: 'Flat platform pricing, without SkyTravex per-ticket fees.' },
      { id: 'brand', title: 'Limited brand control', q: 'Does your platform look like everyone else’s?', a: 'White-label experiences across your own brand and domain.' },
      { id: 'rigid', title: 'Rigid software', q: 'Is your business forced to adapt to a fixed system?', a: 'Choose modular deployment, custom workflows or API access.' },
      { id: 'devs', title: 'Developer dependency', q: 'Are routine technical tasks distracting your team?', a: 'Managed hosting, monitoring, maintenance and product updates.' },
      { id: 'control', title: 'Weak operational control', q: 'Can you see who changed pricing or moved funds?', a: 'Role-based permissions, approval workflows and audit records.' },
      { id: 'expand', title: 'Limited expansion', q: 'Will new business lines require another platform?', a: 'Enable additional travel modules as your business evolves.' },
      { id: 'reporting', title: 'Disconnected reporting', q: 'Are spreadsheets hiding your commercial performance?', a: 'Consolidate sales, agent and revenue reporting in one place.' },
    ],
  },
];
