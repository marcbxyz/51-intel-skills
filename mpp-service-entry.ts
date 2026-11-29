// Ready-to-submit ServiceDef entry for github.com/tempoxyz/mpp (schemas/services.ts).
// Matches ServiceDef / STRIPE_PAYMENT schema in tempoxyz/mpp 1:1.
// Once AGENT_GATEWAY_ENABLED=true and Stripe MPP are live on api.fiftyone.xyz,
// paste this entry into schemas/services.ts, run `pnpm generate:discovery && pnpm check:types && pnpm build`,
// and open the PR using .github/PULL_REQUEST_TEMPLATE/service.md.
export const fiftyOneIntelMppServiceEntry = {
  id: 'fiftyone-intel',
  name: '51 Intel',
  url: 'https://fiftyone.xyz',
  serviceUrl: 'https://api.fiftyone.xyz',
  description:
    'Primary-source institutional intelligence for digital assets (bank crypto adoption, audited 51 Trust Scores, regulatory regimes, stablecoin risk, 90-day BD movement) and Open & Sovereign AI in institutional finance.',
  icon: 'https://raw.githubusercontent.com/marcbxyz/51-intel-skills/main/assets/51-intel-icon-dark.png',
  categories: ['data', 'search', 'ai'],
  integration: 'first-party',
  tags: [
    'institutional-crypto',
    'banks',
    'stablecoins',
    'tokenization',
    'trust-score',
    'sovereign-ai',
    'regulation',
  ],
  status: 'active',
  docs: {
    homepage: 'https://fiftyone.xyz',
    llmsTxt: 'https://fiftyone.xyz/llms.txt',
    apiReference: 'https://api.fiftyone.xyz/.well-known/openapi.json',
  },
  provider: {
    name: 'Fiftyone Group LLC (51 Insights)',
    url: 'https://fiftyone.xyz',
  },
  realm: 'api.fiftyone.xyz',
  intent: 'charge',
  // STRIPE_PAYMENT = { method: "stripe", currency: "usd", decimals: 2 } (amounts in USD cents; Stripe SPT min $0.50).
  payments: [
    {
      method: 'stripe',
      currency: 'usd',
      decimals: 2,
    },
  ],
  endpoints: [
    {
      route: 'GET /agent/v1/catalog',
      desc: 'Free discovery catalog: tracked company counts and output schema previews',
      healthCheck: { path: '/agent/v1/catalog' },
    },
    {
      route: 'GET /agent/v1/regulatory-check',
      desc: 'Regulatory regime, stablecoin risk, or 8x6 financial AI governance check ($0.50)',
      amount: '50',
      unitType: 'request',
      healthCheck: { path: '/agent/v1/regulatory-check?jurisdiction=EU' },
      docs: 'https://api.fiftyone.xyz/SKILL.md',
    },
    {
      route: 'POST /agent/v1/ask',
      desc: 'Grounded institutional Q&A with primary-source citations ($1.50)',
      amount: '150',
      unitType: 'request',
      healthCheck: {
        path: '/agent/v1/ask',
        body: { question: 'Which EU banks launched MiCA digital-asset custody services in 2026?' },
      },
      docs: 'https://api.fiftyone.xyz/SKILL.md',
    },
    {
      route: 'POST /agent/v1/account-movement',
      desc: '90-day institutional BD trigger packet with approved hiring-intent pulse ($1.50)',
      amount: '150',
      unitType: 'request',
      healthCheck: {
        path: '/agent/v1/account-movement',
        body: { entity: 'BNY', days: 90 },
      },
      docs: 'https://api.fiftyone.xyz/SKILL.md',
    },
    {
      route: 'GET /agent/v1/vendor-trust',
      desc: 'Audited 51 Trust Score or 51 AI Trust Score summary for one named vendor ($2.50)',
      amount: '250',
      unitType: 'request',
      healthCheck: { path: '/agent/v1/vendor-trust?vendor=Fireblocks&vertical=digital_assets' },
      docs: 'https://api.fiftyone.xyz/SKILL.md',
    },
    {
      route: 'POST /agent/v1/dossier',
      desc: 'Comprehensive single-entity institutional diligence dossier ($5.00)',
      amount: '500',
      unitType: 'request',
      healthCheck: {
        path: '/agent/v1/dossier',
        body: { entity: 'Circle', vertical: 'digital_assets' },
      },
      docs: 'https://api.fiftyone.xyz/SKILL.md',
    },
    {
      route: 'POST /agent/v1/compare',
      desc: 'Structured side-by-side comparison of two named institutional entities ($5.00)',
      amount: '500',
      unitType: 'request',
      healthCheck: {
        path: '/agent/v1/compare',
        body: { entities: ['Fireblocks', 'Anchorage Digital'], vertical: 'digital_assets' },
      },
      docs: 'https://api.fiftyone.xyz/SKILL.md',
    },
  ],
} as const;
