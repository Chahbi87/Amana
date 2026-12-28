# Amana Chrome / Brave extension

This Manifest V3 extension uses the same local detection and masking engine as the Amana web app. It never sends prompt text to a server.

## 3-step Developer Mode install

1. Open `chrome://extensions` in Chrome, or `brave://extensions` in Brave, and turn on **Developer mode**.
2. Click **Load unpacked**.
3. Select this `extension/` folder.

Then open [chatgpt.com](https://chatgpt.com), [claude.ai](https://claude.ai), [grok.com](https://grok.com), or [x.com](https://x.com). When a prompt field contains a seed phrase, key, wallet, email, IBAN, or card number, Amana shows a compact shield bar with **Mask Prompt**.

Use the toolbar popup to enable or disable detector categories. Those toggles are stored locally in the browser.

## Rebuild from source

From the repository root:

```bash
npm install
npm run build:extension
```

`content.js` and `popup.js` are bundled from `extension/src/` plus `src/engine/`.
