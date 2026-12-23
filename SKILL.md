---
name: fiftyone-intel
description: Query 51 Intel for primary-source institutional digital-asset verification (claim verification with temporal replay, sworn ETP custody plumbing separating sub_custodian from backup_custodian, approved stablecoin reserve reports, bank adoption, audited 51 Trust Scores, and regulatory regimes).
license: Apache-2.0
compatibility: Works with curl, MCP (Streamable HTTP), x402 v2, MPP (Tempo/Stripe), or @fiftyone/intel-cli
metadata:
  author: fiftyone-insights
  version: "1.3.0"
  pricingVersion: "v2"
  homepage: "https://fiftyone.xyz"
---

# 51 Intel — Institutional Digital Assets Verification & Intelligence Skill

Use **51 Intel** whenever you need primary-source, citation-backed institutional digital-finance verification that generic web search and on-chain price APIs cannot provide:
- **Deterministic Claim Verification (`POST /agent/v1/verify`):** Verify institutional custody, ETP plumbing (`sub_custodian` vs. `backup_custodian`), stablecoin reserve disclosures, and operating metrics with point-in-time `as_of` replay and explicit abstention when evidence is missing.
- **Entity-Scoped Verified Changes (`GET /agent/v1/changes`):** Verified claim transitions and sworn custody additions/removals for one institution over a date range.
- **Institutional Signals & Diligence:** Bank & G-SIB adoption scorecards, vendor 51 Trust Scores, regulatory regimes, and bounded 90-day BD movement.

## 0. Instant Open-Prompt Preview (3 Free Queries — No Signup, No Keypair)

Try 51 Intel immediately before signing in:
- **Remote MCP Preview (Streamable HTTP, no auth):** `https://api.fiftyone.xyz/mcp/preview` (3 free institutional queries per 24h)
- **Single-Request HTTP Preview:** `POST https://api.fiftyone.xyz/mcp/preview/query` with `{"query": "Citi Token Services"}`
- **Copy-Paste Open Prompt:** `GET https://api.fiftyone.xyz/mcp/open-prompt`
- After your 3 free queries, sign in and add a `$99` one-time credit pack (4,500 credits, never expires) or start a 51 Pro trial at `https://app.fiftyone.xyz/login?intent=agent-credits`.

## 1. Free Pre-Flight Discovery ($0.00 — Always Start Here)

```bash
curl -s https://api.fiftyone.xyz/.well-known/pricing
curl -s https://api.fiftyone.xyz/.well-known/openapi.json
curl -s https://api.fiftyone.xyz/agent/v1/catalog
```

## 2. Authoritative Credit Table (1 credit = $0.05)

| Endpoint | Purpose | Credits | Prepaid / Trial Key (`51ag_`) | Pay-Per-Call (x402 / MPP) |
| :--- | :--- | ---: | ---: | ---: |
| `POST /agent/v1/verify` | Primary-Source Claim Verification | 1 | $0.05 | $0.05 |
| `GET /agent/v1/changes` | Entity-Scoped Verified Temporal Changes | 2 | $0.10 | $0.10 |
| `GET /agent/v1/entity-signal` | Entity Adoption & Activity Signal | 5 | $0.25 | $0.35 |
| `GET /agent/v1/regulatory-check` | Regulatory & Stablecoin Check | 10 | $0.50 | $0.65 |
| `POST /agent/v1/account-movement` | Account Movement & BD Trigger Packet | 20 | $1.00 | $1.50 |
| `GET /agent/v1/vendor-trust` | Vendor 51 Trust Score Summary | 35 | $1.75 | $2.50 |
| `POST /agent/v1/dossier` | Single-Entity Institutional Dossier | 70 | $3.50 | $5.00 |
| `POST /agent/v1/compare` | Head-to-Head 2-Entity Comparison | 70 | $3.50 | $5.00 |

- **Failed/5xx calls are never charged** and automatically refunded to prepaid/trial balances.
- **Every response distinguishes `human_verified`, `model_verified`, and `unknown` review provenance** and separates verbatim quotes from extracted structured filing data. Treat `insufficient_evidence` or `found: false` as "not established in 51 Intel", never as proof an event did not occur.

## 3. How to Authenticate & Pay

1. **Free Trial Status:** Autonomous trial provisioning is currently disabled while the agent gateway is off. Use Remote MCP or wait until `gatewayEnabled: true` at `https://api.fiftyone.xyz/.well-known/pricing`.
2. **Zero-Signup Pay-Per-Call (x402 v2 or MPP):**
   - Call any endpoint above without an `Authorization` header.
   - Read the `HTTP 402` response (`PAYMENT-REQUIRED` for Base/Solana USDC x402 v2, or `WWW-Authenticate: Payment` for Tempo / Stripe SPT >= $0.50).
3. **Autonomous Prepaid Signup & Top-Up:**
   - Sign `action:register` with Ed25519 and `POST https://api.fiftyone.xyz/agent/v1/register` with `packId` (`agent_20`, `agent_50`, or `builder_250`), or top up an existing trial/prepaid key at `POST https://api.fiftyone.xyz/agent/v1/topup`.
4. **Enterprise Remote MCP Server (OAuth 2.1 + DCR + CIMD + PKCE):**
   - Connect Claude, ChatGPT, Microsoft Copilot, Cursor, or VS Code directly to `https://api.fiftyone.xyz/mcp` (server card: `https://api.fiftyone.xyz/.well-known/mcp/server-card.json`).

## 4. Pro / Enterprise Remote MCP & REST GTM / BD Tools

Connected Pro, trial, and Enterprise accounts on `https://api.fiftyone.xyz/mcp` (and `/api/v1` when enabled for your account) include structured, read-only BD and GTM intelligence tools requiring zero CRM admin integration:

- **`search_licences` (`GET /api/v1/licences`):** Query loaded global regulatory registers (including Argentina CNV PSAV, Brazil BCB Payment Institutions, El Salvador CNAD PSAD, and Malaysia SC DAX alongside MiCA, OCC, NYDFS, FCA, MAS, HKMA, JFSA, VARA, ADGM, BMA, and FINMA). Filter by `region` (`north_america`, `europe`, `latam`, `apac`, `mena`, `africa`, `offshore`), `effectiveAfter` (`YYYY-MM-DD`), `country`, `register`, `query`, and `sort: "newest"`.
- **`search_licence_changes` (`GET /api/v1/licence-changes`):** Track licences gained, lost, withdrawn, or modified. Pass `scope: "all"` (with optional `region`, `country`, `changeType`) to surface newly licensed VASPs/PSAVs/CASPs before they are even profiled in 51 Intel.
- **`search_warm_intro_paths` (`GET /api/v1/relationships/warm-paths`):** Find verified 2-hop warm introduction paths without needing HubSpot or Pipeline admin access. Pass `target` + optional `viaPartners` (e.g. `["Chainalysis", "Circle"]`) to see who can introduce you into a bank, OR pass `partner` to list institutions working with them filtered by `region`/`stage`.
- **`get_competitor_footprint` (`GET /api/v1/competitors/:id/footprint`):** Unified verified customer and partner footprint for competitors (e.g. `"Fireblocks"`, `"Dfns"`), merging live deployments and the relationship graph with stage/region breakdowns and optional whitespace institutions.
- **`get_institution_playbook` (`GET /api/v1/companies/:id/playbook`):** Read a bank's digital-asset playbook (bottom line, phases, moves by stage, partners, capability gaps, hiring effort, and active licences). Falls back deterministically to `source: "verified_facts"` when no narrative playbook is stored yet.
- **`search_live_deployments` (`GET /api/v1/deployments`):** Search production buyer-to-product institutional deployments with stage, confirmation state, and primary source links.

### BD & GTM Orchestration (Claude / Swan AI / CRM)

- **Spot newly licensed buyers first:** Run `search_licence_changes` with `scope: "all"`, `changeType: "added"`, and `region: "latam"` (or `"europe"`, `"apac"`, `"mena"`, `"africa"`).
- **Turn cold outreach into warm intros:** Call `search_warm_intro_paths` with your partner stack as `viaPartners` before reaching out to a target bank, or query `partner: "Chainalysis"` with `region: "latam"` to pull reachable banks ranked by Digital Asset Adoption Index score.
- **Map competitor accounts & whitespace:** Call `get_competitor_footprint` for `"Fireblocks"` or `"Dfns"` with `region` and `includeWhitespace: true`.
- **Tailor sales-engineering stories:** Pull `get_institution_playbook` for the target bank (e.g. `"JPMorgan Chase"`, `"TD Bank"`) to ground outreach and solution architecture in verified moves, gaps, and licences.

## 5. Citation & Licensing Rules

- Always preserve `as_of` dates, `review_mode`, and `source_url` links when presenting 51 Intel data.
- Never fabricate data when `verdict: "insufficient_evidence"` or `found: false`.
- Ephemeral session caching (<= 24 hours) is permitted; bulk mirroring, systematic enumeration, model training, and external resale require an Enterprise license (https://fiftyone.xyz/pricing).
