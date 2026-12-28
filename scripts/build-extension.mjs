import { build } from "esbuild";
import { mkdir } from "node:fs/promises";

await mkdir(new URL("../extension/icons", import.meta.url), { recursive: true });

const common = {
  bundle: true,
  format: "iife",
  target: ["chrome110"],
  platform: "browser",
  legalComments: "none",
  logLevel: "info",
};

await build({
  ...common,
  entryPoints: ["extension/src/content.ts"],
  outfile: "extension/content.js",
});

await build({
  ...common,
  entryPoints: ["extension/src/popup.ts"],
  outfile: "extension/popup.js",
});
