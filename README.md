# 51 Intel — Agent Skill, Plugins, MCP Metadata & CLI

Official distribution repository for **51 Intel** (by Fiftyone Group LLC / 51 Insights): primary-source institutional intelligence and verification for **Digital Assets** (bank adoption, sworn ETP custody plumbing, audited 51 Trust Scores, regulatory licences & regimes, stablecoin reserves, funding, and research).

## Quick Install

### Claude Code Plugin
Install directly from this marketplace in one step:
```text
/plugin install fiftyone-intel --marketplace marcbxyz/51-intel-skills
```

### Agent Skill (`SKILL.md`)
Install across coding and research agents via:
```bash
npx skills add marcbxyz/51-intel-skills
```

### Remote MCP Server (Claude, ChatGPT, Cursor, VS Code)
Connect any MCP client supporting **Streamable HTTP + OAuth 2.1 (PKCE S256 / DCR / CIMD)** to:
- **Production MCP Endpoint:** `https://api.fiftyone.xyz/mcp`
- **Free Preview Endpoint (3 queries/24h, no auth):** `https://api.fiftyone.xyz/mcp/preview`
- **MCP Server Card:** [`https://api.fiftyone.xyz/.well-known/mcp/server-card.json`](https://api.fiftyone.xyz/.well-known/mcp/server-card.json)
- **Registry Metadata:** [`server.json`](./server.json)
- **Integrations Guide:** [`https://app.fiftyone.xyz/integrations`](https://app.fiftyone.xyz/integrations)

## What Is Included

- **Claude Code Plugin & Marketplace (`.claude-plugin/`):** Standard `plugin.json` and `marketplace.json` wiring the `fiftyone-intel` skill and Remote MCP server.
- **Cursor Plugin (`.cursor-plugin/plugin.json`):** Ready-to-load Cursor skill + MCP manifest.
- **Agent Skill (`SKILL.md` & `skills/fiftyone-intel/SKILL.md`):** Authoritative instructions, free preview endpoints, verification semantics, and citation rules.
- **Thin CLI (`cli/`):** `@fiftyone/intel-cli` (`fiftyone-intel`) JSON-first command-line wrapper.
- **Brand Assets (`assets/`):** 512x512 light and dark PNG icons for Anthropic, OpenAI, and MCP directory submissions.

## Pro & Enterprise BD / GTM Tools (MCP & REST)

When connected to `https://api.fiftyone.xyz/mcp` (or `/api/v1` when enabled), GTM and BD workflows in Claude, Swan AI, or your CRM can call:

- `search_licences` — global licensing registers (incl. Argentina CNV PSAV, Brazil BCB Payment Institutions, El Salvador CNAD PSAD & Malaysia SC DAX) with `region`, `effectiveAfter`, and `sort: "newest"`.
- `search_licence_changes` — pass `scope: "all"` to catch newly licensed untracked firms as buying signals across regions.
- `search_warm_intro_paths` (`GET /api/v1/relationships/warm-paths`) — 2-hop warm introduction paths without needing CRM admin access.
- `get_competitor_footprint` (`GET /api/v1/competitors/:id/footprint`) — unified competitor deployments, relationships, and whitespace targets (e.g. Fireblocks, Dfns).
- `get_institution_playbook` (`GET /api/v1/companies/:id/playbook`) — stored bank playbooks or verified structured facts plus active licences.
- `search_live_deployments` (`GET /api/v1/deployments`) — verified buyer-to-product institutional deployments.

## Scope & Safety

51 Intel is strictly an institutional research, verification, and market-intelligence connector. It does not custody assets, execute trades, move funds, transfer cryptocurrency, or provide investment advice.

## Terms, Privacy & Support

- **Terms of Service:** [https://fiftyone.xyz/terms#agent-api](https://fiftyone.xyz/terms#agent-api)
- **Privacy Policy:** [https://app.fiftyone.xyz/privacy](https://app.fiftyone.xyz/privacy)
- **Support:** `support@fiftyone.xyz`

Preserve `as_of` timestamps and primary `source_url` citations; transient session caching is limited to 24 hours; bulk mirroring, systematic enumeration, ML model training, and external resale require a written Enterprise license ([https://fiftyone.xyz/pricing](https://fiftyone.xyz/pricing)).
