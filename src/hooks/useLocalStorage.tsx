export const LOCAL_STORAGE_KEYS_MAPPER = {} as const;
export type LOCAL_STORAGE_KEYS = keyof typeof LOCAL_STORAGE_KEYS_MAPPER;

export function useLocalStorage() {
  function get<T = unknown>(key: LOCAL_STORAGE_KEYS | string): T | null {
    const item = localStorage.getItem(key);
    return item ? (JSON.parse(item) as T) : null;
  }

  function set(key: LOCAL_STORAGE_KEYS | string, value: unknown) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function rm(key: LOCAL_STORAGE_KEYS | string) {
    localStorage.removeItem(key);
  }

  return {
    get,
    set,
    rm,
  };
}
