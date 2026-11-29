# @fiftyone/intel-cli

Thin, zero-dependency JSON-first CLI for querying **51 Intel** institutional Digital Assets and Open & Sovereign AI data via `/agent/v1`.

## Install & Usage

```bash
npm install -g @fiftyone/intel-cli
# or run without installing globally:
npx @fiftyone/intel-cli --help
```

### Free Pre-Flight Discovery

```bash
fiftyone-intel catalog
fiftyone-intel pricing
```

### Paid Queries (Prepaid `51ag_` Key or Pro API `51mcp_` Key)

```bash
export FIFTYONE_API_KEY="51ag_..."
fiftyone-intel signal "JPMorgan Chase" --vertical digital_assets
fiftyone-intel trust "Fireblocks"
fiftyone-intel regulatory --jurisdiction EU --vertical open_sovereign_ai
fiftyone-intel movement "BNY" --days 90
fiftyone-intel dossier "Circle"
fiftyone-intel compare "Fireblocks" "Anchorage Digital"
fiftyone-intel balance
```

### Autonomous Ed25519 Registration Helper

```bash
fiftyone-intel keygen > agent-keys.json
# Sign a registration payload accepting current terms hash from /.well-known/pricing
fiftyone-intel register-payload --private-key priv.pem --public-key "<spki-base64>" --pack agent_20
```

Calling paid endpoints without `FIFTYONE_API_KEY` prints the structured `HTTP 402` challenge (decoded `PAYMENT-REQUIRED` x402 v2 envelope and `WWW-Authenticate: Payment` MPP header) so an agent runtime can sign and retry autonomously.
