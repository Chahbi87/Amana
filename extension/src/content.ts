import {
  CATEGORY_META,
  SessionMap,
  countByCategory,
  detect,
  maskFindings,
  type DetectorToggles,
  type Finding,
} from "../../src/engine";
import { DEFAULT_TOGGLES, TOGGLE_KEY, loadToggles } from "./shared";

const session = new SessionMap();
let toggles: DetectorToggles = { ...DEFAULT_TOGGLES };
let bar: HTMLDivElement | null = null;
let activeEl: HTMLElement | null = null;
let lastFindings: Finding[] = [];
let scanTimer = 0;

function isEditable(el: EventTarget | null): el is HTMLElement {
  if (!(el instanceof HTMLElement)) return false;
  if (el instanceof HTMLTextAreaElement) return !el.disabled && !el.readOnly;
  if (el instanceof HTMLInputElement) {
    const type = el.type.toLowerCase();
    return (
      !el.disabled &&
      !el.readOnly &&
      (type === "text" || type === "search" || type === "")
    );
  }
  return el.isContentEditable;
}

function readValue(el: HTMLElement): string {
  if (el instanceof HTMLTextAreaElement || el instanceof HTMLInputElement) {
    return el.value;
  }
  return el.innerText ?? "";
}

function writeValue(el: HTMLElement, value: string): void {
  if (el instanceof HTMLTextAreaElement || el instanceof HTMLInputElement) {
    const proto =
      el instanceof HTMLTextAreaElement
        ? HTMLTextAreaElement.prototype
        : HTMLInputElement.prototype;
    const setter = Object.getOwnPropertyDescriptor(proto, "value")?.set;
    setter?.call(el, value);
    el.dispatchEvent(new Event("input", { bubbles: true }));
    el.dispatchEvent(new Event("change", { bubbles: true }));
    return;
  }
  el.focus();
  const selection = window.getSelection();
  const range = document.createRange();
  range.selectNodeContents(el);
  selection?.removeAllRanges();
  selection?.addRange(range);
  const inserted = document.execCommand("insertText", false, value);
  if (!inserted) {
    el.textContent = value;
  }
  el.dispatchEvent(new InputEvent("input", { bubbles: true, data: value }));
}

function ensureBar(): HTMLDivElement {
  if (bar) return bar;
  bar = document.createElement("div");
  bar.id = "amana-shield-bar";
  bar.setAttribute("role", "status");
  bar.innerHTML = `
    <div class="amana-brand">
      <span class="amana-mark" aria-hidden="true"></span>
      <span>Amana</span>
    </div>
    <div class="amana-counts" id="amana-counts"></div>
    <button type="button" class="amana-mask" id="amana-mask-btn">Mask Prompt</button>
    <button type="button" class="amana-dismiss" id="amana-dismiss-btn" aria-label="Dismiss">×</button>
  `;
  document.documentElement.appendChild(bar);
  bar.querySelector("#amana-mask-btn")?.addEventListener("click", onMask);
  bar.querySelector("#amana-dismiss-btn")?.addEventListener("click", hideBar);
  return bar;
}

function hideBar(): void {
  bar?.classList.remove("amana-visible");
}

function showBar(findings: Finding[]): void {
  const node = ensureBar();
  const counts = countByCategory(findings);
  const bits = Object.entries(counts)
    .map(([category, count]) => {
      const meta = CATEGORY_META[category as keyof typeof CATEGORY_META];
      return `<span>${count} ${meta.short}</span>`;
    })
    .join("");
  const countsEl = node.querySelector("#amana-counts");
  if (countsEl) countsEl.innerHTML = bits;
  node.classList.add("amana-visible");
}

function scan(el: HTMLElement | null): void {
  if (!el) {
    hideBar();
    return;
  }
  const text = readValue(el);
  lastFindings = detect(text, toggles);
  activeEl = el;
  if (lastFindings.length === 0) {
    hideBar();
    return;
  }
  showBar(lastFindings);
}

function scheduleScan(el: HTMLElement | null): void {
  window.clearTimeout(scanTimer);
  scanTimer = window.setTimeout(() => scan(el), 80);
}

function onMask(): void {
  if (!activeEl) return;
  const text = readValue(activeEl);
  const findings = detect(text, toggles);
  if (findings.length === 0) {
    hideBar();
    return;
  }
  const { masked } = maskFindings(text, findings, "reversible", session);
  writeValue(activeEl, masked);
  hideBar();
}

function onFocusIn(event: FocusEvent): void {
  if (isEditable(event.target)) scheduleScan(event.target);
}

function onInput(event: Event): void {
  if (isEditable(event.target)) scheduleScan(event.target);
}

void loadToggles().then((loaded) => {
  toggles = loaded;
});

if (typeof chrome !== "undefined" && chrome.storage?.onChanged) {
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== "local" || !changes[TOGGLE_KEY]) return;
    toggles = {
      ...DEFAULT_TOGGLES,
      ...((changes[TOGGLE_KEY].newValue as Partial<DetectorToggles>) ?? {}),
    };
    if (activeEl) scan(activeEl);
  });
}

document.addEventListener("focusin", onFocusIn, true);
document.addEventListener("input", onInput, true);
document.addEventListener(
  "keyup",
  (event) => {
    if (isEditable(event.target)) scheduleScan(event.target);
  },
  true,
);
