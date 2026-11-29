# 51 Intel — Agent Skill, Plugins, MCP Metadata & CLI

Official distribution repository for **51 Intel** (by Fiftyone Group LLC / 51 Insights): primary-source institutional intelligence across **Digital Assets** and **Open & Sovereign AI in Institutional Finance**.

## What Is Included

- **Agent Skill (`SKILL.md`):** Install across coding and research agents via:
  ```bash
  npx skills add marcbxyz/51-intel-skills
  ```
- **Remote MCP Server (Pro subscribers — OAuth 2.1 + CIMD + PKCE):**
  Connect Claude, ChatGPT, Cursor, or VS Code to `https://api.fiftyone.xyz/mcp`.
  - Server Card: [`https://api.fiftyone.xyz/.well-known/mcp/server-card.json`](https://api.fiftyone.xyz/.well-known/mcp/server-card.json)
  - Registry Metadata: [`server.json`](./server.json)
- **Autonomous Agent Gateway (`/agent/v1` — No monthly subscription required):**
  Pay per lookup (`$0.25–$5.00`) via **Stripe MPP** (card Shared Payment Tokens `>= $0.50`), **Coinbase x402 v2** (Base / Solana USDC), or **prepaid `51ag_` agent keys** (`POST https://api.fiftyone.xyz/agent/v1/register`, 20–35% cheaper).
  - Free Catalog: `https://api.fiftyone.xyz/agent/v1/catalog`
  - Machine Pricing & Limits: `https://api.fiftyone.xyz/.well-known/pricing`
  - OpenAPI 3.1 Spec: `https://api.fiftyone.xyz/.well-known/openapi.json`
- **Thin CLI (`cli/`):** `@fiftyone/intel-cli` (`fiftyone-intel`) JSON-first command-line wrapper supporting `catalog`, `pricing`, `signal`, `regulatory`, `ask`, `movement`, `trust`, `dossier`, `compare`, `balance`, `keygen`, and `register-payload`.
- **Brand Assets (`assets/`):** 512x512 light and dark PNG icons for MCP / directory submissions.

## Terms & Fair Use

Use of 51 Intel MCP and `/agent/v1` endpoints is governed by [https://fiftyone.xyz/terms#agent-api](https://fiftyone.xyz/terms#agent-api). Preserve `asOf` timestamps and primary `sourceUrl` citations; transient session caching is limited to 24 hours; bulk mirroring, systematic enumeration, ML model training, and external resale require a written Enterprise license ([https://fiftyone.xyz/pricing](https://fiftyone.xyz/pricing)).
