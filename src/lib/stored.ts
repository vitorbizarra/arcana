import { useSyncExternalStore } from "react";

/**
 * Valor guardado no aparelho. Se o navegador bloquear o armazenamento, vale até a
 * página ser fechada.
 */
export function createStored(key: string) {
  const listeners = new Set<() => void>();
  let value: string | null | undefined;

  function read() {
    if (value === undefined) {
      try {
        value = localStorage.getItem(key);
      } catch {
        value = null;
      }
    }
    return value;
  }

  function subscribe(onChange: () => void) {
    listeners.add(onChange);
    return () => {
      listeners.delete(onChange);
    };
  }

  return {
    set(next: string | null) {
      value = next;
      try {
        if (next === null) localStorage.removeItem(key);
        else localStorage.setItem(key, next);
      } catch {
        // Sem armazenamento, fica só na memória.
      }
      listeners.forEach((notify) => notify());
    },
    /** No servidor é null: lá não se sabe o que o aparelho guarda. */
    use: () => useSyncExternalStore(subscribe, read, () => null),
  };
}
