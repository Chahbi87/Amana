# Amana (أَمَانَة)

**Amana** is a zero-cost, open-source, 100% local AI prompt privacy shield. It detects seed phrases, private keys, API keys, wallet addresses, and personal or financial data in a prompt, then masks those values **in the browser** before you paste the prompt into ChatGPT, Claude, Grok, or any other model.

Trust / Faithful Stewardship — Local-First AI Privacy Shield.

**Try it live:** [https://chahbi87.github.io/Amana/](https://chahbi87.github.io/Amana/)

Open Amana in the browser on desktop or phone. There is nothing to install. Detection and masking run **100% locally in the browser**.

## Privacy guarantee

- Detection and masking run entirely on the device.
- The web app makes **zero network requests** with prompt text.
- There is no analytics, telemetry, account, or remote API.
- Reversible masking keeps a mapping **in memory for the current session only**. Use **Clear Session Map** to drop it.

## Two products, one engine

| Deliverable | Where | How to use |
| --- | --- | --- |
| Mobile-first web app | [Live web app](https://chahbi87.github.io/Amana/) | Open in the browser — no install |
| Chrome / Brave extension | [`extension/`](extension/) | Load unpacked in Developer Mode |

Both products share the TypeScript engine in [`src/engine/`](src/engine/).

### What the engine detects

- **BIP-39 seed phrases** (12 or 24 English words from the official wordlist bundled in the repo; 12-word hits also require a valid checksum so ordinary prose is not flagged)
- **Private keys**: Ethereum 64-hex / `0x` + 64-hex keys, Bitcoin WIF
- **API keys**: `sk-…`, `sk-proj-…`, `sk-ant-…`, `ghp_…`, `AKIA…`, JWTs
- **Wallets**: Ethereum `0x` + 40 hex, Bitcoin `bc1…` / `1…` / `3…` with checksum checks, Solana addresses with length and Base58 heuristics
- **Personal & financial data**: emails, IBANs with format and mod-97 validation, credit cards with the Luhn algorithm

Masking modes:

- **Redact** — replaces secrets with placeholders such as `[AMANA:SEED_PHRASE_1]`, `[AMANA:ETH_WALLET_1]`, `[AMANA:EMAIL_1]`, `[AMANA:IBAN_1]`
- **Reversible local mask** — same placeholders, plus a session map so you can paste an AI reply into **Restore AI Reply** and recover the original values locally

## Use the web app

Open **[Amana live](https://chahbi87.github.io/Amana/)** in any modern browser on desktop or phone. Paste a prompt, confirm the detection pills, then **Copy Safe Prompt**. On iPhone Safari, tap **Try Sample Leaky Prompt** first if you want a walkthrough.

### Run locally

```bash
npm install
npm test
npm run dev
```

Then open `http://127.0.0.1:4173`. The same sample flow works locally.

Production build:

```bash
npm run build
npm run preview
```

## Install the extension

See [`extension/README.md`](extension/README.md) for the 3-step Developer Mode install.

## Tests

```bash
npm test
```

The suite covers real vs non-BIP-39 12-word sentences, Luhn-valid vs invalid card numbers, ETH/BTC/SOL addresses, IBANs, emails, API keys, masking, and restore.

## License

MIT
