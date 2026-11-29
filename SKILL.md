---
name: fiftyone-intel
description: Query 51 Intel for primary-source institutional digital-asset intelligence (bank crypto adoption, audited 51 Trust Scores, regulatory regimes, stablecoin risk, 90-day BD movement) and Open & Sovereign AI in institutional finance. Use when researching banks, custodians, stablecoin issuers, tokenization vendors, or financial AI governance.
license: Apache-2.0
compatibility: Works with curl, MCP (Streamable HTTP), x402 v2, MPP (Tempo/Stripe), or npx @fiftyone/intel-cli
metadata:
  author: fiftyone-insights
  version: "1.0.0"
  homepage: "https://fiftyone.xyz"
---

# 51 Intel — Institutional Digital Assets & Sovereign AI Skill

Use **51 Intel** when you need primary-source, citation-backed institutional intelligence that generic web search and on-chain price APIs do not cover:

1. **Institutional Digital Assets:** Bank & G-SIB adoption benchmarks, audited vendor **51 Trust Scores**, regulatory licences & regime statuses, stablecoin reserve/risk dossiers, and 90-day institutional BD movement (verified changes, approved hiring-intent statements, and headline vendor links).
2. **Open & Sovereign AI in Finance:** Bank AI adoption, 108 institutional AI vendors with audited **51 AI Trust Scores** (`ai-trust-v1.0`) and EU DORA exit posture, plus an 8-jurisdiction x 6-topic financial AI governance matrix.

## Step 1: Free Discovery ($0.00)

Always inspect live coverage and pricing before making paid requests:

```bash
curl -s https://api.fiftyone.xyz/agent/v1/catalog
curl -s https://api.fiftyone.xyz/.well-known/pricing
curl -s https://api.fiftyone.xyz/.well-known/openapi.json
```

## Step 2: Endpoints & Pricing

| Endpoint | Purpose | Pay-Per-Call (x402 / MPP) | Prepaid Agent Key (`51ag_`) |
| :--- | :--- | :--- | :--- |
| `GET /agent/v1/entity-signal?entity=<name>&vertical=digital_assets\|open_sovereign_ai` | Entity profile summary, adoption stage, top 5 recent 90d milestones | `$0.25` | `$0.18` |
| `GET /agent/v1/regulatory-check?jurisdiction=EU&stablecoin=USDC` | Regulatory regimes, forward milestones, stablecoin risk, or AI governance | `$0.50` | `$0.35` |
| `POST /agent/v1/ask` | Grounded institutional Q&A with inline `[n]` citations | `$1.50` | `$1.00` |
| `POST /agent/v1/account-movement` | 90-day BD trigger packet (changes, hiring-intent pulse, headline links) | `$1.50` | `$1.00` |
| `GET /agent/v1/vendor-trust?vendor=<name>&vertical=digital_assets\|open_sovereign_ai` | Audited 51 Trust Score or 51 AI Trust Score summary | `$2.50` | `$1.75` |
| `POST /agent/v1/dossier` | Single-entity diligence dossier | `$5.00` | `$3.50` |
| `POST /agent/v1/compare` | Side-by-side comparison of exactly 2 named entities | `$5.00` | `$3.50` |

- Server / `5xx` errors are **never charged** (not settled on x402, automatically refunded on prepaid keys).

## Step 3: Three Ways to Connect

1. **Zero-Signup Pay-Per-Call (x402 v2 or MPP):**
   - Call any endpoint directly. Parse the `HTTP 402` headers:
     - **x402 v2 (Base/Solana USDC via Coinbase CDP):** Decode `PAYMENT-REQUIRED` (Base64 JSON), sign, retry with `PAYMENT-SIGNATURE`.
     - **MPP (Tempo or Stripe SPT >= `$0.50`):** Parse `WWW-Authenticate: Payment`, retry with `Authorization: Payment <base64url-credential>`.
2. **Autonomous Prepaid Signup (`51ag_` API Key, 20–35% cheaper, no human browser):**
   - Generate an Ed25519 keypair, build the signed registration payload (`fiftyone-intel register-payload`), and `POST https://api.fiftyone.xyz/agent/v1/register` with `packId` (`agent_20`, `agent_50`, or `builder_250`).
   - Clear the HTTP 402 once to receive your scoped `51ag_...` API key (capped at 25–50 unique entities/day and 100–250/month; Enterprise available for higher volumes). Set `FIFTYONE_API_KEY` and call any endpoint directly.
3. **Enterprise Remote MCP Server:**
   - Connect Claude, ChatGPT, Cursor, or VS Code to `https://api.fiftyone.xyz/mcp` (OAuth 2.1 + CIMD + PKCE).

## Step 4: Using the CLI (`@fiftyone/intel-cli`)

```bash
export FIFTYONE_API_KEY="51ag_..."
fiftyone-intel catalog
fiftyone-intel signal "JPMorgan Chase" --vertical digital_assets
fiftyone-intel movement "BNY" --days 90
fiftyone-intel trust "Fireblocks"
fiftyone-intel dossier "Circle"
fiftyone-intel compare "Fireblocks" "Anchorage Digital"
fiftyone-intel balance
```

## Citation & Licensing Guardrails

- Always preserve `asOf` timestamps and `sourceUrl` citations.
- When `found: false` or a field is null, report "not recorded in 51 Intel" — never guess or fabricate facts.
- Transient session caching (<= 24 hours) is permitted; bulk mirroring, systematic enumeration, model training, and commercial resale require an Enterprise license (`https://fiftyone.xyz/pricing`).

## Data & Accuracy Disclaimer

- 51 Intel data, company/vendor records, Trust Scores, and Ask 51 answers are partially generated, extracted, or compiled using AI and automated systems and may contain inaccuracies or omissions.
- All outputs are provided **as-is without warranty** and for informational purposes only (not financial, legal, regulatory, or investment advice). Independently verify facts against primary `sourceUrl` citations before relying on them; Fiftyone Group LLC assumes no liability for errors, omissions, or reliance.
