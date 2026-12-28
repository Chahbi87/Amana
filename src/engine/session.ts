export class SessionMap {
  private readonly originals = new Map<string, string>();
  private readonly assigned = new Map<string, string>();
  private readonly counters = new Map<string, number>();

  placeholderFor(label: string, value: string): string {
    const key = `${label}::${value}`;
    const existing = this.assigned.get(key);
    if (existing) return existing;
    const next = (this.counters.get(label) ?? 0) + 1;
    this.counters.set(label, next);
    const placeholder = `[AMANA:${label}_${next}]`;
    this.assigned.set(key, placeholder);
    this.originals.set(placeholder, value);
    return placeholder;
  }

  restore(text: string): string {
    if (!text || this.originals.size === 0) return text;
    const placeholders = [...this.originals.keys()].sort(
      (a, b) => b.length - a.length,
    );
    let out = text;
    for (const placeholder of placeholders) {
      const original = this.originals.get(placeholder);
      if (!original) continue;
      out = out.split(placeholder).join(original);
    }
    return out;
  }

  clear(): void {
    this.originals.clear();
    this.assigned.clear();
    this.counters.clear();
  }

  get size(): number {
    return this.originals.size;
  }

  entries(): Array<[string, string]> {
    return [...this.originals.entries()];
  }
}
