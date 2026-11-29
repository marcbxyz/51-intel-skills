#!/usr/bin/env node
// Thin, zero-dependency JSON-first CLI for 51 Intel's Autonomous Agent API (/agent/v1).
// Supports prepaid 51ag_ / 51mcp_ Bearer keys, transparent HTTP 402 x402/MPP challenge
// decoding, and local Ed25519 keygen + signed autonomous registration payload generation.
import { generateKeyPairSync, randomBytes, sign as cryptoSign } from 'node:crypto';
import { readFileSync } from 'node:fs';

const DEFAULT_BASE_URL = (process.env.FIFTYONE_API_URL || 'https://api.fiftyone.xyz').replace(/\/+$/, '');
const API_KEY = process.env.FIFTYONE_API_KEY || '';

function printHelp() {
  console.log(`51 Intel CLI (@fiftyone/intel-cli)

Usage:
  fiftyone-intel catalog
  fiftyone-intel pricing
  fiftyone-intel signal <entity> [--vertical digital_assets|open_sovereign_ai]
  fiftyone-intel regulatory [--jurisdiction EU] [--stablecoin USDC] [--topic custody] [--vertical ...]
  fiftyone-intel ask "<question>"
  fiftyone-intel movement <entity> [--days 90]
  fiftyone-intel trust <vendor> [--vertical digital_assets|open_sovereign_ai]
  fiftyone-intel dossier <entity> [--vertical digital_assets|open_sovereign_ai]
  fiftyone-intel compare <entityA> <entityB> [--vertical digital_assets|open_sovereign_ai]
  fiftyone-intel balance
  fiftyone-intel keygen
  fiftyone-intel register-payload --private-key <path> --public-key <base64-or-pem> [--pack agent_20] [--label "My Agent"]

Environment:
  FIFTYONE_API_URL   Base API origin (default: https://api.fiftyone.xyz)
  FIFTYONE_API_KEY   Optional Bearer key (51ag_... or 51mcp_...)
`);
}

function parseFlags(args) {
  const positionals = [];
  const flags = {};
  for (let i = 0; i < args.length; i += 1) {
    const a = args[i];
    if (a.startsWith('--')) {
      const eq = a.indexOf('=');
      if (eq !== -1) {
        flags[a.slice(2, eq)] = a.slice(eq + 1);
      } else if (i + 1 < args.length && !args[i + 1].startsWith('--')) {
        flags[a.slice(2)] = args[i + 1];
        i += 1;
      } else {
        flags[a.slice(2)] = 'true';
      }
    } else {
      positionals.push(a);
    }
  }
  return { positionals, flags };
}

function decodeX402Header(raw) {
  if (!raw) return null;
  try {
    return JSON.parse(Buffer.from(raw, 'base64').toString('utf8'));
  } catch {
    return null;
  }
}

async function callApi(method, path, body = null) {
  const headers = { Accept: 'application/json' };
  if (API_KEY) headers.Authorization = `Bearer ${API_KEY}`;
  if (body !== null) headers['Content-Type'] = 'application/json';
  const res = await fetch(`${DEFAULT_BASE_URL}${path}`, {
    method,
    headers,
    ...(body !== null ? { body: JSON.stringify(body) } : {}),
  });
  const text = await res.text();
  let json = null;
  try { json = text ? JSON.parse(text) : null; } catch { json = { raw: text }; }

  if (res.status === 402) {
    const out = {
      status: 402,
      ...(json || {}),
      decodedHeaders: {
        x402PaymentRequired: decodeX402Header(res.headers.get('payment-required')),
        mppWwwAuthenticate: res.headers.get('www-authenticate') || null,
      },
    };
    console.log(JSON.stringify(out, null, 2));
    process.exitCode = 2;
    return;
  }

  console.log(JSON.stringify(json, null, 2));
  if (!res.ok) process.exitCode = 1;
}

async function main() {
  const [cmd, ...rest] = process.argv.slice(2);
  if (!cmd || cmd === '--help' || cmd === '-h' || cmd === 'help') {
    printHelp();
    return;
  }
  const { positionals, flags } = parseFlags(rest);
  const vertical = flags.vertical || 'digital_assets';

  if (cmd === 'catalog') return callApi('GET', '/agent/v1/catalog');
  if (cmd === 'pricing') return callApi('GET', '/.well-known/pricing');
  if (cmd === 'balance') return callApi('GET', '/agent/v1/balance');

  if (cmd === 'signal') {
    const entity = positionals[0];
    if (!entity) throw new Error('Usage: fiftyone-intel signal <entity>');
    const qs = new URLSearchParams({ entity, vertical });
    return callApi('GET', `/agent/v1/entity-signal?${qs}`);
  }

  if (cmd === 'regulatory') {
    const qs = new URLSearchParams({ vertical });
    if (flags.jurisdiction) qs.set('jurisdiction', flags.jurisdiction);
    if (flags.stablecoin) qs.set('stablecoin', flags.stablecoin);
    if (flags.topic) qs.set('topic', flags.topic);
    return callApi('GET', `/agent/v1/regulatory-check?${qs}`);
  }

  if (cmd === 'ask') {
    const question = positionals.join(' ');
    if (!question) throw new Error('Usage: fiftyone-intel ask "<question>"');
    return callApi('POST', '/agent/v1/ask', { question });
  }

  if (cmd === 'movement') {
    const entity = positionals[0];
    if (!entity) throw new Error('Usage: fiftyone-intel movement <entity> [--days 90]');
    return callApi('POST', '/agent/v1/account-movement', { entity, days: Number(flags.days || 90) });
  }

  if (cmd === 'trust') {
    const vendor = positionals[0];
    if (!vendor) throw new Error('Usage: fiftyone-intel trust <vendor>');
    const qs = new URLSearchParams({ vendor, vertical });
    return callApi('GET', `/agent/v1/vendor-trust?${qs}`);
  }

  if (cmd === 'dossier') {
    const entity = positionals[0];
    if (!entity) throw new Error('Usage: fiftyone-intel dossier <entity>');
    return callApi('POST', '/agent/v1/dossier', { entity, vertical });
  }

  if (cmd === 'compare') {
    const [a, b] = positionals;
    if (!a || !b) throw new Error('Usage: fiftyone-intel compare <entityA> <entityB>');
    return callApi('POST', '/agent/v1/compare', { entities: [a, b], vertical });
  }

  if (cmd === 'keygen') {
    const { publicKey, privateKey } = generateKeyPairSync('ed25519');
    const pubSpkiBase64 = publicKey.export({ format: 'der', type: 'spki' }).toString('base64');
    const privPem = privateKey.export({ format: 'pem', type: 'pkcs8' });
    console.log(JSON.stringify({ publicKeyType: 'ed25519', publicKey: pubSpkiBase64, privateKeyPem: privPem }, null, 2));
    return;
  }

  if (cmd === 'register-payload') {
    const privPath = flags['private-key'];
    const pubKey = flags['public-key'];
    if (!privPath || !pubKey) throw new Error('Provide --private-key <pem-file> and --public-key <spki-base64-or-pem>');
    const pricingRes = await fetch(`${DEFAULT_BASE_URL}/.well-known/pricing`);
    if (!pricingRes.ok) throw new Error(`Failed to fetch terms from ${DEFAULT_BASE_URL}/.well-known/pricing`);
    const pricing = await pricingRes.json();
    const packId = flags.pack || 'agent_20';
    const label = flags.label || 'Autonomous Agent';
    const timestamp = new Date().toISOString();
    const nonce = randomBytes(16).toString('hex');
    const canonical = [
      '51-INTEL-AGENT-AUTH-V1',
      'action:register',
      `publicKey:${pubKey}`,
      `packId:${packId}`,
      `termsVersion:${pricing.terms.version}`,
      `termsSha256:${pricing.terms.sha256}`,
      `timestamp:${timestamp}`,
      `nonce:${nonce}`,
    ].join('\n');
    const privatePem = readFileSync(privPath, 'utf8');
    const signature = cryptoSign(null, Buffer.from(canonical, 'utf8'), privatePem).toString('base64');
    console.log(JSON.stringify({
      publicKeyType: 'ed25519',
      publicKey: pubKey,
      label,
      packId,
      termsVersion: pricing.terms.version,
      termsSha256: pricing.terms.sha256,
      timestamp,
      nonce,
      signature,
    }, null, 2));
    return;
  }

  throw new Error(`Unknown command: ${cmd}. Run "fiftyone-intel --help".`);
}

main().catch((err) => {
  console.error(JSON.stringify({ error: { message: err?.message || String(err) } }, null, 2));
  process.exit(1);
});
