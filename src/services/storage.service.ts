const memoryFallback = new Map<string, string>();

export interface StorageReadResult<T> {
  value: T;
  fromFallback: boolean;
}

export interface StorageWriteResult {
  ok: boolean;
  error?: 'quota' | 'security' | 'unavailable';
  message?: string;
}

function getLocalStorage(): Storage | null {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return null;
    }
    const testKey = '__cbl_storage_test__';
    window.localStorage.setItem(testKey, '1');
    window.localStorage.removeItem(testKey);
    return window.localStorage;
  } catch {
    return null;
  }
}

export const storageService = {
  getItem<T>(key: string, defaultValue: T): StorageReadResult<T> {
    const ls = getLocalStorage();
    try {
      const raw = ls ? ls.getItem(key) : memoryFallback.get(key) ?? null;
      if (raw === null) {
        return { value: defaultValue, fromFallback: !ls };
      }
      return { value: JSON.parse(raw) as T, fromFallback: !ls };
    } catch {
      return { value: defaultValue, fromFallback: true };
    }
  },

  setItem<T>(key: string, value: T): StorageWriteResult {
    const serialized = JSON.stringify(value);
    const ls = getLocalStorage();

    if (!ls) {
      memoryFallback.set(key, serialized);
      return {
        ok: false,
        error: 'unavailable',
        message: 'Penyimpanan lokal tidak tersedia. Data disimpan sementara di memori.',
      };
    }

    try {
      ls.setItem(key, serialized);
      return { ok: true };
    } catch (err) {
      memoryFallback.set(key, serialized);
      const name = err instanceof Error ? err.name : '';
      if (name === 'QuotaExceededError') {
        return {
          ok: false,
          error: 'quota',
          message: 'Penyimpanan penuh. Hapus beberapa resep favorit atau riwayat.',
        };
      }
      return {
        ok: false,
        error: 'security',
        message: 'Penyimpanan lokal dibatasi oleh mode privasi browser.',
      };
    }
  },

  removeItem(key: string): void {
    const ls = getLocalStorage();
    memoryFallback.delete(key);
    try {
      ls?.removeItem(key);
    } catch {
      // Ignore removal errors in restricted environments
    }
  },
};
