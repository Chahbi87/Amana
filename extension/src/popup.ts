import { CATEGORIES, CATEGORY_META, DEFAULT_TOGGLES } from "../../src/engine";
import { loadToggles, saveToggles, type DetectorToggles } from "./shared";

const grid = document.querySelector<HTMLDivElement>("#toggle-grid")!;
const status = document.querySelector<HTMLParagraphElement>("#status")!;

function render(toggles: DetectorToggles): void {
  grid.innerHTML = CATEGORIES.map((id) => {
    const meta = CATEGORY_META[id];
    return `<label class="toggle"><span>${meta.label}</span><input type="checkbox" data-category="${id}" ${
      toggles[id] ? "checked" : ""
    } /></label>`;
  }).join("");
}

void loadToggles().then((toggles) => {
  render(toggles);
  status.textContent = "100% local · 0 network requests";
});

grid.addEventListener("change", async (event) => {
  const target = event.target;
  if (!(target instanceof HTMLInputElement)) return;
  const current = await loadToggles();
  const category = target.dataset.category as keyof DetectorToggles | undefined;
  if (!category) return;
  current[category] = target.checked;
  await saveToggles({ ...DEFAULT_TOGGLES, ...current });
});
