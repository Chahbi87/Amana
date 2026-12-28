import {
  CATEGORIES,
  DEFAULT_TOGGLES,
  type DetectorToggles,
} from "../../src/engine/types";

export const TOGGLE_KEY = "amanaToggles";

export function loadToggles(): Promise<DetectorToggles> {
  return new Promise((resolve) => {
    if (typeof chrome === "undefined" || !chrome.storage?.local) {
      resolve({ ...DEFAULT_TOGGLES });
      return;
    }
    chrome.storage.local.get({ [TOGGLE_KEY]: DEFAULT_TOGGLES }, (items) => {
      const stored = items[TOGGLE_KEY] as Partial<DetectorToggles> | undefined;
      resolve({ ...DEFAULT_TOGGLES, ...(stored ?? {}) });
    });
  });
}

export function saveToggles(toggles: DetectorToggles): Promise<void> {
  return new Promise((resolve) => {
    chrome.storage.local.set({ [TOGGLE_KEY]: toggles }, () => resolve());
  });
}

export { CATEGORIES, DEFAULT_TOGGLES };
export type { DetectorToggles };
