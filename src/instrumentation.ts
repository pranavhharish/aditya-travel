export async function register() {
  if (typeof globalThis.localStorage !== "undefined") {
    if (typeof globalThis.localStorage.getItem !== "function") {
      const store: Record<string, string> = {};
      const mockStorage = {
        getItem: (k: string) => store[k] ?? null,
        setItem: (k: string, v: string) => { store[k] = String(v); },
        removeItem: (k: string) => { delete store[k]; },
        clear: () => { Object.keys(store).forEach(k => delete store[k]); },
        key: (i: number) => Object.keys(store)[i] ?? null,
        get length() { return Object.keys(store).length; },
      };
      try {
        Object.assign(globalThis.localStorage, mockStorage);
      } catch {
        (globalThis as Record<string, unknown>).localStorage = mockStorage;
      }
    }
  }
  if (typeof globalThis.sessionStorage === "undefined" || typeof globalThis.sessionStorage.getItem !== "function") {
    const store: Record<string, string> = {};
    (globalThis as Record<string, unknown>).sessionStorage = {
      getItem: (k: string) => store[k] ?? null,
      setItem: (k: string, v: string) => { store[k] = String(v); },
      removeItem: (k: string) => { delete store[k]; },
      clear: () => { Object.keys(store).forEach(k => delete store[k]); },
      key: (i: number) => Object.keys(store)[i] ?? null,
      get length() { return Object.keys(store).length; },
    };
  }
}
