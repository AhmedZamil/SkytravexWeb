// SkyTravex plans and prices. All amounts are in BDT. Edit prices here and
// they update the home page and the pricing page together.

export const plans = [
  {
    id: 'launch',
    name: 'SkyTravex Launch',
    tag: 'Ready OTA',
    best: 'For agencies that want a branded OTA live fast.',
    setup: '৳2,50,000',
    setupNote: 'one-time setup',
    monthly: '৳9,900',
    monthlyNote: 'per month platform fee',
    highlights: ['Your logo, colours and fonts', 'Domain, deployment and mail server', 'Admin, B2B and B2C portals'],
    features: [
      'Admin back office, B2B agent portal and B2C site',
      'Your logo, theme colours, fonts and favicon',
      'Branded e-tickets, invoices and emails',
      'Domain connection, deployment, SSL and business mail server',
      'Wallet with deposit approval, markup rules and ticketing queue',
      'Refund, void and reissue tracking',
      '1 supplier connection from the ready list',
      'Training and go-live support',
      '2 support hours a month',
    ],
    cta: 'Start with Launch',
  },
  {
    id: 'connect',
    name: 'SkyTravex Connect',
    tag: 'Customized OTA',
    best: 'For agencies with their own supplier contracts.',
    setup: '৳4,00,000',
    setupNote: 'one-time setup',
    monthly: '৳14,900',
    monthlyNote: 'per month platform fee',
    featured: true,
    highlights: ['Everything in Launch', 'Your own purchased API integrated', 'Agent credit and sub-agents'],
    features: [
      'Everything in SkyTravex Launch',
      'Integration of your own purchased API: one GDS or NDC connection, or two aggregator connections',
      'One round of layout and branding customization',
      'Up to 2 supplier connections from the ready list',
      'Agent credit limits and sub-agent management',
      'Sales and ledger reports',
      '5 support hours a month',
    ],
    cta: 'Choose Connect',
  },
  {
    id: 'command',
    name: 'SkyTravex Command',
    tag: 'Full customization',
    best: 'For consolidators and large OTAs that need it built their way.',
    setup: 'From ৳12,00,000',
    setupNote: 'in 5 milestones, typically ৳12–20 lac',
    monthly: '৳24,900',
    monthlyNote: 'per month, after 3 free months',
    highlights: ['Everything in Connect and Launch', 'A 5-milestone road map, paid per milestone', '3 months free, then 12 months maintenance'],
    features: [
      'Everything in SkyTravex Connect and Launch',
      'A road map of 5 milestones agreed by your team and ours',
      'Layout, filters, search results or panel redesign, workflow changes, back office and admin changes',
      'Pay milestone by milestone',
      '3 months of free maintenance after go-live',
      '12 months of maintenance after that, under an NDA',
      '3 or more supplier connections',
      'Corporate approvals and user roles, full reports with export',
      '10 priority support hours a month',
    ],
    cta: 'Plan your road map',
  },
];

export const planRows = [
  ['Portals', 'Admin, B2B and B2C', 'Admin, B2B and B2C', 'Admin, B2B and B2C, modified'],
  ['Branding', 'Logo, colours, fonts', 'Plus one layout round', 'Full redesign by milestone'],
  ['Domain, deployment and mail', 'Included', 'Included', 'Included'],
  ['Ready supplier connections', '1', 'Up to 2', '3 or more'],
  ['Your own API integration', 'Not included', '1 GDS or NDC, or 2 aggregators', 'Per road map'],
  ['Customization', 'Theme only', 'Light', '5-milestone road map'],
  ['Agent credit and sub-agents', 'Wallet', 'Wallet and credit', 'Wallet, credit and approvals'],
  ['Reports', 'Own bookings', 'Sales and ledger', 'All reports with export'],
  ['Support each month', '2 hours', '5 hours', '10 hours, priority'],
  ['Maintenance', 'In the monthly fee', 'In the monthly fee', '3 months free, then 12 months under NDA'],
];

export const roadmapSteps = [
  { name: 'Layout and brand system', text: 'A distinct look for your portals, built on your brand.' },
  { name: 'Search, filters and results', text: 'The search experience shaped around how your customers choose.' },
  { name: 'Panel redesign', text: 'Agent and customer panels reorganised for your way of working.' },
  { name: 'Workflow changes', text: 'Approvals, queues and steps adjusted to match your process.' },
  { name: 'Back office and admin', text: 'Admin portal changes for finance, pricing and control.' },
];

export const apiOptions = [
  {
    id: 'access',
    name: 'API Access',
    text: 'Use the SkyTravex API on any website or app, even without our OTA development.',
    price: '৳75,000',
    unit: 'setup',
    extra: 'Then ৳8,500 a month with 20,000 searches included. Extra searches ৳85 per 1,000. Issue 30 tickets a month and the monthly fee drops to ৳4,500.',
  },
  {
    id: 'supplier',
    name: 'Supplier Pack',
    text: 'We integrate a supplier from our list, such as PKFare, Misti, Hajjee or Sabre.',
    price: '৳1,00,000',
    unit: 'per aggregator',
    extra: '৳2,50,000 per GDS. The supplier’s own API price is added at actual cost.',
  },
  {
    id: 'twin',
    name: 'Twin Pack',
    text: 'Two APIs from our list with integration, as one package.',
    price: '৳1,80,000',
    unit: 'two aggregators',
    extra: '৳3,50,000 with one GDS. The suppliers’ own API prices are added at actual cost.',
  },
  {
    id: 'own',
    name: 'Your Own API',
    text: 'You buy the API. We integrate and test it.',
    price: '৳50,000',
    unit: 'per aggregator or low-cost carrier API',
    extra: '৳1,50,000 per GDS or NDC connection.',
  },
];

export const apiFeatures = [
  'Search and price',
  'Hold, pay, issue and cancel',
  'Sandbox account',
  'API keys with fair-use limits',
  'Webhooks for ticket status',
  'Documentation and dashboard',
];

export const planNotes = [
  'All prices are in Bangladeshi taka. Tax treatment is stated on your written quotation.',
  'There is no per-ticket fee and no share of your revenue.',
  'Your domain is registered in your name. The registration and renewal cost is paid at cost.',
  'Supplier, SMS and payment-gateway fees are separate. A payment gateway integration is ৳25,000 each.',
  'Hosting, updates and monitoring are part of the monthly platform fee.',
];
