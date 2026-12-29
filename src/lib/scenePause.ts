import { useSyncExternalStore } from "react";

const KEY = "arcana:cenario";
const PAUSED = "parado";

const listeners = new Set<() => void>();

/** Vale nesta visita mesmo se o navegador bloquear o armazenamento. */
let paused: boolean | null = null;

function read() {
  if (paused === null) {
    try {
      paused = localStorage.getItem(KEY) === PAUSED;
    } catch {
      paused = false;
    }
  }
  return paused;
}

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
  };
}

export function pauseScene(next: boolean) {
  paused = next;
  try {
    if (next) localStorage.setItem(KEY, PAUSED);
    else localStorage.removeItem(KEY);
  } catch {
    // Sem armazenamento, a escolha dura até a página ser fechada.
  }
  listeners.forEach((notify) => notify());
}

export const useScenePaused = () => useSyncExternalStore(subscribe, read, () => false);
