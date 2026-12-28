interface ChromeStorageArea {
  get(
    keys: string[] | Record<string, unknown> | null,
    callback: (items: Record<string, unknown>) => void,
  ): void;
  set(items: Record<string, unknown>, callback?: () => void): void;
}

interface ChromeLike {
  storage: {
    local: ChromeStorageArea;
    onChanged: {
      addListener(
        callback: (
          changes: Record<string, { newValue?: unknown }>,
          area: string,
        ) => void,
      ): void;
    };
  };
}

declare const chrome: ChromeLike;
