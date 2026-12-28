import { CATEGORY_META, type Finding, type MaskMode } from "./types";
import { SessionMap } from "./session";

export interface MaskResult {
  masked: string;
  placeholders: string[];
}

export function maskFindings(
  text: string,
  findings: Finding[],
  mode: MaskMode,
  session: SessionMap,
): MaskResult {
  if (findings.length === 0) return { masked: text, placeholders: [] };

  const ordered = [...findings].sort((a, b) => a.start - b.start);
  let cursor = 0;
  let masked = "";
  const placeholders: string[] = [];
  const redactCounters = new Map<string, number>();
  const redactAssigned = new Map<string, string>();

  for (const finding of ordered) {
    masked += text.slice(cursor, finding.start);
    const label = finding.label || CATEGORY_META[finding.category].placeholder;
    let placeholder: string;
    if (mode === "reversible") {
      placeholder = session.placeholderFor(label, finding.value);
    } else {
      const key = `${label}::${finding.value}`;
      const existing = redactAssigned.get(key);
      if (existing) {
        placeholder = existing;
      } else {
        const next = (redactCounters.get(label) ?? 0) + 1;
        redactCounters.set(label, next);
        placeholder = `[AMANA:${label}_${next}]`;
        redactAssigned.set(key, placeholder);
      }
    }
    masked += placeholder;
    placeholders.push(placeholder);
    cursor = finding.end;
  }
  masked += text.slice(cursor);
  return { masked, placeholders };
}

export function restoreText(text: string, session: SessionMap): string {
  return session.restore(text);
}
