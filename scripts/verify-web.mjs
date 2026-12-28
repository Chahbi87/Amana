import puppeteer from "puppeteer-core";
import { mkdir } from "node:fs/promises";

const BASE = process.env.AMANA_URL ?? "http://127.0.0.1:4173";
const ARTIFACTS = "/opt/cursor/artifacts";

function isLocal(url) {
  try {
    const parsed = new URL(url);
    return (
      parsed.hostname === "127.0.0.1" ||
      parsed.hostname === "localhost" ||
      parsed.protocol === "data:" ||
      parsed.protocol === "blob:"
    );
  } catch {
    return url.startsWith("data:") || url.startsWith("blob:");
  }
}

async function runViewport(browser, name, viewport, userAgent) {
  const page = await browser.newPage();
  const consoleErrors = [];
  const external = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });
  page.on("pageerror", (err) => consoleErrors.push(String(err)));
  page.on("request", (req) => {
    if (!isLocal(req.url())) external.push(req.url());
  });

  await page.setViewport(viewport);
  if (userAgent) await page.setUserAgent(userAgent);
  const context = browser.defaultBrowserContext();
  await context.overridePermissions(BASE, ["clipboard-read", "clipboard-write"]);

  await page.goto(BASE, { waitUntil: "networkidle0" });
  await page.waitForSelector("#sample-btn");

  const title = await page.title();
  if (!title.includes("Amana")) throw new Error(`${name}: unexpected title ${title}`);

  await page.click("#sample-btn");
  await page.waitForFunction(() => {
    const status = document.querySelector("#detect-status")?.textContent ?? "";
    return /finding/.test(status);
  });

  const pills = await page.$eval("#summary-pills", (el) => el.textContent ?? "");
  for (const needle of ["Seeds", "ETH", "Email", "IBAN"]) {
    if (!pills.includes(needle)) {
      throw new Error(`${name}: missing pill ${needle} in "${pills}"`);
    }
  }

  const preview = await page.$eval("#highlight-preview", (el) => el.innerHTML);
  if (!preview.includes("<mark")) {
    throw new Error(`${name}: highlighted preview missing marks`);
  }

  const masked = await page.$eval("#masked-output", (el) => el.textContent ?? "");
  for (const token of [
    "[AMANA:SEED_PHRASE_1]",
    "[AMANA:ETH_WALLET_1]",
    "[AMANA:EMAIL_1]",
    "[AMANA:IBAN_1]",
  ]) {
    if (!masked.includes(token)) {
      throw new Error(`${name}: masked output missing ${token}`);
    }
  }
  if (masked.includes("abandon abandon")) {
    throw new Error(`${name}: seed phrase still visible in masked output`);
  }

  await page.click("#copy-btn");
  await page.waitForFunction(() => document.querySelector("#copy-btn")?.textContent === "Copied");
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  if (!copied.includes("[AMANA:SEED_PHRASE_1]")) {
    throw new Error(`${name}: clipboard did not receive masked prompt`);
  }

  await page.click("#mode-reversible");
  await page.$eval("#restore-panel", (el) => {
    el.open = true;
  });
  const reversibleMasked = await page.$eval("#masked-output", (el) => el.textContent ?? "");
  await page.$eval(
    "#restore-input",
    (el, value) => {
      el.value = value;
      el.dispatchEvent(new Event("input", { bubbles: true }));
    },
    reversibleMasked,
  );
  await page.click("#restore-btn");
  const restored = await page.$eval("#restore-output", (el) => el.textContent ?? "");
  if (!restored.includes("abandon abandon abandon")) {
    throw new Error(`${name}: restore did not recover the seed phrase`);
  }

  await page.screenshot({
    path: `${ARTIFACTS}/amana_${name}_masked.png`,
    fullPage: true,
  });

  if (consoleErrors.length) {
    throw new Error(`${name}: console errors: ${consoleErrors.join(" | ")}`);
  }
  if (external.length) {
    throw new Error(`${name}: external requests: ${external.join(", ")}`);
  }

  await page.close();
  return { name, pills, copied: copied.slice(0, 80) };
}

await mkdir(ARTIFACTS, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: "new",
  args: [
    "--no-sandbox",
    "--disable-gpu",
    "--disable-dev-shm-usage",
    `--user-data-dir=/tmp/amana-verify-chrome`,
  ],
});

try {
  const desktop = await runViewport(browser, "desktop", {
    width: 1280,
    height: 900,
    deviceScaleFactor: 1,
  });
  const iphone = await runViewport(
    browser,
    "iphone",
    {
      width: 390,
      height: 844,
      deviceScaleFactor: 3,
      isMobile: true,
      hasTouch: true,
    },
    "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
  );
  console.log(JSON.stringify({ ok: true, desktop, iphone }, null, 2));
} finally {
  await browser.close();
}
