import "./styles.css";
import {
  CATEGORIES,
  CATEGORY_META,
  DEFAULT_TOGGLES,
  SAMPLE_LEAKY_PROMPT,
  SessionMap,
  countByCategory,
  detect,
  maskFindings,
  restoreText,
  type DetectorToggles,
  type Finding,
  type MaskMode,
} from "./engine";

const promptInput = document.querySelector<HTMLTextAreaElement>("#prompt-input")!;
const sampleBtn = document.querySelector<HTMLButtonElement>("#sample-btn")!;
const summaryPills = document.querySelector<HTMLDivElement>("#summary-pills")!;
const detectStatus = document.querySelector<HTMLParagraphElement>("#detect-status")!;
const toggleGrid = document.querySelector<HTMLDivElement>("#toggle-grid")!;
const highlightPreview = document.querySelector<HTMLDivElement>("#highlight-preview")!;
const maskedOutput = document.querySelector<HTMLPreElement>("#masked-output")!;
const copyBtn = document.querySelector<HTMLButtonElement>("#copy-btn")!;
const restoreInput = document.querySelector<HTMLTextAreaElement>("#restore-input")!;
const restoreBtn = document.querySelector<HTMLButtonElement>("#restore-btn")!;
const restoreOutput = document.querySelector<HTMLPreElement>("#restore-output")!;
const copyRestoredBtn = document.querySelector<HTMLButtonElement>("#copy-restored-btn")!;
const clearMapBtn = document.querySelector<HTMLButtonElement>("#clear-map-btn")!;
const mapStatus = document.querySelector<HTMLParagraphElement>("#map-status")!;
const modeRedact = document.querySelector<HTMLButtonElement>("#mode-redact")!;
const modeReversible = document.querySelector<HTMLButtonElement>("#mode-reversible")!;

const toggles: DetectorToggles = { ...DEFAULT_TOGGLES };
const session = new SessionMap();
let mode: MaskMode = "redact";
let lastMasked = "";
let lastRestored = "";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function renderToggles(): void {
  toggleGrid.innerHTML = CATEGORIES.map((id) => {
    const meta = CATEGORY_META[id];
    return `<label class="toggle"><span>${meta.label}</span><input type="checkbox" data-category="${id}" ${
      toggles[id] ? "checked" : ""
    } /></label>`;
  }).join("");
}

function renderPills(findings: Finding[]): void {
  const counts = countByCategory(findings);
  const entries = CATEGORIES.filter((id) => (counts[id] ?? 0) > 0);
  if (entries.length === 0) {
    summaryPills.innerHTML = `<span class="muted">Nothing sensitive found in this prompt.</span>`;
    detectStatus.textContent = "No secrets detected";
    return;
  }
  const total = findings.length;
  detectStatus.textContent = `${total} finding${total === 1 ? "" : "s"}`;
  summaryPills.innerHTML = entries
    .map((id) => {
      const meta = CATEGORY_META[id];
      return `<span class="pill"><strong>${counts[id]}</strong> ${meta.short}</span>`;
    })
    .join("");
}

function renderHighlight(text: string, findings: Finding[]): void {
  if (!text) {
    highlightPreview.textContent =
      "Detected secrets will be marked here as you type.";
    return;
  }
  if (findings.length === 0) {
    highlightPreview.textContent = text;
    return;
  }
  let html = "";
  let cursor = 0;
  for (const finding of findings) {
    html += escapeHtml(text.slice(cursor, finding.start));
    html += `<mark title="${escapeHtml(CATEGORY_META[finding.category].label)}">${escapeHtml(
      finding.value,
    )}</mark>`;
    cursor = finding.end;
  }
  html += escapeHtml(text.slice(cursor));
  highlightPreview.innerHTML = html;
}

function updateMapStatus(): void {
  mapStatus.textContent =
    session.size === 0
      ? "Session map is empty."
      : `Session map holds ${session.size} local placeholder${
          session.size === 1 ? "" : "s"
        }.`;
}

function refresh(): void {
  const text = promptInput.value;
  const findings = detect(text, toggles);
  renderPills(findings);
  renderHighlight(text, findings);

  if (!text) {
    lastMasked = "";
    maskedOutput.textContent = "Masked text will appear here.";
    copyBtn.disabled = true;
    updateMapStatus();
    return;
  }

  const { masked } = maskFindings(text, findings, mode, session);
  lastMasked = masked;
  maskedOutput.textContent = masked;
  copyBtn.disabled = false;
  updateMapStatus();
}

async function copyText(value: string, button: HTMLButtonElement, idle: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(value);
  } catch {
    const helper = document.createElement("textarea");
    helper.value = value;
    helper.setAttribute("readonly", "true");
    helper.style.position = "fixed";
    helper.style.left = "-9999px";
    document.body.appendChild(helper);
    helper.select();
    document.execCommand("copy");
    helper.remove();
  }
  button.textContent = "Copied";
  button.classList.add("copied");
  window.setTimeout(() => {
    button.textContent = idle;
    button.classList.remove("copied");
  }, 1400);
}

renderToggles();
refresh();

promptInput.addEventListener("input", refresh);

sampleBtn.addEventListener("click", () => {
  promptInput.value = SAMPLE_LEAKY_PROMPT;
  promptInput.focus();
  refresh();
});

toggleGrid.addEventListener("change", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLInputElement)) return;
  const category = target.dataset.category as keyof DetectorToggles | undefined;
  if (!category) return;
  toggles[category] = target.checked;
  refresh();
});

function setMode(next: MaskMode): void {
  mode = next;
  modeRedact.classList.toggle("active", mode === "redact");
  modeReversible.classList.toggle("active", mode === "reversible");
  refresh();
}

modeRedact.addEventListener("click", () => setMode("redact"));
modeReversible.addEventListener("click", () => setMode("reversible"));

copyBtn.addEventListener("click", () => {
  if (!lastMasked) return;
  void copyText(lastMasked, copyBtn, "Copy Safe Prompt");
});

restoreBtn.addEventListener("click", () => {
  lastRestored = restoreText(restoreInput.value, session);
  restoreOutput.textContent = lastRestored;
  copyRestoredBtn.disabled = lastRestored.length === 0;
});

copyRestoredBtn.addEventListener("click", () => {
  if (!lastRestored) return;
  void copyText(lastRestored, copyRestoredBtn, "Copy restored reply");
});

clearMapBtn.addEventListener("click", () => {
  session.clear();
  lastRestored = "";
  restoreOutput.textContent = "";
  copyRestoredBtn.disabled = true;
  updateMapStatus();
});
